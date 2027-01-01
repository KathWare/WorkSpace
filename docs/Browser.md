# WorkSpace en el navegador

La estable multiplataforma sigue en GitHub Releases. El [HTML de prueba actual](../WorkSpace.html) se entrega también como archivo en la conversación para reemplazar la copia local. Descargá el HTML estable desde [GitHub Releases](https://github.com/KathWare/WorkSpace/releases/latest/download/WorkSpace.html) y abrilo con Chrome o Edge. También puede servirse desde un origen HTTPS. Conservá el mismo nombre, ruta u origen y perfil al actualizar para recuperar la base y las preferencias.

Las opciones están en Configuración, agrupadas por General, Sincronización, Accesibilidad y apariencia, Notificaciones, APIs de IA, Editor SQL, Modo desarrollador y Backup JSON e intercambio. Los enlaces llevan el foco a sus encabezados. [Manual completo](Manual.md).

## Claves y conexiones

Guardar configuración conserva las claves de IA y la autorización Dropbox en el perfil del navegador sin una contraseña adicional. Se mantiene el cifrado local automático con una clave no exportable en IndexedDB; no se agregan secretos al backup. Otro navegador, perfil, origen o sesión privada no comparte ese almacén. Si el entorno no ofrece el almacenamiento seguro necesario, se informa el fallo y no se guarda la clave como texto plano.

Dropbox incluye su identificación pública en el HTML. El código de autorización con PKCE permite conectar sin registrar una URL de retorno para cada ubicación del archivo. El enlace de autorización permanece visible en Configurar Dropbox. [APIs y permisos](API-Setup.md).

## Backup y avisos

Con File System Access disponible se recuerda el archivo elegido en IndexedDB y se comprueba el permiso al guardar. La API muestra el nombre, no la ruta absoluta del equipo. Cambiar el destino solo lo reemplaza después de una escritura correcta; olvidarlo no borra el archivo ni su fecha.

Si el navegador no dispone de esa API se prepara una descarga y se informa su fecha separada de la de una escritura confirmada. JSONL y las copias previas a importar no cambian el destino de backup principal.

Los avisos del navegador y la sincronización automática requieren mantener la página abierta. Las sesiones, registros, borradores locales y adjuntos tienen el alcance que describe el manual. Borrar los datos del sitio puede eliminar el almacenamiento local.

## Contexto de IA

Se pueden compartir todos los elementos de una sección con sus reglas, un conjunto elegido o toda la base, sin un tope de cien registros ni recortes silenciosos de valores. La app muestra el tamaño y bloquea envíos demasiado grandes. [Opciones y ejemplo Jira](Manual.md#elegir-qué-compartir-con-la-ia). La candidata conjunta actual también genera APK, EXE y MSI con el mismo motor; consultá las pruebas y la release enlazadas en el README.

## SQL uniforme

Las herramientas de desarrollo ofrecen Ver y editar SQL desde cada fila de cualquier tipo y un selector de registros dentro del editor SQL de la base. La activación de reglas y su ejecución manual se preparan por separado, con validación y aprobación. [Guía y ejemplo](SQL-Records.md).

## Sesión y diagnóstico

El cuadro de solicitud se conserva durante la sesión y tiene una acción de limpiar explícita. El diario Debug permanece en el perfil del navegador, separado del backup sincronizado. [Diagnóstico e intercambio](Diagnostics.md).

## Asistente digital (candidata)

La candidata incluye agenda local, vistas SQL proyectadas y bandeja para pegar texto/abrir archivos. El navegador no ejecuta agenda con la pestaña cerrada. [Arquitectura](Assistant-Architecture.md).
