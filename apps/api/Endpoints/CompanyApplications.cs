using Microsoft.EntityFrameworkCore;
using Nexora.Api.Data;

namespace Nexora.Api.Endpoints;

public static class CompanyApplications
{
    public record SubmitInput(string? CompanyName, string? Industry, string? EmployeeSize, string? Address,
        string? ContactName, string? Email, string? Phone, string? Plan, string? Website);
    public record ReviewInput(string? Status, string? ReviewNote);

    public static void MapCompanyApplications(this WebApplication app)
    {
        app.MapPost("/api/public/company-applications", async (SubmitInput input, AppDb db) =>
        {
            if (!string.IsNullOrEmpty(input.Website)) return Results.NoContent();
            var company = input.CompanyName?.Trim() ?? "";
            var industry = input.Industry?.Trim() ?? "";
            var size = input.EmployeeSize?.Trim() ?? "";
            var address = input.Address?.Trim() ?? "";
            var name = input.ContactName?.Trim() ?? "";
            var email = input.Email?.Trim().ToLowerInvariant() ?? "";
            var phone = input.Phone?.Trim() ?? "";
            var plan = input.Plan?.Trim() ?? "";
            if (company.Length is 0 or > 120 || industry.Length is 0 or > 80 || size.Length is 0 or > 40
                || address.Length is 0 or > 200 || name.Length is 0 or > 120 || email.Length is 0 or > 200
                || !email.Contains('@') || phone.Length is 0 or > 30 || plan.Length is 0 or > 40)
                return Results.BadRequest(new { error = "Please check the company and contact details." });

            var application = new CompanyApplication
            {
                CompanyName = company, Industry = industry, EmployeeSize = size, Address = address,
                ContactName = name, Email = email, Phone = phone, Plan = plan
            };
            db.CompanyApplications.Add(application);
            await db.SaveChangesAsync();
            return Results.Created($"/api/public/company-applications/{application.Id}", new { application.Id, application.Status });
        }).RequireRateLimiting("enquiries");

        var admin = app.MapGroup("/api/admin/company-applications").RequireAuthorization("Admin");
        admin.MapGet("", async (string? status, AppDb db) =>
        {
            var query = db.CompanyApplications.AsNoTracking();
            if (!string.IsNullOrWhiteSpace(status)) query = query.Where(x => x.Status == status);
            return Results.Ok(await query.OrderByDescending(x => x.CreatedAt).ToListAsync());
        });
        admin.MapGet("/{id:guid}", async (Guid id, AppDb db) =>
            await db.CompanyApplications.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id) is { } row
                ? Results.Ok(row) : Results.NotFound());
        admin.MapPut("/{id:guid}/review", async (Guid id, ReviewInput input, AppDb db) =>
        {
            var status = input.Status?.Trim();
            if (status is not ("Approved" or "Rejected"))
                return Results.BadRequest(new { error = "Status must be Approved or Rejected." });
            if (input.ReviewNote?.Length > 1000)
                return Results.BadRequest(new { error = "Review note must be 1000 characters or fewer." });
            var row = await db.CompanyApplications.FindAsync(id);
            if (row is null) return Results.NotFound();
            if (row.Status != "Pending") return Results.Conflict(new { error = "Only pending applications can be reviewed." });
            row.Status = status;
            row.ReviewNote = input.ReviewNote?.Trim();
            row.ReviewedAt = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync();
            return Results.Ok(row);
        });
    }
}
