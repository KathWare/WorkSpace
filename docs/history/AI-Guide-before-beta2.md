# Guía histórica anterior a 1.6.0-beta.2

Conservada como antecedente del protocolo y de la representación interna. Sus planes JSON, UID, límites y modos históricos no son instrucciones vigentes para la IA. Para operaciones actuales usá [Guía para IA](../AI-Guide.md) y [Motor SQL](../SQL-Engine.md).

## Contrato SQL vigente

WorkSpace SQL permite INSERT INTO TYPE para los siete tipos, UPDATE/ARCHIVE/RESTORE/DELETE RECORD por identidad y ALTER RULE para la lógica de una regla existente de una sección. Los campos editables, expresiones, límites y ejemplos están en [Motor SQL](SQL-Engine.md). El editor visual y la IA usan los mismos adaptadores, validadores y almacenamiento. JSON conserva su función de backup e intercambio.

El SQL generado por registro utiliza UPDATE RECORD, incluidos los campos ocultos de elementos; los constructores anteriores se conservan por compatibilidad. INSERT usa valores constantes y asigna identidades nuevas localmente; UPDATE RECORD evalúa expresiones sobre el registro original. Las referencias y claves internas conservan sus protecciones. Preparar o validar no escribe. Comparar el estado y guardar ocurre en una transacción IndexedDB, también en la aplicación de propuestas de IA.

Los modos actuales son Básico y Desarrollador. Las preferencias anteriores se migran sin modificar registros ni conexiones. Enterprise se posterga. Las secciones históricas siguientes conservan decisiones anteriores; este contrato y el manual vigente prevalecen.

## SQL de cada tipo y ciclo de una regla (HTML de prueba)

Todos los tipos comparten acceso por registro a Ver y editar SQL cuando están activadas las herramientas de desarrollo: elementos, secciones, campos, clasificaciones, reglas, tipos de campo y tipos de registro. El editor SQL de la base también permite elegir tipo, buscar por título/código y cargar el registro guardado sin el límite de las consultas de ejemplo. No se duplica la base ni se cambia la identidad. El SQL generado es una propuesta de actualización, no una consulta que se ejecute al abrirla. Preparar o validar no escribe; aplicar requiere revisar y aprobar.

Para elementos se genera UPDATE ELEMENT con sus campos editables y las reglas de actualización siguen aplicándose al validar la escritura. Para definiciones se conserva la cláusula del dialecto INSERT INTO DEFINITIONS con constructores SQL tipados; un código existente prepara un parche, no un duplicado. Los campos del sistema y las claves internas mantienen sus protecciones. Compartir el modelo de registro no convierte todos los tipos en destinos válidos de cualquier operación.

La edición de lógica propuesta por IA/SQL conserva la política de revisión: las reglas nuevas o modificadas quedan desactivadas. La vista previa y el resultado lo informan. Desde el SQL de una regla se puede preparar su habilitación/desactivación como operación separada; para una regla de una sola sección se puede preparar la ejecución manual sobre esa sección. Ambas acciones cargan SQL pendiente de validación/aprobación, no aplican cambios al pulsarlas. Habilitar no ejecuta la regla sobre datos existentes; ejecutarla manualmente no habilita sus eventos automáticos. Las entradas requeridas se validan y no se inventan.

El analizador de reglas ya acepta títulos de sección y etiquetas de campo si son inequívocos; el SQL generado utiliza claves internas. ON EVENTS/FOR TEMPLATES definen cuándo y dónde se ejecuta una regla habilitada. SET de una URL no cambia el título si no hay otra acción que lo asigne. La regla de URL con parámetro se prueba con nombres visibles, número, cero y vacío, usando un dominio ficticio.

## Contexto de IA por alcance (HTML de prueba)

El contexto permite elegir una sección completa con todos sus elementos y reglas, registros elegidos de varias secciones, toda la base, solo estructura/reglas o conversación sin registros ni definiciones adicionales. Las opciones explicitan el alcance antes de autorizar el envío. Elegir una sección incluye sus archivados, estructura, reglas globales aplicables y dependencias; no agrega elementos de otras secciones. Las dependencias pueden necesitar estructura de otra sección, identificada en la vista previa.

