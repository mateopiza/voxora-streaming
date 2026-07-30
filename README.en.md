<div align="center">
  <br />
  <p align="center">
    <img src="packages/design-system/Ico/icon-256.png" alt="VØXORA Live Icon" width="128" style="border-radius: 28px; box-shadow: 0 20px 40px rgba(139, 92, 246, 0.3);" />
  </p>

  <h1 align="center" style="font-family: 'Space Grotesk', sans-serif; font-size: 3.2rem; font-weight: 300; letter-spacing: 0.1em; color: #0D0816;">
    VØXORA <span style="color: #22D3EE; font-weight: 700; letter-spacing: 0.2em;">LIVE</span>
  </h1>

  <p align="center" style="font-size: 1.35rem; font-weight: 600; color: #8B5CF6; max-width: 650px;">
    <strong>“You speak your language, the world listens to you”</strong>
  </p>

  <p align="center" style="font-size: 1.05rem; color: #4B5563; max-width: 800px;">
    An Open Source suite for live production, real-time voice translation with voice cloning, lip-sync, omni-channel chat with CRM, and multi-platform RTMP restreaming.
  </p>

  <p align="center">
    <strong>🌐 Language / Idioma:</strong> 
    <a href="README.en.md"><strong>English</strong></a> | 
    <a href="README.md"><strong>Español (README.md)</strong></a>
  </p>

  <br />

  <!-- Actual Functional Status Badges -->
  <p align="center">
    <a href="#-actual-functional-status-of-the-ecosystem"><img src="https://img.shields.io/badge/OBS_Plugin-97%25_Real_Functional-10B981.svg?style=for-the-badge&logo=obsstudio" alt="OBS Plugin 97%" /></a>
    <a href="#-actual-functional-status-of-the-ecosystem"><img src="https://img.shields.io/badge/Desktop_App-85%25_Real_Functional-3B82F6.svg?style=for-the-badge&logo=electron" alt="Desktop App 85%" /></a>
    <a href="#-actual-functional-status-of-the-ecosystem"><img src="https://img.shields.io/badge/Web_App-70%25_Real_Functional-8B5CF6.svg?style=for-the-badge&logo=react" alt="Web App 70%" /></a>
    <a href="#-actual-functional-status-of-the-ecosystem"><img src="https://img.shields.io/badge/Extension-70%25_Real_Functional-EC4899.svg?style=for-the-badge&logo=googlechrome" alt="Extension 70%" /></a>
  </p>

  <p align="center">
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-22D3EE.svg?style=flat-square" alt="License MIT" /></a>
    <a href="ARCHITECTURE.md"><img src="https://img.shields.io/badge/Architecture-Monorepo-8B5CF6.svg?style=flat-square" alt="Architecture" /></a>
    <a href="OBS_DELAY_MATH_LOGIC.md"><img src="https://img.shields.io/badge/OBS_Math-Lip--Sync-EC4899.svg?style=flat-square" alt="OBS Math" /></a>
    <a href="TESTING_AND_VERIFICATION.md"><img src="https://img.shields.io/badge/Tests-100%25_Verified-10B981.svg?style=flat-square" alt="Tests Verified" /></a>
  </p>

  <br />
</div>

---

## 📊 Actual Functional Status of the Ecosystem

| Component | Status | Progress | Operational Features |
| :--- | :---: | :---: | :--- |
| **📹 03 OBS Plugin** | 🟢 **97% Real Functional** | `[███████████████████░]` | Interactive control Dock, Dubbing Studio, overlay subtitles browser source, encrypted WebSockets (AES-256-GCM), and real-time native C++ DLL. |
| **🖥️ 01 Desktop App** | 🟢 **85% Real Functional** | `[█████████████████░░░]` | Full audio/video pipeline, native Naudiodon audio capture, C++ virtual camera driver, local Express server, workers, and multi-channel RTMP restreaming. |
| **🌐 04 Voxora Website** | 🟡 **70% Real Functional** | `[██████████████░░░░░░]` | TanStack/Vite web portal, Supabase Cloud authentication, Bold payment gateway, Cloud Workers, and Python dictionary automation scripts. |
| **🧩 02 Browser Extension** | 🟡 **70% Real Functional** | `[██████████████░░░░░░]` | Manifest V3 extension, live subtitle injection into web video players, floating control overlay, and local App/Supabase synchronization. |

