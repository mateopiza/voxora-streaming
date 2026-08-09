<div align="center">
  <br />
  <p align="center">
    <img src="packages/design-system/Ico/banner.png" alt="VØXORA Live Banner" width="100%" style="border-radius: 12px; box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);" />
  </p>
  <p align="center">
    <img src="packages/design-system/Ico/icon-256.png" alt="VØXORA Live Icon" width="128" style="border-radius: 28px; box-shadow: 0 20px 40px rgba(139, 92, 246, 0.3);" />
  </p>

  <h1 align="center" style="font-family: 'Space Grotesk', sans-serif; font-size: 3.2rem; font-weight: 300; letter-spacing: 0.1em; color: #0D0816;">
    VØXORA <span style="color: #22D3EE; font-weight: 700; letter-spacing: 0.2em;">LIVE</span>
  </h1>

  <p align="center" style="font-size: 1.35rem; font-weight: 600; color: #8B5CF6; max-width: 650px;">
    <strong>Real-Time AI Voice Translation &amp; Streaming Infrastructure</strong>
  </p>

  <p align="center" style="font-size: 1.05rem; font-style: italic; color: #6B7280; max-width: 650px;">
    “You speak your language, the world listens to you”
  </p>

  <p align="center" style="font-size: 1.05rem; color: #4B5563; max-width: 800px;">
    Low-latency speech translation and voice synthesis platform integrating desktop audio processing, OBS, browser overlays, virtual camera/audio devices, and multi-platform streaming — voice cloning, lip-sync, omni-channel chat with CRM, and multi-platform RTMP restreaming, presented here as an architecture &amp; engineering case study.
  </p>

  <div align="center" style="background-color: rgba(34, 211, 238, 0.1); border: 1px solid rgba(34, 211, 238, 0.35); border-radius: 12px; padding: 15px; max-width: 750px; margin: 20px 0;">
    <h3 style="margin-top: 0; color: #22D3EE;">🚀 Try it live / Download working build</h3>
    <p style="margin-bottom: 0; font-size: 1.1rem; color: #D1D5DB;">
      A production build of the <strong>VØXORA OBS Plugin</strong> is currently available for download at <a href="https://www.tryvoxora.live">tryvoxora.live</a>. This public repository is a <strong>portfolio / reference version</strong> of the architecture and selected implementation components; the production codebase and deployment artifacts are maintained separately.
    </p>
    <video src="docs/media/voxora-live-demo.mp4" controls width="100%" style="border-radius: 8px; margin-top: 14px;"></video>
  </div>

  <div align="center" style="background-color: rgba(139, 92, 246, 0.1); border: 1px solid rgba(139, 92, 246, 0.3); border-radius: 12px; padding: 15px; max-width: 750px; margin: 20px 0;">
    <h3 style="margin-top: 0; color: #8B5CF6;">🎙️ VOXORA Translate Module</h3>
    <p style="margin-bottom: 0; font-size: 1.1rem; color: #D1D5DB;">
      Originally developed for the demanding live-creator market — including webcam streaming — where <strong>latency, privacy, and international audience interaction</strong> are critical design constraints. Its modular architecture generalizes to Google Meet, Twitch, Zoom, and Education use cases.
    </p>
  </div>

  <div align="center" style="background-color: rgba(34, 211, 238, 0.08); border: 1px solid rgba(34, 211, 238, 0.35); border-radius: 12px; padding: 14px 18px; max-width: 750px; margin: 10px 0;">
    <p style="margin: 0; font-size: 0.98rem; color: #374151;">
      📁 <strong>Architecture &amp; engineering showcase.</strong> This repository documents the design and implementation of a real product. Selected components ship in production (see above); the rest is shared for <strong>portfolio purposes</strong> — reference code and design docs, not a fully packaged, one-click product. Licensed under <strong>MIT</strong> so anyone can study, reuse, or build on it.
    </p>
  </div>

  <p align="center">
    <strong>🌐 Language / Idioma:</strong> 
    <a href="README.md"><strong>English</strong></a> | 
    <a href="README.es.md"><strong>Español (README.es.md)</strong></a>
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

## ⚡ Core Pipeline at a Glance

```mermaid
graph LR
    Mic["🎙️ Microphone"] --> STT["📝 STT\n(Groq Whisper)"]
    STT --> MT["🌍 Translation\n(LLM)"]
    MT --> TTS["🗣️ Voice Synthesis\n(Cloned TTS)"]
    TTS --> OBS["📹 OBS / Streaming Output"]
```

---

## 📊 Actual Functional Status of the Ecosystem

