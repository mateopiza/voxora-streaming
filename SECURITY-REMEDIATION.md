# VOXORA · Remediación de seguridad y corte productivo

> Estado al 2026-07-21: **EN TRANSICIÓN, NO CERRADO**.
>
> La preparación local, las migraciones principales y varios despliegues
> parciales están completos. El corte a la API unificada, la validación E2E y
> la ceremonia final de secretos siguen pendientes. No retirar compatibilidad
> ni revocar credenciales antiguas solo por ver un build o un smoke aislado en
> verde.

## 0. Reglas permanentes

- La única entrada pública objetivo para APIs y WebSockets es
  `https://api.tryvoxora.live` / `wss://api.tryvoxora.live`.
- `voxora.s360t.app` no se publica ni se usa como endpoint de cliente.
- Ningún secreto vive en archivos rastreados, bundles, ZIP, argumentos de
  proceso o logs. Los archivos `.env` son únicamente de desarrollo local,
  están fuera de Git y no se copian completos a ningún servicio.
- Cada servicio recibe una allowlist mínima de variables y secretos. Las
  claves de navegador son publicables; las claves de servidor no cruzan al
  cliente.
- En Supabase, una clave secreta de proyecto se envía únicamente en `apikey`.
  `Authorization` se reserva para el JWT del usuario.
- Toda credencial presente en los `.env` usados durante esta remediación se
  considera expuesta. Puede servir para una transición controlada, pero no es
  una credencial definitiva de producción.

## 1. Resumen ejecutivo

### Completado y verificado

- [x] Se crearon checkpoints Git locales separados para App, Extensión, OBS y
  Website antes de continuar. No se reescribió el historial publicado del
  Website.
- [x] Se endurecieron los `.gitignore` para excluir `.env`, variantes de
  entorno, `.dev.vars`, cachés de Wrangler y artefactos sensibles. Las cachés
  rastreadas de Wrangler y el artefacto de TypeScript del overlay se retiraron
  del índice.
- [x] Supabase EXT dejó de depender de usuarios duplicados de EXT: usa
  principales externos derivados de UUID MAIN, Data API cerrada y Edge
  Functions que validan internamente JWT MAIN.
- [x] `translate-ai`, `stats-sync` y `bitacora-sync` quedaron activas y fueron
  probadas con un usuario MAIN temporal. Un token de EXT o inválido fue
  rechazado y no se creó un usuario en EXT.
- [x] Se crearon claves Supabase nombradas e independientes para Website, API,
  OBS y funciones EXT. Los clientes usan claves publicables.
- [x] La clave de cifrado del doblaje se rotó a 32 bytes, se respaldaron solo
  ciphertexts, se recifraron las siete credenciales y se retiró la clave
  anterior después de validar Groq, ElevenLabs y S3. Los scripts no muestran
  plaintext.
- [x] El Worker OBS con `OverlaySession` fue desplegado y su ruta directa de
  compatibilidad responde. La Auth Page fue recompilada y desplegada con la
  clave publicable actual.
- [x] `gateway-prod` fue instalado en paralelo en el VPS con usuario dedicado,
  listener local, SQLite WAL, credenciales de systemd y hardening. Sus rutas
  `/healthz` y `/readyz` responden.
- [x] Se creó un túnel dedicado para `gateway-prod`, apuntando al listener
  local. Todavía no tiene hostname público ni política Access, por diseño.
- [x] El ciclo de Bold quedó implementado en una transacción: idempotencia por
  notificación, unicidad del asiento por orden y razón, compensación de
  `VOID_APPROVED` y registro sin débito de `VOID_REJECTED`.
- [x] El endpoint histórico `/api/webhook/bold` devuelve permanentemente
  `410 Gone`.
- [x] Los builds y suites específicos de BrowserBridge, gateway, App,
  Extensión y OBS reportados durante esta fase están en verde.

### En transición deliberada

- [ ] `voxora-api` con Service Binding a OBS y proxy BrowserBridge aún no está
  desplegado: faltan el hostname de origen, la aplicación Access y su service
  token.
