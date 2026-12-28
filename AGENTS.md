# Instrucciones para asistentes que trabajan en Workspace

- Leé [Contrato del motor](docs/Engine-Contract.md), [Guía para IA](docs/AI-Guide.md) y [Manual](docs/Manual.md) antes de proponer cambios.
- El HTML es autónomo y guarda datos en IndexedDB. Las reglas son definiciones declarativas JSON con un editor SQL limitado. No agregues ejecución de código arbitrario.
- Contrato de trabajo: desarrollo e IA operan con SQL interno; la persona final utiliza el editor visual. JSON es representación interna y formato de backup/intercambio, no un editor de configuración ni una alternativa pública al SQL. Conservá el envoltorio HTTP y la compatibilidad de archivos sin exigir editar su estructura a una persona.
- Mantené separados el perfil Básico/Enterprise y las herramientas visuales/SQL. Los perfiles locales no son permisos de seguridad ni un servicio multiusuario. Documentá por separado las capacidades empresariales pendientes.
- Todos los comentarios del HTML original deben comenzar con `KWComment`, incluidos HTML, CSS y JavaScript. Comentá en español los bloques y funciones con marcadores `WS:MODULO`, `WS:FUNCION`, `WS:ESTADO`, `WS:ESTILO` o `WS:INTERFAZ`, según corresponda. Actualizá el mapa de código y preservá los marcadores `@workspace-section` de auditoría.
- Conservá la separación entre motor público y configuraciones privadas. Usá únicamente ejemplos ficticios; nunca agregues claves, URLs internas, backups o datos reales al repositorio.
- Para una función expresable con reglas existentes, proponé una configuración exportable. Si hace falta cambiar el motor, explicá qué operación falta y prepará el cambio de código por separado.
- Conservá UID y referencias al actualizar definiciones. Validá con el editor y con datos sintéticos. No actives reglas nuevas ni ejecutes cambios sobre registros reales sin autorización.
- Si modificás el contrato, actualizá el manual, el README incluido en HTML, los ejemplos y el historial de versiones. Documentá compatibilidad y accesibilidad.
- El asistente opcional solicita consentimiento para enviar contexto. Las claves pueden guardarse cifradas en una bóveda local fuera de las exportaciones; nunca incluyas secretos en el código. No agregues claves al código ni datos privados a ejemplos.

## Entregas de prueba y publicación

- Alcance acordado con Katherine el 28/12/2026: los pedidos para el trabajo se entregan solo como HTML, publicado en main y también como archivo descargable en la conversación; no alcanza con un enlace raw. Los pedidos personales incluyen las entregas Windows y Android, además del HTML compartido, salvo que pida un alcance distinto.
- Conservá un motor HTML único. En una entrega solo HTML, no compiles ni reemplaces los paquetes nativos y evitá disparar el flujo Windows por push (por ejemplo, con `[skip ci]`). Registrá en el manifiesto la revisión y el hash reales de cada plataforma hasta la siguiente entrega personal.
- Toda revisión que Katherine vaya a probar debe quedar en el `main` oficial. Trabajá directamente sobre main, con commits incrementales; no crees ramas por revisión mientras el producto esté en pruebas. Las revisiones de prueba también se publican en main y se identifican como candidatas; no se las declara estables sin validación.
- En una entrega con paquetes, navegador, Android y Windows deben usar el mismo `WorkSpace.html`, byte por byte. Conservá el identificador de aplicación y la firma persistente. Actualizá los números de revisión, el README, `version.md`, el manual, las guías de las plataformas incluidas, los ejemplos y los resultados de validación correspondientes.
- Cuando se entregue Android, incluí la APK y sus hashes en `releases/WorkSpace.apk` y `releases/manifest.json`, reemplazando los archivos vigentes, con enlaces desde el README. Verificá en GitHub los archivos y la documentación incluidos en el alcance antes de anunciar la entrega. No subas configuraciones personales, backups, claves ni material de firma.
- Si hay un error, corregilo o retrocedé mediante un commit nuevo que conserve el historial. Documentá la versión afectada, el motivo, el commit revertido o corregido, la revisión que lo sustituye y las pruebas hechas. No borres silenciosamente una versión ni reescribas el historial de main.
- Al retroceder Android, entregá el motor recuperado con un versionCode mayor al instalado y la misma identidad y firma. Registrá esa revisión en el historial; no dependas de desinstalar la app ni de instalar una APK con un versionCode anterior.

## Windows con Tauri 2

- El contenedor está en desktop-project. Su preparación copia WorkSpace.html desde la raíz sin modificarlo; no dupliques el motor ni adaptes otra copia a mano.
- Conservá com.kathware.workspace.windows y https://tauri.localhost para que las actualizaciones recuperen el mismo perfil local. Cambiar plataforma no comparte automáticamente el IndexedDB del navegador.
- GitHub Actions compila y publica los instaladores de Windows. Verificá el resultado de la ejecución y los archivos de Releases antes de anunciar que existe un instalador. Una configuración de workflow no equivale a una entrega.
- La APK y el HTML continúan en releases/ del repositorio. Los instaladores Windows, hashes, commit y estado Authenticode se publican en GitHub Releases. No declares una firma de confianza si falta el certificado o falla Get-AuthenticodeSignature; no publiques material de firma.
- Las pruebas del puente Tauri usan datos ficticios. Documentá por separado lo pendiente con NVDA, actualizaciones, Dropbox y notificaciones reales. Los avisos Windows no funcionan con la app cerrada.
