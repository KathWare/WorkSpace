# WorkSpace 1.6.0-work.47 — pruebas candidatas

Entrega de prueba conjunta. No se cambia la versión estable ni la demo. Android conserva identidad y certificado persistente; Windows conserva identificador y origen local. La compilación debe verificar HTML exacto y hashes de los cuatro archivos.

## Verificación automatizada

- `npm test --prefix tests` (datos ficticios y proveedores simulados): 125 mensajes PASS en suite integrada; caso de entrada HTTP 400 ejecutado por separado y PASS (126 comprobaciones en total). El script completo incluye ambos casos. No se consultó ninguna cuenta o API real.
- `saved-views.cjs`: proyección/agrupación, filtros, no exposición de campos omitidos, rechazo de escritura incluso de lote global, selección en el diálogo y cero llamadas antes de autorizar.
- `gemini-batch.cjs`: límite de entrada HTTP 400 o truncamiento MAX_TOKENS, conteos y síntesis, rechazo de SQL en fragmentos, 429 sin reintentos, cancelación, un historial de solicitud, secretos ausentes en payload.
- `capture.cjs` y `rev35.cjs`: captura no ejecuta HTML ni guarda antes del editor, documentos Dropbox simulados, protección de conflictos, sesión y ruta.
- `assistant-schedule.cjs`: crear desde interfaz, recurrencia, deduplicación, reabrir, revisión manual sin escrituras y avisos.

## Pendiente de verificar personalmente

- Ferda/TalkBack: elegir vista, lectura de resumen/consentimiento, escritura del cuadro IA, captura de texto compartido desde WhatsApp/Telegram, permisos y avisos.
- NVDA/JAWS y teclado: navegación, vistas, agenda y lectura local. Captura por archivo.
- Conectar Dropbox existente en entorno real y comprobar lectura explícita y revisión de conflictos sin sobrescribir información. Prueba de Gemini real solo cuando el usuario la decida; las llamadas adicionales consumen tokens y pueden tener costo.
- Agenda local no se sincroniza en JSON ni ejecuta SQL automáticamente. No se garantiza segundo plano ni voz real. Los otros conectores siguen como diseño y requieren OAuth y pruebas independientes.
