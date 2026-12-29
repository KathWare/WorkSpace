# Pruebas y entrega de WorkSpace 1.5.0

29/12/2026. Primera estable solicitada por Katherine después de confirmar que la sincronización Dropbox Android funcionó. Se prepara sobre main 32c925b0a2177784747f1e72610f50f68f2388db. Conserva schemaVersion, base local, identidades y firma; no se reescribe el historial de las candidatas.

## Cobertura de la organización y las claves

La nueva suite stable.cjs usa datos ficticios, IndexedDB, HTTP y un almacén seguro simulados. Comprueba:

- Ocho apartados de Configuración con nombre y encabezado, enlaces que llevan el foco, un Guardar configuración al final y ausencia de controles de contraseña adicional.
- Sincronización en su apartado; backup, importación y exportación en el suyo; apariencia, APIs, modo desarrollador y editor SQL ubicados sin duplicar controles.
- SQL abierto desde Configuración, perfil independiente de las herramientas, opciones avanzadas visibles al activar desarrollo y registros conservados al cambiar perfil.
- Claves existentes recuperadas, claves de Gemini/OpenAI guardadas juntas y conexión Dropbox recordada. Las claves y tokens no aparecen en el backup ni se llaman proveedores de IA al guardar configuración.
- Datos, perfil y claves al reabrir el mismo perfil de Android simulado; clave recordada en navegador mediante cifrado local automático sin contraseña ni llamadas a un proveedor.

Las suites anteriores siguen verificando consentimiento y alcance de IA, SQL y campos, identidades, reglas, importación, backup local y sus fechas, combinación Dropbox, conflictos, red y permisos. Las aserciones de encabezado de importación/exportación se adaptan al nivel H4 bajo el apartado H3 de Backup; los títulos y etiquetas se conservan.

## Resultado local

Las diecinueve suites terminaron con código 0. Gradle assembleRelease terminó correctamente. apksigner y aapt verificaron firma, aplicación, versión y código de actualización. El HTML incluido en Android y el preparado para Tauri coinciden byte por byte con la raíz. La identificación pública Dropbox coincide entre HTML y APK.

Hay 1.523 comentarios en el HTML, todos con KWComment: 40 HTML, 143 CSS y 1.340 JavaScript. El mapa se regeneró desde los comentarios sintácticos y contiene 17 módulos y 1.006 funciones/manejadores comentados.

| Archivo | SHA-256 | Bytes |
| --- | --- | --- |
| WorkSpace.html | 9802668e0517e5755a3ff9a40b0bfe06c1c9920ea758177eb9052f063aaf35c4 | 1012082 |
| WorkSpace.apk | 9f403e5205cf0039c9044320f1cd21e50077f1a2719c6bdd2772a3e9e065eb91 | 3514891 |

Android: com.kathware.workspace.clean, versionName 1.5.0, versionCode 36 y certificado SHA-256 5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a. Windows: contenedor 1.5.0 con com.kathware.workspace.windows, https://tauri.localhost y upgradeCode persistentes. El número interno de compilación conserva la secuencia, separado del nombre público estable.

## Publicación Windows

La [ejecución Windows 52442490104](https://github.com/KathWare/WorkSpace/actions/runs/52442490104), job 162228714942, terminó correctamente sobre el commit 572ac69c6a73a95253094f592d6a5f0a9ed2f3bf. Las diecinueve suites también pasaron en Windows y Tauri generó EXE/MSI. La [release v1.5.0](https://github.com/KathWare/WorkSpace/releases/tag/v1.5.0) tiene nombre WorkSpace, draft false y prerelease false; releases/latest devuelve esta misma versión.

Se descargaron sus diez archivos y se contrastaron tamaños, SHA-256 y sumas publicadas: HTML, APK, EXE, MSI, manifest.json, windows-manifest.json, windows-source.json, SHA256SUMS.txt, Cargo.lock e iOS.md. HTML/APK coinciden con los archivos del código publicado; el HTML preparado para ambos contenedores es idéntico. Cargo.lock coincide con el usado por el runner. Los manifiestos Windows incorporados al repo son los producidos por esa ejecución.

| Instalador | SHA-256 | Bytes | Authenticode |
| --- | --- | --- | --- |
| WorkSpace.exe | 0324b63e154216a1317736559485877d153f0d01de25dd2b0edc4d9c1280938a | 2459488 | NotSigned |
| WorkSpace.msi | 8f6e67f07135920efc968512b0704b1b3b6bbc6cc50056d15b9dc0c4a5242333 | 3624960 | NotSigned |

signingExpected es false: no hay certificado Authenticode configurado. No se afirma una firma de editor de confianza. Los nombres de descarga siguen siendo WorkSpace.exe y WorkSpace.msi.

## Compatibilidad de claves y datos

Se mantiene el almacenamiento seguro nativo y el cifrado automático del navegador. Se retiran los controles y funciones de guardar/recuperar con una contraseña propia. Los blobs históricos de esas bóvedas no se borran automáticamente. Una clave guardada únicamente bajo ese método puede migrarse previamente con la candidata anterior: recuperar allí y usar Guardar configuración para recordarla en el almacén del dispositivo. También puede ingresarse nuevamente una clave del proveedor. La misma conservación se aplica a una conexión Dropbox que solo existiera en la bóveda anterior.

No se altera la identidad de los registros, numeración, referencias, respaldo remoto ni destino local al reorganizar los controles. El manual integrado se rehízo como guía actual, sin las cronologías anteriores. El README enlaza la estable mediante releases/latest y el historial queda en version.md.

## Validación humana y límites

Katherine confirmó el funcionamiento de Dropbox en Android antes de solicitar esta primera estable. Esa confirmación no se extiende a cada combinación de lector de pantalla, plataforma, actualización y notificaciones. El nuevo orden y las claves se verifican con pruebas automatizadas; las comprobaciones físicas con NVDA y Ferda continúan según el dispositivo de uso.

Windows puede distribuirse sin certificado Authenticode, y su estado real debe consultarse en el manifiesto de la entrega. Los avisos Windows y el automático requieren la app abierta. Borradores independientes, adjuntos y credenciales no forman parte del backup de registros. OneDrive, Google Drive y el contenedor iOS siguen pendientes.

Katherine descargará los archivos desde GitHub y los reemplazará en Dropbox. La documentación de continuidad y el borrador del post se agregaron al registro compartido existente de Drive, con los enlaces aportados por Ariadna. La lectura posterior confirmó el contenido anterior preservado incluso tras nuevas anotaciones de Ariadna. No se publica el post ni se reemplazan archivos en Dropbox durante esta tarea.
