---
title: "VØXORA LIVE - Lógica de negocio, planes, créditos y soporte"
document_id: "VXL-BIZ-OPS-001"
version: "1.0"
status: "Documento de diseño (portafolio)"
issued_at: "2026-07-12"
classification: "Ejemplo de arquitectura de negocio para portafolio — MIT"
---

# VØXORA LIVE - Lógica de negocio, planes, créditos y soporte

> **Documento de diseño operativo-comercial (muestra de portafolio).** Modela cómo un producto como VØXORA LIVE vendería, cobraría, acreditaría, mediría consumo, atendería soporte y coordinaría sus modelos de inteligencia artificial. Se incluye como ejemplo de diseño de lógica de negocio y modelado de sistemas, no como una política comercial vigente de una empresa operando actualmente.

| Control | Valor |
|---|---|
| Código | `VXL-BIZ-OPS-001` |
| Versión | `1.0` |
| Estado | Documento de diseño (portafolio) |
| Fecha de emisión | 12 de julio de 2026 |
| Audiencia | Lectura técnica/producto con fines de portafolio |
| Regla de precedencia | N/A — documento de referencia, no vinculante |

## 1. Propósito

Este documento convierte el modelo de VØXORA LIVE en reglas operables. Debe permitir que producto, ingeniería, ventas y soporte respondan de la misma forma a cinco preguntas:

1. ¿Qué compra exactamente el cliente?
2. ¿Cómo se acredita una compra realizada por Bold?
3. ¿Qué consume cada función y cómo se descuenta?
4. ¿Cómo se elige y cobra cada modelo de IA?
5. ¿Cómo funciona el soporte por Telegram, el bot y la escalación humana?

No reemplaza el contrato, los términos de servicio, la política de tratamiento de datos ni la política de reembolsos. Los complementa con la lógica de negocio y operación.

## 2. Estado de las reglas

Este documento usa tres estados para evitar confundir lo implementado con la arquitectura objetivo:

- **`[VIGENTE]`**: regla comercial aprobada o comportamiento que debe mantenerse.
- **`[TRANSICIÓN]`**: regla que existe en materiales o código anterior y debe migrarse sin afectar compras vigentes.
- **`[OBJETIVO]`**: comportamiento que debe implementar el producto antes de escalar.

## 3. Definiciones

| Término | Definición |
|---|---|
| Creador o modelo | Persona que transmite y utiliza VØXORA LIVE. No debe confundirse con un modelo de IA. |
| Modelo de IA | Motor utilizado para transcripción, traducción, voz, visión o razonamiento. |
| Plan | SKU que habilita una vigencia, módulos y límites de uso. |
| Bolsa de créditos | Compra independiente que incrementa el saldo de IA sin modificar la vigencia del plan. |
| Crédito VØXORA | Unidad económica interna equivalente a USD 0,01. |
| Minuto live | Sesenta segundos de transmisión RTMP activa y confirmada. |
| Minuto TTS | Unidad comercial heredada para voz sintetizada. Debe migrarse a medición por caracteres o segundos. |
| Tenant | Espacio lógico independiente de un estudio o aliado White Label. |
| Billetera | Saldo de créditos disponible para una cuenta o tenant. |
| Ledger | Registro transaccional e inmutable de acreditaciones, débitos, reversos y ajustes. |
| BYOK | Modalidad en la que el usuario aporta su propia clave de API y paga directamente al proveedor. |

## 4. Lógica general del negocio

VØXORA LIVE monetiza cuatro capas separadas:

1. **Acceso al producto:** planes para creadores y modelos.
2. **Consumo adicional:** bolsas de créditos para IA, voz y automatización.
3. **Servicios adicionales:** clonación de voz y desarrollos personalizados.
4. **Licenciamiento B2B:** Enterprise y White Label para estudios.

```mermaid
flowchart TD
    A[Cliente] --> B{Qué necesita}
    B --> C[Plan para creador]
    B --> D[Bolsa de créditos]
    B --> E[Clonación de voz]
    B --> F[Enterprise o White Label]
    C --> G[Pago Bold]
    D --> G
    E --> G
    F --> H[Orden de servicio + Bold]
    G --> I[Webhook verificado]
    H --> I
    I --> J[Plan, saldo o servicio acreditado]
```

### 4.1 Fuentes de ingreso

