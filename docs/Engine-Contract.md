## Contrato SQL vigente

Las referencias públicas, el diagnóstico técnico separado y la política de sesión actuales se explican en [Guía para IA](AI-Guide.md), [Diagnóstico](Diagnostics.md) y [Continuidad local](Local-AI-Handoff.md). Los apartados identificados por revisión son antecedentes de la representación interna; no sustituyen la interfaz SQL actual.

WorkSpace SQL permite INSERT INTO TYPE para los siete tipos, UPDATE/ARCHIVE/RESTORE/DELETE RECORD por identidad y ALTER RULE para la lógica de una regla existente de una sección. Los campos editables, expresiones, límites y ejemplos están en [Motor SQL](SQL-Engine.md). El editor visual y la IA usan los mismos adaptadores, validadores y almacenamiento. JSON conserva su función de backup e intercambio.

El SQL generado por registro utiliza UPDATE RECORD, incluidos los campos ocultos de elementos; los constructores anteriores se conservan por compatibilidad. INSERT usa valores constantes y asigna identidades nuevas localmente; UPDATE RECORD evalúa expresiones sobre el registro original. Las referencias y claves internas conservan sus protecciones. Preparar o validar no escribe. Comparar el estado y guardar ocurre en una transacción IndexedDB, también en la aplicación de propuestas de IA.

Los modos actuales son Aprendizaje, Standard y Desarrollador. Las preferencias anteriores se migran sin modificar registros ni conexiones. Enterprise se posterga. Las secciones históricas siguientes conservan decisiones anteriores; este contrato y el manual vigente prevalecen.

## SQL de cada tipo y ciclo de una regla

Todos los tipos comparten acceso por registro a Ver y editar SQL cuando están activadas las herramientas de desarrollo: elementos, secciones, campos, clasificaciones, reglas, tipos de campo y tipos de registro. El editor SQL de la base también permite elegir tipo, buscar por título/código y cargar el registro guardado sin el límite de las consultas de ejemplo. No se duplica la base ni se cambia la identidad. El SQL generado es una propuesta de actualización, no una consulta que se ejecute al abrirla. Preparar o validar no escribe; aplicar requiere revisar y aprobar.

Para los siete tipos se genera UPDATE RECORD con sus propiedades públicas editables; las reglas de actualización de elementos siguen aplicándose al validar. UPDATE ELEMENT e INSERT INTO DEFINITIONS se mantienen como formas históricas de compatibilidad; un código existente prepara un parche, no un duplicado. Los campos del sistema y las claves internas mantienen sus protecciones. Compartir el modelo de registro no convierte todos los tipos en destinos válidos de cualquier operación.

La edición de lógica propuesta por IA/SQL conserva la política de revisión: las reglas nuevas o modificadas quedan desactivadas. La vista previa y el resultado lo informan. Desde el SQL de una regla se puede preparar su habilitación/desactivación como operación separada; para una regla de una sola sección se puede preparar la ejecución manual sobre esa sección. Ambas acciones cargan SQL pendiente de validación/aprobación, no aplican cambios al pulsarlas. Habilitar no ejecuta la regla sobre datos existentes; ejecutarla manualmente no habilita sus eventos automáticos. Las entradas requeridas se validan y no se inventan.

El analizador de reglas ya acepta títulos de sección y etiquetas de campo si son inequívocos; el SQL generado utiliza códigos públicos o nombres legibles. Las claves generadas y catalogUid se resuelven dentro del adaptador y no se presentan como parámetros a corregir. ON EVENTS/FOR TEMPLATES definen cuándo y dónde se ejecuta una regla habilitada. SET de una URL no cambia el título si no hay otra acción que lo asigne. La regla de URL con parámetro se prueba con nombres visibles, número, cero y vacío, usando un dominio ficticio.

## Contexto de IA por alcance (HTML de prueba)

El contexto permite elegir una sección completa con todos sus elementos y reglas, registros elegidos de varias secciones, toda la base, solo estructura/reglas o conversación sin registros ni definiciones adicionales. Las opciones explicitan el alcance antes de autorizar el envío. Elegir una sección incluye sus archivados, estructura, reglas globales aplicables y dependencias; no agrega elementos de otras secciones. Las dependencias pueden necesitar estructura de otra sección, identificada en la vista previa.

