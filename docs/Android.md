# Android: compilación y conexiones

La revisión vigente es **1.4.0 RC 8 · revisión 35**, con versionCode **35**. La revisión 35 reconoce permisos ausentes en errores de texto/JSON y solicita lectura y escritura explícitamente. La comparación verifica el HTML byte por byte y conserva la firma persistente. [Resultados nativos](Testing-rev35.md).
La APK de prueba distribuida desde la revisión 26 usa
`com.kathware.workspace.clean`; la revisión 35 conserva ese identificador y su
certificado. Para actualizar una instalación deben coincidir ambas identidades.
El appId histórico de Capacitor y los paquetes de desarrollo históricos no
sustituyen la comprobación del manifiesto de la APK distribuida.

- [APK de la revisión 35](../releases/WorkSpace.apk?raw=true).
- [Versiones y hashes de la entrega](../releases/manifest.json).
- [Pruebas de esta revisión](Testing-rev35.md) · [GitHub Releases](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev35).

Instalá la APK nueva sobre la anterior. Conservá el origen WebView, IndexedDB y
el almacén seguro para recuperar los datos y conexiones. Verificá la actualización
en el dispositivo; las comprobaciones del paquete no reemplazan la prueba con Ferda en el dispositivo de Katherine ni otras pruebas con TalkBack.

Para una autorización antigua sin lectura, habilitá los permisos en la app registrada y volvé a conectar la cuenta una vez por dispositivo. [Permisos y diagnóstico](Dropbox-rev35.md).

## GitHub Actions

El flujo `.github/workflows/android-release.yml` se ejecuta manualmente desde Actions. Usa WorkSpace.html y android-project/ de este repositorio.

Configuración de Actions:

- Variable `WORKSPACE_DROPBOX_APP_KEY`: App key público de Dropbox.
- Secreto `WORKSPACE_SIGNING_PASSWORD`: contraseña del almacén de firma.
- Secreto `WORKSPACE_SIGNING_KEYSTORE_B64`: archivo PKCS#12 de firma codificado en Base64. Debe contener el alias `workspace`, con la misma contraseña para el almacén y la clave.

Usá el almacén de firma persistente de la distribución existente. Si falta su
archivo privado, recuperá el respaldo antes de compilar; no generes una firma nueva
para sustituirlo. Guardá el archivo y su copia de seguridad en un lugar privado.
No subas el almacén al repositorio ni lo incluyas en exportaciones de Workspace.

Solo para una distribución nueva sin instalaciones que deban actualizarse, en Windows:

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

La entrega 29 se compila con Gradle porque agrega el selector nativo de documentos.
El método saveDocument usa ACTION_CREATE_DOCUMENT para guardar un JSON en la ubicación elegida,
sin permisos de almacenamiento generales. Se verifica certificado, identidad e igualdad del HTML.

## Dropbox

En Configuración → Configurar Dropbox, elegí Conectar cuenta de Dropbox. La identificación pública ya viene incluida; no hay que crear una app ni ingresar su App key. La autorización se abre en el navegador del sistema. Pegá el código recibido y pulsá Guardar configuración. El permiso renovable se recuerda mediante Android Keystore; un fallo de red no elimina la conexión. Se conserva el intento PKCE durante quince minutos si se recarga la app.

El mismo Guardar configuración conserva las claves de IA y las preferencias de destino Local/Dropbox/Ambos y automático. Las credenciales permanecen fuera de los backups. Automático está dentro de Configuración y funciona mientras WorkSpace siga abierta. Los cambios compatibles se combinan con una base común; los conflictos reales requieren revisión. [Funcionamiento y diagnóstico](Dropbox-rev34.md).

## Guardado de la revisión 29

Guardar backup JSON y Sincronizar son acciones independientes. Local no sube a Dropbox; manual envía al pulsar Sincronizar; automático envía con la app abierta. La elección pertenece al dispositivo. El selector de documentos permite cancelar sin anunciar éxito. Instalá la revisión 29 sobre la anterior para conservar datos.
