# 🧪 Guía Completa de Pruebas Automatizadas y Verificación QA

Este documento proporciona la especificación exhaustiva de todas las suites de prueba, verificaciones nativas C++, pruebas End-to-End (E2E) y controles de empaquetado implementados en el ecosistema **VØXORA**.

---

## 🎯 Filosofía de Pruebas de VØXORA

El ecosistema VOXORA adopta una estrategia de **Pruebas en 5 Capas**:

```mermaid
graph TD
    Layer1["1. Pruebas Estáticas & Linting (TypeScript / ESLint)"]
    Layer2["2. Pruebas Unitarias (Vitest / Node Test Runner)"]
    Layer3["3. Pruebas de Integración de API (Dubbing API / Express)"]
    Layer4["4. Pruebas E2E de Navegador (Playwright)"]
    Layer5["5. Smoke Tests Nativos & Verificación de Empaquetado (.asar / .dll)"]

    Layer1 --> Layer2
    Layer2 --> Layer3
    Layer3 --> Layer4
    Layer4 --> Layer5
```

---

## 📑 Matriz de Suites de Prueba por Aplicación

### 1. 🖥️ `apps/desktop` (Aplicación de Escritorio Electron)

La suite de pruebas de la aplicación de escritorio valida la estabilidad del servidor Express local, los workers asíncronos y la carga binaria de los módulos nativos C++ (`naudiodon` y `virtual-camera-win`).

| Comando | Archivo de Prueba / Script | Descripción / Alcance |
| :--- | :--- | :--- |
| `npm test` | `tests/**/*.test.cjs` | Ejecuta el test runner nativo de Node.js sobre los módulos principales. |
| `npm run test:topic` | `tests/*.test.ts` | Valida el generador de temas y perfiles mediante modelos LLM. |
| `npm run test:worker` | `backend-worker/tests/*.test.ts` | Verifica la cola de tareas asíncronas y procesamiento en segundo plano. |
| `npm run test:profile` | `tests/profile-html.test.ts` | Valida la renderización del HTML del perfil de usuario y plantillas. |
| `npm run smoke:packaged-win` | `scripts/verify-packaged-native.cjs` | **Smoke Test Nativo**: Inicia la aplicación empaquetada en `.asar` e intenta instanciar la cámara virtual y el motor de audio C++. |
| `npm run smoke:portable-win` | `scripts/verify-portable-native.cjs` | Verifica la integridad del ejecutable portable de Windows y sus librerías `.dll`. |

#### 🔬 Ejecución de Pruebas en `apps/desktop`:
```bash
cd apps/desktop
npm test
npm run smoke:packaged-win
```

---

### 2. 🧩 `apps/extension` (Extensión Manifest V3)

La extensión utiliza **Vitest** para pruebas unitarias de lógica interna y **Playwright** para la automatización e integración con navegadores Chromium reales.

| Comando | Herramienta | Descripción / Alcance |
| :--- | :--- | :--- |
| `npm run lint` | TypeScript + `static-check.mjs` | Comprueba tipos estrictos y verifica que ningún secreto privado esté expuesto en el código fuente de la extensión. |
| `npm test` | Vitest | Pruebas unitarias ultrarrápidas de content scripts, utilidades de audio y cliente Supabase. |
| `npm run test:e2e` | Playwright | **Prueba E2E**: Compila la extensión y la carga en una instancia headless de Chrome para simular la inyección del reproductor de video. |
| `npm run package` | `package.mjs` | Genera el zip final listo para publicar y verifica que cumpla las especificaciones de Manifest V3. |

#### 🔬 Ejecución de Pruebas en `apps/extension`:
```bash
cd apps/extension
npm test
npm run test:e2e
```

---

### 3. 📹 `apps/obs-plugin` (OBS Studio Dock & Dubbing Studio)

Esta aplicación incluye verificaciones de empaquetado de producción, firmas de instaladores NSIS y pruebas de comunicación de la Dubbing API cifrada.

| Comando | Script | Descripción / Alcance |
| :--- | :--- | :--- |
| `npm test` | Node Test Runner | Ejecuta `test:app` y `test:api` de forma secuencial. |
| `npm run test:app` | `electron/*.test.cjs` | Comprueba el proceso principal de Electron, la gestión de ventanas y canales IPC. |
| `npm run test:api` | `dubbing-api/test` | Prueba los endpoints locales cifrados con AES-256-GCM de la API de doblaje. |
| `npm run verify:obs-bundle` | `scripts/verify-obs-bundle.mjs` | **Verificación C++**: Valida la existencia y correcto enlazado de la DLL nativa `voxora-dub.dll` de OBS Studio. |
| `npm run verify:package` | `scripts/verify-packaged-obfuscation.mjs` | Verifica la estructura del paquete de distribución generado por `electron-builder`. |
| `npm run verify:update-package` | `scripts/verify-updater-package.mjs` | Comprueba la compatibilidad del actualizador automático (`electron-updater`). |

#### 🔬 Ejecución de Pruebas en `apps/obs-plugin`:
```bash
cd apps/obs-plugin
npm test
npm run verify:obs-bundle
```

---

### 4. 🌐 `apps/website` (Portal Web & Scripts Python)

El portal web valida la integridad de los diccionarios multilingües y las variables de entorno de Supabase.

| Comando | Herramienta | Descripción / Alcance |
| :--- | :--- | :--- |
| `npm run lint` | ESLint + Prettier | Auditoría de sintaxis, accesibilidad y formato en componentes React / TanStack. |
| `npm run env:sync-public` | `sync-public-supabase-env.mjs` | Valida que las claves públicas de Supabase estén sincronizadas correctamente. |
| `python update_all_dicts.py` | Python Script | Valida la integridad estructural de los diccionarios de traducción de voz. |

---

## 🛠️ Entorno de Ejecución y Cobertura

### Requisitos para Ejecutar Todas las Pruebas:
- **Node.js**: `v20.x` o superior.
- **Playwright Browsers**: Ejecutar `npx playwright install chromium` antes de las pruebas E2E.
- **Windows C++ Compiler**: Requerido para re-compilar los módulos nativos durante los smoke tests.

### Criterios de Aceptación QA para Publicación Open Source:
- [x] **0 Errores de Linter / TypeScript** (`npm run lint`).
- [x] **100% de Pases en Pruebas Unitarias** (`npm test`).
- [x] **Integridad de Binarios Nativos**: Carga exitosa de `voxora-dub.dll` y `virtual-camera-win.node`.
- [x] **Cero Secretos expuestos** en archivos `.env` o código fuente.
