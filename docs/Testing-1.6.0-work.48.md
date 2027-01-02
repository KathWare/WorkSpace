# WorkSpace 1.6.0-work.48 — candidata del 02/01/2027

Se entrega para probar, sin declarar una nueva estable ni modificar la demo pública. No se utilizaron datos personales, claves ni APIs reales.

## Resultados

- `npm test --prefix tests`: suite completa finalizada correctamente, 129 mensajes PASS; incluye motor, importación, filtros, lotes, reglas, sincronización, almacenamiento, IA simulada, documentos y puentes Android/Windows.
- `node tests/work48.cjs`: KSQL sin escritura al preparar, aprobación obligatoria, propuesta inmutable y de un solo uso, lectura que rechaza mutaciones y conflicto concurrente sin sobrescritura. Unificación conservando UID/código y eliminación visual de sección vacía por KSQL. Catálogo con cantidades, siete tipos en Standard, formularios por campo elegido, un único Enviar, autoguardado sobre el mismo borrador y análisis de adjunto sin red ni registros nuevos. Se revisan nombres de controles en todos los editores y encabezados accesibles para los tres formularios.
- `node tests/capture.cjs`: texto compartido, incluido HTML malicioso de prueba, queda como adjunto inerte. No hay otra bandeja ni guardado implícito. Un adjunto anterior se conserva ante otro envío o una extensión inválida.
- `node tests/diagnostics-session.cjs`: texto durante búsqueda, respuesta, error, cierre y fondo; edición intercalada conservada; errores sin credenciales. Se volvió a ejecutar la prueba nueva después de completar el etiquetado del selector de condiciones y la conservación del borrador al limpiar.
- `python scripts/document-bundles.py`: cuatro bibliotecas/fuente integradas con hashes y versiones verificados.
- `npm run web:prepare --prefix desktop-project`: HTML idéntico al principal, puente Windows preparado, versión instalable 1.6.48.
- `git diff --check`: sin errores. Sintaxis de los 19 scripts propios/integrados comprobada antes de la suite. Nombres accesibles e IDs únicos del documento inicial comprobados con JSDOM; metadatos de reglas y selector Y/O corregidos.

Contrastes calculados de la paleta: texto claro 14,23:1; ayuda clara 7,07:1; acento claro 8,98:1; botón Enviar 9,15:1; borde claro 3,84:1. Texto oscuro 14,08:1, ayuda 10,39:1 y borde 5,60:1. Se conservan alto contraste, colores forzados y reducción de movimiento. Esta comprobación de colores/DOM no sustituye inspección visual ni prueba con lectores reales.

## Pendiente en dispositivos

NVDA, JAWS y Ferda/TalkBack: navegación de tipos, agregar/quitar campos con devolución de foco, rótulos del editor de reglas, compartir texto desde Android y recuperación de borradores. La inspección visual real y la adaptación móvil quedan pendientes: el navegador remoto no alcanzó el servidor local de pruebas y el ejecutable Chromium del entorno no estaba disponible.

Los contenedores conservan identidad, certificado Android, origen y upgradeCode Windows. La [ejecución conjunta](https://github.com/KathWare/WorkSpace/actions/runs/53244704799) terminó correctamente y publicó la [candidata](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-work.48) desde `1cfc7c22acff5036c91ddca0d788f413fc137c6a`. Android y Windows repitieron las pruebas antes de compilar. APK code 48 y Windows 1.6.48 verificados; EXE y MSI conservan estado Authenticode `NotSigned`.

HTML de navegador, Android y Windows: SHA-256 `e8b1adee6be0db9cffec85c59c80f24c16bb597398d8409696306f47bc699913`. Se extrajo el HTML de la APK local y se comparó byte por byte con el fuente: 5107078 bytes idénticos. El certificado Android sigue siendo `5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a`. Los hashes de EXE/MSI y APK coinciden también con los digests de los archivos publicados por GitHub. El README ya enlaza work.48. La candidata sigue pendiente de validación humana de accesibilidad; no se cambia la estable ni la demo.

## Alcance de KSQL

KSQL 0.1 ya prepara y aplica la eliminación visual de definiciones sobre el motor existente. La extracción completa del analizador y los restantes recorridos de edición sigue en desarrollo. No se cambia schemaVersion del backup ni se ejecuta código generado; consultas preparadas no escriben. Una sección ocupada o referenciada se rechaza con nombres visibles, sin borrado en cascada.

## Distribución en Dropbox, 02/01/2027

Se reemplazaron los cuatro archivos vigentes de `/Programas` por los publicados en la release work.48. La interfaz de Dropbox confirmó cuatro de cuatro cargas completadas. Los cuatro archivos conservaron sus identificadores anteriores; no se crearon copias con otro nombre.

Antes de cargar se verificaron tamaños y SHA-256 de los archivos descargados contra los digests de GitHub. Después de cargar se compararon los hashes de contenido devueltos por Dropbox con los calculados sobre esos mismos archivos verificados:

| Archivo | Bytes | Hash de contenido Dropbox |
| --- | ---: | --- |
| WorkSpace.apk | 5032091 | `3f694918aca06492da263c1cae75b03a248eb6fbd34cbeddfb8c072fbba65ccf` |
| WorkSpace.exe | 3792541 | `1f8ca9fc7833a55953f76c140ec7257d5e6e2958464901c96fd4d14d87234b71` |
| WorkSpace.html | 5107078 | `67f4c59b9d83369ed648215e175fb30dac95f43c3ee33d88d13926827d91c956` |
| WorkSpace.msi | 4947968 | `f9c1cf21bfb07d4b77029807567b327d951380a4282836c7264736ed0b56fc6b` |

Resultado: los cuatro contenidos remotos coinciden con la revisión publicada. Se registró como paso permanente del [proceso de entrega](Release-Process.md), sin cambiar el motor ni recompilar los paquetes.
