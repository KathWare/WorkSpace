# WorkSpace en Android

La candidata work.48 compilada y verificada usa el mismo HTML que navegador y Windows. Descargá [WorkSpace.apk](https://github.com/KathWare/WorkSpace/releases/download/v1.6.0-work.48/WorkSpace.apk) e instalala sobre la versión anterior para conservar la base y las conexiones. El paquete mantiene com.kathware.workspace.clean y el certificado persistente. El motor es 1.6.0-work.48 y el versionCode interno es 48.

Configuración reúne los apartados de uso, sincronización, accesibilidad, avisos, APIs, SQL, desarrollo y backup. Las claves se guardan mediante Android Keystore sin contraseña adicional de bóveda. El cambio conserva las claves ya recordadas y la cuenta Dropbox conectada. [Manual](Manual.md) · [APIs y permisos](API-Setup.md).

El backup local usa el selector de documentos del sistema; no solicita acceso general a todos los archivos. Dropbox puede sincronizar mientras la app esté abierta. Los avisos nativos se configuran por sección, campo de fecha y anticipación; Android puede retrasarlos. Comprobá permisos del sistema y su lectura con tu lector de pantalla.

El selector nativo también guarda PDF binario y paquetes .kwbackup/.kwrules. La clave opcional del backup se recuerda en un slot separado de Keystore; no reintroduce una contraseña para las APIs de IA. [PDF/Markdown](PDF-Markdown.md) · [Paquetes](Portable-Packages.md).

## Compilación

El proyecto está en android-project y copia WorkSpace.html sin modificarlo. Requiere Node 24, JDK 21, Android SDK 36 y Gradle compatible. Desde android-project:

```sh
npm ci
npm run android:sync
python3 scripts/configure-release.py
```

La variable WORKSPACE_DROPBOX_APP_KEY contiene solo la identificación pública de la app Dropbox. Para firmar se usan WORKSPACE_SIGNING_FILE y WORKSPACE_SIGNING_PASSWORD con el almacén persistente y el alias workspace. Luego se ejecuta assembleRelease desde android/. No generar otro certificado para una actualización ni publicar el material de firma.

La entrega conjunta usa .github/workflows/windows-release.yml: primero verifica la firma persistente y compila Android, después entrega su APK/manifiesto al trabajo Windows. scripts/manifest-android.py verifica certificado, identidad, versión y bytes HTML antes de publicar. El flujo manual .github/workflows/android-release.yml utiliza las variables y secretos configurados en Actions: WORKSPACE_DROPBOX_APP_KEY, WORKSPACE_SIGNING_KEYSTORE_B64 y WORKSPACE_SIGNING_PASSWORD. La contraseña sola no contiene el almacén. Verificá apksigner, identidad, versionCode e igualdad del HTML antes de entregar.

[Manifiesto y hashes](../releases/manifest.json) · [Pruebas de la candidata](Testing-1.6.0-work.48.md) · [Proceso de publicación](Release-Process.md). Las comprobaciones del paquete no sustituyen las pruebas físicas con Ferda u otros lectores.

El [diagnóstico local](Diagnostics.md) y la conservación del texto de solicitud usan el mismo motor HTML; no requieren permisos de archivos adicionales. La fluidez y los anuncios con Ferda/TalkBack requieren prueba en el dispositivo.

## Asistente digital (candidata)

La candidata incluye recepción de texto y enlaces por Compartir mediante traspaso temporal; no adjuntos ni recepción persistente. Validar con Ferda/TalkBack y confirmar permisos/avisos. [Captura](Connectors-Capture.md).

## Interfaz candidata work.48

Catálogo de secciones con cantidades, siete tipos siempre accesibles, filtros/lote por campos elegidos y conversación con una acción Enviar y un adjunto. KSQL 0.1 comparte el motor, identidades y validación. El texto compartido Android llega como adjunto para revisar; no crea registros automáticamente. Confirmá la compilación y sus hashes en Releases. Pruebas con NVDA/Ferda físicos y actualización real sobre la instalación anterior pendientes.

Compilación conjunta verificada: [ejecución de GitHub Actions](https://github.com/KathWare/WorkSpace/actions/runs/53244704799), código `1cfc7c22acff5036c91ddca0d788f413fc137c6a`. APK code 48 con el mismo certificado persistente. El HTML extraído de la APK coincide byte por byte con el del repositorio. [Entrega y hashes](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-work.48). La prueba con lector de pantalla físico continúa pendiente.