| Fuente | Cobro | Unidad económica |
|---|---|---|
| Planes para creadores | Anticipado | Precio del SKU |
| Bolsas de créditos | Anticipado | Créditos comprados |
| Clonación rápida | Anticipado | Precio fijo |
| Clonación profesional | Anticipado | Precio fijo |
| Enterprise | Según propuesta | Licencia + consumo + servicios |
| White Label | Implementación + soporte + consumo | Costo fijo + créditos |
| Desarrollo personalizado | Por proyecto | Cotización aprobada |

## 5. Catálogo comercial para creadores

### 5.1 Catálogo vigente v1

> **Regla:** utilizar el nombre **VØXORA Sesión**. El nombre `Básico` queda como denominación heredada y no debe aparecer en nuevas piezas comerciales.

| Plan | Precio | Vigencia | Voz incluida | Live | RTMP | Módulos destacados |
|---|---:|---:|---:|---:|---:|---|
| VØXORA Sesión | COP 40.000 | 7 días | 200 minutos TTS | 6 horas | 1 destino | Voice, Studio, Connect y Mixer |
| VØXORA Pro | COP 300.000 | 30 días | 800 minutos TTS | 30 horas | Hasta 3 destinos | Todo lo anterior + Advisor y Copilot |
| Enterprise | A cotización | Contractual | Personalizado | Personalizado | Personalizado | Estudios, alto volumen, SLA e integraciones |

### 5.2 Servicios adicionales

| Servicio | Precio vigente | Resultado |
|---|---:|---|
| Clonación rápida | COP 20.000 | Voz instantánea a partir de una muestra corta y consentimiento válido |
| Clonación profesional | COP 60.000 | Proceso de mayor calidad, material de entrenamiento y validación adicional |
| Desarrollo personalizado | A cotización | Función, integración o flujo fuera del producto estándar |

### 5.3 Qué no debe prometer ventas

- Minutos ilimitados de voz o IA sin una política de uso justo.
- Compatibilidad total con una plataforma sin validación técnica y jurídica.
- Autonomía completa del Copilot sin aprobación, trazabilidad y límites.
- Una latencia exacta; depende de audio, red, segmentación y proveedor.
- Que White Label incluye código fuente, exclusividad o desarrollos a medida.

## 6. Planes frente a créditos: regla de transición

El catálogo v1 expresa voz en minutos, pero la economía real depende de caracteres, duración, tokens y del modelo de voz seleccionado. Por tanto, se aplican estas reglas:

### 6.1 Compras v1 ya realizadas

- **`[VIGENTE]`** La compra conserva los minutos y horas anunciados al momento del pago.
- No se cambian retroactivamente los derechos adquiridos.
- El sistema debe guardar `catalog_version`, `sku_version` y una copia de los beneficios comprados.

### 6.2 Nuevas bolsas de créditos

- **`[VIGENTE]`** Se acreditan en una billetera separada.
- No extienden la fecha de expiración del plan.
- Se utilizan para consumo adicional, modelos premium o funciones que no estén cubiertas por el plan.

### 6.3 Catálogo normalizado v2

- **`[OBJETIVO]`** Los nuevos planes deben incluir créditos, no minutos genéricos de TTS.
- La interfaz puede mostrar una estimación de minutos según el modelo seleccionado.
- La fuente de verdad será el crédito debitado por uso real.
- La migración debe realizarse creando nuevos SKU; nunca modificando en silencio un SKU ya vendido.

### 6.4 Orden de consumo

1. Beneficio promocional con vencimiento más cercano.
2. Beneficio incluido en el plan vigente.
3. Saldo de la billetera de créditos.
4. BYOK, cuando el usuario haya elegido usar su propia clave.
5. Bloqueo preventivo antes de generar saldo negativo.

## 7. Sistema de créditos

### 7.1 Unidad oficial

```text
1 crédito VØXORA = USD 0,01
```

A una TRM de referencia de COP 3.300:

```text
1 crédito VØXORA ≈ COP 33
```

El valor en COP debe calcularse con la tasa operativa vigente al crear la orden. La orden conserva esa tasa hasta que expire.

### 7.2 Tarifa directa por modalidad de voz

