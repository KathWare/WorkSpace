# Validación de la revisión 19

Se comprobaron la sintaxis de cinco bloques JavaScript y 13 aserciones de la función de planificación: altas, actualizaciones, igualdad independiente del orden de claves, conservación de ID/UID/código, eliminación de campos ausentes y rechazo de identidades ambiguas. Las comprobaciones se ejecutaron en el entorno JavaScript disponible del asistente.

Se agregó tests/identity-import.cjs a npm test. La prueba cubre el formulario de importación real sobre IndexedDB simulado, sesiones, referencias, resumen accesible y una segunda importación sin duplicados. **La batería de Node/jsdom aún no se ejecutó** porque el entorno Windows quedó desconectado.

**No hay un APK nuevo compilado ni firmado.** Hace falta recuperar el entorno y el proyecto Android usado para la revisión 18, ejecutar npm ci y npm test en tests, incorporar WorkSpace.html y compilar con la configuración y firma existentes. No desinstalar la app para forzar una actualización con otra firma.

El ejemplo identity-update.json es ficticio: requiere haber importado la plantilla collection-demo del ejemplo público. No contiene datos personales.
