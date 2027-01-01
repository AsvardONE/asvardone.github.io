# AsvardONE website
Run: `npm install`, then `npm run dev`.

## Deploy
1. Push to the `main` branch of your GitHub repository.
2. Settings > Pages > Source: GitHub Actions.

## Early access
1. Create a Supabase project and run `supabase.sql` in its SQL editor.
2. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY under Settings > Secrets and variables > Actions > Variables (and in `.env` locally).
The anon key is designed to be public. Never use the service_role key here.
3. At launch, export the emails and send the announcement with an email service.

## Edit content
- `src/config/site.ts`: email, social links, APK link, version, screenshots
- `src/data/content.ts`: divisions, products, articles
- `src/assets/Logo.tsx`: logo
