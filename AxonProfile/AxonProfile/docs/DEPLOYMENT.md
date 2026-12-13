# Deployment checklist

## Before pushing
- Do not commit `.env.local`.
- Confirm `npm run build` succeeds.
- Run the SQL schema in a new Supabase project.
- Confirm public profile data is protected by RLS.

## Vercel
- Import the GitHub repository.
- Framework preset: Next.js.
- Set `NEXT_PUBLIC_SUPABASE_URL`.
- Set `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Redeploy.
- Add the Vercel URL to Supabase Auth URL Configuration.

## Before public launch
The included admin UI is a placeholder, not a secure admin system. Add server-side role authorization and moderation logging before enabling any admin actions.
