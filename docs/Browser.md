# WorkSpace en el navegador

Descargá el HTML desde [GitHub Releases](https://github.com/KathWare/WorkSpace/releases/latest/download/WorkSpace.html) y abrilo con Chrome o Edge. También puede servirse desde un origen HTTPS. Conservá el mismo nombre, ruta u origen y perfil al actualizar para recuperar la base y las preferencias.

Las opciones están en Configuración, agrupadas por General, Sincronización, Accesibilidad y apariencia, Notificaciones, APIs de IA, Editor SQL, Modo desarrollador y Backup JSON e intercambio. Los enlaces llevan el foco a sus encabezados. [Manual completo](Manual.md).

## Claves y conexiones

Guardar configuración conserva las claves de IA y la autorización Dropbox en el perfil del navegador sin una contraseña adicional. Se mantiene el cifrado local automático con una clave no exportable en IndexedDB; no se agregan secretos al backup. Otro navegador, perfil, origen o sesión privada no comparte ese almacén. Si el entorno no ofrece el almacenamiento seguro necesario, se informa el fallo y no se guarda la clave como texto plano.

Dropbox incluye su identificación pública en el HTML. El código de autorización con PKCE permite conectar sin registrar una URL de retorno para cada ubicación del archivo. El enlace de autorización permanece visible en Configurar Dropbox. [APIs y permisos](API-Setup.md).

## Backup y avisos

Con File System Access disponible se recuerda el archivo elegido en IndexedDB y se comprueba el permiso al guardar. La API muestra el nombre, no la ruta absoluta del equipo. Cambiar el destino solo lo reemplaza después de una escritura correcta; olvidarlo no borra el archivo ni su fecha.

Si el navegador no dispone de esa API se prepara una descarga y se informa su fecha separada de la de una escritura confirmada. JSONL y las copias previas a importar no cambian el destino de backup principal.

Los avisos del navegador y la sincronización automática requieren mantener la página abierta. Las sesiones, registros, borradores locales y adjuntos tienen el alcance que describe el manual. Borrar los datos del sitio puede eliminar el almacenamiento local.
