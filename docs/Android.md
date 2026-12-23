# Android: firma y conexiones

## Firma de actualizaciones

Android exige el mismo identificador de aplicación y certificado para actualizar una instalación. El código de versión debe aumentar. Las revisiones 18 y 19 se firmaron con claves de depuración diferentes. La primera instalación firmada con la nueva clave requerirá desinstalar la revisión 19. Exportá el backup antes de hacerlo.

El flujo privado de publicación requiere un secreto de repositorio de GitHub Actions llamado `WORKSPACE_SIGNING_PASSWORD` (al menos 16 caracteres). Elegí una contraseña aleatoria en tu gestor de contraseñas y guardala allí. En GitHub: Settings → Secrets and variables → Actions → New repository secret. No publiques la contraseña ni la agregues al HTML.

Con el secreto configurado, ejecutá nuevamente el flujo de Android. En el primer uso genera una clave de firma y guarda el archivo PKCS#12 cifrado en la rama privada `workspace-signing-key`. Las compilaciones posteriores reutilizan esa misma clave. El flujo necesita permiso de escritura de contenidos para crear la rama. Conservá una copia segura del archivo cifrado y la contraseña; no borres ni reemplaces la rama. Si perdés la clave, no podrás actualizar instalaciones firmadas con ella.

No publiques esa rama ni el secreto. El motor HTML público no contiene material de firma.

## Claves de IA en Android

En el asistente, abrí Proveedor y clave de IA → Clave guardada en Android. Ingresá la clave y elegí Guardar clave en este dispositivo. Workspace la recupera al abrir el asistente. Podés eliminarla en el mismo menú. Android cifra el valor con una clave de Android Keystore; el valor no se incluye en exportaciones. Al desinstalar se pierde el almacenamiento local. En el navegador sigue disponible la bóveda con contraseña.

## Dropbox

Quien distribuye Workspace registra una aplicación en la consola de Dropbox, elige Scoped access y App folder, y habilita los permisos de archivos necesarios para leer y escribir el backup. Copia el App key público. Para el flujo Android se configura como variable de repositorio `WORKSPACE_DROPBOX_APP_KEY` en Settings → Secrets and variables → Actions → Variables. Volvé a ejecutar la compilación después de configurarla. Nunca ingreses el App secret en Workspace.

En la app: Configuración → Conexiones y APIs → Sincronización con Dropbox → Conectar cuenta de Dropbox. Iniciá sesión y autorizá los permisos. En Android la versión actual pide copiar el código de autorización mostrado por Dropbox y pegarlo en Workspace; luego elegí Completar conexión. Si activaste Recordar conexión, se guarda cifrada en el dispositivo. Podés enviar o descargar y revisar el backup desde esa sección. Si Dropbox limita la app a cuentas de desarrollo, el propietario debe solicitar acceso de producción para otros usuarios.

La autorización en un sitio HTTPS usa una URL de retorno exacta que debe registrarse en Dropbox. Una distribución web puede definir `globalThis.WS_DROPBOX_APP_KEY` con el App key público.
