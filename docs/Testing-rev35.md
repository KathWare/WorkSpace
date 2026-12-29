# Pruebas de la revisión 35

28/12/2026. Candidata conjunta sobre 1bfdbb8f78d34b4fa652bbbec2369b551a461682. Corrige el diagnóstico de la revisión 34 sin reescribir main ni sustituir sus archivos históricos. [Permisos y alcance](Dropbox-rev35.md).

## Nuevas regresiones

rev35.cjs usa respuestas HTTP de texto y JSON, IndexedDB y un almacén seguro simulados. No usa una cuenta, archivos ni credenciales reales.

- Un error de texto HTTP 400 de falta de files.content.read muestra el permiso y referencia, sin atribuir un formato incorrecto. No repite la misma falta de permiso mediante un enlace temporal.
- Una falta de scope expresada en JSON produce el mismo diagnóstico. Si el primer transporte falla y el segundo informa falta de scope, se conserva esta causa útil.
- Cuando fallan ambos transportes por otras causas, se distinguen los dos resultados. No se muestran textos privados ni credenciales ficticias insertadas en las respuestas de error.
- Datos y fecha del último guardado se conservan durante los rechazos. Una recuperación por la alternativa oficial sube con revisión exacta y conserva las ediciones hechas mientras faltaba el permiso.
- OAuth solicita lectura/escritura explícitamente. Una respuesta que informa permisos incompletos no sustituye la conexión recordada; una autorización completa sí se conserva.

Las aserciones de texto de las suites 27 y 33 se adaptaron al mensaje que dice «revisión de Dropbox» cuando aún no fue posible descargar y comparar. No se modifica su cobertura de conservación de datos.

## Resultado local

Las dieciocho suites de npm test terminaron con código 0. Gradle assembleRelease terminó correctamente; apksigner y aapt verificaron firma, identidad y versión. El HTML del APK y el preparado para Tauri coinciden byte por byte con la raíz. La identificación pública coincide entre HTML y APK. Los 1.532 comentarios del HTML llevan KWComment: 40 HTML, 143 CSS y 1.349 JavaScript.

| Archivo | SHA-256 | Bytes |
| --- | --- | --- |
| WorkSpace.html | b972a22beaaf3368f7b31be7f16aeb7b436ed91fb590aa6d9f6c1e70bdae55e4 | 1067709 |
| WorkSpace.apk | 0648b248f5be314f71c7fb9b256281b9e09fc41cd451a8d993a6a3b38f17d005 | 3532451 |

Android conserva com.kathware.workspace.clean y el certificado SHA-256 5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a. Usa versionCode 35 y versionName 1.4.0-rc.8-rev35; puede actualizar la instalación anterior manteniendo su identidad y almacén.

## Windows

Tauri 1.4.35 conserva com.kathware.workspace.windows, https://tauri.localhost y upgradeCode C2434529-94D6-4BD5-A728-D923F3387794. El workflow ejecuta las dieciocho suites y comprueba HTML/APK antes de publicar WorkSpace.exe y WorkSpace.msi en la candidata WorkSpace. La evidencia real de la ejecución se agrega después de terminar; esta preparación no constituye por sí sola un instalador publicado.

## Límites

No se obtuvo el cuerpo de la petición real que informó Katherine. La referencia no permite deducir si esa respuesta era por scope, tipo de contenido, método u otra causa. Los formatos de las llamadas se comprobaron contra documentación oficial; una prueba HTTP sin credenciales reales recibió invalid_access_token para las variantes de descarga, confirmando el procesamiento de la llamada sin probar una autorización válida.

Katherine revisa y guarda los permisos de su app registrada; esta tarea no inició sesión ni modificó esa configuración. La autorización real y la sincronización entre sus dispositivos siguen pendientes de comprobación. Los tests no sustituyen la prueba con NVDA/Ferda, actualización física y permisos reales. Windows requiere la app abierta para avisos y su firma se registra según el resultado real del runner. iOS permanece documentado, sin IPA.

El aviso de continuidad se agrega por separado al registro compartido existente de Ariadna tras verificar la entrega. No se modifica ni se genera un JSON privado de tareas para esta prueba.