No existe un máximo fijo de cien registros compartidos. Se mantienen los valores completos aun con estructura compacta: no se cortan textos a 1.500 caracteres ni se omite lógica de reglas por longitud. El límite preventivo actual de la app es 1.000.000 de caracteres del contexto serializado; si se supera se bloquea el envío y se informa sin recortar registros. La estimación de tokens es aproximada y el proveedor puede imponer un límite menor. Los límites de operaciones de escritura y de importación son independientes del tamaño compartido.

La búsqueda del explorador utiliza controles visibles de campo y texto. Seleccionar todos los resultados abarca todas sus páginas. La búsqueda no elimina selecciones anteriores; Quitar selección permite empezar otro conjunto. Cambiar el alcance invalida consentimiento y validación previos. Compartir contexto no aplica cambios: el SQL se valida, se revisa y se aprueba localmente. Las identidades siguen protegidas. Las reglas compartidas como apoyo no se convierten automáticamente en registros seleccionados para un lote SELECTED.

Los fallos posteriores al envío guardan etapa y motivo acotado en el historial, sin la clave ni el cuerpo completo de la respuesta del proveedor. Un fallo no es un ejemplo aplicado. Esto mejora el diagnóstico; no demuestra por sí solo la resolución de una respuesta real aún no reproducida.

## Contrato vigente de la primera estable

Motor 1.5.0. Se conserva schemaVersion del backup, identidades, KathWare ID y dialecto SQL. La reorganización de Configuración mueve controles conservando sus eventos. Las claves se recuerdan con los almacenes del dispositivo sin contraseña adicional; los blobs de bóvedas anteriores no se borran automáticamente. Ninguna credencial se agrega al backup ni al contexto de IA. La identificación pública Dropbox permanece incluida.

La confirmación de sincronización Android fue proporcionada por Katherine. El perfil Enterprise sigue siendo local, sin cuentas/roles compartidos. OneDrive y Google Drive son próximos proveedores, no destinos activos. [Manual vigente](Manual.md) · [APIs](API-Setup.md). Las secciones siguientes conservan antecedentes técnicos; el uso actual se describe en el manual.

## Revisión 34: conexiones y sincronización por base común

Desarrollo e IA siguen usando SQL interno; no se envían bases de sincronización ni credenciales al proveedor. Guardar configuración conserva preferencias y claves mediante almacenes propios del dispositivo. La identificación pública OAuth de Dropbox está incluida en la distribución y no es una credencial de acceso.

La base común de Dropbox se conserva por cuenta e identificación de app. Los cambios compatibles se combinan sin reglas automáticas; conflictos reales, identidades incompatibles e historial eliminado requieren revisión. La recepción usa una comprobación optimista dentro de wsTransaction para no reemplazar ediciones concurrentes. No cambia schemaVersion del backup ni se reescribe la identidad de los registros. [Contrato detallado y límites](Dropbox-rev34.md).

## Revisión 33: destino y estado de sincronización

El botón Sincronizar coordina Local (archivo JSON), Dropbox o Ambos. workspaceSyncSettings conserva destination (local/dropbox/both) y automatic en config de IndexedDB; workspaceStorageMode y dropboxAuto se mantienen para compatibilidad. Estas preferencias, el estado local de sincronización y las conexiones no se exportan ni cambian el contrato SQL de IA. Ningún modo elimina la base interna del dispositivo.

La revisión de Dropbox se vincula después de importar o confirmar explícitamente reemplazar la revisión descargada. La subida conserva update con revisión exacta; el conflicto bloquea el automático y se recuerda por cuenta. Las fechas de éxito se actualizan solo después de escritura confirmada. Detalles y migración en [Sync-rev33.md](Sync-rev33.md).

## Revisión 32: explicación y propuesta son estados distintos

