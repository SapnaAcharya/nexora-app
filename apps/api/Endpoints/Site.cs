using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Nexora.Api.Data;

namespace Nexora.Api.Endpoints;

public static class Site
{
    public record EnquiryInput(string? Name, string? Company, string? Email, string? Phone, string? Message, string? Website);

    // Only these blocks can be written.
    static readonly string[] Keys = ["announcement", "hero", "login", "contacts", "modules", "plans", "faqs"];
    const int MaxContentBytes = 100_000;

    public static void MapSite(this WebApplication app)
    {
        app.MapGet("/api/public/content", async (AppDb db) =>
            (await db.Contents.AsNoTracking().ToListAsync())
                .ToDictionary(c => c.Key, c => JsonSerializer.Deserialize<JsonElement>(c.Json)));

        app.MapPost("/api/public/enquiries", async (EnquiryInput i, AppDb db) =>
        {
            // "Website" is a hidden field people never see; bots tend to fill it in.
            if (!string.IsNullOrEmpty(i.Website)) return Results.NoContent();

            var name = i.Name?.Trim() ?? "";
            var email = i.Email?.Trim() ?? "";
            var message = i.Message?.Trim() ?? "";
            if (name.Length is 0 or > 100 || message.Length is 0 or > 2000 || email.Length > 200 || !email.Contains('@')
                || i.Company?.Length > 150 || i.Phone?.Length > 30)
                return Results.BadRequest(new { error = "Please check your name, email and message." });

            db.Enquiries.Add(new Enquiry { Name = name, Email = email, Message = message, Company = i.Company?.Trim() ?? "", Phone = i.Phone?.Trim() ?? "" });
            await db.SaveChangesAsync();
            return Results.NoContent();
        }).RequireRateLimiting("enquiries");

        var admin = app.MapGroup("/api/admin").RequireAuthorization("Admin");

        admin.MapPut("/content/{key}", async (string key, JsonElement body, AppDb db) =>
        {
            if (!Keys.Contains(key)) return Results.NotFound();
            var json = body.GetRawText();
            if (body.ValueKind is not (JsonValueKind.Object or JsonValueKind.Array) || json.Length > MaxContentBytes)
                return Results.BadRequest(new { error = "That content is not valid or is too large." });

            var row = await db.Contents.FindAsync(key);
            if (row is null) db.Contents.Add(row = new SiteContent { Key = key, Json = json });
            row.Json = json;
            row.UpdatedAt = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync();
            return Results.NoContent();
        });

        // Removing a block makes the website use its built-in text again.
        admin.MapDelete("/content/{key}", async (string key, AppDb db) =>
        {
            await db.Contents.Where(c => c.Key == key).ExecuteDeleteAsync();
            return Results.NoContent();
        });

        admin.MapGet("/enquiries", async (AppDb db) =>
            await db.Enquiries.AsNoTracking().OrderByDescending(e => e.CreatedAt).Take(500).ToListAsync());

        admin.MapPost("/enquiries/{id:guid}/toggle", async (Guid id, AppDb db) =>
            await db.Enquiries.Where(e => e.Id == id).ExecuteUpdateAsync(s => s.SetProperty(e => e.Handled, e => !e.Handled)) == 0
                ? Results.NotFound() : Results.NoContent());

        admin.MapDelete("/enquiries/{id:guid}", async (Guid id, AppDb db) =>
            await db.Enquiries.Where(e => e.Id == id).ExecuteDeleteAsync() == 0 ? Results.NotFound() : Results.NoContent());
    }
}
