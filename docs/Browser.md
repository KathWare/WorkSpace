## Revisión 35: permisos y errores de texto

La conexión solicita files.content.read y files.content.write. Los errores de permiso también se reconocen cuando Dropbox devuelve texto plano con HTTP 400. Un nuevo permiso habilitado en la consola requiere una autorización nueva por dispositivo. Un intento fallido conserva la sesión anterior, los datos y la fecha. [Detalles](Dropbox-rev35.md).

## Revisión 34: configuración y conexión recordada

Claves de IA, proveedor/modelo y Dropbox se configuran desde Configuración y se conservan con Guardar configuración. El HTML incluye la identificación pública Dropbox. Se autoriza la cuenta mediante código PKCE sin asignar una URL de retorno a la ubicación donde se abrió el HTML. El enlace queda visible dentro de Configurar Dropbox, fuera de las opciones de revisión. Se recuerda el permiso renovable en el perfil y un error de red no lo elimina. [Uso y límites](Dropbox-rev34.md).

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

En **Configuración → Conexiones y claves de IA**, elegí proveedor, ingresá tu clave y pulsá **Guardar configuración**. Se recupera para ese proveedor en el mismo perfil. Las opciones de eliminación y recuperación anterior están en el apartado avanzado.

Workspace cifra la clave con AES-GCM y guarda una clave de cifrado no exportable en IndexedDB. El perfil del navegador conserva ambos. Código que se ejecute en el mismo sitio puede usar la clave; este modo tiene menos protección que Android Keystore. La bóveda con contraseña sigue disponible. Si el navegador no permite Web Crypto o IndexedDB, no se guarda en texto plano.

La información pertenece al origen y al perfil del navegador. Al cambiar de navegador, borrar datos del sitio o abrir un HTML local desde otra ubicación, puede ser necesario guardarla de nuevo. Las claves no se incluyen en los backups de Workspace.

## Dropbox

La persona que distribuye Workspace registra una app de Dropbox con acceso a su carpeta de aplicación y permisos de lectura y escritura de contenido. El App key es público; el App secret no se usa. En modo desarrollo se puede guardar el App key localmente desde Configuración → Conexiones y APIs → Sincronización con Dropbox → Configuración para desarrolladores.

La distribución oficial ya incluye su identificación pública. Al elegir **Conectar cuenta de Dropbox**, abrí el enlace visible, iniciá sesión en Dropbox, autorizá WorkSpace y pegá el código recibido. Pulsá **Guardar configuración** para completarlo y recordar la conexión. El flujo es el mismo en HTTPS y HTML local; no se inventa una dirección de retorno registrada para una ubicación cualquiera. Un retorno pendiente creado por una versión anterior sigue pudiendo completarse.

Los datos de conexión se guardan fuera de las exportaciones. Desconectar elimina la copia local; también podés revocar el acceso desde Dropbox.
