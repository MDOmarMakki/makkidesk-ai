# MakkiDesk AI Desktop

Tauri 2 desktop shell for MakkiDesk AI. Created by [MD Omar Makki](https://mdomarmakki.com) ([OmarMakki.Com](https://omarmakki.com)), maintained by [Tech Makki](https://techmakki.com).

Status: scaffold ready, installer not built yet. The build machine used for this phase had Node but no Rust toolchain, so no `.exe` or `.msi` exists yet. Build steps below produce it on Windows.

## What is real now

- `frontend/` reuses the exact MakkiDesk web UI: Apple style, light gradient burgundy, official AI icons, user selectable Smart Router (coding, writing, research, image, Bangla, default, plus backup AI), PIN lock, local storage, JSON backup.
- `frontend/desktop-bridge.js` routes account opens through Tauri when running as desktop, and does nothing in a browser.
- `src-tauri/src/lib.rs` implements isolated sessions: `open_account` opens each AI account in its own webview window with its own `data_directory` at `sessions/<account-id>/` inside the app data folder. Cookies and logins never mix between accounts. `list_sessions` and `clear_session` manage those folders.
- MakkiDesk never reads or stores an account password. You sign in on the provider page inside the isolated webview.
- `tauri.conf.json` is set for Windows NSIS and MSI bundles, product name MakkiDesk AI, identifier `com.omarmakki.makkidesk`, final B icon with corner AI spark.

## Isolated session design

| Piece | Design |
|---|---|
| Window | One webview window per account, label `account-<id>` |
| Storage | Separate `data_directory` per account, `sessions/<account-id>/` |
| Login | Provider's own page, password never seen by MakkiDesk |
| Smart Router | Selectable per task in the UI, opens the chosen account window, prompt copied to clipboard |
| PIN lock | Existing web UI PIN lock, hash only, local |
| Data | Local storage in the app webview, JSON export and import, no server |

## Build on Windows

Prerequisites: Node 20 or newer, Rust stable from rustup, Microsoft C++ Build Tools, WebView2 runtime (preinstalled on Windows 11).

```powershell
cd desktop
npm install
npm run dev
```

Release installer:

```powershell
npm run build
```

Output lands in `src-tauri/target/release/bundle/nsis/` and `src-tauri/target/release/bundle/msi/`.

First build note: Tauri generates `src-tauri/gen/` and may ask for a `.ico` icon. If so, generate icons from `assets/brand/icon-512.png` in the repo root:

```powershell
npx tauri icon ../assets/brand/icon-512.png
```

## Roadmap after first installer

- In-app multi panel compare
- Quota and limit tracker per account
- BYOK API studio with your own keys
- Encrypted sync, opt in only
- Code signing so SmartScreen does not warn

License: AGPL-3.0, see the repo root LICENSE.
