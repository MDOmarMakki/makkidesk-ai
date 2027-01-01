# MakkiDesk AI Mobile

Your AI office on your phone. Manage Muse, ChatGPT, Gemini, Claude, DeepSeek, Grok and Perplexity accounts from one calm desk, with a user selectable Smart Router.

Created by [MD Omar Makki](https://mdomarmakki.com) and [OmarMakki.Com](https://omarmakki.com). Maintained by [Tech Makki](https://techmakki.com).

## Status, honestly

- **PWA: ready.** Installable on Android and iPhone, works offline after first load, bottom navigation, touch sized controls.
- **Android native app: planned, not built.** Tauri 2 route and config notes are in [ANDROID.md](ANDROID.md). No APK exists yet.
- **iOS native app: not started.** The PWA is the iPhone route for now.

## Use the PWA

Serve this folder over HTTPS, then open it on your phone:

```bash
cd mobile
python3 -m http.server 8080
```

On the phone, open the page and tap **Install** when the install bar appears, or use the browser menu: Android Chrome, Install app. iPhone Safari, Share, Add to Home Screen.

A PWA needs HTTPS in production. Localhost works for testing on the same machine.

## What is inside

- `manifest.webmanifest`: name, icons, shortcuts to Smart Router and AI Accounts, standalone display.
- `sw.js`: service worker, caches the app shell and AI icons for offline use.
- `mobile.css`: bottom navigation, safe area padding, 44px touch targets, 16px inputs so iOS does not zoom.
- `pwa.js`: service worker registration, install prompt, bottom navigation wired to the app views.
- `index.html`, `app.js`, `styles.css`: the same MakkiDesk UI as web and desktop, Apple style, light gradient burgundy, official AI icons.
- `assets/`: brand icon set and official AI icons, saved locally, no hotlink.

## Privacy

Local first. Accounts, prompts, projects and settings stay in your phone browser storage. Passwords are never read or saved. When you open an AI account, you sign in on the provider's own page. Smart Router copies your prompt and opens the AI you selected for that task type. No server, no tracking, no account with us.

## Roadmap

1. PWA live on omarmakki.com under `/apps/makkidesk-ai/`.
2. Android APK via Tauri 2, GitHub Releases.
3. Quota and limit tracker, BYOK API studio, multi panel compare.
4. Play Store release after real device testing.

License: AGPL-3.0, see the root LICENSE file. MakkiDesk AI is an independent open source project and is not affiliated with or endorsed by Meta, OpenAI, Anthropic, Google, DeepSeek or xAI.