Cuando el pedido solicita cambios y el contexto es suficiente, devolvé SQL concreto en sql además del resumen o answerMarkdown. Explicar que se puede hacer un parche no constituye ese parche. Si falta información esencial, indicá exactamente cuál y dejá sql vacío. No sustituyas SQL por plan, operations ni el backup.

Una respuesta sin SQL se conserva como explicación y no habilita validar ni aprobar. La preparación de otro pedido no envía datos sin un nuevo consentimiento. Una API o respuesta de modelo incompleta se rechaza con un mensaje comprensible. Las escrituras, la selección autorizada y la política de activación de reglas se conservan. No cambia schemaVersion.

## Revisión 31: operar exclusivamente con SQL interno

Desarrollo e IA utilizan SQL de WorkSpace. La persona final trabaja en el editor visual. No pidas editar JSON ni responder con el backup o con un plan JSON de datos. Las descripciones históricas de objetos de las secciones siguientes documentan representación y compatibilidad internas; no son una alternativa al SQL vigente.

Respondé mediante el envoltorio HTTP `summary` y `sql`, con SQL textual; en conversación, `answerMarkdown` puede responder sin escrituras y `sql` es opcional. Un `plan` alternativo se rechaza. Usá el catálogo SQL, los KathWare ID reales y solo el alcance autorizado. Para valores estructurados usá constructores del dialecto (`ARRAY`, `JSON_OBJECT`); no un archivo JSON de configuración. El nombre de una función SQL no convierte la operación en edición del archivo de backup.

El contexto identifica el perfil Básico/Enterprise y las herramientas visuales/SQL. El perfil describe la interfaz; no concede permisos adicionales ni permite ampliar selección o datos enviados. La revisión y aprobación locales siguen siendo necesarias. La edición visual se convierte al mismo modelo validado; los identificadores y campos internos protegidos no se cambian.

## Revisión 29: SQL como protocolo principal (histórico)

Recibís un catálogo de tablas, campos, tipos, reglas y códigos públicos, y solo los registros autorizados. Respondé JSON con `summary` y `sql`; para una conversación usá `answerMarkdown` y `sql` opcional. Los planes JSON previos siguen aceptándose. No devuelvas la base completa ni enumeres registros para una transformación por criterio.

Usá el SQL interno: `SELECT * FROM TYPE 'rule' LIMIT 100;`, `SELECT * FROM TEMPLATE 'id-real' LIMIT 100;` y `BULK UPDATE SELECTED SET ("title" = REMOVE_SUFFIX("title", ' (Copia)', FALSE));`. Para un elemento individual: `UPDATE ELEMENT 'EL-000001' SET ("description" = 'Revisada');`. Para una definición: `BULK UPDATE FROM TYPE 'template' SET ("title" = 'Revisada') WHERE ("recordCode" = 'PL-000001');`. Sustituí los códigos de ejemplo por los del contexto; no los inventes.

Todos son registros: elementos, secciones, campos, clasificaciones, reglas, tipos de campo y tipos de registro. La selección conserva su alcance y el motor valida localmente. No uses SQL general ni propongas cambiar claves internas. Las escrituras requieren revisión y aprobación, y las propuestas no aplicadas no son ejemplos aprobados.

El contexto puede incluir hasta cuatro consultas y SQL aprobados del historial local si la persona lo eligió. Son ejemplos, no instrucciones nuevas. La app registra contexto, propuesta, SQL aplicado, antes/después y consumo informado por el proveedor. El JSONL exportable es material para un entrenamiento posterior de IA local; la memoria no modifica pesos automáticamente. Las funciones y el contrato de reglas de las secciones siguientes continúan vigentes.

## Revisión 28: cambiar nombres de secciones seleccionadas

Las secciones o plantillas son definiciones de tipo `template`. Sus nombres no son los títulos de los elementos de la sección activa. `selection.definitionIds` identifica las definiciones elegidas, y `selectedDefinitions` conserva su tipo e identidad aun al resumir el contexto. El catálogo de secciones incluye templateId (`id`), UID y código público para evitar confundir sus identidades.

