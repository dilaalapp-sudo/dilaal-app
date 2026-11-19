# DILAAL Admin Panel

Standalone Vite + React admin application for DILAAL marketplace administration.

## Prerequisites
- Node.js 18+
- npm
- Access to the DILAAL backend API and Supabase project

## Setup
```bash
cd admin
npm install
```

## Environment
Copy `.env.example` to `.env.local` and configure:
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anon/public key
- `VITE_API_BASE_URL` — (optional) API base URL when admin is hosted on a different origin than the backend. Leave empty for same-origin `/api/...`.

## Run
```bash
npm run dev      # start dev server (default Vite port)
npm run build    # production build to dist/
npm run preview  # preview production build
npm run typecheck
npm test         # run unit tests
```

## Authentication & Access
- Sign-in uses Supabase Auth (email/password).
- After auth, the panel calls `GET /api/admin/me` and only grants access when the server verifies the user as an admin.
- Access is denied for non-admin or suspended accounts.

## Roles & Permissions
- **admin**: full administrative access (users, brokers, listings moderation, businesses, categories, reports, audit logs, team, settings).
- **reviewer** (if configured server-side): typically limited to review/moderation flows as enforced by backend `requireAdmin`/role checks.
- Role changes and team management are performed server-side via Admin Team APIs and recorded in audit logs.

## Key Screens
- Dashboard, Listings (+ detail/moderation), Users, Brokers, Admin Team, Businesses, Categories, Reports, Audit Logs, Settings.

## Deployment Notes
- Build with `npm run build` and serve `dist/` behind the same domain/proxy as the API when possible (avoids CORS).
- If hosted separately, set `VITE_API_BASE_URL` and ensure backend CORS allows the admin origin.
- All privileged actions are enforced server-side; the UI is not a security boundary.
