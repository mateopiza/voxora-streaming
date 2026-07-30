<div align="center">

# 🗺️ VØXORA Live — Technical Debt & Roadmap

### Deuda Técnica, Hoja de Ruta y Estado Actual del Desarrollo

</div>

> [!IMPORTANT]
> **Nota del creador original:** El desarrollo activo de VØXORA fue **pausado por falta de fondos** para cubrir los costos de las APIs de IA (ElevenLabs, Groq, OpenRouter) y la infraestructura cloud (Supabase, Cloudflare Workers) necesarias para continuar las pruebas de integración y el despliegue a producción.
>
> Este documento se conserva como **muestra de portafolio**: ilustra cómo se prioriza y documenta la deuda técnica de un sistema real en pausa. El código y la documentación están licenciados bajo **MIT**, por lo que cualquier persona, equipo o empresa es libre de:
> - Hacer fork del repositorio y continuar el desarrollo.
> - Resolver cualquier ítem de deuda técnica listado aquí.
> - Reutilizar, modificar o distribuir el software bajo los términos de la licencia MIT.
>
> Si decides continuar este proyecto, ¡estaremos encantados de verte construir sobre esta base!

---

## 📊 Estado General al Momento de la Pausa

| Componente | Completado | Funcional | Deuda Técnica |
| :--- | :---: | :---: | :---: |
| 📹 Plugin OBS (Dubbing Studio) | 97% | ✅ Sí | Baja |
| 🖥️ App de Escritorio (Core Pipeline) | 85% | ✅ Sí | Media |
| 🌐 Portal Web (SaaS Dashboard) | 70% | ⚠️ Parcial | Alta |
| 🧩 Extensión de Navegador (Copilot Web) | 70% | ⚠️ Parcial | Alta |
| 💳 Sistema de Pagos (Bold + Ledger) | 40% | ❌ No desplegado | Crítica |
| 🤖 Bot de Telegram (Soporte) | 10% | ❌ Solo diseño | Crítica |

---

## 🔴 Fase 1: Deuda Técnica Crítica (Bloqueantes para Producción)

Estos ítems **deben resolverse** antes de que cualquier usuario real pueda pagar y usar el sistema de forma confiable.

### 1.1 — Sistema de Pagos y Ledger Transaccional

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 1.1.1 | Implementar el Ledger transaccional inmutable | `[ ] Pendiente` | Actualmente los débitos se hacen directamente sobre Cloudflare KV (key-value), lo cual **no garantiza atomicidad ni idempotencia**. Se debe migrar a un modelo transaccional sobre Supabase (PostgreSQL) con las tablas `ledger_entries`, `wallets` y `usage_events` definidas en el documento de lógica de negocio. |
| 1.1.2 | Integrar la pasarela Bold completa | `[ ] Pendiente` | El flujo de generación de enlaces de pago, recepción de webhooks (`x-bold-signature` vía HMAC-SHA256) y acreditación automática de planes/créditos está **diseñado pero no implementado** en código. El Cloud Worker debe validar, registrar y acreditar. |
| 1.1.3 | Crear los SKU del catálogo v2 (créditos) | `[ ] Pendiente` | El catálogo v1 expresa la voz en "minutos TTS", pero la economía real depende de caracteres, duración y modelo. Se deben crear nuevos SKU basados en créditos VØXORA sin modificar retroactivamente los SKU v1 ya vendidos. |
| 1.1.4 | Implementar el orden de consumo de billetera | `[ ] Pendiente` | Regla: 1) Beneficio promocional → 2) Plan vigente → 3) Billetera de créditos → 4) BYOK → 5) Bloqueo preventivo. Esta cascada no está codificada. |
| 1.1.5 | Conciliación diaria Bold vs Ledger | `[ ] Pendiente` | Script o cron job que compare las órdenes aprobadas en Bold contra las acreditaciones registradas en el Ledger para detectar inconsistencias. |

