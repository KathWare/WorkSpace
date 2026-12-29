# Validación del motor SQL y campos

Entrega HTML 1.5.1-work.3, build 39, del 29/12/2026. Corrige la candidata 1.5.1-work.2, conserva la misma base IndexedDB, UID, KathWare ID, conexiones y el formato anterior de backup. Esta entrega intermedia adelanta la prioridad de Katherine antes de completar el pedido de documentos, paquetes y compilaciones. Android y Windows publicados siguen en 1.5.0, build 36.

## Verificación ejecutada

`npm test` desde `tests/`: **22 suites completas, código de salida 0**. Incluye las 21 suites previas y `sql-core.cjs`. Se actualizan las expectativas de modos y versión para reflejar Básico/Desarrollador, conservando las comprobaciones de datos, contexto autorizado, secretos, guardado y sincronización.

- Reproducción del formulario real: crear y editar un campo numérico sin `element is not defined`; conserva UID, KathWare ID, clave, tipo y asociación inicial a la sección activa.
- INSERT y SELECT de elementos, secciones, campos, clasificaciones, reglas, tipos de campo y tipos de registro. Estructura, campo y elemento nuevos se preparan en una propuesta revisable, sin escrituras al validar.
- UPDATE RECORD evalúa expresiones sobre el registro original; valores simples y estructurados conservan tipos. SQL generado desde cada definición representa su estado actual sin alterarlo.
- ALTER RULE conserva identidad y título, interpreta el cuerpo SQL y mantiene desactivada la lógica modificada. La ejecución manual es una revisión separada; habilitar no ejecuta retroactivamente.
- Tipos inexistentes, campos protegidos, valores numéricos inválidos, dependencias, referencias inexistentes y planes obsoletos se rechazan sin escrituras parciales.
- Una edición intercalada después de comprobar el estado, antes de confirmar la transacción, se conserva: la comprobación transaccional impide reemplazarla.
- Tipos de catálogo propios eliminables y tipos integrados protegidos. Lote real de 601 elementos con expresiones, sin el tope residual de 500; consulta devuelve su total y aplica el límite de presentación.
- Persistencia al reabrir la misma base y origen. Regresiones anteriores de JSON/CSV/Markdown, reglas, campos estructurados, consentimiento de IA, selección por sección, historial, copia local con archivo/fecha recordados y sincronización Dropbox.
- Puente Windows probado con datos ficticios, sin compilar ni reemplazar instaladores en esta entrega intermedia.

Análisis sintáctico y prefijos de comentarios: **1.541 comentarios propios**, 40 HTML, 143 CSS y 1.358 JavaScript, todos con `KWComment`. [Mapa regenerado](Source-Map.md): 17 módulos y 1.022 funciones/manejadores documentados.

## Alcance de la evidencia

Las pruebas usan JSDOM, IndexedDB simulado y proveedores/red sintéticos. No hubo petición real a Gemini/OpenAI ni modificación de bases personales. No sustituyen la prueba física con NVDA/Ferda, la validación de los instaladores ni una sincronización real de esta revisión. La candidata no se declara estable por pasar las pruebas automatizadas.

[Referencia SQL](SQL-Engine.md) · [Motor HTML](../WorkSpace.html) · [Historial](../version.md). El hash exacto de la entrega está en [manifest.json](../releases/manifest.json); los hashes nativos conservan la realidad de la entrega anterior.
