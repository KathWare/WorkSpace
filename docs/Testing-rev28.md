# Validación de la revisión 28

La regresión informada afectaba el recorrido de selección de secciones → propuesta de IA → validación. La revisión 27 probaba lotes de definiciones desde SQL, pero no ese recorrido completo: el contexto seleccionaba todas las definiciones, perdía las identidades de las secciones al resumirse y el lote seleccionado llegaba al motor de elementos. Los parches parciales tampoco se completaban con los datos locales.

`tests/rev28.cjs` reproduce el recorrido desde el botón real de acciones en lote, con IndexedDB y proveedor simulados. Antes de la corrección falla por selección ausente. Después comprueba:

- Selección de 123 secciones, sin el límite de 100 elementos enviados. Se conservan el tipo y las identidades, sin enviar el contenido de sus elementos.
- Respuesta con operación sin ID individual y `scope: selected`: validación automática, aprobación habilitada, resumen, detalle y aplicación de 122 cambios reales.
- Sufijos « (Copia)» y « (copia)», ausencia de sufijo, texto en medio del nombre, sufijo repetido y vacío. Se quita solo una aparición final.
- Secciones no seleccionadas, campos completos, descripciones, códigos, referencias y contenido de los elementos conservados. La configuración general no cambia.
- Parche parcial con templateId como alias de UID, y parche sin `data`: se completa la estructura local. Nuevas estructuras incompletas, alias duplicados y cambio de identidad se rechazan.
- Propuesta individual fuera de selección rechazada; lote sin cambios reales no habilita la aprobación.
- SQL local por tipo completo, misma función REMOVE_SUFFIX y persistencia al reabrir.

La suite completa se ejecuta mediante `npm test --prefix tests` e incluye las regresiones anteriores de arranque, formularios, importación/restauración, reglas, fechas, lotes, solicitudes y Dropbox simulado. No usa datos privados ni servicios reales.

La APK actualiza únicamente el HTML y la versión del manifiesto sobre el contenedor nativo firmado de la revisión 27 mediante `scripts/repackage-android.py`. Se verifica la firma persistente, applicationId, versionCode 28 y que `assets/public/index.html` sea idéntico al HTML del repositorio. Bytecode, recursos y configuración pública nativa se conservan.

No hay dispositivo Android conectado. Quedan para prueba física: actualización sobre la instalación vigente, TalkBack, conexiones y respuesta de Gemini real. El proveedor simulado verifica el recorrido y la validación del motor; no predice todas las respuestas de un modelo.