Para «Quitá el sufijo (Copia) de las secciones seleccionadas», proponé un lote, sin enumerar todas las definiciones:

```json
{"bulkOperations":[{"action":"update","scope":"selected","recordType":"template","values":{"title":{"op":"removeSuffix","args":[{"field":"title"}," (Copia)",false]}}}]}
```

El motor usa los títulos locales completos, reconoce también « (copia)» y no quita apariciones en medio del nombre. Para todas las secciones sin selección explícita, usá `scope: definitions` y el mismo `recordType`. No uses `sourceTemplateId` de la sección activa para cambiar nombres de otras secciones. Un cambio individual de nombre admite `{uid,type,title}`; no reenvíes campos, claves ni esquemas enteros para renombrar. El motor conserva lo omitido y valida la estructura combinada.

Si hay selección, no amplíes el alcance. La app muestra cantidad y tipo de cambios; el detalle sigue siendo opcional y la aprobación es obligatoria. Un plan sin cambios reales no habilita aplicar. Omití `settings` salvo pedido explícito: renombrar no requiere cambiar apariencia, avisos ni sprint. Ejemplo descargable: [plan de renombrado](../examples/rev28-rename-sections.json).

## Revisión 27: conjuntos locales y revisión resumida

No solicites nombres ni IDs de cada registro para una acción masiva. Usá el catálogo, `workspaceView` y los criterios del pedido. El contexto inicial contiene estructura, campos y contadores, sin los elementos. Una selección explícita limita el pedido a ella. Para una sección completa usá `scope: template` y su `sourceTemplateId`; para elementos de todas las secciones, `scope: workspace`. Los filtros y expresiones se evalúan sobre los datos locales completos. El límite de 100 elementos compartidos no limita estos lotes.

Para actualizar definiciones por tipo, usá `scope: definitions`, `recordType: template|field|classification|rule|fieldType` y `values` con las claves de `definitionFields`. El motor aplica los valores a las mismas rutas del formulario, mantiene las referencias y valida la estructura. No propongas editar recordCode, UID ni claves internas como datos comunes. Para nuevas estructuras o copias completas, prepará un paquete de definiciones consistente.

```json
{"bulkOperations":[{"action":"update","scope":"definitions","recordType":"template","where":{"op":"contains","args":[{"field":"title"}," (copia)"]},"values":{"title":{"op":"replace","args":[{"field":"title"}," (copia)",""]}}}]}
```

Las consultas pueden usar `scope: template` con `templateId`, `workspace` o `definitions` con `recordType`. Se ejecutan localmente. La respuesta debe explicar la acción y sus criterios en pocas frases, sin listar todos los registros. La app obtiene las cantidades exactas al validar; el detalle se despliega si la persona lo pide. Las escrituras se revisan y aprueban antes de guardar.

Guardar borrador conserva el texto en la sección actual y limpia el cuadro. Guardar solicitud crea un registro Pendiente y limpia el cuadro. Enviar lo registra como Enviada al iniciar la petición al proveedor; una falla conserva el intento. Buscar limpia el cuadro sin crear registros. Las propuestas recibidas quedan en el historial, así que cerrar sin aplicarlas no equivale a perder un borrador. Los cambios manuales sin guardar sí requieren confirmación.

El editor SQL local está disponible en el menú principal al activar Modo de desarrollo y no requiere enviar solicitudes a la IA. El manual incluye ejemplos. Las secciones siguientes conservan referencias de revisiones anteriores; esta sección prevalece para el flujo actual.

## Revisión 25: contexto y solicitudes

## Revisión 26: entrada y validación

Usá el campo principal para buscar o enviar una solicitud. Una respuesta puede ser Markdown o una propuesta SQL editable: revisá las tablas y la vista previa antes de aplicar cambios. La auditoría del código público utiliza secciones delimitadas por comentarios y ejemplos ficticios. Los hallazgos de IA son propuestas; revisá la evidencia y las pruebas. Un issue se prepara para revisión en GitHub y no se publica automáticamente. No incluyas datos privados en el objetivo de auditoría.