### 1.2 — Seguridad y Secretos

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 1.2.1 | Auditar y rotar todos los secretos | `[ ] Pendiente` | Antes de hacer el repositorio público, se sanitizaron los archivos `.env`. Sin embargo, **cualquier token o clave que haya existido previamente en el historial de Git del repositorio anterior debe considerarse comprometido** y debe ser rotado en los paneles de ElevenLabs, Groq, Supabase y Cloudflare. |
| 1.2.2 | Implementar Row Level Security (RLS) en Supabase | `[ ] Pendiente` | Las políticas RLS deben asegurar que un usuario solo pueda leer/escribir sus propios datos, billeteras y tickets. Actualmente, las tablas de Supabase tienen políticas básicas. |
| 1.2.3 | Validación de consentimiento para clonación de voz | `[ ] Pendiente` | ElevenLabs requiere consentimiento verificable del propietario de la voz. El flujo de UI para capturar, almacenar y verificar este consentimiento no está implementado. |
| 1.2.4 | Cifrado de muestras de voz en almacenamiento | `[ ] Pendiente` | Las muestras de audio enviadas a ElevenLabs deben almacenarse cifradas en Supabase Storage con políticas de retención definidas. |

### 1.3 — Bot de Telegram

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 1.3.1 | Crear el bot de Telegram | `[ ] Pendiente` | El bot está **completamente diseñado** (menú, comandos, flujos de escalación) en el documento de lógica de negocio, pero **no existe código implementado**. |
| 1.3.2 | Vinculación segura de cuentas | `[ ] Pendiente` | Flujo: App genera código OTP → usuario lo ingresa en Telegram → backend vincula `telegram_user_id` con `voxora_user_id`. |
| 1.3.3 | Consultas automatizadas (Nivel 0) | `[ ] Pendiente` | `/plan`, `/balance`, `/payment`, `/diagnose` deben consultar Supabase y responder sin intervención humana. |
| 1.3.4 | Escalación a soporte humano (Nivel 1) | `[ ] Pendiente` | Sistema de tickets con estados (`new → triaged → in_progress → resolved → closed`) y notificaciones. |

---

## 🟡 Fase 2: Deuda Técnica Media (Funcionalidad Incompleta)

Estas tareas mejoran significativamente la experiencia pero el sistema puede operar de forma limitada sin ellas.

### 2.1 — App de Escritorio

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 2.1.1 | Estabilizar el driver de cámara virtual C++ | `[/] En progreso` | El driver `virtual-camera-win` funciona pero presenta inestabilidad ocasional al cambiar de resolución en caliente. Requiere pruebas con más hardware. |
| 2.1.2 | Implementar el Audio Mixer de 4 canales | `[/] En progreso` | Los 4 canales (Micrófono, Música, Voz Traducida, Ambience) están diseñados. El ducking automático (atenuación inteligente del fondo) necesita calibración. |
| 2.1.3 | Multi-Stream RTMP simultáneo | `[/] En progreso` | La retransmisión a múltiples destinos RTMP funciona pero carece de reconexión automática y monitoreo de bitrate por destino. |
| 2.1.4 | Migrar de `minutos TTS` a `créditos por caracteres` | `[ ] Pendiente` | El frontend muestra "minutos restantes" pero el backend debe medir caracteres reales enviados a ElevenLabs y convertirlos a créditos VØXORA. |
| 2.1.5 | Panel de diagnóstico local | `[ ] Pendiente` | Vista interna que muestre latencia STT, latencia LLM, latencia TTS, estado de WebSocket, y uso de CPU/RAM del pipeline. |

### 2.2 — Plugin OBS

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 2.2.1 | Configuración del delay desde el Dock | `[x] Completado` | El usuario puede ajustar el retraso de video desde el panel del Dock sin salir de OBS. |
| 2.2.2 | Subtítulos overlay con estilos personalizables | `[x] Completado` | Browser Source transparente con tipografía, color y posición configurables. |
| 2.2.3 | Auto-detección del delay óptimo | `[ ] Pendiente` | Calcular automáticamente el retraso ideal ($\Delta T_{\text{total}}$) basándose en la latencia medida de las APIs. Actualmente es manual. |
| 2.2.4 | Indicadores de estado en el Dock | `[/] En progreso` | Mostrar visualmente si el WebSocket está conectado, si el audio está fluyendo, y el saldo restante de créditos. |