| Component | Status | Progress | Operational Features |
| :--- | :---: | :---: | :--- |
| **📹 03 OBS Plugin** | 🟢 **97% Real Functional** | `[███████████████████░]` | Interactive control Dock, Dubbing Studio, overlay subtitles browser source, encrypted WebSockets (AES-256-GCM), and real-time native C++ DLL. |
| **🖥️ 01 Desktop App** | 🟢 **85% Real Functional** | `[█████████████████░░░]` | Full audio/video pipeline, native Naudiodon audio capture, C++ virtual camera driver, local Express server, workers, and multi-channel RTMP restreaming. |
| **🌐 04 Voxora Website** | 🟡 **70% Real Functional** | `[██████████████░░░░░░]` | TanStack/Vite web portal, Supabase Cloud authentication, Bold payment gateway, Cloud Workers, and Python dictionary automation scripts. |
| **🧩 02 Browser Extension** | 🟡 **70% Real Functional** | `[██████████████░░░░░░]` | Manifest V3 extension, live subtitle injection into web video players, floating control overlay, and local App/Supabase synchronization. |

---

## 🎯 Use Case Versatility: From Live Streaming to Google Meet

VOXORA was originally conceived and **designed for demanding live streaming in the webcamming and adult entertainment industry** (platforms like Chaturbate, Stripchat, Camsoda, etc.), where international audience retention, real-time monetization, and privacy are critical.

VOXORA is architected with **security, privacy, and low-latency operation as first-class design constraints**, which lets its clean modular architecture extend to other global communication scenarios:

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

VOXORA's visual identity implements the **"Vocal Glass"** design system — a pastel glassmorphic aesthetic featuring violet (`#8B5CF6`), cyan (`#22D3EE`), and pink (`#EC4899`).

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
├── 📄 README.md                        # Primary documentation in English (this file)
├── 📄 README.es.md                     # Documentation in Spanish
├── 📄 ARCHITECTURE.md                  # Infrastructure & Data Flow Master Architecture
├── 📄 OBS_DELAY_MATH_LOGIC.md          # 📐 Mathematical Logic, Equations & OBS Video Delay
├── 📄 TESTING_AND_VERIFICATION.md      # 🧪 Automated Test Suite & QA Specification
├── 📄 CONTRIBUTING.md                  # Developer Contribution Guidelines
├── 📄 CODE_OF_CONDUCT.md               # Community Code of Conduct
├── 📄 SECURITY.md                      # Vulnerability Disclosure Policy
├── 📄 LICENSE                          # Open Source License (MIT)
├── 📄 .env.example                     # Centralized Environment Variables Template (no real secrets)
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

## 🚀 Ecosystem Applications (Objectives & Configuration)

Each application within the VØXORA ecosystem serves a specific business objective, operating in an isolated yet perfectly synchronized manner.

### 🖥️ 1. Desktop App (`@voxora/desktop`)
- **Functional Objective:** Acts as the "Local Brain" (Core Pipeline). Its purpose is to process microphone audio, communicate with LLMs for translation, synthesize the cloned voice (TTS), and inject the processed audio back into the OS with imperceptible latency.
- **Key Configuration:** 
  - Spins up a local Express server and WebSockets on port `8788`.
  - Requires the `DUBBING_ENC_KEY` encryption key in its local `.env` file to ensure no one intercepts the audio stream or tokens.
  - Installs native C++ virtual camera drivers to manage "Lip-Sync" (video delay coordinated with the generated audio).

### 🧩 2. Browser Extension (`@voxora/extension`)
- **Functional Objective:** Acts as the creator's "Web Copilot". Its goal is to inject floating translated subtitles directly over HTML5 video players on streaming platforms (e.g., Chaturbate) and automatically interact with the audience's chat.
- **Key Configuration:**
  - Developed under the strict **Manifest V3** security standard by Google Chrome.
  - Communicates locally via WebSockets (`ws://127.0.0.1:8788`) with the Desktop App.
  - **Objective Functionalities:** Reads incoming DOM messages, sends them to the LLM for translation, and suggests automatic replies via an injected popup menu. All without requiring the streaming platform's official API.

### 📹 3. OBS Studio Plugin (`@voxora/obs-plugin`)
- **Functional Objective:** Serves as the main broadcasting interface. It provides the interactive Docks (VØXORA Dubbing Studio) integrated natively into OBS and the transparent Browser Source to render subtitles to the public.
- **Key Configuration:**
  - Uses native C++ `.dll` files to integrate into the OBS Studio video pipeline.
  - Configured by enabling "Custom Browser Docks" in OBS, pointing to the local URL generated by the Desktop App.
  - Mathematically delays OBS video frames to perfectly synchronize with the inherent delay of voice synthesis APIs (ElevenLabs).