| Modalidad | Tarifa directa de referencia | Uso recomendado |
|---|---:|---|
| Voz rápida Flash/Turbo | 10 créditos por minuto estimado | Conversación de baja latencia |
| Voz multilingüe premium | 20 créditos por minuto estimado | Calidad multilingüe estable |
| Eleven v3 + emociones | 22 créditos por minuto estimado | Expresividad, tags emocionales y premium |
| Fallback del navegador | 2 créditos por minuto estimado | Continuidad cuando el proveedor principal no está disponible |

> Las equivalencias por minuto son comerciales. El backend debe calcular por caracteres o segundos reales y registrar el modelo y la tarifa utilizados.

### 7.3 Bolsas de créditos para clientes directos

> **`[OBJETIVO - POR APROBAR]`** Esta tabla define la arquitectura propuesta de bolsas. No debe publicarse ni habilitarse en Bold hasta que Producto y Finanzas aprueben los SKU, los costos de recaudo y su tratamiento tributario.

| Bolsa | Créditos | Valor USD | Valor COP de referencia |
|---|---:|---:|---:|
| Mini | 500 | USD 5 | COP 16.500 |
| Estándar | 1.000 | USD 10 | COP 33.000 |
| Plus | 3.000 | USD 30 | COP 99.000 |
| Power | 10.000 | USD 100 | COP 330.000 |

**Reglas:**

- La acreditación ocurre únicamente después de confirmación de Bold.
- La bolsa no cambia el plan activo ni su vigencia.
- Los impuestos, costos de recaudo y redondeos deben estar definidos en el SKU y mostrarse antes del pago.
- No se acredita saldo a partir de una captura de pantalla o comprobante enviado por Telegram.

### 7.4 Créditos White Label

```text
CRÉDITOS A DEBITAR = COSTO REAL EN USD × 110
```

Un costo real de USD 1 genera un débito de 110 créditos: 100 créditos de costo y 10 de recargo comercial.

| Bolsa White Label | Créditos | Valor USD | Valor COP de referencia |
|---|---:|---:|---:|
| Inicio | 10.000 | USD 100 | COP 330.000 |
| Operación | 25.000 | USD 250 | COP 825.000 |
| Escala | 50.000 | USD 500 | COP 1.650.000 |
| Alto volumen | 100.000 | USD 1.000 | COP 3.300.000 |

La recarga mínima White Label es de 10.000 créditos. No hay descuento automático por volumen porque reduciría el recargo del 10%.

Un recargo del 10% sobre el costo equivale a un margen bruto de 9,09% sobre la venta. Si la decisión fuera obtener un margen exacto del 10%, la fórmula tendría que cambiar a `costo ÷ 0,90`.

## 8. Compra por Bold

Bold es el canal oficial para comprar planes, bolsas de créditos, clonaciones y servicios configurados como SKU.

### 8.1 Estados de una orden

```mermaid
stateDiagram-v2
    [*] --> created
    created --> pending_payment: link Bold generado
    pending_payment --> approved: webhook válido
    pending_payment --> rejected: pago rechazado
    pending_payment --> expired: orden vencida
    approved --> applied: beneficio acreditado
    approved --> manual_review: inconsistencia
    applied --> notified: confirmación enviada
    notified --> reconciled: conciliación completada
    applied --> refund_review: reembolso o contracargo
```

### 8.2 Compra de un plan

1. El usuario crea su cuenta o inicia sesión.
2. Selecciona un SKU de tipo `plan`.
3. El backend guarda una orden con precio, moneda, tasa, versión de catálogo y beneficios.
4. Se genera una referencia única, por ejemplo `VOX-...`.
5. El backend solicita a Bold el enlace de pago.
6. El usuario completa el pago en Bold.
7. Bold envía el webhook al backend.
8. El backend valida `x-bold-signature` mediante HMAC-SHA256.
9. Solo un evento equivalente a `SALE_APPROVED` puede acreditar el plan.
10. Se crea la suscripción o vigencia y se registran los beneficios en el ledger.
11. La aplicación y el bot de Telegram notifican la acreditación.

### 8.3 Compra de una bolsa de créditos

El flujo es el mismo, pero el SKU es `credit_pack`:

1. La aprobación no modifica la fecha del plan.
2. Se registra una entrada positiva en la billetera.
3. El ledger guarda créditos anteriores, créditos acreditados y saldo resultante.
4. El usuario recibe comprobante con orden, pago y saldo.

### 8.4 Compra de clonación de voz

