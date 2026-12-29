# WorkSpace 1.4.0 RC 8 · revisión 35

Revisión 35: diagnóstico Dropbox que distingue permisos ausentes de problemas de formato, incluso cuando el error llega como texto. La conexión pide lectura y escritura explícitamente y conserva la autorización anterior ante una respuesta incompleta. [Uso y permisos](docs/Dropbox-rev35.md) · [Pruebas y paquetes](docs/Testing-rev35.md) · [Releases 35](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev35).

Los instaladores Windows de esta entrega se llaman WorkSpace.exe y WorkSpace.msi; el resultado de compilación y el estado real de firma se registran en la documentación de pruebas. La candidata conserva el tag y la versión interna de cada revisión.

Editor visual para la persona final y SQL interno para desarrollo e IA. Se separan los perfiles Básico/Enterprise de las herramientas visuales/SQL; se reemplazan entradas JSON por controles de listas y propiedades; la IA propone SQL y conserva revisión y confirmación locales. El HTML original tiene comentarios con prefijo común `KWComment` y marcadores por sección `WS:`.

- [Arquitectura, capacidades y pendientes Enterprise](docs/Architecture-rev31.md).
- [Mapa del código comentado](docs/Source-Map.md).
- [Metodología de desarrollo y norma transversal KWComment](docs/Development-Methodology.md).
- [Pruebas y límites de la revisión 31](docs/Testing-rev31.md).

Los perfiles Enterprise actuales administran una base local; la colaboración entre personas, cuentas y permisos compartidos sigue pendiente. La revisión 31 fue solo HTML; la 32 agrega la corrección de respuestas sin SQL y se empaqueta para Android y Windows por pedido de Katherine.

## Guardado local conservado desde la revisión 30

Restaura el backup local que recuerda el archivo JSON y su ubicación, y muestra la fecha y hora del último guardado exitoso al reabrir. Permite elegir otro archivo u olvidar el destino sin borrar el backup. Recupera las preferencias anteriores en el mismo perfil del navegador.

La revisión 30 recuperó el guardado local y se entregó solo como [WorkSpace.html](WorkSpace.html?raw=true). Su comportamiento se conserva en el motor 35 y en los nuevos paquetes. [Validación de la revisión 30](docs/Testing-rev30.md).

Criterio de futuras entregas: para el trabajo, HTML en GitHub y archivo descargable en la conversación; para uso personal, también Windows y Android. Se conserva un motor compartido. [Proceso de entrega](docs/Release-Process.md).

## Funciones incorporadas en la revisión 29

Agrega modos Usuario, Completo y Desarrollador; backup JSON independiente de Dropbox; importación y exportación con encabezados separados; y contexto y propuestas de IA por SQL con KathWare ID. El historial conserva cambios y consumo, ofrece memoria opcional y exporta ejemplos aprobados para IA local.

