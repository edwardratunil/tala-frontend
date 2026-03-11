# Tala Mobile (Expo)

This folder contains the **Tala mobile app** (React Native via Expo), initialized to match the **same fonts, icons, and design tokens** used by `tala-frontend`.

## What’s shared from `tala-frontend`

- **Fonts**: `public/fonts/ProductSans-*.ttf` → `mobile/assets/fonts/`
- **Images**: `public/logo.png` (and other shared images) → `mobile/assets/images/`
- **Colors/tokens**: derived from `src/style.css` OKLCH variables → `mobile/src/theme/*`

## Setup

From the repo root:

```bash
cd mobile
npm install
npm run sync-assets
npm run start
```

Then scan the QR code with **Expo Go** on your phone, or run:

```bash
npm run android
```

## Notes

- If you update web fonts or shared images in `public/`, re-run `npm run sync-assets`.
- Backend URLs default to `http://localhost:8000` (API: `/api`). For a real device, set Expo env vars (e.g. your LAN IP):

```bash
# PowerShell example
$env:EXPO_PUBLIC_BACKEND_URL="http://192.168.1.50:8000"
$env:EXPO_PUBLIC_API_BASE_URL="http://192.168.1.50:8000/api"
npm run start
```