---

## 🎯 Use Case Versatility: From Adult Entertainment to Google Meet

VOXORA was originally conceived and **designed for demanding live streaming in the adult entertainment & webcamming industry** (platforms like Chaturbate, Stripchat, Camsoda, etc.), where international audience retention, real-time monetization, and privacy are critical.

However, thanks to its clean modular architecture, VOXORA is **100% adaptable, secure, and functional for any global communication scenario**:

- 🏢 **Corporate Business Meetings**: Seamless integration via virtual camera and auxiliary microphone into **Google Meet**, **Microsoft Teams**, or **Zoom**.
- 🎓 **Webinars & International Education**: Teach classes in your native language while students listen smoothly in English, Spanish, Portuguese, French, or Japanese.
- 🎮 **eSports & Content Creators**: Simultaneous multi-streaming to **Twitch**, **Kick**, and **YouTube Live** preserving your cloned voice in English while speaking your native language.

```mermaid
graph LR
    User["🗣️ Streamer / Speaker\n(Speaks Native Language)"]
    VOXORA["⚡ VØXORA Core Pipeline"]

    User --> VOXORA

    subgraph AdultIndustry ["🔞 Adult Entertainment / Camming"]
        CB["Chaturbate / Stripchat / Camsoda"]
    end

    subgraph StreamingInd ["🎮 Mainstream Streaming"]
        Twitch["Twitch / Kick / YouTube Live"]
    end

    subgraph Corporate ["💼 Corporate Environments"]
        Meet["Google Meet / Zoom / Teams"]
    end

    VOXORA --> AdultIndustry
    VOXORA --> StreamingInd
    VOXORA --> Corporate
```

---

## 🎨 Brand Essence & UI Modules

VOXORA's visual identity implements the **"Vocal Glass"** design system — a pastel glassmorphic aesthetic featuring violet (`#8B5CF6`), cyan (`#22D3EE`), and pink (`#EC4899`) tones.

```mermaid
graph TD
    subgraph CoreSuite ["VØXORA Live — Production Suite"]
        Voice["🎙️ VOXORA Voice\n(STT + LLM + Cloned TTS)"]
        Studio["📹 VOXORA Studio\n(Scene Camera + Overlays + Lip-Sync)"]
        Connect["💬 VOXORA Connect\n(OmniChat Feed + Viewer CRM)"]
        Agent["🤖 VOXORA Agent\n(Passive Advisor + Automated Copilot)"]
        Mixer["🎛️ VOXORA Mixer\n(4 Channels + Auto Ducking)"]
    end

    Voice --> Studio
    Studio --> Connect
    Connect --> Agent
    Agent --> Mixer
```

### 🧰 Core Suite Modules:

- **🎙️ VOXORA Voice**: Speech recognition (Groq Whisper), contextual LLM translation, and cloned voice synthesis powered by **ElevenLabs**.
- **📹 VOXORA Studio**: Live scene production, zoom, mirror, transparent overlays, and native C++ lip-sync camera driver.
- **💬 VOXORA Connect**: Unified multi-platform chat feed with per-viewer CRM cards to highlight VIP supporters and maximize revenue.
- **🤖 VOXORA Agent**: *Advisor* mode (passive optimization suggestions) and *Copilot* mode (automated chat reply suggestions via Playwright).
- **🎛️ VOXORA Audio Mixer**: 4-channel live audio mixer (Microphone, Music, Translated Voice, Ambience) with automatic background ducking.

---

## 📁 Monorepo Architecture

The monorepo is consolidated under the standard `apps/` and `packages/` structure:

