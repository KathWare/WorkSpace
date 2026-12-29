# WorkSpace en Android

La entrega estable usa el mismo HTML que navegador y Windows. Descargá [WorkSpace.apk](https://github.com/KathWare/WorkSpace/releases/latest/download/WorkSpace.apk) e instalala sobre la versión anterior para conservar la base y las conexiones. El paquete mantiene com.kathware.workspace.clean y el certificado persistente. La versión pública es 1.5.0 y el versionCode interno es 36.

Configuración reúne los apartados de uso, sincronización, accesibilidad, avisos, APIs, SQL, desarrollo y backup. Las claves se guardan mediante Android Keystore sin contraseña adicional de bóveda. El cambio conserva las claves ya recordadas y la cuenta Dropbox conectada. [Manual](Manual.md) · [APIs y permisos](API-Setup.md).

El backup local usa el selector de documentos del sistema; no solicita acceso general a todos los archivos. Dropbox puede sincronizar mientras la app esté abierta. Los avisos nativos se configuran por sección, campo de fecha y anticipación; Android puede retrasarlos. Comprobá permisos del sistema y su lectura con tu lector de pantalla.

## Compilación

El proyecto está en android-project y copia WorkSpace.html sin modificarlo. Requiere Node 24, JDK 21, Android SDK 36 y Gradle compatible. Desde android-project:

```sh
npm ci
npm run android:sync
python3 scripts/configure-release.py
```

La variable WORKSPACE_DROPBOX_APP_KEY contiene solo la identificación pública de la app Dropbox. Para firmar se usan WORKSPACE_SIGNING_FILE y WORKSPACE_SIGNING_PASSWORD con el almacén persistente y el alias workspace. Luego se ejecuta assembleRelease desde android/. No generar otro certificado para una actualización ni publicar el material de firma.

El flujo manual .github/workflows/android-release.yml utiliza las variables y secretos configurados en Actions: WORKSPACE_DROPBOX_APP_KEY, WORKSPACE_SIGNING_KEYSTORE_B64 y WORKSPACE_SIGNING_PASSWORD. La contraseña sola no contiene el almacén. Verificá apksigner, identidad, versionCode e igualdad del HTML antes de entregar.

[Manifiesto y hashes](../releases/manifest.json) · [Pruebas de la estable](Testing-1.5.0.md) · [Proceso de publicación](Release-Process.md). Las comprobaciones del paquete no sustituyen las pruebas físicas con Ferda u otros lectores.
