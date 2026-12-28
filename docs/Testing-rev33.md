# Pruebas de la revisión 33

28/12/2026. Candidata para navegador, Android y Windows. Corrige el guardado y la revisión Dropbox de la 32 sin migrar registros ni identidades. [Contrato y uso](Sync-rev33.md).

## Cobertura

La nueva suite rev33.cjs utiliza IndexedDB, HTTP y selector nativo simulados. Comprueba:

- Un solo botón principal Sincronizar y todas las preferencias/opciones dentro de Configuración.
- Local, Dropbox y Ambos; Dropbox no genera un archivo local. Cancelar un destino no se informa como éxito de ese destino ni impide informar el resultado del otro.
- Estado con role=status y aria-atomic, fechas de éxito, persistencia de destino/automático y recuperación al reabrir.
- Descarga Dropbox con GET, sin cuerpo ni Content-Type de subida; HTTP 400 con referencia de petición y fecha anterior intacta.
- Conflicto sin pérdida, persistencia por cuenta, revisión sin vinculación prematura y rechazo del reemplazo si aparece una revisión remota nueva.
- Importación confirmada que vincula automáticamente la revisión, seguida de subida condicional a esa misma revisión.
- Automático local sobre archivo autorizado, sin selector, permiso nuevo ni red.

Se conservan las pruebas de permisos, cancelación, error de escritura/cierre, destino recordado y fechas de la 30. El retorno del coordinador distingue un fallo del estado previo de los archivos, y el arranque no deja promesas rechazadas sin manejar si se cierra la ventana mientras recupera preferencias.

La batería completa contiene dieciséis suites. Los resultados y hashes verificados figuran a continuación. No se emplean tokens ni datos privados en las pruebas.

## Identidad y paquetes

Android: versionCode 33 y versionName 1.4.0-rc.8-rev33, aplicación com.kathware.workspace.clean y certificado persistente. El HTML de assets/public/index.html debe coincidir byte por byte con la raíz.

Windows: Tauri 1.4.33, misma identidad/origen y upgradeCode. El workflow compila EXE/MSI y publica WorkSpace.exe y WorkSpace.msi en una candidata llamada WorkSpace, con tag de revisión. Conserva commit, hashes y estado real Authenticode en windows-manifest.json.

## Límites de la verificación

La descarga nueva sigue el formato oficial de Dropbox; no se afirma haber reproducido el HTTP 400 con la cuenta real de Katherine. Se mantienen pendientes la prueba real de conexión/conflicto entre sus dispositivos y la lectura efectiva de los estados con NVDA y Ferda. La actualización conserva identidad y firma, pero requiere la comprobación física de sus datos y permisos. Windows avisa con la app abierta y continúa sujeto al estado de firma documentado en la entrega.

iOS permanece documentado en iOS.md, sin proyecto nativo ni IPA. El aviso a Ariadna se registra por separado en el archivo compartido de Control de asistentes; no se publica ese registro privado en GitHub.

## Resultado local verificado

Las dieciséis suites terminaron correctamente. Gradle assembleRelease finalizó correctamente y apksigner/aapt verificaron identidad, versión y certificado. El HTML Android y el preparado para Windows coinciden byte por byte con la raíz. Hay 1.512 comentarios con KWComment y ninguno sin prefijo.

| Archivo | SHA-256 | Bytes |
| --- | --- | --- |
| WorkSpace.html | 12ecb81360a47ce2c1305cae24d0660c5737022a724b158a12329fc1f72dc693 | 1043560 |
| WorkSpace.apk | eb42bb857482c019b925c13c122df5644fd546081582f237a19574091408863f | 3525411 |

Certificado Android SHA-256: 5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a. Las pruebas físicas quedan pendientes.

## Entrega Windows verificada

La [ejecución 52386455357](https://github.com/KathWare/WorkSpace/actions/runs/52386455357) terminó correctamente el 28/12/2026 sobre 35ab936655e783474f4e7e72fecf6a92b1e27cf1. Pasaron las dieciséis suites en Windows, la compilación Tauri y las verificaciones del motor/APK. La candidata [WorkSpace](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev33) publicó diez archivos con nombres Windows fijos.

| Instalador | SHA-256 | Firma |
| --- | --- | --- |
| WorkSpace.exe | 308280a55a4f9cf1dac7c86aabd64f95ac68200c2d69c7264d337ed9e06b2c18 | NotSigned |
| WorkSpace.msi | 29dfe85074d04a9be6845804fb4d9931202e91a1d53abc0a1509f6119d403cb3 | NotSigned |

Los diez archivos fueron descargados y comprobados por tamaño, digest de GitHub y SHA256SUMS.txt. El HTML y la APK descargados coinciden byte por byte con main. Cargo.lock coincide con el utilizado en la compilación. Los manifiestos Windows y de origen se conservan tal como los produjo el runner. No había certificado Authenticode configurado; Windows puede mostrar editor desconocido o SmartScreen.

El aviso de continuidad se agregó al registro compartido existente de Ariadna, conservando su identidad y contenido previo. No se editó ni generó otro JSON privado de tareas.