- [ ] `apiobs.tryvoxora.live` sigue activo como compatibilidad temporal. Se
  retira solo después de probar todos los clientes contra `/obs`, incluidos
  WebSockets y recargas del overlay.
- [ ] El gateway DEV continúa activo en paralelo y todavía corre como `root`.
  No se retira hasta completar el E2E, reinicio y rollback de `gateway-prod`.
- [ ] El proyecto Pages del overlay está publicado, pero
  `overlay.tryvoxora.live` espera DNS/activación del dominio personalizado.
- [ ] Website acepta primero el secreto dedicado de webhook Bold y mantiene el
  secreto anterior como fallback. El fallback se elimina únicamente después
  de cambiar y verificar el panel Bold.
- [ ] Las claves legacy de Supabase siguen habilitadas para evitar romper
  clientes durante el corte. Se desactivan al final, tras los smoke tests de
  cada consumidor.
- [ ] La Extensión productiva fue compilada y escaneada, pero no se publica ni
  instala como release final hasta que BrowserBridge esté disponible detrás de
  Access.

### Bloqueos y acciones manuales

- [ ] Crear en Cloudflare una credencial de administración de vida corta y
  permisos mínimos para Access y DNS; con ella crear el hostname de origen,
  la aplicación Service Auth, el service token y los registros DNS faltantes.
- [ ] Cambiar en el panel Bold el endpoint al canónico y el secreto al dedicado,
  luego ejecutar aprobación, duplicado, concurrencia y anulación en sandbox.
- [ ] Rotar el PAT de Supabase y las credenciales de proveedores que estuvieron
  presentes en `.env`: base de datos, almacenamiento, pagos, IA, correo,
  mensajería y proxy, según aplique. Esta rotación requiere los paneles de cada
  proveedor y no se considera hecha por haber actualizado Workers.
- [ ] Ejecutar un E2E real con App, Extensión, gateway, reinicio del servicio,
  OBS local y una segunda máquina antes de retirar rutas o secretos de
  transición.

## 2. Estado por superficie

| Superficie | Estado actual | Condición para cerrar |
| --- | --- | --- |
| Supabase MAIN | Usuarios únicos y claves nombradas creadas; legacy aún activa | Smokes de todos los clientes y desactivación controlada de legacy |
| Supabase EXT | Principales MAIN y funciones desplegados; Data API cerrada | Build productivo de Extensión validado contra las funciones y revisión final de advisors |
| OBS / overlay | Worker y Auth Page desplegados; ruta directa temporal | Service Binding en API unificada, dominio overlay activo y prueba OBS completa |
| BrowserBridge | Código Worker, gateway y clientes implementados | Access/DNS, despliegue unificado, E2E de pairing, replay, reconexión y revocación |
| Website / Bold | Handler, RPC, rate limit y secreto primario desplegados | Ruta canónica activa, panel Bold actualizado, sandbox real y retiro del fallback |
| VPS | `gateway-prod` endurecido en paralelo | E2E, reinicio/rollback y retirada del servicio DEV ejecutado como `root` |
| Repositorios | Ignore y checkpoints aplicados | Escaneo final de Git, bundles, ZIP y logs; commits de cierre sin secretos |

## 3. Supabase

### MAIN

- [x] Mantener toda identidad de usuario exclusivamente en MAIN.
- [x] Crear claves de servidor nombradas por consumidor, sin compartir una
  credencial maestra entre Website, API y OBS.
- [x] Mantener claves publicables en navegador, Pages, App y Extensión.
- [ ] Resolver o aceptar formalmente los avisos restantes del advisor MAIN:
  funciones con `search_path` mutable, extensiones en `public`, inserción
  permisiva de solicitudes de embajador, función de roles y opciones de Auth.
- [ ] Desactivar claves legacy solo al final del corte.

### EXT

- [x] Eliminar FKs a `auth.users` de EXT y crear el principal externo de forma
  idempotente después de validar el JWT MAIN.
- [x] Validar firma, issuer, audience, subject UUID y rol permitido dentro de
  las Edge Functions que aceptan JWT MAIN.
