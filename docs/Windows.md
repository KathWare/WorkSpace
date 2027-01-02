# WorkSpace en Windows

Descargá [WorkSpace.exe](https://github.com/KathWare/WorkSpace/releases/download/v1.6.0-work.48/WorkSpace.exe) o [WorkSpace.msi](https://github.com/KathWare/WorkSpace/releases/download/v1.6.0-work.48/WorkSpace.msi). El EXE instala para la persona actual y el MSI ofrece otra forma de distribución. No necesitás instalar Rust, Visual Studio ni Node.js para usar la app.

El contenedor Tauri 2 utiliza WebView2 y el mismo WorkSpace.html que Android y navegador. El motor es 1.6.0-work.48 y el contenedor es 1.6.48, manteniendo la secuencia por build de las candidatas. Mantiene com.kathware.workspace.windows, el origen https://tauri.localhost y el upgradeCode C2434529-94D6-4BD5-A728-D923F3387794. No cambiar estos valores al actualizar: identifican la instalación y su perfil de datos.

Los instaladores actuales no tienen certificado Authenticode de confianza y Windows puede mostrar editor desconocido o SmartScreen. Se publica el estado real de firma en el manifiesto de cada entrega. [Última release](https://github.com/KathWare/WorkSpace/releases/latest).

## Uso

Configuración tiene ocho apartados con encabezados y navegación. Las claves y la cuenta Dropbox se recuerdan en el perfil local sin contraseña adicional de bóveda. El backup usa el selector de documentos de Windows. La autorización Dropbox se abre en el navegador del sistema y se completa con el código y Guardar configuración.

Los avisos Windows requieren mantener WorkSpace abierta. La base de la app y la del navegador están separadas; usá sincronización o backup para trasladar datos. [Manual](Manual.md) · [APIs](API-Setup.md).

El puente guarda PDF mediante bytes base64 decodificados y paquetes propios como contenido UTF-8, conservando cancelación y límites. No cambia la ubicación recordada del backup cuando se exporta otro documento. [Documentos](PDF-Markdown.md) · [Paquetes](Portable-Packages.md).

## Compilar y publicar

El proyecto está en desktop-project. npm run web:prepare copia el HTML sin modificarlo y genera el puente nativo y su manifiesto de origen. El número interno WORKSPACE_BUILD conserva la secuencia de empaquetado; para una versión estable, la versión Tauri coincide con la pública del motor.

GitHub Actions ejecuta las pruebas y la acción oficial de Tauri sobre un runner Windows, verifica hashes y genera EXE/MSI. Los nombres de descarga son WorkSpace.exe y WorkSpace.msi; el tag identifica la versión. El campo status del manifiesto de entrega distingue stable de testing y determina si la release se publica como estable o prerelease. Una estable se marca como latest después de publicar todos sus archivos.

La firma Windows usa los secretos opcionales WORKSPACE_WINDOWS_PFX_BASE64 y WORKSPACE_WINDOWS_PFX_PASSWORD. Si falta el certificado, se registra NotSigned; si se espera firma y no resulta válida, el flujo falla. El material de firma no se publica.

Los manifiestos [Windows](../releases/windows-manifest.json) y [origen](../releases/windows-source.json), el commit, Cargo.lock y SHA256SUMS forman parte de la evidencia. La entrega exige un HTML idéntico al del APK. [Pruebas de la estable](Testing-1.5.0.md).

La compilación automatizada no sustituye las pruebas físicas de actualización, NVDA, notificaciones y conexiones. El historial de entregas se conserva en [version.md](../version.md).

## Evidencia de las compilaciones

La candidata requiere que finalice el flujo conjunto de GitHub Actions y se verifiquen los cuatro archivos, el certificado Android, el HTML idéntico y los manifiestos. La ejecución se registra en [Pruebas de la candidata](Testing-1.6.0-work.48.md) una vez concluida. Los manifiestos nativos del repositorio conservan los resultados anteriores hasta incorporar los artefactos nuevos, sin inventar hashes de compilación.

El [diagnóstico local](Diagnostics.md) conserva su base por el mismo origen de la app. El campo de solicitud solo se limpia al iniciar otra sesión, editarlo o pedirlo explícitamente; comprobar el foco y los anuncios con NVDA forma parte de la batería manual.

## Asistente digital (candidata)

La candidata incluye agenda local, vistas y bandeja de captura de texto/archivos. Los recordatorios se procesan con la app abierta o al reabrir, no garantiza segundo plano. Validar con NVDA/JAWS. [Agenda](Assistant-Agenda.md).

## Interfaz candidata work.48

Catálogo de secciones con cantidades, siete tipos siempre accesibles, filtros/lote por campos elegidos y conversación con una acción Enviar y un adjunto. KSQL 0.1 comparte el motor, identidades y validación. El texto compartido Android llega como adjunto para revisar; no crea registros automáticamente. Confirmá la compilación y sus hashes en Releases. Pruebas con NVDA/Ferda físicos y actualización real sobre la instalación anterior pendientes.

Compilación conjunta verificada: [ejecución de GitHub Actions](https://github.com/KathWare/WorkSpace/actions/runs/53244704799), código `1cfc7c22acff5036c91ddca0d788f413fc137c6a`. EXE y MSI 1.6.48 publicados, ambos con estado Authenticode `NotSigned`. Motor HTML SHA-256 `e8b1adee6be0db9cffec85c59c80f24c16bb597398d8409696306f47bc699913`, coincidente con Android y navegador. [Archivos y manifiestos](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-work.48). La prueba física con NVDA/JAWS continúa pendiente.
