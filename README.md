# CHOTU

**Talk to your computer in Roman Urdu or English, like a friend.**

CHOTU is a Pakistan-focused AI desktop assistant. A little cartoon robot walks around your
screen: drag him anywhere and his legs step as he moves, he flips to face the way he is
going, idles with a bob and a blink when you leave him alone, and talks, listens and
thinks with his face and antenna. He sees your screen, points, draws, clicks and calls
tools, all grounded in your second brain (your notes folder).

## Roman Urdu + English

Both languages are first-class, in text and voice:

- Speak Roman Urdu and CHOTU replies in Roman Urdu.
- Speak English and CHOTU answers in English.
- Mix the two the way people naturally talk, and CHOTU understands the full meaning
  and replies in the same natural mix.
- Switch language mid-conversation and CHOTU adapts at once.
- Common Roman Urdu spelling variations are understood by intent, with no lectures
  about spelling. Technical terms stay in English, the way Pakistani users say them.

## Features

- Voice talk: hold the talk keys and speak (Windows: Ctrl+Alt), spoken replies
- Screen awareness: ask about your screen or mark an area
- Point, draw and highlight on screen to explain things
- Click and act in apps, edit files, run commands (off by default, asks first)
- Second brain: your notes folder is the memory
- Memory, reminders, commitments, scheduled jobs, background agents
- Skills you can install or teach, MCP connections you choose
- Web search and fetch
- Models: Gemini (free AI Studio key), Claude, ChatGPT, or local Ollama / LM Studio
- Gemini Live voice mode, which understands and speaks Urdu well
- Safety defaults: actions off, risky steps ask first, no telemetry

## Get the Windows app

Every push to `main` builds the Windows installer on GitHub Actions
(`.github/workflows/windows-build.yml`). Open the repository's **Actions** tab, pick the
latest **Windows build** run, and download the **CHOTU-windows-x64-setup** artifact.
Unzip it and run the setup exe. The build is unsigned, so Windows SmartScreen may warn
the first time: choose "More info" then "Run anyway".

You will need a model: the easiest start is a free Gemini API key from
[AI Studio](https://aistudio.google.com/apikey), added in the app's panel. Keys stay in
your Windows key store, never in this repository.

## Build from source

Needs Rust, Node.js 22+, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)
(on Windows: Visual Studio Build Tools with C++, WebView2).

```bash
git clone https://github.com/kasaam-ali/Chotu.git
cd Chotu/showcase/tauri
(cd sidecar && npm ci && npm test)
./build.sh
```

App icons are generated from `showcase/tauri/src-tauri/icons/icon.svg` with
`cargo tauri icon` (the CI workflow does this before building).

## Settings starters

Copy-paste starters for `~/Chotu/Data/settings.json` (keys stay in the keychain):
[Classic](docs/settings.classic.example.json), [Live](docs/settings.live.example.json).

## Data and privacy

Everything lives locally in `~/Chotu` (Windows: `%USERPROFILE%\Chotu`): settings,
memory, sessions, logs, jobs. There is no telemetry; data goes only to the model and
voice services you pick. See [PRIVACY.md](PRIVACY.md).

## Credits and license

CHOTU is a modified version of [Jarvis](https://github.com/EricTechPro/jarvis) by
Eric Tech, which is based on [Roamies](https://github.com/KenKaiii/Roamies) by Ken Kai,
with Ken Kai's gg-framework as the agent. The walking robot character, CHOTU branding and
Roman Urdu/English language support are new in this version.

License: [AGPL-3.0](LICENSE), same as the original. If you ship changes, share the
source. Other licenses: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
