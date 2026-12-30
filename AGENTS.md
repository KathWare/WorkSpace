# Instrucciones para asistentes que trabajan en Workspace

- Leé [Contrato del motor](docs/Engine-Contract.md), [Guía para IA](docs/AI-Guide.md) y [Manual](docs/Manual.md) antes de proponer cambios.
- El HTML es autónomo y guarda datos en IndexedDB. Las reglas son definiciones declarativas JSON con un editor SQL limitado. No agregues ejecución de código arbitrario.
- Contrato de trabajo: desarrollo e IA operan con SQL interno; la persona final utiliza el editor visual. JSON es representación interna y formato de backup/intercambio, no un editor de configuración ni una alternativa pública al SQL. Conservá el envoltorio HTTP y la compatibilidad de archivos sin exigir editar su estructura a una persona.
- Los modos vigentes son Básico y Desarrollador; Enterprise se posterga. Ambos usan los mismos registros, validadores y transacciones. Migrá preferencias anteriores sin cambiar datos ni conexiones. Los modos no son permisos de seguridad ni un servicio multiusuario. Consultá docs/SQL-Engine.md.
- Todos los comentarios del código fuente propio deben comenzar con `KWComment`, no solamente los del HTML original; aplicá las excepciones técnicas y la transición documentada en [Metodología de desarrollo](docs/Development-Methodology.md). Comentá en español los bloques y funciones con marcadores `WS:MODULO`, `WS:FUNCION`, `WS:ESTADO`, `WS:ESTILO` o `WS:INTERFAZ`, según corresponda. Actualizá el mapa de código y preservá los marcadores `@workspace-section` de auditoría.
- Conservá la separación entre motor público y configuraciones privadas. Usá únicamente ejemplos ficticios; nunca agregues claves, URLs internas, backups o datos reales al repositorio.
- Para una función expresable con reglas existentes, proponé una configuración exportable. Si hace falta cambiar el motor, explicá qué operación falta y prepará el cambio de código por separado.
- Conservá UID y referencias al actualizar definiciones. Validá con el editor y con datos sintéticos. No actives reglas nuevas ni ejecutes cambios sobre registros reales sin autorización.
- Si modificás el contrato, actualizá el manual, el README incluido en HTML, los ejemplos y el historial de versiones. Documentá compatibilidad y accesibilidad.
- El asistente opcional solicita consentimiento para enviar contexto. Las claves se recuerdan mediante los almacenes del dispositivo sin contraseña adicional, fuera de las exportaciones; nunca incluyas secretos en el código ni datos privados a ejemplos.

## Entregas de prueba y publicación

- Alcance acordado con Katherine el 28/12/2026: los pedidos para el trabajo se entregan solo como HTML, publicado en main y también como archivo descargable en la conversación; no alcanza con un enlace raw. Los pedidos personales incluyen las entregas Windows y Android, además del HTML compartido, salvo que pida un alcance distinto.
- La frase «modo trabajo», confirmada el 29/12/2026, activa esa entrega solo HTML hasta que Katherine cambie el alcance: main de GitHub más archivo descargable acá, sin compilar ni reemplazar APK, EXE ni MSI. Es una modalidad de colaboración, no un cambio automático del perfil, conexiones, sincronización o datos dentro de la app.
- Un backup prestado únicamente para revisión y entrenamiento no se restaura ni se usa como base de trabajo. Registrar solo los pedidos de IA y hallazgos necesarios, usar casos sintéticos en el repo y eliminar la copia temporal y enviar el archivo prestado a la papelera cuando Katherine lo haya pedido, después de verificar el registro. Las respuestas erróneas no se incorporan como ejemplos aprobados ni se envían a proveedores sin autorización.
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

## Metodología y accesibilidad del código (28/12/2026)

