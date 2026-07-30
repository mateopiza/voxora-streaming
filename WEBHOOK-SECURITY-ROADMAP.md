# VOXORA · Cierre de seguridad del webhook Bold

> Estado al 2026-07-21: **IMPLEMENTADO, CORTE PRODUCTIVO PENDIENTE**.
>
> La lógica transaccional, la validación de firma y el rate limit ya están
> desplegados en Website. La ruta canónica de `api.tryvoxora.live` todavía no
> apunta a ese Worker porque el Worker unificado espera la configuración de
> Cloudflare Access. El panel Bold conserva temporalmente su configuración
> anterior.

## 1. Topología objetivo y transición

Endpoint canónico:

```text
POST https://api.tryvoxora.live/api/public/bold/webhook
```

Matriz de transición:

| Ruta | Estado actual | Estado final |
| --- | --- | --- |
| `api.tryvoxora.live/api/public/bold/webhook` | Aún atendida por el Worker API anterior; no usar para el panel Bold | Service Binding al Worker Website |
| Endpoint directo de Website | Handler productivo activo y probado; se conserva para no interrumpir pagos | Compatibilidad temporal durante el corte |
| `api.tryvoxora.live/api/webhook/bold` | `410 Gone` permanente | `410 Gone` permanente |

No se cambia el panel Bold al endpoint canónico hasta que el Service Binding
esté desplegado y una petición firmada llegue al handler correcto.

## 2. Controles implementados

### Firma y secretos

- [x] El cuerpo crudo se valida con HMAC antes de parsear o tocar Supabase.
- [x] Una firma inválida responde `401` sin acceso a base de datos.
- [x] El secreto dedicado del webhook es el primario.
- [x] El secreto anterior se acepta temporalmente como fallback para que el
  panel Bold vigente no deje de funcionar.
- [ ] Cambiar el panel Bold al secreto dedicado y retirar el fallback después
  de una prueba real satisfactoria.

El fallback no es el estado final: permanece únicamente durante la ventana de
compatibilidad. Nunca se documentan ni registran valores, fragmentos o
prefijos de los secretos.

### Idempotencia y concurrencia

- [x] `payload.id`, UUID de la notificación Bold, se usa como `event_id`.
- [x] Un cuerpo firmado sin ID usa un hash determinista del cuerpo como
  fallback de idempotencia.
- [x] `webhook_inbound_events.event_id` es único.
- [x] `process_bold_webhook` inserta el evento, bloquea la orden y aplica el
  cambio financiero dentro de una sola transacción.
- [x] Una entrega repetida responde `200` con deduplicación y no emite otro
  recibo.
- [x] El ledger limita a un asiento por combinación de orden y razón, segunda
  barrera ante eventos distintos para el mismo pago.
- [x] Las pruebas automatizadas cubren entregas paralelas y solo el ganador de
  la transacción solicita recibo.

### Ciclo de aprobación y anulación

- [x] Un evento de aprobación acredita una sola vez y actualiza la orden.
- [x] `VOID_APPROVED` y su alias aceptado generan, si existía un crédito, un
  asiento compensatorio idempotente y marcan la orden como reembolsada.
- [x] Una segunda anulación no vuelve a compensar.
- [x] `VOID_REJECTED` registra el evento y el payload sin retirar créditos ni
  emitir recibo.
- [x] Los eventos rechazados actualizan una orden pendiente, pero no revierten
  una orden ya pagada o reembolsada.
- [x] Los tipos desconocidos se registran como ignorados y responden `200` para
  evitar reintentos infinitos.

### Rate limiting y fallos

- [x] El Worker Website tiene un Rate Limit binding específico para la ruta,
  con clave por ruta e IP.
- [x] El límite se evalúa antes de validar la firma.
- [x] Exceder la cuota devuelve `429` y un tiempo de reintento.
- [x] Si el limiter o la transacción no están disponibles, el handler falla
  cerrado con `500`, permitiendo que Bold reintente.