### 🌐 4. Web Portal (`@voxora/website`)
- **Functional Objective:** Functions as the commercial gateway and cloud dashboard (SaaS). Allows users and studios (White Label Model) to manage subscriptions, review the Ledger (VØXORA credits history), configure BYOK (Bring Your Own Key) settings, and clone professional voices.
- **Key Configuration:**
  - Developed with the high-performance **TanStack (Router/Query)** ecosystem over **Vite** and **React**.
  - Authentication and database fully operated by **Supabase** (PostgreSQL + RLS).
  - Handles encrypted Webhooks via Cloud Workers that receive payment confirmations from the gateway (Bold) to automatically credit tokens to wallets.

---

## 📐 Specialized Technical Documentation

For deeper engineering insights, explore our dedicated technical manuals:

- 🏗️ **[ARCHITECTURE.md](ARCHITECTURE.md)**: Infrastructure diagrams, WebSocket protocol contracts, and Supabase schema.
- 📐 **[OBS_DELAY_MATH_LOGIC.md](OBS_DELAY_MATH_LOGIC.md)**: Technical infographics, End-to-End latency equations ($\Delta T_{\text{total}}$), C++ frame buffer algorithm, and OBS video delay filters.
- 🧪 **[TESTING_AND_VERIFICATION.md](TESTING_AND_VERIFICATION.md)**: Test matrix covering Vitest unit tests, Playwright E2E automation, C++ native verification, and installer smoke tests.

---

## 🛠️ Prerequisites & Quickstart

> **Note:** these steps let you run the code locally to explore the implementation. You'll need your own API keys (Groq, ElevenLabs, Supabase, Bold, etc. — none are included) and native build tooling for the C++ modules. This is reference code shared for portfolio purposes, not a packaged, one-click product.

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

---

## 💼 Business Logic, Credits, and Monetization (AI Ecosystem)

The economic architecture of **VØXORA Live** is built upon an immutable **Ledger System**, operating with an internal currency called **VØXORA Credits** (1 Credit = $0.01 USD). This allows seamless scalability for individual creators and modeling agencies (White Label Model).

### ⚙️ Comprehensive Business Flow Diagram

The following diagram details how capital flows from purchase to Artificial Intelligence consumption (paying royalties to ElevenLabs and LLM providers), including the support escalation system.

```mermaid
flowchart TD
    %% Main Entities
    User["👤 Creator / Model\n(B2C)"]
    Agency["🏢 White Label Agency\n(B2B)"]

    %% Gateway & Payments
    Bold["💳 Bold Gateway\n(Payments & Encrypted Webhooks)"]
    Ledger["🧮 VØXORA Ledger\n(Wallets, Refunds & Transactions)"]

    %% Products & Services
    subgraph Income ["Revenue Streams & Subscriptions"]
        Plan["📦 Base Plans\n(VØXORA Session / Pro)"]
        Tokens["🪙 Credit Packs\n(1 Credit = $0.01 USD)"]
        Clone["🎙️ Voice Cloning\n(Fast / Professional)"]
    end

    %% Consumption & Providers
    subgraph Providers ["AI Engine (Costs & Royalties)"]
        STT["🗣️ Whisper (Groq)\n(Transcription)"]
        LLM["🧠 Llama / OpenRouter\n(Contextual Translation)"]
        TTS["🔊 ElevenLabs v3\n(Synthesis, Emotions & Royalties)"]
    end

    %% Support
    subgraph Support ["Operations & Support"]
        Bot["🤖 Telegram Bot\n(Tier 0: Balances & Diagnostics)"]
        Human["🧑‍💻 Human Support\n(Tier 1: Resolution)"]
        Dev["⚙️ Engineering\n(Tier 2: Bugs & Refunds)"]
    end

    %% Payment Relations
    User -->|Buys| Plan
    User -->|Recharges| Tokens
    User -->|Hires| Clone
    Agency -->|Volume Purchase\n(+10% Commercial Markup)| Tokens
    
    Plan --> Bold
    Tokens --> Bold
    Clone --> Bold

    Bold -->|Verified Webhook\n(HMAC-SHA256)| Ledger

    %% Consumption Relations
    Ledger -->|Strict Debit per Character| STT
    Ledger -->|Debit per Token| LLM
    Ledger -->|Usage Royalty Payment| TTS

    %% Support Relations
    User -.->|Check Balance / Tickets| Bot
    Agency -.->|Subaccount Management| Bot
    Bot -.->|Escalates Complex Cases| Human
    Human -.->|Escalates Critical Bugs| Dev

    %% Cyber-Dark Styles (Vocal Glass)
    classDef user fill:#8B5CF6,stroke:#4C1D95,color:#fff,stroke-width:2px;
    classDef agency fill:#EC4899,stroke:#9D174D,color:#fff,stroke-width:2px;
    classDef gateway fill:#10B981,stroke:#047857,color:#fff,stroke-width:2px;
    classDef ledger fill:#3B82F6,stroke:#1D4ED8,color:#fff,stroke-width:2px;
    classDef ai fill:#22D3EE,stroke:#0E7490,color:#111,stroke-width:2px;
    classDef support fill:#F59E0B,stroke:#B45309,color:#fff,stroke-width:2px;

    class User user;
    class Agency agency;
    class Bold gateway;
    class Ledger ledger;
    class STT,LLM,TTS ai;
    class Bot,Human,Dev support;
```