1. El usuario compra un SKU `voice_clone_quick` o `voice_clone_professional`.
2. Bold confirma el pago.
3. El sistema habilita el flujo de consentimiento y captura de muestra.
4. La voz se crea únicamente cuando existe autorización válida.
5. El `voice_id` se asocia a la cuenta, nunca se expone como secreto operativo.
6. Un fallo del proveedor no debe consumir definitivamente el beneficio; se revierte o se abre ticket.

### 8.5 Controles obligatorios de pago

- Idempotencia por `payment_id` y referencia.
- El webhook es la fuente de verdad; el retorno del navegador no acredita.
- Una orden aprobada solo puede aplicar su beneficio una vez.
- No almacenar llaves de Bold en el cliente Electron.
- Registrar payload normalizado, firma validada, fecha, monto y resultado.
- Conciliar diariamente órdenes aprobadas, acreditaciones y pagos de Bold.
- Toda acreditación manual requiere usuario administrador, motivo y evidencia.
- Reembolsos y contracargos deben generar un caso de revisión antes de revertir saldo ya consumido.

## 9. Billeteras y ledger

### 9.1 Tipos de billetera

| Tipo | Propietario | Uso |
|---|---|---|
| Personal | Creador o modelo | Créditos de IA y consumo adicional |
| Tenant | Estudio White Label | Fondo central del aliado |
| Subcuenta | Modelo o estación del estudio | Presupuesto, límites y atribución de costos |
| Promocional | Campaña o compensación | Saldo con reglas y vencimiento específicos |

### 9.2 Tipos de movimiento

- `purchase_credit`
- `plan_allowance`
- `usage_debit`
- `usage_reversal`
- `refund_hold`
- `refund_debit`
- `admin_adjustment`
- `promotional_credit`
- `transfer_to_subaccount`
- `return_from_subaccount`

Cada movimiento debe incluir como mínimo:

```yaml
ledger_entry:
  id: uuid
  tenant_id: uuid|null
  user_id: uuid
  wallet_id: uuid
  order_id: uuid|null
  usage_event_id: uuid|null
  type: usage_debit
  amount_credits: -11.55
  balance_before: 1040.00
  balance_after: 1028.45
  catalog_version: v2
  provider: elevenlabs
  model: eleven_multilingual_v3
  provider_unit: characters
  provider_quantity: 1000
  provider_cost_usd: 0.10
  tariff_id: direct_voice_premium_v1
  idempotency_key: string
  created_at: timestamp
```

## 10. Cómo funcionan los modelos de IA

### 10.1 Pipeline de voz

```mermaid
flowchart LR
    A[Micrófono] --> B[VAD y segmentación]
    B --> C[Whisper STT]
    C --> D[Corrección y traducción LLM]
    D --> E{Modelo de voz}
    E --> F[Flash/Turbo]
    E --> G[Multilingual]
    E --> H[Eleven v3]
    F --> I[Cola de audio]
    G --> I
    H --> I
    I --> J[Mixer + RTMP]
```

1. **Captura:** Web Audio y MediaRecorder detectan voz y crean fragmentos.
2. **Transcripción:** Groq Whisper convierte audio en texto español.
3. **Normalización:** se eliminan duplicados y fragmentos repetidos.
4. **Traducción contextual:** un LLM corrige sentido, tono y coloquialidad.
5. **Síntesis:** ElevenLabs o un fallback generan la voz destino.
6. **Reproducción:** la cola mantiene orden y el mixer la integra a la transmisión.
7. **Lip-sync:** la cámara se retrasa para acercar el movimiento labial al audio traducido.

### 10.2 Modelos de transcripción

| Modelo | Prioridad | Uso |
|---|---|---|
| Whisper Large v3 | Calidad | Transcripción principal cuando la precisión domina |
| Whisper Large v3 Turbo | Velocidad/costo | Sesiones con necesidad de menor costo o mayor velocidad |

El proveedor puede cobrar mínimos por solicitud. La segmentación debe evitar fragmentos excesivamente cortos que multipliquen el costo.

### 10.3 Modelos de traducción y corrección

- El motor por defecto debe optimizar precisión, latencia y costo.
- Groq/Llama puede operar como ruta principal.
- OpenRouter puede ofrecer rutas alternativas y fallback.
- Cada respuesta debe registrar proveedor, modelo, tokens y costo.
- La traducción debe preservar intención y límites del usuario; no debe inventar mensajes.