### 2.3 — Extensión de Navegador

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 2.3.1 | Inyección de subtítulos flotantes sobre HTML5 | `[x] Completado` | Funciona sobre reproductores de video estándar (YouTube, Twitch). |
| 2.3.2 | Lectura de chat desde el DOM (Chaturbate/Stripchat) | `[/] En progreso` | La extensión puede leer mensajes del chat, pero la estructura del DOM cambia frecuentemente en estas plataformas, requiriendo actualizaciones constantes de los selectores CSS. |
| 2.3.3 | Popup de respuestas automáticas sugeridas | `[ ] Pendiente` | Menú flotante que muestre traducciones sugeridas de mensajes entrantes para que el creador responda con un clic. |
| 2.3.4 | Sincronización de estado con la App Desktop | `[ ] Pendiente` | La extensión debe reflejar en tiempo real el estado de traducción, idioma activo y saldo de créditos desde el WebSocket local. |
| 2.3.5 | Compatibilidad con Firefox (Manifest V3) | `[ ] Pendiente` | Actualmente solo funciona en navegadores Chromium. |

### 2.4 — Portal Web

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 2.4.1 | Dashboard de usuario con Ledger visual | `[ ] Pendiente` | Panel donde el usuario vea su historial de créditos, consumo por sesión, y gráficos de uso por modelo de IA. |
| 2.4.2 | Flujo de compra de planes (UI) | `[/] En progreso` | Las pantallas de selección de plan existen pero no están conectadas a Bold para generar enlaces de pago reales. |
| 2.4.3 | Panel de clonación de voz | `[ ] Pendiente` | Interfaz para subir muestras de audio, firmar consentimiento digital y monitorear el estado de la clonación. |
| 2.4.4 | Panel de administración White Label | `[ ] Pendiente` | CRUD de subcuentas, asignación de presupuestos, límites por estación y reportes de consumo del tenant. |
| 2.4.5 | Internacionalización (i18n) del portal | `[ ] Pendiente` | El portal debe soportar al menos Español e Inglés. |

---

## 🟢 Fase 3: Deuda Técnica Baja (Optimización y Pulido)

Mejoras que elevan la calidad del producto pero no bloquean su operación.

### 3.1 — DevOps y CI/CD

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 3.1.1 | Pipeline de CI/CD con GitHub Actions | `[ ] Pendiente` | Automatizar: lint, tests unitarios (Vitest), tests E2E (Playwright), y build de la extensión en cada PR. |
| 3.1.2 | Build automatizado del instalador `.exe` | `[ ] Pendiente` | Usar `electron-builder` en GitHub Actions para generar automáticamente el instalador de Windows y publicarlo como GitHub Release. |
| 3.1.3 | Versionado semántico automatizado | `[ ] Pendiente` | Integrar `semantic-release` o `changesets` para generar changelogs y bumps de versión automáticos. |
| 3.1.4 | Docker Compose para desarrollo local | `[ ] Pendiente` | Contenedor que levante Supabase local, el Cloud Worker en modo dev, y el backend Express para que un contribuidor pueda arrancar todo con `docker-compose up`. |

### 3.2 — Tests y Cobertura

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 3.2.1 | Tests unitarios del Ledger | `[ ] Pendiente` | Cubrir: acreditación, débito, reverso, idempotencia, saldo negativo, y conciliación. |
| 3.2.2 | Tests E2E del flujo de pago | `[ ] Pendiente` | Simular webhook de Bold → acreditación → verificación de saldo. |
| 3.2.3 | Tests de la extensión con JSDOM | `[x] Completado` | Verificación de inyección de subtítulos y lectura de DOM. |
| 3.2.4 | Tests del WebSocket OBS ↔ Desktop | `[x] Completado` | Verificación de conexión, cifrado AES-256-GCM y transmisión de audio. |
| 3.2.5 | Smoke tests del instalador `.exe` | `[x] Completado` | Verificar que el instalador se ejecuta, crea accesos directos y levanta el servidor local. |

### 3.3 — Experiencia de Usuario (UX)

