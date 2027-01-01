# MakkiDesk AI Android plan (Tauri 2)

Status: plan and config notes only. No APK or AAB has been built yet, and none is claimed.

## Route

The desktop app already uses Tauri 2 (`../desktop/`). The same frontend and Rust core can target Android, so MakkiDesk does not need a second codebase.

## Config notes

In `desktop/src-tauri/tauri.conf.json` the identifier is already `com.omarmakki.makkidesk`. For Android, Tauri generates the Android project under `desktop/src-tauri/gen/android/` on first init. That generated folder should be committed once created so signing and manifest edits stay reviewable.

Planned Android settings:

- App name: MakkiDesk AI
- Package: `com.omarmakki.makkidesk`
- Min SDK: 24 (Android 7.0), target SDK: latest stable at build time
- Icon: `assets/brand/icon-512.png`, adaptive icon with burgundy background `#6d0f2b`
- Permissions: internet only. No contacts, no storage, no location.
- Isolated sessions: one webview data directory per AI account, same model as desktop `open_account`. Android WebView profile isolation must be verified on a real device before release, because provider sign-in behaviour differs from desktop.
- PIN lock and local storage carry over from the web UI. Passwords are never read or stored, sign-in happens on the provider page.

## Build steps (needs Android toolchain)

Prerequisites: Rust stable with Android targets, Android Studio SDK and NDK, JDK 17, `ANDROID_HOME` and `NDK_HOME` set.

```bash
cd desktop
npm install
npx tauri android init
npm run tauri -- android dev    # run on a connected device or emulator
npm run tauri -- android build  # release APK and AAB
```

Release signing needs the owner's own keystore. The keystore and its passwords must never be committed to this repo. Keep them in a password manager and inject them in CI as secrets.

## Release path

1. PWA first: installable today, no store review, works on Android and iOS.
2. Android APK from GitHub Releases for direct install.
3. Play Store AAB later, after real-device session isolation testing and a privacy policy URL is live.

## Honest limits

- Provider sites can change sign-in flows and may block embedded webviews. The PWA route, which opens the provider in the phone browser, is the safe fallback.
- iOS native build needs a Mac and an Apple developer account. The PWA covers iPhone in the meantime.