- La IA implementa, automatiza, propone y explica; Katherine conserva las decisiones funcionales, técnicas, de arquitectura y accesibilidad, las pruebas finales y la aprobación de publicación. El código debe ser comprensible y mantenible por ella sin depender de una IA ni de sus conversaciones.
- Todo comentario explicativo de código fuente propio comienza con el prefijo exacto `KWComment` después del delimitador del lenguaje, en HTML, CSS, JS/TS, PHP, SQL, Python, Swift, Kotlin, Rust, scripts y demás lenguajes que admitan comentarios. Ejemplos: `<!-- KWComment ... -->`, `// KWComment ...`, `/* KWComment ... */`, `# KWComment ...`, `-- KWComment ...`. En comentarios multilínea basta al inicio. Usá comentarios en español que expliquen el propósito y permitan navegar bloques, funciones y módulos con un lector de pantalla.
- No insertar comentarios en JSON estricto ni alterar strings, datos, shebangs, cabeceras obligatorias, licencias, atribuciones, docblocks o directivas interpretadas por las herramientas cuando cambie su semántica. Añadir documentación KWComment adyacente donde corresponda. No editar dependencias, generados, minificados o terceros; conservar copias históricas. Aplicá inmediatamente a código nuevo o modificado y normalizá gradualmente los comentarios propios preexistentes con validación de sintaxis/semántica; no afirmar cumplimiento total sin verificarlo.
- Documentá la arquitectura, decisiones, módulos, funciones, compilación, pruebas y limitaciones; separá cambios documentales de cambios funcionales. Conservá el historial y los marcadores propios del proyecto. No declares una versión estable ni efectiva una compilación sin evidencias y validación humana final.

## Primera estable y documentación de uso (29/12/2026)

- Katherine confirmó que la sincronización Dropbox Android funcionó y pidió publicar la primera estable con la organización de Configuración. Se prepara 1.5.0, build interno 36, conservando las identidades y firmas existentes. El workflow toma el canal del manifiesto y publica la estable sin marcarla como prerelease, después de las verificaciones.
- El README y el manual integrado describen el uso vigente. El historial y los números de revisión se documentan en version.md y evidencias técnicas; no agregar una cronología de revisiones al README.
- Las opciones se agrupan en Configuración con encabezados claros, navegación por teclado y un guardado general para conexiones y preferencias. Las claves se recuerdan con los almacenes del dispositivo, sin una contraseña adicional de bóveda. No convertirlas en texto plano ni publicarlas en código, backups o contexto de IA.
- La identificación pública de Dropbox queda incluida en el motor. Documentar la creación de claves Gemini/OpenAI y el registro Dropbox para distribuciones propias. OneDrive y Google Drive son próximos proveedores, todavía pendientes.
- En este pedido, la entrega se publica en GitHub y se documenta en el registro compartido existente de Drive. Katherine descargará los cuatro archivos y los reemplazará en Dropbox. No subirlos a Dropbox ni publicar el post en su nombre. Preparar el borrador y conservar los enlaces que dejó Ariadna.

## Prioridad de la entrega actual

El 29/12/2026 Katherine pidió corregir primero el error `element is not defined` al crear campos y entregar ya el motor SQL. Se publica una entrega intermedia solo HTML de esos cambios, sin esperar documentos, backups nuevos o compilaciones. Después se retoma el pedido previamente autorizado de PDF/Markdown, paquetes, MyTherapy y Android/Windows/Dropbox; no se pierde esa autorización ni se declara esa segunda parte terminada.


## Entrega conjunta y continuidad local, 29/12/2026

- Katherine terminó el modo trabajo y autorizó HTML/APK/EXE/MSI, Releases y reemplazo de los archivos existentes en Dropbox conservando sus enlaces si la herramienta lo permite. Esta autorización sustituye la restricción histórica de no subir a Dropbox para esta entrega.
- Leer `docs/Local-AI-Handoff.md` y `docs/Diagnostics.md`. Mantener el texto de solicitud durante la sesión y las ediciones hechas durante un envío; no limpiar por búsqueda, guardado, respuesta, error, cierre del diálogo o cambio al fondo.
- Diario técnico local separado, exportación Debug por alcance y contexto privado optativo. No incorporar reglas/estructuras personales al núcleo; no publicar informes, claves ni contenido privado automáticamente. Importar Debug no ejecuta el SQL del informe.
- La revisión de las sugerencias de Gemini no autoriza implementar propuestas futuras sin contrato. Registrar las capacidades ya existentes y los pendientes, especialmente objetos estructurados, calendario y MyTherapy.