| # | Tarea | Estado | Detalle |
|---|---|---|---|
| 3.3.1 | Onboarding guiado (wizard) | `[ ] Pendiente` | Tutorial interactivo para nuevos usuarios que guíe: micrófono → idioma → voz → OBS → primera transmisión. |
| 3.3.2 | Modo oscuro consistente en todas las apps | `[/] En progreso` | El Design System "Vocal Glass" define los tokens pero no todas las vistas los implementan. |
| 3.3.3 | Notificaciones de saldo bajo | `[ ] Pendiente` | Alerta visual y sonora cuando los créditos caen por debajo de un umbral configurable. |
| 3.3.4 | Selector inteligente de modelo de voz | `[ ] Pendiente` | Auto-selección del modelo TTS óptimo basado en: longitud del texto, emoción detectada, idioma destino, saldo disponible y latencia actual. |

---

## 📋 Resumen de Prioridades para el Próximo Contribuidor

Si alguien quiere continuar el desarrollo, este es el **orden de prioridad sugerido**:

```mermaid
flowchart TD
    A["🔴 1. Ledger Transaccional\n(Reemplazar KV por PostgreSQL)"] --> B["🔴 2. Integración Bold\n(Webhooks y Acreditación)"]
    B --> C["🔴 3. Seguridad\n(RLS, Rotación de Secretos)"]
    C --> D["🟡 4. Migrar Minutos → Créditos\n(Catálogo v2)"]
    D --> E["🟡 5. Dashboard Web\n(Ledger Visual + Compras)"]
    E --> F["🟡 6. Extensión: Chat Copilot\n(Respuestas Automáticas)"]
    F --> G["🟢 7. CI/CD + Docker\n(GitHub Actions)"]
    G --> H["🟢 8. Bot Telegram\n(Soporte Automatizado)"]
    H --> I["🟢 9. Onboarding Wizard\n(UX de Primera Vez)"]

    classDef critical fill:#EF4444,stroke:#991B1B,color:#fff,stroke-width:2px;
    classDef medium fill:#F59E0B,stroke:#B45309,color:#fff,stroke-width:2px;
    classDef low fill:#10B981,stroke:#047857,color:#fff,stroke-width:2px;

    class A,B,C critical;
    class D,E,F medium;
    class G,H,I low;
```

---

## 🧮 Estimación de Esfuerzo

| Fase | Ítems | Esfuerzo Estimado | Perfil Requerido |
|---|---:|---|---|
| 🔴 Fase 1 (Crítica) | 13 tareas | ~6-8 semanas (1 dev senior full-time) | Backend (Node/PostgreSQL), Seguridad, Pagos |
| 🟡 Fase 2 (Media) | 14 tareas | ~4-6 semanas | Full-stack (React/Electron/Extension) |
| 🟢 Fase 3 (Baja) | 12 tareas | ~3-4 semanas | DevOps, QA, UX/UI |
| **Total** | **39 tareas** | **~13-18 semanas** | — |

---

## 🤝 ¿Cómo Contribuir?

1. Haz **fork** de este repositorio.
2. Elige un ítem de deuda técnica de este documento.
3. Crea una rama descriptiva: `fix/ledger-transactional` o `feat/bold-webhook-integration`.
4. Sigue las guías de [CONTRIBUTING.md](CONTRIBUTING.md).
5. Abre un Pull Request referenciando el número de ítem (ej: "Resuelve ítem 1.1.1").

---

## 🔐 Arquitectura de Autenticación y Autorización

El sistema de autenticación de VØXORA opera en **dos capas de Supabase** (MAIN y EXT) con un modelo de confianza basado en JWT, secretos dedicados por servicio y Row Level Security (RLS).

### Diagrama General de Autenticación

