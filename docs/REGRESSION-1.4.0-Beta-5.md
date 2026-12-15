# KathWare Workspace 1.4.0 Beta 5

**Autora:** Katherine Vargas  
**Fecha:** 30/11/2026  
**Base:** main, commit 86cf6216f57df6ccfe8ec631e8d7f959f8f0c063.

## Correcciones

| Problema | Cambio |
|---|---|
| El aviso contaba datos que el filtro no mostraba. | Avisos, tabla y cantidades del selector usan la misma plantilla, búsqueda y filtros activos. Las cantidades del selector se calculan antes de aplicar su propia opción de vencimiento. |
| Dependencia de tareas y sprints para interpretar fechas. | El campo de fecha declara su rol Vencimiento. Una regla general JSON calcula vencida, próxima, vigente o sin vencimiento. Los estados finalizados/archivados se excluyen según la elegibilidad de la plantilla. |
| Duplicación Sprint / Asignación de sprint en filtros. | Un único grupo de filtros. Las modalidades guardadas se convierten a grupos equivalentes sin sobrescribir la preferencia guardada. |
| Encabezados ausentes en lotes. | Encabezado Acciones en lote y encabezados por campo. Los campos de lote se obtienen por su propia visibilidad, independientemente de las columnas y los filtros. |
| Casilla Cambiar como requisito adicional. | El valor elegido define el cambio. No cambiar conserva el dato; Vaciar borra expresamente. No hay confirmación adicional para aplicar cambios de valores a la selección. |
| Cero y No podían confundirse con ausencia de cambio. | Controles y lectura por tipo; booleano de tres opciones, número cero y listas vacías. |
| Editar otra propiedad recalculaba fechas y movía un sprint automático. | Las reglas iniciales conservan ciclos ya asignados y fechas expresas. Calculo las fechas iniciales faltantes o las correspondientes a un cambio explícito de ciclo, respetando valores editados. Vaciar una fecha también se conserva. |

## Motor y datos

El rol del campo identifica el vencimiento; su nombre visible y su clave son
libres. El servicio normaliza una fecha de calendario al final de su día local,
o conserva el instante de una fecha y hora. La regla Estado del vencimiento
recibe ese instante y su ventana de aviso, configurable en la propia regla.
Una plantilla puede establecer una regla de elegibilidad o una ventana propia.
La revisión de sprint se aplica únicamente cuando su plantilla la define.

La adaptación de filtros usa alias declarados en las definiciones. Incluyo
roles, alias, políticas y dependencias en los paquetes JSON y remapeo las
referencias de reglas al clonar una plantilla.

Las reglas iniciales anteriores se actualizan solo si su contenido coincide
exactamente con la definición previa conocida. Conservo las reglas modificadas
por la persona. No reescribo registros al abrir ni modifico los archivos JSON
originales. Mantengo IndexedDB kathwareWorkspaceBetaDB, versión 3.

## Verificación

La suite deadlines-bulk usa datos sintéticos y una hora fija. Comprueba el
escenario de un aviso de 1 vencida, 4 próximas y 1 sin revisión, y compara cada
cantidad con las filas devueltas por su filtro. Incluye otra plantilla, filtros
activos, fin del día local, zona horaria y límite exacto de la ventana.

Verifico un único filtro de sprint, modalidades anteriores, fechas expresas y
fechas vacías conservadas al editar otra propiedad. Para lotes verifico elección
directa, encabezados, No cambiar, Vaciar, false, cero, listas vacías, historial
y aislamiento de registros de otra plantilla. No se solicita una confirmación
adicional para cambios de valores. La exportación y clonación conservan las
reglas de vencimiento y elegibilidad.

También se ejecutan las cuatro suites anteriores y la comprobación local del
backup aportado. Los datos reales y el programa de esa comprobación privada
permanecen fuera del repositorio.

**Límite:** son pruebas de DOM y almacenamiento simulado; no sustituyen la
validación real con Chrome y NVDA.
