# Instrucciones para asistentes que trabajan en Workspace

- Leé [Contrato del motor](docs/Engine-Contract.md), [Guía para IA](docs/AI-Guide.md) y [Manual](docs/Manual.md) antes de proponer cambios.
- El HTML es autónomo y guarda datos en IndexedDB. Las reglas son definiciones declarativas JSON con un editor SQL limitado. No agregues ejecución de código arbitrario.
- Conservá la separación entre motor público y configuraciones privadas. Usá únicamente ejemplos ficticios; nunca agregues claves, URLs internas, backups o datos reales al repositorio.
- Para una función expresable con reglas existentes, proponé una configuración exportable. Si hace falta cambiar el motor, explicá qué operación falta y prepará el cambio de código por separado.
- Conservá UID y referencias al actualizar definiciones. Validá con el editor y con datos sintéticos. No actives reglas nuevas ni ejecutes cambios sobre registros reales sin autorización.
- Si modificás el contrato, actualizá el manual, el README incluido en HTML, los ejemplos y el historial de versiones. Documentá compatibilidad y accesibilidad.
- El asistente opcional solicita consentimiento para enviar contexto. Las claves pueden guardarse cifradas en una bóveda local fuera de las exportaciones; nunca incluyas secretos en el código. No agregues claves al código ni datos privados a ejemplos.

## Entregas de prueba y publicación

- Toda revisión que Katherine vaya a probar debe quedar en el `main` oficial. Trabajá directamente sobre main, con commits incrementales; no crees ramas por revisión mientras el producto esté en pruebas. Las revisiones de prueba también se publican en main y se identifican como candidatas; no se las declara estables sin validación.
- Navegador y Android deben usar el mismo `WorkSpace.html`, byte por byte. Conservá el identificador de aplicación y la firma persistente. Actualizá los números de revisión, el README, `version.md`, el manual, la guía Android, los ejemplos y los resultados de validación correspondientes.
- Incluí la APK entregada y sus hashes en `releases/WorkSpace.apk` y `releases/manifest.json`, reemplazando los archivos vigentes, con enlaces desde el README. Verificá en GitHub el HTML, la APK y la documentación de main antes de anunciar la entrega. No subas configuraciones personales, backups, claves ni material de firma.
- Si hay un error, corregilo o retrocedé mediante un commit nuevo que conserve el historial. Documentá la versión afectada, el motivo, el commit revertido o corregido, la revisión que lo sustituye y las pruebas hechas. No borres silenciosamente una versión ni reescribas el historial de main.
- Al retroceder Android, entregá el motor recuperado con un versionCode mayor al instalado y la misma identidad y firma. Registrá esa revisión en el historial; no dependas de desinstalar la app ni de instalar una APK con un versionCode anterior.