```mermaid
flowchart TD
    subgraph ClientSide ["🖥️ Lado del Cliente (Navegador / Electron)"]
        AppUI["App Desktop / Portal Web"]
        ExtUI["Extensión de Navegador"]
        OBSUI["OBS Dock (Browser Source)"]
    end

    subgraph AuthLayer ["🔐 Capa de Autenticación"]
        SupaMAIN["🗄️ Supabase MAIN\n(Usuarios, Planes, Billeteras)"]
        SupaEXT["🗄️ Supabase EXT\n(Datos de Extensión, Bitácoras)"]
        AuthPage["🔑 Auth Page\n(Login con Clave Publicable)"]
    end

    subgraph APILayer ["⚡ Capa de API y Workers"]
        VoxoraAPI["🌐 voxora-api\n(Worker Unificado: api.tryvoxora.live)"]
        WebsiteWorker["📄 Website Worker\n(Bold Webhooks + RPC)"]
        OBSWorker["📹 OBS Worker\n(OverlaySession + Canales)"]
        GatewayProd["🖧 gateway-prod\n(VPS: SQLite WAL + BrowserBridge)"]
    end

    %% Flujos de Auth
    AppUI -->|"1. Login (email/password)"| SupaMAIN
    SupaMAIN -->|"2. JWT con user_id"| AppUI
    AppUI -->|"3. JWT MAIN en Authorization"| VoxoraAPI

    ExtUI -->|"4. JWT MAIN (validado por Edge Functions)"| SupaEXT
    SupaEXT -->|"5. Principal externo derivado de UUID MAIN"| ExtUI

    OBSUI -->|"6. Login vía Auth Page"| AuthPage
    AuthPage -->|"7. Clave publicable (solo lectura)"| SupaMAIN

    VoxoraAPI -->|"Service Binding"| WebsiteWorker
    VoxoraAPI -->|"Service Binding"| OBSWorker
    VoxoraAPI -->|"Proxy cifrado + Access Token"| GatewayProd

    %% Estilos
    classDef client fill:#8B5CF6,stroke:#4C1D95,color:#fff;
    classDef auth fill:#3B82F6,stroke:#1D4ED8,color:#fff;
    classDef api fill:#10B981,stroke:#047857,color:#fff;

    class AppUI,ExtUI,OBSUI client;
    class SupaMAIN,SupaEXT,AuthPage auth;
    class VoxoraAPI,WebsiteWorker,OBSWorker,GatewayProd api;
```

### Reglas de Seguridad de Claves

| Tipo de Clave | Dónde Vive | Quién la Usa | Regla |
|---|---|---|---|
| **Clave Publicable** (anon key) | Código del cliente (App, Extensión, Auth Page) | Navegador / Electron | Solo permite operaciones de lectura limitadas por RLS. **Nunca** otorga escritura directa a tablas financieras. |
| **Clave de Servidor** (service role) | Variables de entorno del Worker/Backend | `voxora-api`, `gateway-prod`, Edge Functions | Cada consumidor tiene su **propia clave nombrada**. No se comparte una credencial maestra entre Website, API y OBS. |
| **JWT del Usuario** | Header `Authorization: Bearer <jwt>` | Todas las peticiones autenticadas | Emitido por Supabase MAIN. Las Edge Functions de EXT validan firma, issuer, audience, UUID y rol antes de crear el principal externo. |
| **`DUBBING_ENC_KEY`** | `.env` local (Desktop + OBS) | Cifrado AES-256-GCM del WebSocket local | Clave de 32 bytes. Si no coincide entre la App Desktop y el Plugin OBS, el audio cifrado será rechazado. |
| **`BOLD_SECRET_KEY`** | Variable de entorno del Worker Website | Validación HMAC-SHA256 de webhooks | El secreto dedicado es el primario. El secreto anterior opera como fallback temporal durante la ventana de corte. |
| **`CREDENTIALS_ENC_KEY`** | `.env` del backend | Cifrado de credenciales almacenadas (API keys de terceros) | Los ciphertexts se almacenan en Supabase; la clave nunca sale del backend. |
| **`BRIDGE_GRANT_SECRET`** | `.env` de `gateway-prod` | Firma de grants para BrowserBridge | Permite que la Extensión se comunique con el Gateway a través de Cloudflare Access. |

### Modelo de Confianza entre Supabase MAIN y EXT

```mermaid
sequenceDiagram
    participant User as 👤 Usuario
    participant App as 🖥️ App Desktop
    participant MAIN as 🗄️ Supabase MAIN
    participant EXT as 🗄️ Supabase EXT
    participant EdgeFn as ⚡ Edge Function (EXT)

    User->>App: 1. Ingresa email + contraseña
    App->>MAIN: 2. supabase.auth.signInWithPassword()
    MAIN-->>App: 3. JWT MAIN (user_id, role, exp)

    Note over App: El JWT MAIN es la única fuente de identidad

    App->>EdgeFn: 4. Llama a translate-ai con JWT MAIN
    EdgeFn->>EdgeFn: 5. Valida firma JWT (issuer=MAIN, audience, exp)
    EdgeFn->>EdgeFn: 6. Extrae user_id del subject
    EdgeFn->>EXT: 7. Busca/crea principal externo (UUID derivado de MAIN)
    EXT-->>EdgeFn: 8. Datos de extensión del usuario
    EdgeFn-->>App: 9. Respuesta con traducción

    Note over MAIN,EXT: EXT nunca crea usuarios propios.<br/>Un token de otro proyecto es rechazado.
```