### 10.4 Modelos de voz

| Modalidad | Característica | Cuándo usarla |
|---|---|---|
| Flash/Turbo | Baja latencia y menor costo | Conversación rápida y frases frecuentes |
| Multilingual | Calidad multilingüe consistente | Sesiones generales y voz clonada estable |
| Eleven v3 | Expresividad y tags emocionales | Momentos premium, emoción y personalidad |
| SpeechSynthesis | Fallback local | Continuidad básica cuando falla el proveedor |

El usuario elige una modalidad o permite que VØXORA seleccione automáticamente según longitud, emoción, idioma, saldo y latencia.

### 10.5 Advisor y Copilot

| Modo | Capacidad | Nivel de autonomía |
|---|---|---|
| Advisor | Analiza la transmisión y propone ajustes | Solo recomienda |
| Copilot | Ejecuta acciones autorizadas sobre escenas, bitrate, idioma, voz, chat o destinos | Actúa con límites, aprobación y auditoría |

Reglas de Copilot:

- El usuario inicia sesión manualmente en la plataforma.
- VØXORA no almacena contraseñas de Chaturbate, Stripchat o Camsoda.
- El navegador controlado debe permanecer visible.
- Toda acción se registra con hora, instrucción, resultado y actor.
- Acciones sensibles requieren confirmación explícita.
- Nunca puede comprar, retirar fondos, cambiar datos bancarios o alterar seguridad de cuenta.

### 10.6 Cascada de visión

Copilot puede usar una cascada de modelos para interpretar una interfaz:

1. Modelo rápido y económico para la primera lectura.
2. Modelo de respaldo si la confianza es insuficiente.
3. Modelo de mayor razonamiento como último recurso.
4. Intervención humana cuando ninguna ruta supera el umbral.

El enrutador debe considerar costo, latencia, confianza, historial de fallos y riesgo de la acción.

## 11. Módulos del producto

| Módulo | Función | Consumo principal |
|---|---|---|
| VØXORA Voice | Transcripción, traducción, TTS y lip-sync | Audio, tokens y caracteres TTS |
| VØXORA Studio | Filtros, zoom, espejo, overlays y escenas | Procesamiento local |
| VØXORA Connect | Chat, traducción, tips, follows y CRM | Consultas API, traducción y almacenamiento |
| VØXORA Audio Mixer | Micrófono, música, voz traducida y relleno | Procesamiento local |
| VØXORA Agent | Advisor, Copilot y automatización | LLM, visión y navegador |
| Multi-Stream | Salida simultánea a destinos RTMP | Red, proxy e infraestructura |

## 12. Soporte vía Telegram

Telegram es el canal oficial de soporte operativo. El correo puede mantenerse para comunicaciones formales, pero el flujo de atención se administra desde el bot y el canal de soporte.

> **Estado `[OBJETIVO]`:** el flujo descrito en esta sección es la metodología aprobada para construcción. El bot no debe anunciarse como disponible hasta completar vinculación segura, consulta de pagos, tickets y escalación humana.

### 12.1 Vinculación segura

1. El usuario inicia sesión en VØXORA.
2. La aplicación genera un código de soporte de un solo uso con expiración corta.
3. El usuario abre el bot de Telegram e ingresa el código.
4. El backend vincula `telegram_user_id` con `voxora_user_id`.
5. El bot muestra únicamente datos autorizados de la cuenta.

No se debe vincular una cuenta solo por nombre, correo escrito en el chat o username de Telegram.

### 12.2 Menú del bot

```text
/start            Vincular o consultar estado de la cuenta
/plan             Ver plan, vigencia y beneficios
/balance          Consultar créditos y consumo reciente
/payment          Consultar una orden o pago Bold
/diagnose         Ejecutar diagnóstico guiado
/stream           Ayuda con RTMP, proxy o destinos
/voice            Ayuda con transcripción, traducción o voz clonada
/ticket           Crear o consultar un ticket
/human            Solicitar escalación humana
/privacy          Solicitar acceso, corrección o eliminación de datos
```

### 12.3 Nivel 0: soporte automático del bot

El bot debe resolver sin intervención humana:

