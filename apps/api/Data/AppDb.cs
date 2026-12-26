using Microsoft.EntityFrameworkCore;

namespace Nexora.Api.Data;

public class AppDb(DbContextOptions<AppDb> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Post> Posts => Set<Post>();
    public DbSet<SiteContent> Contents => Set<SiteContent>();
    public DbSet<Enquiry> Enquiries => Set<Enquiry>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<User>().HasIndex(u => u.Email).IsUnique();
        b.Entity<SiteContent>().HasKey(c => c.Key);
        b.Entity<Enquiry>().HasIndex(e => e.CreatedAt);
        b.Entity<Post>(p =>
        {
            p.HasIndex(x => x.Slug).IsUnique();
            p.HasIndex(x => new { x.IsPublished, x.PublishAt });
            p.Property(x => x.Title).HasMaxLength(200);
            p.Property(x => x.Slug).HasMaxLength(220);
            p.Property(x => x.Excerpt).HasMaxLength(400);
            p.Property(x => x.Category).HasMaxLength(60);
        });
    }
}
