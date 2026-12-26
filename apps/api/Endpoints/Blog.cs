using System.Security.Claims;
using System.Text.RegularExpressions;
using Microsoft.EntityFrameworkCore;
using Nexora.Api.Data;

namespace Nexora.Api.Endpoints;

public static partial class Blog
{
    public record PostInput(string Title, string? Slug, string? Excerpt, string? Content, string? Category,
        string? CoverUrl, bool IsPublished, DateTimeOffset? PublishAt);

    const long MaxImageBytes = 4 * 1024 * 1024;

    // A post is public once it is marked published AND its date has arrived (weekly scheduling).
    static IQueryable<Post> Live(AppDb db)
    {
        var now = DateTimeOffset.UtcNow;
        return db.Posts.AsNoTracking().Where(p => p.IsPublished && p.PublishAt <= now);
    }

    public static void MapBlog(this WebApplication app, string uploadDir)
    {
        var pub = app.MapGroup("/api/blog");

        pub.MapGet("/posts", async (AppDb db, string? search, string? category, int page = 1, int pageSize = 9) =>
        {
            page = Math.Clamp(page, 1, 10_000);
            pageSize = Math.Clamp(pageSize, 1, 30);
            var q = Live(db);
            if (!string.IsNullOrWhiteSpace(category)) q = q.Where(p => p.Category == category);
            if (!string.IsNullOrWhiteSpace(search))
            {
                var term = "%" + search.Trim().Replace("\\", "\\\\").Replace("%", "\\%").Replace("_", "\\_") + "%";
                q = q.Where(p => EF.Functions.ILike(p.Title, term) || EF.Functions.ILike(p.Excerpt, term) || EF.Functions.ILike(p.Content, term));
            }
            var total = await q.CountAsync();
            var items = await q.OrderByDescending(p => p.PublishAt).Skip((page - 1) * pageSize).Take(pageSize)
                .Select(p => new { p.Id, p.Title, p.Slug, p.Excerpt, p.Category, p.CoverUrl, p.Author, p.PublishAt, p.Views, p.Likes })
                .ToListAsync();
            var categories = await Live(db).Select(p => p.Category).Distinct().OrderBy(c => c).ToListAsync();
            return Results.Ok(new { items, total, page, pageSize, categories });
        });

        pub.MapGet("/posts/{slug}", async (string slug, AppDb db) =>
            await Live(db).SingleOrDefaultAsync(p => p.Slug == slug) is { } post ? Results.Ok(post) : Results.NotFound());

        pub.MapPost("/posts/{slug}/view", async (string slug, AppDb db) =>
        {
            await Live(db).Where(p => p.Slug == slug).ExecuteUpdateAsync(s => s.SetProperty(p => p.Views, p => p.Views + 1));
            return Results.NoContent();
        });

        pub.MapPost("/posts/{slug}/like", async (string slug, AppDb db) =>
        {
            var n = await Live(db).Where(p => p.Slug == slug).ExecuteUpdateAsync(s => s.SetProperty(p => p.Likes, p => p.Likes + 1));
            if (n == 0) return Results.NotFound();
            return Results.Ok(new { likes = await Live(db).Where(p => p.Slug == slug).Select(p => p.Likes).SingleAsync() });
        }).RequireRateLimiting("reactions");

        var admin = app.MapGroup("/api/admin").RequireAuthorization("Admin");

        admin.MapGet("/posts", async (AppDb db) =>
            await db.Posts.AsNoTracking().OrderByDescending(p => p.PublishAt).ToListAsync());

        admin.MapGet("/posts/{id:guid}", async (Guid id, AppDb db) =>
            await db.Posts.FindAsync(id) is { } p ? Results.Ok(p) : Results.NotFound());

        admin.MapPost("/posts", async (PostInput input, AppDb db, ClaimsPrincipal user) =>
        {
            if (Validate(input) is { } error) return Results.BadRequest(new { error });
            var post = new Post { Title = "", Slug = "", Author = user.FindFirstValue("name") ?? "Nexora" };
            await Apply(post, input, db);
            db.Posts.Add(post);
            await db.SaveChangesAsync();
            return Results.Created($"/api/admin/posts/{post.Id}", post);
        });

        admin.MapPut("/posts/{id:guid}", async (Guid id, PostInput input, AppDb db) =>
        {
            if (Validate(input) is { } error) return Results.BadRequest(new { error });
            if (await db.Posts.FindAsync(id) is not { } post) return Results.NotFound();
            await Apply(post, input, db);
            await db.SaveChangesAsync();
            return Results.Ok(post);
        });

        admin.MapDelete("/posts/{id:guid}", async (Guid id, AppDb db) =>
            await db.Posts.Where(p => p.Id == id).ExecuteDeleteAsync() == 0 ? Results.NotFound() : Results.NoContent());

        admin.MapPost("/uploads", async (HttpRequest request) =>
        {
            if (!request.HasFormContentType) return Results.BadRequest(new { error = "Expected a file upload." });
            var file = (await request.ReadFormAsync()).Files.FirstOrDefault();
            if (file is null || file.Length == 0 || file.Length > MaxImageBytes)
                return Results.BadRequest(new { error = "Choose an image up to 4 MB." });

            using var ms = new MemoryStream();
            await file.CopyToAsync(ms);
            var bytes = ms.ToArray();
            // Trust the file's bytes, not its name or declared type.
            var ext = bytes switch
            {
                [0xFF, 0xD8, 0xFF, ..] => ".jpg",
                [0x89, 0x50, 0x4E, 0x47, ..] => ".png",
                [0x52, 0x49, 0x46, 0x46, _, _, _, _, 0x57, 0x45, 0x42, 0x50, ..] => ".webp",
                _ => null,
            };
            if (ext is null) return Results.BadRequest(new { error = "Only JPG, PNG or WebP images." });
            var name = $"{Guid.NewGuid():N}{ext}";
            await File.WriteAllBytesAsync(Path.Combine(uploadDir, name), bytes);
            return Results.Ok(new { url = $"/uploads/{name}" });
        });
    }

