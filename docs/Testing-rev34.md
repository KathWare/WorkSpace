# Pruebas de la revisión 34

28/12/2026. Candidata conjunta sobre main db39939bcd9356ca0ac84d549591003f1f3cfdca. Corrige la revisión 33 mediante commits nuevos; no sustituye sus paquetes históricos. [Uso y diagnóstico](Dropbox-rev34.md).

## Cobertura

La suite rev34.cjs usa IndexedDB, almacén seguro y HTTP simulados, sin cuenta ni claves reales:

- Identificación pública Dropbox incluida; claves de IA en Configuración; Guardar configuración conserva claves, conexión y preferencias sin llamar al proveedor ni exportar credenciales.
- Cambios compatibles de dos dispositivos combinados mediante base común, sin pedir revisión por cada nueva revisión remota. Se ignoran fechas de exportación y preferencias propias del dispositivo.
- Descarga alternativa oficial después de HTTP 400, sin reenviar Authorization al enlace temporal.
- Conflictos reales del mismo campo y edición contra eliminación que conservan ambas copias. Una edición local hecha durante la subida aborta la aplicación local obsoleta y se recupera en el próximo intento.
- Error temporal de red al abrir que conserva la conexión recordada; el reintento no pide claves ni otro permiso.
- Intento PKCE recuperable tras recarga, completado con Guardar configuración.
- HTML servido por HTTPS con enlace de autorización visible y enfocado dentro de Configurar Dropbox, sin inventar una redirect_uri ni navegar fuera de la app.

Se adaptaron los selectores de las suites anteriores a la ubicación real de las claves en Configuración. La prueba de conflicto de la revisión 33 ahora cambia realmente el mismo campo remoto: variar solo el número de revisión deja de representar un conflicto. Se conservan las comprobaciones de importación, SQL, consentimiento, identidades, backup local, fechas y permisos.

## Resultado local

Las diecisiete suites de npm test terminaron con código 0. Gradle assembleRelease terminó correctamente. apksigner verificó la firma y aapt verificó aplicación, versionCode y versionName. El HTML del APK y el preparado para Tauri coinciden byte por byte con la raíz. La identificación pública coincide entre HTML y configuración del APK. Hay 1.530 comentarios en el HTML: 40 de HTML, 143 de CSS y 1.347 de JavaScript, todos con KWComment.

| Archivo | SHA-256 | Bytes |
| --- | --- | --- |
| WorkSpace.html | 561f5861de0150ee1df3d818852347739a2d1adfaf984fd8e77f4096e09d0273 | 1064133 |
| WorkSpace.apk | 362378f65676a23dc439fa92feb02b0f2b811b902a8e0ca5e7cf2c7c80748a7d | 3531275 |

Android conserva com.kathware.workspace.clean y el certificado SHA-256 5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a. versionCode 34 y versionName 1.4.0-rc.8-rev34. La APK se instala sobre la anterior sin cambiar la identidad ni desinstalar.

## Windows

Tauri 1.4.34 conserva com.kathware.workspace.windows, https://tauri.localhost y upgradeCode C2434529-94D6-4BD5-A728-D923F3387794. El workflow verifica las diecisiete suites, el motor y los hashes del APK antes de publicar WorkSpace.exe y WorkSpace.msi en la candidata WorkSpace. Los resultados reales del runner y los manifiestos se agregan después de verificar la publicación; esta preparación no constituye por sí sola una compilación Windows terminada.

## Límites

No se afirma haber reproducido ni resuelto el rechazo en la cuenta real de Katherine. Falta el mensaje exacto y el entorno donde ocurre. Los servicios simulados comprueban el comportamiento del código; quedan pendientes conexión y permisos reales, actualización física, lectura de estados con NVDA/Ferda y uso de varios dispositivos. Los conflictos incompatibles y el primer vínculo de copias distintas sin base común pueden requerir revisión. Windows avisa mientras la app esté abierta y el estado de firma debe leerse en el manifiesto real de la entrega.

iOS sigue documentado en iOS.md, sin proyecto nativo, IPA ni prueba VoiceOver. El registro compartido de Ariadna se actualiza aparte después de completar la publicación; su contenido privado no se incorpora al repositorio.
