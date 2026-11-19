# Releases & Binary Distribution

Large binaries (APK/AAB) must not be committed directly to the main Git history when they exceed GitHub limits.

## Recommended options
1. **GitHub Releases (preferred):** Attach `*.apk` / `*.aab` files to a tagged release.
2. **Git LFS:** Track binaries via Git LFS for repositories that must version them.

## Git LFS setup
```bash
git lfs install
git lfs track "*.apk"
git lfs track "*.aab"
git add .gitattributes
git commit -m "Track mobile binaries with Git LFS"
```

## Notes
- APKs are currently gitignored at the repo root (`*.apk`) to prevent accidental commits.
- Build artifacts live under `diaal-main/expo-app/android/app/build/outputs/apk/` locally.
- For Play Store distribution, prefer uploading an **AAB** (`bundleRelease`) rather than APK.
