using Microsoft.EntityFrameworkCore;

namespace Nexora.Api.Data;

public class AppDb(DbContextOptions<AppDb> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Post> Posts => Set<Post>();
    public DbSet<SiteContent> Contents => Set<SiteContent>();
    public DbSet<Enquiry> Enquiries => Set<Enquiry>();
    public DbSet<CompanyApplication> CompanyApplications => Set<CompanyApplication>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<User>().HasIndex(u => u.Email).IsUnique();
        b.Entity<SiteContent>().HasKey(c => c.Key);
        b.Entity<Enquiry>().HasIndex(e => e.CreatedAt);
        b.Entity<CompanyApplication>(c =>
        {
            c.HasIndex(x => x.CreatedAt);
            c.HasIndex(x => x.Status);
            c.Property(x => x.CompanyName).HasMaxLength(120);
            c.Property(x => x.Industry).HasMaxLength(80);
            c.Property(x => x.EmployeeSize).HasMaxLength(40);
            c.Property(x => x.Address).HasMaxLength(200);
            c.Property(x => x.ContactName).HasMaxLength(120);
            c.Property(x => x.Email).HasMaxLength(200);
            c.Property(x => x.Phone).HasMaxLength(30);
            c.Property(x => x.Plan).HasMaxLength(40);
            c.Property(x => x.Status).HasMaxLength(20);
            c.Property(x => x.ReviewNote).HasMaxLength(1000);
        });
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