- [Manual vigente](docs/Manual.md)
- [Contrato del motor](docs/Engine-Contract.md)
- [Guía para IA](docs/AI-Guide.md)
- [Pruebas y límites de la entrega](docs/Testing-rev29.md)
- [Integraciones futuras: Drive, OneDrive y PDF](docs/Roadmap.md)
- [APK de Android 35](releases/WorkSpace.apk?raw=true) · [Hashes de la entrega](releases/manifest.json).
- [Windows con Tauri 2](docs/Windows.md) · [Instaladores EXE/MSI en Releases](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev35).
- [Instalador EXE x64](https://github.com/KathWare/WorkSpace/releases/download/v1.4.0-rc.8-rev35/WorkSpace.exe) · [Instalador MSI x64](https://github.com/KathWare/WorkSpace/releases/download/v1.4.0-rc.8-rev35/WorkSpace.msi). [Manifiesto Windows verificado](releases/windows-manifest.json).
- [SQL por tablas y KathWare ID](examples/rev29-local.sql) · [Ejemplo SQL de la revisión 32](examples/rev32-response.sql).
- [Ejemplo: renombrar secciones seleccionadas](examples/rev28-rename-sections.json) · [SQL local](examples/rev28-local.sql).
- [Proceso de publicación y retrocesos](docs/Release-Process.md).

La distribución Android mantiene el applicationId real de la revisión 26 (`com.kathware.workspace.clean`) y su certificado. Se instala sobre la anterior para conservar los datos y conexiones. Las claves y backups privados no pertenecen a este repositorio.

## Android

La app Android incluye avisos locales para campos de fecha y usa la misma interfaz HTML. En Configuración → Avisos de fechas en Android, solicitá el permiso y elegí sección, campo y anticipación. Android puede retrasar los avisos. Dropbox usa la clave pública de la aplicación registrada; cada persona autoriza su propia cuenta.

## Windows

El contenedor Tauri 2 usa el mismo HTML, WebView2 y un perfil local persistente. GitHub Actions compila el instalador EXE por usuario y el MSI: la PC de uso no necesita Rust, Visual Studio ni Node.js. Backup JSON/JSONL mediante selector nativo, Dropbox en el navegador del sistema y avisos mientras la app está abierta. El manifiesto de la entrega registra el estado real de la firma Authenticode; una candidata sin certificado puede mostrar advertencias de Windows. [Compilación, datos y pruebas pendientes](docs/Windows.md).

Aplicación local para organizar registros mediante plantillas, campos, clasificaciones y reglas. Funciona como un HTML con JavaScript integrado, guarda los datos en IndexedDB y permite importar y exportar JSON.

**Motor y APK de esta entrega: 1.4.0 RC 8 · revisión 35; contenedor Windows: 1.4.35.** [Ejecución Windows verificada](https://github.com/KathWare/WorkSpace/actions/runs/52433387284): dieciocho suites, compilación y diez archivos publicados/descargados con hashes correctos. [Resultados y límites](docs/Testing-rev35.md). Son candidatas de publicación. La validación con NVDA y la revisión de uso real siguen pendientes.

## Revisión 25: secciones y consultas

El selector superior elige la sección (plantilla en el motor). Al elegirla se muestran sus elementos. El campo común permite buscar, guardar un borrador en la sección, enviar una consulta a la IA o guardarla como solicitud pendiente. Las solicitudes conservan su historial y pueden archivarse o volver a pendientes. La IA es opcional.

El código de registro es de solo lectura y se oculta por defecto. Las notas Markdown de cada elemento se editan individualmente. El proyecto Android usa el mismo HTML; la firma privada se configura fuera del código y la identificación pública de Dropbox viene incluida en la distribución. Consultá [Android](docs/Android.md).

## Acceso rápido

- [WorkSpace.html](WorkSpace.html?raw=true): aplicación autónoma 1.4.0 RC 8 (revisión 35); reemplazá el HTML anterior en la misma ubicación y abrilo con el mismo navegador y perfil.
- [workspace-demo.json](examples/workspace-demo.json?raw=true): ejemplo ficticio para importar.
- [Esquema del motor](engine-schema.json): tipos de registros y tipos de campo, sin plantillas ni reglas.
- [Manual](docs/Manual.md) · [Pruebas y pendientes](docs/README.md) · [Historial](version.md).

## Consultas, aprendizaje y modo de desarrollo

La entrada **Consultar o pedir un cambio** acepta instrucciones en lenguaje natural. Las búsquedas sencillas y las agrupaciones se calculan localmente. Para otros pedidos, revisá el contexto y autorizá el envío al proveedor de IA. Las reglas autorizadas se incluyen en SQL y los cambios se validan y confirman antes de guardarse.

Las solicitudes a la IA se registran como elementos de **Aprendizaje de IA** en la base local: consulta, respuesta Markdown, fecha y acción. El backup completo puede incluir información privada. El diario no entrena automáticamente al proveedor.

En **Configuración → Modo de uso y guardado → Desarrollador** podés mostrar los editores SQL y explorar las tablas. Las tablas visuales siguen disponibles. Las plantillas y reglas de negocio son datos del usuario; podés importarlas y exportarlas.

## Empezar

1. Descargá el repositorio y abrí [WorkSpace.html](WorkSpace.html) con Chrome o Edge, o serví la carpeta con un servidor estático local.
2. En un perfil nuevo, Workspace empieza sin plantillas ni reglas. Creá tus propias plantillas o importá un JSON de definiciones. Opcionalmente, importá [workspace-demo.json](examples/workspace-demo.json) para probar una colección ficticia, una regla manual y tres registros de ejemplo. Los ejemplos no se instalan automáticamente.
3. Elegí una sección; probá búsqueda, filtros y notas. Los modos Completo y Desarrollador permiten administrar tipos y estructuras.
4. Seleccioná filas y abrí Acciones en lote para mover o duplicar registros entre plantillas. Las reglas copiadas quedan desactivadas hasta su revisión.
5. Exportá una copia desde la aplicación para conservar tus cambios.

## Documentación

- [Manual de uso y reglas](docs/Manual.md), con guía SQL y simulador integrado en la aplicación.
- [Contrato del motor](docs/Engine-Contract.md): formato JSON, expresiones y compatibilidad.
- [Guía para asistentes de IA](docs/AI-Guide.md): creación y revisión de configuraciones.
- [Contribuir](CONTRIBUTING.md) · [Seguridad](SECURITY.md) · [Instrucciones para agentes](AGENTS.md).
- [Esquema del motor](engine-schema.json), sin configuraciones personales.
- [Pruebas de la RC 1](docs/RC-1.4.0-pruebas.md).
- [Historial de versiones](version.md).
- [Seguimiento de pendientes](docs/Pendientes.md).

## Desarrollo

El HTML es autocontenido y no necesita compilarse. Las pruebas requieren Node.js 20.19 o posterior:

```sh
cd tests
npm ci --ignore-scripts
npm test
```

Las suites usan jsdom y fake-indexeddb con datos sintéticos. Cubren persistencia, filtros, importación, formularios, lotes y reglas manuales.

## Borradores

Abrí **Borradores** junto a Guardar backup JSON. El foco va al mensaje y se recupera el último borrador modificado. Usá Shift + Tab para ponerle título. Para escribir otro mensaje, elegí **Nuevo borrador**.

- Se guarda cada cambio en el almacenamiento local del navegador. No se envía texto a terceros. **Copiar texto** conserva el mensaje en el editor.
- **Guardar versión** protege el contenido actual para el siguiente cambio. Se conservan hasta 20 versiones anteriores por borrador. También se crean puntos de recuperación al cambiar de campo, cortar, pegar, reemplazar y durante la escritura prolongada.
- Si cortaste el texto y perdiste el portapapeles, abrí **Historial de versiones**, elegí la versión, revisá la vista previa y pulsá **Restaurar versión**.
- **Descargar .md** guarda solo el cuerpo del mensaje. El título se usa para el nombre del archivo. Escape cierra el diálogo y devuelve el foco al botón.
- Los borradores quedan fuera del backup JSON de tareas. Están en localStorage sin cifrado, vinculados al perfil y al origen del navegador. Si abrís un HTML local conservá su nombre y ruta. Borrar los datos del sitio o cerrar una sesión privada puede eliminarlos. Si falla el guardado, descargá el texto antes de salir.

## Datos y licencias

Los datos del navegador no se sincronizan con GitHub. Los ejemplos del repositorio son ficticios. Las licencias se describen en [LICENSE.md](LICENSE.md).

Autora: Katherine Vargas · [KathWare](https://kathware.com.ar) · [Portal de proyectos](https://kathware.github.io/).


## Reglas portables y privacidad

El motor público no instala plantillas, campos personalizados, clasificaciones ni reglas. Las definiciones que creás o importás se guardan localmente. Las instalaciones existentes conservan sus definiciones guardadas; actualizar el HTML no las elimina.

En **Configuración → Importar y exportar Workspace**:

- **Todas las reglas** descarga un JSON de reglas, sin elementos, plantillas, sesiones ni configuración del navegador.
- **Reglas seleccionadas** exporta las reglas que marcaste en la tabla Reglas y las reglas de las cuales dependen.
- **Reglas y estructura** incluye el esquema de tus plantillas y sus reglas, sin elementos.
- **Importar archivo JSON de Workspace** analiza un archivo de reglas y sus dependencias antes de agregarlas o actualizarlas por UID. Si faltan plantillas o campos de destino, importá primero la estructura. La importación no ejecuta las reglas y no reemplaza los elementos.

Usá **Guardar backup JSON** para un traslado de toda tu instalación. No incluyas esos backups ni JSON de reglas con parámetros privados en un repositorio público. CSV y Markdown se destinan al intercambio de elementos; las reglas requieren JSON.



## Tu workspace.json

Abrí **Configuración → Importar y exportar Workspace → Importar archivos**. Seleccioná tu archivo y revisá la importación. **Agregar o actualizar reglas y estructura** conserva los elementos existentes. El archivo se guarda en el navegador después de confirmar; al editarlo fuera de Workspace, volvé a importarlo para aplicar los cambios.

Para guardar tu configuración, abrí **Configuración → Importar y exportar Workspace → Guardar mi workspace.json (reglas y estructura)**. Este archivo incluye plantillas, campos, clasificaciones y reglas, sin elementos ni sesiones. Revisá su contenido antes de compartirlo: las reglas pueden contener valores privados. El HTML es el mismo para todas las instalaciones y no descarga configuraciones privadas.

## Desarrollar reglas con ayuda de IA

La aplicación funciona localmente sin IA. Para crear configuraciones con un asistente externo, compartí el [contrato](docs/Engine-Contract.md) y un ejemplo ficticio junto con el objetivo. Pedí un borrador deshabilitado, revisalo en el editor y simulalo antes de habilitarlo. La [guía para IA](docs/AI-Guide.md) incluye una instrucción reutilizable.

En RC 8, **Asistente de IA** propone planes de cambios sobre definiciones, elementos y preferencias. Revisá y validá antes de aplicar. La bóveda opcional cifra las claves localmente y las excluye de las exportaciones. La aplicación funciona sin IA.

El asistente permite analizar archivos JSON, CSV y Markdown de hasta 256 MiB localmente, proponer correspondencias y revisar filas antes de importar. Consultá la [guía para IA](docs/AI-Guide.md).

## IA integrada

La aplicación funciona sin IA. Desde la barra superior, los borradores o las acciones en lote podés preparar pedidos, adjuntar archivos y consultar registros. La clave desbloqueada se conserva en memoria mientras la página está abierta; su bóveda cifrada es opcional. Los cambios requieren revisión y confirmación. [Guía de IA](docs/AI-Guide.md).

La revisión 21 permite validar propuestas en tablas por plantilla y actualizar registros por coincidencia local desde CSV. El SQL admite `INSERT INTO TEMPLATE … SELECT …`. Consultá el [manual](docs/Manual.md) y la [guía de IA](docs/AI-Guide.md).


## Revisión 19

La importación combina registros por identidad y muestra las acciones antes de guardar. Los calendarios son opcionales. Las plantillas y reglas se administran desde Configuración; las definiciones de negocio se importan por separado.

Dropbox requiere que quien distribuya la app registre una aplicación en Dropbox. La clave pública se configura al distribuir Workspace; cada persona autoriza su propia cuenta. La distribución oficial utiliza código de autorización con PKCE, sin asumir una URL de retorno para cada ubicación del HTML. La persona autoriza su cuenta una vez por dispositivo y guarda la configuración.

## Android y conexiones

Consultá [la guía de Android](docs/Android.md) para configurar la firma permanente, guardar claves de IA con Android Keystore y conectar Dropbox. La firma y la clave de aplicación de Dropbox se configuran al distribuir el APK.

Para recordar claves en un navegador, consultá [la guía del navegador](docs/Browser.md).

Los binarios de entregas anteriores se conservan por commit. El nombre de descarga es fijo; la revisión y los hashes constan en el manifiesto.
