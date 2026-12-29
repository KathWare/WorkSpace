## Revisión 35

Candidata conjunta: motor 1.4.0-rc.8-rev35, Android versionCode 35 y Tauri 1.4.35. Corrige el diagnóstico de la 34 mediante un commit nuevo, conservando su historial y paquetes. Mantiene la misma firma Android y las identidades nativas, y los nombres WorkSpace.exe/WorkSpace.msi. La batería contiene dieciocho suites y el push de preparación habilita el runner Windows. [Pruebas y archivos](Testing-rev35.md).

La corrección no declara cambiados los permisos de la aplicación Dropbox ni validada la conexión real. Katherine administra esos permisos y vuelve a autorizar la cuenta desde sus dispositivos. La publicación y sus hashes se comprueban antes de anunciar los paquetes.

## Revisión 34

Entrega conjunta: motor 1.4.0-rc.8-rev34, Android versionCode 34 y Tauri 1.4.34. Mismas identidades, firma Android, origen y upgradeCode Windows. Se mantiene un HTML idéntico en todas las plataformas. El push de preparación ejecuta las diecisiete suites y genera los instaladores en GitHub Actions. Los assets se llaman WorkSpace.exe y WorkSpace.msi; el release se llama WorkSpace, con tag de revisión y estado de candidata. Después se descargan los diez archivos, se verifican tamaños/hashes y se documenta el estado Authenticode real. [Pruebas y evidencias](Testing-rev34.md).

La nueva revisión corrige a la 33 mediante un commit adicional y conserva su historial. No sustituye ni modifica sus paquetes publicados. La conexión real y los estados con NVDA/Ferda deben verificarse aparte de los servicios simulados. El aviso a Ariadna se añade a su registro compartido existente, sin publicar el contenido privado en este repositorio.

## Revisión 33

La entrega conjunta conserva el mismo HTML en navegador/APK/Tauri y utiliza versionCode 33 y Tauri 1.4.33. En Releases, el nombre de la candidata es WorkSpace y los assets Windows son WorkSpace.exe y WorkSpace.msi; el tag de revisión conserva historial. No se renombran ni borran releases históricas. Al terminar se descargan los archivos publicados, se validan hashes y se copian los manifiestos reales del runner a releases/ mediante un commit documental con skip ci. [Pruebas](Testing-rev33.md).

# Revisiones oficiales y retrocesos

## Alcance de las entregas según el pedido

Criterio acordado con Katherine el 28/12/2026:

| Pedido | Entrega |
| --- | --- |
| Para el trabajo | Solo HTML: publicar en main y entregar el archivo WorkSpace.html descargable en la conversación. Un enlace raw de GitHub no sustituye el archivo, porque la descarga no le conserva o reemplaza correctamente el HTML. |
| Personal | HTML compartido, APK Android e instaladores Windows publicados y verificados. |

Una indicación explícita de alcance prevalece. Se mantiene un solo motor y no se abren ramas de producto para separar trabajo y uso personal. Si solo cambia HTML, los paquetes anteriores conservan sus bytes y sus revisiones; el manifiesto identifica la versión real de cada plataforma. La próxima entrega con paquetes vuelve a empaquetar el HTML compartido vigente. Evitar el flujo automático Windows en una entrega solo HTML, por ejemplo mediante `[skip ci]`. No ejecutar los flujos nativos hasta preparar una entrega que los incluya.

La copia descargable de la conversación debe coincidir byte por byte y por SHA-256 con el HTML publicado. Mantener el nombre WorkSpace.html para que pueda sustituir el anterior; no incluir datos ni configuración privada. Los cambios solo de documentación no requieren subir la revisión del motor.

## Entrega solo HTML de la revisión 30

El pedido vigente limita esta corrección al HTML; la prueba y actualización de los paquetes queda para después. La entrega corresponde al criterio de alcance de arriba. `releases/manifest.json` identifica HTML 30 y conserva Android 29 con su hash de motor y APK, junto al enlace del manifiesto Windows 29. No se altera la candidata de GitHub Releases de la revisión 29 ni sus artefactos.

El commit de esta entrega incluye `[skip ci]` para que la publicación del HTML no dispare la compilación Windows por push. No se ejecutan manualmente los flujos nativos mientras las versiones estén separadas. Antes de una futura entrega conjunta se deben actualizar los contenedores y el manifiesto, compilar y verificar los hashes por plataforma. [Comportamiento de GitHub al omitir ejecuciones](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs).

## Proceso general

La entrega conjunta de la revisión 32 incorpora la corrección de respuestas sin SQL detectada durante la preparación nativa de la 31. Esa APK 31 solo se compiló localmente y no se publicó. Android pasa de versionCode 29 a 32 con la misma identidad y firma; Windows pasa a 1.4.32. El commit de preparación habilita el flujo Windows por push. Se registran resultados en [Testing-rev32-native.md](Testing-rev32-native.md), se publica la candidata en Releases y se actualizan después los manifiestos Windows desde los archivos producidos por el runner. La integración iOS queda documentada, sin generar una IPA.

