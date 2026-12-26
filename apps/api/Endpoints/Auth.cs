using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Nexora.Api.Data;

namespace Nexora.Api.Endpoints;

public static class Auth
{
    public record LoginRequest(string Email, string Password);

    public static void MapAuth(this WebApplication app, SymmetricSecurityKey key)
    {
        app.MapPost("/api/auth/login", async (LoginRequest req, AppDb db) =>
        {
            var email = (req.Email ?? "").Trim().ToLowerInvariant();
            var user = await db.Users.SingleOrDefaultAsync(u => u.Email == email);
            var ok = user is not null && new PasswordHasher<User>()
                .VerifyHashedPassword(user, user.PasswordHash, req.Password ?? "") != PasswordVerificationResult.Failed;
            if (!ok) return Results.Unauthorized();

            var token = new JwtSecurityToken(
                claims: [new("sub", user!.Id.ToString()), new("name", user.Name), new("email", user.Email), new("role", user.Role)],
                expires: DateTime.UtcNow.AddHours(8),
                signingCredentials: new(key, SecurityAlgorithms.HmacSha256));
            return Results.Ok(new { token = new JwtSecurityTokenHandler().WriteToken(token) });
        }).RequireRateLimiting("login");

        app.MapGet("/api/auth/me", (ClaimsPrincipal u) => Results.Ok(new
        {
            name = u.FindFirstValue("name"),
            email = u.FindFirstValue("email"),
            role = u.FindFirstValue("role"),
        })).RequireAuthorization();
    }
}
