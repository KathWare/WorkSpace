# Android: compilación y conexiones

El contenedor Capacitor usa el mismo WorkSpace.html. El identificador de aplicación es
`com.kathware.workspace` y el código de versión es 25. Para actualizar una
instalación existente deben coincidir el identificador y el certificado de firma.
El proyecto de la rama android-capacitor usaba ese identificador. Si la instalación anterior usa otra identidad o certificado, esta APK no la actualizará. Las APK de depuración anteriores pueden tener una firma distinta.

## GitHub Actions

El flujo `.github/workflows/android-release.yml` se ejecuta manualmente desde Actions. Usa WorkSpace.html y android-project/ de este repositorio.

Configuración de Actions:

- Variable `WORKSPACE_DROPBOX_APP_KEY`: App key público de Dropbox.
- Secreto `WORKSPACE_SIGNING_PASSWORD`: contraseña del almacén de firma.
- Secreto `WORKSPACE_SIGNING_KEYSTORE_B64`: archivo PKCS#12 de firma codificado en Base64. Debe contener el alias `workspace`, con la misma contraseña para el almacén y la clave.

Usá el almacén de firma persistente de las versiones anteriores si querés actualizarlas.
Si todavía no existe, generá uno una sola vez con keytool, usando la contraseña del
gestor. Guardá el archivo y una copia de seguridad en un lugar privado. No subas
el archivo al repositorio ni lo incluyas en exportaciones de Workspace.

En Windows, para generar uno nuevo si no hay una firma previa:

    keytool -genkeypair -alias workspace -keyalg RSA -keysize 4096 -validity 10000 -storetype PKCS12 -keystore workspace.p12

Para copiar su contenido codificado directamente al portapapeles:

    [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path .\workspace.p12))) | Set-Clipboard

Pegalo como valor del secreto de Actions y limpiá el portapapeles después. No lo
pegues en el chat. El flujo necesita ambos secretos; la contraseña sola no contiene
la clave privada.

## Compilar localmente

Requiere Node 24, JDK 21, Android SDK 36 y Gradle descargable. Desde
android-project, ejecutá npm ci, npm run android:sync y
python scripts/configure-release.py. Definí WORKSPACE_DROPBOX_APP_KEY como variable
de entorno antes de configurar. Para firmar, definí WORKSPACE_SIGNING_FILE con la ruta
del almacén y WORKSPACE_SIGNING_PASSWORD con su contraseña. Luego ejecutá
gradlew assembleRelease desde android/. La salida está en
android/app/build/outputs/apk/release/app-release.apk.

## Dropbox

En Android, la autorización se abre en el navegador del sistema. Copiá el código
que muestra Dropbox y completá la conexión desde Workspace. En el HTML web,
configurá una URL HTTPS de retorno exacta en Dropbox para el regreso automático;
en un archivo local se usa el código de autorización cuando el navegador lo permite.
Cada instalación autoriza su propia cuenta. Los datos de conexión se guardan
mediante Android Keystore o la bóveda web opcional. La sincronización detiene
la subida si detecta un conflicto de versiones.