No existe un máximo fijo de cien registros compartidos. Se mantienen los valores completos aun con estructura compacta: no se cortan textos a 1.500 caracteres ni se omite lógica de reglas por longitud. El límite local es de 32.000.000 de caracteres del contexto serializado y del SQL. Las entradas SQL superiores a 1.000.000 de caracteres requieren un conteo del proveedor después del consentimiento. Gemini informa el límite de entrada del modelo. OpenAI devuelve el conteo sin límite de modelo disponible en este recorrido y el servidor valida la generación con truncamiento desactivado. El conteo no garantiza la admisión final. No se recortan registros. Los límites de operaciones de escritura y de importación son independientes del tamaño compartido.

La búsqueda del explorador utiliza controles visibles de campo y texto. Seleccionar todos los resultados abarca todas sus páginas. La búsqueda no elimina selecciones anteriores; Quitar selección permite empezar otro conjunto. Cambiar el alcance invalida consentimiento y validación previos. Compartir contexto no aplica cambios: el SQL se valida, se revisa y se aprueba localmente. Las identidades siguen protegidas. Las reglas compartidas como apoyo no se convierten automáticamente en registros seleccionados para un lote SELECTED.

Los fallos posteriores al envío guardan etapa y motivo acotado en el historial, sin la clave ni el cuerpo completo de la respuesta del proveedor. Un fallo no es un ejemplo aplicado. Esto mejora el diagnóstico; no demuestra por sí solo la resolución de una respuesta real aún no reproducida.

## Antecedente de la primera estable 1.5.0

Motor 1.5.0. Se conserva schemaVersion del backup, identidades, KathWare ID y dialecto SQL. La reorganización de Configuración mueve controles conservando sus eventos. Las claves se recuerdan con los almacenes del dispositivo sin contraseña adicional; los blobs de bóvedas anteriores no se borran automáticamente. Ninguna credencial se agrega al backup ni al contexto de IA. La identificación pública Dropbox permanece incluida.

La confirmación de sincronización Android fue proporcionada por Katherine. Los perfiles históricos se migran a Básico/Desarrollador; Enterprise queda postergado. No hay cuentas/roles compartidos. OneDrive y Google Drive son próximos proveedores, no destinos activos. [Manual vigente](Manual.md) · [APIs](API-Setup.md). Las secciones siguientes conservan antecedentes técnicos; el uso actual se describe en el manual.

## Revisión 34: conexiones y sincronización por base común

Desarrollo e IA siguen usando SQL interno; no se envían bases de sincronización ni credenciales al proveedor. Guardar configuración conserva preferencias y claves mediante almacenes propios del dispositivo. La identificación pública OAuth de Dropbox está incluida en la distribución y no es una credencial de acceso.

La base común de Dropbox se conserva por cuenta e identificación de app. Los cambios compatibles se combinan sin reglas automáticas; conflictos reales, identidades incompatibles e historial eliminado requieren revisión. La recepción usa una comprobación optimista dentro de wsTransaction para no reemplazar ediciones concurrentes. No cambia schemaVersion del backup ni se reescribe la identidad de los registros. [Contrato detallado y límites](Dropbox-rev34.md).

## Revisión 33: destino y estado de sincronización

El botón Sincronizar coordina Local (archivo JSON), Dropbox o Ambos. workspaceSyncSettings conserva destination (local/dropbox/both) y automatic en config de IndexedDB; workspaceStorageMode y dropboxAuto se mantienen para compatibilidad. Estas preferencias, el estado local de sincronización y las conexiones no se exportan ni cambian el contrato SQL de IA. Ningún modo elimina la base interna del dispositivo.

La revisión de Dropbox se vincula después de importar o confirmar explícitamente reemplazar la revisión descargada. La subida conserva update con revisión exacta; el conflicto bloquea el automático y se recuerda por cuenta. Las fechas de éxito se actualizan solo después de escritura confirmada. Detalles y migración en [Sync-rev33.md](Sync-rev33.md).

## Revisión 32: explicación y propuesta son estados distintos

Cuando el pedido solicita cambios y el contexto es suficiente, devolvé SQL concreto en sql además del resumen o answerMarkdown. Explicar que se puede hacer un parche no constituye ese parche. Si falta información esencial, indicá exactamente cuál y dejá sql vacío. No sustituyas SQL por plan, operations ni el backup.

Una respuesta sin SQL se conserva como explicación y no habilita validar ni aprobar. La preparación de otro pedido no envía datos sin un nuevo consentimiento. Una API o respuesta de modelo incompleta se rechaza con un mensaje comprensible. Las escrituras, la selección autorizada y la política de activación de reglas se conservan. No cambia schemaVersion.

## Revisión 31: interfaces y representación interna