- [x] Revocar acceso público a Data API y a la función auxiliar de RLS.
- [x] Probar aceptación de JWT MAIN y rechazo de tokens de otro proyecto.
- [ ] Mantener `license-verify` y autologin fuera del camino crítico hasta
  confirmar que son funciones públicas necesarias.
- [ ] Desactivar legacy de EXT después de validar la Extensión publicada.

## 4. Secretos y cifrado

### Ya rotados o aislados en esta fase

- [x] Clave de cifrado de credenciales del doblaje y siete ciphertexts.
- [x] Secreto de canal del overlay.
- [x] Material de firma de grants y secreto del origen BrowserBridge.
- [x] Claves Supabase de servidor nombradas por servicio.
- [x] Secreto dedicado del webhook Bold instalado como primario.

### Ceremonia final pendiente

La ceremonia se ejecuta justo antes del corte y debe registrar solamente el
nombre lógico, propietario, fecha y prueba asociada; nunca el valor, fragmento
o prefijo de una credencial.

1. Rotar el PAT de administración y todas las credenciales de proveedores
   presentes en `.env`.
2. Actualizar cada destino mediante una allowlist, no copiando el archivo
   completo.
3. Ejecutar los smoke tests de esa dependencia.
4. Escanear archivos rastreados, historial relevante, bundles, ZIP y logs.
5. Revocar la credencial reemplazada únicamente si su consumidor nuevo quedó
   verificado.
6. Eliminar credenciales temporales de administración y archivos de
   transferencia.

La compatibilidad Bold y las claves Supabase legacy son excepciones temporales
explícitas; no se revocan antes del cambio de panel y del E2E, respectivamente.

## 5. Endurecimiento de repositorios

- [x] Ignorar `.env`, variantes de entorno, `.dev.vars`, `.wrangler` y
  artefactos locales sensibles en cada repositorio aplicable.
- [x] Preservar cambios preexistentes mediante checkpoints separados.
- [x] Evitar reescritura del historial publicado de Website/Lovable; la defensa
  frente a exposición histórica es rotar y revocar.
- [ ] Escanear el ZIP productivo de la Extensión y cualquier instalador final
  de la App contra los valores antiguos y nuevos antes de distribuirlos.
- [ ] Confirmar que ningún bundle contiene claves de servidor, JWT, tickets,
  fragmentos del overlay, URLs de origen privado o credenciales de proveedor.
- [ ] Crear commits de cierre por repositorio después de los despliegues y
  pruebas, sin mezclar cambios ajenos.

## 6. Puertas de cierre

La fase solo puede marcarse **CERRADA** cuando todas estas condiciones sean
verdaderas:

- [ ] `api.tryvoxora.live` es el único host de API/WebSocket en clientes
  productivos.
- [ ] El origen de gateway no responde sin Access y el gateway tampoco acepta
  una petición sin el secreto de origen.
- [ ] Pairing, grants y tickets rechazan replay, enumeración, otra cuenta y
  exceso de cuota; reiniciar gateway/túnel permite reconectar sin repetir
  comandos.
- [ ] Auth Page y overlay funcionan con las claves publicables actuales; el
  overlay sobrevive recargas y revoca la URL anterior.
- [ ] STT, TTS, Groq, ElevenLabs y S3 siguen funcionando con el cifrado nuevo.
- [ ] Bold acredita una sola vez y una anulación compensa una sola vez en
  sandbox real desde el endpoint canónico.
- [ ] Ningún secreto aparece en Git, bundles, ZIP o logs.
- [ ] Los advisors no muestran hallazgos críticos pendientes y los avisos
  aceptados tienen propietario y justificación.
- [ ] Se revocaron PAT, credenciales de proveedor, claves legacy y fallbacks
  reemplazados después de sus smoke tests.
- [ ] `apiobs` y el gateway DEV fueron retirados; ningún servicio de gateway
  productivo corre como `root`.
- [ ] `voxora.s360t.app` continúa sin DNS ni exposición pública.
