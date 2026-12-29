# WorkSpace en Windows

Descargá [WorkSpace.exe](https://github.com/KathWare/WorkSpace/releases/latest/download/WorkSpace.exe) o [WorkSpace.msi](https://github.com/KathWare/WorkSpace/releases/latest/download/WorkSpace.msi). El EXE instala para la persona actual y el MSI ofrece otra forma de distribución. No necesitás instalar Rust, Visual Studio ni Node.js para usar la app.

El contenedor Tauri 2 utiliza WebView2 y el mismo WorkSpace.html que Android y navegador. La versión pública y del contenedor es 1.5.0. Mantiene com.kathware.workspace.windows, el origen https://tauri.localhost y el upgradeCode C2434529-94D6-4BD5-A728-D923F3387794. No cambiar estos valores al actualizar: identifican la instalación y su perfil de datos.

Los instaladores actuales no tienen certificado Authenticode de confianza y Windows puede mostrar editor desconocido o SmartScreen. Se publica el estado real de firma en el manifiesto de cada entrega. [Última release](https://github.com/KathWare/WorkSpace/releases/latest).

## Uso

Configuración tiene ocho apartados con encabezados y navegación. Las claves y la cuenta Dropbox se recuerdan en el perfil local sin contraseña adicional de bóveda. El backup usa el selector de documentos de Windows. La autorización Dropbox se abre en el navegador del sistema y se completa con el código y Guardar configuración.

Los avisos Windows requieren mantener WorkSpace abierta. La base de la app y la del navegador están separadas; usá sincronización o backup para trasladar datos. [Manual](Manual.md) · [APIs](API-Setup.md).

## Compilar y publicar

El proyecto está en desktop-project. npm run web:prepare copia el HTML sin modificarlo y genera el puente nativo y su manifiesto de origen. El número interno WORKSPACE_BUILD conserva la secuencia de empaquetado; para una versión estable, la versión Tauri coincide con la pública del motor.

GitHub Actions ejecuta las pruebas y la acción oficial de Tauri sobre un runner Windows, verifica hashes y genera EXE/MSI. Los nombres de descarga son WorkSpace.exe y WorkSpace.msi; el tag identifica la versión. El campo status del manifiesto de entrega distingue stable de testing y determina si la release se publica como estable o prerelease. Una estable se marca como latest después de publicar todos sus archivos.

La firma Windows usa los secretos opcionales WORKSPACE_WINDOWS_PFX_BASE64 y WORKSPACE_WINDOWS_PFX_PASSWORD. Si falta el certificado, se registra NotSigned; si se espera firma y no resulta válida, el flujo falla. El material de firma no se publica.

Los manifiestos [Windows](../releases/windows-manifest.json) y [origen](../releases/windows-source.json), el commit, Cargo.lock y SHA256SUMS forman parte de la evidencia. La entrega exige un HTML idéntico al del APK. [Pruebas de la estable](Testing-1.5.0.md).

La compilación automatizada no sustituye las pruebas físicas de actualización, NVDA, notificaciones y conexiones. El historial de entregas se conserva en [version.md](../version.md).

## Evidencia de la entrega vigente

La [ejecución 52442490104](https://github.com/KathWare/WorkSpace/actions/runs/52442490104) terminó correctamente y publicó [v1.5.0](https://github.com/KathWare/WorkSpace/releases/tag/v1.5.0) como estable y latest, con los cuatro formatos. Se descargaron y verificaron los diez archivos de la release; EXE y MSI informan NotSigned. Las sumas, tamaños, commit y diecinueve suites satisfactorias en el runner están en [Pruebas de la estable](Testing-1.5.0.md). Las entregas posteriores solo HTML para el trabajo conservan estos instaladores hasta una nueva compilación expresamente solicitada.