---

## 🔌 Arquitectura de APIs y Conectividad Completa

### Mapa de Endpoints y Servicios

El sistema tiene un **único punto de entrada público** para APIs y WebSockets: `api.tryvoxora.live`. Internamente, este Worker unificado enruta las peticiones a los servicios correctos mediante Service Bindings de Cloudflare.

```mermaid
flowchart LR
    subgraph Internet ["🌐 Internet Público"]
        Browser["🧑‍💻 Clientes\n(App, Extensión, OBS)"]
    end

    subgraph CFEdge ["☁️ Cloudflare Edge"]
        API["api.tryvoxora.live\n(Worker Unificado)"]
        RateLimit["🛡️ Rate Limiter\n(Por ruta + IP)"]
        Access["🔒 Cloudflare Access\n(Service Auth)"]
    end

    subgraph Workers ["⚙️ Workers Internos (Service Bindings)"]
        WS_Website["📄 Website Worker\n(/api/public/bold/webhook)\n(/api/rpc/*)"]
        WS_OBS["📹 OBS Worker\n(/obs/*)\n(OverlaySession, Canales)"]
        WS_Bridge["🔗 BrowserBridge Worker\n(/bridge/*)\n(Pairing, Grants, Tickets)"]
    end

    subgraph VPS ["🖧 VPS Dedicado"]
        Gateway["gateway-prod\n(SQLite WAL, systemd)\n(Puerto local, no expuesto)"]
        Tunnel["🛡️ Cloudflare Tunnel\n(Listener local → Edge)"]
    end

    subgraph External ["🧠 APIs Externas de IA"]
        Groq["Groq API\n(Whisper STT)"]
        ElevenLabs["ElevenLabs API\n(TTS / Voice Cloning)"]
        OpenRouter["OpenRouter\n(LLM Fallback)"]
        Bold["Bold\n(Pasarela de Pagos)"]
    end

    Browser -->|"HTTPS / WSS"| API
    API --> RateLimit
    RateLimit --> WS_Website
    RateLimit --> WS_OBS
    RateLimit --> WS_Bridge

    WS_Bridge -->|"Access Token"| Access
    Access -->|"Túnel cifrado"| Tunnel
    Tunnel --> Gateway

    WS_Website -->|"HMAC-SHA256"| Bold
    Gateway -->|"API Key cifrada"| Groq
    Gateway -->|"API Key cifrada"| ElevenLabs
    Gateway -->|"API Key cifrada"| OpenRouter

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

### Tabla Maestra de APIs Consumidas

| Servicio | Endpoint Base | Autenticación | Uso en VØXORA | Costo Estimado |
|---|---|---|---|---|
| **Groq (Whisper)** | `api.groq.com/openai/v1/audio/transcriptions` | Bearer API Key | STT: Convierte audio del micrófono → texto español | ~$0.006/min (Whisper Large v3 Turbo) |
| **Groq (Llama)** | `api.groq.com/openai/v1/chat/completions` | Bearer API Key | Traducción contextual con tono de streaming | ~$0.05/1M tokens (Llama 3.1 8B) |
| **ElevenLabs** | `api.elevenlabs.io/v1/text-to-speech/{voice_id}/stream` | xi-api-key Header | TTS: Sintetiza voz clonada en tiempo real | ~$0.30/1K chars (Multilingual v2) |
| **ElevenLabs Clone** | `api.elevenlabs.io/v1/voices/add` | xi-api-key Header | Clonación: Crea perfil vocal a partir de muestras | Incluido en plan ElevenLabs |
| **OpenRouter** | `openrouter.ai/api/v1/chat/completions` | Bearer API Key | LLM Fallback: Traducción cuando Groq no está disponible | Variable por modelo |
| **Supabase** | `{project}.supabase.co/rest/v1/` | apikey + Authorization | DB, Auth, Storage, Edge Functions | Free tier + usage |
| **Bold** | `api.bold.co/v1/payment-links` | X-Bold-Identity + HMAC | Pasarela de pagos (COP): Planes, créditos, clonaciones | Comisión por transacción |
| **Cloudflare Workers** | Workers Runtime | Wrangler deploy | Backend serverless: Webhooks, proxy, overlay | Free tier: 100K req/día |
| **Resend** | `api.resend.com/emails` | Bearer API Key | Emails transaccionales (confirmaciones, recibos) | Free tier: 100 emails/día |
| **S3 Compatible** | Variable (endpoint configurado) | Access Key + Secret | Almacenamiento de grabaciones y muestras de voz | Variable por proveedor |

### Pipeline Completo de Verificación (Audio → Voz Traducida)

```mermaid
sequenceDiagram
    participant Mic as 🎙️ Micrófono
    participant VAD as 🔇 VAD (Voice Activity Detection)
    participant STT as 🗣️ Groq Whisper
    participant LLM as 🧠 LLM (Traducción)
    participant TTS as 🔊 ElevenLabs
    participant Queue as 📋 Cola de Audio
    participant Mixer as 🎛️ Audio Mixer
    participant OBS as 📹 OBS Studio
    participant RTMP as 📡 Destinos RTMP

    Note over Mic,RTMP: Pipeline E2E — Latencia objetivo: 2-4 segundos

    Mic->>VAD: 1. Audio PCM crudo (Naudiodon C++)
    VAD->>VAD: 2. Detecta inicio/fin de frase
    VAD->>STT: 3. Fragmento de audio (WebM/Opus)

    Note over STT: Verificación: ¿Respuesta en <500ms?<br/>¿Confianza >0.8?

    STT->>STT: 4. Transcribe → texto español
    STT->>LLM: 5. Texto español + contexto de streaming

    Note over LLM: Verificación: ¿Traducción coherente?<br/>¿No inventó contenido?<br/>¿Tokens < límite?

    LLM->>LLM: 6. Traduce + adapta tono/jerga
    LLM->>TTS: 7. Texto traducido + voice_id

    Note over TTS: Verificación: ¿Audio generado?<br/>¿Duración razonable?<br/>¿Saldo suficiente?

    TTS->>TTS: 8. Sintetiza voz clonada (streaming chunks)
    TTS->>Queue: 9. Chunks de audio MP3/PCM
    Queue->>Queue: 10. Ordena por timestamp
    Queue->>Mixer: 11. Canal "Voz Traducida"
    Mixer->>Mixer: 12. Ducking automático (baja música/mic)
    Mixer->>OBS: 13. Audio mezclado → WebSocket cifrado (AES-256-GCM)

    Note over OBS: Verificación: ¿WebSocket conectado?<br/>¿DUBBING_ENC_KEY válida?<br/>¿Delay de video aplicado?

    OBS->>OBS: 14. Aplica retraso de video (ΔT = latencia pipeline)
    OBS->>RTMP: 15. Stream final (video retrasado + audio traducido sincronizado)
