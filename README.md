# KathWare WorkSpace

El modo Desarrollador permite crear, consultar y editar los siete tipos con WorkSpace SQL. El editor visual y la IA usan los mismos registros, validadores y transacciones. No necesitás editar el backup JSON. [Motor SQL y ejemplos](docs/SQL-Engine.md).

El [motor actual](WorkSpace.html) reúne los modos Aprendizaje, Standard y Desarrollador, SQL común, lectura PDF a Markdown, exportación PDF y backups portables con cifrado opcional. El código candidato es 1.6.0-work.48. Consultá [Releases](https://github.com/KathWare/WorkSpace/releases) para los paquetes verificados y su estado de firma. Se puede compartir con IA una sección completa y sus reglas, toda la base o registros de varias secciones. [Cómo elegir el contexto](docs/Manual.md#elegir-qué-compartir-con-la-ia).

WorkSpace es una aplicación local y accesible para organizar notas, tareas, recordatorios, eventos y otras colecciones mediante secciones, campos y reglas configurables. La IA es opcional. Podés trabajar con el editor visual y, si desarrollás o administrás una configuración avanzada, con el SQL interno del motor.

El código candidato actual es **1.6.0-work.48**. Los enlaces de descarga de abajo conservan la última candidata verificada, work.47, hasta verificar la compilación conjunta work.48. La [última estable](https://github.com/KathWare/WorkSpace/releases/latest) continúa disponible. El HTML, Android y Windows de cada entrega conjunta comparten el mismo motor. La sincronización con Dropbox en Android fue confirmada por Katherine; la compatibilidad de cada función depende también del navegador, los permisos y el dispositivo.

## Registros y conversación

**Todas las secciones** muestra título, descripción y cantidades de reglas, clasificaciones, campos y elementos. **Tipo de registro** está siempre disponible. Los filtros y cambios en lote se agregan eligiendo un campo; la tabla conserva las mismas acciones para cada tipo. Una sección vacía se elimina desde su fila seleccionada; las referencias pendientes se explican antes de borrar.

El cuadro principal tiene **Enviar** y **Adjuntar archivo**. Las búsquedas reconocidas se resuelven localmente; los demás pedidos abren la preparación del asistente. El texto se guarda automáticamente, y una pregunta no aplica cambios. La apariencia rosa y lila conserva tema oscuro, alto contraste, foco visible y controles etiquetados. [Manual de uso](docs/Manual.md).

KSQL 0.1 inicia la separación del motor: API de lectura, preparación inmutable y aplicación única con aprobación, compartiendo los validadores y transacciones existentes. [Contrato y próximos pasos](docs/KSQL.md).

## Probar la demo en línea

[**Abrir la demo de WorkSpace**](https://kathware.github.io/WorkSpace/).

Probá la versión estable directamente en el navegador, sin instalar nada, con datos ficticios precargados y una base local independiente. Podés crear y editar registros y definiciones, simular reglas, exportar una copia local y restablecer el ejemplo. La demo no conecta con IA ni Dropbox y no contiene información personal.

## Descargar e instalar

| Plataforma | Descarga | Cómo empezar |
| --- | --- | --- |
| Navegador | [WorkSpace.html](https://github.com/KathWare/WorkSpace/releases/download/v1.6.0-work.47/WorkSpace.html) | Guardá el HTML y abrilo con Chrome o Edge. Para actualizar, reemplazalo en la misma ubicación y usá el mismo navegador y perfil. |
| Android | [WorkSpace.apk](https://github.com/KathWare/WorkSpace/releases/download/v1.6.0-work.47/WorkSpace.apk) | Instalá la APK sobre la anterior para conservar sus datos. El sistema puede pedir permiso para instalar el archivo descargado. |
| Windows x64 | [WorkSpace.exe](https://github.com/KathWare/WorkSpace/releases/download/v1.6.0-work.47/WorkSpace.exe) o [WorkSpace.msi](https://github.com/KathWare/WorkSpace/releases/download/v1.6.0-work.47/WorkSpace.msi) | Ejecutá uno de los instaladores. No necesitás herramientas de desarrollo. Conservá la instalación y su perfil para actualizar. |

[Última estable y archivos](https://github.com/KathWare/WorkSpace/releases/latest). Los instaladores Windows actuales no tienen firma Authenticode: el sistema puede mostrar editor desconocido o SmartScreen. Los datos de la app instalada y los de cada navegador pertenecen a perfiles distintos; usá Sincronizar o un backup para trasladarlos.

## Asistente digital (candidata)

Vistas SQL guardadas de solo lectura, fragmentación automática de contexto Gemini con consentimiento, adjuntos en la conversación, documentos Dropbox autorizados y agenda de recordatorios/revisiones locales. [Arquitectura y conectores](docs/Assistant-Architecture.md) · [Contexto Gemini](docs/Gemini-Batch.md) · [Captura](docs/Connectors-Capture.md) · [Agenda](docs/Assistant-Agenda.md). Las cuentas nuevas siguen sin conectar; no se garantiza ejecución en segundo plano.

## Solicitudes y diagnóstico

El cuadro principal conserva el texto al buscar, guardar, enviar y cerrar el asistente. Podés reintentar o editar la solicitud; **Limpiar campo de solicitud** lo vacía explícitamente. Se reinicia al recargar o volver a abrir la app. El texto se guarda automáticamente en Borradores del dispositivo, actualizando el mismo documento durante la sesión. No crea un elemento ni un backup por pulsación.

En **Configuración → Modo desarrollador → Diagnóstico y registro interno** podés revisar cambios, errores y trazas opcionales de reglas. El exportador universal ofrece **Debug**, con alcance y vista previa: permite compartir solo el problema y añadir sus registros/reglas si lo elegís. Importar ese informe permite revisarlo sin ejecutar su SQL ni modificar la base. **Preparar reporte en GitHub** crea un borrador, no publica ni adjunta datos automáticamente. [Guía de diagnóstico](docs/Diagnostics.md).

## Probar la aplicación por primera vez

1. Abrí WorkSpace y entrá en **Configuración → General**. Aprendizaje explica cada sección; Standard simplifica el uso cotidiano; Desarrollador permite administrar secciones, campos, reglas y SQL. Los tres usan la misma base local.
2. Para una prueba sin datos personales, importá [workspace-demo.json](examples/workspace-demo.json?raw=true) desde **Configuración → Backup JSON e intercambio → Importar y exportar Workspace**. Revisá la vista previa y confirmá la importación. El ejemplo no se instala solo.
3. Elegí una sección en el selector principal. Creá o editá un registro desde su formulario visual. Probá la búsqueda, filtros, selección y acciones en lote.
4. Guardá una copia con **Sincronizar**, eligiendo antes el destino en Configuración. Comprobá el resultado y la fecha que muestra la app.
5. Opcionalmente, configurá una clave de IA y probá una consulta con datos ficticios. Revisá el contexto antes de autorizar cualquier envío.

Para crear tu propia estructura, elegí **Tipo de registro → Secciones** y **Crear registro**. Creá sus campos y reglas desde el mismo selector. Desarrollador añade el editor SQL y accesos avanzados en Configuración. Todo se configura con controles visuales: no necesitás editar un archivo JSON.

## Configuración, ordenada por apartados

| Apartado | Qué contiene |
| --- | --- |
| General | Modo Básico/Desarrollador, vista inicial, administración de secciones, campos, clasificaciones, reglas y calendario de ciclos. |
| Sincronización | Destino Local, Dropbox o ambos; automático mientras la app esté abierta; conexión y revisión de Dropbox. |
| Accesibilidad y apariencia | Contraste, tamaño del texto, tema claro/oscuro y vista compacta. |
| Notificaciones y avisos | Permisos, avisos del navegador, sonidos y avisos nativos por campos de fecha. |
| APIs de IA | Gemini u OpenAI, modelo, clave personal, administración de claves e historial para IA local. |
| Editor SQL | Acceso al editor de la base local, tablas disponibles, consultas y escrituras revisadas. |
| Modo desarrollador | Descripción del modo, visibilidad de KathWare ID e identificación pública Dropbox para distribuciones propias. |
| Backup JSON e intercambio | Copia local, archivo recordado, fecha, importación y exportación JSON, CSV o Markdown. |

Usá los enlaces de navegación o los encabezados para llegar al apartado. **Guardar configuración** conserva preferencias y conexiones; los ajustes visuales y de perfil se aplican al cambiarlos. Las claves se recuerdan en este dispositivo sin una contraseña adicional y quedan fuera de los backups y del contexto enviado a la IA.

## Usar registros y reglas

Cada sección tiene sus campos. Podés buscar, filtrar, ordenar, editar notas Markdown, relacionar registros y trabajar con una selección para mover, duplicar, archivar, restaurar o eliminar elementos. Las identidades y los KathWare ID permiten conservar referencias e historial.

Las reglas son configuraciones reutilizables: revisalas, simulalas y activalas según tu necesidad. Un cambio propuesto por IA se valida y se compara antes de aplicarlo. Enterprise queda para más adelante; esta entrega ofrece los modos Básico y Desarrollador sobre la misma base local.

El campo principal permite buscar, preparar una consulta de IA o guardar una solicitud. El cronómetro ofrece Flow Time y Pomodoro, con sesiones vinculadas a los registros. Consultá el [manual completo](docs/Manual.md) para los recorridos y límites de cada herramienta.

## Guardar y sincronizar

En **Configuración → Sincronización**, elegí el destino y pulsá Guardar configuración:

- **Local (archivo JSON)**: prepara o guarda un backup sin enviar datos a Dropbox.
- **Dropbox**: sincroniza el backup sin generar también un archivo local.
- **Local y Dropbox**: informa por separado el resultado de cada destino.

Después usá **Sincronizar**. El automático trabaja mientras WorkSpace esté abierta; no es un servicio en segundo plano. La base interna sigue disponible en el dispositivo para trabajar sin conexión.

Con Dropbox se recuerda la última copia común y se combinan cambios compatibles. Si dos copias modifican de forma distinta el mismo campo, o una elimina lo que otra edita, se solicita revisar el conflicto. La primera vinculación de copias diferentes también puede requerir revisión. Una descarga o escritura fallida conserva los datos y la fecha del último guardado confirmado.

El backup local está en **Backup JSON e intercambio**. Chrome/Edge pueden recordar el archivo elegido en el mismo origen y perfil; el navegador puede pedir renovar el permiso. Android y Windows usan un selector de documentos al guardar manualmente. En otros navegadores se prepara una descarga. La app distingue una descarga preparada de una escritura confirmada.

El backup completo incluye registros, estructura, configuración portable y sesiones. Las claves, conexiones, archivos adjuntos y el editor independiente de Borradores son locales y no forman parte de ese archivo. Los borradores guardados como registros en una sección sí se incluyen.

## PDF, Markdown y backups portables

En **Borradores → PDF y Markdown** podés leer un PDF local y crear un borrador Markdown sin perder el anterior, o exportar el Markdown a un PDF con texto seleccionable. Las bibliotecas y la fuente están incluidas en el HTML; no se envía el documento a una IA. La lectura necesita una capa textual: gráficos, iconos y escaneos requieren tratamiento adicional. [Uso y límites](docs/PDF-Markdown.md).

En **Configuración → Backup JSON e intercambio → Formato de backups y paquetes de reglas**, elegí JSON compatible o WorkSpace. El formato propio usa `.kwbackup` y `.kwrules`, con compresión y cifrado opcional mediante clave de recuperación. La identificación pública de la app no es una clave secreta. El formato y la clave recordada se guardan por dispositivo; los secretos no viajan en el backup. Se conservan el archivo JSON anterior, los destinos locales recordados y las fechas confirmadas. [Paquetes y recuperación](docs/Portable-Packages.md).

El [modelo de evaluación de MyTherapy](docs/MyTherapy-Engine-Review.md) identifica funciones actuales y pendientes. Incluye un ejemplo SQL ficticio; no instala una modalidad clínica ni importa informes personales automáticamente.

## Conectar Dropbox

La identificación pública de WorkSpace ya está incluida. Para usar la distribución oficial no necesitás crear una aplicación ni generar una clave:

1. Abrí **Configuración → Sincronización → Configurar Dropbox**.
2. Elegí **Conectar cuenta de Dropbox**, abrí la autorización y permití el acceso a tu cuenta.
3. Pegá el código recibido en WorkSpace y pulsá **Guardar configuración**.
4. Elegí Dropbox o ambos como destino y probá Sincronizar.

La conexión queda recordada por dispositivo. Si se habilitan permisos nuevos en la app registrada, autorizá de nuevo una vez. La guía [APIs y conexiones](docs/API-Setup.md) explica también cómo registrar una app Dropbox propia y habilitar lectura/escritura.

## Configurar la IA opcional

En **Configuración → APIs de IA**, elegí proveedor, dejá el modelo en Automático si querés consultar los disponibles, pegá tu clave y pulsá Guardar configuración. Abrí el asistente desde el campo principal o una acción de IA; revisá los datos que compartirás y autorizá el envío. Para cambios, validá la propuesta, revisá la comparación y aprobá su aplicación.

| Proveedor | Obtener la clave |
| --- | --- |
| Google Gemini | Entrá en [Google AI Studio → API Keys](https://aistudio.google.com/api-keys), elegí o creá un proyecto y usá Create API key. Copiá la clave y guardala en el apartado de IA de WorkSpace. |
| OpenAI, proveedor de ChatGPT | Entrá en [API Keys de OpenAI](https://platform.openai.com/api-keys), elegí el proyecto y creá una clave secreta. Copiala al crearla y guardala en WorkSpace con OpenAI seleccionado. |

Revisá disponibilidad, cuotas y facturación del proveedor. La API de OpenAI tiene facturación separada de ChatGPT. La app no incluye créditos de IA. [Guía paso a paso y fuentes oficiales](docs/API-Setup.md).

## SQL y desarrollo

Elegí **Configuración → General → Modo de uso → Desarrollador** y abrí **Editor SQL**. Por ejemplo:

```sql
SELECT * FROM WORKSPACE LIMIT 100;
```

Podés preparar un registro nuevo desde el explorador SQL, usar `INSERT INTO TYPE`, `UPDATE RECORD` para cualquier tipo y `ALTER RULE` para la lógica de una regla existente de una sección. Los códigos existentes se conservan. Las escrituras muestran un resumen y requieren confirmación; el motor no ejecuta SQL de servidor ni JavaScript arbitrario. La IA opera sobre este mismo dialecto y los códigos de registro, no editando tu archivo de backup.

[Guía para IA](docs/AI-Guide.md) · [Contrato del motor](docs/Engine-Contract.md) · [Ejemplos SQL](examples/workspace-local.sql) · [Mapa del código y KWComment](docs/Source-Map.md).

## Próximas implementaciones

- Sincronización mediante Microsoft OneDrive y Google Drive, con conexiones administradas desde Configuración y el mismo motor de datos.
- Integración nativa iOS y pruebas con VoiceOver. La guía técnica está preparada; todavía no se distribuye una IPA.
- Firma de instaladores Windows y ampliación de las pruebas de actualización, accesibilidad y notificaciones en dispositivos reales.

OneDrive y Google Drive todavía no son destinos de sincronización de esta entrega. [Plan de integraciones](docs/Roadmap.md) · [Integración iOS](docs/iOS.md).

## Ayuda y proyecto

[Manual](docs/Manual.md) · [APIs y conexiones](docs/API-Setup.md) · [Pruebas de la estable](docs/Testing-1.5.0.md) · [Historial de versiones](version.md) · [Reportar un problema](https://github.com/KathWare/WorkSpace/issues).

El repositorio contiene el motor y ejemplos ficticios. Tus registros no se suben a GitHub. Evitá publicar tus backups personales. [Licencias](LICENSE.md) · [Seguridad](SECURITY.md) · [Contribuir](CONTRIBUTING.md).

Autora: Katherine Vargas · [KathWare](https://kathware.com.ar/).

El mantenimiento con una IA local cuenta con un [traspaso técnico](docs/Local-AI-Handoff.md), pruebas reproducibles y el mapa KWComment.

## Contexto extenso y accesibilidad

El cuadro de solicitud conserva las ediciones durante la sesión. La preparación del contexto extenso cede tiempo a la interfaz y ofrece descargar el SQL completo cuando la vista previa es muy grande. Para entradas largas, el conteo del proveedor se consulta después del consentimiento. Si Gemini informa que el modelo no admite la entrada, WorkSpace no inicia la generación. Los datos no se recortan. [Guía de IA](docs/AI-Guide.md) · [Diagnóstico](docs/Diagnostics.md).

## Candidata: modos de uso y contenido

Aprendizaje muestra ayudas de sección; Standard conserva las funciones visuales sin mensajes; Desarrollador habilita consultas y edición SQL. Las preferencias anteriores siguen siendo válidas. Al editar visualmente registros compatibles con Markdown, títulos de más de 100 caracteres y descripciones de más de 320 se resumen y el texto original pasa al contenido, sin ejecutar código. No se convierte CSV/JSON ni se reescriben datos al iniciar. Las consultas de IA guardan un título de hasta 65 caracteres y conservan el texto íntegro en el campo Solicitud completa. En el panel de IA se puede incluir un historial acotado de ambas secciones, sujeto al consentimiento: hasta doce solicitudes por sección y fragmentos de 1.200 caracteres. Revisá los datos enviados y no incluyas secretos. Las notas de registros existentes se guardan localmente tras una pausa de escritura; los registros aún no creados conservan un borrador por sección durante la sesión. La vista previa de Markdown se actualiza sin abrir conexiones. Configuración permite buscar versiones oficiales manualmente o al abrir, con consentimiento, sin descargar ni instalar ejecutables automáticamente.
