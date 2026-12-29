# Windows: instalación y compilación

La revisión 35 publica WorkSpace.exe y WorkSpace.msi con el mismo HTML que Android y navegador. Corrige el diagnóstico y la solicitud de permisos Dropbox, manteniendo identidad, origen y nombres de descarga. [Permisos](Dropbox-rev35.md) · [Pruebas y compilación 35](Testing-rev35.md).

## Entrega Windows 35 verificada

La [ejecución 52433387284](https://github.com/KathWare/WorkSpace/actions/runs/52433387284) terminó correctamente sobre d04d36f778918d950f69124a203f3d5c12f1ca2e. Pasaron las dieciocho suites en Windows, Tauri y las verificaciones del motor/APK. La candidata [WorkSpace](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev35) publica diez archivos.

| Instalador | SHA-256 | Authenticode |
| --- | --- | --- |
| WorkSpace.exe | 150461c49cab3de06e00f5d2770f2eede9d066f1a31634453e0e2a4d3559725c | NotSigned |
| WorkSpace.msi | 0be8cb5a9441602acfaae4c3c371ef8316f7e8516b63d50eb94e9d601ea9905e | NotSigned |

Los diez archivos se descargaron y comprobaron por tamaño, digest de GitHub y SHA256SUMS.txt. HTML, APK, manifiesto general y guía iOS coinciden byte por byte con main. Cargo.lock coincide con el utilizado por el runner. Los manifiestos Windows y de origen se conservan en releases/ con los bytes originales del runner. No había certificado Authenticode configurado: los instaladores están NotSigned y Windows puede mostrar editor desconocido o SmartScreen.

## Entrega Windows 34 verificada

La [ejecución 52424536990](https://github.com/KathWare/WorkSpace/actions/runs/52424536990) terminó correctamente sobre 7bfced0b0f01426805f4b1ca9784648e734da1fb. Pasaron las diecisiete suites en Windows, la compilación Tauri y las verificaciones HTML/APK. La candidata [WorkSpace](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev34) publica diez archivos.

| Instalador | SHA-256 | Authenticode |
| --- | --- | --- |
| WorkSpace.exe | 16f35efd72d9d547736fe98e913652de27c76e7903daa9dea0a246f1b478198c | NotSigned |
| WorkSpace.msi | f99825bfdb0d23a3cf09f089fd006baf14a9743347ff4396a40ed7694a7f5b4b | NotSigned |

Los diez archivos se descargaron y comprobaron por tamaño, digest de GitHub y SHA256SUMS.txt. El HTML, la APK, el manifiesto general y la guía iOS coinciden byte por byte con main. Cargo.lock coincide con el usado en la compilación. Los manifiestos Windows y de origen se copian a releases/ conservando los bytes del runner. No había certificado Windows configurado: los instaladores están NotSigned y Windows puede mostrar editor desconocido o SmartScreen.

## Historial de la revisión 33

La [ejecución 52386455357](https://github.com/KathWare/WorkSpace/actions/runs/52386455357) terminó correctamente el 28/12/2026 sobre 35ab936655e783474f4e7e72fecf6a92b1e27cf1. Pasaron las dieciséis suites en Windows, la compilación Tauri y las verificaciones del motor/APK. La candidata [WorkSpace](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev33) publicó diez archivos con nombres Windows fijos.

| Instalador | SHA-256 | Firma |
| --- | --- | --- |
| WorkSpace.exe | 308280a55a4f9cf1dac7c86aabd64f95ac68200c2d69c7264d337ed9e06b2c18 | NotSigned |
| WorkSpace.msi | 29dfe85074d04a9be6845804fb4d9931202e91a1d53abc0a1509f6119d403cb3 | NotSigned |

Los diez archivos fueron descargados y comprobados por tamaño, digest de GitHub y SHA256SUMS.txt. El HTML y la APK descargados coinciden byte por byte con main. Cargo.lock coincide con el utilizado en la compilación. Los manifiestos Windows y de origen se conservan tal como los produjo el runner. No había certificado Authenticode configurado; Windows puede mostrar editor desconocido o SmartScreen.

## Historial de la revisión 32

## Resultado Windows publicado

La [ejecución 52365794294](https://github.com/KathWare/WorkSpace/actions/runs/52365794294) terminó correctamente el 28/12/2026 sobre d67332c3ce7a6f4c8d3f9c1cf0423fa372b4d3b7. Pasaron las quince suites en Windows, la compilación Tauri y las verificaciones del HTML/APK. Se publicaron los diez archivos de [Releases 32](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev32), incluida la guía iOS.

| Instalador | SHA-256 | Authenticode |
| --- | --- | --- |
| WorkSpace_1.4.32_x64-setup.exe | 4668e150da3389d06d720a94f59499729da9f5a8feb86222c9638b1f9db897bf | NotSigned |
| WorkSpace_1.4.32_x64_es-ES.msi | 9a6796f683406e5791f33412307e690a1a05a49c1326b0d3a2e509daef21410c | NotSigned |

El HTML compartido coincide con el motor 32 del manifiesto. Windows no tenía certificado de firma configurado; puede mostrar editor desconocido o SmartScreen. Se conservan [manifiesto Windows](../releases/windows-manifest.json) y [origen del motor](../releases/windows-source.json) tal como salieron de la ejecución. Cargo.lock coincide byte por byte con el publicado. La compilación automatizada no sustituye las pruebas físicas de accesibilidad, actualización y conexiones.

## Historial de la primera candidata

28/12/2026. Primera candidata de Windows de la revisión 29, con Tauri 2. Android conserva Capacitor. El proyecto de escritorio copia el mismo `WorkSpace.html` de la raíz; no mantiene otro motor ni necesita un servidor local.

La entrega está en [GitHub Releases](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev29). El EXE instala para la persona actual; el MSI ofrece una alternativa para distribución administrada. La versión del contenedor Windows es 1.4.29; corresponde al motor 1.4.0 RC 8, revisión 29. Se publica como candidata, no como estable.

## Resultado de la primera compilación

El [flujo 52224311568](https://github.com/KathWare/WorkSpace/actions/runs/52224311568) terminó correctamente el 28/12/2026 sobre `aed5007449e2b844a971c393486ac20830e41cb2`: doce suites de pruebas, compilación Tauri y publicación de ambos instaladores. Los paquetes se publicaron con estado Authenticode `NotSigned`; no había certificado Windows configurado. Los manifiestos históricos se conservan en los archivos de esa candidata; los de releases/ del repositorio apuntan a la entrega vigente. Cargo.lock corresponde a las dependencias utilizadas en el paquete publicado.

- [WorkSpace_1.4.29_x64-setup.exe](https://github.com/KathWare/WorkSpace/releases/download/v1.4.0-rc.8-rev29/WorkSpace_1.4.29_x64-setup.exe).
- [WorkSpace_1.4.29_x64_es-ES.msi](https://github.com/KathWare/WorkSpace/releases/download/v1.4.0-rc.8-rev29/WorkSpace_1.4.29_x64_es-ES.msi).

## Compilación sin herramientas en la PC de Kathy

[WorkSpace Windows](../.github/workflows/windows-release.yml) usa un runner Windows de GitHub Actions y la [acción oficial de Tauri](https://github.com/tauri-apps/tauri-action). Se ejecuta al incorporar cambios del contenedor a main o manualmente desde Actions. El servidor instala Node y Rust, ejecuta las pruebas, compila EXE/MSI, verifica el HTML compartido y prepara la publicación. La PC que instala WorkSpace no necesita Rust, Visual Studio ni Node.js.

WebView2 representa la interfaz. El instalador comprueba su disponibilidad y descarga el instalador de Microsoft si hace falta. En Windows 11 normalmente ya está instalado. Los artefactos incluyen los instaladores, APK, HTML, hashes y la resolución de dependencias Cargo utilizada. `windows-manifest.json` identifica el commit, el HTML y el estado real de firma de cada instalador. La publicación se mantiene como borrador hasta terminar las cargas.

## Datos, backup y Dropbox

El identificador `com.kathware.workspace.windows` y el origen `https://tauri.localhost` son permanentes para esta distribución. IndexedDB y localStorage viven en el perfil local de la app. Actualizar conserva ese perfil. Los datos del navegador, Android y Windows pertenecen a instalaciones separadas: se trasladan mediante un backup revisado o la conexión Dropbox.

**Guardar backup JSON** usa el selector nativo de Windows. Cancelar no anuncia un guardado. La exportación JSONL de ejemplos usa el mismo selector. El puente solo escribe en el destino que se elige; no admite una ruta arbitraria desde el HTML. Las claves y conexiones se conservan con la bóveda de la app y permanecen fuera del backup.

Dropbox se abre en el navegador predeterminado y completa la autorización por código en la app, conservando PKCE. Los tokens son de cada instalación. No se registra una URL de retorno ficticia a tauri.localhost. Local, manual y automático mantienen el mismo comportamiento y control de conflictos que Android y navegador. El backup personal no se modifica para probar esta entrega.

## Avisos y accesibilidad

La sección **Avisos de fechas en Windows** usa las reglas de fecha del mismo motor. La app debe estar instalada y abierta para emitir avisos; al cerrarla se detienen sus temporizadores y al abrir se recuperan las reglas. No instala un servicio, tarea programada ni inicio automático. Windows y su modo No molestar pueden retrasar u ocultar avisos.

Las pruebas con jsdom verifican el puente Windows, el backup y su cancelación, el flujo externo de Dropbox, avisos y persistencia al reabrir. GitHub compila los paquetes y verifica hashes. Siguen pendientes en una PC real con NVDA: encabezados y foco, selector de archivos, importación, actualización sin perder datos, notificaciones y autorización real de Dropbox. Las simulaciones no equivalen a esa prueba.

## Firma del instalador

La firma Android existente no es un certificado Authenticode de Windows. La candidata se puede compilar sin certificado, y su publicación debe informar ese estado: Windows puede mostrar editor desconocido o SmartScreen. No se cambian las protecciones del sistema.

Para incorporar un certificado Windows de firma de código, el flujo admite `WORKSPACE_WINDOWS_PFX_BASE64` y `WORKSPACE_WINDOWS_PFX_PASSWORD` como secretos de GitHub. El certificado se importa solo en el runner, Tauri firma binario e instaladores con SHA-256 y sello de tiempo, y la publicación exige una firma que Windows valide. Una configuración parcial o una firma inválida detiene la entrega. Los archivos privados no pertenecen al repositorio.

Un certificado de confianza y su reputación reducen advertencias, pero no garantizan que SmartScreen nunca pregunte. Un certificado autofirmado no aporta confianza pública. Si el proveedor exige firma en hardware o Azure Artifact Signing, se adapta `signCommand` a ese servicio. La firma de actualizaciones de Tauri sería otro mecanismo; esta candidata no activa un actualizador automático.

Fuentes oficiales: [instaladores y WebView2](https://v2.tauri.app/distribute/windows-installer/), [GitHub Actions](https://v2.tauri.app/distribute/pipelines/github/), [firma Windows](https://v2.tauri.app/distribute/sign/windows/) y [notificaciones](https://v2.tauri.app/plugin/notification/).
