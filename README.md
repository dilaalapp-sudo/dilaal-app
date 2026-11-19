# DILAAL Marketplace (Monorepo Workspace)

This workspace contains the DILAAL platform components:

- **`diaal-main/`** — Web app (React + Vite) and Express API server (`server.ts`)
- **`diaal-main/expo-app/`** — Mobile app (Expo / React Native)
- **`admin/`** — Admin panel (Vite + React)

## Quick start
```bash
# Web/API
cd diaal-main
npm install
npm run dev

# Admin
cd ../admin
npm install
npm run dev

# Expo
cd ../diaal-main/expo-app
npm install
npm start
```

## Quality checks
Each package supports typecheck/lint/build and basic smoke tests:
- `diaal-main`: `npm run lint`, `npm test`, `npm run build`
- `admin`: `npm run typecheck`, `npm test`, `npm run build`
- `diaal-main/expo-app`: `npm run typecheck`, `npm test`

## CI
GitHub Actions workflow: `diaal-main/.github/workflows/ci.yml` (web, admin, expo jobs).

## Releases & production
- See `RELEASES.md` for APK/AAB distribution and Git LFS guidance.
- See `PRODUCTION_CHECKLIST.md` for required external integrations, credentials, and launch steps.