- Estado de una orden Bold.
- Plan activo, vigencia y beneficios.
- Saldo de créditos y últimos débitos.
- Instrucciones de configuración conocidas.
- Pruebas de conectividad y servicios.
- Recopilación de versión, sistema operativo y códigos de error.
- Creación de ticket con resumen estructurado.

El bot no puede:

- Solicitar contraseñas, API keys, stream keys o códigos 2FA.
- Acreditar manualmente una compra.
- Confirmar un reembolso sin decisión administrativa.
- Descargar o publicar muestras de voz.
- Ejecutar cambios destructivos sin confirmación.

### 12.4 Nivel 1: soporte humano

El equipo humano recibe del bot:

- Identidad verificada de la cuenta.
- Plan, versión y dispositivo.
- Categoría e impacto.
- Pasos ya intentados.
- Trazas o códigos de error sin secretos.
- Orden o referencia Bold, cuando aplique.

El agente responde dentro del mismo ticket y evita pedir nuevamente información ya capturada.

### 12.5 Nivel 2: producto e ingeniería

Se escala cuando existe:

- Error reproducible del producto.
- Pago aprobado que no puede reconciliarse automáticamente.
- Descuento incorrecto o inconsistencia de ledger.
- Falla de proxy, FFmpeg, WebSocket o RTMP no resuelta.
- Problema de seguridad, privacidad o acceso indebido.
- Incidente masivo de proveedor.

### 12.6 Prioridades

| Prioridad | Ejemplo | Tratamiento |
|---|---|---|
| P1 Crítica | Pago aprobado no acreditado, pérdida general del servicio o incidente de seguridad | Atención inmediata del bot y escalación prioritaria |
| P2 Alta | No inicia streaming, voz principal inutilizable o débito incorrecto | Escalación humana prioritaria |
| P3 Normal | Configuración, calidad, latencia o duda de uso | Cola estándar |
| P4 Cambio | Nueva función, integración o personalización | Evaluación comercial y técnica |

El bot opera 24/7. Los tiempos contractuales de respuesta humana se definen en la orden de servicio; Enterprise puede contratar SLA específico.

### 12.7 Estados del ticket

```text
new -> triaged -> in_progress -> waiting_customer -> resolved -> closed
                         \-> waiting_provider
```

Un ticket resuelto debe registrar causa, acción, validación y si generó cambio de producto, compensación o artículo de conocimiento.

## 13. Cobertura de soporte por plan

| Plan | Bot Telegram | Soporte humano | Configuración | SLA |
|---|---|---|---|---|
| Sesión | Incluido | Estándar | Guías y diagnóstico remoto | No contractual |
| Pro | Incluido | Prioridad operativa | Ayuda remota sobre módulos Pro | No contractual salvo oferta expresa |
| Enterprise | Incluido | Canal dedicado | Según contrato | Contractual |
| White Label | Incluido | Hasta 4 horas por semestre | Tenant, cuentas y consumo estándar | Según orden de servicio |

El soporte White Label de COP 400.000 semestrales incluye actualizaciones del núcleo, correcciones de seguridad y compatibilidad, errores reproducibles y hasta cuatro horas de soporte remoto. No incluye desarrollo personalizado, operación diaria del estudio ni soporte presencial.

## 14. Flujo de atención por tipo de caso

### 14.1 Pago Bold aprobado sin acreditación

1. Bot solicita la referencia, no una captura como prueba definitiva.
2. Consulta orden, webhook y `payment_id`.
3. Reintenta la aplicación idempotente del beneficio si el pago está aprobado.
4. Si existe inconsistencia de monto, SKU o firma, crea P1/P2 para revisión.
5. Un administrador reconcilia y registra cualquier ajuste.

### 14.2 Saldo descontado sin resultado

1. Consultar `usage_event` y respuesta del proveedor.
2. Si el proveedor falló antes de entregar resultado, crear `usage_reversal`.
3. Si hubo entrega parcial, aplicar la política correspondiente al componente.
4. Informar al usuario el movimiento y saldo final.

### 14.3 Problema de streaming

1. Verificar cámara, micrófono, FFmpeg y permisos locales.
2. Verificar RTMP URL y destino sin pedir públicamente la stream key.
3. Validar bitrate, resolución y encoder.
4. Probar sin proxy y luego con proxy.
5. Revisar red, logs y respuesta del destino.
6. Escalar con diagnóstico adjunto.

### 14.4 Problema de voz