SQL interno es el contrato de operación de desarrollo e IA; el editor visual utiliza adaptadores del mismo modelo, validación y transacción. JSON es una representación interna y formato de intercambio. Las estructuras documentadas más abajo no requieren editar archivos de backup para trabajar.

Las propuestas del proveedor requieren `sql` textual; un `plan` JSON alternativo se rechaza. Una conversación puede responder con `answerMarkdown` sin escrituras. `summary/sql` es solo el envoltorio de transporte de la respuesta HTTP. El contexto de datos se representa con literales y constructores SQL, y se muestra visualmente a la persona; el estado interno de compatibilidad no es un editor visible. Se conservan el análisis de archivos JSON y los objetos declarativos internos.

`config.workspaceProfile` admite `basic` y `enterprise`; `developerMode` determina las herramientas SQL. `experienceMode` conserva `user`, `complete` y `developer` para compatibilidad. La preferencia de perfil no es una autorización de seguridad. El contexto SQL incorpora `workProfile`; cambiar de perfil invalida consentimiento y validación anteriores si el asistente está abierto.

El editor de campos de tipo interno `json`, listas y literales usa controles visuales tipados. Se conservan claves y valores no editados. Límite de edición por grupo: 500 entradas y 24 niveles; un grupo mayor se conserva de solo lectura, no se descarta. No cambia schemaVersion, identidad ni numeración. Estado y límites empresariales en [Architecture-rev31.md](Architecture-rev31.md).

Los constructores SQL de objetos admiten nombres de propiedad de datos con espacios o Unicode, como los literales existentes; esto no cambia las claves válidas de campos, parámetros o identidades. Se rechazan propiedades peligrosas y claves repetidas antes de construir el objeto. Los comentarios del HTML, CSS y JavaScript comienzan con `KWComment`; el lector de fragmentos reconoce los delimitadores de módulo con o sin ese prefijo.

## Revisión 30: estado local del backup

El HTML usa `backupFileHandle` en el almacén `config` de IndexedDB para conservar el destino local elegido. Recupera esa misma clave de las versiones anteriores. `workspaceLocalBackupState` conserva `lastSaved: {at,name,method}` y `lastDownloadAt`; la clave legada de localStorage `mis-tareas-last-backup-at` sigue leyéndose y actualizándose para compatibilidad. Son preferencias del dispositivo, fuera de `appConfig` y del JSON portable. No cambian schemaVersion, UID, KathWare ID, registros ni referencias.

Se reutiliza el handle y se verifica permiso al guardar, sin pedirlo durante el arranque. Elegir otro destino solo reemplaza el recordado después de `write` y `close` exitosos; cancelar o fallar conserva el anterior y su fecha. La persistencia del handle espera a que se complete la transacción IndexedDB. Si guardar el archivo funciona pero recordar una preferencia falla, se informa el resultado parcial.

El guardado completo y `wsSaveText` tienen destinos independientes: exportar JSONL no modifica el backup recordado ni su fecha. La descarga sin selector y la copia previa a importar no se contabilizan como un guardado confirmado. El adaptador nativo sigue usando su selector y confirma mediante `{cancelled}`; este HTML registra la fecha cuando informa éxito, pero no agrega persistencia nativa de rutas. Esta entrega solo actualiza el navegador; APK y Windows permanecen en 29.

## Revisión 29: transporte SQL, identidad e historial

El proveedor recibe un catálogo SQL sin el backup completo y responde preferentemente `{summary, sql}` o `{answerMarkdown, sql}` para conversación. `sql` se analiza con `wsAiSql.parse`, se resuelven los KathWare ID y se usa la misma validación y revisión del plan local. Se conserva compatibilidad con planes JSON y formatos de backup existentes; no cambia schemaVersion.

El catálogo resumido incluye `catalog.definitionRecords` para campos, tipos de campo y tipos de registro con su código, título, descripción y estructura. Las definiciones seleccionadas conservan esos datos. La representación SQL elimina duplicados por identidad y no agrega elementos no autorizados.

Los filtros sobre `recordCode` comparan códigos públicos y no se traducen a UID. Las referencias de operaciones se resuelven por identidad. Se admite consultar `recordType` y editar título y descripción; `data.valueType`, UID y códigos siguen protegidos. Los lotes por tipo y la selección mantienen sus límites anteriores.

