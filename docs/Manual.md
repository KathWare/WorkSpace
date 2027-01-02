# Manual de WorkSpace

WorkSpace organiza información en una base local. La persona trabaja con formularios y tablas; las herramientas de desarrollo y la IA usan el SQL interno del mismo motor. JSON sirve para backup e intercambio. La IA es opcional y no hace falta configurar una clave para usar la aplicación.

## Instalar, actualizar y empezar

Descargá el archivo para tu plataforma desde [GitHub Releases](https://github.com/KathWare/WorkSpace/releases/latest): HTML para navegador, APK para Android y EXE o MSI para Windows. En el navegador conservá la ubicación del HTML, el origen y el perfil al reemplazarlo. En Android y Windows instalá sobre la versión anterior, manteniendo el perfil de la aplicación. Cada instalación conserva su propia base: cambiar de plataforma no traslada automáticamente los datos.

Una instalación nueva comienza sin tus secciones ni reglas personales. Podés importar el [ejemplo ficticio](../examples/workspace-demo.json?raw=true) para probar, o crear una sección desde Todas las secciones → Tipo de registro: Secciones → Crear registro. El modo Desarrollador agrega las herramientas SQL. Las actualizaciones conservan las definiciones y registros ya guardados.

Para una prueba inicial: importá el ejemplo, elegí su sección, editá un registro, probá la búsqueda y guardá un backup. Antes de restaurar una base o aplicar cambios en lote, conservá una copia de tus datos.

## Navegación y configuración

El selector principal abre **Todas las secciones** por defecto: una tabla de secciones con título, descripción y cantidades de reglas, clasificaciones, campos y elementos. Las cantidades incluyen elementos archivados y reglas globales aplicables. La preferencia de inicio guardada sigue respetándose. Elegí una sección para ver sus elementos; **Tipo de registro** cambia entre elementos, secciones, campos, clasificaciones, reglas y tipos. Este selector está disponible en Aprendizaje, Standard y Desarrollador. Las acciones principales reúnen operaciones sobre los registros y accesos al manual, borradores y configuración. Los encabezados identifican cada área y las tablas conservan controles etiquetados para el teclado y el lector de pantalla. Los estados de sincronización se anuncian junto al botón Sincronizar.

Configuración tiene enlaces para saltar a sus apartados:

| Apartado | Opciones |
| --- | --- |
| General | Perfil, vista inicial, secciones, campos, clasificaciones, reglas y calendario de ciclos. |
| Sincronización | Destino, automático, cuenta Dropbox y revisión de conflictos. |
| Accesibilidad y apariencia | Contraste, tamaño, tema y densidad visual. |
| Notificaciones y avisos | Permisos, sonido, avisos del navegador y programación nativa por fechas. |
| APIs de IA | Proveedor, modelo, claves e historial para IA local. |
| Editor SQL | Consultas y cambios revisados en la base local. |
| Modo desarrollador | Activación de herramientas SQL, códigos visibles e identificación pública Dropbox de una distribución propia. |
| Backup JSON e intercambio | Copia local, destino recordado, fecha, importación y exportación. |

Guardar configuración conserva preferencias y conexiones. El perfil y la apariencia se aplican al cambiarlos. Crear o editar una regla, calendario o registro usa su acción específica; no se pierde el trabajo al cambiar el orden de estos apartados.

### Aprendizaje, Standard y Desarrollador

Aprendizaje muestra ayuda por sección; Standard simplifica el uso cotidiano sin esos mensajes. Desarrollador agrega SQL y accesos de administración avanzada. Los tres modos permiten elegir los siete tipos y usar el editor visual. Son modos de la misma base local. Podés preparar tus secciones en Desarrollador y después trabajar en Básico. Enterprise queda para más adelante.

El modo se elige en Configuración → General → Modo de uso. Desarrollador agrega SQL al editor visual sin crear otra base ni cambiar las identidades. Mostrar KathWare ID en las tablas permite reconocer códigos de solo lectura; no son títulos editables.

## Secciones, campos y registros

Una sección define los campos de sus elementos. Podés crear colecciones para notas, tareas, eventos u otra información y elegir los tipos de campo adecuados: texto, texto largo, Markdown, número, casilla, fecha, fecha/hora, clasificación, enlace o referencia. Los valores estructurados se editan con controles visuales de listas y propiedades.

En General → Secciones, campos y reglas, elegí qué administrar. Los campos tienen un catálogo propio: quitarlos de una sección no equivale a borrar su definición global. Revisá las dependencias antes de eliminar estructura que usan otros registros.

Elegí la sección principal y abrí el formulario para agregar un registro. Completá el título y los campos que necesites. Las notas Markdown pertenecen a cada registro. Un enlace web se abre como enlace; las referencias relacionan elementos sin convertir sus títulos en identificadores.

### Buscar, filtrar y ordenar

Usá el cuadro de conversación para buscar. En **Filtros → Agregar filtro por campo**, elegí únicamente los campos que necesitás; los controles se construyen al agregarlos. **Quitar filtro** deja de aplicarlo y devuelve el campo al selector. Los filtros guardados activos vuelven a mostrarse al abrir la vista. Los tipos de campo determinan qué comparaciones se ofrecen. Cambiar la ordenación o el filtro modifica la vista, no los valores almacenados. Las búsquedas locales que el motor reconoce no requieren IA ni envían datos a un proveedor.

La entrada común admite pedidos como buscar registros, consultar información o preparar un cambio. Si el pedido requiere IA, se abre la preparación del contexto; no se envía automáticamente por haber escrito el texto.

### Conversación, búsquedas y adjuntos

El cuadro principal tiene una sola acción **Enviar**. Pedidos reconocidos como `buscar "Texto"`, `editar EL-000001` o consultas locales se resuelven en el dispositivo. Un pedido que necesita interpretación abre el asistente con la misma solicitud y el adjunto. Revisá el contexto y autorizá su envío; enviar la pregunta no aplica cambios. El diálogo conserva conversación, validación y aprobación, y su respuesta queda también en la conversación reciente del cuadro principal. **Opciones de conversación** contiene la limpieza explícita y Quitar adjunto. El texto escrito durante una respuesta no se reemplaza.

### Selección y operaciones en lote

Seleccioná las filas y abrí Acciones en lote. Podés mover o copiar a una sección de destino, duplicar, archivar, restaurar o eliminar. En **Elegir campo para modificar en lote**, agregá solo los campos que quieras cambiar. Podés quitarlos antes de aplicar; No cambiar conserva el dato anterior. Una copia recibe identidad nueva, mientras que mover un registro conserva su identidad e historial.

Si faltan campos o hay tipos incompatibles en el destino, revisá primero su estructura. Las reglas copiadas quedan desactivadas para revisarlas. Las referencias y los códigos se conservan o reasignan según la operación, no editando manualmente los identificadores internos.

Para eliminar una sección después de unificarla, mové primero todos sus elementos, incluidos los archivados. Elegí **Todas las secciones → Tipo de registro: Secciones**, marcá su fila y usá **Acciones en lote → Eliminar**. Los campos de catálogo conservan su identidad y pierden la asociación eliminada. Si quedan reglas, clasificaciones u otras referencias, el error identifica los registros que debés mover, reasignar o quitar. No se borran sus dependencias en cascada.

Archivar conserva el registro y lo aparta de las vistas habituales. Restaurar lo vuelve a incluir. Eliminar no es equivalente a archivar: revisá el alcance de la selección antes de confirmar.

## Reglas y calendario

Las reglas son registros configurables, reutilizables y asociados al tipo de operación y sección que corresponda. El editor visual presenta condiciones y acciones; las herramientas de desarrollo muestran su SQL interno. Creá o importá una regla, probala con datos ficticios y revisá el resultado antes de activarla.

Una propuesta de IA no ejecuta la regla por sí sola. La validación prepara comparaciones y la confirmación guarda los cambios autorizados. Si la base o la propuesta cambia después de validar, se debe validar de nuevo. Las reglas nuevas o cuya lógica cambia se revisan antes de quedar activas.

El calendario de ciclos permite definir referencia, duración y nombre para organizar períodos de trabajo. Es opcional y se administra en General. Un registro puede conservar un ciclo explícito o su fecha según sus reglas; no se impone una configuración empresarial fija a todas las secciones.

## Guardado y sincronización

Los registros se conservan primero en el dispositivo. En Sincronización elegí Local (archivo JSON), Dropbox o Local y Dropbox y pulsá Guardar configuración. Sincronizar ejecuta el guardado elegido. La base interna continúa en el dispositivo en cualquiera de los modos.

| Destino | Resultado |
| --- | --- |
| Local | Guarda el backup en el archivo elegido o prepara una descarga, según el entorno. |
| Dropbox | Guarda el backup en la carpeta de la aplicación autorizada, sin generar otra copia local. |
| Ambos | Intenta cada destino y comunica su resultado por separado. |

La fecha solo avanza cuando se confirma el guardado correspondiente. Cancelar un selector, una falta de permiso o una escritura fallida conserva el destino y la fecha anteriores. Una descarga preparada se informa como tal, sin presentarla como una escritura confirmada.

Sincronizar automáticamente funciona mientras WorkSpace esté abierta. El automático local solo utiliza un archivo recordado y un permiso ya concedido; no abre selectores. Android y Windows usan el selector para el guardado local manual. Dropbox puede sincronizarse automáticamente aunque el archivo local siga pendiente. Al cerrar la app no queda un proceso de sincronización en segundo plano.

### Conectar Dropbox

La identificación pública de la distribución oficial viene incluida. Desde Configurar Dropbox, conectá tu cuenta, autorizá WorkSpace, pegá el código recibido y pulsá Guardar configuración. El permiso renovable se recuerda por dispositivo; WorkSpace no solicita tu contraseña de Dropbox.

Si la aplicación registrada amplía permisos, cada dispositivo vuelve a autorizar una vez. Un error de conexión no elimina el permiso recordado. Si Dropbox revoca o rechaza una autorización, la app indica que hay que reconectar. [Guía de conexiones y permisos](API-Setup.md).

### Cambios de otros dispositivos

WorkSpace recuerda una copia común y compara cambios locales y remotos. Puede combinar cambios compatibles en registros o propiedades distintas. Las preferencias de apariencia y perfil siguen perteneciendo al dispositivo durante la sincronización.

Si ambas copias editan de forma distinta el mismo campo, una elimina lo que otra edita, o aparecen identidades incompatibles, se conserva el conflicto para revisión. Una revisión remota distinta todavía no demuestra un conflicto de contenido si no se pudo descargar. La primera unión de bases distintas sin una copia común puede necesitar una decisión inicial.

En Opciones de sincronización, Descargar y revisar backup de Dropbox abre la revisión. Podés combinar o restaurar desde el importador, o elegir explícitamente conservar tu copia local y reemplazar la revisión descargada. Esa vinculación ocurre después de confirmar la decisión. Si Dropbox cambia mientras revisás, se vuelve a comprobar su revisión antes de escribir.

No se ejecutan reglas de negocio para recibir automáticamente cambios de otro dispositivo. Se comprueba también que no se pierdan ediciones locales hechas durante la subida.

## Backup JSON, importación y exportación

El backup completo conserva registros, definiciones, configuración portable y sesiones. Las conexiones, claves y preferencias internas del dispositivo no se agregan al archivo. Los adjuntos y el editor independiente de Borradores tampoco forman parte del backup completo; los borradores guardados como registros dentro de una sección sí se incluyen.

En Backup JSON e intercambio podés guardar una copia local en cualquier modo. Chrome o Edge pueden recordar el archivo y su ubicación mediante el permiso concedido al navegador. La app muestra el nombre; no obtiene la ruta absoluta del equipo. Guardar en otro archivo cambia el destino después de escribir correctamente. Olvidar archivo de backup recordado no borra el archivo ni la fecha del último éxito.

En Android y Windows se abre el selector de documentos para un guardado manual. En navegadores sin la API de archivo recordado se prepara una descarga. Conservar el mismo perfil y origen ayuda a recuperar las preferencias locales al actualizar.

### Importar

Abrí Importar y exportar Workspace y elegí el archivo. Revisá el tipo de importación y su vista previa antes de confirmar:

- Combinar agrega o actualiza lo reconocido sin reemplazar toda la base.
- Agregar o actualizar reglas y estructura conserva los elementos existentes.
- Crear copia incorpora una sección independiente con sus nuevas identidades.
- Restaurar backup reemplaza la base: guardá una copia previa antes de confirmarlo.

El importador permite CSV, JSON y Markdown según el recorrido. Podés relacionar columnas con campos y elegir cómo identificar coincidencias. Una coincidencia ambigua o un valor incompatible se informa para que lo revises. Importar no activa ni ejecuta reglas de negocio automáticamente.

La importación asistida por IA puede analizar archivos localmente y compartir solo la muestra autorizada. El archivo completo no se envía por el solo hecho de adjuntarlo. Los límites de tamaño y lote se muestran según el importador utilizado.

### Exportar

Elegí qué colección, estructura o reglas querés compartir y el formato disponible. JSON conserva las definiciones; CSV y Markdown sirven para intercambiar registros. Exportar reglas solas no equivale a un backup completo y no incluye todos los elementos ni sesiones. Revisá siempre el alcance elegido.

## IA opcional

Podés usar WorkSpace sin IA. Para habilitarla, configurá Gemini u OpenAI en APIs de IA, ingresá tu clave personal y pulsá Guardar configuración. La app la recuerda en el dispositivo sin agregar una contraseña de bóveda. El campo sigue ocultando visualmente la clave. [Cómo obtener las claves](API-Setup.md).

Automático consulta los modelos disponibles para tu clave; también podés seleccionar un modelo o identificador personalizado. Los proveedores pueden aplicar costos, cuotas o límites de acceso. La API de OpenAI se factura por separado de ChatGPT. Cambiar el proveedor conserva por separado sus claves y preferencias.

### Pedir y revisar un cambio

1. Escribí el objetivo y elegí la sección o selección autorizada. Para un lote completo, describí el filtro y el cambio en lugar de listar cada registro.
2. Revisá Datos que se compartirán y autorizá el envío. En modo desarrollador podés inspeccionar el contexto SQL.
3. Leé la respuesta. Una explicación sin propuesta SQL se conserva como respuesta y no habilita aplicar cambios.
4. Cuando hay una propuesta, elegí Validar y ver cambios, revisá el resumen y las comparaciones.
5. Aprobá explícitamente y elegí Aplicar cambios revisados. Los cambios posteriores en la base o en el pedido obligan a validar de nuevo.

La IA usa el SQL interno, el catálogo y los KathWare ID para proponer operaciones. No modifica el código del motor ni decide qué registros privados compartir. Guardar una solicitud o un borrador no llama por sí solo al proveedor.

### Elegir qué compartir con la IA

| Opción | Datos compartidos | Uso habitual |
| --- | --- | --- |
| Una sección completa | Todos sus elementos, incluidos archivados; estructura y reglas aplicables con sus dependencias. | Corregir Jira eligiendo su sección en el selector. |
| Elegir registros | Elementos o definiciones seleccionados de una o varias secciones; estructura y reglas de apoyo. | Corregir un conjunto concreto o quitar « (Copia)» de nombres seleccionados. |
| Toda la base | Todos los elementos, estructura y reglas. | Una revisión general autorizada expresamente. |
| Solo estructura y reglas | Catálogo de todas las secciones, sin sus elementos. | Definir una transformación por criterios que se evaluará sobre los registros locales. |
| Definiciones completas | Estructura completa sin elementos; preferencias generales solo si se autorizan. | Revisar o preparar definiciones. |
| Sin registros ni definiciones de la base | Pedido y conversación actual, más la muestra del archivo adjunto si se eligió. | Consultar sin agregar registros de la base al envío. |

Para corregir Jira, elegí Una sección completa y después la sección Jira. Revisá las cantidades y Ver reglas y dependencias compartidas antes de autorizar. El selector de sección funciona aunque hayas abierto la solicitud desde otra colección. Para un conjunto de varias secciones, usá Elegir registros, filtrá por tipo/campo/texto y pulsá Seleccionar todos los resultados; incluye todas las páginas. Podés sumar otra selección o usar Quitar selección para empezar de nuevo.

No hay un tope de cien registros. Se conservan textos completos y lógica de reglas. La vista previa muestra una estimación y permite descargar el SQL completo si es extenso. Para entradas de más de un millón de caracteres SQL se consulta el conteo del proveedor al enviar. El límite local es de 32.000.000 de caracteres; Gemini también informa el límite del modelo. Si no cabe, elegí otro modelo o una selección menor. Compartir y modificar son pasos diferentes.

Al compartir reglas de apoyo no se amplía una selección explícita de definiciones. Para modificarlas individualmente compartí la sección completa o elegí también las reglas que querés cambiar. El historial registra la etapa y el motivo si el proveedor o el SQL fallan, sin publicar credenciales.

### Historial y ejemplos

Las consultas y decisiones se guardan como registros de Aprendizaje de IA. Los ejemplos realmente revisados y aplicados pueden servir como memoria opcional y exportarse en JSONL para un trabajo posterior con IA local. Exportarlos no entrena automáticamente al proveedor. Las sugerencias del código público son propuestas pendientes, no cambios al programa ya ejecutados.

## Borradores y control de tiempo

La entrada común se guarda automáticamente, tras una pausa breve y al perder foco o pasar al fondo, en **Borradores** de este dispositivo. Se actualiza el mismo borrador durante la sesión, sin crear un registro ni un backup por pulsación. El aviso informa si falla el guardado. Al reabrir la app el cuadro comienza vacío; el texto anterior permanece en Borradores. **Opciones de conversación → Limpiar campo de solicitud** vacía el cuadro conservando el borrador recuperable. Las solicitudes se registran al autorizar un envío; las versiones anteriores conservan sus registros pendientes.

El editor independiente Borradores guarda su texto en el perfil local, permite versiones anteriores, copiar y descargar Markdown. También conserva adjuntos locales para preparar solicitudes de IA. Su contenido y adjuntos tienen almacenamiento separado del backup de registros: descargá lo que quieras conservar antes de borrar los datos del sitio.

El cronómetro permite Flow Time y Pomodoro, con pausas y sesiones vinculadas a los registros. Las sesiones interrumpidas pueden ofrecer recuperación al reabrir; revisá si corresponde continuar contando, pausar o finalizar desde el último registro. Los avisos por hora efectiva y el sonido se configuran en Notificaciones y avisos.

## Avisos y accesibilidad

Podés ajustar contraste, tamaño, tema y densidad desde Accesibilidad y apariencia. Los encabezados y los enlaces de Configuración permiten recorrer los apartados sin depender del orden de tabulación de todos los controles. Las tablas anchas tienen regiones de desplazamiento enfocables.

Los avisos del navegador requieren permiso y que la página siga abierta. En Android, elegí una sección, un campo de fecha y anticipación para programar avisos nativos; el sistema puede retrasarlos. Las fechas sin hora se programan a las 09:00 locales y se omiten registros archivados. En Windows, los avisos requieren mantener WorkSpace abierta.

La lectura efectiva depende también del lector de pantalla y los permisos del sistema. Katherine utiliza NVDA y Ferda; las pruebas automatizadas de controles y estados no reemplazan todas las comprobaciones físicas de accesibilidad.

## PDF y Markdown

En Borradores → PDF y Markdown, Leer PDF a Markdown extrae la capa textual de un archivo local de hasta 25 MiB y crea otro borrador conservando el anterior. Exportar Markdown a PDF genera texto seleccionable, títulos, listas y tablas paginadas. No se llama a la IA ni se descargan bibliotecas externas. Los escaneos necesitan OCR y los gráficos o iconos no se convierten en registros. [Guía y límites](PDF-Markdown.md).

## Paquetes de backup y reglas

En Backup JSON e intercambio → Formato de backups y paquetes de reglas, elegí JSON compatible o WorkSpace y guardá configuración. Se aplica al archivo local y Dropbox. Cada formato recuerda por separado su archivo local, y cambiar de formato conserva el archivo remoto anterior. WorkSpace usa .kwbackup y .kwrules, con cifrado opcional. La clave de recuperación se conserva aparte: permite abrir en otro dispositivo y no se sustituye por la identificación pública de la app. Abrir un paquete prepara una revisión; todavía no importa datos. [Formato, clave y recuperación](Portable-Packages.md).

## Editor SQL

Elegí Desarrollador en Configuración → General → Modo de uso. Desde Editor SQL abrí la base local: se muestran los tipos y secciones disponibles. Las consultas solo leen; las escrituras preparan un resumen y exigen confirmación.

```sql
SELECT * FROM WORKSPACE LIMIT 100;
SELECT * FROM TYPE 'template' LIMIT 100;
```

Para una sección existente, reemplazá el identificador ficticio por el de tu base:

```sql
SELECT * FROM TEMPLATE 'mis-notas' LIMIT 100;
```

Los textos usan comillas simples, los campos comillas dobles y las instrucciones terminan con punto y coma. Se trata del dialecto limitado de WorkSpace; no admite ejecutar un servidor SQL, JavaScript ni instrucciones arbitrarias del equipo.

El manual integrado incluye un simulador con datos ficticios para experimentar sin modificar tus registros. También podés consultar los [ejemplos SQL](../examples/workspace-local.sql), el [contrato del motor](Engine-Contract.md) y la [guía para IA](AI-Guide.md). El código propio lleva comentarios KWComment para recorrer sus módulos, funciones y estilos.

### SQL de un registro guardado

Elegí Desarrollador en Configuración → General → Modo de uso. Cada fila ofrece Ver y editar SQL para todos los tipos de registro. También podés abrir Configuración → Editor SQL y desplegar Tipos, secciones y registros para SQL: elegí un tipo, buscá por título o código y cargá el registro. No es necesario que sea una regla ni enviar una consulta a IA.

El código preparado edita los valores del registro guardado; los cambios que todavía tengas en un formulario visual no se incorporan automáticamente. Todos los tipos usan UPDATE RECORD con su KathWare ID y valores SQL. INSERT INTO TYPE crea registros nuevos; sus identidades se generan localmente. Las formas anteriores siguen siendo compatibles. No hay que abrir ni editar el archivo JSON de backup. Los campos de identidad siguen protegidos.

Elegí Consultar o validar SQL, revisá el resumen, marcá la autorización y pulsá Aplicar cambios. Abrir, editar o validar no escribe en la base. Un UPDATE de un elemento sigue sujeto a sus reglas automáticas; la vista previa permite revisar sus efectos. Las consultas de ejemplo usan LIMIT 100, con máximo 500 filas de resultados y total informado; eso no limita el selector de registros ni el contexto compartido con IA. Los lotes permiten hasta 10.000 operaciones. La comprobación final del estado persistido y la escritura son atómicas; las preferencias de interfaz todavía no guardadas se distinguen de la instantánea de datos validada.

### Guardar, habilitar y ejecutar una regla

Son acciones diferentes. Guardar la definición establece su lógica; habilitar permite sus eventos futuros; la ejecución manual prepara cambios sobre los elementos existentes. La IA no ejecuta una regla por el solo hecho de proponerla o guardarla.

Una lógica nueva o modificada mediante propuesta IA/SQL queda desactivada para revisarla. El resumen y el resultado de guardado muestran esa condición. Desde Ver y editar SQL de una regla se puede preparar su habilitación o desactivación. Editar lógica SQL de la regla carga ALTER RULE con ON EVENTS, FOR TEMPLATES, WHEN y DO BEGIN, conservando su identidad. Si tiene una única sección, también ofrece Preparar ejecución manual sobre su sección. Cada botón carga una propuesta SQL: todavía hay que validar, revisar y aprobar. Si la regla exige datos de entrada, completalos en la propuesta antes de validar. Para alcances múltiples, elegí explícitamente una sección mediante las acciones de ejecución manual existentes.

Los nombres visibles en el SQL de reglas se aceptan si son únicos. Una acción SET de URL no renombra el título: necesita su propia acción. Para ver el efecto sin guardar datos, el editor visual ofrece Simular regla con un registro ficticio. [Ejemplo y semántica del editor](SQL-Records.md).

## Crear y actualizar con el motor SQL

El explorador ofrece Preparar SQL para un registro nuevo. Completa la instrucción INSERT, validá el resultado y aprobá antes de guardar. Para un registro existente usá UPDATE RECORD con su código; SET admite expresiones sobre sus valores originales. Los tipos comparten sintaxis, pero conservan sus campos y dependencias. [Referencia completa del motor SQL](SQL-Engine.md).

## Ayuda y próximos pasos

Si falla una sincronización, conservá las dos copias y leé el resultado y la referencia disponibles. HTTP 400 no significa siempre formato incorrecto: puede indicar un permiso ausente. Una fecha anterior es la última confirmación de ese destino, no una prueba de que se haya borrado la base local.

Para un informe público, indicá versión, plataforma, pasos y mensaje sin publicar claves ni backups personales. [Problemas de GitHub](https://github.com/KathWare/WorkSpace/issues).

OneDrive y Google Drive son próximos destinos, todavía no disponibles. iOS tiene una guía de integración pendiente de implementación nativa. Enterprise queda para una implementación futura; las cuentas compartidas y permisos empresariales no son funciones de esta entrega. [Plan de trabajo](Roadmap.md) · [Historial de versiones](../version.md).


## Solicitud conservada y diagnóstico

El cuadro principal recuerda el texto durante la sesión, incluidos envíos, errores y cierres del asistente. Conserva también lo que edites mientras llega la respuesta. Usá **Limpiar campo de solicitud** para vaciarlo. Una recarga o un nuevo inicio de la app comienza con el cuadro vacío; pasar al fondo para autorizar Dropbox no lo borra.

Los detalles del contexto de IA se abren bajo demanda y se paginan de a 25. Esto reduce el árbol que recorre el lector de pantalla; los valores autorizados del envío siguen completos.

**Configuración → Modo desarrollador → Diagnóstico y registro interno** ofrece el diario de cambios y errores y trazas opcionales de reglas. El formato **Debug** del exportador/importador universal permite preparar un informe del alcance elegido y revisarlo antes de compartir; importar un diagnóstico solo lo agrega al visor, sin aplicar instrucciones. Consultá [Diagnóstico](Diagnostics.md) para retención, privacidad, GitHub y límites.

### Consultar el aprendizaje con textos extensos

La tabla muestra una página de registros y una vista breve de los campos largos. Usá los botones de página anterior y siguiente para recorrerlos. La búsqueda examina el texto completo. Para leer o editar un campo largo, abrí su control y recorré sus partes. Al guardar otro campo se conserva el contenido completo del anterior.

En Chrome con un lector de pantalla, navegá por encabezados y controles etiquetados. Si la vista deja de responder, conservá el backup y consultá [las pruebas de la candidata](Testing-1.6.0-work.45.md).

## Candidata: modos de uso y contenido

Aprendizaje muestra ayudas de sección; Standard conserva las funciones visuales sin mensajes; Desarrollador habilita consultas y edición SQL. Las preferencias anteriores siguen siendo válidas. Al editar visualmente registros compatibles con Markdown, títulos de más de 100 caracteres y descripciones de más de 320 se resumen y el texto original pasa al contenido, sin ejecutar código. No se convierte CSV/JSON ni se reescriben datos al iniciar. Las consultas de IA guardan un título de hasta 65 caracteres y conservan el texto íntegro en el campo Solicitud completa. En el panel de IA se puede incluir un historial acotado de ambas secciones, sujeto al consentimiento: hasta doce solicitudes por sección y fragmentos de 1.200 caracteres. Revisá los datos enviados y no incluyas secretos. Las notas de registros existentes se guardan localmente tras una pausa de escritura; los registros aún no creados conservan un borrador por sección durante la sesión. La vista previa de Markdown se actualiza sin abrir conexiones. Configuración permite buscar versiones oficiales manualmente o al abrir, con consentimiento, sin descargar ni instalar ejecutables automáticamente.

## Asistente digital (candidata)

- En el asistente IA, elegí **Vista SQL guardada** como contexto. Guardá una consulta SELECT de una sola sección, con campos explícitos, agrupación/total opcional y filtros. Ejemplo ficticio: `SELECT ("titulo" = "title") FROM TEMPLATE 'PL-CODIGO-REAL' WHERE ("title" = 'Ejemplo') LIMIT 50;`. Reemplazá el código por el de tu sección. Revisá las filas proyectadas y autorizá su envío. No se comparten registros completos ni se admiten escrituras desde esta vista. Las definiciones se guardan en el dispositivo; no forman parte del backup. Máximo 500 filas y 250.000 caracteres por vista; los archivados se incluyen si no se excluyen explícitamente.
- Gemini: el motor puede dividir el contexto autorizado en fragmentos de lectura ante un límite de entrada o una respuesta MAX_TOKENS. El consentimiento informa el costo posible y hasta 24 envíos adicionales. Se reúne una sola síntesis, que puede perder detalle; se valida por el recorrido SQL usual, nunca aplica cambios parciales. Para cálculos exhaustivos preferí vistas y SQL local.
- **Adjuntar archivo**, junto al mensaje: TXT, Markdown, CSV o JSON de hasta 256 MiB; PDF de hasta 25 MiB con capa textual. Pulsá **Enviar** y explicá qué querés hacer. Se analiza localmente y se muestra el esquema y una muestra antes del consentimiento; no se importa ni comparte automáticamente. La IA propone cómo organizarlo y el motor valida la propuesta. El texto de Android y los documentos leídos desde Dropbox llegan a ese mismo adjunto. La cola Android sigue siendo temporal y recibe texto/enlaces, sin adjuntos nativos.
- Configuración → Sincronización: leer un documento Dropbox autorizado por su ruta completa, revisar y decidir si usarlo. Los backups conservan su recorrido de sincronización y revisión separados; los conflictos y cambios de sesión se comprueban antes de escribir.
- Menú principal → Agenda y actividad: recordar una vez, diariamente o semanalmente, revisar reglas manuales sin aplicarlas automáticamente, leer avisos con voz local si existe. Agenda e historial son locales del dispositivo, no sincronizados. La comprobación funciona al abrir y mientras la app está abierta; no garantiza ejecución con la app cerrada.
- Conectores nuevos requieren autorización; no hay cuentas activadas automáticamente.

## KSQL, primera base del motor

KSQL 0.1 encapsula el analizador SQL existente, sus siete tipos, validadores y transacciones. No cambia el formato del backup ni crea otra base. Las propuestas públicas son inmutables y se aplican una sola vez con aprobación explícita; una edición concurrente invalida la propuesta. El editor visual de eliminación de definiciones ya usa esta ruta. La extracción del resto del motor a módulos independientes sigue en desarrollo. [API y ejemplos](KSQL.md).

La apariencia usa tonos rosa y lila con tinta contrastada, tema oscuro, alto contraste, objetivos táctiles amplios y foco visible. Las acciones de fila menos frecuentes están en Más acciones; los nombres accesibles incluyen el registro. Las pruebas con lectores físicos siguen siendo necesarias.
