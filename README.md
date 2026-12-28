# WASEL | واصل

A prototype civic-reporting and local-service follow-up platform.

## Stack
- HTML, CSS and JavaScript (ES modules)
- Vite
- Supabase Auth and PostgreSQL
- Leaflet is included for a future map module

## Important status
WASEL is an independent competition prototype. It is not affiliated with or endorsed by Egypt's Ministry of Local Development or any government authority. Do not use real citizens' national ID numbers or sensitive personal data in the demo. Use synthetic test data.

## 1. Install and run
```bash
npm install
cp .env.example .env
npm run dev
```
On Windows PowerShell, copy the environment file with:
```powershell
Copy-Item .env.example .env
```
Add your Supabase project URL and publishable key to `.env`.

## 2. Set up Supabase
1. Create a Supabase project.
2. Open SQL Editor.
3. Run `database/schema.sql`.
4. Run `database/policies.sql`.
5. Create staff users through Supabase Authentication. Public staff registration is intentionally not provided.
6. Add each staff user's profile row using the SQL editor or a trusted admin process.

The browser must only use the publishable key. Never place a service-role or secret key in frontend files, GitHub, or Vercel environment variables prefixed with `VITE_`.

## 3. Build
```bash
npm run build
npm run preview
```

## 4. Deploy to Vercel
Import this GitHub repository into Vercel. Vercel normally detects Vite automatically.
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as environment variables.
- Redeploy after changing environment variables.

## 5. Current prototype features
- Staff sign-in with Supabase Auth
- Profile and role check
- Dashboard shell
- Reports list with basic filtering
- Inspector and analytics page shells
- Database schema and starter row-level security policies

## 6. Before real-world use
This starter is not a production government case-management system. Before handling real reports, commission a security and privacy review, define lawful data collection and retention, add audit logs, secure file uploads, server-side role administration, rate limits, abuse reporting, and operational agreements with the relevant authorities. Do not collect national ID numbers unless a documented legal basis and approved safeguards exist.
