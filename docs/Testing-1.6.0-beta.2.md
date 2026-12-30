# Validación de 1.6.0-beta.2

29/12/2026. Motor build 41, Android versionCode 41, Windows 1.6.41. Mantiene las identidades, certificado Android, origen Windows, upgradeCode y bases existentes. Candidata para la batería de Katherine; no se declara estable.

## Pruebas del motor y la interfaz

La batería tiene **26 suites**, incluidas las 24 de beta.1 y las nuevas `public-sql.cjs` y `diagnostics-session.cjs`. La ejecución local terminó con salida 0. Se verificaron además los cuatro bloques de dependencias PDF y la copia exacta del HTML para Windows.

- El campo nuevo usa Texto, no permite un tipo vacío y conserva su identidad al editar. La asociación preseleccionada es la sección activa; el catálogo sin secciones tiene una etiqueta específica.
- SQL y contexto/tableado público de campos no muestran UID, clave generada ni catalogUid. Las referencias CA/PL y nombres visibles actualizan asociaciones y valores conservando las identidades; los textos iguales a un código público siguen siendo literales. Se mantienen CRUD de los siete tipos, validación, lotes, reglas y rechazo de planes obsoletos.
- Diario separado de la base de trabajo: registra altas/diferencias antes/después, bajas y cambios de estructuras, errores de SQL y transacciones rechazadas. Un intento abortado no genera un cambio confirmado. Se reutilizan índices del lote y los registros sin cambios no se serializan nuevamente para el diagnóstico; en actualizaciones se guarda la diferencia, sin repetir todos los campos históricos.
- Trazas de reglas opcionales: una regla desactivada queda registrada como evaluación sin efecto. Configuración y retención se validan. Las métricas y los estados de sincronización no contienen cuerpos de red.
- Debug universal: metadatos por defecto, valores y contexto optativos, reglas y dependencias del alcance elegido, ausencia de otra sección y de UID/credenciales. Un texto autorizado de más de 16.000 caracteres se conserva completo. Vista previa antes de descargar. Importar un informe no ejecuta su SQL ni modifica registros. GitHub recibe solo un borrador de metadatos, sin publicar ni adjuntar información.
- Solicitud de sesión: guardar borrador/solicitud, buscar, enviar, fallar, cerrar el asistente y pasar al fondo conservan el texto. Una edición durante una respuesta pendiente se conserva. Limpiar es explícito y el nuevo runtime comienza vacío; el diario continúa disponible al reabrir. No se crea un backup por pulsación.
- Vista previa con más de 100 elementos: árbol inicial con menos de 30 nodos, 25 detalles bajo demanda por página, contenido interno solo al abrirlo y nodos anteriores descartados. El SQL autorizado incluye los elementos de las páginas siguientes. Caché de contexto/SQL y esquema invalidado por revisión de datos; las métricas miden preparación, caracteres y nodos.
- Regresiones de PDF/Markdown real, paquetes portables cifrados, Dropbox y fechas/destinos locales, modo Básico/Desarrollador, editor visual, permisos simulados y puentes nativos heredadas de beta.1.

Comentarios propios: **1.611**, todos con KWComment: 40 HTML, 143 CSS y 1.428 JavaScript. Mapa regenerado: 20 módulos de auditoría y 1.078 funciones/manejadores.

## Compilación conjunta