1. Verificar captura y umbral de ruido.
2. Probar transcripción.
3. Probar traducción sin TTS.
4. Probar voz fallback.
5. Validar saldo o BYOK.
6. Identificar proveedor/modelo y escalar si corresponde.

## 15. Onboarding de un cliente

### 15.1 Creador individual

1. Registro y verificación de cuenta.
2. Compra del plan por Bold.
3. Acreditación automática.
4. Vinculación del bot de Telegram.
5. Selección de micrófono, cámara e idioma.
6. Configuración de voz predefinida o clonada.
7. Prueba de transcripción y traducción.
8. Configuración RTMP y prueba privada.
9. Primera transmisión asistida.
10. Revisión de consumo y recomendaciones.

### 15.2 Estudio White Label

1. Diagnóstico y orden de servicio.
2. Pago de COP 3.000.000 por implementación y licencia.
3. Recolección de identidad visual y dominio.
4. Creación del tenant, billetera maestra y roles.
5. Configuración de modelos, estaciones y límites.
6. Compra de la bolsa inicial de mínimo 10.000 créditos.
7. Capacitación al administrador del estudio.
8. Piloto controlado con una estación.
9. Despliegue al resto de estaciones.
10. Renovación semestral de soporte por COP 400.000.

## 16. Modelo White Label

| Concepto | Precio o regla |
|---|---|
| Implementación y licencia | COP 3.000.000, pago único |
| Soporte y actualizaciones | COP 400.000 semestrales |
| API, proxy e infraestructura | Costo real +10%, debitado en créditos |
| Desarrollo personalizado | A cotización |

La licencia es no exclusiva y no transfiere código fuente. El aliado puede operar bajo su marca y revender créditos a sus modelos o estaciones con su propio margen.

## 17. Seguridad, privacidad y cumplimiento

- La clonación de voz requiere consentimiento verificable.
- Las muestras de voz y grabaciones deben ser privadas, cifradas y sujetas a retención definida.
- Las claves de API maestras permanecen en backend seguro.
- Tokens de plataforma, stream keys y credenciales no deben enviarse por Telegram.
- Copilot exige login manual y no almacena contraseñas.
- El usuario debe conocer qué audio, texto y metadatos se procesan.
- El uso para marketing requiere consentimiento separado, explícito y revocable.
- Toda acción administrativa y de soporte debe quedar auditada.

## 18. Entidades mínimas del sistema

```text
User
Tenant
TenantMember
Plan
Sku
CatalogVersion
Subscription
Entitlement
Order
Payment
Wallet
LedgerEntry
UsageEvent
VoiceProfile
StreamSession
PlatformConnection
SupportTicket
SupportMessage
TelegramLink
AuditLog
```

### 18.1 Relaciones esenciales

```mermaid
erDiagram
    USER ||--o{ ORDER : creates
    ORDER ||--o| PAYMENT : paid_by
    USER ||--o{ SUBSCRIPTION : owns
    USER ||--|| WALLET : has
    WALLET ||--o{ LEDGER_ENTRY : records
    USER ||--o{ USAGE_EVENT : generates
    USAGE_EVENT ||--o| LEDGER_ENTRY : debits
    USER ||--o{ SUPPORT_TICKET : opens
    TENANT ||--o{ USER : contains
```

## 19. Reglas de automatización

### 19.1 Acreditación de compras

```pseudo
on bold_webhook(event):
    verify_hmac(event)
    payment = normalize(event)

    if payment.status != SALE_APPROVED:
        store_status(payment)
        return 200

    if ledger.has_idempotency_key(payment.id):
        return 200

    order = find_order(payment.reference)
    assert order.amount == payment.amount
    assert order.currency == payment.currency

    transaction:
        mark_payment_approved(payment)
        apply_sku(order.sku_snapshot)
        create_ledger_entry(payment.id)
        mark_order_applied(order)

    notify_app(order.user)
    notify_telegram(order.user)
```

### 19.2 Débito de consumo

```pseudo
on usage_completed(event):
    rate = tariff_for(event.provider, event.model, event.unit, event.account_type)
    debit = calculate_exact(event.quantity, rate)

    if wallet.available < debit:
        reject_before_provider_call()

    transaction:
        create_usage_event(event)
        debit_wallet(debit)
        create_ledger_entry(event.id, debit)
```

### 19.3 Reverso por fallo