`config.experienceMode` acepta user, complete y developer; `developerMode` se mantiene para compatibilidad. La política local/manual/auto se guarda aparte en la clave local `workspaceStorageMode`, no en el backup portable ni junto con secretos. Las instalaciones nuevas usan Local; las antiguas con una preferencia de sincronización conservan su elección.

El diario `ai-learning` sigue siendo una sección de elementos ordinarios. Se agregan campos de proveedor, modelo, versión, sección, contexto SQL, SQL propuesto/aplicado, cambios por registro, tokens e intentos. Al primer uso se amplía la sección anterior conservando campos, UID, códigos y registros. Una incompatibilidad de tipos se rechaza. Solo los ejemplos revisados y aplicados se incluyen en el dataset JSONL y en la memoria opcional. Las sugerencias son elementos de `ai-improvements` con evidencia y estado pendiente.

Android incorpora `WorkspaceSecureStore.saveDocument({content,name})`, con respuesta `{cancelled}`. Es un selector de documento del sistema para un guardado explícito, independiente de sincronizar. Requiere compilar el contenedor nativo nuevo; no basta reemplazar el HTML de la APK 28.

# Contrato de configuración del motor

## Revisión 28: selección de definiciones y parches

El contexto de una selección incluye `selection.definitionIds` y `selection.elementIds`. Las identidades de definiciones se conservan también en contexto resumido (`selectedDefinitions`); cada sección del catálogo tiene `id` (templateId), `uid` y `recordCode`. No son intercambiables al interpretar un elemento. Los lotes `scope: selected` operan sobre las definiciones elegidas cuando se seleccionan secciones, campos, reglas o clasificaciones. `recordType` permite limitar el tipo; un lote `definitions` dentro de una selección respeta sus límites. Una referencia individual a una definición ajena se rechaza. Sin selección explícita, `definitions` conserva el alcance por tipo completo.

Una actualización de definición admite un parche `{uid,type,title}`: se completa con la definición local antes de validar. Los datos omitidos y las referencias se conservan; no equivalen a borrarlos. Se resuelven UID, código público o templateId existente y único para secciones. No se busca por título ni se inventa la identidad. Se rechazan alias ambiguos, duplicados, cambios de tipo o de claves internas. Una definición nueva necesita su estructura completa. Cambiar solo el título de una regla conserva su estado de activación.

`removeSuffix(texto,sufijo,distinguirMayúsculas)` quita una aparición final exacta. El tercer argumento es opcional y vale true por defecto; false compara sin distinguir mayúsculas. Un sufijo vacío o ausente deja el texto intacto. SQL: `REMOVE_SUFFIX("title", ' (Copia)', FALSE)`. `replace` conserva su comportamiento de reemplazar todas las apariciones. La validación sin cambios reales mantiene deshabilitada la aprobación.

Se mantienen los formatos y versiones de los paquetes. Las expresiones que usen `removeSuffix` requieren revisión 28 o posterior; un motor anterior las rechaza. No hay migración de registros ni cambio de identidades.

## Revisión 27

La identidad pública sigue siendo de solo lectura para formularios y planes. La restauración completa valida la numeración del archivo de forma interna; una combinación conserva el código del registro local y asigna uno nuevo cuando el código entrante ya está ocupado. Un UID explícito prevalece sobre coincidencias de IDs legados. Una importación como copia guarda `importSource` con `uid`, `id` y `templateId` de origen según corresponda. Las combinaciones posteriores pueden reconciliar esos alias sin comparar títulos. Si hay varias copias del mismo origen, la operación se detiene ante la ambigüedad.

Una migración verificada puede guardar `config.importAliases`, con mapas `definitions` y `records` de UID de origen a UID local y `version: 1`. Se usa solo para conciliar importaciones; no cambia la identidad local. Se restaura con el backup completo. Un destino ausente se rechaza. Al combinar campos se conservan sus asociaciones a secciones ajenas al paquete entrante.

`bulkOperations` admite `scope: selected`, `template`, `workspace` y `definitions`. `template` exige `sourceTemplateId`; `workspace` opera sobre elementos de todas las secciones; `definitions` usa `recordType` opcional y campos visibles del editor. Estos últimos lotes admiten update, archive, restore y delete. Para crear o copiar estructuras se usa el paquete de definiciones con sus referencias. Los campos anidados del formulario se asignan a sus rutas de datos y se validan con el mismo motor. Los lotes se limitan a 10.000 operaciones. Las notas Markdown conservan la edición individual.