- [ ] Validar el comportamiento de borde en producción después de que la ruta
  canónica pase por el Worker unificado.

## 3. Persistencia y RLS

Migraciones aplicadas:

- [x] Unicidad de eventos entrantes.
- [x] RPC transaccional de aprobación.
- [x] Ciclo de anulación y asiento compensatorio.
- [x] Corrección de privilegios de `user_credits`: un usuario autenticado ya no
  puede modificar balance, plan o renovación mediante Data API.

Auditoría ya ejecutada:

- [x] `orders`, `user_credits` y `credit_ledger` permiten al usuario leer solo
  sus propias filas; las escrituras financieras quedan en backend.
- [x] `plans` y `credit_packs` exponen solo el catálogo que corresponde.
- [x] `webhook_inbound_events` no ofrece lectura ni escritura a clientes.
- [x] La RPC de procesamiento no es ejecutable por roles cliente.

Avisos MAIN no bloqueantes que siguen abiertos y deben quedar con propietario:

- política permisiva de inserción en solicitudes de embajador;
- función de roles ejecutable con privilegios elevados;
- funciones con `search_path` mutable;
- extensiones instaladas en `public`;
- protección de contraseñas filtradas y opciones MFA.

Estos avisos no sustituyen la prueba financiera de Bold ni autorizan a declarar
cerrado el corte.

## 4. Evidencia disponible

- [x] Suite del handler: rate limit, firma inválida, identidad de notificación,
  duplicado, fallo de base de datos, eventos ignorados/rechazados,
  `VOID_APPROVED`, `VOID_REJECTED` y concurrencia.
- [x] Smoke transaccional en base de datos para aprobación, anulación y rechazo,
  ejecutado con rollback.
- [x] Smoke del endpoint Website con el secreto dedicado: petición firmada
  válida y evento no soportado reconocido sin efecto financiero.
- [x] Smoke de compatibilidad con el secreto anterior.
- [x] Smoke de firma inválida con respuesta `401`.
- [x] Registros de smoke limpiados después de validar.
- [ ] Smoke firmado a través de
  `api.tryvoxora.live/api/public/bold/webhook`; depende del despliegue del
  Worker unificado.
- [ ] Pago y anulación reales en sandbox Bold.

## 5. Procedimiento de corte

1. Desplegar `voxora-api` con el Service Binding de Website y confirmar que la
   ruta canónica llega al handler Bold.
2. Enviar a la ruta canónica una firma inválida; debe responder `401`.
3. Enviar un evento de prueba firmado con el secreto dedicado; debe responder
   `200`. Repetir exactamente el evento y confirmar deduplicación.
4. Configurar en el panel Bold el endpoint canónico y el secreto dedicado por
   un canal seguro, sin pegarlo en chats, comandos o logs.
5. Ejecutar en sandbox una aprobación duplicada y una anulación. Verificar una
   sola acreditación y una sola compensación en ledger.
6. Observar reintentos y errores durante la ventana acordada.
7. Retirar del código y de Cloudflare el secreto fallback; luego revocar la
   credencial anterior.
8. Mantener temporalmente el endpoint Website solo durante la ventana de
   rollback. Su retirada es posterior al corte estable.

## 6. Puertas de cierre

- [ ] El panel Bold usa exclusivamente el endpoint canónico.
- [ ] El panel Bold firma exclusivamente con el secreto dedicado.
- [ ] Una aprobación duplicada acredita una sola vez en sandbox real.
- [ ] `VOID_APPROVED` compensa una sola vez y `VOID_REJECTED` no retira saldo.
- [ ] La ruta canónica aplica rate limit, firma y transacción; no atraviesa el
  handler de autenticación genérico del Worker antiguo.
- [ ] El fallback fue retirado y la credencial anterior fue revocada.
- [ ] No hay secretos ni payloads financieros sensibles en bundles o logs.
- [ ] La ruta histórica continúa respondiendo `410 Gone`.

Hasta completar estas ocho puertas, el estado es **en transición**, aunque las
pruebas unitarias y la migración estén en verde.
