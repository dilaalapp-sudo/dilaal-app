# Production Readiness Checklist

## External accounts & credentials required
- **Supabase:** production project URL/keys, RLS policies, storage buckets, auth settings.
- **Escrow/payments:** licensed banking/escrow partner, production payment rails (Stripe/mobile money/bank wire), webhook secrets, compliance/KYC/AML processes. Current implementation includes sandbox milestone flows.
- **SMS/OTP:** Twilio or local SMS gateway credentials for real verification delivery.
- **Push notifications:** Expo/EAS project config, FCM/APNs credentials, backend push sender.
- **Maps/calls/media:** any third-party API keys and platform permissions required by enabled features.

## App release
- Host Privacy Policy and Terms URLs; ensure in-app links match.
- Complete Google Play Data Safety and Apple privacy disclosures accurately.
- Use signed release builds (AAB for Play Store), versioning, and store assets/screenshots.
- Verify permissions are minimal and justified.

## Operations
- Set production `CORS_ORIGIN`, secrets, and `ESCROW_MODE` appropriately.
- Persist admin settings in env/config store (runtime `PUT /api/admin/settings` updates current process only).
- Enable monitoring/logging, backups, and incident response for Supabase and backend services.

## Testing
- Run `npm run lint` / `npm run typecheck` / `npm test` in `diaal-main`, `admin`, and `diaal-main/expo-app` before release.
- Perform manual QA for auth, listing CRUD, moderation, chat, payments/escrow milestones, and account export/delete flows.
