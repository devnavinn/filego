# FileGo mobile app

An Expo (React Native) app for Android, with iOS to follow. Home, categories, search and the
tab bar are native screens. Each tool opens the website's `/app/tools/<category>/<tool>`
page in a WebView, so every web tool works in the app and web fixes reach it with no new
release.

## How it fits with the website

- The WebView adds `FileGoApp/1.0` to its user agent. `lib/native-app.ts` on the website
  detects it and hides ads, the site navbar and footer, prices, purchase links and the Google
  sign-in button. Google blocks OAuth inside WebViews; email and GitHub sign-in still work.
- No purchases happen in the app. It only shows the Pro plan and photo credits the user
  already has (`/app/account`). `/pricing` is blocked in the WebView.
- Web downloads (`<a download href="blob:…">`) are caught by `src/lib/download-bridge.ts`,
  written to the app's cache, then offered as **Save to device** (system folder picker) or
  **Share**.
- Links to `/tools/<category>/<tool>` open the native tool screen. Other sites open in the
  browser.
- The tool list comes from the website's `lib/tools-data.ts`. After adding a tool there, run
  `npm run sync-tools` and ship a new build.

## Develop

Needs **Node 22.13 or newer** (Expo SDK 58).

```bash
cd mobile
npm install
npx expo run:android          # dev build on an emulator or a USB device
# or, without Android Studio:
npx eas-cli@latest build --profile development --platform android
npx expo start                # then open the dev build
```

To test web changes before deploying them, point the app at a preview deploy:
`EXPO_PUBLIC_SITE_URL=https://<preview>.vercel.app npx expo start`.

Before committing: `npm run typecheck && npm run lint`.

## Release to Google Play

1. Deploy the website first: the app needs `/app/tools/...` and `/app/account` to be live.
2. `npx eas-cli@latest login`, then `npx eas-cli@latest init` (links the project; adds `extra.eas.projectId`).
3. `npx eas-cli@latest build --platform android --profile production` → `.aab`.
4. Create the app in Play Console (package `in.filego.app`). Upload the first `.aab` by hand,
   then later ones with `npx eas-cli@latest submit --platform android` (internal track; needs a
   Play service-account key).
5. Store listing: privacy policy `https://www.filego.in/privacy`, the Data safety form,
   content rating, and screenshots.
6. New accounts must run a closed test with 12+ testers for 14 days before production access.

Raise `android.versionCode` in `app.json` for every Play upload.
