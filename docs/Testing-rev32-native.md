# Revisión 32: validación de IA y compilaciones

28/12/2026. Candidata de prueba. Extiende el HTML 31 con la corrección reportada durante las compilaciones. La APK 31 se compiló localmente, pero se sustituye por la 32 antes de publicar. El historial previo se conserva.

## Causa y corrección

Una respuesta conversacional con answerMarkdown y sin sql se mostraba correctamente, pero dejaba disponible Validar. El botón ejecutaba JSON.parse sobre el borrador interno vacío y producía «Unexpected end of JSON input». La casilla no se habilitaba porque no había cambios validados. No se estaba leyendo un archivo .json ni interpretando la prosa como SQL.

La 32 deshabilita Validar si no hay propuesta, conserva una defensa al invocar su manejador y mantiene la aprobación bloqueada. Al comenzar otra solicitud limpia tanto el estado interno como el SQL anterior. Una explicación sin SQL se identifica como tal y se conserva en el historial. Preparar solicitud de propuesta SQL recupera el pedido sin reenviar automáticamente; se requiere revisar y autorizar el nuevo envío.

La IA recibe el catálogo SQL y los registros autorizados, no el backup completo. HTTP usa JSON como envoltorio, como también lo hace el estado interno; no es una modalidad de edición de datos para la persona ni sustituye el dialecto SQL. Las instrucciones ahora exigen SQL concreto para pedidos de modificación con contexto suficiente. No se puede garantizar que un modelo siempre respete el formato; la app debe comunicarlo sin habilitar escrituras inexistentes.

## Pruebas automatizadas

La suite rev32.cjs reproduce explicación sin SQL con Gemini y OpenAI, sql vacío y summary sin propuesta. Comprueba controles deshabilitados, mensaje comprensible, ausencia de escrituras y de llamada automática al preparar otro pedido. Comprueba también SQL para actualizar una regla ficticia con código público, vista previa y aprobación, conservación de identidad y eventos y descarte de SQL anterior al solicitar otra explicación. Se mantiene la regla existente de desactivar una lógica de regla modificada hasta revisarla y activarla; no se altera esa política.

Se verifican respuestas vacías y truncadas tanto de la API como del modelo. La ejecución completa comprende quince suites del motor y puente Tauri. Los proveedores y datos son ficticios: no se consumen APIs personales ni se modifica la regla privada de Jira mencionada en el reporte.

## Android

Compilación Gradle completa, firma persistente verificada con apksigner, identidad/versión con aapt e igualdad byte por byte de assets/public/index.html y WorkSpace.html. Los hashes reales quedan en releases/manifest.json después de compilar. Se conserva com.kathware.workspace.clean y el certificado SHA-256 5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a. VersionCode 32 y versionName 1.4.0-rc.8-rev32.

## Windows

Contenedor Tauri 1.4.32, misma identidad, origen y upgradeCode MSI. GitHub Actions ejecuta las quince suites, compila EXE/MSI y verifica coincidencia del HTML, la versión de Android y el hash real de la APK. El resultado verificado figura debajo, con commit, hash y estado Authenticode real.

## Entrega y límites

Destino: [GitHub Releases 32](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev32). Incluye APK, HTML, EXE/MSI, manifiestos, hashes e [integración iOS](iOS.md). iOS está documentado; no hay IPA ni prueba de VoiceOver.

Pendientes físicos: NVDA/TalkBack, actualización sobre la anterior, conservación de datos, notificaciones y Dropbox reales. Windows avisa mientras la app está abierta. Los adaptadores nativos usan selector de documentos; el permiso persistente de un navegador no equivale a recordar automáticamente una ruta nativa. La candidata anterior de Dropbox no se declara actualizada.

## Resultado local verificado

Las quince suites terminaron correctamente. El HTML empaquetado en Android y preparado para Windows coincide byte por byte. Se verificaron 1.499 comentarios con KWComment y ninguno sin prefijo.

| Archivo | SHA-256 | Bytes |
| --- | --- | --- |
| WorkSpace.html | 8a4cf2dc7e919e542597be44e21f1d16bb5a0f5660cc16fbe27f33b50f33530b | 1029311 |
| WorkSpace.apk | 11edf7e0117006b5c56328df16e67f7bf160d631d628b2e5e70792df5fe5ad63 | 3521099 |

Gradle assembleRelease: BUILD SUCCESSFUL. apksigner y aapt: firma, aplicación y revisión 32 correctas.

## Resultado Windows publicado

La [ejecución 52365794294](https://github.com/KathWare/WorkSpace/actions/runs/52365794294) terminó correctamente el 28/12/2026 sobre d67332c3ce7a6f4c8d3f9c1cf0423fa372b4d3b7. Pasaron las quince suites en Windows, la compilación Tauri y las verificaciones del HTML/APK. Se publicaron los diez archivos de [Releases 32](https://github.com/KathWare/WorkSpace/releases/tag/v1.4.0-rc.8-rev32), incluida la guía iOS.

| Instalador | SHA-256 | Authenticode |
| --- | --- | --- |
| WorkSpace_1.4.32_x64-setup.exe | 4668e150da3389d06d720a94f59499729da9f5a8feb86222c9638b1f9db897bf | NotSigned |
| WorkSpace_1.4.32_x64_es-ES.msi | 9a6796f683406e5791f33412307e690a1a05a49c1326b0d3a2e509daef21410c | NotSigned |

El HTML compartido coincide con el motor 32 del manifiesto. Windows no tenía certificado de firma configurado; puede mostrar editor desconocido o SmartScreen. Se conservan [manifiesto Windows](../releases/windows-manifest.json) y [origen del motor](../releases/windows-source.json) tal como salieron de la ejecución. Cargo.lock coincide byte por byte con el publicado. La compilación automatizada no sustituye las pruebas físicas de accesibilidad, actualización y conexiones.

Se descargaron los diez archivos publicados y se comprobaron sus tamaños, los SHA-256 de GitHub y SHA256SUMS.txt. El HTML y la APK descargados coinciden byte por byte con los publicados en main.
