# 📐 Lógica Matemática, Flujo de Datos y Retardo (Delay) de OBS Studio

Este documento presenta la especificación matemática y de ingeniería en tiempo real aplicada al pipeline de sincronización de audio/video, compensación de retardo (delay) y alineación de sincronización labial (lip-sync) en **VØXORA**.

---

## 🎯 El Problema Técnico: Desincronización del Doblaje

En una transmisión en vivo traducida mediante IA:
- El **video original** se captura a tiempo real (0 ms de retardo).
- El **audio traducido** requiere procesamiento computacional para transcripción (STT), traducción contextual (LLM) y síntesis vocal clonada (TTS).

Si el audio traducido tarda $\sim 4.2 \text{ segundos}$ en ser sintetizado y se emite directamente mientras el video se muestra en tiempo real, se produce una **desincronización crítica de lip-sync** (efecto "película doblada desfasada").

Para resolver esto, VØXORA aplica un **Algoritmo de Compensación de Retardo Dinámico** que sincroniza perfectamente la cámara de video (o fuente de OBS) con la voz traducida.

---

## 📊 Modelo Matemático de Latencia End-to-End (E2E)

La latencia total del pipeline de traducción vocal $\Delta T_{\text{E2E}}$ se define como la suma de las latencias parciales del sistema:

$$\Delta T_{\text{E2E}} = \Delta T_{\text{capture}} + \Delta T_{\text{VAD}} + \Delta T_{\text{STT}} + \Delta T_{\text{LLM}} + \Delta T_{\text{TTS}} + \Delta T_{\text{jitter\_buffer}} + \Delta T_{\text{render}}$$

### 🔬 Desglose de Parámetros:

| Parámetro | Significado Técnico | Rango Típico |
| :--- | :--- | :--- |
| $\Delta T_{\text{capture}}$ | Tamaño del buffer PCM de captura nativa (`naudiodon` C++). | $20 \text{ ms}$ |
| $\Delta T_{\text{VAD}}$ | Detección de Actividad Vocal (Silero VAD threshold). | $150 - 250 \text{ ms}$ |
| $\Delta T_{\text{STT}}$ | Transcripción de audio a texto (Groq Whisper / OpenAI). | $200 - 350 \text{ ms}$ |
| $\Delta T_{\text{LLM}}$ | Generación streaming de tokens traducidos (Claude / GPT-4o / Groq). | $300 - 600 \text{ ms}$ |
| $\Delta T_{\text{TTS}}$ | Generación de fragmento de audio sintético clonado (ElevenLabs). | $800 - 1500 \text{ ms}$ |
| $\Delta T_{\text{jitter\_buffer}}$ | Buffer de suavizado de varianza de red (Sliding Window Buffer). | $100 - 300 \text{ ms}$ |
| $\Delta T_{\text{render}}$ | Mezcla de salida PCM y renderizado de driver. | $20 \text{ ms}$ |

---

## 🧮 Ecuación de Compensación de Retardo de Video en OBS

Para lograr **sincronización labial perfecta**, la señal de video transmitida a OBS debe retardarse exactamente en la misma cantidad de tiempo que tarda el pipeline de audio traducido en procesarse, restando el retardo de captura nativo del video:

$$\tau_{\text{Video Delay OBS}} = \Delta T_{\text{E2E}} - \tau_{\text{Video Capture}}$$

### Cálculo de Tamaño de Buffer de Fotogramas (Frame Buffer):

El driver nativo de cámara virtual (`virtual-camera-win`) mantiene un **Buffer Circular (Ring Buffer)** de tramas de video en formato NV12/YUV420p.

El número exacto de fotogramas a almacenar en RAM $N_{\text{frames}}$ se calcula como:

$$N_{\text{frames}} = \left\lceil \tau_{\text{Video Delay OBS}} \times \text{FPS} \right\rceil$$

#### 💡 Ejemplo Práctico:
Para una latencia de pipeline de audio de $\Delta T_{\text{E2E}} = 4.2 \text{ segundos}$ y una emisión de video a $60 \text{ FPS}$:

$$N_{\text{frames}} = \lceil 4.2 \text{ s} \times 60 \text{ fps} \rceil = 252 \text{ fotogramas}$$

---

## 📈 Infografía Técnica del Pipeline (Mermaid)

### Diagrama 1: Flujo Temporal Milisegundo a Milisegundo

```mermaid
gantt
    title Cronograma Temporal del Pipeline de Doblaje VØXORA (E2E Latency)
    dateFormat SS
    axisFormat %S.%L s

    section Captura Audio
    Entrada PCM Naudiodon     :a1, 00, 20ms
    Filtro VAD Silero         :a2, after a1, 200ms

    section Procesamiento IA
    Groq Whisper STT          :b1, after a2, 300ms
    LLM Translation Stream    :b2, after b1, 500ms
    ElevenLabs Voice Synthesis:b3, after b2, 1200ms

    section Buffer & Sync
    Jitter Smoothing Buffer   :c1, after b3, 200ms

    section Salida OBS
    Audio Traducido PCM       :d1, after c1, 20ms
    Video Retardado (VirtualCam):d2, 00, 2440ms
```

---

### Diagrama 2: Arquitectura del Buffer Circular de Video (Ring Buffer C++)

```mermaid
graph TD
    subgraph WebCam ["Cámara de Video Físicamente Real"]
        RawFrame["📹 Frame Original t=0ms"]
    end

    subgraph RingBuffer ["Driver C++ (virtual-camera-win) - Frame Queue"]
        F0["Frame N (Actual)"]
        F1["Frame N-1"]
        F2["Frame N-2..."]
        F252["Frame N-252 (Salida)"]
    end

    subgraph AudioPipeline ["Pipeline de Audio IA"]
        AudioProc["🎙️ Procesamiento de Voz Traducida (4200ms)"]
    end

    subgraph OBSStudio ["OBS Studio / Restream"]
        SyncOutput["🎬 Emisión Sincronizada (Video t-4.2s + Audio IA)"]
    end

    RawFrame --> F0
    F0 --> F1
    F1 --> F2
    F2 --> F252
    AudioProc --> SyncOutput
    F252 --> SyncOutput
```

---

## 🔄 Algoritmo de Filtro de Promedio Ponderado Exponencial (EWMA)

Dado que la latencia de las llamadas HTTP/WebSocket a los servicios cloud de IA (ElevenLabs/OpenAI) puede oscilar entre peticiones, VØXORA aplica un **Filtro de Suavizado EWMA** (Exponential Weighted Moving Average) para prevenir saltos bruscos en el buffer de video:

$$\bar{\tau}_k = \alpha \cdot \tau_k + (1 - \alpha) \cdot \bar{\tau}_{k-1}$$

Donde:
- $\bar{\tau}_k$ es el retardo suavizado estimado para el bloque $k$.
- $\tau_k$ es la latencia medida en la última llamada de audio.
- $\alpha = 0.15$ es el factor de suavizado que amortigua variaciones de red.

---

## 🛠️ Implementación en el Plugin de OBS Studio

El **Dock de OBS** interactúa directamente con la API local de VOXORA Live mediante WebSockets (`ws://127.0.0.1:8788`).

Cuando el usuario activa el doblaje en vivo:
1. El plugin lee el parámetro `current_pipeline_delay_ms` mediante la API de estado.
2. Aplica automáticamente la propiedad de retardo a la fuente de video seleccionada mediante `obs_source_set_async_delay_ns()`.
3. Ajusta dinámicamente el valor en caso de congestión de red sin detener la emisión.