Cada revisión que Katherine recibe para probar debe estar en `main`, incluso si
todavía tiene errores. El estado de candidata o prueba se documenta por separado.
Trabajar sobre main en commits incrementales. No abrir ramas por cada revisión mientras el proyecto siga en pruebas.

## Antes de entregar

1. Partir del main actual y conservar los cambios ajenos.
2. Preparar una sola versión de WorkSpace.html para las plataformas incluidas en el pedido y la copia descargable en la conversación.
3. Actualizar revisión visible y WORKSPACE_VERSION cuando cambia el motor. Si se entrega Android, actualizar versionCode y versionName. Mantener
   applicationId y firma persistente para conservar la instalación y sus datos.
4. Actualizar README, version.md, manuales afectados, catálogo, ejemplos y pruebas.
5. Validar con fixtures ficticios y declarar por separado las comprobaciones hechas
   y las que requieren el teléfono, conexiones reales o lector de pantalla.
6. Actualizar releases/manifest.json con las versiones y hashes reales. Si se entrega Android, sustituir releases/WorkSpace.apk, conservando los anteriores en el historial de Git. Las configuraciones y registros personales se guardan fuera
   del repositorio público.
7. Incorporar los cambios a main y verificar por lectura desde GitHub que los
   archivos publicados coinciden con los entregados. Después avisar a Katherine.

## Si hay un error

Corregir con un commit nuevo o revertir los commits afectados mediante git revert.
Conservar el historial; no borrar la revisión ni forzar main para ocultarla.
Registrar en version.md la revisión afectada, el fallo observado, el commit
corregido o revertido, la revisión de reemplazo y su validación.

Si se recupera un motor anterior para Android, empaquetarlo como una revisión
nueva con versionCode mayor al instalado y con la misma identidad y firma. Así se
puede instalar como actualización. Verificar compatibilidad de los datos; no
proponer desinstalar para hacer un retroceso rutinario.

## Corrección de publicación de la revisión 27

La APK 27 se entregó primero mientras el HTML y los manuales seguían en la rama
work/rev27-sync-ai-sql, commit 0951f978238a3e2b5d560797380bac6ae4c3e021.
Main seguía en la revisión 26, commit 12beeeac216737276e1367048559ab605914dfc8.
La corrección incorpora a main la revisión entregada, su APK y su documentación,
sin cambiar el motor de la APK. La comparación byte a byte confirma que el HTML
publicado es el mismo que contiene la aplicación Android. Esta corrección registra
una entrega incompleta; no es un retroceso de código ni declara estable la revisión.

## Corrección funcional en la revisión 28

Sustituye para pruebas a la revisión 27 de main (`9c809337722be953b37e3ce269113f0eddbde599`).
El lote por tipo funcionaba desde SQL, pero el asistente perdía la selección de
definiciones y exigía estructuras completas para un cambio parcial de título.
Se corrige el recorrido y se agrega una regresión con selección de 123 secciones,
respuesta simulada, revisión, aprobación, aplicación y reapertura. La revisión 27 y sus artefactos se conservan en el commit histórico. La APK 28 mantiene identidad, firma y origen web;
el HTML entregado es el mismo que el publicado en main. Los límites físicos se
registran en [Testing-rev28.md](Testing-rev28.md).

## Nombres fijos de entrega — 27/12/2026

La revisión 28 no cambia de código ni firma. Se conserva como `releases/WorkSpace.apk` junto a `releases/manifest.json`. Los artefactos anteriores se recuperan desde el [commit previo a la reorganización](https://github.com/KathWare/WorkSpace/tree/2d520959d2603aa57085fce875c5c6642ccb0138), sin reescribir main. Las pruebas de regresión y el changelog siguen presentes.

## Revisión 29

Se conserva main como fuente única y los nombres releases/WorkSpace.apk y manifest.json.
Se compila el contenedor porque cambia el complemento nativo de guardado de documentos.
Se comprueba certificado y HTML empaquetado. La copia de Dropbox debe reemplazar
/Programas/WorkSpace.apk conservando el archivo existente y su enlace, sin eliminarlo
ni crear nombres alternativos. Los ejemplos de IA son ficticios.

## Entrega Windows de la revisión 29

El flujo windows-release.yml compila Tauri en Windows a partir del HTML principal, sin herramientas en la PC de uso. Valida la coincidencia con el hash web de la APK y registra el commit y el estado Authenticode. Publica EXE, MSI, APK, HTML, Cargo.lock y manifiestos en la candidata de GitHub Releases después de las comprobaciones. La firma Android no se reutiliza para afirmar confianza Windows. El identificador y el origen del perfil Tauri permanecen estables.