```

### Conectividad Local: App Desktop ↔ Plugin OBS

```mermaid
flowchart TD
    subgraph Desktop ["🖥️ App Desktop (Electron)"]
        Express["Express Server\n(http://127.0.0.1:8788)"]
        WSServer["WebSocket Server\n(ws://127.0.0.1:8788)"]
        Pipeline["Audio Pipeline\n(STT → LLM → TTS)"]
        VCam["Virtual Camera Driver\n(C++ DLL)"]
    end

    subgraph OBS ["📹 OBS Studio"]
        Dock["Custom Browser Dock\n(VØXORA Dubbing Studio)"]
        BrowserSrc["Browser Source\n(Subtítulos Transparentes)"]
        VideoDelay["Video Delay Filter\n(ΔT calculado)"]
        AudioOut["Audio Output\n(Voz Traducida)"]
    end

    %% Conexiones bidireccionales
    Dock <-->|"WS: Control UI\n(play/pause/idioma/volumen)"| WSServer
    BrowserSrc <-->|"WS: Subtítulos en tiempo real\n(texto traducido + timestamps)"| WSServer
    Pipeline -->|"Audio chunks cifrados\n(AES-256-GCM)"| AudioOut
    VCam -->|"Video frames con delay\n(ΔT = STT + LLM + TTS latency)"| VideoDelay

    %% Verificaciones
    WSServer -.->|"Verificación continua:\n✅ DUBBING_ENC_KEY match\n✅ Heartbeat cada 30s\n✅ Reconexión automática"| Dock

    classDef desktop fill:#8B5CF6,stroke:#4C1D95,color:#fff;
    classDef obs fill:#22D3EE,stroke:#0E7490,color:#111;

    class Express,WSServer,Pipeline,VCam desktop;
    class Dock,BrowserSrc,VideoDelay,AudioOut obs;