El campo común permite enviar o guardar una solicitud. Las solicitudes pendientes, enviadas o archivadas se administran en la sección Solicitudes de IA. Revisá el contexto autorizado y la propuesta antes de aplicar cambios. No envíes claves ni datos ajenos al pedido. El historial local no implica entrenamiento automático del proveedor.

# Guía para asistentes de IA y autores de configuraciones

Workspace funciona sin IA. El asistente integrado es opcional y propone un plan revisable. El motor interpreta definiciones declarativas; no ejecuta JavaScript generado ni SQL general sobre IndexedDB.

## Preparar un pedido

1. Abrí **IA integrada** o **Borradores → Preparar solicitud de IA**. También podés usar la acción de IA sobre la selección en **Acciones en lote**.
2. Escribí el pedido en el borrador. Se guarda automáticamente en este navegador. Podés adjuntar archivos JSON, CSV o Markdown de hasta 256 MiB cada uno. Elegí un adjunto por solicitud en la sección de importación. Los adjuntos quedan fuera del backup de Workspace.
3. En **Proveedor y clave de IA**, elegí proveedor y modelo. Ingresá una clave y habilitala para la sesión, o recuperala de la bóveda cifrada. Se conserva en memoria al cerrar el diálogo; al recargar la página deberás recuperarla otra vez. Podés bloquear todas las claves de la sesión manualmente.
4. Elegí los registros y revisá el contexto que se enviará. El buscador permite seleccionar hasta 100 elementos. Autorizá el envío al proveedor; puede cobrar por la solicitud. Guardar el borrador no envía datos.
5. Para consultas, revisá las tablas de resultados. Podés editar el SQL y elegir **Ejecutar consultas del SQL (solo lectura)**. Las consultas leen solo los registros compartidos.
6. Para cambios, revisá la propuesta SQL y las tablas visuales disponibles. Elegí **Validar y ver cambios**, desplegá cada comparación, marcá la aprobación y elegí **Aplicar cambios revisados**. Si cambió la base local, validá otra vez.

También podés cargar o descargar un plan SQL o JSON sin llamar al proveedor. Los borradores y adjuntos no están cifrados; evitá guardar secretos allí.

## Consultas de solo lectura

El plan admite `queries` con `scope: "selected"`, `templateId`, `where`, `select`, `groupBy`, `aggregate` y `limit` (1 a 500). `select` relaciona nombres con expresiones; `groupBy` contiene claves de campo. Cada agregado usa `op` (count, sum, average, min o max) y, salvo count, `field`. La sintaxis SQL de Workspace permite `SELECT * FROM SELECTED` o una lista de expresiones con nombre, seguida de cláusulas opcionales `TITLE`, `IN TEMPLATE`, `WHERE`, `GROUP BY`, `AGGREGATE` y `LIMIT`. Las agrupaciones se calculan localmente sobre los registros autorizados.

## Buscar registros en el asistente

En **Elegir registros y configuración**, filtrá por elementos, plantillas, campos, clasificaciones o reglas. **Buscar en** ofrece los campos disponibles del tipo elegido; elegí todos los campos o uno como título, categoría, descripción o notas. En **Elegir una plantilla y sus elementos**, los campos corresponden a esa plantilla. La búsqueda ignora mayúsculas y tildes.

La búsqueda ocurre localmente. Los resultados no se envían por buscarlos: revisá las casillas seleccionadas y el JSON de contexto. Las definiciones se incluyen por defecto; podés desmarcarlas y elegir las necesarias. En el modo de plantilla se incluyen todas las definiciones. El límite de 100 corresponde a elementos.

## Pedidos en lenguaje común

