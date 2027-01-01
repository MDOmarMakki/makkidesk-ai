# MakkiDesk AI Plan

Owner decisions (2027-01-01): name **MakkiDesk AI**, MD Omar Makki branding, landing page on **omarmakki.com** (planned URL desk.omarmakki.com, not deployed), Smart Router user selectable, free local run with no hosting needed.

Credit everywhere: Created by MD Omar Makki (https://mdomarmakki.com), Maintained by Tech Makki (https://techmakki.com).

## What it is

One desktop app to manage many AI accounts: Muse, ChatGPT, Gemini, Claude, DeepSeek, Grok, Perplexity and more. Group chat, compare mode, limit tracking, prompt library, projects, agent team.

## MVP scope (v1)

1. AI Accounts: add account, isolated session per account, category tags, one click switch.
2. Smart Router: user selects AI per task type (coding, writing, research, image prompt, Bangla content, default). Auto mode reads the prompt and routes to the selected AI. Manual mode asks every time. Backup AI suggestion when a limit finishes.
3. Group Chat: one prompt to many accounts, answers in one thread.
4. Compare: same prompt, answers side by side.
5. Limit Tracker: limit left bar, reset time, ready or limit soon status.
6. Prompt Library: save, category, search, one click use.
7. PIN lock and encrypted local backup.
8. English UI first, Bangla option later.

Later: Agent Team roles, Project Workspace, PC control with user approval and safety log, browser extension capture, Makki Smart Bookmark Manager connect, Android app.

## Tech choice

Recommendation: **Tauri 2 + React + TypeScript**.

- Small installer, fast, low RAM, good for a local app with many web sessions.
- Rust side handles secure storage, PIN lock, encrypted backup.
- Windows first, macOS and Linux from the same code, Android possible later.
- Electron is easier to start but heavy, bigger installer, more RAM with many AI tabs. Use only if Tauri webview session isolation blocks a must have feature.

## Free run, hosting, domain

- The app runs free on the user PC. No hosting, no server, no domain needed to use it.
- Downloads and updates from GitHub Releases, free.
- Optional sync later through the user own Cloudflare free tier (Worker plus R2 or KV), encrypted before upload. The owner pays nothing for user sync.
- Landing page planned on omarmakki.com, suggested desk.omarmakki.com. Static page, free hosting on Cloudflare Pages. Not deployed yet, owner approval needed before any DNS or deploy step.

## License note

Two routes:

1. **Original code (recommended):** build fresh with our own UI and Smart Router. Full branding, choose AGPL-3.0 like Makki Smart Bookmark Manager so nobody can take the code and sell a closed paid copy. Owner can still do a paid Pro or cloud version later.
2. **Fork route:** the reference project itsmebillah/headquarter is Apache 2.0 and is itself a fork of Claude Session Manager. Forking is legal with original credit kept in README and license notices, but the product would carry fork history and less clean branding.

Recommendation: original code, AGPL-3.0, credit line Created by MD Omar Makki, Maintained by Tech Makki.

## Security rules

- Never save AI account passwords. Sessions stay isolated per account.
- PIN lock for the app, encrypted local backup, no telemetry by default.
- PC control only with clear user approval per action, with a visible safety log.
- No fake connected state. If a service blocks embedded login, say so and offer open in browser.

## Roadmap

- Phase 0: prototype UI and landing page (this folder), owner design approval.
- Phase 1: Tauri shell, account containers, add and switch account, PIN lock.
- Phase 2: Smart Router selectable rules, auto and manual mode, limit tracker.
- Phase 3: Group Chat, Compare, Prompt Library, encrypted backup and restore.
- Phase 4: GitHub repo under MDOmarMakki, README with screenshots, first Windows release, landing page on desk.omarmakki.com after owner approval.
- Phase 5: Agent Team, Projects, extension capture, optional Cloudflare sync, Android test.

## Branding checklist

- [ ] Name MakkiDesk AI final
- [ ] Logo M mark, transparent background icon files
- [ ] Credit in app sidebar, About, README, landing footer
- [ ] GitHub repo github.com/MDOmarMakki, topics: ai, ai-tools, chatgpt, claude, gemini, desktop-app, tauri, bangladesh
- [ ] Landing desk.omarmakki.com after approval, download button to GitHub Releases
- [ ] Screenshots 1280x800 for README and landing
- [ ] AGPL-3.0 LICENSE with copyright MD Omar Makki