### 💰 Economic Breakdown
1. **Credit System:** All consumption is unified. If a provider fails (e.g., ElevenLabs API timeout), the system automatically reverts unconsumed credits in the Ledger.
2. **White Label Model:** Agencies buy credit packs in bulk with a commercial markup (e.g., 100 credits of real cost = 110 credits debited), allowing them to assign budgets and subaccounts to their models operating at scale.
3. **Royalties (Voice Cloning):** The Professional Cloning payment covers the initial curation of the voice model, while real-time voice usage deducts exact tokens from the creator's wallet to pay royalties to the underlying APIs.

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

<details>
<summary><strong>3. Browser Extension not connecting to Desktop App</strong></summary>
<br />
Make sure the extension has permissions to access <code>http://127.0.0.1:8788</code> and that the local Express server is running.
</details>

<details>
<summary><strong>4. ElevenLabs voice sounds distorted or silent</strong></summary>
<br />
Verify <code>ELEVENLABS_API_KEY</code> and <code>ELEVENLABS_VOICE_ID</code> in your <code>.env</code>. Ensure your ElevenLabs account has sufficient character credits. Try a different voice model (Flash vs Multilingual).
</details>

<details>
<summary><strong>5. Groq Whisper transcription returns empty text</strong></summary>
<br />
Check that your microphone is selected as the default input device. Ensure <code>GROQ_API_KEY</code> is valid. The VAD (Voice Activity Detection) threshold may need adjustment if your environment is noisy.
</details>

---

## 🔐 Authentication & Authorization Architecture

VØXORA's authentication operates across **two Supabase layers** (MAIN and EXT) with a trust model based on JWT, dedicated per-service secrets, and Row Level Security (RLS).

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant App as 🖥️ Desktop App
    participant MAIN as 🗄️ Supabase MAIN
    participant EXT as 🗄️ Supabase EXT
    participant EdgeFn as ⚡ Edge Function (EXT)

    User->>App: 1. Enters email + password
    App->>MAIN: 2. supabase.auth.signInWithPassword()
    MAIN-->>App: 3. JWT MAIN (user_id, role, exp)

    Note over App: JWT MAIN is the single source of identity

    App->>EdgeFn: 4. Calls translate-ai with JWT MAIN
    EdgeFn->>EdgeFn: 5. Validates JWT signature (issuer=MAIN, audience, exp)
    EdgeFn->>EdgeFn: 6. Extracts user_id from subject
    EdgeFn->>EXT: 7. Finds/creates external principal (UUID derived from MAIN)
    EXT-->>EdgeFn: 8. Extension data for the user
    EdgeFn-->>App: 9. Response with translation

    Note over MAIN,EXT: EXT never creates its own users.<br/>A token from another project is rejected.
