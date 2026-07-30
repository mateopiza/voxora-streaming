# 🛡️ Política de Seguridad de VØXORA

El equipo de **VØXORA** se toma muy en serio la seguridad de nuestros usuarios y la integridad del software de código abierto.

---

## 🔒 Divulgación Responsable de Vulnerabilidades

Si descubres una vulnerabilidad de seguridad en cualquier proyecto del ecosistema VOXORA, te pedimos que la divulgues de forma responsable antes de hacerla pública.

### ¿Cómo reportar una vulnerabilidad?
1. **NO** abras una Issue pública en GitHub para reportar una vulnerabilidad de seguridad activa.
2. Envía un informe privado describiendo:
   - El componente afectado (`App VoxoraLive`, `Extension Voxora`, `Plugin OBS`, `Website`, etc.).
   - Descripción detallada del vector de ataque y la vulnerabilidad.
   - Pasos o código PoC (Proof of Concept) para reproducir el fallo.
3. El equipo revisará tu informe y responderá confirmando el problema y coordinando un parche de seguridad.

---

## 🔑 Buenas Prácticas de Seguridad para Desarrolladores

- **Variables de Entorno**: Nunca incluyas llaves reales de producción (OpenAI, ElevenLabs, Supabase keys, contraseñas de DB) en repositorios públicos. Utiliza siempre el archivo `.env.example` como plantilla con valores sustitutos.
- **Cifrado de Comunicaciones Locales**: La comunicación local entre la App de escritorio y el Plugin OBS debe configurarse utilizando claves de cifrado AES-256-GCM (`DUBBING_ENC_KEY`).
