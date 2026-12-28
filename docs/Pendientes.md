# Pendientes de Workspace

28/12/2026. Revisión 29, candidata en pruebas. Modos, backup local, selector Android, catálogo SQL, historial, memoria y JSONL se documentan con su cobertura en [Testing-rev29.md](Testing-rev29.md). Android 29 está compilado y firmado; Windows EXE/MSI está compilado y publicado en Releases, sin firma Authenticode de confianza. Quedan las pruebas físicas de actualización, TalkBack/NVDA, guardado de documentos y proveedores reales. Dropbox conserva la APK 28: falta iniciar sesión web para reemplazar el archivo manteniendo su enlace. El entrenamiento de un modelo local requiere configurar el proceso señalado en [Roadmap.md](Roadmap.md). Las notas siguientes son históricas.

24/12/2026. Revisión 28, candidata en pruebas. El renombrado de secciones por IA tiene regresión completa con proveedor simulado; falta validar la actualización Android, TalkBack y la respuesta del proveedor real. Ver [pruebas vigentes](Testing-rev28.md). Las notas siguientes se conservan como registro de revisiones anteriores; no describen la versión vigente.

21/12/2026. La versión pública 1.4.0 RC 6 sigue siendo una candidata.

- Validar navegación, anuncios y acciones por lote con NVDA en un navegador real.
- Revisar importación, exportación y persistencia con una copia de prueba.
- Revisar el cierre independiente del cronómetro flotante y la tarea que muestra.
- Comprobar el registro de uso y revisión en cambios manuales rápidos de estado.
- Verificar el modo automático de ciclo incorporado en RC4. El motor local no ejecuta reglas con la aplicación cerrada.



- Revisar con NVDA el selector de sprint, las descargas y la importación y revisión de reglas configuradas.

- Probar con NVDA una instalación vacía y el intercambio de reglas por separado.

- Validar con claves propias la conexión de Gemini y OpenAI en navegadores reales, el manejo de errores y la revisión con NVDA. La integración directa requiere permisos de red del navegador.

- Validar en navegador la bóveda cifrada y los planes de RC 8, incluidos cambios múltiples y revisión con NVDA.

## Próxima exploración

- Evaluar alternativas a Android Studio para convertir Workspace en una app Android. Comparar facilidad de desarrollo, accesibilidad con TalkBack, funcionamiento sin conexión y distribución. Retomar más adelante.
