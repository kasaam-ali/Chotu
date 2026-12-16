<div align="center">

<img src="showcase/tauri/src-tauri/icons/icon.svg" width="180" alt="CHOTU, a little cartoon robot who walks around your screen">

<h1>CHOTU</h1>

<p><strong>Talk to your computer in Roman Urdu or English.</strong></p>

<p>A little robot who walks around your screen. He sees your screen, points, draws, clicks and calls tools, all grounded in your second brain.</p>

<p>
<img alt="Platforms" src="https://img.shields.io/badge/Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-desktop-1f883d?style=flat-square">
<img alt="Languages" src="https://img.shields.io/badge/Roman%20Urdu%20%C2%B7%20English-first--class-2fb457?style=flat-square">
<img alt="Models" src="https://img.shields.io/badge/Gemini%20%C2%B7%20Claude%20%C2%B7%20ChatGPT%20%C2%B7%20local-models-d97757?style=flat-square">
<img alt="License" src="https://img.shields.io/badge/license-AGPL--3.0-0969da?style=flat-square">
</p>

<p><a href="#install">Install</a> · <a href="#how-it-works">How it works</a> · <a href="#roman-urdu-and-english">Roman Urdu and English</a> · <a href="#second-brain">Second brain</a> · <a href="#models">Models</a> · <a href="#safety">Safety</a></p>

</div>

## Install

Windows: download the installer from the latest **Windows build** run in the
[Actions tab](https://github.com/kasaam-ali/Chotu/actions), under Artifacts
(**CHOTU-windows-x64-setup**). Unzip it and run the setup exe. It is unsigned, so
SmartScreen may ask: choose **More info**, then **Run anyway**.

Build from source instead:

```bash
git clone https://github.com/kasaam-ali/Chotu.git
cd Chotu/showcase/tauri
(cd sidecar && npm ci && npm test)
./build.sh
```

- Needs Rust, Node.js 22+, [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)

## How it works

```md
# how-it-works.md

1. Hold Ctrl + Alt and talk
2. CHOTU reads your notes
3. He answers out loud
4. He points, draws or clicks
```

Drag CHOTU anywhere on your screen and he walks with you: his legs step, his arms
swing, and he turns to face the way he is going. Leave him alone and he idles with
a soft bob and a blink, watching your cursor. He listens with his ears up, talks
with his mouth and antenna, and thinks with three dots over his head.

## Roman Urdu and English

Both languages are first-class, in text and voice:

```md
# languages.md

- Speak Roman Urdu, CHOTU replies in Roman Urdu
- Speak English, CHOTU answers in English
- Mix the two, CHOTU replies in the same natural mix
- Switch mid-conversation, CHOTU switches with you
```

- Common Roman Urdu spelling variations are understood by intent, with no lectures
  about spelling. Technical terms stay in English, the way Pakistani users say them.
- For Roman Urdu voice, Gemini Live mode works best: it understands and speaks Urdu well.

## Second brain

Your notes folder is the memory.

```
your-notes/
├── AGENTS.md
├── _context/
│   └── index.md
├── _raw/
├── _research/
├── projects/
│   └── index.md
└── .agents/
```

```md
# AGENTS.md

- Read _context first
- Cite _raw, never edit it
- Put outputs in _research
```

- Every chat starts with your `AGENTS.md`

## Shortcuts

```md
# shortcuts.md

talk       Ctrl + Alt
highlight  hold and circle the area
type       Ctrl + Shift
show       Ctrl + Shift + S
```

## Models

```md
# models.md

- Gemini    free key, AI Studio
- Claude    subscription
- ChatGPT   subscription
- Local     Ollama, LM Studio
```

- Free Gemini key: [AI Studio](https://aistudio.google.com/apikey)
- Local models need vision, tool calls, **32k+ context**

## Safety

Risky things start off. Defaults:

```jsonc
// Change them in the panel. Fixed rules can't be turned off.
{
  "allowActions": false, // file edits, commands, app control
  "skipAllow":    false, // risky steps ask you first
  "rawReadOnly":  true,  // fixed: _raw is never written
  "telemetry":    false  // fixed: nothing goes to the developer
}
```

- Data goes only to the model you pick ([PRIVACY.md](PRIVACY.md))

## Settings

- Starters to copy into `~/Chotu/Data/settings.json` (keys stay in the keychain): [Classic](docs/settings.classic.example.json), [Live](docs/settings.live.example.json)

---

## Credits

- Based on [Jarvis](https://github.com/EricTechPro/jarvis) by Eric Tech
- Jarvis is based on [Roamies](https://github.com/KenKaiii/Roamies) by Ken Kai
- Agent: Ken Kai's [gg-framework](https://github.com/KenKaiii/gg-framework)
- Modified by Kasaam Ali, 2026: renamed to CHOTU, walking robot character, Roman Urdu and English
- License: [AGPL-3.0](LICENSE). Share source if you ship changes
- Other licenses: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

<sub>Not affiliated with Marvel, Disney or Valve.</sub>

<p align="center"><sub>Made by Kasaam Ali, for Pakistani users</sub></p>