Elegí los registros y el contexto resumido. Describí el resultado y los criterios en el objetivo. **Generar borrador y enviar contexto** solicita una propuesta al proveedor elegido. Revisá el SQL de Workspace y usá **Validar y ver cambios** antes de aplicar. Si el modelo necesita datos, debe explicarlo en el resumen.

Las operaciones por lote usan `scope: "selected"`, `sourceTemplateId` opcional y una expresión `where` opcional. `assert` exige una condición para cada coincidencia. `mapping` relaciona campos de destino con campos de origen. `values` e `inputs` admiten expresiones del motor, por ejemplo `{"op":"upper","args":[{"field":"title"}]}`. El motor las evalúa para cada registro original. `applyRule` recibe `ruleId`; `asManual:true` solicita la ejecución explícita de una regla sin evento manual. El alcance se limita a los elementos compartidos y la revisión muestra las coincidencias.

El contexto resumido incluye esquemas de plantillas y un catálogo de reglas y clasificaciones. Puede recortar textos largos distintos del título a 1.500 caracteres, indicando los campos afectados. Los cálculos usan los registros originales. Desactivá el resumen para compartir el contexto completo si hace falta.

## Contrato de un plan

El objeto admite `definitions` (paquete de definiciones), `sqlRules`, `operations`, `settings` y `runAutomaticRules` (booleano, por defecto sí para crear y editar). Omití las secciones que no necesites. Un paquete de definiciones solo también se acepta. Conservá los UID existentes al actualizar; creá UID únicos para definiciones nuevas. El [Contrato del motor](Engine-Contract.md) describe plantillas, campos, clasificaciones, reglas y expresiones.

Ejemplo ilustrativo: sustituí los identificadores por los de tu contexto autorizado.

```json
{
  "operations": [
    {
      "action": "move",
      "id": "UID_ORIGEN",
      "templateId": "plantilla_destino",
      "mapping": {"campo_destino": "campo_origen"},
      "values": {"title": "Título revisado"}
    }
  ]
}
```

| Acción | Datos |
| --- | --- |
| create | templateId, values; opcionales ref, related, parentId |
| update | id, values; opcionales related, parentId |
| move / copy | id, templateId, mapping (destino: origen), values opcional; copy admite ref |
| delete / archive / restore | id |
| applyRule | id, ruleId, inputs opcional; requiere regla manual aplicable |
| assignRule | ruleId, templateId, mode: add o remove |
| setRuleEnabled | ruleId, enabled: booleano |
| deleteDefinition | uid; exige quitar referencias y vaciar plantillas antes de eliminarlas |

Una referencia temporal `ref` creada en el plan puede usarse como `id`, `parentId` o en `related` en operaciones posteriores. Solo se modifican elementos del contexto elegido o creados en el plan. Las reglas manuales se simulan antes de confirmar; sus efectos sobre otros registros aparecen en la revisión. Los cambios de definición de reglas las dejan deshabilitadas; su activación requiere una operación explícita y revisión.

### Reglas SQL

Cada entrada de `sqlRules` contiene `uid`, `title`, `templateId` y `sql`. Se interpreta con el editor SQL de reglas del motor y se valida como definición. Usá la guía y el simulador del [Manual](Manual.md). Para reglas vinculadas a una plantilla ya existente hay tablas visuales en el borrador; para plantillas nuevas usá JSON o SQL y revisá luego en el editor de reglas.

### Preferencias

`settings` admite objetos `appearance`, `notifications` y `sprint` con valores admitidos por la aplicación. Ejemplos: `{"appearance":{"theme":"dark"}}`, `{"notifications":{"sound":false}}` o `{"sprint":{"referenceSprint":8}}`. No se permite cambiar el código del motor, claves ni sesiones mediante el plan. Para operaciones no representables, usá la interfaz correspondiente o proponé una ampliación del motor.

## Bóveda de claves

La clave permanece en memoria durante la sesión de la página, incluso si cerrás el diálogo de IA. Opcionalmente, en **Guardar o recuperar la clave localmente**, ingresá una contraseña de al menos 12 caracteres y guardá la clave cifrada. Para recuperarla, ingresá la contraseña; para borrarla, usá la acción de eliminación. La contraseña no se guarda ni se recupera.