```

### Verificación de Integridad: Checklist por Componente

<details>
<summary><strong>✅ Checklist de Verificación para la App Desktop</strong></summary>

```
[ ] El servidor Express responde en http://127.0.0.1:8788/healthz
[ ] El WebSocket acepta conexiones en ws://127.0.0.1:8788
[ ] DUBBING_ENC_KEY tiene exactamente 32 bytes (base64)
[ ] Naudiodon detecta al menos un dispositivo de audio de entrada
[ ] La cámara virtual C++ aparece en la lista de dispositivos del SO
[ ] Groq API Key es válida (test: enviar 1 segundo de silencio)
[ ] ElevenLabs API Key es válida (test: sintetizar "Hello")
[ ] ElevenLabs Voice ID existe y pertenece a la cuenta
[ ] El pipeline STT→LLM→TTS completa un ciclo en < 5 segundos
[ ] El Audio Mixer reproduce sin distorsión en los 4 canales
[ ] RTMP puede conectarse a al menos 1 destino de prueba
```
</details>

<details>
<summary><strong>✅ Checklist de Verificación para el Plugin OBS</strong></summary>

```
[ ] OBS Studio v30+ instalado
[ ] Custom Browser Dock configurado apuntando a http://127.0.0.1:8788/dock
[ ] Browser Source transparente creado para subtítulos
[ ] WebSocket conecta exitosamente (indicador verde en el Dock)
[ ] DUBBING_ENC_KEY coincide con la de la App Desktop
[ ] El audio traducido se escucha en la preview de OBS
[ ] El delay de video está configurado (recomendado: 2000-3500ms)
[ ] Los subtítulos aparecen con transparencia sobre la escena
[ ] La DLL nativa voxora-dub.dll carga sin errores
```
</details>

<details>
<summary><strong>✅ Checklist de Verificación para la Extensión</strong></summary>

```
[ ] Extensión cargada en chrome://extensions (modo desarrollador)
[ ] Manifest V3 sin errores ni warnings en la consola
[ ] Service Worker activo y sin crashes
[ ] Conexión WebSocket a ws://127.0.0.1:8788 exitosa
[ ] Los subtítulos se inyectan sobre el reproductor de video
[ ] El popup de control muestra idioma activo y estado
[ ] La lectura del chat del DOM funciona (selectores CSS actualizados)
[ ] La sincronización con Supabase MAIN funciona (JWT válido)
```
</details>

<details>
<summary><strong>✅ Checklist de Verificación para el Portal Web</strong></summary>

```
[ ] npm run dev:website levanta sin errores
[ ] Login con Supabase funciona (email + password)
[ ] Las rutas protegidas redirigen a login si no hay sesión
[ ] La página de planes muestra el catálogo vigente
[ ] El flujo de compra genera un enlace Bold (cuando esté implementado)
[ ] El dashboard muestra saldo de créditos del usuario
[ ] Los Cloud Workers responden en las rutas configuradas
[ ] Las Edge Functions de EXT rechazan tokens inválidos
```
</details>

---

> **"Tú hablas tu idioma, el mundo te escucha."**
> — El sueño sigue vivo. Solo necesita manos que lo construyan.

---

*Documento generado el 30 de julio de 2026. Última actualización del estado: v0.2.3 del Plugin OBS.*

