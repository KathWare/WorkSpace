# Entrega conjunta Android y Windows

La candidata 1.6.0-beta.1, build 40, usa Windows 1.6.40 y APK versionCode 40, conservando identidades y certificado persistente. El workflow windows-release.yml verifica disponibilidad de la firma, compila Android con Gradle, valida el APK y su HTML mediante scripts/manifest-android.py y entrega esos archivos al trabajo Windows. Tauri genera EXE/MSI con el mismo HTML. Solo tras comprobar los cuatro formatos se publica la release WorkSpace, con nombres de archivo fijos y status testing como prerelease.

El manifiesto del origen conserva los datos reales de paquetes anteriores durante la compilación; el artefacto Android aporta los hashes nuevos y Windows los verifica antes de publicar. Después se descargan los artefactos, se comprueban sumas y se incorporan APK/manifiestos/pruebas reales a main mediante un commit sin otra compilación. El estado Authenticode se informa según el runner. No se sube material de firma.

El instalador no equivale a una prueba física de lector de pantalla o notificaciones. El contrato de SQL y los formatos tienen pruebas automatizadas independientes; la candidata no se declara estable por pasar esas pruebas.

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
6. En cada entrega con paquetes, reemplazar en Dropbox los cuatro archivos existentes de `/Programas`: WorkSpace.html, WorkSpace.apk, WorkSpace.exe y WorkSpace.msi. Usar los archivos verificados de la misma revisión publicada en GitHub, con los nombres fijos y conservando sus identificadores y enlaces cuando sea posible. La descarga directa de una APK desde GitHub no sustituye este paso.
7. Comprobar los cuatro archivos remotos por tamaño y hash de contenido. Para el hash propio de Dropbox, calcularlo sobre los bytes ya verificados contra el digest SHA-256 de GitHub. Confirmar que siguen los mismos identificadores. No informar Dropbox actualizado solo porque terminó GitHub Actions o comenzó una carga; registrar cualquier resultado parcial.
8. Agregar las evidencias mediante un commit documental con skip ci. Documentar alcance, límites y continuidad en Drive cuando corresponda al pedido, sin publicar registros privados en el repositorio.

La compilación automatizada no equivale a una prueba física con todos los lectores de pantalla. La firma Authenticode se declara según su resultado real. Una entrega estable autorizada puede conservar límites documentados; no convertir funciones previstas en funciones disponibles.

## Alcance según el pedido

| Pedido | Entrega |
| --- | --- |
| Trabajo | HTML en main y archivo descargable en la conversación, salvo indicación distinta; evitar los flujos nativos con skip ci cuando el alcance es solo HTML. |
| Personal | HTML, APK e instaladores Windows con el mismo motor, salvo indicación distinta. |
| Este lanzamiento | GitHub y documentación de Drive. La entrega actual publica en GitHub y documenta en Drive. Katherine autorizó intentar reemplazar los cuatro archivos existentes en Dropbox conservando sus enlaces; si la herramienta no permite sobrescribir, se conservan los destinos y se informa la limitación. El post queda como borrador. |
| Entregas con paquetes, confirmado el 02/01/2027 | GitHub y reemplazo verificado de los cuatro archivos en Dropbox forman el recorrido completo. Una limitación del conector requiere intentar la interfaz web autorizada; si tampoco permite reemplazar, se informa el bloqueo concreto y los formatos pendientes. |

El README y el manual son guías vigentes. Los cambios por versión se registran en version.md. Las candidatas y sus pruebas anteriores permanecen en el historial y sus documentos de evidencia; no renombrar tags, reescribir main ni borrar silenciosamente una entrega.

## Correcciones y retrocesos

Corregir mediante un commit nuevo, documentando versión afectada, motivo y reemplazo. En Android usar un versionCode mayor y el mismo certificado, incluso para recuperar un motor anterior. En Windows conservar identidad, origen y upgradeCode y no retroceder el número instalable. No requerir desinstalar para actualizar.

[Historial](../version.md) · [Pruebas de esta estable](Testing-1.5.0.md) · [Manifiesto general](../releases/manifest.json).

## Manifiesto conjunto y ejecuciones reemplazadas

El runner incorpora también versión/commit/hash HTML/URL de Windows al manifiesto general antes de marcarlo verificado; la información de la APK y del contenedor debe coincidir con la misma ejecución. Una nueva compilación de main cancela la anterior del mismo grupo antes de publicar sus paquetes. Las releases ya publicadas se conservan y no se reescriben.

## Retención de artefactos temporales

Los artefactos intermedios de GitHub Actions de la entrega conjunta se conservan durante siete días. Los archivos publicados en GitHub Releases y los manifiestos vigentes permanecen disponibles según el proceso de publicación.