```pseudo
on provider_failure(event):
    if event.was_debited and not event.delivered:
        create_idempotent_reversal(event.usage_event_id)
        notify_user()
```

## 20. Métricas operativas

### 20.1 Negocio

- Ingreso por planes.
- Ingreso por bolsas de créditos.
- Margen por modalidad y proveedor.
- Consumo por creador, tenant y estación.
- Recargas por usuario activo.
- Tasa de conversión beta -> plan -> recarga.

### 20.2 Producto

- Latencia STT, traducción y TTS.
- Porcentaje de frases procesadas correctamente.
- Minutos live activos frente a comprados.
- Uso por modalidad de voz.
- Tasa de fallback por proveedor.
- Acciones de Advisor aceptadas y descartadas.
- Acciones de Copilot exitosas, fallidas y revertidas.

### 20.3 Soporte

- Tasa de resolución automática del bot.
- Tiempo hasta primera respuesta humana.
- Tiempo hasta resolución.
- Tickets por módulo y causa.
- Pagos aprobados no acreditados.
- Reversos de consumo.
- Casos reabiertos.

## 21. Roles y responsabilidades

| Rol | Responsabilidad |
|---|---|
| Comercial | Vender el catálogo vigente sin promesas fuera de alcance |
| Producto | Versionar planes, tarifas y beneficios |
| Ingeniería | Implementar pagos, ledger, medición, seguridad y observabilidad |
| Soporte Bot | Resolver nivel 0 y recopilar diagnóstico |
| Soporte Humano | Gestionar tickets y escalaciones |
| Finanzas/Operaciones | Conciliar Bold, reembolsos y ajustes |
| Jurídica/Privacidad | Consentimientos, contratos, términos y tratamiento de datos |
| Administrador White Label | Gestionar subcuentas, límites y soporte de primer nivel de su estudio |

## 22. Decisiones que deben cerrarse antes de producción masiva

1. Aprobar definitivamente las bolsas directas de 500, 1.000, 3.000 y 10.000 créditos.
2. Definir si los costos de Bold e impuestos se incluyen en el precio o se muestran por separado.
3. Definir vigencia y política de expiración de créditos.
4. Definir reglas de reembolso cuando parte del saldo ya fue consumida.
5. Migrar el catálogo v1 de minutos TTS al catálogo v2 de créditos.
6. Sustituir débitos directos sobre KV por un ledger transaccional.
7. Publicar horario humano y SLA por plan.
8. Definir retención de grabaciones, transcripciones y muestras de voz.
9. Validar términos de uso de cada plataforma antes de habilitar automatizaciones.

## 23. Checklist de lanzamiento

- [ ] SKU y versión de catálogo congelados.
- [ ] Precios, impuestos y vigencias visibles antes de pagar.
- [ ] Bold probado con aprobación, rechazo, expiración y webhook duplicado.
- [ ] Ledger idempotente y reconciliación diaria.
- [ ] Alertas de saldo bajo y bloqueo preventivo.
- [ ] Modelos y tarifas registrados por evento.
- [ ] Reversos automáticos probados.
- [ ] Bot de Telegram vinculado mediante código seguro.
- [ ] Flujo de escalación humana probado.
- [ ] Consentimiento de clonación de voz implementado.
- [ ] Storage privado y política de retención activa.
- [ ] Copilot con login manual, límites y auditoría.
- [ ] Términos, privacidad, reembolsos y PQR publicados.

## 24. Fuentes internas relacionadas

- `VØXORA Live - Guía del Usuario`
- `VØXORA Live - Visión Comercial y Propuesta de Valor`
- `VØXORA Live - Documentación Técnica y Arquitectura`
- `VXL-COM-WL-001 - Política Comercial y Modelo White Label`

## 25. Fuentes tarifarias de referencia

- ElevenLabs API Pricing: <https://elevenlabs.io/pricing/api>
- Groq On-Demand Pricing: <https://groq.com/pricing>
- OpenRouter Pricing & Fees: <https://openrouter.ai/docs/faq>
- Cloudflare Workers Pricing: <https://developers.cloudflare.com/workers/platform/pricing/>

> Las tarifas de terceros son variables. La regla comercial se conserva mediante versionado de tarifas, no mediante valores fijos en el cliente.

---

**Fin del documento controlado - `VXL-BIZ-OPS-001` - Versión 1.0**