```
VOXORA/
├── 📄 package.json                     # Master package.json with npm workspaces
├── 📄 README.md                        # Primary documentation in Spanish
├── 📄 README.en.md                     # Primary documentation in English (this file)
├── 📄 ARCHITECTURE.md                  # Infrastructure & Data Flow Master Architecture
├── 📄 OBS_DELAY_MATH_LOGIC.md          # 📐 Mathematical Logic, Equations & OBS Video Delay
├── 📄 TESTING_AND_VERIFICATION.md      # 🧪 Automated Test Suite & QA Specification
├── 📄 CONTRIBUTING.md                  # Developer Contribution Guidelines
├── 📄 CODE_OF_CONDUCT.md               # Community Code of Conduct
├── 📄 SECURITY.md                      # Vulnerability Disclosure Policy
├── 📄 LICENSE                          # Open Source License (MIT)
├── 📄 .env.example                     # Centralized Environment Variables Template
├── 📄 .env                             # Local Sanitized Environment Variables
│
├── 📁 apps/                            # Applications
│   ├── 📁 desktop/                     # (@voxora/desktop) - Electron + Express + Native C++
│   ├── 📁 extension/                   # (@voxora/extension) - Manifest V3 Browser Extension
│   ├── 📁 obs-plugin/                  # (@voxora/obs-plugin) - OBS Studio Dock & Overlay
│   └── 📁 website/                     # (@voxora/website) - TanStack/Vite Web Portal & Worker
│
└── 📁 packages/                        # Shared Packages
    └── 📁 design-system/               # (@voxora/design-system) - UI Tokens & Brand Assets
```

---

## 📐 Specialized Technical Documentation

For deeper engineering insights, explore our dedicated technical manuals:

- 🏗️ **[ARCHITECTURE.md](ARCHITECTURE.md)**: Infrastructure diagrams, WebSocket protocol contracts, and Supabase schema.
- 📐 **[OBS_DELAY_MATH_LOGIC.md](OBS_DELAY_MATH_LOGIC.md)**: Technical infographics, End-to-End latency equations ($\Delta T_{\text{total}}$), C++ frame buffer algorithm, and OBS video delay filters.
- 🧪 **[TESTING_AND_VERIFICATION.md](TESTING_AND_VERIFICATION.md)**: Test matrix covering Vitest unit tests, Playwright E2E automation, C++ native verification, and installer smoke tests.

---

## 🛠️ Prerequisites & Quickstart

### System Requirements:
- **Node.js**: `v20.x` or higher.
- **npm**: `v10.x` or higher.
- **Python**: `3.10+` (required for translation dictionaries and C++ build tools).

### Quick Installation:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/mateopiza/voxora-streaming.git
   cd voxora
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```

3. **Install global monorepo dependencies**:
   ```bash
   npm install
   ```

4. **Run any application**:
   ```bash
   # Launch Electron Desktop App
   npm run dev:desktop

   # Launch Web Portal
   npm run dev:website

   # Build Browser Extension
   npm run dev:extension

   # Launch OBS Plugin & Dock
   npm run dev:obs
   ```

---

## ❓ Troubleshooting

<details>
<summary><strong>1. Translated audio is not playing in OBS Studio</strong></summary>
<br />
Ensure the Desktop App is running and that local WebSocket port <code>ws://127.0.0.1:8788</code> is not blocked by a local firewall. Verify that <code>DUBBING_ENC_KEY</code> matches in both <code>.env</code> files.
</details>

<details>
<summary><strong>2. C++ native module build failure (virtual-camera-win)</strong></summary>
<br />
Ensure <strong>Visual Studio Build Tools</strong> is installed with "Desktop development with C++" workload, then execute <code>npm run rebuild:win --workspace=apps/desktop</code>.
</details>

---

## 🙏 Special Acknowledgements & Credits

The development of this cutting-edge ecosystem was made possible through collaborative engineering with advanced AI and agentic coding platforms:

- 🤖 **Kimi k3**: For exceptional logical reasoning, mathematical optimization, and real-time system architecture.
- 🧠 **Claude (Anthropic)**: For contextual code synthesis, precision refactoring, and fluent technical documentation.
- ⚡ **Antigravity (Google DeepMind)**: For advanced agentic coding orchestration, resilient system design, and continuous integration.

---

## 📜 Open Source Licenses & Attribution

VØXORA is licensed under the **MIT License** (see [LICENSE](LICENSE)).

Special thanks to the open-source libraries powering this project:
- **Electron** (MIT) — Desktop cross-platform shell.
- **React** (MIT) — UI framework.
- **Vite & esbuild** (MIT) — Bundlers and dev server.
- **TailwindCSS** (MIT) — Utility-first styling.
- **FFmpeg & ffmpeg-static** (LGPL / GPL) — Audio/video processing.
- **Naudiodon** (MIT) — Native PCM audio capture.
- **Supabase JS Client** (MIT) — Database and auth client.
- **Lucide Icons** (ISC) — Vector icons.
- **Playwright & Vitest** (Apache 2.0 / MIT) — Testing infrastructure.