Las consultas admiten los mismos alcances; para `template` usan `templateId`. En `definitions`, `recordType` omite el filtro si no se especifica. Las consultas locales no implican enviar resultados al proveedor. La vista previa cuenta cambios reales, sin contar los resúmenes de filtros como registros. Las escrituras requieren aprobación y una base sin cambios desde la validación.

El texto del cuadro común es transitorio: solo se persiste mediante Guardar borrador, Guardar solicitud o al iniciar un envío autorizado. Los borradores pertenecen a la sección actual. Los envíos intentados se conservan como Enviada aun si falla la respuesta, con el resultado del intento en el diario local. Las preferencias del proveedor y las conexiones viven fuera del backup; las claves nunca se exportan.

## Revisión 26: integración Android

La programación de avisos usa Capacitor Local Notifications y permisos Android. El HTML conserva reglas locales de avisos y referencias a campos de fecha. No se requiere permiso de alarmas exactas. La clave pública de Dropbox se incorpora en el paquete Android durante la compilación; los tokens de cada cuenta quedan fuera de las exportaciones.

Referencia de integración para 1.4.0 RC 8, revisión 25. La implementación autoritativa es [WorkSpace.html](../WorkSpace.html), en particular Declarative.validate, Declarative.run y el analizador SQL de reglas. El [catálogo](../engine-schema.json) enumera tipos y operaciones; no es un JSON Schema formal ni sustituye la validación del motor.

## Representación interna de paquetes e identidades

Esta sección describe almacenamiento y compatibilidad para mantener el motor. La autoría vigente usa SQL y referencias públicas según [Guía para IA](AI-Guide.md); el adaptador conserva o genera UID localmente, sin pedir que una IA o persona los construya.

Un archivo de Workspace usa `format: "kathware-workspace"` y `schemaVersion: 2`. Contiene `definitions`; un paquete de definiciones usa `format: "kathware-definitions"`, `schemaVersion: 1` y `records`. Los backups pueden incluir elementos y sesiones. Para configurar reglas, exportá reglas y estructura sin elementos. Partí de [workspace-demo.json](../examples/workspace-demo.json) para obtener un paquete completo.

Cada definición tiene `uid` único, `type`, `title` y `data`. Puede incluir `description`, `parentId`, `related` e `history`. Conservá UID al actualizar una definición existente; para una copia independiente generá identificadores nuevos y actualizá sus referencias.

| Tipo | Datos principales |
| --- | --- |
| `template` | `data.templateId` identifica la plantilla; `data.fields` contiene sus campos con `key`, `label` y `type`. |
| `field` | `data.key`, `data.definition` y `data.templateIds` describen el campo del catálogo y sus asociaciones. |
| `classification` | `data.templateId` y `data.field` asocian una lista de opciones a un campo. Copiá la forma exacta de una exportación del editor. |
| `rule` | `data.enabled`, `templates`, `triggers`, `order`, `parameters`, `condition`, `actions` y `dependencies`. Puede incluir `inputs` y `output`. |

Las claves de campo empiezan con una letra y admiten letras ASCII, dígitos, guion y guion bajo, hasta 128 caracteres. No uses __proto__, constructor ni prototype. El identificador de plantilla es distinto del UID de su definición. Conservá ambas referencias.

## Expresiones y acciones

Una expresión puede ser un valor JSON simple, una lista de expresiones o una referencia como `{"field":"title"}`, `{"previous":"status"}`, `{"parameter":"dias"}` o `{"context":"today"}`. Una operación usa `{"op":"add","args":[1,2]}`. Los argumentos son posiciones, no nombres de parámetros: verificá cantidad y tipos en el manual y el código. Una referencia a otra regla usa `{"rule":"uid-de-regla"}` y puede incluir `parameters`.

Las acciones admitidas incluyen `setField`, `clearField`, `appendField`, `addToList`, `removeFromList` y `ensureRelatedRecord`. Las primeras señalan `field` y, salvo para limpiar, `value`. La última requiere plantilla de destino, campo de coincidencia, expresión de búsqueda y valores para crear el registro. Solo se usa en reglas manuales; ver el ejemplo SQL del manual.

El orden numérico menor se ejecuta antes. Los eventos de uso actual incluyen crear, actualizar, manual, consulta, revisión y migración según el contexto. Apertura y fecha figuran en la validación histórica, pero no son disparadores disponibles para nuevas reglas SQL. No hay ejecución con la aplicación cerrada.

## Ejemplo mínimo de regla

Este registro supone que existe la plantilla `collection-demo` y el campo booleano `catalogued`, como en el ejemplo ficticio:

