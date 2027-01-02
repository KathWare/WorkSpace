# 1.6.0-work.48 — 02/01/2027 — candidata personal

- Catálogo Todas las secciones predeterminado, con título, descripción y cantidades de reglas, clasificaciones, campos y elementos. Preferencias de inicio existentes conservadas.
- Selector de los siete tipos disponible en todos los modos. Filtros y lote por campos elegidos, sin construir formularios de todos los campos. Acciones secundarias de fila agrupadas.
- Una acción Enviar, autoguardado local recuperable y adjuntos para archivos, texto compartido Android y lectura Dropbox. Se retiran guardar borrador/solicitud del pedido y la bandeja de captura adicional; se mantienen consentimiento, revisión y aprobación.
- Eliminación visual de definiciones por KSQL, sección ocupada protegida y errores con dependencias visibles. Los registros de historial de IA comparten archivo/restauración/eliminación; archivar sigue siendo la opción para conservarlos.
- KSQL 0.1 modular: consulta de lectura, preparación sin escritura, vista pública inmutable, aprobación explícita, una aplicación por propuesta y rechazo de concurrencia.
- Paleta kawaii rosa/lila, claro/oscuro/alto contraste, foco y controles etiquetados; nombres específicos en acciones de fila y metadatos de reglas.
- Compilación conjunta verificada en Android y Windows; cuatro archivos publicados, mismo HTML, firma Android preservada y EXE/MSI sin Authenticode. [Ejecución](https://github.com/KathWare/WorkSpace/actions/runs/53244704799).
- Pruebas y límites: [Testing-1.6.0-work.48](docs/Testing-1.6.0-work.48.md). HTML único, APK code 48, Windows 1.6.48; solo se declara compilación verificada cuando termina Actions. Sin datos personales ni cambios a la demo/estable.

## 1.6.0-work.47 — 01/01/2027 (candidata)

Vistas SQL guardadas de solo lectura, contexto Gemini con recuperación automática acotada, captura universal de texto y lectura explícita de documentos Dropbox, controles de sesión/revisión, agenda local y lectura por voz local. Los conectores nuevos y la ejecución nativa en segundo plano requieren autorización y pruebas. Se conserva el motor compartido, base local e identidades. [Pruebas](docs/Testing-1.6.0-work.47.md) · [Arquitectura](docs/Assistant-Architecture.md).

## 1.6.0-work.46 — 31/12/2026 (candidata)

Modos Aprendizaje, Standard y Desarrollador; normalización visual de títulos/descripciones compatibles, notas con guardado automático, solicitudes completas diferenciadas del resumen, contexto optativo de solicitudes y aprendizaje, consulta de actualizaciones sin instalación automática. Revisión de F-Droid pendiente.

# Historial de Workspace

## 1.6.0-work.45 · lectura accesible del aprendizaje, build 45

30/12/2026. La vista de aprendizaje pagina los registros y limita la representación inicial de campos extensos. La búsqueda conserva el contenido completo y la lectura y edición por partes preservan el resto del texto. La prueba manual confirmó la navegación en Chrome con JAWS. La candidata conjunta conserva la identidad Android y Windows. [Pruebas](docs/Testing-1.6.0-work.45.md) · [Entrega](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-work.45). La [compilación conjunta 52772750913](https://github.com/KathWare/WorkSpace/actions/runs/52772750913) terminó correctamente. EXE y MSI sin firma Authenticode; los hashes y el estado quedan en los manifiestos publicados.


## 1.6.0-beta.3 · preparación de contexto extenso, build 42

30/12/2026. Corrección del cuadro principal y del selector, guardado de borradores agrupado, preparación de contexto y SQL por grupos con cancelación. El límite local pasa a 32.000.000 de caracteres. El conteo de entradas grandes se consulta al proveedor después del consentimiento. La respuesta de Gemini se contrasta con el límite del modelo. No se recortan registros. Se conserva la identidad y numeración de datos.

El informe de Ferda muestra ANR vinculados a pantalla apagada y una excepción histórica de voz. Falta una traza del bloqueo durante la escritura. [Issue 5](https://github.com/KathWare/WorkSpace/issues/5) · [Pruebas](docs/Testing-1.6.0-beta.3.md) · [Entrega](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-beta.3). Compilación conjunta verificada en la ejecución 52743629796. EXE y MSI sin Authenticode; prueba física pendiente.

## 1.6.0-beta.2 · diagnóstico, referencias públicas y solicitud conservada, build 41

29/12/2026. Continúa la candidata conjunta beta.1 del commit 96e9d242fae1fc53fcdb4124e07672ae00e3c790, cuya compilación Android/Windows terminó correctamente en la [ejecución 52595265124](https://github.com/KathWare/WorkSpace/actions/runs/52595265124). Corrige el SQL generado que aún mostraba claves/UID de campos y las limpiezas automáticas de la solicitud. Android versionCode 41; Windows 1.6.41. La candidata requiere la batería de uso de Katherine antes de declararse estable.

- Tipo Texto predeterminado sin opción vacía; sin asociación se indica que es un campo de catálogo. SQL, tablas y contexto público usan KathWare ID y nombres; las referencias PL/CA se resuelven conservando identidades, con literales que coinciden con códigos protegidos de conversiones accidentales.
- Diario del dispositivo con cambios confirmados antes/después, errores, versión/origen y trazas opcionales de reglas. Separa evaluación/simulación de guardado, no recurre sobre sí mismo ni bloquea el trabajo por un fallo de diario.
- Debug en el intercambio universal: selección de alcance, metadatos por defecto, valores y reglas optativos, vista previa y descarga. Importar un informe lo guarda para revisión sin modificar el espacio de trabajo. Borrador de issue GitHub sin publicar ni adjuntar contenido personal.
- El cuadro principal conserva su texto al buscar, guardar, enviar, fallar y cerrar la IA, y respeta ediciones durante el envío. Búfer ligero de sesión y acción explícita de limpiar; reinicio de runtime con campo vacío.
- Vista de contexto bajo demanda y páginas de 25, con eliminación de nodos anteriores; caché de interpretación/SQL y esquema por revisión, pausas para anunciar preparación y métricas locales. La paginación no recorta el contenido autorizado. Ferda físico queda para la batería.
- Sugerencias Gemini contrastadas con el código y traspaso técnico para la IA local. Se mantienen los documentos PDF/paquetes/iOS/MyTherapy; sin importar backups privados ni convertirlos en fixtures.
- [Validación y compilación](docs/Testing-1.6.0-beta.2.md), [diagnóstico](docs/Diagnostics.md) y [continuidad local](docs/Local-AI-Handoff.md).
- Compilación definitiva b1a2af85765ebaaf44631c26437f83f40f6fab85, [ejecución 52649704623](https://github.com/KathWare/WorkSpace/actions/runs/52649704623) satisfactoria y release publicada con diez assets. Descarga y comprobación de hashes, HTML/APK idénticos y certificado APK leído del binario; Windows 1.6.41 sin Authenticode. La ejecución anterior se canceló antes de publicar para corregir los metadatos Windows del manifiesto. Guía SQL vigente separada de la referencia histórica de planes.

## 1.6.0-beta.1 · documentos y paquetes, build 40

29/12/2026. Retoma el pedido autorizado de PDF/Markdown, formato portable, evaluación de MyTherapy y compilaciones después de la corrección urgente 1.5.1-work.3 (4e149d19266c8a495c807f52b4e344a11b14fc76). Los modos Básico/Desarrollador y el SQL común se conservan; Enterprise sigue postergado. La candidata usa Android versionCode 40 y Windows 1.6.40, con las mismas identidades y firma persistente.

- Lectura local de la capa textual de PDF a otro borrador Markdown, conservando el anterior; exportación de texto, títulos, listas y tablas a PDF con fuente Unicode incluida. Límites de páginas/tamaño, mensajes de contraseña/OCR e información explícita sobre gráficos e iconos. Bibliotecas fijadas incluidas en el HTML, licencias y verificación reproducible.
- Paquetes .kwbackup/.kwrules versionados, gzip y cifrado opcional con Web Crypto y clave de recuperación aleatoria. La identificación pública no es una clave secreta. Claves/prefs fuera del backup; clave de apertura separada de la del backup activo; generar una clave no la aplica hasta guardar.
- JSON anterior compatible. Destinos locales recordados por formato, fechas confirmadas y cancelación conservados. Dropbox mantiene archivos/revisiones separados, combinación y conflictos; cambiar formato no borra la copia anterior.
- Android/Windows guardan bytes PDF exactos y paquetes con selectores nativos. El flujo conjunto valida certificado APK y HTML antes de compilar/publicar los dos instaladores de nombre fijo. iOS documentado con nuevos contratos; no hay IPA ni prueba VoiceOver.
- La revisión de diez informes MyTherapy y una inspección visual de nueve páginas identifican grilla de eventos, series, cuestionarios, inventario, actividad y brechas del planificador/informes. Modelo SQL de seis secciones y nueve registros ficticios, sin datos personales en el repo; no se declara implementada una modalidad clínica.
- Refuerza SQL: los constructores constantes admiten propiedades de datos llamadas field; la instantánea persistida de transacción se distingue de preferencias de interfaz sin guardar y se rechazan cambios estructurales de otra ventana. La auditoría excluye dependencias incluidas conservando líneas.
- Veinticuatro suites locales satisfactorias, incluida conversión PDF real, guardado binario, portabilidad de clave, Dropbox por formato, reapertura y evaluación SQL del modelo ficticio. [Pruebas](docs/Testing-1.6.0-beta.1.md).

## 1.5.1-work.3 · motor SQL y corrección urgente, build 39

29/12/2026. Corrige la candidata 1.5.1-work.2 (59c865a746ec6a02a5fb479385b09a523ad1415c) conservando el historial. Se adelanta esta entrega HTML para atender la prioridad de Katherine; el pedido de PDF/Markdown, paquetes propios y compilaciones se retoma después. Los paquetes nativos publicados continúan en 1.5.0, build 36.

- Corrige el acceso a `element` fuera de su función al guardar un campo: usa el registro editado, conserva clave/tipo/código y preselecciona la sección activa. Agrega control de edición concurrente de definiciones en el formulario.
- Modos Básico y Desarrollador, con lectura compatible de preferencias anteriores; Enterprise se posterga.
- INSERT INTO TYPE para los siete tipos, INSERT INTO TEMPLATE … SET para crear elementos, UPDATE/ARCHIVE/RESTORE/DELETE RECORD y ALTER RULE para lógica SQL legible de reglas de una sección. Las identidades existentes y las dependencias se conservan; los tipos integrados no se eliminan.
- SQL por registro con propiedades editables y campos ocultos completos; explorador prepara la creación sin escribir. Catálogo y contrato de IA actualizados al mismo dialecto. Formas anteriores y backup JSON compatibles.
- Comparación y escritura atómicas para propuestas de SQL/IA; se rechazan planes obsoletos y ediciones intercaladas. Lotes coherentes con el máximo de 10.000 operaciones; se retira el remanente fijo de 500. Consultas por TYPE element coherentes con la colección existente.
- Regresiones sintéticas de formulario, creación/consulta de siete tipos, expresiones, ALTER RULE, protección de IDs, tipos, dependencias, edición intercalada, lote de 601 y reapertura. [Validación](docs/Testing-work39.md) · [Contrato](docs/SQL-Engine.md).

## 1.5.1-work.2 · HTML de prueba, build 38

29/12/2026. Corrige la exposición desigual de SQL y los mensajes de reglas de la candidata anterior, sobre c14f01bf39218139e33418dec23bd9661ca6b6d4. Entrega solo HTML; conserva los paquetes nativos de la estable 1.5.0.

- Ver y editar SQL desde las filas de los siete tipos de registro, usando un único editor, el código existente y la misma validación/transacción. Selector por tipo, búsqueda por título/código y carga SQL de los registros guardados.
- Preparar habilitación/desactivación y ejecución manual de una regla de una sección son acciones separadas, todavía pendientes de validar/aprobar. El estado se refresca al guardar y el foco vuelve al origen disponible.
- Mensajes de vista previa y guardado aclaran qué reglas quedan desactivadas y que guardar la definición no modifica registros existentes. Se conserva la revisión explícita de reglas propuestas por IA.
- Se comprobó que la sintaxis de nombres visibles y el parámetro de la regla de URL ya funcionaban: el mismo patrón con datos ficticios cubre número, cero y vacío. Una acción de URL no cambia el título sin otra asignación.
- Nueva regresión de SQL para los siete tipos, preparación sin escrituras, aprobación, identidades protegidas, ejecución manual y habilitación sin ejecución retroactiva. [Pruebas](docs/Testing-work38.md) · [Guía](docs/SQL-Records.md).


## 1.5.1-work.1 · HTML de prueba, build 37

29/12/2026. Corrige el contexto de IA de 1.5.0 sobre abd738f9351452a9e7f34ac1e01fee8d8def2394. La entrega anterior solo documentó casos y no cambió el motor; esta candidata sí modifica el código. Modo trabajo: únicamente HTML en main y descargable en la conversación; no compila ni reemplaza APK, EXE, MSI ni la release estable 1.5.0.

- Se elimina el tope fijo de cien registros. Sección completa incluye todos sus elementos y archivados, su estructura, reglas aplicables y dependencias. Se agrega el alcance explícito de toda la base.
- Explorador con búsqueda visible por campo/texto, selección de todos los resultados entre páginas y cantidades verificables. La selección inicial de una sección ya no queda vacía por superar cien registros.
- La estructura compacta conserva valores completos y la lógica de reglas. Se retiran el corte de textos a 1.500 caracteres y la omisión de reglas por longitud. El tamaño preventivo de contexto se informa y bloquea el envío, sin recortar ni enviar otro conjunto.
- La estructura de apoyo se filtra por las secciones elegidas. Se muestran reglas y dependencias. Una dependencia estructural no incorpora elementos de otra sección. Se conserva la selección explícita de definiciones y la protección de identidades.
- Cambiar el contexto invalida consentimiento y validación. Los fallos guardan etapa y motivo acotado, sin clave ni cuerpo crudo del proveedor.
- Pruebas sintéticas de 137 elementos con archivados, texto largo, cambio de sufijo, aislamiento de otra sección, contexto global, tamaño excesivo y respuesta incompleta. [Evidencias y límites](docs/Testing-work37.md).


## 29/12/2026 · revisión documental y modo trabajo

Se registra «modo trabajo» como entrega solo HTML en main y descargable en la conversación, sin compilar ni reemplazar APK, EXE o MSI y sin cambiar automáticamente las preferencias de la app. Se revisaron solicitudes de IA prestadas temporalmente: el repo conserva únicamente [tres casos generalizados](docs/AI-Review-2026-12-29.md), sin el backup ni los registros laborales. Esta revisión no modifica el motor ni incrementa su versión: el HTML vigente continúa en 1.5.0, build 36. Las correcciones de los casos identificados quedan pendientes de implementación y prueba; una anotación histórica de aplicación no se trata como prueba de éxito.

## 1.5.0 · primera estable

29/12/2026. Katherine confirmó que Dropbox funcionó en Android y pidió la primera estable, después de la candidata 1.4.0-rc.8-rev35. Se usa 1.5.0 para que Windows actualice desde 1.4.35 sin retroceder su versión. Build interno y versionCode Android 36; misma identidad, certificado, origen y upgradeCode. Se conserva main y las releases históricas.

- Configuración reorganizada en General, Sincronización, Accesibilidad y apariencia, Notificaciones, APIs de IA, Editor SQL, Modo desarrollador y Backup JSON e intercambio. Encabezados, enlaces de foco y un guardado general, conservando los controles y sus eventos.
- Las claves Gemini/OpenAI y la cuenta Dropbox se recuperan con sus almacenes del dispositivo sin contraseña adicional. Se retiran las funciones y UI de bóvedas con contraseña; los blobs antiguos no se borran. Si una clave estaba solo allí, la candidata anterior permite recuperarla y recordarla con Guardar configuración antes de actualizar.
- README y manual integrado reescritos como guías de uso actual, sin cronologías de revisiones. Se agregan instrucciones para generar claves de Gemini/OpenAI, registrar una distribución Dropbox propia y habilitar lectura/escritura. La identificación pública Dropbox sigue incluida; las claves personales no se publican ni se exportan.
- El editor SQL se abre desde Configuración. Los perfiles siguen separados de las herramientas y no son permisos de empresa. No cambia el formato del backup, las identidades ni el dialecto SQL de IA.
- Roadmap de OneDrive y Google Drive, con OAuth del distribuidor, revisión por proveedor y recuperación de conflictos. iOS continúa documentado, sin IPA.
- Nueva suite de regresión stable.cjs; diecinueve suites locales satisfactorias y APK verificada. Mapa actualizado con 17 módulos y 1.006 funciones/manejadores; 1.523 comentarios KWComment en el HTML.
- El workflow publica según status del manifiesto: stable usa prerelease false y latest. HTML, APK, EXE y MSI conservan nombres de descarga fijos. [Pruebas y evidencias](docs/Testing-1.5.0.md).
- La entrega se publica en GitHub. Katherine reemplazará manualmente los cuatro archivos de Dropbox antes de difundir el post. El borrador y la continuidad se documentan en el registro compartido existente de Drive; no se publica el post durante este trabajo.

Verificación de la estable: [ejecución Windows 52442490104](https://github.com/KathWare/WorkSpace/actions/runs/52442490104) exitosa sobre 572ac69c6a73a95253094f592d6a5f0a9ed2f3bf; diecinueve suites también en Windows y diez archivos descargados y contrastados con sus hashes. Release v1.5.0 publicada como estable y latest, EXE/MSI NotSigned. Manifiestos reales del runner incorporados y documentación/borrador confirmados en el registro compartido de Drive.

## 1.4.0 RC 8 · revisión 35

28/12/2026. Corrige la revisión 34 sobre 1bfdbb8f78d34b4fa652bbbec2369b551a461682 sin reescribir main. Se confirmó que el error reportado aparecía en Android; el cuerpo de esa petición real no se obtuvo.

- Dropbox puede devolver falta de scope como texto con HTTP 400. El diagnóstico anterior descartaba ese texto y atribuía cualquier 400 al formato. Se reconocen causas conocidas en texto/JSON y un 400 desconocido no recibe una causa inventada.
- OAuth solicita explícitamente files.content.read y files.content.write. Una autorización incompleta no sustituye la conexión anterior; los permisos nuevos habilitados en la consola requieren autorizar otra vez por dispositivo.
- Un permiso ausente no se reintenta por una vía que necesita el mismo permiso. Si fallan los dos transportes, se conservan sus dos resultados. Datos, copia remota y fecha del último guardado confirmado permanecen protegidos.
- Nueva regresión rev35.cjs, con dieciocho suites en total. Identidades y certificado nativos conservados; motor compartido y nombres Windows fijos. [Diagnóstico y permisos](docs/Dropbox-rev35.md) · [Pruebas y entrega](docs/Testing-rev35.md).

Verificación de la entrega 35: [ejecución Windows 52433387284](https://github.com/KathWare/WorkSpace/actions/runs/52433387284) exitosa sobre d04d36f778918d950f69124a203f3d5c12f1ca2e, dieciocho suites también en Windows y diez archivos de la candidata descargados con tamaños/hashes correctos. EXE/MSI NotSigned. Se agregó el aviso al registro compartido existente de Ariadna conservando identidad y contenido, sin declarar resuelta la conexión real.

## 1.4.0 RC 8 · revisión 34

28/12/2026. Candidata conjunta que corrige la revisión 33 sin reescribir main ni migrar los registros.

- Conexiones y claves de IA, proveedor/modelo y Dropbox dentro de Configuración; Guardar configuración conserva todos los apartados mediante sus almacenes respectivos. El asistente vuelve a la solicitud después de guardar y conserva su borrador.
- Identificación pública Dropbox incluida en el HTML, igual a la aplicación ya distribuida. No se pide al usuario crear una aplicación ni copiar su App key. PKCE temporal recuperable, enlace visible y sin una redirect_uri inventada para el HTML; se conserva la autorización ante errores temporales.
- Descarga normal más alternativa oficial de enlace temporal ante HTTP 400 o transporte sin metadatos. Diagnósticos de permiso, autorización, cliente y referencia sin mostrar tokens.
- Base común por cuenta/app; combinación automática de cambios compatibles. Conflictos reales, borrado contra edición, identidad y relaciones inválidas requieren revisión. Comprobación atómica de ediciones concurrentes, sin ejecutar reglas en la recepción.
- Se conservan archivo y fecha del backup local, perfiles por dispositivo, historial de IA, identidades nativas y certificado Android. Los instaladores se mantienen como WorkSpace.exe y WorkSpace.msi.
- Nueva suite de regresión y batería de diecisiete suites. [Uso y referencias de otras apps](docs/Dropbox-rev34.md) · [Pruebas y entrega](docs/Testing-rev34.md). La conexión real reportada por Katherine no se declara validada por simulaciones.


Verificación de la entrega 34: [ejecución Windows 52424536990](https://github.com/KathWare/WorkSpace/actions/runs/52424536990) exitosa sobre 7bfced0b0f01426805f4b1ca9784648e734da1fb; diecisiete suites en Windows y diez archivos publicados y descargados con hashes correctos. EXE/MSI NotSigned. El aviso de continuidad quedó en el registro compartido existente de Ariadna, preservando su contenido e identidad.

## 1.4.0 RC 8 · revisión 33

28/12/2026. Candidata en pruebas. Sustituye la 32 con un único botón Sincronizar y preferencias Local (JSON), Dropbox o Ambos dentro de Configuración. No se borran datos ni se migra su identidad.

- Dropbox solo no genera un archivo local; Ambos informa resultados individuales. La base interna local permanece en todos los casos. Destino y automático se recuerdan fuera del backup portable, conservando la conducta real de los modos previos.
- Estados y fechas confirmadas vuelven a la región accesible del botón; se conserva el resultado al reabrir. Se distinguen fallo, cancelación y descarga sin confirmación de escritura.
- Descarga Dropbox mediante GET, sin cuerpo ni Content-Type de subida. El HTTP 400 conserva su referencia de petición sin exponer tokens. La causa de un error real se comprueba en el dispositivo, no se inventa a partir de una simulación.
- Conflicto persistente por cuenta. Revisar no habilita sobrescribir: la importación confirmada vincula automáticamente la revisión, o la persona elige explícitamente conservar su copia local. Se usa update con revisión exacta; un cambio remoto posterior bloquea de nuevo.
- Automático local solo con archivo ya autorizado; sin selectores ni permisos nuevos. En contenedores nativos puede quedar pendiente el archivo local mientras Dropbox se guarda. Se conservan cancelación, concurrencia y fechas previas ante errores.
- Se entregó el aviso de continuidad a Ariadna mediante su registro compartido existente, preservando contenido, identidad y ubicación. No se modificó el Workspace privado.
- Verificación de entrega: [ejecución Windows 52386455357](https://github.com/KathWare/WorkSpace/actions/runs/52386455357) exitosa sobre 35ab936655e783474f4e7e72fecf6a92b1e27cf1, con dieciséis suites y diez archivos publicados.
- Windows publica WorkSpace.exe y WorkSpace.msi con nombre de candidata WorkSpace; el tag y las versiones internas mantienen el historial. Android 33 conserva identidad y firma. [Contrato, migración y referencias](docs/Sync-rev33.md) · [Pruebas y compilaciones](docs/Testing-rev33.md).

## 1.4.0 RC 8 · revisión 32

28/12/2026. Candidata en pruebas. Corrige el error «Unexpected end of JSON input» de la 31: una respuesta conversacional sin SQL dejaba disponible Validar con el borrador vacío. No hubo una lectura de un archivo de backup en ese recorrido.

- Una explicación no es una propuesta aplicable. Validar queda deshabilitado sin borrador; la aprobación solo se habilita después de validar cambios reales. Un nuevo envío borra el SQL anterior. Las respuestas API/modelo vacías o incompletas tienen un diagnóstico comprensible.
- Preparar solicitud de propuesta SQL recupera el pedido para revisarlo y autorizar otro envío; no llama al proveedor ni consume otra solicitud automáticamente. Las instrucciones exigen SQL concreto cuando se pide un cambio y hay contexto suficiente.
- Quince suites, incluida la reproducción de explicación sin SQL con Gemini/OpenAI, parche SQL de una regla ficticia, descarte de borrador anterior y respuestas truncadas. [Evidencias](docs/Testing-rev32-native.md).
- Android versionCode 32 con aplicación y certificado persistentes. Windows 1.4.32 con identidad, origen y upgradeCode conservados. HTML, APK y EXE/MSI se entregan por GitHub Releases con hashes y firma real documentados. La APK 31 preparada localmente se sustituye antes de publicarse; la candidata 29 anterior y el historial se conservan.
- [Integración iOS](docs/iOS.md) documentada: motor común, puente Swift, Keychain, documentos, Dropbox, avisos, macOS y distribución. No hay proyecto iOS ni IPA generada.
- Verificación final: [ejecución Windows 52365794294](https://github.com/KathWare/WorkSpace/actions/runs/52365794294) exitosa sobre d67332c3ce7a6f4c8d3f9c1cf0423fa372b4d3b7; quince suites en Windows, EXE/MSI publicados como NotSigned y los diez archivos de la candidata disponibles.
- Se mantienen el backup, los perfiles y los comentarios KWComment. Se incorporan las actualizaciones de metodología de la otra conversación. No se declara actualizada la copia de Dropbox ni validado el uso físico con lectores de pantalla.

## 1.4.0 RC 8 · revisión 31 (solo HTML)

28/12/2026. Candidata en pruebas sobre `bbf5c4012bfaee608d2d71e6a04c03bdc5f3eff4`. Retoma el contrato: persona final con editor visual, desarrollo e IA con SQL interno; JSON como representación e intercambio, sin editor público de planes.

- Perfiles Básico/Enterprise independientes de herramientas visuales/SQL, persistentes y compatibles con los modos anteriores. No se modifican registros al cambiar de perfil. No se presentan como roles de seguridad ni colaboración multiusuario.
- Contexto visual para revisar datos compartidos; SQL técnico solo en desarrollo. La IA propone SQL, se rechaza el plan JSON y se conserva el historial de validación, aprobación y aplicación. El perfil se incluye en el contexto y un cambio invalida la revisión anterior.
- Editor visual de listas, propiedades y valores complejos; simuladores con controles visuales. Conserva falso, cero, vacío e identidades. Las propuestas técnicas se cargan y descargan como SQL; los backups JSON continúan como archivos.
- HTML original comentado con prefijo común `KWComment` en todos los comentarios y marcadores buscables; mapa de código y verificación de equivalencia sintáctica de la etapa de anotación. Se conservan los módulos y capas históricas.
- Bordes claros con mayor contraste, diálogos acotados y regiones principales de tablas anchas enfocables. Auditoría de colores declarados; pendiente la revisión visual real y los lectores de pantalla.
- [Arquitectura y capacidades pendientes](docs/Architecture-rev31.md), [pruebas](docs/Testing-rev31.md) y manuales actualizados. Entrega solo HTML solicitada; APK y Windows permanecen en 29.

## 1.4.0 RC 8 · revisión 30 (solo HTML)

28/12/2026. Candidata en pruebas. Corrige la regresión del backup local en la revisión 29 publicada en `13d3a64432bde58f401d2caa16bd99e8fdcb52a7`: el botón nuevo volvía a pedir un archivo en cada guardado y no recuperaba su fecha. Conserva el historial; no retrocede el motor ni los registros.

- Guardar backup JSON reutiliza el archivo y la ubicación elegidos y los recupera en IndexedDB al reabrir, incluso desde la preferencia anterior. El permiso se comprueba al guardar.
- Muestra el archivo y la fecha/hora del último guardado local; recupera la fecha legada. Solo avanza al cerrar correctamente la escritura. Se conserva en IndexedDB y localStorage.
- Permite guardar en otro archivo y olvidar el destino sin borrar el archivo ni la fecha. Cancelaciones, permisos denegados y errores conservan los valores anteriores.
- Dropbox mantiene su estado independiente. JSONL y copias previas a importar no cambian el destino recordado ni la fecha; una descarga preparada tampoco se presenta como un guardado confirmado.
- Manual integrado, documentación, catálogo y manifiesto actualizados; regresiones con archivos y permisos simulados. [Validación y límites](docs/Testing-rev30.md).
- Entrega solo HTML por pedido de Katherine. APK y Windows permanecen en revisión 29 con sus bytes, hashes e identidades. La revisión 29 de Releases no se modifica; el commit omite el flujo automático de paquetes.
- Criterio de distribución documentado el 28/12: los pedidos laborales se entregan como HTML en main y archivo descargable en la conversación; los personales incluyen Windows y Android. Se conserva un motor único y la versión real de cada paquete. Este ajuste documental no cambia el motor 30.
- Evaluación iOS registrada en el [Roadmap](docs/Roadmap.md): prueba web con Safari/VoiceOver primero; Capacitor y distribución TestFlight requieren adaptación nativa y configuración Apple. No se genera ni se publica un paquete iOS en esta evaluación.

## 1.4.0 RC 8 · revisión 29

28/12/2026. Candidata en pruebas. Recupera y completa la copia de trabajo iniciada el 27/12, que no había sido publicada. Amplía la revisión 28 sin eliminar su historial.

- Selector de sección con encabezado H2; exportación e importación con encabezados y avisos separados; selectores de archivo etiquetados y salto al encabezado de registros.
- Modos Usuario, Completo y Desarrollador. Guardado Local, Dropbox manual o automático independiente del modo de uso y recordado por dispositivo.
- Guardar backup JSON independiente de sincronizar. Selector de documentos nativo Android sin permisos generales de almacenamiento.
- Windows: contenedor Tauri 2 con el mismo HTML, selector nativo de backup, autorización externa Dropbox y avisos con la app abierta; flujo Windows de GitHub Actions que genera EXE/MSI y publica la candidata con hashes y estado de firma Authenticode.
- Entrega verificada: ejecución Windows 52224311568 exitosa y paquetes publicados en la candidata v1.4.0-rc.8-rev29. Cargo.lock conserva la resolución usada; instaladores Windows NotSigned y firma Android persistente verificada. Dropbox sigue pendiente de sesión web para conservar su archivo y enlace.
- IA con catálogo SQL y respuesta SQL, compatible con planes JSON anteriores; KathWare ID para elementos y definiciones, incluidos campos y tipos en el catálogo resumido. Se corrigen filtros por código público y formato SQL de parches parciales.
- Historial de contexto, propuesta, SQL aplicado, cambios por registro y tokens; memoria opcional de ejemplos pertinentes y exportación JSONL de cambios aprobados para entrenar después un modelo local.
- Explorador SQL de base, tipos, secciones, cantidades y campos. Auditoría del propio código público y sugerencias como registros ordinarios pendientes.
- Pruebas de Gemini/OpenAI y Dropbox simulados, conservación de datos e historial, cancelación de guardado y reapertura. Ver [validación](docs/Testing-rev29.md).
- Android versionCode 29, misma identidad, firma y origen. La nueva función nativa requiere compilación Gradle completa.

## 1.4.0 RC 8 · revisión 28

24/12/2026. Candidata en pruebas. Corrige la revisión 27 publicada en `9c809337722be953b37e3ce269113f0eddbde599` (motor `0951f978238a3e2b5d560797380bac6ae4c3e021`), sin borrar su historial.

- Corrige la selección de secciones para solicitudes de IA: conserva solo las definiciones elegidas, su tipo y sus identidades en el contexto completo y resumido.
- Los lotes seleccionados pueden editar definiciones. Se rechazan referencias individuales fuera de selección; los lotes por tipo respetan la selección explícita.
- Los cambios parciales de definición se completan con el registro local antes de validar. Renombrar conserva campos, referencias, contenido e identidades. Se resuelven alias de templateId existentes sin buscar por nombre.
- Agrega `removeSuffix` / `REMOVE_SUFFIX`, con comparación opcional sin distinguir mayúsculas y eliminación solo al final. El ejemplo de « (Copia)» usa una expresión general, sin regla permanente.
- La aprobación permanece deshabilitada cuando no hay cambios reales. El contrato para la IA ya no incluye preferencias predeterminadas que el proveedor podía copiar a una propuesta ajena a la configuración.
- Nueva regresión completa desde selección → proveedor simulado → validación → aprobación → aplicación y reapertura, con 123 secciones. [Pruebas y límites](docs/Testing-rev28.md).
- HTML y APK 28 se entregan juntos en main, con versionCode 28, misma identidad y firma. Sustituye a la revisión 27 para pruebas; no es un retroceso ni una declaración de estabilidad.

## 1.4.0 RC 8 · revisión 27

24/12/2026. Candidata en pruebas.

- Sincronizar reemplaza la descarga del backup principal en Android. El modo automático se recupera y reintenta cambios pendientes con la app abierta, incluye cambios guardados por las vistas anteriores y detiene sobreescrituras ante un conflicto de revisión.
- Borradores en la sección actual, solicitudes Pendiente/Enviada con historial y cuadro limpio después de guardar, enviar, buscar o cerrar. Guardar configuración vuelve a la vista anterior.
- Conjuntos locales por sección, tipo o Workspace, sin IDs individuales. Se valida antes de aplicar y se muestra un resumen con cantidades; el detalle se solicita aparte.
- Editor SQL de la base local en modo desarrollador. SELECT por sección, tipo y Workspace; lotes con filtros y expresiones; protección contra confirmaciones obsoletas.
- KathWare ID oculto por defecto, encabezados de fila basados en el título, nombres visibles en las asociaciones de clasificaciones y enlaces a KathWare/GitHub.
- Importación: UID antes que ID legado, códigos locales conservados, colisiones nuevas renumeradas y procedencia de copias para reconciliar futuras combinaciones. Restaurar valida códigos internamente.
- Roadmap de Drive, OneDrive, PDFs de MyTherapy y distribución de actualizaciones.
- versionCode 27, misma firma e identificador Android que la APK 26.

Corrección de publicación: se incorporan a main el HTML 27, la APK entregada y sus manuales, que habían quedado en una rama. Se actualizan los enlaces, el catálogo, los ejemplos y la guía Android. El motor publicado coincide byte a byte con el HTML incluido en la APK. El [proceso de publicación y retrocesos](docs/Release-Process.md) registra la causa y el criterio para futuras entregas.

## 1.4.0 RC 8 · revisión 26

- Integra notificaciones locales de Capacitor en Android y restaura el icono de KathWare WorkSpace.
- Corrige la importación de paquetes de definiciones y la reconstrucción de secciones de respaldos antiguos.
- Actualiza la documentación y las pruebas sintéticas de importación, visibilidad y numeración.
- La compilación firmada requiere el almacén persistente y su contraseña correspondiente.

## 1.4.0 RC 8 · revisión 25

- Selector de sección en la parte superior y elementos como vista inicial.
- Campo común para buscar, guardar borradores, enviar y guardar solicitudes de IA.
- Solicitudes con estados e historial; notas Markdown individuales y códigos de solo lectura.
- Proyecto Android con Capacitor sobre el mismo HTML y flujo de firma persistente.
- Compilación Android pendiente de verificar en un entorno con SDK y clave de firma.

## 1.4.0 RC 8 · revisión 21

- Bóveda opcional del navegador con Web Crypto e IndexedDB.
- Recuerdo opcional de la conexión Dropbox y guardado local de su App key público.
- Se conserva el almacenamiento nativo Android y la bóveda con contraseña.

## 1.4.0 RC 8 · revisión 20

- Guardado de claves de IA y conexión Dropbox mediante Android Keystore.
- Flujo de firma persistente para actualizaciones Android.
- Configuración pública de Dropbox al compilar Android.

## 1.4.0 RC 8 · revisión 19

- Importación con vista previa y combinación de coincidencias.
- Configuración separada por ámbito y calendario opcional.
- Dropbox: autorización por cuenta con configuración de distribución.
- Se retiró el aviso antiguo de beta y se actualizaron mensajes.

# Historial de Workspace

## 1.4.0 RC 8 — revisión 18

Agrego el diario local de consultas, el modo de desarrollo, la entrada de lenguaje natural y el contexto SQL de reglas autorizadas.

## 1.4.0 RC 8 — revisión 13

Reemplazo las acciones específicas del asistente por contexto de esquema y formatos. Agrego INSERT SELECT sobre plantillas y archivos, coincidencias locales y vista previa de resultados por plantilla antes de aplicar.

## 1.4.0 RC 8 — revisión 12

Permito leer identificadores del origen al copiar o mover, evalúo expresiones por registro y exijo autorización para cambios de configuración general. Agrego una acción para extraer URL de enlaces Markdown en propuestas.

## 1.4.0 RC 8 — revisión 11

Distingo la cancelación del tiempo máximo de la solicitud y muestro el modelo en espera en el diagnóstico de IA.

## 1.4.0 RC 8 — revisión 10

Agrego reintentos limitados con espera ante HTTP 503 de Gemini y selección de otro modelo en modo automático. Mejoro los avisos y documento el posible costo de los reintentos.

## 1.4.0 RC 8 — revisión 9

Mejoro los errores de evaluación por campo y registro, valido la conversión numérica y agrego una revisión explícita de índices de fragmentos SQL. Ajusto las instrucciones de generación para evitar cambios de configuración no solicitados.

## 1.4.0 RC 8 — revisión 8

Integro la IA con borradores y acciones en lote, con adjuntos locales y consultas de solo lectura en tablas. La clave desbloqueada permanece en memoria durante la sesión de la página. Actualizo las guías de uso y de IA.

## 1.4.0 RC 8 — revisión 7

Agrego análisis local por partes de JSON, CSV y Markdown desde el asistente, propuestas SQL de importación y selección de filas con revisión previa. La lectura admite archivos de hasta 256 MiB.

## 1.4.0 RC 8 — revisión 6

Muestro las propuestas del asistente en SQL editable de Workspace, con importación y descarga SQL. Corrijo la resolución de identificadores ausentes y muestro comparaciones en tablas antes de aplicar.

## 1.4.0 RC 8 — revisión 5

Sustituyo el acceso específico de migración por propuestas de IA basadas en expresiones declarativas reutilizables. Los lotes admiten filtros, condiciones, transformaciones y aplicación de reglas con revisión previa.

## 1.4.0 RC 8 — revisión 4

Agrego contexto resumido y operaciones por lote con extracción de sufijos. La migración local a una plantilla permite calcular WorkItemID desde el título y revisar el resultado antes de guardar.

## 1.4.0 RC 8 — revisión 3

Amplío la búsqueda local del asistente por tipo y campos disponibles de elementos, plantillas, campos, clasificaciones y reglas. Incluyo selección de definiciones y búsqueda sin distinguir tildes.

## 1.4.0 RC 8 — revisión 2

Corrijo la selección de contexto del asistente. Ahora permite elegir plantilla y buscar elementos dentro del diálogo, incluso sin selección previa. El límite de 100 se aplica a los elementos elegidos.

## 1.4.0 RC 8

Amplío el asistente con planes revisables para elementos, definiciones y preferencias. Incluyo movimiento y copia entre plantillas, reutilización de reglas, edición SQL y tablas visuales para reglas de plantillas existentes. Agrego una bóveda local opcional con cifrado y contraseña, excluida de backups y exportaciones.

## 1.4.0 RC 7 — revisión 5

Corrijo la selección automática de Gemini: prioriza modelos actuales de texto y excluye Gemini 2.5, cuyos metadatos pueden seguir apareciendo aunque la generación falle. Las opciones manuales incluyen Gemini 3.5 Flash-Lite y 3.8 Flash.

## 1.4.0 RC 7 — revisión 4

El asistente muestra el proveedor, etapa, modelo y código HTTP del fallo en un diagnóstico seleccionable sin clave ni contenido del pedido. La selección automática reintenta solo ante un error identificado como modelo no disponible.

## 1.4.0 RC 7 — revisión 3

El asistente elige automáticamente un modelo de texto disponible para la clave al generar. Se conserva la selección manual como alternativa.

## 1.4.0 RC 7 — revisión 2

Hago visible Asistente de IA junto a Borradores y agrego acceso desde Configuración. El manual integrado indica ambas ubicaciones.

## 1.4.0 RC 7 — asistente opcional de IA

Agrego generación a pedido con Gemini u OpenAI, clave en memoria, revisión del contexto y validación de definiciones antes de guardar. Las reglas propuestas quedan deshabilitadas. El motor funciona sin IA y no exporta claves ni configuraciones automáticamente.

## 21/12/2026 — documentación de RC 6

Agrego el contrato del motor, la guía para asistentes de IA y las instrucciones de contribución y seguridad. Documento la asistencia opcional con API propia como propuesta futura. La lógica del motor no cambia.

## 1.4.0 RC 6 — configuración portátil (21/12/2026)

Agrego acceso directo para importar workspace.json y guardar reglas y estructura sin elementos ni sesiones. El HTML compartido conserva únicamente el esquema del motor; cada instalación importa su configuración.


## 1.4.0 RC 5 — motor sin configuración personal (19/12/2026)

El HTML ya no instala reglas, clasificaciones ni plantillas de ejemplo. Las definiciones existentes siguen en IndexedDB. Se separa el esquema del motor del JSON de cada instalación y se agrega exportación e importación de todas las reglas o las seleccionadas, incluyendo sus dependencias, sin elementos. El demo público es ficticio y opcional. Se conserva la validación del motor y la revisión previa a la ejecución.

## 1.4.0 RC 4 — ciclos e intercambio

Se corrige el cambio de sprint en tickets, se sincronizan los ciclos en modo automático mientras Workspace está abierto, se ubican las reglas manuales en acciones en lote y se agregan descargas CSV y Markdown. Se incorpora una plantilla Jira y una regla manual con URL base configurable.

## 15/12/2026 — repositorio público independiente

- Se publica el código de 1.4.0 RC 1 con sus seis suites y definiciones.
- Se agrega un backup de prueba con ocho registros ficticios.
- Se actualizan las referencias a KathWare y se reemplaza el dominio interno del ejemplo de tickets por example.atlassian.net.
- Se conserva la versión funcional RC 1; esta migración no la promueve a estable.

## 1.4.0 RC 2 — traslados y copias (15/12/2026)

Se agregan acciones para mover y duplicar registros entre plantillas, duplicar plantillas con sus definiciones y administrar el tipo URL. Las copias de reglas quedan desactivadas hasta su revisión. Se retira la regla automática de ciclos que permanecía pendiente. Los ejemplos públicos usan datos ficticios. La validación con lector de pantalla continúa pendiente.

# Historial registrado de KathWare Workspace

## 1.4.0 RC 1 — preparación de publicación (11/12/2026)

Corrijo la edición del campo asociado a una clasificación y la presentación de notas con formato al conservar un tipo textarea histórico. Las reglas manuales validan fechas reales y guardan el resultado de la regla elegida sin ejecutar de nuevo el conjunto de reglas; esto permite conservar las entradas de la búsqueda de registros relacionados. Normalizo las identidades en la escritura y evito reescribir registros ya migrados por vínculos opcionales vacíos.

Actualizo las pruebas que todavía esperaban etiquetas y comportamientos anteriores, mantengo desactivada la automatización de ciclos pendiente y agrego una suite para entradas, vista previa, confirmación, reutilización de relaciones y rechazo de revisiones obsoletas. El candidato necesita la ronda humana con NVDA y datos de prueba antes de promoverse a estable.


## 1.4.0 Beta 18 — reglas manuales con entradas y relaciones SQL (10/12/2026)

Agrego entradas para solicitar datos al ejecutar reglas manuales y una acción genérica para encontrar o crear un registro de otra plantilla y relacionar ambos registros. La revisión muestra los cambios y solo los guarda después de confirmar. El README de la aplicación incluye un simulador de Jira con datos ficticios para aprender y probar la sintaxis sin tocar los datos guardados. La activación automática al abrir la aplicación o por fecha sigue pendiente y no aparece como opción disponible.

## 1.4.0 Beta 17 — Relaciones navegables e interfaz más clara (4/12/2026)

Convierto las relaciones visibles entre elementos en enlaces que cambian a la plantilla correcta, despejan filtros que ocultarían el destino y abren su fila. Quito el panel «Ciclo y automatizaciones» de la vista principal y conservo la ejecución manual en su sección plegable con un propósito explícito. Cambio el botón contextual a «Crear registro» y explico el selector de tipo y plantilla. Amplío la guía para que documente cómo crear y administrar elementos, plantillas, campos, clasificaciones y reglas. El motor de reglas y los cálculos integrados se conservan.

La revisión de publicación confirma que el paquete aún debe presentarse como Beta: quedan validaciones de navegador y tecnologías de asistencia en entornos reales. La activación automática al abrir la aplicación o por fecha queda pendiente para una versión futura y no forma parte de Beta 17.

**Aclaración del 6/12/2026:** sincronizo el README y la guía incluida. Aplicar SQL actualiza el borrador y sus tablas; Guardar registro conserva los cambios. Agrego un ejemplo de simulación reproducible con las claves de Mis Tareas. No cambia el motor de reglas ni la versión de los datos.

## 1.4.0 Beta 16 — Edición de reglas completamente tabular (2/12/2026)

Organizo la edición completa de reglas en tablas: datos principales, eventos, plantillas, condiciones, acciones, parámetros, resultados, dependencias, SQL y simulación. El editor visual de expresiones reemplaza sus controles anidados por filas con nivel, argumento, tipo, valor y acciones. La guía incluida y el README del repositorio incorporan un tutorial paso a paso de SQL de reglas, una tabla de cláusulas, ejemplos y una referencia para traducir los operadores del motor al código SQL admitido. La sintaxis sigue limitada a reglas; no agrega edición de consultas ni tablas de datos.


## 1.4.0 Beta 15 — Editor SQL sincronizado para reglas (2/12/2026)

Agrego SQL como representación editable de la lógica de reglas, sincronizada con los controles visuales. El lenguaje cubre eventos, plantillas, parámetros, condiciones, acciones ordenadas, resultados y dependencias dentro de las capacidades existentes del motor. Aplicar SQL actualiza las tablas visuales; cambiar las tablas vuelve a generar el código. El SQL de reglas no ejecuta consultas generales ni modifica registros de trabajo. Actualizo el manual incluido y la guía del repositorio.


**Autora:** Katherine Vargas
**Documentación reorganizada:** 25/11/2026

Separé de la portada del repositorio estas notas sobre Workspace. Son el historial
que tenía registrado allí; no representan una actualización nueva de la aplicación.
Los cambios de Accessibility Player y de los snippets de WPCode van por separado.

## 1.4.0 Beta 14 — Manual claro y edición tabular de reglas (2/12/2026)

Conecto el botón «Manual / README» con la guía incluida en el HTML y ordeno la documentación para que explique la aplicación actual. Las condiciones sencillas y las acciones se crean y editan en tablas con filas claras; los grupos anidados y cálculos conservan su editor avanzado. Agrego explicaciones de argumentos, valores admitidos, operaciones, eventos, parámetros y orden de ejecución. En el constructor, el contexto y los valores de listas se eligen con controles nombrados.

## 1.4.0 Beta 13 — Administración universal de registros (1/12/2026)

Unifico la gestión de elementos, plantillas, clasificaciones, campos y reglas desde una tabla con búsqueda, filtros, selección múltiple, edición, archivo, eliminación y orden manual. El selector prioriza el tipo de registro y luego la plantilla. Los campos se administran desde un catálogo independiente y pueden asociarse o quitarse de una plantilla sin perderse del catálogo. Se pueden consultar reglas y asignarlas a plantillas. Tickets admite clasificaciones y relaciones configurables. El HTML completo incorpora las definiciones; el JSON portable permite importar, exportar y editar el Workspace.

## 1.4.0 Beta 12 — Administración de campos en tabla (1/12/2026)

Reúno la configuración de los campos de una plantilla en una tabla editable
dentro de «Administrar plantillas». La opción separada para agregar campos sin
ver los existentes deja de estar disponible; se agrega desde la misma tabla.

## 1.4.0 Beta 11 — Cálculos claros y reglas manuales válidas (1/12/2026)

Separo los datos generales del calendario de los resultados que dependen de un
registro seleccionado. Expreso el sprint, la fecha de vencimiento y el estado
en lenguaje directo; los resultados se actualizan al cambiar la selección.
La ejecución manual aclara el alcance y diferencia registros revisados,
coincidencias y cambios. Las reglas que necesitan un cambio previo no aparecen
como acciones manuales independientes; “Limpiar RITM” conserva su uso al
cambiar de ciclo o migrar.

## 1.4.0 Beta 10 — Ordenamiento accesible (1/12/2026)

Alineo las prioridades iniciales con el backup para reconocer los valores
guardados. N/A queda al final en ambos sentidos. Ordenar por otra columna
reemplaza el criterio anterior; el encabezado activo informa dirección y los
demás indican que no ordenan, tanto al pasar el puntero como para lectores de
pantalla.

## 1.4.0 Beta 9 — Categorías e intercambio de reglas (1/12/2026)

Actualizo las categorías de inicio al backup aportado y sincronizo los valores
en WorkSpace.html y workspace.json. Aclaro que las reglas se exportan dentro de
las definiciones, explico las opciones de importación y resumo su contenido antes
de aplicar cambios.

## 1.4.0 Beta 8 — Reglas y acciones más claras (1/12/2026)

La búsqueda general siempre incluye título, descripción y notas. Quito título y
descripción de las acciones en lote para todos los tipos de registro y elimino
filtros redundantes, incluidos los que pudieran quedar guardados en vistas
anteriores. Los resultados que necesitan un registro seleccionado ahora lo
indican; traduzco los valores comunes a lenguaje cotidiano y calculo el estado
del vencimiento con la fecha del registro. Aclaro que ejecutar una regla primero
muestra los cambios y requiere confirmarlos.

## 1.4.0 Beta 7 — Acciones y filtros seguros (30/11/2026)

El contador de selección usa un H2 dentro del panel desplegado, y el conteo de
registros visibles usa un H2 antes de la tabla. Excluyo Descripción de las
acciones en lote para evitar cambios masivos riesgosos. Quito los filtros
adicionales de Título y Descripción porque la búsqueda general ya contempla
esos campos.

## 1.4.0 Beta 6 — Conteo y acciones en lote (30/11/2026)

Muevo el conteo de registros visibles debajo de Acciones en lote y antes de la
tabla. El summary contraído no incluye otro encabezado. Aclaro las etiquetas de
sprint y simplifico las acciones del panel.

## 1.4.0 Beta 5 — Fechas, filtros y lotes directos (30/11/2026)

Unifico los avisos y filtros sobre la misma plantilla, búsqueda y filtros activos,
con cantidades por opción. Una regla general calcula el vencimiento a partir del
campo de fecha declarado, sin exigir un sprint. Conservo elegibilidad y revisión
según las definiciones de la plantilla.

Agrupo Sprint y Asignación de sprint en un solo filtro y adapto las modalidades
guardadas. Agrego encabezados a las secciones de lote; aplicar los valores
seleccionados no exige casillas Cambiar ni otra confirmación. No cambiar y Vaciar
se distinguen de false, cero y listas vacías. Mantengo las operaciones destructivas
con su confirmación.

Las reglas iniciales conservan fechas expresas y sprints ya asignados al editar
otros campos. Las personalizaciones de reglas permanecen intactas. Paquetes y
clonaciones conservan las dependencias generales de vencimiento.

Verificación: cinco suites de DOM, casos de fechas en zona horaria argentina y
comprobación local de la copia del backup aportado. Chrome/NVDA real pendiente.
Detalles en [Regresiones Beta 5](docs/REGRESSION-1.4.0-Beta-5.md).

## 1.4.0 Beta 4 — Regresiones de interfaz y compatibilidad (27/11/2026)

Recupero notas Markdown, CSV y JSON en detalle y edición aunque estén ocultas
como columnas; agrego al editor universal la vista previa del borrador que
había quedado desconectada. Conservo los enlaces anteriores y los encabezados
de contenido, cronómetro e historial.

Las relaciones empiezan contraídas y se eligen mediante búsqueda de título,
descripción o contenido, sin listas completas de casillas ni UID visibles.
Recupero encabezados de filtros, grupos de sprint declarados en JSON y la
adaptación de las vistas guardadas anteriores.

Corrijo la importación de listas personalizadas, campos de Tickets y opciones
de visibilidad. Las actualizaciones de plantillas son aditivas y conservan
campos y columnas propios. Distingo en la interfaz el backup completo del
paquete de definiciones sin datos.

Verifico las cuatro suites de DOM, incluida ui-regressions, y una copia local
del backup aportado con comparación completa de registros, sesiones y
preferencias. Los datos reales y el programa privado de esa comprobación no
forman parte del repositorio. No cambié los archivos originales ni las otras
aplicaciones. Chrome/NVDA/File System Access siguen pendientes.

Detalle de causas, fuentes y límites en [Regresiones Beta 4](docs/REGRESSION-1.4.0-Beta-4.md).

## 1.4.0 Beta 3 — integración y pruebas internas (26/11/2026)

Conservo un solo `WorkSpace.html` activo e incorporo `workspace.json` como
paquete de definiciones. Integro los avances del repo 1.3.5 y del artefacto
Beta 2 sin descartar la creación de campos durante importaciones a plantillas
existentes. Los archivos históricos no se eliminan.

- Adapto configuraciones anteriores a definiciones universales en config.engine,
  conservando la misma IndexedDB y sin reescribir tareas al abrir.
- Integro 61 operaciones y 15 reglas iniciales, condiciones anidadas Y/O/NO,
  parámetros, resultados, dependencias, simulación y acciones ordenadas.
- Migro los comportamientos operativos de Mis Tareas y Tickets a JSON; el
  formulario, la edición rápida y los lotes aplican el mismo recorrido de reglas.
- Unifico edición, visualización, filtros y lotes para los tipos de registro;
  mantengo título obligatorio y descripción opcional.
- Agrego campos tipados, clasificaciones simples/múltiples, selección de
  referencias por título, columnas configurables y relaciones sin ciclos.
- Conservo el historial manual y de revisión en el editor y la vista previa;
  el backup completo conserva configuración de inicio, sesiones y datos extra.
- Incorporo importación/exportación selectiva de workspace.json, revisión de
  conflictos, clonación con remapeo, restauración atómica y comprobación de
  cambios concurrentes. Las importaciones no ejecutan reglas de negocio.
- Reviso las opciones retiradas de clasificaciones antes de reasignar datos;
  los tipos incompatibles no se cambian silenciosamente. Conservo también las
  marcas de fecha/hora con zona y las referencias cuyo destino no está disponible.
- Las reglas de apertura o fecha se revisan antes de aplicar sus cambios.
  Las ejecuciones manuales tienen un historial separado de las definiciones.

**Validación:** suites reproducibles con jsdom y fake-indexeddb y comprobación
sintáctica del script. Se utilizaron exclusivamente datos sintéticos, incluyendo
104 registros históricos. Se cotejó la presencia de las funciones desde
0.19.14; no se declara paridad exhaustiva ni pruebas NVDA/Chrome con datos reales.
El navegador del entorno no pudo acceder al servidor de pruebas local.

## 1.4.0 Beta 1 / Beta 2 — antecedentes de conversación (26/11/2026)

Los artefactos compartidos preparaban el intérprete declarativo, persistencia,
importación/exportación y simulación. La Beta 2 todavía conservaba el motor
heredado como vía principal. Integro su contenido en la entrega activa; no agrego
más HTML por versión al repositorio ni atribuyo commits anteriores inexistentes.

## 1.3.5 Beta — inicio configurable

El commit previo del repositorio incorporó inicio en el selector, última
plantilla o una plantilla específica. La nueva entrega conserva esa preferencia
y su exportación en los backups.

## Versiones registradas en el README anterior

| Versión | Implementaciones y cambios |
|---|---|
| **1.3.4 Beta** | Creación de campos durante el mapeo de importación, nombre y tipo configurables; persisten dependencias de campos heredados y falta validación funcional. |
| **1.3.3 Beta** | Paquetes JSON de plantillas, importación aditiva, remapeo de relaciones internas y campos nuevos desde columnas. Validación sintáctica; pruebas de navegador pendientes. |
| **1.3.2 Beta** | Tabla dinámica, aislamiento de clasificaciones y ajustes visuales. |
| **1.3.1 Beta** | Persistencia, filtros, acciones en lote y editor de reglas. |
| **1.3.0 Beta** | Administración de plantillas y relaciones. |
| **1.2.3 Beta** | Recuperación de preferencias de accesibilidad. |
| **1.1.9 Beta** | Primer núcleo declarativo de clasificaciones y reglas por plantilla, migración no destructiva de las listas de Mis Tareas, validación de operadores y acciones permitidos y ejecución de reglas habilitadas al guardar. El editor visual y la migración completa de reglas heredadas quedan pendientes. |
| **1.1.9 Beta (continuación)** | Filtro de vencimientos por plantilla; creación y edición de elementos de plantillas distintas de Mis Tareas; campos adicionales configurables por plantilla. Pendiente: reglas y clasificaciones compartidas. |
| **1.1.6 Beta** | Núcleo declarativo de clasificaciones y reglas por plantilla; ejecución controlada de reglas habilitadas. |
| **1.1.5 Beta** | Vistas predeterminadas independientes por plantilla; persistencia de preferencias de vista en IndexedDB y backups JSON; recuperación de la configuración al cambiar de plantilla y migración de preferencias globales anteriores. |
| **1.1.4 Beta** | Importador universal: elección del campo de coincidencia **después** de mapear columnas; actualización de campos seleccionados de registros existentes sin imponer descripción como identificador; conservación de campos no importados. |
| **1.1.3 Beta** | Incorporación del flujo de importación CSV/JSON/Markdown para agregar o actualizar elementos en plantillas, con asignación de columnas, previsualización, confirmación y protección frente a coincidencias ambiguas. Uso posible con tickets o requerimientos de ServiceNow, sin depender de ese sistema. |
| **1.1.2 Beta** | Corrección del error de ejecución causado por la llamada a `applyAppearance()` durante la importación de backups. |
| **1.1.1 Beta** | Importación de backups JSON de Mis Tareas en la base independiente de Workspace, con validación, previsualización, confirmación y exportación de backups; incorporación de registros a las plantillas Mis Tareas y Tickets. |
| **1.1.0 Beta** | Consolidación de la aplicación activa en `WorkSpace.html`; punto de partida de la evolución unificada desde la beta anterior. |
| **1.0.4 Beta** | Evolución de la beta anterior y preparación de la arquitectura de Workspace; archivo histórico. |
| **1.0.3 Beta** | Iteración previa de Workspace; archivo histórico. |
| **1.0.2 Beta** | Iteración previa de Workspace; archivo histórico. |
| **1.0.1 Beta** | Iteración previa de Workspace; archivo histórico. |
| **1.0.0 Beta** | Inicio de la beta con IndexedDB independiente (`kathwareWorkspaceBetaDB`), derivada de Mis Tareas; archivo histórico. |

**Alcance y verificación:** las implementaciones de las versiones 1.1.x están registradas como cambios de desarrollo; no implican validación completa en navegador o con NVDA. Las versiones 1.1.1 a 1.1.4 se desarrollaron antes de resolver la sincronización de GitHub; la versión 1.1.5 incorporó sus cambios al archivo principal versionado. El historial de commits refleja esa consolidación, no necesariamente un commit individual por cada beta intermedia.

## 1.1.9 Beta — corrección de renderizado y UID experimental

- La tabla se actualiza atómicamente para evitar filas duplicadas por renderizados concurrentes.
- Los campos personalizados reciben automáticamente un UID y una clave técnica derivada del UID, sin pedirla al usuario.
- Los elementos creados o editados desde el editor universal admiten `uid`, `type`, `parentId` y `related`; el `id` anterior permanece por compatibilidad.
- **Alcance:** todavía no se han migrado plantillas, clasificaciones y reglas a registros universales. No se modifican automáticamente registros antiguos.

## Antecedentes de Mis Tareas

- **0.19.16:** mejoré la jerarquía de encabezados al expandir tareas y el
  Markdown con hasta seis niveles. Quedaban pruebas con NVDA y datos reales.
- **0.19.17:** separé el manual de la vista de tareas y reorganicé la jerarquía
  de encabezados y el historial. La validación con NVDA seguía pendiente.


## Antecedentes adicionales verificados en documentación histórica

- **0.19.14:** línea base conservada como snapshot; inventario detallado pendiente.
- **0.19.15:** columna Sprint retirada de tabla, conservada en expansión, filtro y edición; ajuste de colspan.
- **0.19.18:** sprints, etiquetas de columnas y vista predeterminada.
- **0.19.19:** cierre de cronómetro e historial rápido.
- **0.19.22:** archivo completo y manual; inventario funcional en la auditoría histórica.
- **1.0.4 Beta:** menú de filtros contraído, acciones de vista dentro del menú, limpiar selección independiente, notas Markdown/CSV/JSON, laboratorio de importación sin escritura; migración manual de sprint retirada temporalmente de acciones universales.

Las entradas 0.19.20 y 0.19.21 requieren comprobación de fuentes; no se atribuyen cambios sin evidencia.