```

### Security Key Rules

| Key Type | Location | Consumer | Rule |
|---|---|---|---|
| **Publishable Key** (anon) | Client code (App, Extension, Auth Page) | Browser / Electron | Read-only operations limited by RLS. **Never** grants direct write to financial tables. |
| **Server Key** (service role) | Worker/Backend environment variables | `voxora-api`, `gateway-prod`, Edge Functions | Each consumer has its **own named key**. No shared master credential. |
| **User JWT** | `Authorization: Bearer <jwt>` header | All authenticated requests | Issued by Supabase MAIN. EXT Edge Functions validate signature, issuer, audience, UUID and role. |
| **`DUBBING_ENC_KEY`** | Local `.env` (Desktop + OBS) | AES-256-GCM WebSocket encryption | 32-byte key. If mismatched between Desktop App and OBS Plugin, encrypted audio is rejected. |
| **`BOLD_SECRET_KEY`** | Website Worker env | HMAC-SHA256 webhook validation | Dedicated secret is primary. Previous secret operates as temporary fallback during cutover. |
| **`CREDENTIALS_ENC_KEY`** | Backend `.env` | Encryption of stored API keys | Ciphertexts stored in Supabase; key never leaves the backend. |
| **`BRIDGE_GRANT_SECRET`** | `gateway-prod` `.env` | BrowserBridge grant signing | Allows the Extension to communicate with the Gateway through Cloudflare Access. |

---

## 🔌 API Architecture & Full Connectivity Map

The system has a **single public entry point** for APIs and WebSockets: `api.tryvoxora.live`. Internally, this unified Worker routes requests to the correct services via Cloudflare Service Bindings.

```mermaid
flowchart LR
    subgraph Internet ["🌐 Public Internet"]
        Browser["🧑‍💻 Clients\n(App, Extension, OBS)"]
    end

    subgraph CFEdge ["☁️ Cloudflare Edge"]
        API["api.tryvoxora.live\n(Unified Worker)"]
        RateLimit["🛡️ Rate Limiter\n(Per route + IP)"]
        Access["🔒 Cloudflare Access\n(Service Auth)"]
    end

    subgraph Workers ["⚙️ Internal Workers (Service Bindings)"]
        WS_Website["📄 Website Worker\n(/api/public/bold/webhook)\n(/api/rpc/*)"]
        WS_OBS["📹 OBS Worker\n(/obs/*)\n(OverlaySession, Channels)"]
        WS_Bridge["🔗 BrowserBridge Worker\n(/bridge/*)\n(Pairing, Grants, Tickets)"]
    end

    subgraph VPS ["🖧 Dedicated VPS"]
        Gateway["gateway-prod\n(SQLite WAL, systemd)\n(Local port, not exposed)"]
        Tunnel["🛡️ Cloudflare Tunnel\n(Local listener → Edge)"]
    end

    subgraph External ["🧠 External AI APIs"]
        Groq["Groq API\n(Whisper STT)"]
        ElevenLabs["ElevenLabs API\n(TTS / Voice Cloning)"]
        OpenRouter["OpenRouter\n(LLM Fallback)"]
        Bold["Bold\n(Payment Gateway)"]
    end

    Browser -->|"HTTPS / WSS"| API
    API --> RateLimit
    RateLimit --> WS_Website
    RateLimit --> WS_OBS
    RateLimit --> WS_Bridge

    WS_Bridge -->|"Access Token"| Access
    Access -->|"Encrypted tunnel"| Tunnel
    Tunnel --> Gateway

    WS_Website -->|"HMAC-SHA256"| Bold
    Gateway -->|"Encrypted API Key"| Groq
    Gateway -->|"Encrypted API Key"| ElevenLabs
    Gateway -->|"Encrypted API Key"| OpenRouter

    classDef internet fill:#EC4899,stroke:#9D174D,color:#fff;
    classDef cf fill:#F59E0B,stroke:#B45309,color:#fff;
    classDef worker fill:#10B981,stroke:#047857,color:#fff;
    classDef vps fill:#3B82F6,stroke:#1D4ED8,color:#fff;
    classDef external fill:#22D3EE,stroke:#0E7490,color:#111;

    class Browser internet;
    class API,RateLimit,Access cf;
    class WS_Website,WS_OBS,WS_Bridge worker;
    class Gateway,Tunnel vps;
    class Groq,ElevenLabs,OpenRouter,Bold external;
