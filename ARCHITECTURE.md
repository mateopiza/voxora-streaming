# 🏗️ Arquitectura General del Ecosistema VØXORA (Monorepo)

Bienvenido a la documentación arquitectónica detallada de **VØXORA**, el ecosistema diseñado para la traducción de voz en tiempo real, clonación vocal, sincronización labial (lip-sync) y retransmisión de streaming (RTMP / OBS Studio). Este documento forma parte del material de portafolio del proyecto (licencia MIT).

---

## 📐 Diagrama del Monorepo Unificado

```mermaid
graph TD
    subgraph ClientLayer ["1. Capa de Cliente y Captura"]
        UserMic["🎙️ Micrófono / Audio de Entrada"]
        OBS["📹 OBS Studio (apps/obs-plugin)"]
        BrowserExt["🧩 Extensión de Navegador (apps/extension)"]
        WebPortal["🌐 Portal Web VØXORA (apps/website)"]
    end

    subgraph AppLayer ["2. VØXORA Live Desktop App (apps/desktop)"]
        ElectronMain["🖥️ Electron Main Process"]
        ExpressServer["⚡ Servidor Express Local (server.ts)"]
        AudioPipeline["🔊 Pipeline de Procesamiento de Audio"]
        VirtualCam["📹 Driver Nativo Virtual Camera (C++)"]
        NativeAudio["🎧 Naudiodon Audio Engine (C++)"]
    end

    subgraph WorkerLayer ["3. Backend Worker & Proxies"]
        Worker["⚙️ Backend Worker (Async Tasks)"]
        ProxyTunnel["🛡️ Proxy Tunnel SOCKS5"]
        DictEngine["📖 Motor de Diccionarios y Glosarios"]
    end

    subgraph CloudLayer ["4. Servicios Cloud e Inteligencia Artificial"]
        STTService["🗣️ STT (Speech-to-Text: Groq / Whisper)"]
        LLMService["🧠 LLM (Traducción: Claude / GPT-4o / Groq)"]
        TTSService["🎙️ TTS / Clonación Vocal (ElevenLabs)"]
        SupabaseDB["🗄️ Supabase Cloud DB & Auth"]
        S3Storage["📦 Almacenamiento S3 (Grabaciones)"]
    end

    %% Conexiones
    UserMic --> NativeAudio
    NativeAudio --> AudioPipeline
    AudioPipeline --> STTService
    STTService --> LLMService
    LLMService --> DictEngine
    DictEngine --> TTSService
    TTSService --> AudioPipeline
    AudioPipeline --> VirtualCam
    AudioPipeline --> OBS

    OBS <--> ExpressServer
    BrowserExt <--> SupabaseDB
    WebPortal <--> SupabaseDB
    ExpressServer <--> Worker
    Worker --> S3Storage
    ExpressServer <--> ProxyTunnel
```

---

## 🧩 Estructura Monorepo (`apps/` y `packages/`)

El repositorio monorepo de VOXORA está estructurado en 4 proyectos centrales principales y un paquete de diseño compartido:

```
VOXORA Monorepo Root
├── 📁 apps/
│   ├── 📁 desktop                   # Aplicación de Escritorio (Electron, Express, Native C++)
│   ├── 📁 extension                 # Extensión para Navegadores (Chrome Extension MV3, Supabase)
│   ├── 📁 obs-plugin                # Plugin & Dock Integrado para OBS Studio
│   └── 📁 website                   # Portal Web, Cloud Worker & Scripts de Traducción
└── 📁 packages/
    └── 📁 design-system             # Sistema de Diseño UI/UX, Assets & Guías Visuales
```

---

## 1. 🖥️ apps/desktop (Aplicación de Escritorio)

La **App de Escritorio** es el núcleo de procesamiento de baja latencia del ecosistema VOXORA.

### Tecnologías Clave:
- **Framework GUI**: Electron + React 19 + TailwindCSS v4.
- **Servidor Interno**: Node.js + Express (`server.ts`).
- **Módulos Nativos C++**:
  - `virtual-camera-win`: Driver de cámara virtual para Windows para emitir la señal con lip-sync directamente a software de videoconferencia/streaming.
  - `naudiodon-no-segfault-handler`: Captura y reproducción de audio multicanal sin bloqueos de hilo ni segfaults.

---

## 2. 🧩 apps/extension (Extensión de Navegador)

La **Extensión de Navegador** permite integrar las capacidades de doblaje y transcripción en vivo directamente sobre reproductores web (YouTube, Twitch, Kick).

### Arquitectura de la Extensión:
- **Manifest V3**: Construida para compatibilidad completa con navegadores Chromium modernos.
- **Content Scripts**: Inyección de overlays flotantes de subtítulos y controles de volumen/idioma sobre el DOM.
- **Background Service Worker**: Gestiona la autenticación persistente con Supabase.

---

## 3. 📹 apps/obs-plugin (Integración OBS Studio)

El **Plugin OBS** proporciona un Dock interactivo y fuentes de navegador (Browser Sources) para streamers que operan desde OBS Studio.

---

## 4. 🌐 apps/website (Portal Web & Scripts Cloud)

El **Portal Web** gestiona la presencia web, autenticación centralizada y herramientas de mantenimiento de datos (scripts Python de diccionarios `update_all_dicts.py`).

---

## 🎨 5. packages/design-system (Tokens & Assets UI)

Recursos visuales unificados, paletas de colores, tipografías e iconografía compartidos entre el portal web y las interfaces de escritorio.