La beta.1 ya completó Android y Windows en la [ejecución 52595265124](https://github.com/KathWare/WorkSpace/actions/runs/52595265124) y está [publicada](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-beta.1). Esta candidata requiere otra compilación real del commit que contiene los cambios; no se reutilizan los binarios anteriores cambiando sus nombres.

El manifiesto del origen conserva la APK previamente incorporada durante la compilación. El workflow firma con el certificado persistente, verifica ID/versión/HTML, entrega la APK al runner Windows y publica los cuatro formatos con sus manifiestos y hashes. Después se comprueban bytes, SHA256SUMS, digest de GitHub y correspondencia de HTML/APK antes de incorporar las evidencias.

## Límites de estas pruebas

JSDOM/IndexedDB, proveedores y permisos simulados no sustituyen NVDA, Ferda/TalkBack ni WebView en dispositivos físicos. La reducción del árbol de vista previa está comprobada; no se atribuye una causa única al bloqueo histórico ni se promete que Ferda ya no se trabe. Quedan actualización nativa real, fluidez/anuncios y sincronización Dropbox de la candidata en los dispositivos de Katherine.

PDF usa bibliotecas reales, con límites y pendientes de OCR, gráficos y PDF/UA documentados. MyTherapy es una evaluación de capacidades con datos ficticios, no una modalidad clínica completa. iOS está documentado; no hay IPA, firma ni prueba VoiceOver. Las propuestas de nuevas operaciones sobre objetos y depuración interactiva siguen en el [traspaso para la IA local](Local-AI-Handoff.md).

## Coherencia del manifiesto conjunto

La primera ejecución de esta candidata se sustituyó antes de publicar para corregir el manifiesto general: sus metadatos Windows conservaban la versión anterior del origen. El flujo ahora incorpora versión, commit, hash HTML y URL de la entrega Windows antes de marcarla verificada. Una ejecución nueva sustituye a la anterior en el mismo grupo; el motor HTML y sus 26 suites no cambiaron. La ejecución final se registra con los artefactos comprobados.


## Resultado nativo publicado y comprobado

La [ejecución definitiva 52649704623](https://github.com/KathWare/WorkSpace/actions/runs/52649704623) terminó **success**: configuración, Android y Windows. El commit compilado es `b1a2af85765ebaaf44631c26437f83f40f6fab85`; el HTML es el mismo probado en el commit funcional anterior. La [release WorkSpace v1.6.0-beta.2](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-beta.2) está publicada como candidata, con los diez archivos de la entrega, además de los archivos fuente que agrega GitHub.

Se descargaron los diez assets con TLS verificado y se compararon tamaño, digest SHA-256 de GitHub y SHA256SUMS. El HTML publicado y el de `assets/public/index.html` dentro de la APK coinciden byte por byte con el motor principal. El manifiesto de origen Windows y los manifiestos general/Android/Windows coinciden en versión, build, commit y hash HTML. El certificado público se extrajo además del bloque APK v2 y coincide con el certificado persistente, cuya firma completa validó apksigner en el runner. Cargo.lock coincide con el origen. [Evidencia legible por herramientas](../releases/verification-1.6.0-beta.2.json).

| Archivo | Bytes | SHA-256 |
| --- | ---: | --- |
| WorkSpace.html | 5.007.487 | `05db1d8b3b08500a90f52fd803a6c41a5ab4dadbd6516ceca40fc49fd6ef57e4` |
| WorkSpace.apk | 5.000.027 | `c9a5c64fbb2d499d82f1d5a43e63d0abfbf3a3ebf07c19128a18f210bc7daf2a` |
| WorkSpace.exe | 3.766.651 | `4ad1416ab971b8cec5d31b0ddde587280fcd04d508633211dbf0c413fbae28d5` |
| WorkSpace.msi | 4.923.392 | `fb851b58de9fbb51c6610560fdb1c75300e986c43e1b61533a50c2e9eacef600` |

Android conserva `com.kathware.workspace.clean`, versionCode 41 y certificado SHA-256 `5c152694cfedd19fee6b181c7b4bd287f6ba634495dc605e7f3472d67de6984a`. Windows usa 1.6.41, misma identidad/origen/upgradeCode y ambos instaladores con estado **NotSigned**, sin Authenticode de confianza. Las pruebas físicas y los límites indicados arriba continúan pendientes.

Las guías de IA se actualizaron después de compilar, sin cambiar el HTML ni los binarios. El protocolo anterior se conserva claramente marcado en `docs/history/AI-Guide-before-beta2.md`, para que una IA local no confunda los planes JSON/UID antiguos con las instrucciones SQL actuales.

Los manifiestos JSON incorporados al repositorio normalizan los saltos de línea a LF y conservan exactamente los valores de los assets publicados. Los hashes del informe corresponden a los assets originales de Releases; HTML y APK permanecen idénticos byte por byte.
