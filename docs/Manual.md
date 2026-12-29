## Revisión 35: permisos y mensajes de Dropbox

Un HTTP 400 de Dropbox no significa necesariamente un error de formato. También puede indicar que la autorización no permite leer o escribir el backup. WorkSpace reconoce esos errores tanto en texto como en JSON y muestra el permiso y la referencia sin exponer el cuerpo de la respuesta ni credenciales.

La conexión solicita explícitamente files.content.read y files.content.write. Si quien administra la app habilita permisos nuevos en Dropbox App Console → Permissions → Submit, cada dispositivo debe volver a autorizar la cuenta una vez desde Configuración → Configurar Dropbox → Conectar cuenta de Dropbox y pulsar Guardar configuración. No hace falta crear otra app ni cambiar su identificación pública. Una autorización nueva con permisos incompletos no reemplaza la conexión anterior.

Si una descarga falla por falta de permiso, no se repite por otra vía que exige el mismo permiso. Si falla el transporte y también la descarga alternativa, se distinguen los dos errores. La copia local y la fecha del último guardado confirmado se conservan. La referencia identifica una petición para soporte, pero por sí sola no permite deducir su causa. [Diagnóstico y alcance](https://github.com/KathWare/WorkSpace/blob/main/docs/Dropbox-rev35.md).

## Revisión 34: una sola configuración y conexión Dropbox recordada

Las conexiones están en **Configuración**. Elegí proveedor/modelo de IA, ingresá tu clave si querés usar IA y pulsá **Guardar configuración**. Esa misma acción conserva las preferencias de sincronización y la conexión Dropbox. Las claves y tokens se guardan en el almacén seguro del dispositivo, fuera del backup portable y del contexto enviado a la IA.

Para Dropbox, la identificación pública de WorkSpace ya viene incluida también en el HTML. No necesitás crear una aplicación ni ingresar su App key. Pulsá **Conectar cuenta de Dropbox**, autorizá WorkSpace y, si se muestra un código, pegalo en Configuración y pulsá **Guardar configuración**. En HTML local y HTTPS se usa un código PKCE, con el enlace visible en Configurar Dropbox; no se supone que la ubicación del HTML sea una dirección de retorno registrada en Dropbox. El permiso se recuerda; un fallo temporal de red no lo elimina. Solo una autorización revocada o inválida requiere volver a conectar.

La sincronización recuerda la última copia común. Los cambios compatibles de registros o campos distintos se combinan sin pedir confirmación en cada guardado, y el estado informa que se integraron cambios remotos. Las ediciones contradictorias del mismo campo, edición contra eliminación o identidades incompatibles requieren revisión. El primer vínculo de copias distintas sin una base común puede necesitar una decisión inicial. Se conserva la protección de revisión y no se pierden ediciones hechas mientras se sube un backup.

Si la descarga habitual es rechazada con HTTP 400, se intenta una descarga temporal oficial de Dropbox. El mensaje distingue errores de conexión, autorización y permisos. La conexión real debe comprobarse en el dispositivo; los tests simulados no sustituyen esa prueba. [Uso, comparación con otras apps y limitaciones](https://github.com/KathWare/WorkSpace/blob/main/docs/Dropbox-rev34.md).

## Revisión 33: Sincronizar en Local, Dropbox o Ambos

El botón principal **Sincronizar** guarda en el destino que elegís en **Configuración → Sincronización**: **Local (archivo JSON)**, **Dropbox** o **Local y Dropbox**. Dropbox solo no genera un archivo local; la base interna sigue en el dispositivo para trabajar. El destino y **Sincronizar automáticamente mientras la app esté abierta** se recuerdan en cada dispositivo. Las opciones de conexión, revisión y archivo local también están en Configuración.

Junto al botón se anuncia el progreso y el resultado, con las fechas del último guardado local y Dropbox confirmados. Cancelar, fallar o preparar una descarga no se informa como un archivo guardado. En Ambos se comunica el resultado de cada destino. El automático local solo usa un archivo ya autorizado; no abre selectores ni pide permisos. En las apps nativas se elige el documento al pulsar Sincronizar; Dropbox puede guardarse automáticamente mientras el JSON local queda pendiente.

Si aparece **Hay otra versión en Dropbox**, abrí **Configuración → Sincronización → Opciones de sincronización → Descargar y revisar backup de Dropbox**. Podés combinar o restaurar mediante el importador; la revisión se vincula al confirmar una importación exitosa. También podés marcar la casilla para conservar tu copia local y reemplazar la revisión descargada. Si Dropbox cambia mientras revisás, el reemplazo se bloquea de nuevo. No se sobrescribe una revisión desconocida. La descarga usa GET sin cuerpo; ante un error se muestra el código y la referencia disponible.

Los instaladores de Windows publicados se llaman **WorkSpace.exe** y **WorkSpace.msi**, sin número de revisión en el nombre. El tag y la versión interna conservan el historial. [Detalles de sincronización](https://github.com/KathWare/WorkSpace/blob/main/docs/Sync-rev33.md).

## Revisión 32: respuestas de IA sin propuesta SQL

Una explicación de la IA puede responder al pedido sin contener todavía una propuesta aplicable. WorkSpace muestra **sin propuesta SQL**, mantiene deshabilitado **Validar y ver cambios** y no habilita la aprobación. Esto no significa que esté leyendo un archivo de backup: la API y el estado interno usan JSON como formato técnico, mientras el contexto y las operaciones de IA usan SQL interno.

**Preparar solicitud de propuesta SQL** recupera el pedido para que puedas revisarlo, comprobar el contexto y autorizar otro envío. El botón no llama automáticamente al proveedor. Si faltan datos esenciales, la IA debe indicar cuáles; si el contexto alcanza para el cambio pedido, debe incluir SQL concreto junto con la explicación. No conviertas una explicación en cambios aprobados por su redacción.

Cada nuevo envío limpia la propuesta anterior. Las respuestas incompletas se informan sin mostrar errores del analizador interno. Una propuesta SQL válida conserva la vista previa y la aprobación habituales. La lógica modificada de una regla queda desactivada para revisar y activar, como antes; renombrar sin cambiar su lógica conserva su activación. Esta revisión se entrega para navegador, Android y Windows. [Causa y pruebas](https://github.com/KathWare/WorkSpace/blob/main/docs/Testing-rev32-native.md).

## Revisión 31: editor visual, SQL y perfiles

El trabajo cotidiano y la administración se realizan con el editor visual. Desarrollo e IA utilizan el SQL interno del motor. Los archivos JSON sirven para guardar o trasladar datos; no hace falta editar un backup ni una estructura JSON para configurar WorkSpace. Las descripciones históricas de planes JSON de las secciones siguientes quedan como referencia del formato interno, no como el recorrido vigente de trabajo.

En **Configuración → Modo de uso y guardado**, elegí **Perfil de uso → Básico** o **Enterprise**. Básico simplifica las funciones cotidianas. Enterprise habilita la administración de secciones, campos, clasificaciones, reglas y calendario. En **Herramientas de trabajo** elegí **Editor visual** o **Desarrollo: SQL interno**. Las herramientas son independientes del perfil; una administración Enterprise puede hacerse visualmente. Cambiar estas opciones conserva los registros y se recuerda al reabrir.

Los valores complejos se editan mediante grupos de propiedades, listas y controles de texto, números, casillas o valores vacíos. Agregá o quitá propiedades y elementos con sus botones. Los grupos muy grandes o profundos se conservan sin cambios, con un aviso; no se truncan al guardar otros campos.

En el asistente, **Datos que se compartirán** presenta una vista visual del alcance autorizado. Las herramientas de desarrollo muestran **Contexto SQL que se enviará** y **Propuesta en SQL de Workspace**. La IA debe proponer SQL; la aplicación rechaza planes JSON como sustituto. El formato técnico de respuesta HTTP no se edita manualmente. La validación, aprobación y control de cambios posteriores siguen siendo obligatorios. Cambiar de perfil invalida el contexto y la revisión anteriores.

Las propuestas técnicas se cargan y descargan como `.sql`. Los backups y el importador mantienen los formatos de intercambio. El guardado local conserva el destino y la fecha recuperados en 30. No hay migración de identidades ni de registros por este cambio.

Los perfiles son modalidades locales de interfaz. Las cuentas, roles y colaboración simultánea que necesita un servicio de equipos todavía no están implementados. Ver [estado de arquitectura](Architecture-rev31.md). Para recorrer todos los comentarios del HTML original, buscá `KWComment`, independientemente de si el delimitador es HTML, CSS o JavaScript. Para una parte concreta usá `KWComment WS:FUNCION` o `KWComment WS:ESTILO`; el [mapa del código](Source-Map.md) explica los recorridos principales.

## Revisión 30: backup local con destino recordado

En **Configuración → Exportar Workspace → Guardar backup JSON**, elegí el JSON y la carpeta la primera vez. En un navegador compatible, los siguientes guardados actualizan ese mismo archivo; el destino se conserva en este perfil también al cerrar y reabrir el HTML. Si el navegador solicita permiso de nuevo, autorizá la escritura. No se utiliza Dropbox para este guardado.

Debajo del botón se muestran el nombre del archivo recordado y la fecha y hora del último guardado local exitoso. Se recuperan el destino y la fecha de las versiones anteriores. El navegador conserva la ubicación mediante el permiso del archivo, pero no permite mostrar su ruta absoluta. Reemplazá el HTML anterior en la misma ubicación y usá el mismo navegador y perfil para conservar los datos del sitio.

**Opciones del backup local → Guardar backup en otro archivo** permite elegir otro JSON y su carpeta. El destino cambia después del guardado exitoso. **Olvidar archivo de backup recordado** elimina solo la preferencia: conserva el archivo real y la fecha. Cancelar, denegar permisos o fallar al escribir mantiene el destino y la fecha anteriores. La fecha nueva se registra después de cerrar correctamente el archivo.

Los navegadores sin selector compatible preparan una descarga y muestran la fecha de preparación por separado; no la presentan como un guardado confirmado. La sincronización Dropbox conserva su propio estado. Exportar ejemplos JSONL y descargar una copia previa a importar no cambian el archivo del backup local ni su fecha de guardado.

Esta revisión se entrega solo como HTML. APK e instaladores Windows permanecen en la revisión 29; no incluyen este cambio todavía. [Pruebas de la revisión 30](Testing-rev30.md).

## Revisión 29: modos, backup e IA por SQL

Esta sección conserva las funciones de la revisión 29; para el destino y la fecha del backup local prevalece la revisión 30 de arriba.

En **Configuración → Modo de uso y guardado** elegí Usuario (controles cotidianos), Completo (organización y trabajo) o Desarrollador (base local y SQL). Cambiar de modo conserva todos los registros. Una instalación nueva comienza en Usuario; las instalaciones anteriores conservan el acceso completo o de desarrollo.

El guardado se elige por separado y se recuerda en cada dispositivo: **Solo local**, **Local y Dropbox manual** o **Local y Dropbox automático**. En Local no se envían backups a Dropbox. En manual, pulsá Sincronizar; en automático se envían con la app abierta y se conservan los controles de conflictos. **Guardar backup JSON** está disponible en los tres casos. En el navegador usa el selector de guardado cuando está disponible o prepara una descarga; en Android abre el selector de documentos del sistema, sin permisos generales de almacenamiento. Cancelar no se informa como un guardado. El backup incluye estructura, elementos, historiales y sesiones; las claves y conexiones siguen fuera.

El selector superior tiene el encabezado **Sección de trabajo** (H2). Configuración tiene **Exportar Workspace** e **Importar archivos**, ambos H3 bajo el H2 de Configuración, con controles y avisos separados. El JSON de Workspace se elige directamente; para otros formatos usá el acceso al importador universal. Sus funciones de exportación e importación también tienen encabezados separados. El primer enlace de la app salta al encabezado de los registros.

La IA recibe el catálogo SQL de secciones, campos, tipos y reglas, más los registros que autorizás; no recibe el backup entero. Los campos, tipos de campo y tipos de registro conservan sus KathWare ID y estructura también en el catálogo resumido. Revisá **Contexto SQL que se enviará**. El JSON interno queda contraído para edición técnica. El proveedor puede responder `{summary, sql}`; la app lo interpreta con el mismo dialecto del editor local. Los planes JSON anteriores siguen aceptándose. Para modificaciones individuales usá KathWare ID; los códigos no se editan. Para un lote usá criterios, sin enumerar registros. La validación, revisión, aprobación y detección de cambios posteriores siguen siendo obligatorias.

En Desarrollador, abrí **Editor SQL de la base local → Secciones y campos disponibles**. El explorador presenta base, tipos y secciones como tablas con cantidades y campos, y permite preparar una consulta. Son vistas del motor IndexedDB, no tablas de un servidor MySQL. Se puede consultar cada tipo y modificar sus metadatos admitidos, incluidos los títulos y descripciones de los tipos de registro; las identidades y sus tipos internos permanecen protegidos.

**Aprendizaje de IA** guarda consultas, respuestas, proveedor, modelo, versión, contexto autorizado, SQL propuesto y aplicado, cambios por registro y tokens informados por la API. **Incluir ejemplos aprobados del historial local** añade hasta cuatro ejemplos pertinentes al contexto de una nueva consulta. No se envía todo el historial. En Configuración, **Historial y ejemplos para IA local → Exportar ejemplos aprobados para IA local (JSONL)** prepara ejemplos de consulta y SQL realmente aplicado. El archivo conserva el contexto autorizado; puede contener tus datos. La memoria contextual y el dataset son la base para entrenar después el modelo local; no cambian automáticamente sus pesos ni entrenan al proveedor.

El contador muestra tamaño de contexto y una estimación de tokens; después de responder se guardan los tokens informados por Gemini u OpenAI. No es un saldo en dólares ni una estimación exacta de facturación. **Sugerir mejoras de WorkSpace** prepara una auditoría del código público para revisar antes de enviar. El informe puede guardarse como registros en **Sugerencias de WorkSpace**. La app propone y documenta mejoras; aplicar cambios al código sigue siendo un desarrollo revisable.

## Revisión 28: renombrar secciones con IA

En la tabla de **Secciones**, seleccioná las filas que querés modificar y elegí **Acciones en lote → Pedir una acción con IA sobre la selección**. Escribí, por ejemplo: «Quitá el sufijo ` (Copia)` de los nombres de las secciones seleccionadas». Revisá el contexto, autorizá el envío y enviá la solicitud. La selección conserva su tipo: la IA recibe secciones, no elementos de la sección activa.

El motor valida la propuesta sobre las definiciones completas guardadas localmente. Un cambio de título conserva los campos, UID, KathWare ID, referencias y registros. Al validar se muestra cuántos cambios hay y de qué tipo; **Mostrar registros y campos modificados** despliega el detalle. Marcá **Revisé los cambios** y elegí **Aplicar cambios revisados** para guardar. Si no hay nombres coincidentes, la aplicación lo informa y no habilita aplicar.

La función `removeSuffix` permite quitar solo una aparición al final del texto. El tercer argumento false reconoce tanto «Copia» como «copia». Un nombre como «Archivo (Copia) interno» queda intacto. Para hacerlo desde el editor SQL local sobre todas las secciones:

```sql
BULK UPDATE FROM TYPE 'template'
  SET ("title" = REMOVE_SUFFIX("title", ' (Copia)', FALSE));
```

No se instala una regla permanente ni se modifican los datos hasta aprobar. Android y navegador incluyen el mismo motor de la revisión 28. Instalá la nueva APK sobre la anterior para conservar conexiones y datos.

## Revisión 27: sincronización, solicitudes y SQL local

**Sincronizar** guarda el backup completo en Dropbox sin pedir permiso para escribir archivos del teléfono. La configuración de Dropbox está contraída en Configuración → Conexiones y APIs → Configurar Dropbox. El control de sincronización automática queda junto al botón principal. Al actualizar a esta revisión se habilita una vez; después se respeta tu elección. Se recupera al abrir la app y envía cambios mientras esté abierta. Los cambios sin red permanecen en el dispositivo y se reintentan al recuperar conexión. Si hay otra revisión en Dropbox, se detiene el envío y se ofrece descargar y revisar. No hay fusión silenciosa entre dispositivos ni tareas de sincronización con la app cerrada.

El cuadro común se limpia después de guardar un borrador, guardar una solicitud o buscar. El borrador es un registro de la sección actual; Guardar solicitud crea una solicitud Pendiente. Al iniciar el envío al proveedor se registra como Enviada y se limpia el texto enviado. La respuesta o el intento fallido quedan en el historial. Cerrar el asistente limpia el cuadro y conserva las propuestas registradas. Solo pide confirmación si editaste una propuesta que todavía no está guardada. Guardar configuración vuelve a la vista anterior.

Podés pedir transformaciones por sección, tipo y criterio, sin enumerar registros. La IA recibe la estructura y los contadores por defecto; el motor busca y modifica localmente. Una selección explícita limita el alcance. La revisión muestra la acción, la cantidad y los tipos o secciones afectados. El botón Mostrar registros y campos modificados amplía el detalle. Las escrituras siguen requiriendo tu aprobación.

Los KathWare ID están ocultos por defecto en las tablas; podés mostrarlos desde Configuración. En las clasificaciones se muestran el nombre de la sección y la etiqueta del campo asociado. Los UID y códigos siguen protegidos en formularios y propuestas. El importador puede reconciliar identidades y asignar códigos a registros nuevos. Un UID explícito tiene precedencia sobre un ID numérico antiguo; al actualizar una coincidencia se conserva su código local.

### Editor de la base local

Activá Modo de desarrollo, guardá y abrí el menú principal → **Editor SQL de la base local**. Consulta elementos y definiciones mediante el dialecto de WorkSpace. No necesita IA ni clave de API. Podés consultar las secciones y sus campos desde el propio editor. Las escrituras se validan primero y no se aplican hasta marcar la aprobación y pulsar Aplicar cambios. Si la base cambió desde la validación, tenés que validar otra vez.

```sql
SELECT * FROM WORKSPACE LIMIT 100;
SELECT * FROM TYPE 'template' LIMIT 100;
SELECT * FROM TEMPLATE 'seccion-ejemplo' LIMIT 100;

BULK UPDATE FROM TYPE 'template'
  SET ("title" = REPLACE("title", ' (copia)', ''))
  WHERE (CONTAINS("title", ' (copia)'));
```

`WORKSPACE` consulta elementos de todas las secciones; `TYPE` consulta definiciones: `template`, `field`, `classification`, `rule`, `fieldType` o `all`. `TEMPLATE` usa el identificador que aparece en Secciones y campos disponibles. Los cambios de definición admiten los campos del formulario; los IDs internos no se cambian con SET. Se conserva el editor separado de reglas para modificar su lógica. El dialecto no es un servidor SQL general ni ejecuta JavaScript.

### Actualización Android

Instalá la revisión nueva sobre la anterior. La distribución de prueba vigente usa `com.kathware.workspace.clean` y la firma persistente de la revisión 26; ambas identidades deben conservarse. Una actualización compatible mantiene IndexedDB, la conexión Dropbox y las claves recordadas en el dispositivo. No desinstales para actualizar. Las pruebas físicas con TalkBack y la autorización real se completan en el teléfono.

Las secciones siguientes conservan las guías y ejemplos de revisiones anteriores. Las indicaciones de esta revisión tienen precedencia.

## Revisión 25: uso de la interfaz

## Revisión 26: avisos Android

En Configuración → Avisos de fechas en Android, activá el permiso y agregá un aviso eligiendo sección, campo de fecha y anticipación. Una fecha sin hora se programa a las 09:00 locales. Al editar o archivar un registro se actualizan sus avisos. Android puede retrasarlos; revisá los permisos del sistema si no aparecen. En el navegador la página debe seguir abierta.

En Configuración → Sincronización con Dropbox, elegí Conectar cuenta de Dropbox, autorizá la aplicación y completá el código que muestra Dropbox. La conexión se guarda en el dispositivo si elegís recordarla. El backup no incluye tokens.

Elegí la sección en el selector superior para ver sus elementos. Para administrar reglas, campos, tipos de campo y clasificaciones, elegí el tipo de registro correspondiente. El campo común ofrece **Guardar borrador**, **Enviar solicitud**, **Guardar solicitud** y **Buscar**. El borrador queda en la sección actual; la solicitud pendiente queda en Solicitudes de IA. Desde allí se puede consultar el historial y cambiar su estado. El código generado es de solo lectura; las notas Markdown se editan por registro.

## Consultas, aprendizaje y modo de desarrollo

La entrada **Consultar o pedir un cambio** acepta instrucciones en lenguaje natural. Las búsquedas sencillas y las agrupaciones se calculan localmente. Para otros pedidos, revisá el contexto y autorizá el envío al proveedor de IA. Las reglas autorizadas se incluyen en SQL y los cambios se validan y confirman antes de guardarse.

Las solicitudes a la IA se registran como elementos de **Aprendizaje de IA** en la base local: consulta, respuesta Markdown, fecha y acción. El backup completo puede incluir información privada. El diario no entrena automáticamente al proveedor.

En **Configuración → Modo de desarrollo** podés mostrar los editores SQL. Las tablas visuales siguen disponibles. Las plantillas y reglas de negocio son datos del usuario; podés importarlas y exportarlas.

# KathWare Workspace — 1.4.0 RC 8

**Autora:** Katherine Vargas  
**Actualización:** 21/12/2026

[Aplicación HTML](../WorkSpace.html) · [Esquema del motor](../engine-schema.json) · [Historial de versiones](../version.md)

KathWare Workspace reúne registros, plantillas, clasificaciones, campos y reglas en una sola aplicación. Esta guía explica cómo usarla y cómo crear reglas con tablas visuales o SQL de reglas. La guía de aprendizaje explica las cláusulas, operadores, argumentos, valores y funciones con tablas y ejemplos paso a paso. Los datos siguen guardándose en IndexedDB y se intercambian en JSON.

## Inicio sin configuración instalada

Desde RC 5 el HTML arranca sin plantillas, campos personalizados, clasificaciones ni reglas. Antes de usar los ejemplos de esta guía, creá las plantillas y los campos necesarios o importá una estructura propia. Las instalaciones anteriores conservan sus definiciones ya guardadas. Los ejemplos de esta guía son ficticios y no se instalan automáticamente.

## Candidato de publicación RC 2 (histórico)

Este candidato incorpora las reglas manuales de Beta 18 y corrige el selector de campos asociados a clasificaciones, la vista de notas Markdown/CSV/JSON, las entradas de fecha y la validación de una regla manual ya ejecutada. La confirmación manual aplica solo la regla elegida: no vuelve a ejecutar todas las reglas ni pierde sus entradas. Las escrituras guardan identidades normalizadas y los registros ya migrados no se reescriben al abrir por carecer de vínculos opcionales.

La activación automática al abrir o por fecha continúa pendiente. El candidato debe probarse con lector de pantalla y una copia de los datos antes de publicarlo como estable. La guía de esta ronda está en [RC-1.4.0-pruebas.md](RC-1.4.0-pruebas.md).


## Empezar

1. En **Tipo de registro**, elegí qué querés administrar: Elementos, Plantillas, Clasificaciones, Campos o Reglas.
2. En **Plantilla**, elegí el conjunto de campos y reglas que corresponde, por ejemplo Mis Tareas o Tickets.
3. Usá **Buscar y filtrar** para encontrar registros. La búsqueda general recorre título, descripción, notas y los demás campos visibles.
4. Seleccioná uno o varios registros para aplicar acciones en lote. El título y la descripción no se editan en lote.
5. Abrí una fila para ver sus datos o elegí **Editar registro**.

Las tablas comparten búsqueda, filtros, selección múltiple, edición, archivado, eliminación y orden manual. Los botones **Subir** y **Bajar** cambian el orden de la lista.

## Crear y organizar tus datos

Elegí **Tipo de registro** para decidir qué tabla estás administrando. Para crear un elemento, usá **Crear registro**, completá los campos visibles y guardá. Para crear una plantilla, podés usar **Administrar plantillas → Crear plantilla** o **Tipo de registro → Plantillas → Crear registro**. Para campos, clasificaciones y reglas, elegí primero el tipo y después **Crear registro**. Para cambiar un registro existente, abrilo con **Editar registro**. Los avisos junto al formulario explican qué falta o qué no se puede guardar.

- **Elementos:** elegí primero una plantilla; cada elemento pertenece a una. Usá **Elementos** para crear tareas, tickets u otros registros de trabajo.
- **Plantillas:** elegí **Plantillas** para ver las existentes, crear una, cambiar sus campos, clasificaciones y reglas, o ajustar cómo se muestra. Una plantilla define qué datos se pueden guardar en sus elementos.
- **Campos:** elegí **Campos** para crear y administrar datos reutilizables. Asociá un campo con una o más plantillas. Quitar un campo de una plantilla solo lo desasocia; eliminar el campo del catálogo es una acción distinta.
- **Clasificaciones:** elegí **Clasificaciones** para crear listas de opciones, como estados, tipos o equipos, y asociarlas a un campo y una plantilla. Elegí la plantilla y el campo en los cuadros de lista; no hace falta escribir sus claves internas. No hay una lista obligatoria de prioridades o estados: cada plantilla usa las clasificaciones que configures.
- **Reglas:** elegí **Reglas** para automatizar cambios. Podés empezar con las tablas visuales y abrir **Editor avanzado (SQL)** solo cuando necesites una condición o cálculo más complejo. La sección siguiente explica cada paso.

Podés buscar cualquier dato desde la búsqueda general. Los filtros disponibles dependen del tipo de registro y de la plantilla elegida. Para modificar varios registros a la vez, marcá sus casillas y abrí **Acciones en lote**; los campos que se pueden cambiar se muestran ahí. Revisá los valores elegidos antes de aplicar.

## Qué es cada cosa

- **Elemento:** un registro de trabajo, como una tarea o un ticket.
- **Plantilla:** define los campos, clasificaciones, reglas y presentación disponibles para un tipo de elemento.
- **Campo:** dato de una plantilla, como vencimiento, prioridad o número de ticket. El catálogo permite reutilizarlo.
- **Clasificación:** lista de opciones que se puede asociar a un campo, por ejemplo estados o categorías.
- **Regla:** una instrucción que se ejecuta ante ciertos eventos, en ciertas plantillas y cuando se cumplen sus condiciones.

Los campos que quitás de una plantilla siguen en el catálogo. Para eliminarlos por completo, primero quitá sus asociaciones. Las clasificaciones se administran como registros; Tickets puede tener las que necesites y no depende de prioridades ni estados predeterminados.

## Crear una regla, paso a paso

1. Elegí **Reglas** en Tipo de registro y, si corresponde, una plantilla.
2. Creá una regla. Escribí un **Título** que explique qué hace y una descripción breve.
3. Dejá **Habilitada** apagada mientras la estás armando.
4. Elegí los **eventos** que la activan y las **plantillas** donde debe funcionar. Si no marcás ninguna plantilla, se aplica a todas.
5. Definí las **condiciones en la tabla**: cada fila incluye un campo, una comparación y un valor. Elegí Y para exigir todas las filas u O para aceptar cualquiera. Si necesitás grupos anidados, NO o cálculos entre condiciones, abrí el editor SQL. Los argumentos de cada operación se muestran en filas de tabla.
6. Agregá una o más **acciones en la tabla**. Cada fila indica qué acción hacer, qué campo modificar y qué valor usar. Subí o bajá las filas para cambiar el orden.
7. Elegí un número en **Orden de ejecución**. Un número menor se ejecuta antes.
8. Abrí **Editor avanzado de reglas (SQL)** si necesitás grupos, cálculos, parámetros, resultados o referencias entre reglas. Si editás el código, pulsá **Aplicar SQL a la regla**: actualiza el borrador y las tablas visuales sin guardar.
9. Usá **Simular sin guardar** para probarla con un registro de ejemplo. La simulación no modifica tus registros.
10. Pulsá **Guardar registro** para conservar la regla. Cuando quieras activarla, volvé a abrirla, marcá **Habilitada** y guardá de nuevo. Para reglas manuales, revisá la vista previa y confirmá los cambios cuando estés conforme.

Una regla suele necesitar un evento, una plantilla, una condición y al menos una acción. Para una regla que solo calcula y devuelve un resultado, configurá **Resultado que devuelve** y llamala desde otra regla o desde una consulta. No hace falta agregar acciones si solo querés obtener un cálculo.

**Ejemplo:** para asignar un vencimiento a una tarea pendiente que no tiene fecha, elegí **Editar**, la plantilla **Mis Tareas** y una condición Y con **Estado** igual a `Pendiente` y **Vencimiento** vacío. Agregá una acción **Asignar valor al campo Vencimiento** con `ADD_DAYS(CONTEXT('today'), 2)`. El ejemplo SQL y los datos de simulación están en la guía de abajo.

## Editor SQL de reglas

El SQL del editor es una forma de leer y editar la lógica de una regla. Está limitada a las capacidades del motor de reglas de Workspace. No lee ni cambia directamente los registros de trabajo. Podés alternar entre las tablas y el código: al aplicar el SQL, las tablas se actualizan; al cambiar los controles, el código se vuelve a generar.

El editor acepta estas secciones, en este orden recomendado:

- `ON EVENTS ('update', 'manual');` define los eventos que la tabla visual también puede activar.
- `FOR TEMPLATES ('Mis Tareas');` limita la regla a esas plantillas. Una lista vacía, `FOR TEMPLATES ();`, significa todas.
- `PARAMETERS ("dias" = 2);` declara valores iniciales. Se consultan como `:dias`.
- `WHEN expresión;` define la condición. Si no hay una condición restrictiva, usá `WHEN TRUE;`.
- `DO BEGIN ... END;` contiene las acciones en su orden de ejecución.
- `RETURN expresión;` es opcional y devuelve un resultado calculado.
- `DEPENDS ON ('Nombre de regla');` es opcional y declara reglas relacionadas.

Ejemplo:

```sql
ON EVENTS ('update');
FOR TEMPLATES ('Mis Tareas');
PARAMETERS ("dias" = 2);
WHEN "Vencimiento" IS EMPTY;
DO BEGIN
  SET "Vencimiento" = ADD_DAYS(CONTEXT('today'), :dias);
END;
```

Los nombres de campos y plantillas se muestran con sus nombres visibles. Si dos nombres se repiten, usá la clave del campo o el identificador de la plantilla entre comillas. Los textos usan comillas simples; los nombres de campos usan comillas dobles. Para comillas dentro de un texto, duplicalas: `'O''Brien'`.

En expresiones podés usar `AND`, `OR`, `NOT`, comparaciones (`=`, `<>`, `>`, `>=`, `<`, `<=`), `IN`, `BETWEEN`, `IS EMPTY`, `IS NOT EMPTY`, sumas y operaciones aritméticas. `CASE WHEN ... THEN ... ELSE ... END` permite elegir un resultado. Las funciones del motor se escriben en mayúsculas con palabras separadas por guion bajo, por ejemplo `ADD_DAYS`, `DATE_DIFF`, `COALESCE`, `FILTER`, `QUERY` o `GROUP_BY`.

También se admiten listas con corchetes, por ejemplo `ARRAY['Abierta', 'Cerrada']`; objetos con `JSON_OBJECT('campo', expresión)`; valores JSON fijos con `JSON_LITERAL('{"activo":true}')`; referencias al valor anterior con `OLD("Estado")`; contexto con `CONTEXT('today')`; variables de cálculos de listas con `VARIABLE('item')`; y resultados de otra regla con `RULE('Nombre de regla')`. Para revisar una regla sin guardarla, usá **Simular sin guardar**. Si el código no se puede interpretar, Workspace informa la línea y la columna y conserva la regla anterior.

Este lenguaje usa sintaxis familiar de SQL y sólo permite editar reglas y expresiones admitidas por Workspace. No acepta consultas generales. **Aplicar SQL a la regla** actualiza el borrador y las tablas visuales. Para conservar esa definición, pulsá **Guardar registro**. Aplicar el SQL no ejecuta acciones ni modifica tus registros.

## Aprender SQL para crear reglas

### Simulador de práctica

La aplicación HTML incluye un simulador interactivo dentro de **Manual / README → Aprender SQL para crear reglas**. El ejemplo de Jira pide solo el número del work item, busca el registro ficticio y simula la creación y relación si no existe. Usa datos sintéticos en memoria; no consulta ni modifica los datos guardados.

Esta guía está pensada para aprender por partes, con sintaxis, ejemplos y referencia de argumentos. La guía de [1Keydata en español](https://www.1keydata.com/es/sql/) enseña SQL general; la sintaxis de Workspace es más acotada y se limita a reglas. No copies acá comandos de tablas o consultas generales.

### 1. Empezá con la estructura

Una regla tiene secciones con funciones distintas. La tabla visual y este código representan la misma regla. Los datos principales y cada parte editable de la regla se muestran en tablas con encabezados; en la tabla de expresiones, cada argumento ocupa su propia fila:

| Sección | Para qué sirve | Ejemplo |
|---|---|---|
| `ON EVENTS` | Evento que activa la regla | `ON EVENTS ('update');` |
| `FOR TEMPLATES` | Plantillas donde aplica; lista vacía significa todas | `FOR TEMPLATES ('Mis Tareas');` |
| `INPUTS` | Preguntas que se hacen al ejecutar una regla manual | `INPUTS (numero NUMBER LABEL 'Número' REQUIRED);` |\n| `PARAMETERS` | Valores fijos con nombre, consultados como `:nombre` | `PARAMETERS ("dias" = 2);` |
| `WHEN` | Condición que debe cumplirse | `WHEN "Estado" = 'Pendiente';` |
| `DO BEGIN … END` | Cambios que realiza la regla, en orden | `SET "Vencimiento" = …;` |
| `RETURN` | Resultado opcional de una regla de consulta | `RETURN DATE_DIFF(CONTEXT('today'), "Vencimiento");` |
| `DEPENDS ON` | Declara una relación para validar referencias entre reglas; no define el orden de ejecución | `DEPENDS ON ('Nombre de regla');`

### Crear o encontrar un registro relacionado

`INPUTS` define las preguntas que se muestran al ejecutar una regla manual. Cada dato tiene un nombre interno, un tipo (`TEXT`, `NUMBER`, `DATE` o `BOOLEAN`), una etiqueta entendible y puede ser obligatorio. En las expresiones, se lee como `:nombreInterno`. `PARAMETERS` conserva valores fijos de la regla, como una URL base.

`ENSURE RELATED RECORD` busca por un campo de identificación en otra plantilla. Si encuentra una sola coincidencia, agrega la relación en ambos registros; si no encuentra ninguna, crea el registro con los valores de `SET` y lo relaciona. Si hay duplicados, la regla se detiene para evitar una relación ambigua. La acción solo se permite en reglas manuales: primero muestra una revisión y no guarda hasta confirmar. El título y los campos del nuevo registro los definís en la regla; no hay una plantilla ni un título impuestos por el simulador.

```sql
ON EVENTS ('manual');
FOR TEMPLATES ('Mis Tareas');
INPUTS ("workItemNumber" NUMBER LABEL 'Número del work item' REQUIRED);
PARAMETERS ("jiraBase" = 'https://jira.example.com/browse/PROY-');
WHEN TRUE;
DO BEGIN
  ENSURE RELATED RECORD IN 'Tickets' MATCHING "jiraWorkItemNumber" = :workItemNumber
    SET "title" = CONCAT('Work item ', :workItemNumber),
        "jiraUrl" = CONCAT(:jiraBase, :workItemNumber);
END;
```

Creá los campos `jiraWorkItemNumber` y `jiraUrl` en la plantilla de destino antes de aplicar esta regla. El ejemplo usa una URL de demostración; reemplazala por la URL base de tu instancia, que termina en el prefijo del proyecto y guion.

### 2. Leé y escribí una condición

Cada comparación recibe un valor a la izquierda y otro a la derecha. Combiná preguntas con `AND` (todas) u `OR` (alguna). Usá paréntesis para dejar claro qué se combina primero.

| Necesidad | Sintaxis | Qué comprueba |
|---|---|---|
| Igualdad | `"Estado" = 'Pendiente'` | El campo Estado tiene ese texto |
| Distinto | `"Estado" <> 'Completada'` | El valor no coincide |
| Comparar fechas o números | `"Vencimiento" >= CONTEXT('today')` | El vencimiento es hoy o posterior |
| Valor vacío | `"Vencimiento" IS EMPTY` | El campo no tiene valor |
| Pertenece a una lista | `"Estado" IN ARRAY['Pendiente', 'Programada']` | Coincide con alguna opción |
| Rango | `:dias BETWEEN 1 AND 3` | Está entre ambos límites |
| Varias condiciones | `"Estado" = 'Pendiente' AND "Vencimiento" IS EMPTY` | Deben cumplirse ambas |

### 3. Entendé los argumentos

Un **argumento** es cada entrada de una operación. En la edición visual, cada argumento ocupa su propia fila y se puede cambiar de posición. En SQL, los argumentos se escriben dentro de paréntesis y separados por comas.

| Operación | Argumentos, en orden | Ejemplo |
|---|---|---|
| `ADD_DAYS` | fecha, cantidad de días | `ADD_DAYS(CONTEXT('today'), 7)` |
| `DATE_DIFF` | fecha inicial, fecha final | `DATE_DIFF(CONTEXT('today'), "Vencimiento")` |
| `REPLACE` | texto, fragmento buscado, reemplazo | `REPLACE("Título", 'viejo', 'nuevo')` |
| `IF` en SQL | condición, resultado verdadero, resultado falso | `CASE WHEN "Estado" = 'Pendiente' THEN 'Abierta' ELSE 'Cerrada' END` |
| `RULE` | nombre de regla, parámetros opcionales | `RULE('Número del ciclo seleccionado')` |

Los textos van entre comillas simples; los nombres de campos, entre comillas dobles. Un parámetro se declara como `"dias" = 7` y se usa como `:"dias"`. Los campos y reglas se muestran por nombre. Si un nombre se repite, el editor indica que uses su clave o identificador.

### 4. Usá operaciones y funciones

Las comparaciones más comunes se escriben como operadores SQL: `=`, `<>`, `>`, `>=`, `<`, `<=`, `IN`, `NOT IN`, `BETWEEN`, `IS EMPTY` e `IS NOT EMPTY`. Para negación, usá `NOT`; para elegir entre resultados, `CASE WHEN … THEN … ELSE … END`.

Las demás funciones conservan el nombre de la operación del motor, en mayúsculas y con guion bajo entre palabras: por ejemplo, `addDays` se escribe `ADD_DAYS`, `dateDiff` como `DATE_DIFF` y `objectKeys` como `OBJECT_KEYS`. La sección **Operaciones disponibles** indica cuántos argumentos espera cada operación y qué significa cada uno.

| Operación del editor | Forma de escribirla en SQL |
|---|---|
| `and`, `or`, `not` | `AND`, `OR`, `NOT` |
| `equals`, `notEquals` | `=`, `<>` |
| `greaterThan`, `greaterThanOrEqual`, `lessThan`, `lessThanOrEqual` | `>`, `>=`, `<`, `<=` |
| `between`, `in`, `notIn` | `BETWEEN`, `IN`, `NOT IN` |
| `isEmpty`, `isNotEmpty` | `IS EMPTY`, `IS NOT EMPTY` |
| `if` | `CASE WHEN … THEN … ELSE … END` |
| Otras operaciones | Nombre en mayúsculas y con guion bajo, por ejemplo `ADD_DAYS(...)` |

Se admiten `ARRAY[...]` para listas, `JSON_OBJECT('clave', valor)` para objetos, `JSON_LITERAL('{"activo":true}')` para un valor JSON fijo, `OLD("Estado")` para el valor anterior y `CONTEXT('today')` para información del contexto. En `MAP`, `FILTER` y `GROUP_BY`, usá `VARIABLE('item')` o `VARIABLE('index')` dentro de la expresión de la lista. Para obtener el resultado calculado de otra regla, usá `RULE('Nombre de regla')`; `DEPENDS ON` no devuelve ese resultado.

### 5. Creá, revisá y guardá

1. Escribí o ajustá la regla con las filas visuales o el SQL.
2. Si cambiaste el código, elegí **Aplicar SQL a la regla** para actualizar el borrador y las tablas visuales. Si hay un error, el aviso señala línea y columna; el borrador anterior se conserva.
3. Abrí **Simular sin guardar** y pulsá **Simular regla** con un registro de prueba. Si editaste el SQL, aplicalo primero para que la simulación use el borrador actualizado.
4. Si el resultado es el esperado, pulsá **Guardar registro**. Podés reabrir la regla y comprobar que el SQL y las tablas conservaron los cambios. Habilitala y guardá de nuevo cuando quieras usarla con registros reales.

#### Ejemplo reproducible: vencimiento para una tarea pendiente

Con la plantilla **Mis Tareas** seleccionada, pegá este ejemplo en el editor SQL y pulsá **Aplicar SQL a la regla**:

```sql
ON EVENTS ('update');
FOR TEMPLATES ('Mis Tareas');
WHEN "Estado" = 'Pendiente' AND "Vencimiento" IS EMPTY;
DO BEGIN
  SET "Vencimiento" = ADD_DAYS(CONTEXT('today'), 2);
END;
```

En **Simular sin guardar**, pegá este JSON en **Registro de prueba JSON**. Dejá el **Registro anterior JSON (opcional)** en `null` y pulsá **Simular regla**.

```json
{"title":"Prueba de vencimiento","templateId":"tasks","status":"Pendiente","dueDate":""}
```

`tasks` es el identificador de Mis Tareas; `status` y `dueDate` son las claves internas de Estado y Vencimiento. El resultado esperado es `matched: true` y `record.dueDate` con la fecha de hoy más dos días. Para verificar el caso contrario, cambiá `status` a `Completada`: debería dar `matched: false` y dejar `dueDate` vacío. Ninguna de estas pruebas guarda el registro.

## Cuándo se ejecutan las reglas

- **Crear:** cuando guardás un elemento nuevo.
- **Editar:** cuando guardás cambios en un elemento existente.
- **Acción manual:** cuando elegís ejecutar reglas manuales. El panel **Ejecutar una regla manualmente** muestra primero qué registros y campos cambiarían; nada se guarda hasta confirmar.
- **Consultar resultado:** identifica una regla que calcula un dato y no pretende modificar el elemento. Workspace obtiene ese resultado cuando una consulta o una regla lo solicita; no se ejecuta por sí solo como un cambio de registro.
- **Revisar:** al registrar una revisión manual del elemento.
- **Migrar:** al cambiar el sprint de un elemento mediante la acción de migración.
- **Pendiente para una versión futura:** la activación automática al abrir la aplicación o por fecha. Estos eventos no están disponibles en Beta 18.

Las importaciones no ejecutan reglas de negocio. Primero se revisa el contenido importado y luego se confirma la escritura.

## Condiciones, operaciones y argumentos

Una condición se construye con valores, campos y operaciones. **Argumento** significa cada dato de entrada que una operación necesita. Por ejemplo, **Mayor que** recibe dos argumentos: el primer valor y el segundo valor con el que se compara. Cambiar el orden puede cambiar el resultado.

En el constructor visual podés elegir:

- **Valor:** texto, número, verdadero/falso, vacío (null) o una lista en formato JSON.
- **Campo del registro:** valor actual de un campo.
- **Valor anterior de campo:** valor que tenía antes de editarlo.
- **Parámetro:** dato con nombre que se entrega a la regla.
- **Contexto:** información común como fecha y hora actual o calendario de sprint.
- **Resultado de otra regla:** resultado calculado por otra regla habilitada.
- **Operación:** combina o transforma otros valores.
- **Editor avanzado SQL:** permite escribir la misma condición y las mismas acciones con sintaxis SQL limitada a las funciones disponibles en Workspace.

Para que una condición represente varias preguntas, agregá grupos **Y** (todas deben cumplirse), **O** (al menos una debe cumplirse) o **NO** (invierte verdadero/falso).

### Tipos de valores

- **Texto:** entre comillas en JSON, por ejemplo **"Pendiente"**.
- **Número:** sin comillas, por ejemplo **8** o **2.5**. Debe ser finito.
- **Verdadero o falso:** **true** o **false**.
- **Vacío:** **null**; significa que no hay valor.
- **Lista:** varios valores entre corchetes, por ejemplo **["Pendiente", "Completada"]**.
- **Objeto:** datos con nombre y valor entre llaves; en SQL se construye con `JSON_OBJECT` o se copia como literal con `JSON_LITERAL`.
- **Fecha:** texto ISO **AAAA-MM-DD**; fecha y hora, una fecha ISO con hora y zona horaria.

Una fecha guardada como texto se debe comparar con operaciones de fecha para obtener cálculos correctos. Para medir tiempo, el contexto **nowMs** usa milisegundos desde 1970; por eso una duración de 48 horas equivale a **172800000** milisegundos.

### Operaciones disponibles

Los nombres entre paréntesis identifican cada operación en el constructor. Las operaciones de cantidad variable aceptan varios argumentos; las demás indican cuántos esperan.

**Decidir y comparar**

- **Y (and, varios):** verdadero si todas las entradas son verdaderas.
- **O (or, varios):** verdadero si alguna entrada es verdadera.
- **NO (not, 1):** invierte el valor.
- **Si (if, 3):** pregunta, resultado si verdadero, resultado si falso.
- **Igual / distinto (equals, notEquals, 2):** compara dos valores.
- **Mayor / mayor o igual (greaterThan, greaterThanOrEqual, 2)** y **menor / menor o igual (lessThan, lessThanOrEqual, 2):** compara números o fechas compatibles.
- **Entre (between, 3):** valor, límite inferior, límite superior.
- **Contiene / no contiene (contains, notContains, 2):** busca un valor en un texto o una lista.
- **Empieza con / termina con (startsWith, endsWith, 2):** compara el comienzo o el final de un texto.
- **Vacío / no vacío (isEmpty, isNotEmpty, 1)** y **Existe (exists, 1):** comprueban si hay un valor.
- **Está en / no está en (in, notIn, 2):** compara un valor con una lista; el segundo argumento debe ser una lista.
- **Cambió (changed, 1):** recibe el nombre del campo y comprueba si difiere del valor anterior.

**Números**

- **Sumar, restar, multiplicar, dividir y resto (add, subtract, multiply, divide, modulo, 2).**
- **Redondear hacia abajo, hacia arriba, valor absoluto (floor, ceil, abs, 1)** y **redondear (round, 2)**: el segundo argumento de round indica la cantidad de decimales.
- **Mínimo y máximo (min, max, varios):** eligen el menor o mayor de los números recibidos.
- **Suma y promedio (sum, average, 1):** reciben una lista de números.
- **Contar (count, 1):** cuenta elementos de una lista o claves de un objeto.

**Texto y conversión**

- **Unir textos (concat, varios)** y **usar el primer dato disponible (coalesce, varios).**
- **Quitar espacios al inicio y al final (trim, 1); pasar a minúsculas o mayúsculas (lower, upper, 1).**
- **Separar texto (split, 2):** texto y separador; **unir una lista (join, 2):** lista y separador.
- **Reemplazar (replace, 3):** texto, parte que se busca, reemplazo.
- **Quitar sufijo (removeSuffix, 2 o 3, desde revisión 28):** texto, sufijo y, opcionalmente, distinguir mayúsculas (true por defecto). Solo quita una aparición final; false permite comparar sin distinguir mayúsculas.
- **Convertir a número, texto o verdadero/falso (toNumber, toString, toBoolean, 1).**

**Listas, objetos y registros**

- **Leer una propiedad o posición (get, 2):** objeto o lista y nombre de propiedad o posición.
- **Listar claves de un objeto (objectKeys, 1), quitar duplicados (unique, 1) y ordenar (sort, 1).**
- **Transformar, filtrar o agrupar (map, filter, groupBy, 2):** una lista y una expresión aplicada a cada elemento. Dentro de la expresión elegí Variable y luego elemento actual (item) o posición (index).
- **Buscar registros (query, 2):** plantilla o valor vacío para todas, y condición que debe cumplir cada registro. Devuelve una lista; necesitás un contexto que incluya registros.

**Fechas**

- **Sumar días o meses (addDays, addMonths, 2).**
- **Diferencia en días (dateDiff, 2):** fecha de inicio y fecha final; devuelve final menos inicio.
- **Obtener una parte de fecha (datePart, 2):** año, mes, día, día de semana u hora.
- **Dar formato a una fecha (formatDate, 2):** admite **MM-DD**, **DD/MM/YYYY**, **YYYY-MM** o **YYYY-MM-DD**.
- **Inicio o fin de período (startOf, endOf, 2):** fecha y período **day**, **week**, **month** o **year**.

## Acciones de una regla

Las acciones se ejecutan en el orden en que aparecen. **Subir acción** y **Quitar acción** permiten reorganizarlas.

- **Asignar valor:** reemplaza el contenido del campo. El valor puede ser fijo o calcularse con una expresión.
- **Vaciar campo:** deja el campo vacío.
- **Agregar al historial o lista:** agrega un valor al final de una lista.
- **Agregar sin duplicar:** agrega el valor solo si todavía no está en la lista.
- **Quitar de lista:** elimina de la lista los valores iguales al elegido.

Workspace protege los identificadores del registro, la plantilla y ciertas propiedades internas. No se pueden modificar como campos comunes.

## Orden y relaciones entre reglas

Workspace selecciona reglas habilitadas que coinciden con el evento y la plantilla. Ejecuta primero el **Orden de ejecución** numérico menor. Si dos reglas tienen el mismo número, usa su identificador interno estable como desempate; el título no define el orden. Para evitar dudas, usá números distintos, por ejemplo 10, 20 y 30. Las acciones de cada regla se ejecutan de arriba hacia abajo.

Cuando una regla usa **Resultado de otra regla**, esa regla se calcula en ese momento. Evitá ciclos: A no puede depender de B si B también necesita A. **Dependencias** declara relaciones para validación; no sirve para leer el resultado. Para usar el resultado de otra regla, elegí **Resultado de otra regla** o usá `RULE(...)` en SQL.

## Parámetros, resultados y opciones avanzadas

La tabla visual de parámetros, resultados y reglas relacionadas se mantiene sincronizada con el editor SQL. No hace falta completarla en una regla sencilla.

- **Parámetros:** valores iniciales editables en una tabla o mediante `PARAMETERS`; se consultan como `:dias`.
- **Resultado calculado:** valor opcional de `RETURN`. No se guarda en el elemento por sí solo.
- **Reglas relacionadas:** referencias opcionales editables por nombre en la tabla o con `DEPENDS ON`. Evitá ciclos entre reglas.
- **Registro de prueba JSON:** un elemento de ejemplo. Usá las claves internas de campo, por ejemplo **{"title":"Prueba","dueDate":"2026-12-10"}**. Es solo para simular.
- **Registro anterior JSON:** valores previos opcionales, usados cuando la condición consulta **Valor anterior de campo** o **Cambió**.

El editor valida expresiones, argumentos, valores y referencias. Las reglas pueden usar hasta 100 acciones y la evaluación tiene límites de seguridad. Una lista admite hasta 10.000 valores; las expresiones no pueden superar 32 niveles. Se ejecutan como máximo 500 reglas en un mismo evento.

## Reglas configurables y fechas

Las reglas que crees o importes pueden calcular el ciclo, fechas o estados de vencimiento. En la tabla de reglas podés consultar sus definiciones. No hay reglas de negocio instaladas por defecto. **Días hasta vencimiento** y **Estado del vencimiento** son consultas, no instrucciones para modificar registros.

Para una regla manual, elegí **Regla** en el cuadro **Aplicar una regla manualmente**. Marcá registros en la tabla o activá **Aplicar a todos los registros de esta plantilla**. Elegí **Ver qué cambiaría** para revisar el alcance y los cambios propuestos; **Confirmar estos cambios** los guarda. Hasta confirmar, los registros no se modifican. Las reglas que dependen de un cambio de ciclo no se ofrecen como ejecuciones manuales independientes.

## Importar, exportar y hacer copias

- **Todas las reglas / Reglas seleccionadas:** exporta exclusivamente reglas y sus dependencias transitivas a un paquete JSON. El JSON no lleva elementos, plantilla, clasificaciones ni configuración local. Importá primero las plantillas necesarias; la revisión rechaza dependencias que falten. Se agregan o actualizan por UID sin ejecutar reglas sobre los datos.
- **Reglas y estructura:** exporta definiciones de plantillas, campos, clasificaciones y reglas; no incluye elementos ni sesiones.
- **Una plantilla:** exporta esa plantilla con sus campos, clasificaciones, reglas y, si se solicita, sus elementos.
- **Elementos seleccionados:** exporta la selección y las definiciones necesarias.
- **Backup completo:** incluye configuración, reglas, elementos, historial y sesiones. Restaurarlo reemplaza el contenido del Workspace.
- **Agregar o actualizar:** importa definiciones compatibles sin borrar los elementos existentes.
- **Crear copia:** incorpora una plantilla independiente.
- **Restaurar backup:** reemplaza los datos del Workspace.

Antes de restaurar, guardá un backup completo. Importar no ejecuta reglas de negocio.

## Alcance y privacidad

Workspace funciona en este navegador y guarda sus datos en IndexedDB. Un backup JSON es un archivo exportable; no se sincroniza automáticamente con otros equipos. 

## Historial de versiones

El historial detallado de cambios está en [Workspace/version.md](https://github.com/KathWare/WorkSpace/blob/main/version.md). Esta guía describe 1.4.0 RC 7 y no reemplaza el registro técnico de versiones.


## Mover y duplicar registros

Elegí el tipo y la plantilla de origen, seleccioná filas y abrí **Acciones en lote**. Elegí la plantilla de destino y usá **Mover seleccionados** o **Duplicar en la plantilla de destino**. También podés duplicar en la misma plantilla. Mover un elemento conserva su identidad e historial; una copia recibe una identidad nueva. Las reglas copiadas quedan desactivadas para que puedas revisarlas. Si faltan campos en el destino, asocialos antes de trasladar la regla o clasificación.

Al duplicar una plantilla se copian sus campos, clasificaciones y reglas. Quitar un campo de una plantilla conserva su definición en el catálogo. El tipo URL permite guardar y abrir enlaces web.



## Intercambio de reglas y registros

1. En el tipo **Reglas**, marcá una o varias filas.
2. Abrí **Configuración → Importar y exportar Workspace** y elegí **Reglas seleccionadas** o **Todas las reglas**. Seleccioná JSON y descargá el paquete.
3. En otro Workspace que contenga las plantillas y campos correspondientes, elegí **Importar archivo JSON de Workspace**, revisá coincidencias y confirmá. No se ejecutan reglas sobre elementos al importar.
4. Para trasladar también el modelo completo, exportá antes **Reglas y estructura**. Para probar la ejecución, seleccioná elementos y usá **Acciones en lote → Ejecutar una regla manualmente**.

Las reglas pueden contener URLs, parámetros y nombres internos. Conservalas en archivos privados si son de trabajo. Los CSV y Markdown son formatos para intercambiar elementos, no reglas ejecutables.



## Tu workspace.json

En el menú principal elegí **Importar workspace.json**. Seleccioná tu archivo y revisá la importación. **Agregar o actualizar reglas y estructura** conserva los elementos existentes. El archivo se guarda en el navegador después de confirmar; al editarlo fuera de Workspace, volvé a importarlo para aplicar los cambios.

Para guardar tu configuración, abrí **Configuración → Importar y exportar Workspace → Guardar mi workspace.json (reglas y estructura)**. Este archivo incluye plantillas, campos, clasificaciones y reglas, sin elementos ni sesiones. Revisá su contenido antes de compartirlo: las reglas pueden contener valores privados. El HTML es el mismo para todas las instalaciones y no descarga configuraciones privadas.


## Asistente de IA (opcional)

Abrí **IA integrada** en la barra superior, **Borradores → Preparar solicitud de IA** o la acción de IA en **Acciones en lote** para preparar reglas, plantillas, campos o clasificaciones. Workspace funciona también sin IA.

1. Elegí Google Gemini u OpenAI. Dejá **Automático** para consultar los modelos disponibles con tu clave al generar el borrador. También podés elegir un modelo manualmente.
2. Ingresá tu clave de API y describí el objetivo con un ejemplo de entrada y resultado.
3. Por defecto no se comparte configuración local. Si elegís todas las definiciones, revisá y editá el JSON de contexto: puede contener parámetros privados. Los elementos y sesiones no se incluyen automáticamente.
4. Autorizá el envío y elegí **Generar borrador y enviar contexto**. La solicitud va directamente al proveedor y puede tener costo.
5. Leé la explicación y editá el JSON propuesto si hace falta. Elegí **Validar y ver cambios** y desplegá cada comparación.
6. Marcá la aprobación y elegí **Guardar configuraciones revisadas**. Las reglas nuevas o modificadas quedan deshabilitadas. Abrilas en Reglas, simulá y habilitá las que correspondan.

La clave desbloqueada permanece en memoria durante la sesión de la página. Podés guardarla cifrada en la bóveda local de IndexedDB; al recargar deberás recuperarla con tu contraseña. La clave no se exporta. El navegador y sus extensiones pueden acceder a la memoria de la página: usá una clave con permisos y límites adecuados. Una página local no protege la clave frente a un equipo comprometido.

La respuesta es un borrador: no se ejecuta ni se exporta automáticamente. Las configuraciones se guardan solo tras tu aprobación. Para compartirlas, usá la exportación habitual y revisá sus valores. Para quitar campos existentes o cambiar sus tipos, usá el editor de campos y plantillas.

Si falla la conexión, revisá permisos del navegador, clave, modelo y cuota. Podés cancelar una solicitud. Una respuesta inválida no modifica los datos locales.

### Gemini: modelos obsoletos

La revisión 5 excluye Gemini 2.5 del modo automático y prioriza versiones nuevas disponibles en la lista. Google documenta la obsolescencia y sus reemplazos en [Gemini deprecations](https://ai.google.dev/gemini-api/docs/deprecations). La disponibilidad efectiva depende del proyecto y del proveedor.

## Asistente de IA: planes y bóveda (RC 8)

Abrí **Asistente de IA** en la barra superior. Elegí proveedor, clave y contexto. Para modificar tareas existentes, seleccioná primero sus filas y elegí elementos seleccionados en el asistente. También podés compartir hasta 100 elementos de la plantilla actual. Revisá el contexto antes de autorizar el envío.

Pedí, por ejemplo, mover los elementos seleccionados a otra plantilla y especificá la correspondencia de campos. Revisá el plan JSON, las tablas visuales de reglas disponibles o el SQL. **Validar y ver cambios** muestra las comparaciones; aprobá y elegí **Aplicar cambios revisados**. Las reglas editadas quedan deshabilitadas salvo activación explícita en el plan. Si cambió la base, volvé a validar.

Podés cargar y descargar planes JSON. La bóveda local opcional cifra la clave con una contraseña propia de al menos 12 caracteres. No incluye la clave en backups ni exportaciones. Si olvidás la contraseña, ingresá una clave nueva. Consultá la [guía para IA](AI-Guide.md) para el contrato y los límites.

### Pedidos en lenguaje común

Describí el resultado y seleccioná el contexto. Generá el borrador con el proveedor, revisá las expresiones en SQL y validá los cambios. El asistente puede proponer operaciones por lote con filtros y reglas reutilizables. La [guía para IA](AI-Guide.md) explica el contrato.

### Editor SQL de propuestas

El asistente presenta el plan en SQL editable. Podés cargar o descargar SQL o JSON y comparar los valores antes y después en tablas. Si el asistente infiere un lote sobre los elementos compartidos, revisá especialmente su alcance.

## Importar archivos externos con el asistente

Desde el importador universal elegí **Analizar archivo con el asistente de IA**, o abrí el asistente y desplegá **Importar desde otro archivo**. El análisis local por partes admite JSON, CSV y Markdown de hasta 256 MiB. La importación tradicional mantiene sus límites de 20 MiB y 40 MiB según el formato, porque carga el archivo completo.

Elegí la colección, describí el destino y revisá el contexto que enviarás al proveedor. Generá la propuesta SQL, prepará la vista previa de importación y seleccioná las filas. Validá los cambios y confirmá. La vista previa admite 10.000 coincidencias; cada lote permite seleccionar hasta 2.000 registros o 500 definiciones. Consultá la [guía para IA](AI-Guide.md) para los detalles del formato.

## Pedidos y borradores con IA

Escribí un pedido en Borradores y preparalo para IA. El texto se guarda automáticamente sin enviarse. Adjuntá archivos JSON, CSV o Markdown para analizarlos localmente; elegí uno por solicitud. Los borradores y adjuntos quedan en el navegador, fuera del backup de Workspace y sin cifrado. Revisá el contexto antes de enviarlo. Las consultas de solo lectura muestran tablas; para modificar registros, validá las comparaciones y confirmá los cambios. Consultá [la guía de IA](AI-Guide.md).

## Validación de números en propuestas SQL

Si TO_NUMBER falla, revisá el campo y el registro indicados. Para obtener el último fragmento, GET y COUNT deben usar la misma lista SPLIT. Corregí el dato o el filtro antes de validar.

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


## Configuración e importación en la revisión 19

En Configuración, usá los accesos a plantillas, campos, clasificaciones y reglas. El calendario se habilita solo si lo necesitás. En Herramientas → Importador universal, elegí el archivo y revisá los registros nuevos y los que se actualizarán antes de confirmar. Los códigos de registro se conservan al actualizar coincidencias.

La conexión Dropbox requiere una aplicación registrada por quien distribuye Workspace. La clave pública se puede configurar en el modo de desarrollo; los usuarios autorizan su cuenta. La conexión cifrada se recupera con la contraseña elegida.