```json
{
  "uid": "rule-catalogue-demo",
  "type": "rule",
  "title": "Marcar como catalogado",
  "data": {
    "enabled": false,
    "templates": ["collection-demo"],
    "triggers": ["manual"],
    "order": 100,
    "parameters": {},
    "condition": true,
    "actions": [{"type": "setField", "field": "catalogued", "value": true}],
    "dependencies": []
  }
}
```

## Compatibilidad y validación

Incluí definiciones de las plantillas, campos, clasificaciones y reglas referenciadas. No cambies identidades para forzar una actualización. Importá con Agregar o actualizar y revisá el resumen; Restaurar backup reemplaza datos. Ante una versión desconocida, detené la importación y adaptá una copia mediante el editor. Conservá un backup antes de cambios importantes.

La validación estructural no garantiza que la regla refleje la intención. Probá casos positivos, negativos y valores vacíos con registros ficticios. No incluyas secretos en parámetros o ejemplos.

## Solicitudes y borradores

La sección de solicitudes usa el identificador de plantilla `ai-requests`. Sus elementos incluyen `requestStatus` (Pendiente, Enviada o Archivada), `notes` para el historial y `lastSentAt` cuando corresponde. Los borradores se guardan como elementos de la sección actual con `workspaceDraftText`. Estos datos son locales y pueden contener información sensible. Los identificadores internos y códigos generados no se editan desde la interfaz.

## Preparación de contextos extensos

El selector se actualiza desde sus controles propios. Escribir en la solicitud principal no reconstruye su catálogo. La conversión de registros y la representación SQL ceden tiempo al hilo de interfaz y descartan resultados si cambia el alcance. La vista previa extensa ofrece descarga completa. El guardado de borradores agrupa escrituras durante la sesión y se vacía al perder foco o al pasar al fondo. Recargar o reabrir inicia el cuadro principal vacío.

## Candidata: modos de uso y contenido

Aprendizaje muestra ayudas de sección; Standard conserva las funciones visuales sin mensajes; Desarrollador habilita consultas y edición SQL. Las preferencias anteriores siguen siendo válidas. Al editar visualmente registros compatibles con Markdown, títulos de más de 100 caracteres y descripciones de más de 320 se resumen y el texto original pasa al contenido, sin ejecutar código. No se convierte CSV/JSON ni se reescriben datos al iniciar. Las consultas de IA guardan un título de hasta 65 caracteres y conservan el texto íntegro en el campo Solicitud completa. En el panel de IA se puede incluir un historial acotado de ambas secciones, sujeto al consentimiento: hasta doce solicitudes por sección y fragmentos de 1.200 caracteres. Revisá los datos enviados y no incluyas secretos. Las notas de registros existentes se guardan localmente tras una pausa de escritura; los registros aún no creados conservan un borrador por sección durante la sesión. La vista previa de Markdown se actualiza sin abrir conexiones. Configuración permite buscar versiones oficiales manualmente o al abrir, con consentimiento, sin descargar ni instalar ejecutables automáticamente.

## Candidata work.47: vistas, captura y agenda

Las vistas SQL son únicamente proyecciones de solo lectura locales; su alcance no autoriza mutaciones. La fragmentación Gemini reutiliza el contexto consentido, no amplía acceso ni aplica operaciones por fragmento. La bandeja de captura prepara el editor, no escribe ni interpreta instrucciones. Agenda y avisos se conservan en configuración local, sin activar ni ejecutar reglas de datos automáticamente. Consultá [Arquitectura del asistente](Assistant-Architecture.md), [Gemini](Gemini-Batch.md), [Agenda](Assistant-Agenda.md) y [Conectores](Connectors-Capture.md). No cambia schemaVersion ni identidades de registros.

## Candidata work.48: registros, conversación y KSQL

Todas las secciones abre el catálogo con cantidades derivadas. Los siete tipos se seleccionan en todos los modos. Los filtros y lotes construyen únicamente los campos elegidos; los filtros guardados activos se conservan. Enviar es la acción común para búsqueda local o preparación de IA; Adjuntar sustituye la bandeja de captura. El texto se guarda automáticamente en el almacén local de Borradores, sin crear elementos ni enviar datos por pulsación. Se conservan el consentimiento, validación y aprobación. La eliminación visual de definiciones usa la API [KSQL 0.1](KSQL.md), con propuestas inmutables y de un solo uso. Los registros de solicitudes y aprendizaje comparten las acciones ordinarias de archivo/restauración/eliminación y las protecciones de referencias. No cambia schemaVersion ni identidades.
