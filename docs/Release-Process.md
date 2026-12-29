# Proceso de publicación

## Estable 1.5.0

29/12/2026. Katherine confirmó Dropbox Android y autorizó la primera estable con la organización de Configuración. El motor y los paquetes se identifican como 1.5.0. WORKSPACE_BUILD y el versionCode Android conservan la secuencia interna 36. Windows usa 1.5.0 para superar el contenedor anterior 1.4.35 sin cambiar su identidad.

El manifiesto general declara status stable. El workflow Windows agrega ese canal al manifiesto del runner y publica la release sin prerelease y como latest después de cargar todos los archivos. Las candidatas con status testing se mantienen como prerelease y no reemplazan latest. Los nombres públicos siguen siendo WorkSpace.exe, WorkSpace.msi, WorkSpace.apk y WorkSpace.html.

## Verificación y documentación

1. Mantener un único HTML, mismo origen y mismas identidades nativas. No modificar schemaVersion ni los datos al cambiar la organización de la interfaz.
2. Ejecutar las pruebas y compilar Android con la firma persistente. Verificar aplicación, versionCode, certificado y HTML empaquetado.
3. Preparar Windows con el mismo HTML y actualizar manifiesto, documentación y dependencias fijadas del contenedor.
4. Publicar en main y esperar la ejecución real de GitHub Actions. Verificar estado del runner, release, canal y archivos antes de anunciar una entrega.
5. Descargar los archivos publicados y comprobar tamaño, digest de GitHub, SHA256SUMS y correspondencia con el motor/APK. Conservar Cargo.lock y manifiestos reales del runner.
6. Agregar las evidencias mediante un commit documental con skip ci. Documentar alcance, límites y continuidad en Drive, sin publicar registros privados en el repositorio.

La compilación automatizada no equivale a una prueba física con todos los lectores de pantalla. La firma Authenticode se declara según su resultado real. Una entrega estable autorizada puede conservar límites documentados; no convertir funciones previstas en funciones disponibles.

## Alcance según el pedido

| Pedido | Entrega |
| --- | --- |
| Trabajo | HTML en main y archivo descargable en la conversación, salvo indicación distinta; evitar los flujos nativos con skip ci cuando el alcance es solo HTML. |
| Personal | HTML, APK e instaladores Windows con el mismo motor, salvo indicación distinta. |
| Este lanzamiento | GitHub y documentación de Drive. Katherine descarga desde Releases y reemplaza los archivos en Dropbox. El post queda como borrador. |

El README y el manual son guías vigentes. Los cambios por versión se registran en version.md. Las candidatas y sus pruebas anteriores permanecen en el historial y sus documentos de evidencia; no renombrar tags, reescribir main ni borrar silenciosamente una entrega.

## Correcciones y retrocesos

Corregir mediante un commit nuevo, documentando versión afectada, motivo y reemplazo. En Android usar un versionCode mayor y el mismo certificado, incluso para recuperar un motor anterior. En Windows conservar identidad, origen y upgradeCode y no retroceder el número instalable. No requerir desinstalar para actualizar.

[Historial](../version.md) · [Pruebas de esta estable](Testing-1.5.0.md) · [Manifiesto general](../releases/manifest.json).
