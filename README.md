# Mama Gee and Sons Eatery — Public Website

The public restaurant website for Mama Gee and Sons Eatery (www.mamageeandsons.com), built with Next.js 16 and Supabase. The admin and staff portal is a separate project in the `Mama-Gee-s-admin` repository and shares the same Supabase backend.

## Structure

```
apps/
  public/   Public restaurant website (@mama-gee/public)
packages/
  shared/   Shared Supabase clients, redirect guard, validation (@mama-gee/shared)
supabase/   Migrations + schema (single source of truth for the database)
```

## Scripts (run at repository root)

| Script | Purpose |
|---|---|
| `npm run dev` | Dev server (port 3000) |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check across shared + public |
| `npm run lint` | ESLint |

## Environment variables

The app loads `apps/public/.env.local` (copy `apps/public/.env.example` to start):

- `NEXT_PUBLIC_SUPABASE_URL` — the Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — public anon/publishable key

Both values are public by design. Never add the service-role key to this app.

## Deployment (Vercel, not yet configured)

Create a Vercel project from this repository with Root Directory `apps/public` and set the two `NEXT_PUBLIC_*` variables. Domain: `www.mamageeandsons.com`.
