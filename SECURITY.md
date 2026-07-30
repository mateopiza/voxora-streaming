# 🛡️ Política de Seguridad de VØXORA

> Este repositorio se comparte como muestra de arquitectura/portafolio; el desarrollo activo está pausado y no hay una instancia en producción mantenida por un equipo. Esta política queda como referencia de buenas prácticas y para quien haga fork y despliegue el proyecto por su cuenta.

---

## 🔒 Divulgación Responsable de Vulnerabilidades

Si al revisar el código encuentras una vulnerabilidad de diseño o implementación, te agradecemos que la reportes de forma responsable en lugar de explotarla.

### ¿Cómo reportar una vulnerabilidad?
1. **NO** abras una Issue pública en GitHub para reportar una vulnerabilidad de seguridad activa (especialmente si desplegaste una instancia propia en producción).
2. Abre un reporte de seguridad privado en GitHub (Security Advisories) describiendo:
   - El componente afectado (`App VoxoraLive`, `Extension Voxora`, `Plugin OBS`, `Website`, etc.).
   - Descripción detallada del vector de ataque y la vulnerabilidad.
   - Pasos o código PoC (Proof of Concept) para reproducir el fallo.
3. Dado que no hay un equipo activo manteniendo el repositorio, la respuesta puede tomar tiempo o depender de quien mantenga su propio fork.

---

## 🔑 Buenas Prácticas de Seguridad para Desarrolladores

- **Variables de Entorno**: Nunca incluyas llaves reales de producción (OpenAI, ElevenLabs, Supabase keys, contraseñas de DB) en repositorios públicos. Utiliza siempre el archivo `.env.example` como plantilla con valores sustitutos.
- **Cifrado de Comunicaciones Locales**: La comunicación local entre la App de escritorio y el Plugin OBS debe configurarse utilizando claves de cifrado AES-256-GCM (`DUBBING_ENC_KEY`).
