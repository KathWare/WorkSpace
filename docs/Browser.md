## Revisión 31: perfiles y contrato visual/SQL

El editor visual cubre los valores estructurados; las herramientas SQL se habilitan por separado del perfil Básico/Enterprise. La IA propone SQL, la persona revisa una vista visual y los backups JSON se conservan como archivos de intercambio. Ver [Manual](Manual.md), [arquitectura y límites](Architecture-rev31.md) y [código comentado](Source-Map.md).

## Revisión 30: destino y fecha del backup local

**Guardar backup JSON** recuerda el archivo y su ubicación mediante `FileSystemFileHandle`, almacenado en IndexedDB. Al reabrir el mismo origen y perfil, recupera el destino; consulta el permiso de escritura al guardar y, si hace falta, pide volver a autorizarlo. La app muestra el nombre del archivo: la API no revela su ruta absoluta.

**Opciones del backup local** permite guardar en otro archivo u olvidar el recordado sin eliminarlo. La fecha y hora del último guardado se conservan en IndexedDB y en la clave local anterior, y solo se actualizan al terminar la escritura. Se recuperan tanto el destino como la fecha de las versiones previas. No se solicita permiso de archivos durante el arranque.

Sin esa API, se prepara una descarga y se informa su fecha por separado del guardado confirmado. Exportar JSONL o preparar un backup antes de una importación conserva el destino principal y la fecha de su último guardado. Ninguno de estos controles depende de Dropbox. Reemplazá el HTML en la ubicación anterior y mantené el navegador y perfil para recuperar las preferencias.

Referencias oficiales: [File System Access e IndexedDB](https://developer.chrome.com/docs/capabilities/web-apis/file-system-access) y [showSaveFilePicker](https://developer.mozilla.org/en-US/docs/Web/API/Window/showSaveFilePicker).

## Revisión 29

Guardar backup JSON funciona sin Dropbox. Elegí Solo local, Dropbox manual o automático en Configuración. El modo de uso se elige por separado. Las claves y conexiones no se incluyen en el JSON. El navegador usa showSaveFilePicker cuando está disponible y prepara una descarga en los demás casos.

# Workspace en el navegador

## Recordar claves de IA

En el asistente, abrí **Proveedor y clave de IA**, ingresá tu clave y desplegá **Recordar clave en este navegador**. Elegí **Guardar clave en este navegador**. Al abrir el asistente se recupera para ese proveedor. Podés eliminarla desde el mismo menú.

Workspace cifra la clave con AES-GCM y guarda una clave de cifrado no exportable en IndexedDB. El perfil del navegador conserva ambos. Código que se ejecute en el mismo sitio puede usar la clave; este modo tiene menos protección que Android Keystore. La bóveda con contraseña sigue disponible. Si el navegador no permite Web Crypto o IndexedDB, no se guarda en texto plano.

La información pertenece al origen y al perfil del navegador. Al cambiar de navegador, borrar datos del sitio o abrir un HTML local desde otra ubicación, puede ser necesario guardarla de nuevo. Las claves no se incluyen en los backups de Workspace.

## Dropbox

La persona que distribuye Workspace registra una app de Dropbox con acceso a su carpeta de aplicación y permisos de lectura y escritura de contenido. El App key es público; el App secret no se usa. En modo desarrollo se puede guardar el App key localmente desde Configuración → Conexiones y APIs → Sincronización con Dropbox → Configuración para desarrolladores.

Para distribuir un sitio HTTPS, definí `globalThis.WS_DROPBOX_APP_KEY` antes de iniciar el motor y registrá en Dropbox la URL exacta de retorno del sitio. Al elegir **Conectar cuenta de Dropbox**, la persona inicia sesión y autoriza. Puede optar por recordar la conexión en el navegador. Un HTML local usa el enlace de autorización y requiere pegar el código que muestra Dropbox.

Los datos de conexión se guardan fuera de las exportaciones. Desconectar elimina la copia local; también podés revocar el acceso desde Dropbox.
