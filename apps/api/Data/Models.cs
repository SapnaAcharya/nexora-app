namespace Nexora.Api.Data;

public class User
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Email { get; set; }
    public required string Name { get; set; }
    public string PasswordHash { get; set; } = "";
    public string Role { get; set; } = "Admin";
}

public class Post
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Title { get; set; }
    public required string Slug { get; set; }
    public string Excerpt { get; set; } = "";
    public string Content { get; set; } = "";
    public string Category { get; set; } = "General";
    public string? CoverUrl { get; set; }
    public string Author { get; set; } = "";
    public bool IsPublished { get; set; }
    public DateTimeOffset PublishAt { get; set; }
    public int Views { get; set; }
    public int Likes { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
}

/** One editable block of the public website, stored as a JSON document. */
public class SiteContent
{
    public required string Key { get; set; }
    public required string Json { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}

public class Enquiry
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Name { get; set; }
    public string Company { get; set; } = "";
    public required string Email { get; set; }
    public string Phone { get; set; } = "";
    public required string Message { get; set; }
    public bool Handled { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}

public class CompanyApplication
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string CompanyName { get; set; }
    public required string Industry { get; set; }
    public required string EmployeeSize { get; set; }
    public required string Address { get; set; }
    public required string ContactName { get; set; }
    public required string Email { get; set; }
    public required string Phone { get; set; }
    public required string Plan { get; set; }
    public string Status { get; set; } = "Pending";
    public string? ReviewNote { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? ReviewedAt { get; set; }
}
