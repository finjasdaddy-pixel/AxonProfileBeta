# AxonProfile

Modern profile platform starter built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Included
- Responsive landing page and profile UI
- Sign up / sign in pages using Supabase Auth
- Profile editing starter
- Supabase browser and server helpers
- SQL schema with row-level security
- API route starter for public profile lookup
- Admin dashboard UI placeholder
- Badges and social links UI
- GitHub and Vercel deployment instructions

## Requirements
- Node.js 20.9 or newer
- Git
- GitHub account
- Vercel account
- Supabase project (optional for visual preview; required for real auth/data)

## Run locally
1. Install Node.js LTS: https://nodejs.org/
2. Open this folder in a terminal.
3. Run `npm install`
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase Project URL and anon/publishable key.
6. Run `npm run dev`
7. Open http://localhost:3000

If Supabase values are missing, the landing page still renders. Auth forms will explain that setup is needed.

## Supabase setup
1. Create a project at https://supabase.com/
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy the Project URL and anon/publishable key into `.env.local`.
4. In Authentication > URL Configuration, set your local URL and your deployed Vercel URL.
5. For email confirmation, configure the email provider and redirect URLs in Supabase Auth.

Do not put the service-role key in client-side code or commit `.env.local`.

## GitHub
Create an empty repository named `AxonProfile`, then from this folder run:
```
git init
git add .
git commit -m "Initial AxonProfile website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/AxonProfile.git
git push -u origin main
```

## Vercel
1. Import the GitHub repository in https://vercel.com/new
2. Keep the default Next.js settings.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under Project Settings > Environment Variables.
4. Redeploy after adding environment variables.
5. Add the deployed URL to Supabase Auth URL Configuration.

## Important
This is a starter project, not a fully audited production platform. Before public launch, add rate limiting, robust admin authorization, abuse reporting, email verification, and review all policies. The admin screen is a UI placeholder and does not grant secure admin powers.