```

### Master API Reference Table

| Service | Endpoint | Auth Method | VØXORA Usage | Est. Cost |
|---|---|---|---|---|
| **Groq (Whisper)** | `api.groq.com/openai/v1/audio/transcriptions` | Bearer API Key | STT: Microphone audio → Spanish text | ~$0.006/min |
| **Groq (Llama)** | `api.groq.com/openai/v1/chat/completions` | Bearer API Key | Contextual translation with streaming tone | ~$0.05/1M tokens |
| **ElevenLabs TTS** | `api.elevenlabs.io/v1/text-to-speech/{voice_id}/stream` | xi-api-key Header | Real-time cloned voice synthesis | ~$0.30/1K chars |
| **ElevenLabs Clone** | `api.elevenlabs.io/v1/voices/add` | xi-api-key Header | Voice profile creation from samples | Included in ElevenLabs plan |
| **OpenRouter** | `openrouter.ai/api/v1/chat/completions` | Bearer API Key | LLM Fallback when Groq is unavailable | Variable per model |
| **Supabase** | `{project}.supabase.co/rest/v1/` | apikey + Authorization | DB, Auth, Storage, Edge Functions | Free tier + usage |
| **Bold** | `api.bold.co/v1/payment-links` | X-Bold-Identity + HMAC | COP payment gateway | Per-transaction commission |
| **Cloudflare Workers** | Workers Runtime | Wrangler deploy | Serverless backend | Free tier: 100K req/day |
| **Resend** | `api.resend.com/emails` | Bearer API Key | Transactional emails | Free tier: 100 emails/day |
| **S3 Compatible** | Configurable endpoint | Access Key + Secret | Voice sample & recording storage | Variable |

---

## 📐 Real-Time Pipeline: Microphone → Translated Voice (E2E)

The complete audio processing pipeline with verification checkpoints at each stage:

```mermaid
sequenceDiagram
    participant Mic as 🎙️ Microphone
    participant VAD as 🔇 VAD (Voice Activity Detection)
    participant STT as 🗣️ Groq Whisper
    participant LLM as 🧠 LLM (Translation)
    participant TTS as 🔊 ElevenLabs
    participant Queue as 📋 Audio Queue
    participant Mixer as 🎛️ Audio Mixer
    participant OBS as 📹 OBS Studio
    participant RTMP as 📡 RTMP Destinations

    Note over Mic,RTMP: E2E Pipeline — Target latency: 2-4 seconds

    Mic->>VAD: 1. Raw PCM audio (Naudiodon C++)
    VAD->>VAD: 2. Detects phrase start/end
    VAD->>STT: 3. Audio fragment (WebM/Opus)

    Note over STT: ✅ Verify: Response <500ms?<br/>Confidence >0.8?

    STT->>STT: 4. Transcribes → Spanish text
    STT->>LLM: 5. Spanish text + streaming context

    Note over LLM: ✅ Verify: Coherent translation?<br/>No hallucinated content?<br/>Tokens < limit?

    LLM->>LLM: 6. Translates + adapts tone/slang
    LLM->>TTS: 7. Translated text + voice_id

    Note over TTS: ✅ Verify: Audio generated?<br/>Reasonable duration?<br/>Sufficient balance?

    TTS->>TTS: 8. Synthesizes cloned voice (streaming chunks)
    TTS->>Queue: 9. Audio chunks MP3/PCM
    Queue->>Queue: 10. Orders by timestamp
    Queue->>Mixer: 11. "Translated Voice" channel
    Mixer->>Mixer: 12. Auto-ducking (lowers music/mic)
    Mixer->>OBS: 13. Mixed audio → Encrypted WebSocket (AES-256-GCM)

    Note over OBS: ✅ Verify: WebSocket connected?<br/>DUBBING_ENC_KEY valid?<br/>Video delay applied?

    OBS->>OBS: 14. Applies video delay (ΔT = pipeline latency)
    OBS->>RTMP: 15. Final stream (delayed video + synced translated audio)
```

### Mathematical Model: Lip-Sync Delay Compensation

The total End-to-End latency of the voice translation pipeline is:

$$\Delta T_{\text{E2E}} = \Delta T_{\text{capture}} + \Delta T_{\text{VAD}} + \Delta T_{\text{STT}} + \Delta T_{\text{LLM}} + \Delta T_{\text{TTS}} + \Delta T_{\text{jitter}} + \Delta T_{\text{render}}$$

| Parameter | Technical Meaning | Typical Range |
| :--- | :--- | :--- |
| $\Delta T_{\text{capture}}$ | PCM capture buffer size (Naudiodon C++) | 20 ms |
| $\Delta T_{\text{VAD}}$ | Voice Activity Detection (Silero VAD) | 150–250 ms |
| $\Delta T_{\text{STT}}$ | Audio-to-text transcription (Groq Whisper) | 200–350 ms |
| $\Delta T_{\text{LLM}}$ | Streaming token translation (Llama/GPT-4o) | 300–600 ms |
| $\Delta T_{\text{TTS}}$ | Cloned voice synthesis (ElevenLabs) | 800–1500 ms |
| $\Delta T_{\text{jitter}}$ | Network variance smoothing buffer | 100–300 ms |
| $\Delta T_{\text{render}}$ | PCM output mix and driver rendering | 20 ms |

The OBS video delay filter must be set to:

$$\tau_{\text{Video Delay}} = \Delta T_{\text{E2E}} - \tau_{\text{Video Capture}}$$

The C++ virtual camera driver maintains a **Ring Buffer** of video frames. The exact number of frames stored in RAM:

$$N_{\text{frames}} = \lceil \tau_{\text{Video Delay}} \times \text{FPS} \rceil$$

> **Example:** For $\Delta T_{\text{E2E}} = 4.2\text{s}$ at $60\text{ FPS}$: $N_{\text{frames}} = \lceil 4.2 \times 60 \rceil = 252\text{ frames}$

---

## ⚙️ Environment Variables Reference

The centralized `.env.example` file contains all configuration keys. Here is a categorized reference:

<details>
<summary><strong>🗄️ Supabase (Database & Auth)</strong></summary>

| Variable | Purpose |
|---|---|
| `SUPABASE_URL` | Project URL (`https://your-project.supabase.co`) |
| `SUPABASE_PUBLISHABLE_KEY` | Client-side key (safe for browsers) |
| `SUPABASE_ANON_KEY` | Anonymous access key |
| `SUPABASE_SECRET_KEY` | Server-side key (**never expose to clients**) |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin key for backend operations |
| `SUPABASE_DB_PASSWORD` | Direct database password |
| `SUPABASE_EXT_*` | Separate Supabase instance for Extension data |
</details>

