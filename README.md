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

## 🔗 Quick Links

- 🤖 **Repository:** [github.com/kasaam-ali/Chotu](https://github.com/kasaam-ali/Chotu)
- 🪟 **Windows Installer:** [Actions tab](https://github.com/kasaam-ali/Chotu/actions), latest **Windows build** run, **CHOTU-windows-x64-setup** artifact
- 🔑 **Free Gemini Key:** [AI Studio](https://aistudio.google.com/apikey)

---

## 💡 1. The Idea: A Little Robot on Your Screen

Most desktop assistants hide in a window. CHOTU lives on your screen as a small cartoon
robot. Drag him anywhere and he walks with you: his legs step, his arms swing, and he
turns to face the way he is going. Hold the talk keys, speak in Roman Urdu or English,
and he answers out loud, points at things on your screen, draws to explain, clicks when
you allow it, and calls tools grounded in your own notes.

| Ordinary Assistant | CHOTU |
| :--- | :--- |
| Hidden in a chat window | **A walking robot who lives on your screen** |
| English only | **Roman Urdu and English, both first-class** |
| Types back at you | **Talks, listens, points, draws and clicks** |
| Knows nothing about you | **Your notes folder is his memory (second brain)** |
| Acts without asking | **Risky actions off by default, asks first** |

---

## 🏗️ 2. Architecture

```mermaid
flowchart LR
    A["🎙️ Voice / ⌨️ Text / 🖱️ Drag"] --> B["🤖 CHOTU Robot Overlay\n(Tauri 2 + Vanilla JS)"]
    B --> C["🧠 Node Agent Sidecar\n(gg-framework)"]
    C --> D["✨ Gemini / Claude / ChatGPT / Local"]
    C --> E["📚 Second Brain\n(Your Notes Folder)"]
    C --> F["🛡️ Safety Gate\n(Actions Off by Default)"]
    F --> G["🖱️ Point, Draw, Click, Tools"]
    C --> H["🔊 Spoken Reply\n(Gemini / Fish Audio)"]
```

| Layer | Responsibility | Implementation |
| :--- | :--- | :--- |
| **Desktop Shell** | Robot overlay, tray, global hotkeys, screenshots | Tauri 2 (Rust) |
| **Character** | Walking, idle, listening, speaking and thinking states | Vanilla JavaScript, drawn in code, no image assets |
| **Agent** | Reasoning, tool calls, memory, skills, routines | Node.js 22 sidecar (gg-framework) |
| **Models** | Chat, vision, live voice | Gemini, Claude, ChatGPT, or local Ollama / LM Studio |
| **Voice** | Speech to text and text to speech | Parakeet / Apple recognizer, Gemini or Fish Audio |
| **Memory** | Facts, reminders, commitments, sessions | Local files in `~/Chotu`, nothing leaves your computer |

---

## 🗣️ 3. Roman Urdu and English

Both languages are first-class, in text and voice:

| You Speak | CHOTU Replies |
| :--- | :--- |
| Roman Urdu | Roman Urdu |
| English | English |
| A natural mix of both | The same natural mix |
| Switch mid-conversation | Switches with you at once |

- Common Roman Urdu spelling variations are understood by intent, with no lectures
  about spelling. Technical terms stay in English, the way Pakistani users say them.
- For Roman Urdu voice, Gemini Live mode works best: it understands and speaks Urdu well.

---

## ✨ 4. Features

| Feature | What It Does |
| :--- | :--- |
| 🤖 **Walking Robot** | Drag him anywhere, he walks, flips direction, idles, blinks and watches your cursor |
| 🎙️ **Voice Talk** | Hold Ctrl + Alt and speak, spoken replies in your language |
| 👀 **Screen Awareness** | Ask about your screen, or mark an area and ask about it |
| 👉 **Point and Draw** | Rings, sketches and highlights on screen to explain things |
| 🖱️ **Click and Act** | App control, file edits and commands, off by default |
| 📚 **Second Brain** | Your notes folder is the memory, every chat starts with `AGENTS.md` |
| 🧠 **Memory** | Facts, reminders, commitments and scheduled routines |
| 🧩 **Skills and MCP** | Install skills, connect the services you choose |
| 🌐 **Web** | Web search and fetch tools |
| 🛡️ **Safety** | Actions off, risky steps ask first, no telemetry |

---

## 📚 5. Second Brain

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

Every chat starts with your `AGENTS.md`. Raw notes are cited, never edited.

---

## ⌨️ 6. Shortcuts

| Action | Keys |
| :--- | :--- |
| Talk | Ctrl + Alt |
| Highlight an area | Hold and circle |
| Type | Ctrl + Shift |
| Show CHOTU | Ctrl + Shift + S |

---

## 🚀 7. Install

### Windows

1. Open the [Actions tab](https://github.com/kasaam-ali/Chotu/actions) and pick the
   latest **Windows build** run.
2. Download the **CHOTU-windows-x64-setup** artifact and unzip it.
3. Run the setup exe. It is unsigned, so SmartScreen may ask: choose **More info**,
   then **Run anyway**.
4. On first run, add a free [Gemini key](https://aistudio.google.com/apikey) or sign
   in with Claude or ChatGPT.

### Build From Source

```bash
git clone https://github.com/kasaam-ali/Chotu.git
cd Chotu/showcase/tauri
(cd sidecar && npm ci && npm test)
./build.sh
```

Needs Rust, Node.js 22+, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).
Local models need vision, tool calls, and **32k+ context**.

---

## 🛡️ 8. Safety and Privacy

Risky things start off:

```jsonc
// Change them in the panel. Fixed rules can't be turned off.
{
  "allowActions": false, // file edits, commands, app control
  "skipAllow":    false, // risky steps ask you first
  "rawReadOnly":  true,  // fixed: _raw is never written
  "telemetry":    false  // fixed: nothing goes to the developer
}
```

Data goes only to the model you pick. See [PRIVACY.md](PRIVACY.md).
Settings starters: [Classic](docs/settings.classic.example.json),
[Live](docs/settings.live.example.json), copied into `~/Chotu/Data/settings.json`.
Keys stay in your operating system keychain.

---

## 🛠️ 9. Tech Stack

| Part | Technology |
| :--- | :--- |
| Desktop shell | Tauri 2, Rust |
| Frontend | Vanilla JavaScript, HTML, CSS |
| Agent sidecar | Node.js 22, gg-framework |
| AI models | Gemini, Claude, ChatGPT, Ollama, LM Studio |
| Speech | Parakeet, Apple recognizer, Gemini, Fish Audio |
| Platforms | Windows, macOS, Linux |

---

## 📄 License

[AGPL-3.0](LICENSE). Share source if you ship changes.
Other licenses: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

<p align="center"><sub>Made by Kasaam Ali, for Pakistani users</sub></p>
