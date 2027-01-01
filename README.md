![MakkiDesk AI](docs/banner.png)

# MakkiDesk AI

<p align="center"><img src="assets/brand/icon-128.png" alt="MakkiDesk AI icon" width="112" height="112"></p>

### All your AI accounts on one calm desk. You pick the right AI for every job.

[![Latest release](https://img.shields.io/github/v/release/MDOmarMakki/makkidesk-ai?color=6d0f2b)](https://github.com/MDOmarMakki/makkidesk-ai/releases)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-6d0f2b.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/MDOmarMakki/makkidesk-ai?style=social)](https://github.com/MDOmarMakki/makkidesk-ai/stargazers)
[![Free and open source](https://img.shields.io/badge/free-open%20source-2ea44f.svg)](#license)
[![Platform](https://img.shields.io/badge/platform-web%20now%20%7C%20desktop%20planned-blue.svg)](#download)

**Stop hunting through browser tabs.** MakkiDesk AI keeps your Muse, ChatGPT, Gemini, Claude, DeepSeek, Grok and Perplexity accounts organized in one place, then routes each prompt to the AI **you** selected for that kind of work: one AI for coding, another for writing, another for research.

Free and open source. Runs locally in your browser today, with a Tauri desktop app on the roadmap. No hosting, no server cost, no extra sign up, no tracking.

[⬇️ Download the latest release](https://github.com/MDOmarMakki/makkidesk-ai/releases) · [All releases](https://github.com/MDOmarMakki/makkidesk-ai/releases) · [Report an issue](https://github.com/MDOmarMakki/makkidesk-ai/issues)

> **Not affiliated:** MakkiDesk AI is an independent open source project. It is not affiliated with, sponsored by, or endorsed by OpenAI, Anthropic, Google, Meta, xAI, DeepSeek, Perplexity, or any other AI provider. All product names and icons belong to their owners and are used only to identify each service.

---

## ✨ Features

- **🧭 Smart Router, your choice:** set the best AI for coding, writing, research, image prompts, Bangla content and a default, each one selectable. Auto mode reads your prompt and detects the task, manual mode lets you pick every time. A backup AI is ready when a limit runs out.
- **∞ AI Account Hub:** add, edit and delete unlimited accounts with official provider icons, category, status and limit percentage. One click opens the right AI site.
- **💬 Group Chat:** broadcast one prompt to your whole AI team at once.
- **⚖️ Compare Mode:** send the same prompt to 2 or 3 AI tools and judge the answers yourself.
- **👥 Agent Team:** researcher, writer, coder, designer and Bangla voice roles, each mapped to your Smart Router picks.
- **📚 Prompt Library:** save, edit and reuse your best prompts instead of retyping them.
- **🗂️ Projects:** keep project notes and status next to your AI work.
- **🔒 PIN Lock:** optional local PIN so your desk stays yours.
- **💾 Backup:** export and import everything as one JSON file.
- **🎨 Apple style UI:** light gradient burgundy design, frosted glass cards, official AI icons, clean and calm.

## 📸 Screenshots

| Dashboard | Smart Router | AI Accounts |
| --- | --- | --- |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Smart Router](docs/screenshots/smart-router.png) | ![AI Accounts](docs/screenshots/ai-accounts.png) |

| Landing page |
| --- |
| ![Landing](docs/screenshots/landing.png) |

More screenshots live in [`docs/screenshots`](docs/screenshots).

## ⬇️ Download

| Platform | Status | How to get it |
| --- | --- | --- |
| Web (any modern browser) | ✅ Available now, v0.2.0 | [Download the zip from Releases](https://github.com/MDOmarMakki/makkidesk-ai/releases), unzip, open `index.html` |
| Chrome extension | ✅ Available now, v0.1.0 | Load unpacked from the [`extension`](extension) folder, see [extension README](extension/README.md). Chrome Web Store later |
| Windows desktop | 🛣️ Roadmap, Tauri app | Isolated session per account, system tray, real limit tracking |
| macOS / Linux desktop | 🛣️ Roadmap, Tauri app | Same desktop build, planned after Windows |
| Android / iPhone PWA | ✅ Available now | Installable from the [`mobile`](mobile) folder, see [mobile README](mobile/README.md) |
| Android native | 🛣️ Roadmap, Tauri app | Plan and config notes in [mobile/ANDROID.md](mobile/ANDROID.md), no APK yet |

No install, no build step for the web version:

1. Download `makkidesk-ai-v0.2.0.zip` from the [Releases page](https://github.com/MDOmarMakki/makkidesk-ai/releases).
2. Unzip it anywhere on your PC.
3. Open `index.html` in Chrome or any modern browser.
4. Add your AI accounts, set your Smart Router, and start asking.

## 🚀 How it works

1. **Add your accounts.** Name each AI account, pick its provider icon, paste its URL, set a category and a limit percentage. MakkiDesk never asks for or saves your passwords. You sign in on each provider site as usual.
2. **Set your Smart Router.** Coding goes to the AI you trust for code, writing to your favorite writer, research to your best researcher. Your desk, your rules.
3. **Ask once.** Type a prompt, MakkiDesk detects the task in auto mode, copies your prompt, and opens the selected AI tab. Paste and go. Honest flow, no fake API claims.
4. **Compare and broadcast.** Use Group Chat and Compare Mode when one answer is not enough.

## 🔐 Privacy: your data stays yours

MakkiDesk AI is local first. Your accounts list, prompts, projects, router settings and PIN hash live in your own browser storage on your own PC. There is no MakkiDesk server, no account to create, no analytics, and no tracking. Passwords for AI services are never collected or stored. Export a JSON backup any time and move your desk to another machine yourself.

## 🌍 English / বাংলা

**English:** MakkiDesk AI organizes all your AI accounts on one desk and routes every prompt to the AI you selected for coding, writing, research, image work, or Bangla content. Free, open source, and local on your PC.

**বাংলা:** MakkiDesk AI দিয়ে আপনার সব AI অ্যাকাউন্ট এক জায়গায় সাজিয়ে রাখুন। কোডিংয়ের জন্য এক AI, লেখার জন্য আরেক AI, এভাবে কাজ অনুযায়ী নিজেই বেছে দিন কোন AI ব্যবহার হবে। সম্পূর্ণ ফ্রি, ওপেন সোর্স, আর আপনার নিজের পিসিতেই চলে।

## 🛣️ Roadmap

Honest status: the items below are **planned, not built yet**. They will only be listed as features when they actually ship.

- **Tauri desktop app:** isolated session container per account, in-app chat where providers allow it, system tray, auto update.
- **Quota and limit tracker:** clearer remaining limit, reset time, and auto-switch suggestion to your backup AI.
- **BYOK API studio:** bring your own API key for providers that offer one, keys stored locally only.
- **Multi-panel compare:** side by side answers in one window with scoring notes.
- **Prompt templates:** ready-made template packs for coding, marketing, study and content work.
- **Notebook:** notes, files and saved answers attached to each project.
- **Sync options:** optional encrypted sync through your own Cloudflare or WebDAV, off by default.
- **Landing page:** planned home on [omarmakki.com](https://omarmakki.com).

## 🛠️ Build from source

The web version needs no build at all. Clone and open:

```bash
git clone https://github.com/MDOmarMakki/makkidesk-ai.git
cd makkidesk-ai
# open index.html in your browser
```

## 🙏 Credit

Created by [MD Omar Makki](https://mdomarmakki.com) ([MDOmarMakki.Com](https://mdomarmakki.com) · [OmarMakki.Com](https://omarmakki.com)), maintained by [Tech Makki](https://techmakki.com).

Official AI brand icons are saved locally in `assets/icons/`, sourced from the Simple Icons CDN and official site favicons, used only to identify each service. All trademarks belong to their owners.

## License

Free and open source under [AGPL-3.0](LICENSE). Copyright 2026 MD Omar Makki, maintained by Tech Makki.

---

**Keywords:** AI account manager, multi AI workspace, Smart Router, ChatGPT account manager, Claude account manager, Gemini account manager, Muse AI manager, AI group chat, compare AI answers, AI agent team, prompt library, AI dashboard, AI office, free AI tools, open source AI app, BYOK, AI limit tracker
