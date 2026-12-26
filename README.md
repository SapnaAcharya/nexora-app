# Nexora HRMS

`apps/web` is the Next.js frontend. `apps/api` is the ASP.NET Core 10 API. PostgreSQL runs in Docker.

## Run locally

First time only: copy `.env.example` to `.env` and `apps/api/appsettings.Development.example.json`
to `apps/api/appsettings.Development.json`, then set real values.

    docker compose up -d          # database (Docker Desktop must be running)
    cd apps/api && dotnet run     # API on http://localhost:5080
    cd apps/web && npm install && npm run dev   # site on http://localhost:3000

The admin account comes from `SeedAdmin` in `appsettings.Development.json`.
It is created only when the database has no users.

## Editing the website

Sign in at `/sign-in`, then (**Main page text** and **Phone numbers** drive the home page; the other blocks
appear on `/showcase` and the pricing page):
- **Website**: announcement bar, home hero, login page text, phone numbers, modules, plans and FAQ.
- **Demo requests**: messages sent from the website forms.

Built-in text lives in `apps/web/src/lib/content-defaults.ts` and is used until a block is saved,
or when the API is not running.

## UI design demo (no backend needed)

`npm run dev` from this folder starts the site. Dashboards with placeholder data:
`/super-admin`, `/company`, `/employee`, `/reseller`. Nothing typed there is saved or checked.
Their content lives in `apps/web/src/lib/portal.ts`.

## Weekly blog

Sign in, open **Blog**, then **New post**. Set a future publish date to schedule it:
it appears on `/blog` automatically when that time arrives.

## Not built yet

Employees, attendance, leave, payroll, devices, company (tenant) accounts, password change, deployment.
