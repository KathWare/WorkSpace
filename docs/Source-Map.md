# Mapa del código de WorkSpace

Motor 1.6.0-beta.1, build 40. Comentarios verificados: 40 HTML, 143 CSS y 1.385 JavaScript, 1.568 en total; todos con KWComment. Buscá KWComment WS:FUNCION para navegar funciones o KWComment WS:MODULO para bloques. Índice regenerado desde comentarios sintácticos; 1042 funciones/manejadores y 19 módulos de auditoría. Los callbacks breves se describen en la función contenedora. Las implementaciones históricas se conservan y las asignaciones posteriores determinan el comportamiento vigente.

## Módulos

| Marcador | Propósito | Código |
| --- | --- | --- |
| rules | Motor de reglas | [L2961](../WorkSpace.html#L2961) |
| storage | Persistencia local | [L3995](../WorkSpace.html#L3995) |
| rule-sql | SQL de reglas | [L6572](../WorkSpace.html#L6572) |
| audit | Lectura del código público | [L8866](../WorkSpace.html#L8866) |
| plan | Planificación y validación | [L9056](../WorkSpace.html#L9056) |
| sql | SQL de Workspace | [L9680](../WorkSpace.html#L9680) |
| import | Importación | [L10018](../WorkSpace.html#L10018) |
| assistant | Asistente de IA | [L10353](../WorkSpace.html#L10353) |
| sync-merge | Base común y combinación de sincronización | [L11808](../WorkSpace.html#L11808) |
| packages | Paquetes de backup y reglas | [L11860](../WorkSpace.html#L11860) |
| integrations | Integraciones | [L11918](../WorkSpace.html#L11918) |
| learning | Aprendizaje | [L12344](../WorkSpace.html#L12344) |
| commands | Consultas locales | [L12483](../WorkSpace.html#L12483) |
| natural | Consultas y navegación por código | [L12660](../WorkSpace.html#L12660) |
| requests | Solicitudes de IA y borradores | [L12744](../WorkSpace.html#L12744) |
| database | Edición local y conciliación de identidades | [L12911](../WorkSpace.html#L12911) |
| experience | Modos de uso y contexto SQL | [L13167](../WorkSpace.html#L13167) |
| settings | Configuración organizada | [L13534](../WorkSpace.html#L13534) |
| documents | Lectura y exportación de documentos | [L13587](../WorkSpace.html#L13587) |

## Funciones y manejadores

| Marcador | Propósito | Código |
| --- | --- | --- |

### Núcleo

| Marcador | Propósito | Código |
| --- | --- | --- |
| workspaceTemplateOf | Resuelve la sección de un elemento conservando compatibilidad con datos anteriores. Entradas: element. | [L582](../WorkSpace.html#L582) |
| workspaceEngineDefaults | Resuelve una parte acotada de la operación de su módulo (workspaceEngineDefaults). | [L584](../WorkSpace.html#L584) |
| normalizeWorkspaceEngine | Completa la estructura del motor sin inventar registros de uso. Entradas: config. | [L586](../WorkSpace.html#L586) |
| applyWorkspaceRules | Ejecuta las reglas declarativas autorizadas para una operación. Entradas: element, previous, config. | [L594](../WorkSpace.html#L594) |
| equals | Resuelve una parte acotada de la operación de su módulo (equals). | [L595](../WorkSpace.html#L595) |
| notEquals | Resuelve una parte acotada de la operación de su módulo (notEquals). | [L595](../WorkSpace.html#L595) |
| isEmpty | Resuelve una parte acotada de la operación de su módulo (isEmpty). | [L595](../WorkSpace.html#L595) |
| isNotEmpty | Resuelve una parte acotada de la operación de su módulo (isNotEmpty). | [L595](../WorkSpace.html#L595) |
| changed | Publica el valor validado del editor visual a su borrador. | [L595](../WorkSpace.html#L595) |
| greaterThan | Resuelve una parte acotada de la operación de su módulo (greaterThan). | [L595](../WorkSpace.html#L595) |
| lessThan | Resuelve una parte acotada de la operación de su módulo (lessThan). | [L595](../WorkSpace.html#L595) |
| - | Resuelve una parte acotada de la operación de su módulo ($). Entradas: id. | [L607](../WorkSpace.html#L607) |
| announce | Resuelve una parte acotada de la operación de su módulo (announce). Entradas: msg, area, important. | [L608](../WorkSpace.html#L608) |
| fillSelect | Sincroniza el estado y los controles de la operación actual (fillSelect). Entradas: id, values. | [L613](../WorkSpace.html#L613) |
| addBlankOption | Resuelve una parte acotada de la operación de su módulo (addBlankOption). Entradas: selectId, label. | [L622](../WorkSpace.html#L622) |
| openDB | Abre IndexedDB y crea los almacenes necesarios sin reemplazar los datos existentes. | [L630](../WorkSpace.html#L630) |
| req.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (req.onupgradeneeded). Entradas: e. | [L634](../WorkSpace.html#L634) |
| req.onsuccess | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). Entradas: e. | [L648](../WorkSpace.html#L648) |
| req.onerror | Resuelve una parte acotada de la operación de su módulo (req.onerror). | [L649](../WorkSpace.html#L649) |
| store | Obtiene el almacén de registros para la transacción solicitada. Entradas: mode, storeName. | [L652](../WorkSpace.html#L652) |
| getAll | Lee los elementos persistidos para consultas, validaciones y vistas. | [L654](../WorkSpace.html#L654) |
| r.onsuccess | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L655](../WorkSpace.html#L655) |
| r.onerror | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L655](../WorkSpace.html#L655) |
| normalizeElementRecord | Completa la identidad y metadatos de un elemento persistido. Entradas: raw. | [L658](../WorkSpace.html#L658) |
| migrateLegacyElementsToRecords | Adapta identidades de tareas antiguas al modelo de registros. | [L669](../WorkSpace.html#L669) |
| tx.onerror | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L680](../WorkSpace.html#L680) |
| tx.onabort | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L681](../WorkSpace.html#L681) |
| saveTask | Persiste un elemento por el recorrido de compatibilidad de tareas. Entradas: t. | [L684](../WorkSpace.html#L684) |
| deleteTask | Elimina el elemento indicado del almacén local. Entradas: id. | [L686](../WorkSpace.html#L686) |
| r.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L687](../WorkSpace.html#L687) |
| r.onerror-2 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L687](../WorkSpace.html#L687) |
| clearTasks | Vacía el almacén de elementos durante un reemplazo explícito. | [L688](../WorkSpace.html#L688) |
| r.onsuccess-3 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L689](../WorkSpace.html#L689) |
| r.onerror-3 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L689](../WorkSpace.html#L689) |
| getAllSessions | Recupera las sesiones del registro de tiempo. | [L690](../WorkSpace.html#L690) |
| r.onsuccess-4 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L691](../WorkSpace.html#L691) |
| r.onerror-4 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L691](../WorkSpace.html#L691) |
| saveSession | Persiste una sesión de trabajo o pausa con sus tiempos. Entradas: s. | [L692](../WorkSpace.html#L692) |
| r.onsuccess-5 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L693](../WorkSpace.html#L693) |
| r.onerror-5 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L693](../WorkSpace.html#L693) |
| clearSessions | Vacía las sesiones durante una restauración explícita. | [L694](../WorkSpace.html#L694) |
| r.onsuccess-6 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L695](../WorkSpace.html#L695) |
| r.onerror-6 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L695](../WorkSpace.html#L695) |
| uuid | Genera una identidad local para un registro nuevo. | [L696](../WorkSpace.html#L696) |
| escapeHtml | Escapa texto antes de incorporarlo a una representación HTML. Entradas: s. | [L699](../WorkSpace.html#L699) |
| markdown | Resuelve una parte acotada de la operación de su módulo (markdown). Entradas: md. | [L701](../WorkSpace.html#L701) |
| configStore | Accede a las preferencias internas del dispositivo, separadas del backup portable. Entradas: mode. | [L723](../WorkSpace.html#L723) |
| loadConfig | Recupera preferencias y aplica los valores compatibles con esta instalación. | [L725](../WorkSpace.html#L725) |
| r.onsuccess-7 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L729](../WorkSpace.html#L729) |
| r.onerror-7 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L730](../WorkSpace.html#L730) |
| persistConfig | Guarda la configuración local del motor. | [L733](../WorkSpace.html#L733) |
| ensureUiPreferences | Comprueba condiciones y datos antes de continuar (ensureUiPreferences). | [L735](../WorkSpace.html#L735) |
| updateNotificationSettings | Refleja permisos y preferencias de avisos en la configuración visible. | [L737](../WorkSpace.html#L737) |
| playNoticeSound | Emite el sonido configurado para un aviso. | [L745](../WorkSpace.html#L745) |
| o.onended | Resuelve una parte acotada de la operación de su módulo (o.onended). | [L748](../WorkSpace.html#L748) |
| sendSystemNotice | Solicita y presenta un aviso utilizando la capacidad disponible del dispositivo. Entradas: key, title, body. | [L752](../WorkSpace.html#L752) |
| n.onclick | Resuelve una parte acotada de la operación de su módulo (n.onclick). | [L756](../WorkSpace.html#L756) |
| evento-enableNotifications-onclick | Resuelve una parte acotada de la operación de su módulo (evento-enableNotifications-onclick). | [L761](../WorkSpace.html#L761) |
| syncConfigGlobals | Actualiza los adaptadores de interfaz desde la configuración vigente. | [L768](../WorkSpace.html#L768) |
| refillSelect | Sincroniza el estado y los controles de la operación actual (refillSelect). Entradas: id, values, blank, blankLabel. | [L775](../WorkSpace.html#L775) |
| selectedFilterValues | Resuelve valores o coincidencias para la operación actual (selectedFilterValues). Entradas: id. | [L782](../WorkSpace.html#L782) |
| refillCheckboxFilter | Sincroniza el estado y los controles de la operación actual (refillCheckboxFilter). Entradas: id, values, label. | [L786](../WorkSpace.html#L786) |
| sprintFilterValue | Resuelve una parte acotada de la operación de su módulo (sprintFilterValue). Entradas: t, current. | [L798](../WorkSpace.html#L798) |
| refillSprintFilter | Sincroniza el estado y los controles de la operación actual (refillSprintFilter). | [L804](../WorkSpace.html#L804) |
| updateBulkSprintTarget | Sincroniza el estado y los controles de la operación actual (updateBulkSprintTarget). | [L814](../WorkSpace.html#L814) |
| refillSelects | Sincroniza el estado y los controles de la operación actual (refillSelects). | [L821](../WorkSpace.html#L821) |
| calendarPattern | Obtiene el patrón de etiquetas del calendario. Entradas: c. | [L834](../WorkSpace.html#L834) |
| calendarLabel | Genera una etiqueta del calendario configurado. Entradas: x, c. | [L836](../WorkSpace.html#L836) |
| sprintForDate | Calcula el ciclo que corresponde a una fecha según el calendario configurado. Entradas: dateValue. | [L840](../WorkSpace.html#L840) |
| sprintLabel | Genera la etiqueta visible de un ciclo. Entradas: x. | [L849](../WorkSpace.html#L849) |
| sprintOptionsAroundCurrent | Construye las opciones de ciclos próximos al actual. | [L851](../WorkSpace.html#L851) |
| refillSprintSelect | Sincroniza el estado y los controles de la operación actual (refillSprintSelect). Entradas: selected. | [L862](../WorkSpace.html#L862) |
| setDefaultSprint | Resuelve una parte acotada de la operación de su módulo (setDefaultSprint). | [L872](../WorkSpace.html#L872) |
| sprintEnd | Calcula el último día de un ciclo. Entradas: x. | [L877](../WorkSpace.html#L877) |
| sprintMidpoints | Calcula los puntos intermedios usados por las revisiones del ciclo. Entradas: x. | [L879](../WorkSpace.html#L879) |
| localDate | Formatea una fecha para los controles locales. Entradas: d. | [L881](../WorkSpace.html#L881) |
| updateSprintInfo | Presenta el ciclo actual y sus fechas en la interfaz. | [L883](../WorkSpace.html#L883) |
| renameConfigValue | Resuelve una parte acotada de la operación de su módulo (renameConfigValue). Entradas: kind, oldValue, newValue. | [L890](../WorkSpace.html#L890) |
| deleteConfigValue | Prepara o persiste el cambio correspondiente con las validaciones del módulo (deleteConfigValue). Entradas: kind, value, replacement. | [L897](../WorkSpace.html#L897) |
| renderColumnLabelsEditor | Construye o actualiza los controles y la representación visible (renderColumnLabelsEditor). | [L904](../WorkSpace.html#L904) |
| renderConfigLists | Construye o actualiza los controles y la representación visible (renderConfigLists). | [L915](../WorkSpace.html#L915) |
| normalizeLegacyConfig | Adapta la forma anterior de configuración conservando sus valores. | [L949](../WorkSpace.html#L949) |
| normalizeLegacyTask | Adapta los campos históricos de una tarea al formato compatible. Entradas: t. | [L968](../WorkSpace.html#L968) |
| migrateTo08 | Aplica la migración histórica correspondiente a las instalaciones anteriores. | [L988](../WorkSpace.html#L988) |
| r.onsuccess-8 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L991](../WorkSpace.html#L991) |
| r.onerror-8 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L991](../WorkSpace.html#L991) |
| r.onsuccess-9 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L997](../WorkSpace.html#L997) |
| r.onerror-9 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L997](../WorkSpace.html#L997) |
| applyStatePriorityRule | Sincroniza el estado y los controles de la operación actual (applyStatePriorityRule). Entradas: task. | [L1001](../WorkSpace.html#L1001) |
| isoLocalDate | Obtiene la fecha local en formato de calendario. Entradas: d. | [L1003](../WorkSpace.html#L1003) |
| priorityPolicy | Resuelve una parte acotada de la operación de su módulo (priorityPolicy). Entradas: priorityLabel. | [L1008](../WorkSpace.html#L1008) |
| sprintFromLabel | Interpreta una etiqueta de ciclo con el calendario vigente. Entradas: label. | [L1013](../WorkSpace.html#L1013) |
| recalculateTaskDates | Resuelve una parte acotada de la operación de su módulo (recalculateTaskDates). | [L1028](../WorkSpace.html#L1028) |
| updateSortHeaderIndicators | Sincroniza el estado y los controles de la operación actual (updateSortHeaderIndicators). Entradas: root. | [L1031](../WorkSpace.html#L1031) |
| columnLabel | Resuelve una parte acotada de la operación de su módulo (columnLabel). Entradas: key. | [L1054](../WorkSpace.html#L1054) |
| captureCurrentView | Captura columnas, filtros y orden de la vista actual. | [L1056](../WorkSpace.html#L1056) |
| ensureTemplateViews | Comprueba condiciones y datos antes de continuar (ensureTemplateViews). | [L1064](../WorkSpace.html#L1064) |
| restoreTemplateView | Recupera la vista guardada de la sección. Entradas: templateId. | [L1072](../WorkSpace.html#L1072) |
| restoreDefaultView | Selecciona la vista inicial configurada. | [L1088](../WorkSpace.html#L1088) |
| applyColumnLabels | Aplica nombres visibles a columnas y controles. | [L1096](../WorkSpace.html#L1096) |
| checkHourlyNotice | Comprueba condiciones y datos antes de continuar (checkHourlyNotice). | [L1107](../WorkSpace.html#L1107) |
| wsSortKey | Obtiene el valor que se usa para ordenar una columna. Entradas: value. | [L1122](../WorkSpace.html#L1122) |
| wsCompareSortValues | Compara valores tipados para el orden de la vista. Entradas: a, b, field, direction, options. | [L1127](../WorkSpace.html#L1127) |
| missing | Resuelve una parte acotada de la operación de su módulo (missing). Entradas: value. | [L1132](../WorkSpace.html#L1132) |
| find | Busca una coincidencia en el conjunto local del módulo. Entradas: key. | [L1140](../WorkSpace.html#L1140) |
| compareValues | Resuelve una parte acotada de la operación de su módulo (compareValues). Entradas: a, b, key. | [L1149](../WorkSpace.html#L1149) |
| formatDuration | Convierte una duración acumulada a texto legible. Entradas: ms. | [L1156](../WorkSpace.html#L1156) |
| sessionDurations | Suma trabajo y pausas de una sesión sin reescribir el historial. Entradas: s, now. | [L1158](../WorkSpace.html#L1158) |
| currentSessionState | Determina la fase activa de una sesión. Entradas: s. | [L1160](../WorkSpace.html#L1160) |
| addDays | Resuelve una parte acotada de la operación de su módulo (addDays). Entradas: date, days. | [L1165](../WorkSpace.html#L1165) |
| pendingTask | Resuelve valores o coincidencias para la operación actual (pendingTask). Entradas: t. | [L1170](../WorkSpace.html#L1170) |
| manualEvents | Resuelve una parte acotada de la operación de su módulo (manualEvents). Entradas: t. | [L1172](../WorkSpace.html#L1172) |
| reviewedInSprint | Resuelve una parte acotada de la operación de su módulo (reviewedInSprint). Entradas: t, label. | [L1174](../WorkSpace.html#L1174) |
| recordManualChange | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordManualChange). Entradas: t, old, fields, at. | [L1180](../WorkSpace.html#L1180) |
| taskDueAlerts | Calcula avisos de vencimiento sin modificar los elementos. Entradas: tasks, now. | [L1188](../WorkSpace.html#L1188) |
| matchesDueFilter | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). Entradas: t, value, now. | [L1201](../WorkSpace.html#L1201) |
| publishTaskAlerts | Anuncia los avisos que corresponden a los registros consultados. Entradas: tasks. | [L1210](../WorkSpace.html#L1210) |
| migrateTo016 | Aplica la migración histórica de sesiones y tareas cuando corresponde. | [L1223](../WorkSpace.html#L1223) |
| r.onsuccess-10 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L1226](../WorkSpace.html#L1226) |
| r.onerror-10 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L1226](../WorkSpace.html#L1226) |
| r.onsuccess-11 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L1235](../WorkSpace.html#L1235) |
| r.onerror-11 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L1235](../WorkSpace.html#L1235) |
| updateAutomaticSprints | Sincroniza el estado y los controles de la operación actual (updateAutomaticSprints). | [L1240](../WorkSpace.html#L1240) |
| updateSelectionUI | Sincroniza el contador de selección y las acciones por lote. | [L1273](../WorkSpace.html#L1273) |
| makeQuickSelect | Construye o actualiza los controles y la representación visible (makeQuickSelect). Entradas: task, field, values, label. | [L1286](../WorkSpace.html#L1286) |
| applyQuickEdit | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). Entradas: task, field, value. | [L1300](../WorkSpace.html#L1300) |
| renderMarkdown | Convierte Markdown a la representación visual permitida por la aplicación. Entradas: md, headingOffset. | [L1318](../WorkSpace.html#L1318) |
| escape | Resuelve una parte acotada de la operación de su módulo (escape). Entradas: s. | [L1320](../WorkSpace.html#L1320) |
| escapeAttr | Resuelve una parte acotada de la operación de su módulo (escapeAttr). Entradas: s. | [L1321](../WorkSpace.html#L1321) |
| formatText | Genera una representación estable y legible del dato (formatText). Entradas: s. | [L1322](../WorkSpace.html#L1322) |
| inline | Resuelve una parte acotada de la operación de su módulo (inline). Entradas: s. | [L1326](../WorkSpace.html#L1326) |
| isSep | Resuelve una parte acotada de la operación de su módulo (isSep). Entradas: line. | [L1362](../WorkSpace.html#L1362) |
| cells | Resuelve una parte acotada de la operación de su módulo (cells). Entradas: line. | [L1366](../WorkSpace.html#L1366) |
| renderInlineMarkdown | Presenta formato Markdown dentro de un texto breve. Entradas: value. | [L1420](../WorkSpace.html#L1420) |
| hasMarkdownLink | Resuelve una parte acotada de la operación de su módulo (hasMarkdownLink). Entradas: value. | [L1426](../WorkSpace.html#L1426) |
| plainLabel | Genera una representación estable y legible del dato (plainLabel). Entradas: value. | [L1431](../WorkSpace.html#L1431) |
| migrateLegacyLink | Prepara o persiste el cambio correspondiente con las validaciones del módulo (migrateLegacyLink). Entradas: task. | [L1436](../WorkSpace.html#L1436) |
| migrateTo0172 | Actualiza referencias históricas de enlaces conservando el contenido. | [L1456](../WorkSpace.html#L1456) |
| r.onsuccess-12 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L1459](../WorkSpace.html#L1459) |
| r.onerror-12 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L1459](../WorkSpace.html#L1459) |
| r.onsuccess-13 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L1463](../WorkSpace.html#L1463) |
| r.onerror-13 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L1463](../WorkSpace.html#L1463) |
| buildHistorySection | Presenta las entradas del historial de un registro. Entradas: t. | [L1466](../WorkSpace.html#L1466) |
| buildTaskDetail | Construye el detalle de una tarea del recorrido compatible. Entradas: t. | [L1484](../WorkSpace.html#L1484) |
| copyMarkdownText | Resuelve una parte acotada de la operación de su módulo (copyMarkdownText). Entradas: value. | [L1515](../WorkSpace.html#L1515) |
| render | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L1537](../WorkSpace.html#L1537) |
| resetForm | Resuelve una parte acotada de la operación de su módulo (resetForm). | [L1591](../WorkSpace.html#L1591) |
| showEditor | Construye o actualiza los controles y la representación visible (showEditor). | [L1600](../WorkSpace.html#L1600) |
| updateReviewFields | Sincroniza el estado y los controles de la operación actual (updateReviewFields). Entradas: lastReviewedAt. | [L1607](../WorkSpace.html#L1607) |
| evento-reviewTask-onclick | Resuelve una parte acotada de la operación de su módulo (evento-reviewTask-onclick). | [L1614](../WorkSpace.html#L1614) |
| evento-copyEditorMarkdown-onclick | Resuelve una parte acotada de la operación de su módulo (evento-copyEditorMarkdown-onclick). | [L1622](../WorkSpace.html#L1622) |
| evento-newTask-onclick | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick). | [L1623](../WorkSpace.html#L1623) |
| evento-cancelEdit-onclick | Resuelve una parte acotada de la operación de su módulo (evento-cancelEdit-onclick). | [L1624](../WorkSpace.html#L1624) |
| evento-taskForm-onsubmit | Resuelve una parte acotada de la operación de su módulo (evento-taskForm-onsubmit). Entradas: e. | [L1626](../WorkSpace.html#L1626) |
| evento-clearSelection-onclick | Resuelve una parte acotada de la operación de su módulo (evento-clearSelection-onclick). | [L1685](../WorkSpace.html#L1685) |
| evento-clearFilters-onclick | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick). | [L1689](../WorkSpace.html#L1689) |
| evento-applyBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick). | [L1700](../WorkSpace.html#L1700) |
| applyBulkArchive | Sincroniza el estado y los controles de la operación actual (applyBulkArchive). Entradas: restore. | [L1741](../WorkSpace.html#L1741) |
| evento-migrateBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick). | [L1752](../WorkSpace.html#L1752) |
| evento-archiveBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick). | [L1753](../WorkSpace.html#L1753) |
| evento-restoreBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick). | [L1754](../WorkSpace.html#L1754) |
| evento-deleteBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick). | [L1755](../WorkSpace.html#L1755) |
| request.onsuccess | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L1770](../WorkSpace.html#L1770) |
| tx.onerror-2 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L1771](../WorkSpace.html#L1771) |
| tx.onabort-2 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L1771](../WorkSpace.html#L1771) |
| evento-taskList-onclick | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). Entradas: e. | [L1789](../WorkSpace.html#L1789) |
| evento-taskTable-query | Resuelve una parte acotada de la operación de su módulo (evento-taskTable-query). Entradas: e. | [L1821](../WorkSpace.html#L1821) |
| evento-togglePreview-onclick | Resuelve una parte acotada de la operación de su módulo (evento-togglePreview-onclick). | [L1822](../WorkSpace.html#L1822) |
| renderStructuredContent | Presenta contenido Markdown, CSV o JSON almacenado como contenido del usuario. Entradas: host, content, format. | [L1828](../WorkSpace.html#L1828) |
| updatePreview | Actualiza la vista previa sin guardar cambios. | [L1850](../WorkSpace.html#L1850) |
| evento-openConfig-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openConfig-onclick). | [L1870](../WorkSpace.html#L1870) |
| evento-closeConfig-onclick | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick). | [L1871](../WorkSpace.html#L1871) |
| evento-configLists-onclick | Resuelve una parte acotada de la operación de su módulo (evento-configLists-onclick). Entradas: e. | [L1872](../WorkSpace.html#L1872) |
| evento-resetColumnLabels-onclick | Resuelve una parte acotada de la operación de su módulo (evento-resetColumnLabels-onclick). | [L1884](../WorkSpace.html#L1884) |
| evento-saveDefaultView-onclick | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick). | [L1888](../WorkSpace.html#L1888) |
| evento-resetDefaultView-onclick | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick). | [L1896](../WorkSpace.html#L1896) |
| evento-saveConfig-onclick | Resuelve una parte acotada de la operación de su módulo (evento-saveConfig-onclick). | [L1905](../WorkSpace.html#L1905) |
| switchMainView | Alterna la sección principal y administra el foco de navegación. Entradas: view. | [L1936](../WorkSpace.html#L1936) |
| drawReadmeSqlPlayground | Construye el simulador del manual con datos ficticios y sin persistencia. | [L1955](../WorkSpace.html#L1955) |
| addRow | Resuelve una parte acotada de la operación de su módulo (addRow). Entradas: labelText, control. | [L1963](../WorkSpace.html#L1963) |
| evento-openReadme-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openReadme-onclick). | [L2004](../WorkSpace.html#L2004) |
| evento-closeReadme-onclick | Resuelve una parte acotada de la operación de su módulo (evento-closeReadme-onclick). | [L2004](../WorkSpace.html#L2004) |
| updateTicketFields | Sincroniza el estado y los controles de la operación actual (updateTicketFields). | [L2007](../WorkSpace.html#L2007) |
| recalculateTicketForm | Resuelve una parte acotada de la operación de su módulo (recalculateTicketForm). | [L2011](../WorkSpace.html#L2011) |
| recalculateFormDates | Resuelve una parte acotada de la operación de su módulo (recalculateFormDates). | [L2013](../WorkSpace.html#L2013) |
| applySprintMode | Sincroniza el estado y los controles de la operación actual (applySprintMode). | [L2031](../WorkSpace.html#L2031) |
| pomSetting | Resuelve una parte acotada de la operación de su módulo (pomSetting). Entradas: id. | [L2050](../WorkSpace.html#L2050) |
| pomPhaseLabel | Resuelve una parte acotada de la operación de su módulo (pomPhaseLabel). Entradas: p. | [L2051](../WorkSpace.html#L2051) |
| pomLimit | Resuelve una parte acotada de la operación de su módulo (pomLimit). Entradas: p. | [L2053](../WorkSpace.html#L2053) |
| pomElapsed | Resuelve una parte acotada de la operación de su módulo (pomElapsed). Entradas: p, now. | [L2055](../WorkSpace.html#L2055) |
| advancePomodoro | Avanza de fase en el temporizador y registra la transición. | [L2057](../WorkSpace.html#L2057) |
| openTimePanel | Abre el panel de seguimiento de tiempo para el registro elegido. Entradas: t, focusHeading. | [L2081](../WorkSpace.html#L2081) |
| updateTimePanel | Actualiza los tiempos y acciones disponibles del panel. | [L2091](../WorkSpace.html#L2091) |
| evento-timeStart-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timeStart-onclick). | [L2109](../WorkSpace.html#L2109) |
| evento-timePause-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timePause-onclick). | [L2115](../WorkSpace.html#L2115) |
| evento-timeStop-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timeStop-onclick). | [L2121](../WorkSpace.html#L2121) |
| heartbeatSessions | Actualiza la presentación y persistencia del seguimiento de tiempo abierto. | [L2129](../WorkSpace.html#L2129) |
| evento-timeClose-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timeClose-onclick). | [L2140](../WorkSpace.html#L2140) |
| restoreOpenSession | Recupera una sesión pendiente al abrir la aplicación. | [L2153](../WorkSpace.html#L2153) |
| resolveRecovery | Aplica la decisión explícita sobre una sesión interrumpida. Entradas: action. | [L2179](../WorkSpace.html#L2179) |
| evento-recoveryContinue-onclick | Resuelve una parte acotada de la operación de su módulo (evento-recoveryContinue-onclick). | [L2200](../WorkSpace.html#L2200) |
| evento-recoveryPause-onclick | Resuelve una parte acotada de la operación de su módulo (evento-recoveryPause-onclick). | [L2201](../WorkSpace.html#L2201) |
| evento-recoveryStop-onclick | Resuelve una parte acotada de la operación de su módulo (evento-recoveryStop-onclick). | [L2202](../WorkSpace.html#L2202) |
| rememberBackupHandle | Persiste el destino local y espera la confirmación de la transacción IndexedDB. Entradas: handle. | [L2208](../WorkSpace.html#L2208) |
| tx.oncomplete | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L2213](../WorkSpace.html#L2213) |
| tx.onerror-3 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L2213](../WorkSpace.html#L2213) |
| recoverBackupHandle | Recupera la referencia del JSON de backup elegido anteriormente. | [L2216](../WorkSpace.html#L2216) |
| request.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L2221](../WorkSpace.html#L2221) |
| request.onerror | Resuelve una parte acotada de la operación de su módulo (request.onerror). | [L2222](../WorkSpace.html#L2222) |
| buildBackupData | Construye el backup portable con estructura, elementos, configuración e historial. | [L2228](../WorkSpace.html#L2228) |
| writeBackup | Escribe y cierra el archivo de backup elegido. Entradas: handle. | [L2257](../WorkSpace.html#L2257) |
| formatBackupDateTime | Presenta fecha y hora del guardado en el formato local de la interfaz. Entradas: value. | [L2267](../WorkSpace.html#L2267) |
| showLastBackupInfo | Recupera la fecha legada del backup para compatibilidad. | [L2273](../WorkSpace.html#L2273) |
| recordBackupSaved | Registra la fecha por el recorrido histórico de exportación. | [L2279](../WorkSpace.html#L2279) |
| evento-saveBackup-onclick | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick). | [L2288](../WorkSpace.html#L2288) |
| downloadBackup | Prepara una copia descargable sin afirmar que se confirmó una escritura local. | [L2324](../WorkSpace.html#L2324) |
| replaceWorkspaceBackupAtomically | Restaura registros, sesiones y configuración en una sola transacción. Entradas: tasks, sessions, config. | [L2339](../WorkSpace.html#L2339) |
| tx.oncomplete-2 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L2348](../WorkSpace.html#L2348) |
| tx.onerror-4 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L2348](../WorkSpace.html#L2348) |
| tx.onabort-3 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L2349](../WorkSpace.html#L2349) |
| validateImport | Valida el formato de entrada antes de ofrecer su restauración. Entradas: data. | [L2352](../WorkSpace.html#L2352) |
| evento-importJson-onchange | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). Entradas: e. | [L2374](../WorkSpace.html#L2374) |
| backup.onclick | Resuelve una parte acotada de la operación de su módulo (backup.onclick). | [L2384](../WorkSpace.html#L2384) |
| importButton.onclick | Resuelve una parte acotada de la operación de su módulo (importButton.onclick). | [L2386](../WorkSpace.html#L2386) |
| bulletStatus | Resuelve una parte acotada de la operación de su módulo (bulletStatus). Entradas: value. | [L2411](../WorkSpace.html#L2411) |
| migrateTo018 | Aplica la migración histórica de revisión y estados. | [L2413](../WorkSpace.html#L2413) |
| r.onsuccess-14 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L2416](../WorkSpace.html#L2416) |
| r.onerror-14 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L2416](../WorkSpace.html#L2416) |
| r.onsuccess-15 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L2434](../WorkSpace.html#L2434) |
| r.onerror-15 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L2434](../WorkSpace.html#L2434) |
| migrateTo0181 | Completa la migración histórica de registros cuando está pendiente. | [L2438](../WorkSpace.html#L2438) |
| r.onsuccess-16 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L2441](../WorkSpace.html#L2441) |
| r.onerror-16 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L2441](../WorkSpace.html#L2441) |
| r.onsuccess-17 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L2454](../WorkSpace.html#L2454) |
| r.onerror-17 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L2454](../WorkSpace.html#L2454) |
| migrateSelectedToSprint | Reasigna el ciclo de los elementos seleccionados por el recorrido compatible. | [L2457](../WorkSpace.html#L2457) |
| applyWorkspaceSpace | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). Entradas: moveFocus. | [L2484](../WorkSpace.html#L2484) |
| wsFields | Resuelve una parte acotada de la operación de su módulo (wsFields). Entradas: id. | [L2510](../WorkSpace.html#L2510) |
| openWsElement | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element. | [L2517](../WorkSpace.html#L2517) |
| evento-wsElementCancel-onclick | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick). | [L2535](../WorkSpace.html#L2535) |
| evento-wsElementForm-onsubmit | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). Entradas: e. | [L2536](../WorkSpace.html#L2536) |
| organizeWorkspaceNavigation | Resuelve una parte acotada de la operación de su módulo (organizeWorkspaceNavigation). | [L2559](../WorkSpace.html#L2559) |
| initializeApp | Coordina apertura de base, recuperación, preferencias, vistas y temporizadores. | [L2588](../WorkSpace.html#L2588) |
| initializeAppearance | Recupera y valida tema, contraste, tamaño del texto y densidad. | [L2654](../WorkSpace.html#L2654) |
| applyAppearance | Aplica las preferencias visuales mediante atributos y estilos de la raíz. | [L2661](../WorkSpace.html#L2661) |
| saveAppearance | Persiste la apariencia elegida y comunica errores de guardado. | [L2663](../WorkSpace.html#L2663) |
| -id-.onchange | Resuelve una parte acotada de la operación de su módulo ($(id).onchange). | [L2665](../WorkSpace.html#L2665) |
| evento-uiDensity-onchange | Resuelve una parte acotada de la operación de su módulo (evento-uiDensity-onchange). | [L2666](../WorkSpace.html#L2666) |
| evento-resetAppearance-onclick | Resuelve una parte acotada de la operación de su módulo (evento-resetAppearance-onclick). | [L2667](../WorkSpace.html#L2667) |
| adminNode | Resuelve una parte acotada de la operación de su módulo (adminNode). Entradas: tag, text. | [L2670](../WorkSpace.html#L2670) |
| adminButton | Resuelve una parte acotada de la operación de su módulo (adminButton). Entradas: host, label, fn. | [L2672](../WorkSpace.html#L2672) |
| b.onclick | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L2673](../WorkSpace.html#L2673) |
| adminOptions | Resuelve una parte acotada de la operación de su módulo (adminOptions). | [L2674](../WorkSpace.html#L2674) |
| refreshAdminOptions | Sincroniza el estado y los controles de la operación actual (refreshAdminOptions). | [L2676](../WorkSpace.html#L2676) |
| adminSave | Resuelve una parte acotada de la operación de su módulo (adminSave). | [L2678](../WorkSpace.html#L2678) |
| drawAdmin | Construye o actualiza los controles y la representación visible (drawAdmin). | [L2680](../WorkSpace.html#L2680) |
| evento-openTemplateAdmin-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openTemplateAdmin-onclick). | [L2682](../WorkSpace.html#L2682) |
| evento-adminClose-onclick | Resuelve una parte acotada de la operación de su módulo (evento-adminClose-onclick). | [L2682](../WorkSpace.html#L2682) |
| evento-adminCreate-onclick | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick). | [L2682](../WorkSpace.html#L2682) |
| evento-adminRename-onclick | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick). | [L2682](../WorkSpace.html#L2682) |
| evento-saveConfig-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveConfig-onclick). | [L2686](../WorkSpace.html#L2686) |
| drawRelations | Construye o actualiza los controles y la representación visible (drawRelations). | [L2690](../WorkSpace.html#L2690) |
| check.onchange | Comprueba condiciones y datos antes de continuar (check.onchange). | [L2690](../WorkSpace.html#L2690) |
| openWsElement-2 | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element. | [L2690](../WorkSpace.html#L2690) |
| templateValues | Resuelve una parte acotada de la operación de su módulo (templateValues). Entradas: id, key. | [L2698](../WorkSpace.html#L2698) |
| syncTemplateControls | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). Entradas: force. | [L2700](../WorkSpace.html#L2700) |
| show | Construye o actualiza los controles y la representación visible (show). Entradas: node, yes. | [L2703](../WorkSpace.html#L2703) |
| x.oninput | Resuelve una parte acotada de la operación de su módulo (x.oninput). | [L2714](../WorkSpace.html#L2714) |
| matchExtraFilters | Resuelve valores o coincidencias para la operación actual (matchExtraFilters). Entradas: t. | [L2717](../WorkSpace.html#L2717) |
| extraBulkChanges | Resuelve una parte acotada de la operación de su módulo (extraBulkChanges). | [L2719](../WorkSpace.html#L2719) |
| drawRuleEditor | Construye o actualiza los controles y la representación visible (drawRuleEditor). Entradas: id, host, engine. | [L2721](../WorkSpace.html#L2721) |
| control | Resuelve una parte acotada de la operación de su módulo (control). Entradas: parent, label, value, options, change. | [L2726](../WorkSpace.html#L2726) |
| x.onchange | Resuelve una parte acotada de la operación de su módulo (x.onchange). | [L2727](../WorkSpace.html#L2727) |
| draw | Actualiza la presentación del módulo desde sus datos locales. | [L2728](../WorkSpace.html#L2728) |
| cb.onchange | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L2729](../WorkSpace.html#L2729) |
| normalize | Comprueba y normaliza la estructura de una propuesta interna. Entradas: x. | [L2742](../WorkSpace.html#L2742) |
| make | Construye o actualiza los controles y la representación visible (make). Entradas: tag, txt. | [L2743](../WorkSpace.html#L2743) |
| validatePackage | Comprueba condiciones y datos antes de continuar (validatePackage). Entradas: pkg. | [L2745](../WorkSpace.html#L2745) |
| showPackage | Construye o actualiza los controles y la representación visible (showPackage). Entradas: pkg. | [L2758](../WorkSpace.html#L2758) |
| b.onclick-2 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L2765](../WorkSpace.html#L2765) |
| evento-exportTemplatePackage-onclick | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick). | [L2768](../WorkSpace.html#L2768) |
| parseCSV | Interpreta o adapta datos conservando los límites del motor (parseCSV). Entradas: text. | [L2769](../WorkSpace.html#L2769) |
| parseMD | Interpreta o adapta datos conservando los límites del motor (parseMD). Entradas: text. | [L2784](../WorkSpace.html#L2784) |
| parseJSON | Interpreta o adapta datos conservando los límites del motor (parseJSON). Entradas: text. | [L2792](../WorkSpace.html#L2792) |
| guess | Interpreta o adapta datos conservando los límites del motor (guess). Entradas: field. | [L2796](../WorkSpace.html#L2796) |
| templateChoices | Resuelve una parte acotada de la operación de su módulo (templateChoices). Entradas: select. | [L2798](../WorkSpace.html#L2798) |
| atomicUpsert | Prepara o persiste el cambio correspondiente con las validaciones del módulo (atomicUpsert). Entradas: changes, nextConfig. | [L2800](../WorkSpace.html#L2800) |
| show-2 | Construye o actualiza los controles y la representación visible (show). | [L2802](../WorkSpace.html#L2802) |
| updateMode | Sincroniza el estado y los controles de la operación actual (updateMode). | [L2810](../WorkSpace.html#L2810) |
| sync | Sincroniza el estado y los controles de la operación actual (sync). | [L2820](../WorkSpace.html#L2820) |
| refreshMatch | Sincroniza el estado y los controles de la operación actual (refreshMatch). | [L2826](../WorkSpace.html#L2826) |
| check.onclick | Comprueba condiciones y datos antes de continuar (check.onclick). | [L2832](../WorkSpace.html#L2832) |
| save.onclick | Prepara o persiste el cambio correspondiente con las validaciones del módulo (save.onclick). | [L2859](../WorkSpace.html#L2859) |
| wsSafeKey | Resuelve una parte acotada de la operación de su módulo (wsSafeKey). Entradas: k. | [L2953](../WorkSpace.html#L2953) |
| wsEqual | Resuelve una parte acotada de la operación de su módulo (wsEqual). Entradas: a, b. | [L2957](../WorkSpace.html#L2957) |
| wsEmpty | Resuelve una parte acotada de la operación de su módulo (wsEmpty). Entradas: v. | [L2958](../WorkSpace.html#L2958) |
| wsClone | Resuelve una parte acotada de la operación de su módulo (wsClone). Entradas: v. | [L2960](../WorkSpace.html#L2960) |

### Motor de reglas

| Marcador | Propósito | Código |
| --- | --- | --- |
| num | Resuelve una parte acotada de la operación de su módulo (num). Entradas: v. | [L3021](../WorkSpace.html#L3021) |
| day | Resuelve una parte acotada de la operación de su módulo (day). Entradas: v. | [L3026](../WorkSpace.html#L3026) |
| own | Resuelve una parte acotada de la operación de su módulo (own). Entradas: o, k. | [L3040](../WorkSpace.html#L3040) |
| validateExpr | Comprueba forma, operaciones y referencias de una expresión declarativa. Entradas: x, depth. | [L3045](../WorkSpace.html#L3045) |
| safeTree | Comprueba límites y claves de una estructura interna. Entradas: x, d. | [L3103](../WorkSpace.html#L3103) |
| dependencies | Resuelve las referencias de dependencias de las reglas. Entradas: x, out. | [L3114](../WorkSpace.html#L3114) |
| validate | Valida los datos del módulo antes de permitir su aplicación. Entradas: p. | [L3122](../WorkSpace.html#L3122) |
| visit | Resuelve una parte acotada de la operación de su módulo (visit). Entradas: id. | [L3296](../WorkSpace.html#L3296) |
| evaluate | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: x, c, depth. | [L3314](../WorkSpace.html#L3314) |
| evaluateNode | Resuelve un nodo del árbol declarativo sin ejecutar código arbitrario. Entradas: x, c, depth. | [L3325](../WorkSpace.html#L3325) |
| v | Resuelve una parte acotada de la operación de su módulo (v). Entradas: i. | [L3368](../WorkSpace.html#L3368) |
| fn | Resuelve una parte acotada de la operación de su módulo (fn). Entradas: z, i. | [L3531](../WorkSpace.html#L3531) |
| run | Ejecuta la regla o simulación preparada con sus límites de contexto. Entradas: r, record, previous, context, parameters, pkg, internal. | [L3612](../WorkSpace.html#L3612) |
| evaluate-2 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: x, c. | [L3729](../WorkSpace.html#L3729) |
| definitionPackage | Obtiene el catálogo de definiciones del motor activo. Entradas: config. | [L3751](../WorkSpace.html#L3751) |
| wsSyncFieldCatalog | Sincroniza campos declarados en secciones con el catálogo compartido. Entradas: config. | [L3757](../WorkSpace.html#L3757) |
| wsApplyFieldRecord | Aplica una definición de campo a las secciones asociadas. Entradas: config, record. | [L3785](../WorkSpace.html#L3785) |
| wsTemplate | Busca una sección por su identidad interna. Entradas: id, config. | [L3812](../WorkSpace.html#L3812) |
| allWsFields | Resuelve los campos propios y comunes de una sección. Entradas: id. | [L3818](../WorkSpace.html#L3818) |
| wsFields-2 | Resuelve una parte acotada de la operación de su módulo (wsFields). Entradas: id. | [L3832](../WorkSpace.html#L3832) |
| adminOptions-2 | Resuelve una parte acotada de la operación de su módulo (adminOptions). | [L3835](../WorkSpace.html#L3835) |
| classificationFor | Resuelve la clasificación que proporciona opciones a un campo. Entradas: id, f. | [L3844](../WorkSpace.html#L3844) |
| templateValues-2 | Resuelve una parte acotada de la operación de su módulo (templateValues). Entradas: id, key. | [L3854](../WorkSpace.html#L3854) |
| migrateDefinitionConfig | Adapta las definiciones históricas a la configuración actual. Entradas: legacyData. | [L3859](../WorkSpace.html#L3859) |
| preserveLegacyContentVisibility | Conserva las preferencias anteriores de visibilidad del contenido. Entradas: config. | [L3871](../WorkSpace.html#L3871) |
| wsContext | Construye el contexto local de evaluación de reglas y consultas. Entradas: records, extra. | [L3881](../WorkSpace.html#L3881) |
| queryRule | Aplica una consulta declarativa sobre los registros disponibles. Entradas: uid, record, extra. | [L3893](../WorkSpace.html#L3893) |
| applyWorkspaceRules-2 | Ejecuta las reglas declarativas autorizadas para una operación. Entradas: record, previous, config, trigger, context. | [L3902](../WorkSpace.html#L3902) |
| pendingTask-2 | Resuelve valores o coincidencias para la operación actual (pendingTask). Entradas: t. | [L3936](../WorkSpace.html#L3936) |
| wsIndexCodes | Construye índices entre KathWare ID e identidades internas. Entradas: records. | [L3951](../WorkSpace.html#L3951) |
| wsCodeTransform | Traduce referencias públicas y locales sin cambiar la identidad persistida. Entradas: value, decode. | [L3960](../WorkSpace.html#L3960) |
| wsAssignCodes | Asigna códigos públicos únicos a los registros que todavía no los tienen. Entradas: records, previous, config. | [L3969](../WorkSpace.html#L3969) |

### Persistencia local

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsTransaction | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: changes, config, sessions, . | [L3996](../WorkSpace.html#L3996) |
| rowsReq.onsuccess | Resuelve una parte acotada de la operación de su módulo (rowsReq.onsuccess). | [L4004](../WorkSpace.html#L4004) |
| cfgReq.onsuccess | Resuelve una parte acotada de la operación de su módulo (cfgReq.onsuccess). | [L4006](../WorkSpace.html#L4006) |
| tx.oncomplete-3 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L4038](../WorkSpace.html#L4038) |
| tx.onerror-5 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L4042](../WorkSpace.html#L4042) |
| tx.onabort-4 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L4043](../WorkSpace.html#L4043) |
| wsReadPlanState | Lee registros y configuración persistida en la misma transacción para distinguir la base validada de preferencias aún no guardadas de la interfaz. | [L4047](../WorkSpace.html#L4047) |
| prepareElement | Prepara un elemento y valida sus campos antes de escribirlo. Entradas: item, old, . | [L4049](../WorkSpace.html#L4049) |
| kindSelect.onchange | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L4128](../WorkSpace.html#L4128) |
| sqlFields | Reutiliza las rutas del editor visual y expone las estructuras editables sin permitir cambiar identidades. | [L4215](../WorkSpace.html#L4215) |
| sqlLiteral | Evalúa valores constantes de INSERT; impide convertir silenciosamente una referencia a columna en NULL. | [L4217](../WorkSpace.html#L4217) |
| sqlCreate | Construye un registro nuevo con valores tipados, claves generadas y las mismas rutas y validadores del editor. | [L4222](../WorkSpace.html#L4222) |
| sqlSchema | Publica el contrato vigente para el editor y el contexto de IA, sin datos de usuario ni credenciales. | [L4246](../WorkSpace.html#L4246) |
| wsDisplayFields | Resuelve una parte acotada de la operación de su módulo (wsDisplayFields). | [L4251](../WorkSpace.html#L4251) |
| wsRecordFields | Obtiene los campos visibles o editables del tipo de registro actual. Entradas: context. | [L4257](../WorkSpace.html#L4257) |
| wsValue | Lee un campo del registro según su ruta y tipo. Entradas: r, f. | [L4276](../WorkSpace.html#L4276) |
| wsSet | Asigna un campo usando el adaptador del tipo de registro. Entradas: r, f, v. | [L4280](../WorkSpace.html#L4280) |
| wsRows | Obtiene los elementos o definiciones de la sección y tipo activos. | [L4287](../WorkSpace.html#L4287) |
| wsOptions | Resuelve opciones declaradas o derivadas de una clasificación. Entradas: f, id. | [L4302](../WorkSpace.html#L4302) |
| wsRelationName | Obtiene el nombre visible de un registro relacionado. Entradas: r. | [L4306](../WorkSpace.html#L4306) |
| wsRelationText | Construye el texto usado para buscar una relación. Entradas: r. | [L4313](../WorkSpace.html#L4313) |
| wsRelationPicker | Construye el buscador visual de relaciones sin exigir identidades técnicas. Entradas: label, initial, . | [L4322](../WorkSpace.html#L4322) |
| storeSelection | Resuelve una parte acotada de la operación de su módulo (storeSelection). | [L4338](../WorkSpace.html#L4338) |
| draw-2 | Actualiza la presentación del módulo desde sus datos locales. | [L4343](../WorkSpace.html#L4343) |
| host.wsSetSelection | Resuelve una parte acotada de la operación de su módulo (host.wsSetSelection). Entradas: values, reset. | [L4378](../WorkSpace.html#L4378) |
| search.oninput | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L4384](../WorkSpace.html#L4384) |
| fold.ontoggle | Resuelve una parte acotada de la operación de su módulo (fold.ontoggle). | [L4385](../WorkSpace.html#L4385) |
| wsDataExpression | Representa datos literales como expresiones del dialecto SQL interno. Entradas: value. | [L4389](../WorkSpace.html#L4389) |
| wsReadableValue | Presenta listas y propiedades como texto legible, sin exigir editar JSON. Entradas: value. | [L4395](../WorkSpace.html#L4395) |
| wsStructuredEditor | Construye controles visuales recursivos para listas, propiedades y valores tipados. Entradas: host, initial, onChange, name, rootType. | [L4403](../WorkSpace.html#L4403) |
| changed-2 | Publica el valor validado del editor visual a su borrador. | [L4407](../WorkSpace.html#L4407) |
| part | Construye un valor o fragmento del editor recursivo y su lectura tipada. Entradas: container, current, label, depth, fixedType. | [L4408](../WorkSpace.html#L4408) |
| paint | Reconstruye los controles del borrador actual sin escribir en la base. Entradas: next. | [L4415](../WorkSpace.html#L4415) |
| getter | Resuelve valores o coincidencias para la operación actual (getter). | [L4418](../WorkSpace.html#L4418) |
| getter-2 | Resuelve valores o coincidencias para la operación actual (getter). | [L4421](../WorkSpace.html#L4421) |
| append | Agrega un control de valor o propiedad al grupo visual correspondiente. Entradas: key, item. | [L4422](../WorkSpace.html#L4422) |
| getter-3 | Resuelve valores o coincidencias para la operación actual (getter). | [L4435](../WorkSpace.html#L4435) |
| getter-4 | Resuelve valores o coincidencias para la operación actual (getter). | [L4436](../WorkSpace.html#L4436) |
| getter-5 | Resuelve valores o coincidencias para la operación actual (getter). | [L4441](../WorkSpace.html#L4441) |
| type.onchange | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L4444](../WorkSpace.html#L4444) |
| draw-3 | Actualiza la presentación del módulo desde sus datos locales. | [L4447](../WorkSpace.html#L4447) |
| host.wsGetValue | Resuelve una parte acotada de la operación de su módulo (host.wsGetValue). | [L4449](../WorkSpace.html#L4449) |
| host.wsSetValue | Resuelve una parte acotada de la operación de su módulo (host.wsSetValue). Entradas: v. | [L4450](../WorkSpace.html#L4450) |
| wsControl | Construye el control visual adecuado para el tipo de campo. Entradas: f, value, id, blank. | [L4453](../WorkSpace.html#L4453) |
| wsReadControl | Lee y valida el valor tipado de un control visual. Entradas: node, f. | [L4549](../WorkSpace.html#L4549) |
| wsReadInputs | Aplica los valores de los controles al borrador del registro. Entradas: host, item, fields. | [L4584](../WorkSpace.html#L4584) |
| ownRelationId | Resuelve una parte acotada de la operación de su módulo (ownRelationId). | [L4614](../WorkSpace.html#L4614) |
| change | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4618](../WorkSpace.html#L4618) |
| change-2 | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4623](../WorkSpace.html#L4623) |
| wsRelationRows | Recupera los registros que pueden mostrarse como relaciones. | [L4642](../WorkSpace.html#L4642) |
| wsDrawRelations | Actualiza los controles visuales de relaciones del editor. | [L4649](../WorkSpace.html#L4649) |
| wsValidateRelations | Rechaza relaciones propias y ciclos de parentesco. Entradas: item, rows. | [L4656](../WorkSpace.html#L4656) |
| wsReviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsReviewButton.onclick). | [L4687](../WorkSpace.html#L4687) |
| openWsElement-3 | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element. | [L4705](../WorkSpace.html#L4705) |
| updateFieldChoices | Sincroniza el estado y los controles de la operación actual (updateFieldChoices). | [L4791](../WorkSpace.html#L4791) |
| evento-newTask-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick). | [L4859](../WorkSpace.html#L4859) |
| evento-wsElementCancel-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick). | [L4868](../WorkSpace.html#L4868) |
| evento-wsElementForm-onsubmit-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). Entradas: e. | [L4872](../WorkSpace.html#L4872) |
| syncDefinitionAdapters | Actualiza adaptadores de secciones y campos desde las definiciones validadas. Entradas: config. | [L4995](../WorkSpace.html#L4995) |
| applyQuickEdit-2 | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). Entradas: task, field, value. | [L5051](../WorkSpace.html#L5051) |
| wsText | Obtiene la representación breve de un valor para tablas y filtros. Entradas: v, f. | [L5076](../WorkSpace.html#L5076) |
| wsRelatedRecordLink | Construye un enlace accesible al registro relacionado. Entradas: record, label. | [L5089](../WorkSpace.html#L5089) |
| wsRenderValue | Presenta un campo respetando tipo, formato y referencias disponibles. Entradas: host, r, f. | [L5096](../WorkSpace.html#L5096) |
| name | Genera una representación estable y legible del dato (name). Entradas: value. | [L5102](../WorkSpace.html#L5102) |
| wsChangeCycle | Calcula el cambio de ciclo y conserva las propiedades que no se editan. Entradas: old, target, . | [L5149](../WorkSpace.html#L5149) |
| wsSyncAutomaticCycles | Actualiza ciclos locales solo en los registros configurados para ese comportamiento. | [L5164](../WorkSpace.html#L5164) |
| wsDeadlineField | Resuelve una parte acotada de la operación de su módulo (wsDeadlineField). Entradas: id. | [L5179](../WorkSpace.html#L5179) |
| wsDeadlineTimestamp | Resuelve fecha, hora y zona de un vencimiento. Entradas: value, type. | [L5185](../WorkSpace.html#L5185) |
| wsTemporalState | Clasifica el estado temporal de un elemento para vistas y filtros. Entradas: record, now. | [L5200](../WorkSpace.html#L5200) |
| taskDueAlerts-2 | Calcula avisos de vencimiento sin modificar los elementos. Entradas: records, now. | [L5227](../WorkSpace.html#L5227) |
| matchesDueFilter-2 | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). Entradas: record, value, now. | [L5237](../WorkSpace.html#L5237) |
| wsMatchesBaseView | Aplica los filtros principales de la sección a un elemento. Entradas: record. | [L5242](../WorkSpace.html#L5242) |
| publishTaskAlerts-2 | Anuncia los avisos que corresponden a los registros consultados. Entradas: records, now. | [L5255](../WorkSpace.html#L5255) |
| wsUpdateDueFilterCounts | Actualiza los contadores de vencimiento con los mismos filtros de la tabla. Entradas: records, now. | [L5283](../WorkSpace.html#L5283) |
| upgradeOperationalDefinitions | Resuelve una parte acotada de la operación de su módulo (upgradeOperationalDefinitions). Entradas: config. | [L5301](../WorkSpace.html#L5301) |
| wsNormalizeFilterAliases | Interpreta o adapta datos conservando los límites del motor (wsNormalizeFilterAliases). Entradas: fields, filters. | [L5311](../WorkSpace.html#L5311) |
| wsBulkFields | Resuelve una parte acotada de la operación de su módulo (wsBulkFields). | [L5329](../WorkSpace.html#L5329) |
| wsBuildBulkField | Construye un control tipado para una modificación por lote. Entradas: field, templateId. | [L5336](../WorkSpace.html#L5336) |
| showHint | Construye o actualiza los controles y la representación visible (showHint). Entradas: text. | [L5349](../WorkSpace.html#L5349) |
| reset | Resuelve una parte acotada de la operación de su módulo (reset). | [L5351](../WorkSpace.html#L5351) |
| wsReadBulkField | Interpreta la opción elegida sin confundir no cambiar, cero, falso y vacío. Entradas: wrap, field. | [L5378](../WorkSpace.html#L5378) |
| wsRefreshTransfer | Actualiza destinos y opciones de copia o movimiento. | [L5407](../WorkSpace.html#L5407) |
| wsSourceKeys | Resuelve una parte acotada de la operación de su módulo (wsSourceKeys). Entradas: data. | [L5418](../WorkSpace.html#L5418) |
| visit-2 | Resuelve una parte acotada de la operación de su módulo (visit). Entradas: n. | [L5420](../WorkSpace.html#L5420) |
| wsCheckDestinationRule | Comprueba compatibilidad entre la regla y la sección de destino. Entradas: data, template. | [L5433](../WorkSpace.html#L5433) |
| wsNextFieldKey | Genera una clave de campo que no colisiona con las existentes. Entradas: pkg, base. | [L5438](../WorkSpace.html#L5438) |
| wsTransferSelection | Prepara copias o movimientos del conjunto seleccionado conservando referencias. Entradas: mode, targetId, explicitRows. | [L5444](../WorkSpace.html#L5444) |
| wsTransferAction | Resuelve una parte acotada de la operación de su módulo (wsTransferAction). Entradas: mode, target. | [L5528](../WorkSpace.html#L5528) |
| wsFilterData | Obtiene el valor de un campo para los filtros universales. | [L5540](../WorkSpace.html#L5540) |
| wsMatchesFilters | Evalúa las condiciones de filtro configuradas para la vista. Entradas: r. | [L5544](../WorkSpace.html#L5544) |
| syncTemplateControls-2 | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). Entradas: force. | [L5566](../WorkSpace.html#L5566) |
| check.onchange-2 | Comprueba condiciones y datos antes de continuar (check.onchange). | [L5629](../WorkSpace.html#L5629) |
| x.onchange-2 | Resuelve una parte acotada de la operación de su módulo (x.onchange). | [L5643](../WorkSpace.html#L5643) |
| update | Actualiza el registro elegido conservando identidad e historial. | [L5696](../WorkSpace.html#L5696) |
| captureCurrentView-2 | Captura columnas, filtros y orden de la vista actual. | [L5719](../WorkSpace.html#L5719) |
| restoreTemplateView-2 | Recupera la vista guardada de la sección. Entradas: id. | [L5728](../WorkSpace.html#L5728) |
| evento-clearFilters-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick). | [L5751](../WorkSpace.html#L5751) |
| wsAppendRecordContent | Agrega el contenido del registro a su presentación detallada. Entradas: host, record, fields. | [L5784](../WorkSpace.html#L5784) |
| wsUpdateEditorPreview | Actualiza la vista previa del borrador sin guardarlo. | [L5830](../WorkSpace.html#L5830) |
| wsPreviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsPreviewButton.onclick). | [L5843](../WorkSpace.html#L5843) |
| wsDetail | Construye el detalle de un registro con sus campos e historial. Entradas: r, fields, key. | [L5851](../WorkSpace.html#L5851) |
| wsMoveRecord | Prepara y valida el movimiento de un registro a otra sección. Entradas: key, direction. | [L5920](../WorkSpace.html#L5920) |
| getKey | Resuelve valores o coincidencias para la operación actual (getKey). Entradas: record. | [L5924](../WorkSpace.html#L5924) |
| render-2 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L5950](../WorkSpace.html#L5950) |
| moveUp.onclick | Resuelve una parte acotada de la operación de su módulo (moveUp.onclick). | [L6048](../WorkSpace.html#L6048) |
| moveDown.onclick | Resuelve una parte acotada de la operación de su módulo (moveDown.onclick). | [L6049](../WorkSpace.html#L6049) |
| evento-taskList-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). Entradas: e. | [L6069](../WorkSpace.html#L6069) |
| evento-applyBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick). | [L6138](../WorkSpace.html#L6138) |
| wsArchive | Archiva o restaura un registro y mantiene su historial. Entradas: restore. | [L6185](../WorkSpace.html#L6185) |
| evento-archiveBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick). | [L6219](../WorkSpace.html#L6219) |
| evento-restoreBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick). | [L6220](../WorkSpace.html#L6220) |
| evento-deleteBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick). | [L6223](../WorkSpace.html#L6223) |
| wsRefreshCycleChoices | Sincroniza el estado y los controles de la operación actual (wsRefreshCycleChoices). | [L6278](../WorkSpace.html#L6278) |
| evento-migrateBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick). | [L6291](../WorkSpace.html#L6291) |
| wsLabeled | Asocia un texto visible con su control de formulario. Entradas: host, label, node. | [L6305](../WorkSpace.html#L6305) |
| wsSelect | Construye una lista de opciones con el valor seleccionado. Entradas: choices, value. | [L6312](../WorkSpace.html#L6312) |
| wsExpressionEditor | Edita expresiones declarativas mediante tablas y controles visuales. Entradas: host, initial, onChange, fields, label. | [L6323](../WorkSpace.html#L6323) |
| ruleChoices | Resuelve una parte acotada de la operación de su módulo (ruleChoices). | [L6334](../WorkSpace.html#L6334) |
| publish | Propaga el borrador visual y vuelve a dibujar su representación. | [L6335](../WorkSpace.html#L6335) |
| rowFor | Construye una fila con encabezado, valor y acciones para una expresión. Entradas: name, depth. | [L6337](../WorkSpace.html#L6337) |
| addExpression | Agrega recursivamente una expresión y sus argumentos al editor visual. Entradas: x, replace, name, depth. | [L6342](../WorkSpace.html#L6342) |
| own-2 | Resuelve una parte acotada de la operación de su módulo (own). Entradas: key. | [L6346](../WorkSpace.html#L6346) |
| set | Resuelve una parte acotada de la operación de su módulo (set). Entradas: next. | [L6350](../WorkSpace.html#L6350) |
| modeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (modeSelect.onchange). | [L6351](../WorkSpace.html#L6351) |
| mutate | Resuelve una parte acotada de la operación de su módulo (mutate). Entradas: fn. | [L6358](../WorkSpace.html#L6358) |
| op.onchange | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6375](../WorkSpace.html#L6375) |
| select.onchange | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6382](../WorkSpace.html#L6382) |
| input.onchange | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6384](../WorkSpace.html#L6384) |
| select.onchange-2 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6388](../WorkSpace.html#L6388) |
| select.onchange-3 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6390](../WorkSpace.html#L6390) |
| select.onchange-4 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6393](../WorkSpace.html#L6393) |
| keyInput.onchange | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6397](../WorkSpace.html#L6397) |
| keyInput.onchange-2 | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6406](../WorkSpace.html#L6406) |
| typeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6418](../WorkSpace.html#L6418) |
| commit | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6423](../WorkSpace.html#L6423) |
| typeSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6424](../WorkSpace.html#L6424) |
| cells.value.lastElementChild.onchange | Resuelve una parte acotada de la operación de su módulo (cells.value.lastElementChild.onchange). | [L6429](../WorkSpace.html#L6429) |
| paint-2 | Reconstruye los controles del borrador actual sin escribir en la base. | [L6434](../WorkSpace.html#L6434) |
| wsSqlQuoteText | Escapa un literal de texto del SQL interno. Entradas: value. | [L6439](../WorkSpace.html#L6439) |
| wsSqlQuoteName | Escapa un nombre de campo del SQL interno. Entradas: value. | [L6443](../WorkSpace.html#L6443) |
| wsSqlFieldName | Resuelve una etiqueta visible de campo sin introducir ambigüedad. Entradas: key, fields. | [L6447](../WorkSpace.html#L6447) |
| wsSqlTemplateName | Obtiene el nombre inequívoco de una sección para mostrar SQL. Entradas: id. | [L6455](../WorkSpace.html#L6455) |
| wsSqlRuleName | Obtiene el nombre inequívoco de una regla para mostrar SQL. Entradas: id. | [L6460](../WorkSpace.html#L6460) |
| wsSqlSnake | Resuelve una parte acotada de la operación de su módulo (wsSqlSnake). Entradas: name. | [L6467](../WorkSpace.html#L6467) |
| wsSqlFormatExpr | Representa una expresión declarativa mediante el dialecto SQL interno. Entradas: x, fields. | [L6471](../WorkSpace.html#L6471) |
| v-2 | Resuelve una parte acotada de la operación de su módulo (v). Entradas: i. | [L6493](../WorkSpace.html#L6493) |
| wsSqlFormatRule | Genera SQL a partir de la configuración visual de una regla. Entradas: draft, fields. | [L6511](../WorkSpace.html#L6511) |
| wsSqlTokenize | Divide SQL en tokens con posición para informar errores de sintaxis. Entradas: source. | [L6541](../WorkSpace.html#L6541) |
| push | Resuelve una parte acotada de la operación de su módulo (push). Entradas: type, value, startLine, startCol. | [L6544](../WorkSpace.html#L6544) |

### SQL de reglas

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsSqlParse | Interpreta el dialecto SQL de reglas y produce una definición validable. Entradas: source, base, fields, sandbox. | [L6573](../WorkSpace.html#L6573) |
| peek | Resuelve una parte acotada de la operación de su módulo (peek). Entradas: v. | [L6576](../WorkSpace.html#L6576) |
| take | Resuelve una parte acotada de la operación de su módulo (take). | [L6577](../WorkSpace.html#L6577) |
| fail | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message, t. | [L6578](../WorkSpace.html#L6578) |
| need | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L6579](../WorkSpace.html#L6579) |
| maybe | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L6580](../WorkSpace.html#L6580) |
| collectBaseFields | Resuelve una parte acotada de la operación de su módulo (collectBaseFields). Entradas: node. | [L6582](../WorkSpace.html#L6582) |
| resolveTemplate | Resuelve una parte acotada de la operación de su módulo (resolveTemplate). Entradas: name, t. | [L6584](../WorkSpace.html#L6584) |
| resolveRule | Resuelve una parte acotada de la operación de su módulo (resolveRule). Entradas: name, t. | [L6585](../WorkSpace.html#L6585) |
| resolveTargetField | Resuelve una parte acotada de la operación de su módulo (resolveTargetField). Entradas: name, templateId, t. | [L6586](../WorkSpace.html#L6586) |
| resolveField | Resuelve una parte acotada de la operación de su módulo (resolveField). Entradas: name, t. | [L6587](../WorkSpace.html#L6587) |
| primary | Resuelve una parte acotada de la operación de su módulo (primary). | [L6596](../WorkSpace.html#L6596) |
| call | Resuelve una parte acotada de la operación de su módulo (call). Entradas: name, args, t. | [L6638](../WorkSpace.html#L6638) |
| expr | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: min. | [L6673](../WorkSpace.html#L6673) |
| drawUniversalRule | Construye el editor visual de reglas y su representación SQL de desarrollo. Entradas: host, draft, id. | [L6742](../WorkSpace.html#L6742) |
| refreshSqlView | Sincroniza el estado y los controles de la operación actual (refreshSqlView). | [L6749](../WorkSpace.html#L6749) |
| cb.onchange-2 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6775](../WorkSpace.html#L6775) |
| cb.onchange-3 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6802](../WorkSpace.html#L6802) |
| conditionParts | Resuelve una parte acotada de la operación de su módulo (conditionParts). | [L6822](../WorkSpace.html#L6822) |
| simpleAtom | Resuelve una parte acotada de la operación de su módulo (simpleAtom). Entradas: c. | [L6831](../WorkSpace.html#L6831) |
| renderConditions | Construye o actualiza los controles y la representación visible (renderConditions). | [L6840](../WorkSpace.html#L6840) |
| commit-2 | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6865](../WorkSpace.html#L6865) |
| drawRows | Construye o actualiza los controles y la representación visible (drawRows). | [L6867](../WorkSpace.html#L6867) |
| op.onchange-2 | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6871](../WorkSpace.html#L6871) |
| field.onchange | Resuelve una parte acotada de la operación de su módulo (field.onchange). | [L6875](../WorkSpace.html#L6875) |
| type.onchange-2 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6882](../WorkSpace.html#L6882) |
| valueSelect.onchange | Resuelve una parte acotada de la operación de su módulo (valueSelect.onchange). | [L6886](../WorkSpace.html#L6886) |
| input.onchange-2 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6890](../WorkSpace.html#L6890) |
| joinSelect.onchange | Resuelve una parte acotada de la operación de su módulo (joinSelect.onchange). | [L6896](../WorkSpace.html#L6896) |
| renderConditionAdvanced | Construye o actualiza los controles y la representación visible (renderConditionAdvanced). | [L6908](../WorkSpace.html#L6908) |
| renderActions | Construye o actualiza los controles y la representación visible (renderActions). | [L6922](../WorkSpace.html#L6922) |
| type.onchange-3 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6933](../WorkSpace.html#L6933) |
| templateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (templateSelect.onchange). | [L6937](../WorkSpace.html#L6937) |
| matchSelect.onchange | Resuelve valores o coincidencias para la operación actual (matchSelect.onchange). | [L6941](../WorkSpace.html#L6941) |
| fieldChoice.onchange | Resuelve una parte acotada de la operación de su módulo (fieldChoice.onchange). | [L6950](../WorkSpace.html#L6950) |
| target.onchange | Resuelve una parte acotada de la operación de su módulo (target.onchange). | [L6958](../WorkSpace.html#L6958) |
| renderInputs | Construye o actualiza los controles y la representación visible (renderInputs). | [L6987](../WorkSpace.html#L6987) |
| key.onchange | Resuelve una parte acotada de la operación de su módulo (key.onchange). | [L6992](../WorkSpace.html#L6992) |
| label.onchange | Genera una representación estable y legible del dato (label.onchange). | [L6993](../WorkSpace.html#L6993) |
| typeChoice.onchange | Resuelve una parte acotada de la operación de su módulo (typeChoice.onchange). | [L6994](../WorkSpace.html#L6994) |
| required.onchange | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L6995](../WorkSpace.html#L6995) |
| renderParameters | Construye o actualiza los controles y la representación visible (renderParameters). | [L7001](../WorkSpace.html#L7001) |
| input.onchange-3 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L7007](../WorkSpace.html#L7007) |
| renameReference | Resuelve una parte acotada de la operación de su módulo (renameReference). Entradas: node. | [L7007](../WorkSpace.html#L7007) |
| renderOutput | Construye o actualiza los controles y la representación visible (renderOutput). | [L7021](../WorkSpace.html#L7021) |
| renderDependencies | Construye o actualiza los controles y la representación visible (renderDependencies). | [L7031](../WorkSpace.html#L7031) |
| select.onchange-5 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L7036](../WorkSpace.html#L7036) |
| drawTemplateFields | Construye el editor visual de campos de una sección. Entradas: host, draft. | [L7095](../WorkSpace.html#L7095) |
| draw-4 | Actualiza la presentación del módulo desde sus datos locales. | [L7116](../WorkSpace.html#L7116) |
| name.oninput | Genera una representación estable y legible del dato (name.oninput). | [L7124](../WorkSpace.html#L7124) |
| type.onchange-4 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L7141](../WorkSpace.html#L7141) |
| role.onchange | Resuelve una parte acotada de la operación de su módulo (role.onchange). | [L7153](../WorkSpace.html#L7153) |
| required.onchange-2 | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L7163](../WorkSpace.html#L7163) |
| inTable.onchange | Resuelve una parte acotada de la operación de su módulo (inTable.onchange). | [L7171](../WorkSpace.html#L7171) |
| show.onchange | Construye o actualiza los controles y la representación visible (show.onchange). | [L7190](../WorkSpace.html#L7190) |
| options.onchange | Resuelve una parte acotada de la operación de su módulo (options.onchange). | [L7202](../WorkSpace.html#L7202) |
| classification.onchange | Resuelve una parte acotada de la operación de su módulo (classification.onchange). | [L7213](../WorkSpace.html#L7213) |
| checkbox.onchange | Comprueba condiciones y datos antes de continuar (checkbox.onchange). | [L7298](../WorkSpace.html#L7298) |
| cb.onchange-4 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L7329](../WorkSpace.html#L7329) |
| drawAdmin-2 | Construye o actualiza los controles y la representación visible (drawAdmin). | [L7338](../WorkSpace.html#L7338) |
| evento-adminCreate-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick). | [L7389](../WorkSpace.html#L7389) |
| evento-adminRename-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick). | [L7394](../WorkSpace.html#L7394) |
| wsDownload | Prepara una descarga portable de Workspace. Entradas: data, name. | [L7404](../WorkSpace.html#L7404) |
| buildBackupData-2 | Construye el backup portable con estructura, elementos, configuración e historial. | [L7417](../WorkSpace.html#L7417) |
| updateExportScopeHelp | Sincroniza el estado y los controles de la operación actual (updateExportScopeHelp). | [L7481](../WorkSpace.html#L7481) |
| wsRuleDependencies | Resuelve las dependencias transitivas de las reglas elegidas. Entradas: r. | [L7494](../WorkSpace.html#L7494) |
| walk | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7497](../WorkSpace.html#L7497) |
| wsValidateRulePackage | Comprueba estructura y referencias de un paquete de reglas. Entradas: incoming, current. | [L7506](../WorkSpace.html#L7506) |
| wsRuleExport | Exporta reglas seleccionadas junto con sus dependencias necesarias. Entradas: selectedOnly. | [L7531](../WorkSpace.html#L7531) |
| wsExport | Construye una exportación según el alcance elegido. Entradas: scope. | [L7547](../WorkSpace.html#L7547) |
| walk-2 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7596](../WorkSpace.html#L7596) |
| wsDownloadText | Prepara una descarga de texto con nombre y tipo explícitos. Entradas: content, name, mime. | [L7648](../WorkSpace.html#L7648) |
| wsExchangeRows | Obtiene los registros incluidos en el alcance de intercambio. Entradas: rows. | [L7654](../WorkSpace.html#L7654) |
| wsExchangeText | Representa registros como CSV o Markdown. Entradas: rows, format. | [L7661](../WorkSpace.html#L7661) |
| value | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L7664](../WorkSpace.html#L7664) |
| quote | Resuelve una parte acotada de la operación de su módulo (quote). Entradas: v. | [L7666](../WorkSpace.html#L7666) |
| fillCalendarEditor | Sincroniza el estado y los controles de la operación actual (fillCalendarEditor). | [L7721](../WorkSpace.html#L7721) |
| importFile.onchange | Resuelve una parte acotada de la operación de su módulo (importFile.onchange). | [L7741](../WorkSpace.html#L7741) |
| evento-openWorkspaceDefinitions-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openWorkspaceDefinitions-onclick). | [L7760](../WorkSpace.html#L7760) |
| evento-exportTemplatePackage-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick). | [L7771](../WorkSpace.html#L7771) |
| prepareLegacyImportedConfig | Adapta el catálogo anterior durante una importación explícita. Entradas: next, records. | [L7782](../WorkSpace.html#L7782) |
| add | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L7798](../WorkSpace.html#L7798) |
| wsSafeImportTree | Rechaza propiedades peligrosas y estructuras excesivas antes de importar. Entradas: x, depth. | [L7814](../WorkSpace.html#L7814) |
| validatePortableSettings | Valida las preferencias que pueden trasladarse con un paquete. Entradas: settings. | [L7824](../WorkSpace.html#L7824) |
| portableSettings | Extrae únicamente las preferencias permitidas para compartir. Entradas: config. | [L7855](../WorkSpace.html#L7855) |
| showWorkspaceImport | Presenta la revisión de la importación antes de confirmar su escritura. Entradas: data, controls, preview, status. | [L7862](../WorkSpace.html#L7862) |
| updateImportModeHelp | Sincroniza el estado y los controles de la operación actual (updateImportModeHelp). | [L7946](../WorkSpace.html#L7946) |
| drawMergePreview | Construye o actualiza los controles y la representación visible (drawMergePreview). | [L7972](../WorkSpace.html#L7972) |
| pageDraw | Resuelve una parte acotada de la operación de su módulo (pageDraw). | [L7984](../WorkSpace.html#L7984) |
| b.onclick-3 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L7987](../WorkSpace.html#L7987) |
| remap | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: x. | [L8040](../WorkSpace.html#L8040) |
| downloadBackup-2 | Prepara una copia descargable sin afirmar que se confirmó una escritura local. | [L8156](../WorkSpace.html#L8156) |
| validateImport-2 | Valida el formato de entrada antes de ofrecer su restauración. Entradas: data. | [L8163](../WorkSpace.html#L8163) |
| evento-importJson-onchange-2 | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). Entradas: e. | [L8172](../WorkSpace.html#L8172) |
| coerceImportField | Convierte valores de importación a los tipos declarados y explica la fila con error. Entradas: value, type, label, row. | [L8203](../WorkSpace.html#L8203) |
| fail-2 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message. | [L8205](../WorkSpace.html#L8205) |
| switchMainView-2 | Alterna la sección principal y administra el foco de navegación. Entradas: view. | [L8256](../WorkSpace.html#L8256) |
| applyWorkspaceSpace-2 | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). Entradas: moveFocus. | [L8274](../WorkSpace.html#L8274) |
| kindSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L8291](../WorkSpace.html#L8291) |
| loadConfig-2 | Recupera preferencias y aplica los valores compatibles con esta instalación. | [L8296](../WorkSpace.html#L8296) |
| r.onsuccess-18 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L8299](../WorkSpace.html#L8299) |
| r.onerror-18 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L8300](../WorkSpace.html#L8300) |
| evento-saveDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick). | [L8313](../WorkSpace.html#L8313) |
| evento-resetDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick). | [L8326](../WorkSpace.html#L8326) |
| restoreDefaultView-2 | Selecciona la vista inicial configurada. | [L8342](../WorkSpace.html#L8342) |
| wsRuleNeedsPreviousValue | Resuelve una parte acotada de la operación de su módulo (wsRuleNeedsPreviousValue). Entradas: expression. | [L8347](../WorkSpace.html#L8347) |
| updateRuleScopeHint | Sincroniza el estado y los controles de la operación actual (updateRuleScopeHint). | [L8380](../WorkSpace.html#L8380) |
| refreshManualRules | Sincroniza el estado y los controles de la operación actual (refreshManualRules). | [L8402](../WorkSpace.html#L8402) |
| wsExecutionLog.ontoggle | Resuelve una parte acotada de la operación de su módulo (wsExecutionLog.ontoggle). | [L8525](../WorkSpace.html#L8525) |
| wsCheckFieldCompatibility | Comprueba la compatibilidad de un cambio de tipo con los valores existentes. Entradas: template, old, rows. | [L8544](../WorkSpace.html#L8544) |
| wsPlanClassification | Prepara la reasignación de opciones de clasificación con revisión previa. Entradas: old, item, rows. | [L8579](../WorkSpace.html#L8579) |
| convert | Resuelve una parte acotada de la operación de su módulo (convert). Entradas: v. | [L8636](../WorkSpace.html#L8636) |
| el | Resuelve una parte acotada de la operación de su módulo (el). Entradas: id. | [L8684](../WorkSpace.html#L8684) |
| fresh | Resuelve una parte acotada de la operación de su módulo (fresh). | [L8687](../WorkSpace.html#L8687) |
| stamp | Resuelve una parte acotada de la operación de su módulo (stamp). Entradas: t. | [L8689](../WorkSpace.html#L8689) |
| name-2 | Genera una representación estable y legible del dato (name). Entradas: d. | [L8690](../WorkSpace.html#L8690) |
| say | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L8691](../WorkSpace.html#L8691) |
| fail-3 | Resuelve una parte acotada de la operación de su módulo (fail). | [L8692](../WorkSpace.html#L8692) |
| items | Resuelve una parte acotada de la operación de su módulo (items). | [L8697](../WorkSpace.html#L8697) |
| menu | Resuelve una parte acotada de la operación de su módulo (menu). | [L8705](../WorkSpace.html#L8705) |
| preview | Construye una vista previa sin escribir registros. | [L8712](../WorkSpace.html#L8712) |
| historyList | Resuelve una parte acotada de la operación de su módulo (historyList). | [L8718](../WorkSpace.html#L8718) |
| load | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: entry. | [L8723](../WorkSpace.html#L8723) |
| persist | Prepara o persiste el cambio correspondiente con las validaciones del módulo (persist). Entradas: force. | [L8731](../WorkSpace.html#L8731) |
| edit | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: e. | [L8759](../WorkSpace.html#L8759) |
| el-Open-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Open").onclick). | [L8769](../WorkSpace.html#L8769) |
| el-New-.onclick | Resuelve una parte acotada de la operación de su módulo (el("New").onclick). | [L8774](../WorkSpace.html#L8774) |
| list.onchange | Resuelve una parte acotada de la operación de su módulo (list.onchange). | [L8775](../WorkSpace.html#L8775) |
| el-Save-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Save").onclick). | [L8780](../WorkSpace.html#L8780) |
| el-History-.ontoggle | Resuelve una parte acotada de la operación de su módulo (el("History").ontoggle). | [L8781](../WorkSpace.html#L8781) |
| el-Restore-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Restore").onclick). | [L8783](../WorkSpace.html#L8783) |
| el-Copy-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Copy").onclick). | [L8790](../WorkSpace.html#L8790) |
| el-Download-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Download").onclick). | [L8795](../WorkSpace.html#L8795) |
| el-Remove-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Remove").onclick). | [L8801](../WorkSpace.html#L8801) |
| dialog.oncancel | Resuelve una parte acotada de la operación de su módulo (dialog.oncancel). Entradas: e. | [L8808](../WorkSpace.html#L8808) |
| el-Close-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Close").onclick). | [L8809](../WorkSpace.html#L8809) |
| dialog.onclose | Resuelve una parte acotada de la operación de su módulo (dialog.onclose). | [L8810](../WorkSpace.html#L8810) |
| id | Resuelve una parte acotada de la operación de su módulo (id). | [L8811](../WorkSpace.html#L8811) |
| saveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveText). Entradas: text. | [L8811](../WorkSpace.html#L8811) |
| globalThis.wsResultTable | Resuelve una parte acotada de la operación de su módulo (wsResultTable). Entradas: host, result. | [L8822](../WorkSpace.html#L8822) |
| el-2 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L8823](../WorkSpace.html#L8823) |
| value-2 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L8835](../WorkSpace.html#L8835) |
| draw-5 | Actualiza la presentación del módulo desde sus datos locales. | [L8838](../WorkSpace.html#L8838) |
| b.onclick-4 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8847](../WorkSpace.html#L8847) |
| b.onclick-5 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8855](../WorkSpace.html#L8855) |
| search.oninput-2 | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L8862](../WorkSpace.html#L8862) |
| prev.onclick | Resuelve una parte acotada de la operación de su módulo (prev.onclick). | [L8862](../WorkSpace.html#L8862) |
| next.onclick | Resuelve una parte acotada de la operación de su módulo (next.onclick). | [L8862](../WorkSpace.html#L8862) |

### Lectura del código público

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks | Divide código o archivos en fragmentos para análisis acotado. Entradas: html. | [L8888](../WorkSpace.html#L8888) |
| flush | Resuelve una parte acotada de la operación de su módulo (flush). | [L8908](../WorkSpace.html#L8908) |
| load-2 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: signal. | [L8922](../WorkSpace.html#L8922) |
| auditOwnSource | Excluye los bytes de dependencias incluidas y conserva las líneas para auditar el código propio sin enviar fuentes de terceros. | [L8931](../WorkSpace.html#L8931) |
| report | Resuelve una parte acotada de la operación de su módulo (report). Entradas: value, source. | [L8936](../WorkSpace.html#L8936) |
| clean | Resuelve una parte acotada de la operación de su módulo (clean). Entradas: v, n. | [L8938](../WorkSpace.html#L8938) |
| markdown-2 | Resuelve una parte acotada de la operación de su módulo (markdown). Entradas: r. | [L8945](../WorkSpace.html#L8945) |
| globalThis.wsIssueDraft | Resuelve una parte acotada de la operación de su módulo (wsIssueDraft). Entradas: title, body. | [L8956](../WorkSpace.html#L8956) |
| run-2 | Ejecuta la regla o simulación preparada con sus límites de contexto. Entradas: sql, fixture. | [L8967](../WorkSpace.html#L8967) |
| evaluate-3 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L8978](../WorkSpace.html#L8978) |
| available | Resuelve una parte acotada de la operación de su módulo (available). | [L9006](../WorkSpace.html#L9006) |
| database | Resuelve una parte acotada de la operación de su módulo (database). | [L9008](../WorkSpace.html#L9008) |
| r.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (r.onupgradeneeded). | [L9013](../WorkSpace.html#L9013) |
| r.onsuccess-19 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L9014](../WorkSpace.html#L9014) |
| db.onversionchange | Resuelve una parte acotada de la operación de su módulo (db.onversionchange). | [L9014](../WorkSpace.html#L9014) |
| r.onerror-19 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L9015](../WorkSpace.html#L9015) |
| r.onblocked | Resuelve una parte acotada de la operación de su módulo (r.onblocked). | [L9016](../WorkSpace.html#L9016) |
| id-2 | Resuelve una parte acotada de la operación de su módulo (id). Entradas: slot. | [L9020](../WorkSpace.html#L9020) |
| transaction | Resuelve una parte acotada de la operación de su módulo (transaction). Entradas: mode, fn. | [L9022](../WorkSpace.html#L9022) |
| req.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). | [L9027](../WorkSpace.html#L9027) |
| tx.oncomplete-4 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L9029](../WorkSpace.html#L9029) |
| tx.onerror-6 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L9029](../WorkSpace.html#L9029) |
| tx.onabort-5 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L9030](../WorkSpace.html#L9030) |
| aad | Resuelve una parte acotada de la operación de su módulo (aad). Entradas: slot. | [L9033](../WorkSpace.html#L9033) |
| save | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: slot, value. | [L9034](../WorkSpace.html#L9034) |
| load-3 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: slot. | [L9043](../WorkSpace.html#L9043) |
| remove | Elimina la preferencia o entrada explícitamente elegida en este módulo. Entradas: slot. | [L9051](../WorkSpace.html#L9051) |

### Planificación y validación

| Marcador | Propósito | Código |
| --- | --- | --- |
| emptyDefinitions | Resuelve una parte acotada de la operación de su módulo (emptyDefinitions). | [L9059](../WorkSpace.html#L9059) |
| allowedSettings | Resuelve una parte acotada de la operación de su módulo (allowedSettings). | [L9060](../WorkSpace.html#L9060) |
| catalog | Construye el catálogo autorizado de tipos, secciones, campos y registros. | [L9065](../WorkSpace.html#L9065) |
| searchFields | Resuelve una parte acotada de la operación de su módulo (searchFields). Entradas: obj, prefix, out. | [L9075](../WorkSpace.html#L9075) |
| context | Construye el contexto de trabajo que utilizará el planificador. Entradas: kind, ids, definitionIds. | [L9101](../WorkSpace.html#L9101) |
| compactContext | Reduce el contexto conservando identidades, tipos y estructura autorizada. Entradas: ctx. | [L9119](../WorkSpace.html#L9119) |
| describeSchema | Describe campos y formatos de las secciones sin enviar sus elementos. | [L9143](../WorkSpace.html#L9143) |
| normalize-2 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L9163](../WorkSpace.html#L9163) |
| repairProposal | Adapta formas compatibles de propuesta sin ampliar la selección autorizada. Entradas: input, context. | [L9169](../WorkSpace.html#L9169) |
| compileSql | Interpreta las reglas SQL incluidas en una propuesta. Entradas: plan. | [L9195](../WorkSpace.html#L9195) |
| settings | Resuelve una parte acotada de la operación de su módulo (settings). Entradas: next, patch. | [L9223](../WorkSpace.html#L9223) |
| checkElement | Comprueba condiciones y datos antes de continuar (checkElement). Entradas: r, pkg, rows. | [L9248](../WorkSpace.html#L9248) |
| prepare | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: plan, next, definitionChanges, permittedContext, maxOperations. | [L9269](../WorkSpace.html#L9269) |
| evaluateExpression | Resuelve una parte acotada de la operación de su módulo (evaluateExpression). Entradas: expr, record. | [L9327](../WorkSpace.html#L9327) |
| recordError | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordError). Entradas: e, source, where. | [L9331](../WorkSpace.html#L9331) |
| evaluate-4 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, depth. | [L9352](../WorkSpace.html#L9352) |
| find-2 | Busca una coincidencia en el conjunto local del módulo. Entradas: id. | [L9396](../WorkSpace.html#L9396) |
| resolve | Resuelve una parte acotada de la operación de su módulo (resolve). Entradas: id. | [L9397](../WorkSpace.html#L9397) |
| template | Resuelve una parte acotada de la operación de su módulo (template). Entradas: id. | [L9398](../WorkSpace.html#L9398) |
| setValues | Resuelve una parte acotada de la operación de su módulo (setValues). Entradas: r, values. | [L9399](../WorkSpace.html#L9399) |
| automatic | Resuelve una parte acotada de la operación de su módulo (automatic). Entradas: r, old, trigger. | [L9407](../WorkSpace.html#L9407) |
| references | Resuelve una parte acotada de la operación de su módulo (references). Entradas: value. | [L9535](../WorkSpace.html#L9535) |
| allowedSettingsFrom | Resuelve una parte acotada de la operación de su módulo (allowedSettingsFrom). Entradas: config. | [L9584](../WorkSpace.html#L9584) |
| unchanged | Resuelve una parte acotada de la operación de su módulo (unchanged). Entradas: snapshot. | [L9588](../WorkSpace.html#L9588) |
| query | Consulta registros o definiciones con los criterios del motor. Entradas: queries, permitted, simulationRows. | [L9591](../WorkSpace.html#L9591) |
| evaluate-5 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L9598](../WorkSpace.html#L9598) |
| attachDeviceKeys | Recupera y elimina claves recordadas sin una contraseña adicional; Guardar configuración conserva las nuevas. | [L9635](../WorkSpace.html#L9635) |
| loadDeviceKey | Evita que una lectura tardía reemplace otra clave que se está editando. | [L9639](../WorkSpace.html#L9639) |
| forgetDeviceKey | Elimina solo la clave del proveedor elegido y actualiza su estado sin contraseña adicional. | [L9646](../WorkSpace.html#L9646) |
| resetDeviceKeyLoad | Invalida lecturas en curso cuando cambia la sesión o el proveedor. | [L9652](../WorkSpace.html#L9652) |
| node | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L9655](../WorkSpace.html#L9655) |
| scopedDefinitions | Reúne estructura, reglas globales y dependencias de las secciones autorizadas sin incorporar elementos ajenos. | [L9656](../WorkSpace.html#L9656) |
| addDefinition | Incluye una definición y conserva sus dependencias sin duplicados ni ciclos. | [L9661](../WorkSpace.html#L9661) |
| visit | Recorre referencias declarativas a otras definiciones, nunca consulta elementos de esas secciones. | [L9663](../WorkSpace.html#L9663) |

### SQL de Workspace

| Marcador | Propósito | Código |
| --- | --- | --- |
| fields | Resuelve una parte acotada de la operación de su módulo (fields). Entradas: plan, extraFields. | [L9687](../WorkSpace.html#L9687) |
| dataExpr | Resuelve una parte acotada de la operación de su módulo (dataExpr). Entradas: value. | [L9696](../WorkSpace.html#L9696) |
| formatExpr | Genera una representación estable y legible del dato (formatExpr). Entradas: value, fs. | [L9705](../WorkSpace.html#L9705) |
| pairs | Resuelve una parte acotada de la operación de su módulo (pairs). Entradas: values, fs, mode. | [L9711](../WorkSpace.html#L9711) |
| hasLegacy | Resuelve una parte acotada de la operación de su módulo (hasLegacy). Entradas: x. | [L9716](../WorkSpace.html#L9716) |
| format | Genera la representación SQL de la propuesta o expresión interna. Entradas: input. | [L9720](../WorkSpace.html#L9720) |
| insert | Resuelve una parte acotada de la operación de su módulo (insert). Entradas: table, value. | [L9723](../WorkSpace.html#L9723) |
| parse | Interpreta texto del dialecto o formato de entrada de este módulo. Entradas: source, extraFields. | [L9807](../WorkSpace.html#L9807) |
| pos | Resuelve una parte acotada de la operación de su módulo (pos). Entradas: t. | [L9812](../WorkSpace.html#L9812) |
| is | Resuelve una parte acotada de la operación de su módulo (is). Entradas: v, at. | [L9814](../WorkSpace.html#L9814) |
| fail-4 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: m. | [L9815](../WorkSpace.html#L9815) |
| take-2 | Resuelve una parte acotada de la operación de su módulo (take). | [L9816](../WorkSpace.html#L9816) |
| need-2 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L9817](../WorkSpace.html#L9817) |
| maybe-2 | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L9818](../WorkSpace.html#L9818) |
| text | Genera una representación estable y legible del dato (text). | [L9819](../WorkSpace.html#L9819) |
| name-3 | Genera una representación estable y legible del dato (name). | [L9820](../WorkSpace.html#L9820) |
| expr-2 | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: s, fs. | [L9821](../WorkSpace.html#L9821) |
| group | Resuelve una parte acotada de la operación de su módulo (group). | [L9823](../WorkSpace.html#L9823) |
| data | Resuelve una parte acotada de la operación de su módulo (data). Entradas: s, fs. | [L9835](../WorkSpace.html#L9835) |
| add-2 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L9836](../WorkSpace.html#L9836) |
| readPairs | Resuelve valores o coincidencias para la operación actual (readPairs). Entradas: fs, mode. | [L9837](../WorkSpace.html#L9837) |
| takeValue | Resuelve una parte acotada de la operación de su módulo (takeValue). Entradas: s. | [L9855](../WorkSpace.html#L9855) |
| display | Representa un valor para lectura sin ejecutar su contenido. Entradas: value. | [L10007](../WorkSpace.html#L10007) |

### Importación

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks-2 | Divide código o archivos en fragmentos para análisis acotado. Entradas: file, progress. | [L10022](../WorkSpace.html#L10022) |
| jsonTokens | Lee tokens JSON por partes con límites de tamaño. Entradas: file, progress. | [L10031](../WorkSpace.html#L10031) |
| walkJSON | Recorre un archivo JSON local sin convertirlo en una interfaz de edición. Entradas: file, emit, progress. | [L10051](../WorkSpace.html#L10051) |
| take-3 | Resuelve una parte acotada de la operación de su módulo (take). | [L10054](../WorkSpace.html#L10054) |
| need-3 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: t. | [L10057](../WorkSpace.html#L10057) |
| value-3 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: path, capture. | [L10058](../WorkSpace.html#L10058) |
| lines | Resuelve una parte acotada de la operación de su módulo (lines). Entradas: file, progress. | [L10093](../WorkSpace.html#L10093) |
| walkCSV | Recorre registros CSV conservando comillas y saltos válidos. Entradas: file, emit, progress. | [L10103](../WorkSpace.html#L10103) |
| finish | Resuelve una parte acotada de la operación de su módulo (finish). | [L10106](../WorkSpace.html#L10106) |
| walkMD | Extrae registros del formato Markdown admitido. Entradas: file, emit, progress. | [L10132](../WorkSpace.html#L10132) |
| walk-3 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: file, emit, progress. | [L10146](../WorkSpace.html#L10146) |
| sampleValue | Resuelve una parte acotada de la operación de su módulo (sampleValue). Entradas: v, depth. | [L10154](../WorkSpace.html#L10154) |
| scan | Analiza el archivo local y registra las colecciones que se pueden importar. Entradas: file, progress. | [L10162](../WorkSpace.html#L10162) |
| rows | Recorre las filas de la colección elegida del archivo local. Entradas: state, datasetId, visit, progress. | [L10189](../WorkSpace.html#L10189) |
| emit | Resuelve una parte acotada de la operación de su módulo (emit). Entradas: id, path, index, row. | [L10192](../WorkSpace.html#L10192) |
| coerce | Interpreta o adapta datos conservando los límites del motor (coerce). Entradas: value, field, row. | [L10199](../WorkSpace.html#L10199) |
| preview-2 | Construye una vista previa sin escribir registros. Entradas: planImports, state, progress, plan. | [L10218](../WorkSpace.html#L10218) |
| evaluate-6 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: e. | [L10235](../WorkSpace.html#L10235) |
| expand | Convierte el mapeo revisado en operaciones locales de importación. Entradas: plan, preview, context. | [L10261](../WorkSpace.html#L10261) |
| normalize-3 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L10282](../WorkSpace.html#L10282) |
| describe | Resuelve una parte acotada de la operación de su módulo (describe). Entradas: state. | [L10319](../WorkSpace.html#L10319) |
| sample | Resuelve una parte acotada de la operación de su módulo (sample). Entradas: state, id. | [L10326](../WorkSpace.html#L10326) |
| wsOpenIssue | Prepara un formulario de reporte para que la persona lo revise en GitHub. Entradas: initialTitle, initialBody. | [L10337](../WorkSpace.html#L10337) |
| field | Resuelve una parte acotada de la operación de su módulo (field). Entradas: name, tag. | [L10342](../WorkSpace.html#L10342) |
| update-2 | Actualiza el registro elegido conservando identidad e historial. | [L10347](../WorkSpace.html#L10347) |
| close.onclick | Resuelve una parte acotada de la operación de su módulo (close.onclick). | [L10348](../WorkSpace.html#L10348) |
| d.onclose | Resuelve una parte acotada de la operación de su módulo (d.onclose). | [L10349](../WorkSpace.html#L10349) |

### Asistente de IA

| Marcador | Propósito | Código |
| --- | --- | --- |
| node-2 | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L10356](../WorkSpace.html#L10356) |
| button | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, label, fn. | [L10361](../WorkSpace.html#L10361) |
| label | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L10365](../WorkSpace.html#L10365) |
| select | Resuelve una parte acotada de la operación de su módulo (select). Entradas: items. | [L10368](../WorkSpace.html#L10368) |
| input | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L10375](../WorkSpace.html#L10375) |
| area | Resuelve una parte acotada de la operación de su módulo (area). Entradas: rows. | [L10376](../WorkSpace.html#L10376) |
| openConnectionSettings | Abre Configuración sin descartar la solicitud ni su propuesta pendiente. | [L10395](../WorkSpace.html#L10395) |
| showKeyState | Construye o actualiza los controles y la representación visible (showKeyState). | [L10408](../WorkSpace.html#L10408) |
| remember | Resuelve una parte acotada de la operación de su módulo (remember). Entradas: id, secret. | [L10411](../WorkSpace.html#L10411) |
| selectAudit | Selecciona el fragmento público de código que se compartirá para una auditoría. | [L10432](../WorkSpace.html#L10432) |
| loadAudit | Recupera el código del repositorio público y conserva su revisión de origen. | [L10440](../WorkSpace.html#L10440) |
| auditEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (auditEnabled.onchange). | [L10453](../WorkSpace.html#L10453) |
| showAuditReport | Presenta hallazgos y permite documentarlos después de revisarlos. Entradas: report. | [L10458](../WorkSpace.html#L10458) |
| refreshSqlContext | Sincroniza el catálogo SQL para IA con su vista previa visual. | [L10521](../WorkSpace.html#L10521) |
| memoryEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (memoryEnabled.onchange). | [L10536](../WorkSpace.html#L10536) |
| importContext | Resuelve una parte acotada de la operación de su módulo (importContext). Entradas: base. | [L10548](../WorkSpace.html#L10548) |
| syncImportContext | Sincroniza el estado y los controles de la operación actual (syncImportContext). | [L10560](../WorkSpace.html#L10560) |
| drawSourceSchema | Construye o actualiza los controles y la representación visible (drawSourceSchema). | [L10565](../WorkSpace.html#L10565) |
| progressText | Resuelve una parte acotada de la operación de su módulo (progressText). Entradas: seq, phase. | [L10574](../WorkSpace.html#L10574) |
| loadSource | Analiza localmente un archivo antes de ofrecer datos a la IA. Entradas: file. | [L10583](../WorkSpace.html#L10583) |
| sourceFile.onchange | Resuelve una parte acotada de la operación de su módulo (sourceFile.onchange). | [L10601](../WorkSpace.html#L10601) |
| datasetSelect.onchange | Resuelve una parte acotada de la operación de su módulo (datasetSelect.onchange). | [L10602](../WorkSpace.html#L10602) |
| allowSettings.onchange | Resuelve una parte acotada de la operación de su módulo (allowSettings.onchange). | [L10606](../WorkSpace.html#L10606) |
| registerRecordAliases | Resuelve nombres de referencia sin exponer ni editar identidades protegidas. | [L10626](../WorkSpace.html#L10626) |
| register | Conecta una acción con su editor o recorrido de navegación (register). Entradas: r, prefix. | [L10628](../WorkSpace.html#L10628) |
| replaceSqlReferences | Sustituye referencias exactas dentro de literales SQL. Entradas: sql, replacements. | [L10642](../WorkSpace.html#L10642) |
| refreshPlanSql | Genera SQL desde el estado interno de la propuesta para su edición técnica. | [L10651](../WorkSpace.html#L10651) |
| commitPlanSql | Interpreta los cambios del editor SQL y actualiza la propuesta pendiente. | [L10660](../WorkSpace.html#L10660) |
| planSql.oninput | Resuelve una parte acotada de la operación de su módulo (planSql.oninput). | [L10666](../WorkSpace.html#L10666) |
| planFile.onchange | Resuelve una parte acotada de la operación de su módulo (planFile.onchange). | [L10671](../WorkSpace.html#L10671) |
| drawImportRows | Presenta filas de importación con selección y paginación. | [L10698](../WorkSpace.html#L10698) |
| updateCount | Sincroniza el estado y los controles de la operación actual (updateCount). | [L10706](../WorkSpace.html#L10706) |
| cb.onchange-5 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L10714](../WorkSpace.html#L10714) |
| prepareImport | Construye la revisión de filas antes de aplicar una importación propuesta. Entradas: plan. | [L10726](../WorkSpace.html#L10726) |
| prepareSqlRequest | Recupera el pedido para una nueva propuesta sin enviar ni ampliar su alcance. | [L10743](../WorkSpace.html#L10743) |
| runQueries | Ejecuta consultas locales de solo lectura sobre el alcance autorizado. | [L10749](../WorkSpace.html#L10749) |
| syncAuditMode | Ajusta los controles visibles y el contexto cuando se audita código público. | [L10761](../WorkSpace.html#L10761) |
| allowSettingsPlaceholder | Resuelve una parte acotada de la operación de su módulo (allowSettingsPlaceholder). | [L10770](../WorkSpace.html#L10770) |
| journalWrite | Resuelve una parte acotada de la operación de su módulo (journalWrite). Entradas: id, patch. | [L10778](../WorkSpace.html#L10778) |
| hideInternalIds | Resuelve una parte acotada de la operación de su módulo (hideInternalIds). Entradas: s. | [L10781](../WorkSpace.html#L10781) |
| say-2 | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L10782](../WorkSpace.html#L10782) |
| showDiagnostic | Construye o actualiza los controles y la representación visible (showDiagnostic). | [L10783](../WorkSpace.html#L10783) |
| describeFailure | Resuelve una parte acotada de la operación de su módulo (describeFailure). Entradas: response, stage, model, apiKey. | [L10788](../WorkSpace.html#L10788) |
| invalidate | Resuelve una parte acotada de la operación de su módulo (invalidate). | [L10807](../WorkSpace.html#L10807) |
| syncProposalControls | Impide validar un borrador vacío y conserva bloqueada la aprobación hasta la vista previa. | [L10813](../WorkSpace.html#L10813) |
| invalidateConsent | Resuelve una parte acotada de la operación de su módulo (invalidateConsent). | [L10815](../WorkSpace.html#L10815) |
| defaults | Resuelve una parte acotada de la operación de su módulo (defaults). | [L10816](../WorkSpace.html#L10816) |
| provider.onchange | Resuelve una parte acotada de la operación de su módulo (provider.onchange). | [L10828](../WorkSpace.html#L10828) |
| request.onsuccess-3 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L10831](../WorkSpace.html#L10831) |
| modelChoice.onchange | Resuelve una parte acotada de la operación de su módulo (modelChoice.onchange). | [L10838](../WorkSpace.html#L10838) |
| updateContext | Reconstruye el contexto autorizado de la IA y descarta consentimientos anteriores. | [L10867](../WorkSpace.html#L10867) |
| normalizeSearch | Interpreta o adapta datos conservando los límites del motor (normalizeSearch). Entradas: s. | [L10911](../WorkSpace.html#L10911) |
| pickerMatches | Filtra por el tipo, la sección, el campo y el texto visibles, sin ampliar la selección. | [L10912](../WorkSpace.html#L10912) |
| renderPicker | Presenta la lista paginada de registros disponibles para compartir. | [L10918](../WorkSpace.html#L10918) |
| cb.onchange-6 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L10943](../WorkSpace.html#L10943) |
| updatePickerStatus | Cuenta elementos y definiciones seleccionados sin ampliar su alcance. Entradas: count, pages. | [L10952](../WorkSpace.html#L10952) |
| pickerSearch.oninput | Resuelve una parte acotada de la operación de su módulo (pickerSearch.oninput). | [L10962](../WorkSpace.html#L10962) |
| fieldSelect.onchange | Resuelve una parte acotada de la operación de su módulo (fieldSelect.onchange). | [L10965](../WorkSpace.html#L10965) |
| allDefs.onchange | Resuelve una parte acotada de la operación de su módulo (allDefs.onchange). | [L10966](../WorkSpace.html#L10966) |
| pickerTemplateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (pickerTemplateSelect.onchange). | [L10972](../WorkSpace.html#L10972) |
| contextChoice.onchange | Resuelve una parte acotada de la operación de su módulo (contextChoice.onchange). | [L10978](../WorkSpace.html#L10978) |
| drawSqlEditors | Sincroniza las propuestas SQL con sus controles visuales de revisión. | [L11009](../WorkSpace.html#L11009) |
| sync-2 | Sincroniza el estado y los controles de la operación actual (sync). | [L11023](../WorkSpace.html#L11023) |
| sync-3 | Sincroniza el estado y los controles de la operación actual (sync). | [L11042](../WorkSpace.html#L11042) |
| sql.oninput | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L11052](../WorkSpace.html#L11052) |
| retryDelay | Espera entre reintentos de una solicitud y respeta su cancelación. Entradas: attempt, signal. | [L11066](../WorkSpace.html#L11066) |
| cancel | Resuelve una parte acotada de la operación de su módulo (cancel). | [L11070](../WorkSpace.html#L11070) |
| availableModels | Consulta modelos disponibles solo después de un envío autorizado. Entradas: gemini, apiKey, signal. | [L11076](../WorkSpace.html#L11076) |
| generate | Envía una solicitud autorizada al proveedor y valida la respuesta SQL recibida. | [L11119](../WorkSpace.html#L11119) |
| prepareDefinitions | Combina parches de definiciones con los datos existentes y valida el resultado. Entradas: pkg. | [L11329](../WorkSpace.html#L11329) |
| prepare-2 | Prepara y valida la operación de este módulo antes de permitir su confirmación. | [L11391](../WorkSpace.html#L11391) |
| previewNames | Construye el mapa de nombres visibles usado para explicar los cambios. Entradas: changes, config. | [L11409](../WorkSpace.html#L11409) |
| add-3 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: id, label. | [L11412](../WorkSpace.html#L11412) |
| valueText | Presenta valores de la revisión con nombres visibles y sin metadatos internos. Entradas: v, names. | [L11423](../WorkSpace.html#L11423) |
| displayReference | Resuelve una parte acotada de la operación de su módulo (displayReference). Entradas: v, names. | [L11432](../WorkSpace.html#L11432) |
| renderChanges | Presenta el resumen o detalle de una propuesta antes de su aprobación. Entradas: changes, nextConfig, detailed. | [L11436](../WorkSpace.html#L11436) |
| show-3 | Construye o actualiza los controles y la representación visible (show). Entradas: v. | [L11442](../WorkSpace.html#L11442) |
| draw-6 | Actualiza la presentación del módulo desde sus datos locales. | [L11484](../WorkSpace.html#L11484) |
| approval.onchange | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L11568](../WorkSpace.html#L11568) |
| close | Resuelve una parte acotada de la operación de su módulo (close). | [L11571](../WorkSpace.html#L11571) |
| saveAiConfiguration | Guarda preferencias y claves pendientes en su almacén seguro sin enviarlas al proveedor. | [L11598](../WorkSpace.html#L11598) |
| fileStore | Resuelve una parte acotada de la operación de su módulo (fileStore). Entradas: mode, operation. | [L11622](../WorkSpace.html#L11622) |
| request.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (request.onupgradeneeded). | [L11626](../WorkSpace.html#L11626) |
| request.onsuccess-4 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11627](../WorkSpace.html#L11627) |
| request.onerror-2 | Resuelve una parte acotada de la operación de su módulo (request.onerror). | [L11628](../WorkSpace.html#L11628) |
| request.onblocked | Resuelve una parte acotada de la operación de su módulo (request.onblocked). | [L11629](../WorkSpace.html#L11629) |
| request.onsuccess-5 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11635](../WorkSpace.html#L11635) |
| tx.oncomplete-5 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L11636](../WorkSpace.html#L11636) |
| tx.onabort-7 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11637](../WorkSpace.html#L11637) |
| refreshDraftFiles | Recupera adjuntos locales del borrador y actualiza su lista. | [L11640](../WorkSpace.html#L11640) |
| draftFile.onchange | Resuelve una parte acotada de la operación de su módulo (draftFile.onchange). | [L11661](../WorkSpace.html#L11661) |
| refreshAiAttachments | Ofrece los adjuntos locales al importador del asistente. | [L11678](../WorkSpace.html#L11678) |
| attachedChoice.onchange | Resuelve una parte acotada de la operación de su módulo (attachedChoice.onchange). | [L11686](../WorkSpace.html#L11686) |
| openComposer | Abre el compositor conservando el borrador correspondiente. Entradas: from, importMode, scope, command. | [L11690](../WorkSpace.html#L11690) |
| globalThis.wsOpenAiSettings | Conecta una acción con su editor o recorrido de navegación (wsOpenAiSettings). | [L11704](../WorkSpace.html#L11704) |
| chatKey | Resuelve una parte acotada de la operación de su módulo (chatKey). | [L11710](../WorkSpace.html#L11710) |
| rememberChat | Conserva el intercambio autorizado de la conversación actual. Entradas: question, answer. | [L11711](../WorkSpace.html#L11711) |
| globalThis.wsOpenChat | Conecta una acción con su editor o recorrido de navegación (wsOpenChat). Entradas: text, id, from. | [L11716](../WorkSpace.html#L11716) |
| setRequestMode | Configura los controles del asistente para el tipo de consulta elegido. Entradas: mode. | [L11728](../WorkSpace.html#L11728) |
| requestMode.onchange | Resuelve una parte acotada de la operación de su módulo (requestMode.onchange). | [L11734](../WorkSpace.html#L11734) |
| commandForm.onsubmit | Resuelve una parte acotada de la operación de su módulo (commandForm.onsubmit). Entradas: e. | [L11737](../WorkSpace.html#L11737) |
| mainAi.onclick | Resuelve una parte acotada de la operación de su módulo (mainAi.onclick). | [L11778](../WorkSpace.html#L11778) |
| document.getElementById-wsSaveCommand-.onclick | Resuelve una parte acotada de la operación de su módulo (document.getElementById("wsSaveCommand").onclick). | [L11780](../WorkSpace.html#L11780) |
| draftAi.onclick | Resuelve una parte acotada de la operación de su módulo (draftAi.onclick). | [L11784](../WorkSpace.html#L11784) |
| shortcut.onclick | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L11798](../WorkSpace.html#L11798) |

### Base común y combinación de sincronización

| Marcador | Propósito | Código |
| --- | --- | --- |
| stableSyncValue | Compara valores por contenido sin depender del orden de las propiedades. | [L11811](../WorkSpace.html#L11811) |
| syncModel | Separa datos replicados, metadatos de exportación y preferencias propias del dispositivo. | [L11813](../WorkSpace.html#L11813) |
| mergeSyncSnapshots | Detecta edición contra eliminación y cambios contradictorios sin elegir un ganador por fecha. | [L11820](../WorkSpace.html#L11820) |
| mergeSyncValue | Combina propiedades distintas; conserva el conflicto cuando ambas copias editaron el mismo valor. | [L11826](../WorkSpace.html#L11826) |
| mergeSyncCollection | Mantiene identidades y reconoce eliminaciones a partir de la copia común. | [L11834](../WorkSpace.html#L11834) |
| equalSyncSnapshots | Ignora fecha/manual de exportación y orden de filas al identificar la misma copia. | [L11850](../WorkSpace.html#L11850) |
| compactSyncBaseline | Guarda la base común del dispositivo sin duplicar manuales ni metadatos efímeros. | [L11852](../WorkSpace.html#L11852) |

### Paquetes de backup y reglas

| Marcador | Propósito | Código |
| --- | --- | --- |
| recoveryBytes | Valida una clave de recuperación aleatoria de 256 bits, sin derivarla de la identificación pública. | [L11866](../WorkSpace.html#L11866) |
| drainPackageStream | Lee un flujo con un máximo descomprimido y rechaza archivos excesivos antes de importarlos. | [L11868](../WorkSpace.html#L11868) |
| packageReady | Recupera preferencias del dispositivo y su clave recordada, fuera de los registros y exportaciones. | [L11873](../WorkSpace.html#L11873) |
| encodePackage | Serializa la misma instantánea validable del motor en JSON compatible o en un paquete propio opcionalmente cifrado. | [L11875](../WorkSpace.html#L11875) |
| decodePackage | Reconoce versiones, autentica el cifrado cuando corresponde y devuelve datos para la revisión normal de importación. | [L11887](../WorkSpace.html#L11887) |
| configurePackages | Guarda las preferencias generales y la clave opcional en almacenes separados; espera la sincronización que esté en curso. | [L11904](../WorkSpace.html#L11904) |

### Integraciones

| Marcador | Propósito | Código |
| --- | --- | --- |
| el-3 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L11921](../WorkSpace.html#L11921) |
| button-2 | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, text, fn. | [L11922](../WorkSpace.html#L11922) |
| b.onclick-9 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L11922](../WorkSpace.html#L11922) |
| label-2 | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L11923](../WorkSpace.html#L11923) |
| input-2 | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L11924](../WorkSpace.html#L11924) |
| read-2 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: k. | [L11925](../WorkSpace.html#L11925) |
| r.onsuccess-21 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L11925](../WorkSpace.html#L11925) |
| r.onerror-21 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L11925](../WorkSpace.html#L11925) |
| write-2 | Resuelve una parte acotada de la operación de su módulo (write). Entradas: k, v. | [L11926](../WorkSpace.html#L11926) |
| tx.onerror-9 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L11926](../WorkSpace.html#L11926) |
| tx.onabort-8 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11926](../WorkSpace.html#L11926) |
| native | Resuelve una parte acotada de la operación de su módulo (native). | [L11927](../WorkSpace.html#L11927) |
| fillTemplates | Actualiza las opciones de secciones disponibles. | [L11935](../WorkSpace.html#L11935) |
| fillFields | Actualiza las opciones de campos de la sección elegida. | [L11942](../WorkSpace.html#L11942) |
| showRules | Presenta reglas de avisos con sus campos y fechas. | [L11945](../WorkSpace.html#L11945) |
| permission | Resuelve una parte acotada de la operación de su módulo (permission). | [L11951](../WorkSpace.html#L11951) |
| scheduleNow | Resuelve una parte acotada de la operación de su módulo (scheduleNow). | [L11956](../WorkSpace.html#L11956) |
| schedule | Programa avisos nativos después de revisar sus permisos. | [L11980](../WorkSpace.html#L11980) |
| scheduleUpload | Programa el próximo intento de sincronización con la aplicación abierta. | [L12014](../WorkSpace.html#L12014) |
| setStatus | Comunica el resultado Dropbox al estado accesible común sin exportar secretos. | [L12016](../WorkSpace.html#L12016) |
| markDirty | Conserva cambios pendientes hasta que Dropbox confirme el guardado. | [L12018](../WorkSpace.html#L12018) |
| connected | Actualiza el estado local después de autorizar una conexión. | [L12021](../WorkSpace.html#L12021) |
| rememberDropbox | Guarda la conexión autorizada fuera de las exportaciones. | [L12027](../WorkSpace.html#L12027) |
| loadBrowserDropbox | Recupera la conexión guardada en este perfil de navegador. | [L12048](../WorkSpace.html#L12048) |
| b64 | Resuelve una parte acotada de la operación de su módulo (b64). Entradas: a. | [L12062](../WorkSpace.html#L12062) |
| url64 | Resuelve una parte acotada de la operación de su módulo (url64). Entradas: a. | [L12063](../WorkSpace.html#L12063) |
| tokenRequest | Solicita tokens al proveedor usando el flujo configurado. Entradas: params. | [L12064](../WorkSpace.html#L12064) |
| access | Obtiene o renueva el token de acceso autorizado de Dropbox. | [L12071](../WorkSpace.html#L12071) |
| api | Ejecuta una llamada a Dropbox usando la conexión de esta instalación. Entradas: route, body, content. | [L12080](../WorkSpace.html#L12080) |
| dropboxFailure | Clasifica el error de Dropbox sin mostrar el cuerpo ni los tokens de la petición. | [L12081](../WorkSpace.html#L12081) |
| saveDropboxConfiguration | Integra preferencias, clave pública y conexión con Guardar configuración. | [L12106](../WorkSpace.html#L12106) |
| revKey | Resuelve una parte acotada de la operación de su módulo (revKey). | [L12115](../WorkSpace.html#L12115) |
| send | Escribe el backup autorizado en Dropbox respetando la revisión conocida. | [L12116](../WorkSpace.html#L12116) |
| queuedSend | Coordina la cola de sincronización sin duplicar escrituras. | [L12162](../WorkSpace.html#L12162) |
| pendingDropboxAuth | Conserva temporalmente PKCE fuera del backup para completar el permiso aunque la app se recargue. | [L12164](../WorkSpace.html#L12164) |
| clearDropboxAuth | Elimina únicamente el intento temporal de conexión al completarlo o desconectar. | [L12172](../WorkSpace.html#L12172) |
| authorizedDropboxSession | Valida la nueva autorización antes de sustituir una conexión ya recordada. | [L12192](../WorkSpace.html#L12192) |
| completeConnection | Completa el código OAuth al guardar la configuración y conserva la conexión autorizada. | [L12198](../WorkSpace.html#L12198) |
| finishRedirect | Completa la autorización de Dropbox y valida el retorno esperado. | [L12211](../WorkSpace.html#L12211) |
| downloadDropbox | Usa la descarga normal y un enlace temporal oficial si el cliente rechaza ese transporte. | [L12229](../WorkSpace.html#L12229) |
| reviewDropbox | Descarga con GET y vincula la revisión solamente tras importar o elegir reemplazarla. | [L12242](../WorkSpace.html#L12242) |
| wsTransaction-2 | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: opciones. | [L12268](../WorkSpace.html#L12268) |
| synchronize | Ejecuta una sincronización explícita con control de conflictos. | [L12300](../WorkSpace.html#L12300) |
| setStorageMode | Persiste si el dispositivo usa solo local, Dropbox manual o automático. Entradas: mode. | [L12307](../WorkSpace.html#L12307) |
| setSyncSettings | Persiste el destino y la automatización independientemente del perfil y de los datos portables. | [L12312](../WorkSpace.html#L12312) |
| setPackageFormat | Cambia de archivo remoto cuando la cola está libre, conservando revisiones y copias del formato anterior. | [L12321](../WorkSpace.html#L12321) |
| evento-saveBackup-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick). | [L12329](../WorkSpace.html#L12329) |
| retry | Revisa cambios con la app abierta sin ignorar conflictos ni solicitar permisos automáticamente. | [L12330](../WorkSpace.html#L12330) |

### Aprendizaje

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12369](../WorkSpace.html#L12369) |
| create | Crea el registro de este módulo con identidad nueva. Entradas: question, conversationScope. | [L12375](../WorkSpace.html#L12375) |
| update-3 | Actualiza el registro elegido conservando identidad e historial. Entradas: id, patch. | [L12405](../WorkSpace.html#L12405) |
| markdownResults | Resuelve una parte acotada de la operación de su módulo (markdownResults). Entradas: results. | [L12414](../WorkSpace.html#L12414) |
| cell | Resuelve una parte acotada de la operación de su módulo (cell). Entradas: v. | [L12416](../WorkSpace.html#L12416) |
| responseMarkdown | Prepara una respuesta legible para el historial de la solicitud. Entradas: summary, plan, results. | [L12426](../WorkSpace.html#L12426) |
| examples | Selecciona ejemplos aprobados y pertinentes del historial local. Entradas: question, scope. | [L12439](../WorkSpace.html#L12439) |
| words | Resuelve una parte acotada de la operación de su módulo (words). Entradas: s. | [L12441](../WorkSpace.html#L12441) |
| dataset | Exporta ejemplos realmente aplicados para un entrenamiento posterior. | [L12448](../WorkSpace.html#L12448) |
| suggestions | Convierte hallazgos revisados en registros pendientes de mejoras. Entradas: report. | [L12453](../WorkSpace.html#L12453) |
| changes | Obtiene los valores anteriores y posteriores que documentan una aplicación. Entradas: items. | [L12467](../WorkSpace.html#L12467) |
| values | Resuelve una parte acotada de la operación de su módulo (values). Entradas: r. | [L12474](../WorkSpace.html#L12474) |

### Consultas locales

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12486](../WorkSpace.html#L12486) |
| stem | Resuelve una parte acotada de la operación de su módulo (stem). Entradas: w. | [L12487](../WorkSpace.html#L12487) |
| words-2 | Resuelve una parte acotada de la operación de su módulo (words). Entradas: v. | [L12488](../WorkSpace.html#L12488) |
| terms | Resuelve una parte acotada de la operación de su módulo (terms). Entradas: v. | [L12489](../WorkSpace.html#L12489) |
| overlaps | Resuelve una parte acotada de la operación de su módulo (overlaps). Entradas: a, b. | [L12490](../WorkSpace.html#L12490) |
| matchTemplate | Resuelve valores o coincidencias para la operación actual (matchTemplate). Entradas: text. | [L12491](../WorkSpace.html#L12491) |
| read-3 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12502](../WorkSpace.html#L12502) |
| draw-7 | Actualiza la presentación del módulo desde sus datos locales. Entradas: host, result. | [L12544](../WorkSpace.html#L12544) |
| wsImportedElementPlan | Reconcilia identidades entrantes sin confundir copias ni códigos colisionados. Entradas: incoming, existing. | [L12561](../WorkSpace.html#L12561) |
| content | Resuelve una parte acotada de la operación de su módulo (content). Entradas: x. | [L12588](../WorkSpace.html#L12588) |
| wsMergeImportedElements | Combina elementos importados conservando la identidad y referencias locales. Entradas: incoming, existing. | [L12597](../WorkSpace.html#L12597) |
| ai.onclick | Resuelve una parte acotada de la operación de su módulo (ai.onclick). | [L12641](../WorkSpace.html#L12641) |
| b.onclick-10 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12645](../WorkSpace.html#L12645) |

### Consultas y navegación por código

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm-2 | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12663](../WorkSpace.html#L12663) |
| all | Resuelve una parte acotada de la operación de su módulo (all). | [L12666](../WorkSpace.html#L12666) |
| find-3 | Busca una coincidencia en el conjunto local del módulo. Entradas: code. | [L12668](../WorkSpace.html#L12668) |
| searchTerm | Resuelve una parte acotada de la operación de su módulo (searchTerm). Entradas: text. | [L12671](../WorkSpace.html#L12671) |
| freeSearch | Resuelve una parte acotada de la operación de su módulo (freeSearch). Entradas: text. | [L12675](../WorkSpace.html#L12675) |
| read-4 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12681](../WorkSpace.html#L12681) |
| open | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12701](../WorkSpace.html#L12701) |
| navigate | Conecta una acción con su editor o recorrido de navegación (navigate). Entradas: code, mode. | [L12703](../WorkSpace.html#L12703) |
| changeRequest | Resuelve una parte acotada de la operación de su módulo (changeRequest). Entradas: text. | [L12727](../WorkSpace.html#L12727) |
| actionRequest | Resuelve una parte acotada de la operación de su módulo (actionRequest). Entradas: text. | [L12732](../WorkSpace.html#L12732) |

### Solicitudes de IA y borradores

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial-2 | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12756](../WorkSpace.html#L12756) |
| ensure | Comprueba condiciones y datos antes de continuar (ensure). | [L12758](../WorkSpace.html#L12758) |
| create-2 | Crea el registro de este módulo con identidad nueva. Entradas: text, request. | [L12769](../WorkSpace.html#L12769) |
| update-4 | Actualiza el registro elegido conservando identidad e historial. Entradas: ids, status, response. | [L12785](../WorkSpace.html#L12785) |
| response | Conserva una respuesta vinculada a su solicitud de origen. Entradas: id, markdown. | [L12802](../WorkSpace.html#L12802) |
| message | Resuelve una parte acotada de la operación de su módulo (message). Entradas: text. | [L12804](../WorkSpace.html#L12804) |
| save-2 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: request. | [L12806](../WorkSpace.html#L12806) |
| openSection | Conecta una acción con su editor o recorrido de navegación (openSection). | [L12812](../WorkSpace.html#L12812) |
| selected | Resuelve valores o coincidencias para la operación actual (selected). | [L12819](../WorkSpace.html#L12819) |
| searchSection | Resuelve una parte acotada de la operación de su módulo (searchSection). Entradas: text. | [L12821](../WorkSpace.html#L12821) |
| open-2 | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12832](../WorkSpace.html#L12832) |
| install | Conecta una acción con su editor o recorrido de navegación (install). | [L12834](../WorkSpace.html#L12834) |
| evento-wsSaveCommand-onclick | Resuelve una parte acotada de la operación de su módulo (evento-wsSaveCommand-onclick). | [L12839](../WorkSpace.html#L12839) |
| send.onclick | Resuelve una parte acotada de la operación de su módulo (send.onclick). | [L12841](../WorkSpace.html#L12841) |
| saveRequest.onclick | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveRequest.onclick). | [L12843](../WorkSpace.html#L12843) |
| form.onsubmit | Resuelve una parte acotada de la operación de su módulo (form.onsubmit). Entradas: e. | [L12845](../WorkSpace.html#L12845) |
| view.onchange | Resuelve una parte acotada de la operación de su módulo (view.onchange). | [L12861](../WorkSpace.html#L12861) |
| b.onclick-11 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12864](../WorkSpace.html#L12864) |
| sendOne.onclick | Resuelve una parte acotada de la operación de su módulo (sendOne.onclick). | [L12867](../WorkSpace.html#L12867) |
| wsMatchesBaseView-2 | Aplica los filtros principales de la sección a un elemento. Entradas: r. | [L12874](../WorkSpace.html#L12874) |
| shortcut.onclick-2 | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L12879](../WorkSpace.html#L12879) |
| recover.onclick | Resuelve una parte acotada de la operación de su módulo (recover.onclick). | [L12883](../WorkSpace.html#L12883) |
| refresh | Sincroniza los controles con el estado vigente del módulo. | [L12889](../WorkSpace.html#L12889) |

### Edición local y conciliación de identidades

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsDefinitionView | Expone metadatos de una definición como campos de consulta y edición. Entradas: record. | [L12912](../WorkSpace.html#L12912) |
| wsReconcileImportData | Reconcilia alias de origen durante una importación validada. Entradas: input. | [L12918](../WorkSpace.html#L12918) |
| remap-2 | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: value. | [L12938](../WorkSpace.html#L12938) |
| wsResolveDefinition | Resuelve la identidad inequívoca de una definición existente. Entradas: reference, pkg. | [L12961](../WorkSpace.html#L12961) |
| wsExpandDefinitionBatches | Aplica criterios de lote a definiciones respetando la selección autorizada. Entradas: input, context. | [L12967](../WorkSpace.html#L12967) |
| evaluate-7 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: value, record. | [L12975](../WorkSpace.html#L12975) |
| edit-2 | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: source, op. | [L12979](../WorkSpace.html#L12979) |
| wsChangeSummary | Resume las cantidades, tipos y acciones de los cambios preparados. Entradas: host, changes, config. | [L13021](../WorkSpace.html#L13021) |
| prepare-3 | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: sql. | [L13043](../WorkSpace.html#L13043) |
| apply | Sincroniza el estado y los controles de la operación actual (apply). Entradas: result. | [L13052](../WorkSpace.html#L13052) |
| wsRuleChangeNotice | Informa la activación pendiente sin confundir guardar una definición con ejecutar sus acciones. | [L13059](../WorkSpace.html#L13059) |
| findSqlRecord | Resuelve un registro guardado por su código o identidad, conservando el tipo solicitado. | [L13066](../WorkSpace.html#L13066) |
| statementSqlRecord | Genera una actualización del registro guardado con valores SQL y referencias protegidas por el motor. | [L13073](../WorkSpace.html#L13073) |
| ruleActivationSql | Prepara la habilitación explícita como operación separada de la edición de lógica. | [L13085](../WorkSpace.html#L13085) |
| ruleManualSql | Prepara la aplicación revisada a la única sección de una regla sin habilitar eventos automáticos. | [L13087](../WorkSpace.html#L13087) |
| evento-closeConfig-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick). | [L13094](../WorkSpace.html#L13094) |
| approval.onchange-2 | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L13121](../WorkSpace.html#L13121) |
| sql.oninput-2 | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L13122](../WorkSpace.html#L13122) |
| visibility | Resuelve una parte acotada de la operación de su módulo (visibility). | [L13140](../WorkSpace.html#L13140) |
| open.onclick | Conecta una acción con su editor o recorrido de navegación (open.onclick). | [L13142](../WorkSpace.html#L13142) |
| wsOpenRecordSql | Abre el mismo editor SQL para elementos, secciones, campos, reglas, clasificaciones y tipos. | [L13147](../WorkSpace.html#L13147) |

### Modos de uso y contexto SQL

| Marcador | Propósito | Código |
| --- | --- | --- |
| q | Resuelve una parte acotada de la operación de su módulo (q). Entradas: v. | [L13170](../WorkSpace.html#L13170) |
| n | Resuelve una parte acotada de la operación de su módulo (n). Entradas: v. | [L13171](../WorkSpace.html#L13171) |
| data-2 | Resuelve una parte acotada de la operación de su módulo (data). Entradas: v. | [L13172](../WorkSpace.html#L13172) |
| render-3 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. Entradas: ctx. | [L13192](../WorkSpace.html#L13192) |
| prompt | Compone instrucciones y contexto SQL para una solicitud autorizada de IA. Entradas: ctx, objective, chat. | [L13227](../WorkSpace.html#L13227) |
| globalThis.wsSaveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (wsSaveText). Entradas: content, name, mime. | [L13233](../WorkSpace.html#L13233) |
| localStatus | Anuncia también desde el botón principal los resultados y errores del archivo local. | [L13245](../WorkSpace.html#L13245) |
| native-2 | Resuelve una parte acotada de la operación de su módulo (native). | [L13249](../WorkSpace.html#L13249) |
| canRemember | Resuelve una parte acotada de la operación de su módulo (canRemember). | [L13250](../WorkSpace.html#L13250) |
| pref | Resuelve una parte acotada de la operación de su módulo (pref). Entradas: key. | [L13251](../WorkSpace.html#L13251) |
| r.onsuccess-22 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L13251](../WorkSpace.html#L13251) |
| r.onerror-22 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L13251](../WorkSpace.html#L13251) |
| put | Resuelve una parte acotada de la operación de su módulo (put). Entradas: key, value. | [L13252](../WorkSpace.html#L13252) |
| tx.oncomplete-6 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L13255](../WorkSpace.html#L13255) |
| tx.onerror-10 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L13255](../WorkSpace.html#L13255) |
| render-4 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L13257](../WorkSpace.html#L13257) |
| recordSaved | Registra fecha y destino solo después de una escritura confirmada. Entradas: name, method. | [L13281](../WorkSpace.html#L13281) |
| save-3 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. | [L13289](../WorkSpace.html#L13289) |
| forget | Olvida el destino recordado sin borrar el archivo ni la fecha de guardado. | [L13334](../WorkSpace.html#L13334) |
| bind | Asocia los controles de backup con su estado y las opciones de destino. Entradas: button, status. | [L13341](../WorkSpace.html#L13341) |
| button.onclick | Resuelve una parte acotada de la operación de su módulo (button.onclick). | [L13349](../WorkSpace.html#L13349) |
| switchBackupFormat | Recupera el archivo recordado de cada formato sin borrar el destino anterior ni sus fechas. | [L13353](../WorkSpace.html#L13353) |
| lastSaved | Resuelve una parte acotada de la operación de su módulo (lastSaved). | [L13355](../WorkSpace.html#L13355) |
| fileName | Resuelve una parte acotada de la operación de su módulo (fileName). | [L13355](../WorkSpace.html#L13355) |
| syncPreference | Lee o escribe estado de este dispositivo fuera del backup portable. | [L13362](../WorkSpace.html#L13362) |
| persistSyncState | Serializa las preferencias para no reemplazar un resultado nuevo con uno anterior. | [L13364](../WorkSpace.html#L13364) |
| renderSyncStatus | Mantiene el estado y las fechas disponibles también fuera de Configuración. | [L13366](../WorkSpace.html#L13366) |
| reportSyncStatus | Registra el último resultado y actualiza la región viva sin mover el foco. | [L13374](../WorkSpace.html#L13374) |
| markLocalPending | Conserva la marca de cambios hasta un guardado local confirmado. | [L13376](../WorkSpace.html#L13376) |
| synchronizationSnapshot | Compara datos reales sin incluir fechas de exportación ni secretos de conexión. | [L13378](../WorkSpace.html#L13378) |
| synchronizeDestinations | Guarda cada destino elegido y comunica éxito parcial, cancelación o conflicto por separado. | [L13381](../WorkSpace.html#L13381) |
| scheduleSynchronization | Programa solo destinos disponibles y no abre selectores ni reintenta conflictos en bucle. | [L13404](../WorkSpace.html#L13404) |
| checkSynchronization | Detecta cambios de sesiones o configuración que no pasaron por una edición de elementos. | [L13411](../WorkSpace.html#L13411) |
| globalThis.wsDatabaseBrowser | Resuelve una parte acotada de la operación de su módulo (wsDatabaseBrowser). Entradas: host, sql. | [L13421](../WorkSpace.html#L13421) |
| add-4 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: name, count, fields, query. | [L13428](../WorkSpace.html#L13428) |
| prepareNewSqlRecord | Genera una instrucción INSERT editable sin escribir ni asignar identidades de registros existentes. | [L13438](../WorkSpace.html#L13438) |
| listSqlRecords | Busca entre los registros de un tipo sin imponer el límite de las consultas de ejemplo. | [L13450](../WorkSpace.html#L13450) |
| loadConfig-3 | Migra modos anteriores a Básico/Desarrollador sin cambiar los registros ni las conexiones. | [L13459](../WorkSpace.html#L13459) |
| current | Resuelve el modo actual conservando compatibilidad con preferencias previas. | [L13481](../WorkSpace.html#L13481) |
| profile | Resuelve el modo Básico o Desarrollador y conserva la compatibilidad de lectura anterior. | [L13483](../WorkSpace.html#L13483) |
| refresh-2 | Sincroniza los controles con el estado vigente del módulo. | [L13485](../WorkSpace.html#L13485) |
| setExperience | Persiste el modo Básico o Desarrollador sin cambiar los registros ni las conexiones. Entradas: nextProfile, developer. | [L13498](../WorkSpace.html#L13498) |
| mode.onchange | Resuelve una parte acotada de la operación de su módulo (mode.onchange). | [L13505](../WorkSpace.html#L13505) |
| usageProfile.onchange | Resuelve una parte acotada de la operación de su módulo (usageProfile.onchange). | [L13506](../WorkSpace.html#L13506) |
| interfaceMode.onchange | Resuelve una parte acotada de la operación de su módulo (interfaceMode.onchange). | [L13507](../WorkSpace.html#L13507) |
| storage.onchange | Resuelve una parte acotada de la operación de su módulo (storage.onchange). | [L13508](../WorkSpace.html#L13508) |
| skip.onclick | Resuelve una parte acotada de la operación de su módulo (skip.onclick). Entradas: e. | [L13511](../WorkSpace.html#L13511) |

### Configuración organizada

| Marcador | Propósito | Código |
| --- | --- | --- |
| settingsGroup | Crea una región con un encabezado al que se puede saltar con teclado o lector de pantalla. | [L13537](../WorkSpace.html#L13537) |
| settingsSubsection | Ajusta la jerarquía de los encabezados al conservar un bloque dentro de su apartado. | [L13543](../WorkSpace.html#L13543) |
| refreshSettingsTools | Mantiene visibles las opciones avanzadas solo cuando el modo de desarrollo está habilitado. | [L13576](../WorkSpace.html#L13576) |

### Lectura y exportación de documentos

| Marcador | Propósito | Código |
| --- | --- | --- |
| documentLibraries | Carga una vez las copias incluidas de PDF.js y jsPDF; nunca descarga código ni documentos de una CDN. | [L13592](../WorkSpace.html#L13592) |
| pdfPageLines | Ordena el texto por línea y posición, preservando separaciones entre columnas sin inventar campos de un informe. | [L13599](../WorkSpace.html#L13599) |
| pdfToMarkdown | Extrae la capa textual de todas las páginas admitidas, con controles de tamaño y aviso explícito cuando haría falta OCR. | [L13601](../WorkSpace.html#L13601) |
| markdownToPdf | Genera texto seleccionable, títulos, listas y tablas paginadas con una fuente Unicode incluida. | [L13610](../WorkSpace.html#L13610) |
| pdfTextBlock | Compone líneas completas y añade páginas sin recortar el texto. | [L13617](../WorkSpace.html#L13617) |
| pdfReadableText | Conserva texto alternativo y destino de enlaces en un fragmento inerte, sin cargar imágenes ni otros recursos. | [L13620](../WorkSpace.html#L13620) |
| drawDocumentBlock | Conserva el orden de lectura del Markdown y representa imágenes por su texto alternativo, sin solicitudes externas. | [L13622](../WorkSpace.html#L13622) |
| saveDocumentBytes | Usa el selector nativo o una descarga binaria conservando exactamente los bytes del PDF. | [L13639](../WorkSpace.html#L13639) |
| importPdfDraft | Conserva el borrador anterior y crea otro solo cuando la extracción PDF completa termina correctamente. | [L13657](../WorkSpace.html#L13657) |
| exportNativeRules | Envuelve las reglas y sus dependencias en el formato propio conservando la selección y validación existentes. | [L13671](../WorkSpace.html#L13671) |