    static string? Validate(PostInput i)
    {
        if (string.IsNullOrWhiteSpace(i.Title) || i.Title.Length > 200) return "Title is required (max 200 characters).";
        if (i.Excerpt?.Length > 400) return "Summary can be at most 400 characters.";
        if (i.Category?.Length > 60) return "Category can be at most 60 characters.";
        if (i.IsPublished && string.IsNullOrWhiteSpace(i.Content)) return "Write some content before publishing.";
        return null;
    }

    static async Task Apply(Post post, PostInput i, AppDb db)
    {
        var baseSlug = Slugify(string.IsNullOrWhiteSpace(i.Slug) ? i.Title : i.Slug);
        var slug = baseSlug;
        for (var n = 2; await db.Posts.AnyAsync(p => p.Slug == slug && p.Id != post.Id); n++) slug = $"{baseSlug}-{n}";

        post.Title = i.Title.Trim();
        post.Slug = slug;
        post.Excerpt = i.Excerpt?.Trim() ?? "";
        post.Content = i.Content ?? "";
        post.Category = string.IsNullOrWhiteSpace(i.Category) ? "General" : i.Category.Trim();
        post.CoverUrl = string.IsNullOrWhiteSpace(i.CoverUrl) ? null : i.CoverUrl;
        post.IsPublished = i.IsPublished;
        post.PublishAt = (i.PublishAt ?? DateTimeOffset.UtcNow).ToUniversalTime();
        post.UpdatedAt = DateTimeOffset.UtcNow;
    }

    // Keeps letters of any script, including Nepali (Devanagari) vowel signs.
    static string Slugify(string text)
    {
        var s = NonSlug().Replace(text.Trim().ToLowerInvariant(), "-").Trim('-');
        if (s.Length > 180) s = s[..180].Trim('-');
        return s.Length == 0 ? Guid.NewGuid().ToString("N")[..8] : s;
    }

    [GeneratedRegex(@"[^\p{L}\p{M}\p{Nd}]+")]
    private static partial Regex NonSlug();
}
