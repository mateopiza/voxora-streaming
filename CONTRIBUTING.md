# 🤝 Guía de Contribución a VØXORA

¡Gracias por tu interés en contribuir a **VØXORA**! Como proyecto de código abierto, dependemos de desarrolladores, diseñadores y creadores para hacer avanzar la traducción de voz y retransmisión en tiempo real.

---

## 📜 Código de Conducta

Al participar en este proyecto, te comprometes a respetar nuestro [Código de Conducta](CODE_OF_CONDUCT.md).

---

## 🛠️ ¿Cómo Puedo Contribuir?

### 1. Reportar Errores (Bugs)
Si encuentras un fallo o comportamiento inesperado:
- Revisa primero las **Issues** existentes para evitar duplicados.
- Si no está reportado, abre una nueva Issue especificando:
  - Descripción clara del problema.
  - Pasos detallados para reproducirlo.
  - Entorno (OS, versión de Node, navegador/OBS).
  - Capturas de pantalla o logs relevantes.

### 2. Proponer Mejoras o Nuevas Funcionalidades
- Abre una Issue con la etiqueta `feature-request`.
- Describe el caso de uso y el beneficio para los usuarios del ecosistema.

### 3. Enviar Pull Requests (PRs)
1. Haz un **Fork** del repositorio.
2. Crea una rama descriptiva para tu cambio:
   ```bash
   git checkout -b feature/nueva-funcionalidad
   # o
   git checkout -b fix/correccion-error
   ```
3. Realiza los cambios siguiendo los estándares de código del proyecto (TypeScript strict, ES modules, TailwindCSS).
4. Asegúrate de no incluir claves API o secretos en tu código o archivos `.env`.
5. Ejecuta las pruebas existentes (`npm test`).
6. Envía tu Pull Request describiendo los cambios realizados y vinculando la Issue correspondiente.

---

## 🛡️ Estándares de Código y Seguridad

- **No Secretos**: NUNCA comitees archivos `.env` con credenciales reales. Utiliza identificadores de ejemplo.
- **TypeScript**: Mantén la tipificación estricta en TypeScript sin usar `any` innecesariamente.
- **Documentación**: Si añades una nueva característica o API local, actualiza la documentación markdown correspondiente (`ARCHITECTURE.md` o READMEs).
