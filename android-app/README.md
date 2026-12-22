# KathWare Workspace para Android

Este proyecto usa Capacitor para empaquetar el mismo motor de `WorkSpace.html`. El script `scripts/prepare-web.mjs` copia el HTML al directorio `www` como `index.html`. No se mantiene una segunda copia del motor.

## Generar un APK en GitHub

Los cambios en el HTML o en `android-app` disparan la compilación en `main` y `android-capacitor`. En **Actions → Workspace Android APK**, abrí la ejecución y descargá el artefacto **kathware-workspace-debug-apk**. Una vez incorporado el workflow a la rama predeterminada, también podés elegir **Run workflow** para iniciarlo manualmente.

El APK es de depuración. Para distribuir una versión de producción hay que configurar firma, versión y publicación por separado.

## Desarrollo local

Requiere Node.js 24, JDK 21, Android SDK con plataforma 36 y las herramientas de compilación de Android. Desde `android-app`:

```sh
npm ci
npm run android:sync
cd android
bash gradlew assembleDebug
```

El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`. Android Studio es opcional para editar el código; el SDK y Gradle siguen siendo necesarios para compilar.

## Datos y accesibilidad

La app usa WebView. Sus datos locales son independientes de los del navegador: exportá el backup JSON desde Workspace e importalo en Android. Las claves de IA deben configurarse en la app. Revisar en un dispositivo real la persistencia, TalkBack, los diálogos, los archivos y las solicitudes de IA antes de publicar.