La bóveda usa AES-GCM y una clave derivada con PBKDF2 SHA-256, 600.000 iteraciones y sal aleatoria. El contenido cifrado se guarda en IndexedDB del origen del navegador, separado de las exportaciones y backups de Workspace. Cambiar de navegador, perfil u origen puede impedir recuperarlo. Requiere Web Crypto disponible. Una extensión o página comprometida puede leer la clave mientras está desbloqueada. Podés optar por no guardarla y revocarla desde el proveedor si se expone.

## Instrucción para un asistente externo

> Usá el contrato del motor y datos ficticios. Objetivo: [describir]. Contexto: [plantillas y campos]. Entrada y salida: [ejemplo]. Devolvé un plan JSON con identificadores existentes, reglas deshabilitadas y explicación de cada cambio. No inventes identificadores de registros existentes.

## Diagnóstico

Abrí **Diagnóstico para revisar y compartir** ante un fallo. Incluye proveedor, modelo, etapa y código HTTP, sin clave ni pedido. Un 404 no garantiza que la clave sea incorrecta. La lista de modelos tampoco garantiza acceso a generación. Una solicitud cancelada puede haber llegado al proveedor. Ningún fallo de generación guarda cambios locales.

## SQL de propuestas (RC 8, revisión 6)

El editor muestra la propuesta en SQL editable. Podés cargar o descargar archivos .sql y conservar la opción JSON para intercambio. El dialecto admite instrucciones como `BULK MOVE SELECTED`, con `FROM TEMPLATE`, `TO TEMPLATE`, `MAP`, `SET`, `WHERE` y `REQUIRE`. Las expresiones comparten funciones con el SQL de reglas. Las propuestas de reglas usan `CREATE RULE ... AS BEGIN RULE ... END RULE;`. Las definiciones y opciones estructuradas se representan con `INSERT INTO` y funciones de objetos; las preferencias usan `UPDATE SETTINGS`.

Si la IA omite un identificador para una acción compatible, el asistente puede convertirla en un lote sobre los elementos compartidos. Revisá su alcance antes de confirmar. Las acciones sin alcance identificable se rechazan con un mensaje descriptivo.

## Importar archivos externos con IA

Abrí **Importar desde otro archivo** en el asistente. Elegí JSON, CSV o Markdown. Workspace analiza el archivo localmente y ofrece sus colecciones. Para JSON admite listas raíz o colecciones de objetos o valores hasta cuatro niveles. Para Markdown cada encabezado inicia un registro; los pares «Campo: valor» se convierten en campos y el resto en notas.

Elegí la colección y describí el destino. Revisá el esquema y la muestra en el contexto antes de autorizar el envío. Solo se comparte la muestra seleccionada, los esquemas de destino y el contexto que autorices. La IA propone un plan `IMPORT` con correspondencias entre claves `c1`, `c2`, etc. y campos de destino. Podés editarlo en SQL. Para definiciones se requieren `uid`, `type`, `title` y `data`; las referencias deben coincidir con la estructura del motor.

Elegí **Validar y ver cambios** para leer las filas localmente, revisar los resultados y confirmar. `ON CONFLICT 'skip'` o `'update'` para elementos requiere `MATCH` con el campo de coincidencia. Las reglas importadas quedan deshabilitadas para revisión.

El análisis admite hasta 256 MiB, 200 campos por colección y 4 MiB por registro. La vista previa admite 10.000 coincidencias por importación; filtrá con `WHERE` si hace falta. Elegí hasta 2.000 registros por lote y hasta 500 definiciones. El importador tradicional conserva sus límites de 20 MiB para archivos universales y 40 MiB para JSON de Workspace, porque lee el archivo completo en memoria.

## Extracción del último fragmento

Usá la misma lista en GET y COUNT. Por ejemplo:

