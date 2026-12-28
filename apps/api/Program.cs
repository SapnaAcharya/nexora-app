using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using Microsoft.IdentityModel.Tokens;
using Nexora.Api.Data;
using Nexora.Api.Endpoints;

var builder = WebApplication.CreateBuilder(args);
var config = builder.Configuration;

var jwtKey = config["Jwt:Key"];
if (jwtKey is null || jwtKey.Length < 32) throw new InvalidOperationException("Set Jwt:Key (32+ characters).");
var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));

builder.Services.AddDbContext<AppDb>(o => o.UseNpgsql(config.GetConnectionString("Db")));
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o =>
{
    o.MapInboundClaims = false;
    o.TokenValidationParameters = new()
    {
        IssuerSigningKey = key,
        ValidateIssuer = false,
        ValidateAudience = false,
        RoleClaimType = "role",
    };
});
builder.Services.AddAuthorizationBuilder().AddPolicy("Admin", p => p.RequireRole("Admin"));
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    // Requests arrive through the Next.js server, so these limits are shared by all visitors.
    o.AddPolicy("login", _ => RateLimitPartition.GetFixedWindowLimiter("login",
        _ => new() { PermitLimit = 20, Window = TimeSpan.FromMinutes(1) }));
    o.AddPolicy("enquiries", _ => RateLimitPartition.GetFixedWindowLimiter("enquiries",
        _ => new() { PermitLimit = 10, Window = TimeSpan.FromMinutes(1) }));
    o.AddPolicy("reactions", _ => RateLimitPartition.GetFixedWindowLimiter("reactions",
        _ => new() { PermitLimit = 120, Window = TimeSpan.FromMinutes(1) }));
});

var app = builder.Build();

var uploadDir = Path.Combine(app.Environment.ContentRootPath, "uploads");
Directory.CreateDirectory(uploadDir);

app.UseStaticFiles(new StaticFileOptions { FileProvider = new PhysicalFileProvider(uploadDir), RequestPath = "/uploads" });
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapAuth(key);
app.MapBlog(uploadDir);
app.MapSite();
app.MapCompanyApplications();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDb>();
    await db.Database.MigrateAsync();
    var email = config["SeedAdmin:Email"]?.ToLowerInvariant();
    var password = config["SeedAdmin:Password"];
    if (email is not null && password is not null && !await db.Users.AnyAsync())
    {
        var admin = new User { Email = email, Name = "Nexora Team" };
        admin.PasswordHash = new PasswordHasher<User>().HashPassword(admin, password);
        db.Users.Add(admin);
        await db.SaveChangesAsync();
    }
}

app.Run();