<details>
<summary><strong>🧠 AI / LLM Providers</strong></summary>

| Variable | Purpose |
|---|---|
| `GROQ_API_KEY` | Groq API for Whisper STT and Llama translation |
| `GROQ_MODEL` | Default model (e.g., `llama-3.1-8b-instant`) |
| `OPENAI_API_KEY` | OpenAI fallback for GPT-4o |
| `ANTHROPIC_API_KEY` | Claude for advanced contextual translation |
| `OPENROUTER_API_KEY` | Multi-model router for LLM fallback |
| `GEMINI_API_KEY` | Google Gemini for alternative translation |
</details>

<details>
<summary><strong>🎙️ Voice & Cloning (TTS)</strong></summary>

| Variable | Purpose |
|---|---|
| `ELEVENLABS_API_KEY` | ElevenLabs API for voice synthesis and cloning |
| `ELEVENLABS_VOICE_ID` | Default voice profile ID for TTS output |
</details>

<details>
<summary><strong>💳 Payments (Bold)</strong></summary>

| Variable | Purpose |
|---|---|
| `BOLD_IDENTITY_KEY` | Bold merchant identity |
| `BOLD_SECRET_KEY` | HMAC-SHA256 webhook verification secret |
| `BOLD_WEBHOOK_URL` | Canonical webhook endpoint |
</details>

<details>
<summary><strong>🔐 Encryption & Signing</strong></summary>

| Variable | Purpose |
|---|---|
| `DUBBING_ENC_KEY` | AES-256-GCM key for Desktop ↔ OBS audio encryption (32 bytes, base64) |
| `CREDENTIALS_ENC_KEY` | Encryption of stored third-party API keys |
| `LICENSE_SIGNING_SECRET` | License verification signing material |
| `ADMIN_SECRET` | Administrative operations auth |
| `BRIDGE_GRANT_SECRET` | BrowserBridge grant signing |
| `BRIDGE_GRANT_KID` | Key ID version for grant rotation |
</details>

<details>
<summary><strong>📧 Email, Telegram, Proxy & Infra</strong></summary>

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Transactional email service |
| `TELEGRAM_BOT_TOKEN` | Support bot token |
| `TELEGRAM_CHAT_ID` | Notification channel |
| `PROXY_HOST/PORT/USER/PASS` | SOCKS5 proxy for RTMP relay |
| `S3_ACCESS_KEY_ID/SECRET_ACCESS_KEY` | Object storage for recordings |
| `CF_ACCESS_CLIENT_ID/SECRET` | Cloudflare Access service auth |
| `SITE_URL` / `APP_URL` | Base URLs for CORS and redirects |
</details>

---

## 🧪 Testing & QA Strategy

VØXORA follows a **5-Layer Testing Strategy**:

```mermaid
graph TD
    L1["1. Static Analysis & Linting (TypeScript / ESLint)"]
    L2["2. Unit Tests (Vitest / Node Test Runner)"]
    L3["3. API Integration Tests (Dubbing API / Express)"]
    L4["4. Browser E2E Tests (Playwright)"]
    L5["5. Native Smoke Tests & Package Verification (.asar / .dll)"]

    L1 --> L2 --> L3 --> L4 --> L5
```

### Test Commands by Application

| App | Command | Tool | Scope |
|---|---|---|---|
| Desktop | `npm test` | Node Test Runner | Core modules, workers, profile rendering |
| Desktop | `npm run smoke:packaged-win` | Custom script | Native C++ DLL loading in packaged `.asar` |
| Extension | `npm test` | Vitest | Content scripts, audio utilities, Supabase client |
| Extension | `npm run test:e2e` | Playwright | Full extension loaded in headless Chrome |
| OBS Plugin | `npm test` | Node Test Runner | Electron process, IPC channels, API endpoints |
| OBS Plugin | `npm run verify:obs-bundle` | Custom script | Native `voxora-dub.dll` linking verification |
| Website | `npm test` | Vitest | Component tests, RPC calls, auth flows |

---

## 🗺️ Technical Debt & Project Status