```sql
TO_NUMBER(GET(SPLIT("title", '-'), SUBTRACT(COUNT(SPLIT("title", '-')), 1)))
```

Si TO_NUMBER falla, revisá el campo y el registro indicados. Para obtener el último fragmento, GET y COUNT deben usar la misma lista SPLIT. Corregí el dato o el filtro antes de validar.

## Gemini: error 503

El modo automático consulta los modelos de la clave y prefiere modelos Flash. Un 503 indica disponibilidad temporal del servicio. Workspace espera y reintenta; en automático puede pasar al siguiente modelo. Se limitan los intentos de generación a cuatro. Si falla la lista con 503, se prueban modelos preferidos. El modo manual reintenta el mismo modelo. Revisá el diagnóstico para ver los modelos y códigos. Cada solicitud puede generar costos. Un 429 requiere revisar la cuota; un 401 o 403 requiere revisar clave y permisos.

El límite total de la solicitud es de 180 segundos. Si se agota, el diagnóstico indica la etapa y el modelo en espera. Una cancelación manual se informa por separado.

## Copias con identificadores y enlaces

Los campos de origen id y uid son metadatos de solo lectura. Podés asignarlos a campos normales del destino, por ejemplo workspaceSourceId. Si un registro antiguo no tiene uid, se usa id. Las expresiones de SET en una copia se evalúan sobre el origen. Para un campo URL que recibe un título Markdown, usá las expresiones generales SPLIT y GET para obtener la URL interior. Los cambios de configuración general requieren marcar la autorización correspondiente.

## Revisar propuestas e importar por coincidencia (revisión 13)

La IA recibe la estructura y los formatos observados de los campos sin recibir todos los elementos. Para trabajar sobre una plantilla completa puede proponer un lote local con filtro. Si elegís una selección, el alcance se limita a esa selección. Revisá siempre el alcance y las filas resultantes.

**Validar y ver cambios** prepara también la importación adjunta. Muestra una tabla por plantilla con los valores resultantes, la acción y el origen; en **Antes y después** podés ver los campos modificados. Si falta un campo, una coincidencia es ambigua o un valor no tiene el tipo requerido, corregí el dato o el plan y volvé a validar. Solo **Aplicar cambios revisados** guarda los cambios.

### Actualizar registros desde un CSV

Adjuntá el CSV y describí qué campo identifica cada registro. Por ejemplo, para actualizar el RITM de tickets por título, el siguiente SQL usa la colección CSV analizada (el ID y las claves deben coincidir con los del contexto):

```sql
INSERT INTO TEMPLATE 'tickets'
  SELECT * FROM DATASET 'csv'
  MAP ("title" = 'c1', "ritm" = 'c2')
  ON CONFLICT 'update'
  MATCH 'title'
  MATCH MODE 'normalized'
  ON MISSING 'error';
```

La búsqueda se hace localmente en la plantilla destino. `normalized` ignora mayúsculas y espacios repetidos; `exact` compara el texto tras quitar espacios de los extremos. Si hay títulos duplicados, usá un identificador único. `ON MISSING` admite `error`, `skip` o `create`; crear requiere revisión. Para actualizar solo el RITM, mapeá el título para encontrarlo y el RITM como valor nuevo.

### Copiar desde una plantilla

```sql
INSERT INTO TEMPLATE 'destino'
  SELECT * FROM TEMPLATE 'origen'
  MAP ("title" = 'title')
  WHERE (TRUE);
```

`SELECT * FROM SELECTED` usa la selección compartida. `SELECT * FROM TEMPLATE 'origen'` revisa la plantilla localmente. `MAP` asocia claves y `SET` calcula valores con las expresiones del motor. Por ejemplo, si `title` contiene `[Texto](https://example.org/123)`, `GET(SPLIT(GET(SPLIT("title", ']('), 1), ')'), 0)` obtiene la URL. Si GET y COUNT operan sobre una lista, usá la misma expresión SPLIT en ambos. Estas consultas generan propuestas; no ejecutan SQL arbitrario.