> [!IMPORTANT]
> Active development was **paused due to lack of funding** for AI API costs (ElevenLabs, Groq, OpenRouter) and cloud infrastructure (Supabase, Cloudflare Workers). What remains here is shared as an **architecture and engineering portfolio piece**, not a maintained product.
>
> The code and documentation are licensed under **MIT** — anyone who wants to study the design, reuse components, or continue building on these ideas is free to do so.
>
> For the complete technical debt breakdown with 39 prioritized tasks, see **[TECHNICAL_DEBT_AND_ROADMAP.md](TECHNICAL_DEBT_AND_ROADMAP.md)**.

### Priority Roadmap for Contributors

```mermaid
flowchart TD
    A["🔴 1. Transactional Ledger\n(Replace KV with PostgreSQL)"] --> B["🔴 2. Bold Integration\n(Webhooks & Crediting)"]
    B --> C["🔴 3. Security\n(RLS, Secret Rotation)"]
    C --> D["🟡 4. Migrate Minutes → Credits\n(Catalog v2)"]
    D --> E["🟡 5. Web Dashboard\n(Visual Ledger + Purchases)"]
    E --> F["🟡 6. Extension: Chat Copilot\n(Auto-Replies)"]
    F --> G["🟢 7. CI/CD + Docker\n(GitHub Actions)"]
    G --> H["🟢 8. Telegram Bot\n(Automated Support)"]
    H --> I["🟢 9. Onboarding Wizard\n(First-Time UX)"]

    classDef critical fill:#EF4444,stroke:#991B1B,color:#fff,stroke-width:2px;
    classDef medium fill:#F59E0B,stroke:#B45309,color:#fff,stroke-width:2px;
    classDef low fill:#10B981,stroke:#047857,color:#fff,stroke-width:2px;

    class A,B,C critical;
    class D,E,F medium;
    class G,H,I low;
```

### Estimated Effort

| Phase | Tasks | Time Estimate | Profile Needed |
|---|---:|---|---|
| 🔴 Critical | 13 | ~6-8 weeks (1 senior dev) | Backend (Node/PostgreSQL), Security, Payments |
| 🟡 Medium | 14 | ~4-6 weeks | Full-stack (React/Electron/Extension) |
| 🟢 Low | 12 | ~3-4 weeks | DevOps, QA, UX/UI |

---

## 📚 Complete Documentation Index

| Document | Description | Language |
|---|---|---|
| 📖 **[README.md](README.md)** | Primary documentation (this file) | 🇬🇧 English |
| 📖 **[README.es.md](README.es.md)** | Full Spanish documentation | 🇪🇸 Español |
| 🏗️ **[ARCHITECTURE.md](ARCHITECTURE.md)** | Infrastructure diagrams, WebSocket protocol, Supabase schema | 🇪🇸 |
| 📐 **[OBS_DELAY_MATH_LOGIC.md](OBS_DELAY_MATH_LOGIC.md)** | Mathematical equations, lip-sync delay, C++ ring buffer algorithm | 🇪🇸 |
| 🧪 **[TESTING_AND_VERIFICATION.md](TESTING_AND_VERIFICATION.md)** | Test matrix, Vitest, Playwright, C++ smoke tests | 🇪🇸 |
| 🗺️ **[TECHNICAL_DEBT_AND_ROADMAP.md](TECHNICAL_DEBT_AND_ROADMAP.md)** | 39 prioritized tasks, auth architecture, API connectivity, checklists | 🇪🇸 |
| 💼 **[VOXORA_LIVE_Logica_de_Negocio.md](VOXORA_LIVE_Logica_de_Negocio_Planes_Creditos_y_Soporte.md)** | Complete business logic: plans, credits, wallets, Bold, Telegram, White Label | 🇪🇸 |
| 🔒 **[SECURITY.md](SECURITY.md)** | Vulnerability disclosure policy | 🇬🇧 |
| 🤝 **[CONTRIBUTING.md](CONTRIBUTING.md)** | Developer contribution guidelines | 🇪🇸 |
| 📜 **[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)** | Community code of conduct | 🇪🇸 |
| 📄 **[LICENSE](LICENSE)** | MIT License | 🇬🇧 |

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
- **TanStack Router & Query** (MIT) — Web app routing and data fetching.
- **Sharp** (Apache 2.0) — Image processing for extension icons.
- **ws** (MIT) — WebSocket client/server for Node.js.
- **Archiver** (MIT) — ZIP packaging for extension distribution.

---

<div align="center">
  <br />
  <p><strong>"You speak your language, the world listens to you."</strong></p>
  <p>The dream lives on. It just needs hands to build it.</p>
  <br />
  <p><em>VØXORA Live — Architecture &amp; Engineering Portfolio, MIT Licensed, 2026</em></p>
</div>

