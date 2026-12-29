# Mapa del código de WorkSpace

Motor 1.5.1-work.2, build 38. Comentarios verificados: 40 HTML, 143 CSS y 1.352 JavaScript, 1.535 en total; todos con KWComment. Buscá KWComment WS:FUNCION para navegar funciones o KWComment WS:MODULO para bloques. Índice regenerado desde comentarios sintácticos; 1017 funciones/manejadores y 17 módulos de auditoría. Los callbacks breves se describen en la función contenedora. Las implementaciones históricas se conservan y las asignaciones posteriores determinan el comportamiento vigente.

## Módulos

| Marcador | Propósito | Código |
| --- | --- | --- |
| rules | Motor de reglas | [L2961](../WorkSpace.html#L2961) |
| storage | Persistencia local | [L3995](../WorkSpace.html#L3995) |
| rule-sql | SQL de reglas | [L6524](../WorkSpace.html#L6524) |
| audit | Lectura del código público | [L8818](../WorkSpace.html#L8818) |
| plan | Planificación y validación | [L9003](../WorkSpace.html#L9003) |
| sql | SQL de Workspace | [L9625](../WorkSpace.html#L9625) |
| import | Importación | [L9937](../WorkSpace.html#L9937) |
| assistant | Asistente de IA | [L10272](../WorkSpace.html#L10272) |
| sync-merge | Base común y combinación de sincronización | [L11726](../WorkSpace.html#L11726) |
| integrations | Integraciones | [L11778](../WorkSpace.html#L11778) |
| learning | Aprendizaje | [L12196](../WorkSpace.html#L12196) |
| commands | Consultas locales | [L12335](../WorkSpace.html#L12335) |
| natural | Consultas y navegación por código | [L12512](../WorkSpace.html#L12512) |
| requests | Solicitudes de IA y borradores | [L12596](../WorkSpace.html#L12596) |
| database | Edición local y conciliación de identidades | [L12763](../WorkSpace.html#L12763) |
| experience | Modos de uso y contexto SQL | [L13018](../WorkSpace.html#L13018) |
| settings | Configuración organizada | [L13368](../WorkSpace.html#L13368) |

## Funciones y manejadores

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
| tx.oncomplete-3 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L4037](../WorkSpace.html#L4037) |
| tx.onerror-5 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L4041](../WorkSpace.html#L4041) |
| tx.onabort-4 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L4042](../WorkSpace.html#L4042) |
| prepareElement | Prepara un elemento y valida sus campos antes de escribirlo. Entradas: item, old, . | [L4046](../WorkSpace.html#L4046) |
| kindSelect.onchange | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L4125](../WorkSpace.html#L4125) |
| wsDisplayFields | Resuelve una parte acotada de la operación de su módulo (wsDisplayFields). | [L4204](../WorkSpace.html#L4204) |
| wsRecordFields | Obtiene los campos visibles o editables del tipo de registro actual. Entradas: context. | [L4210](../WorkSpace.html#L4210) |
| wsValue | Lee un campo del registro según su ruta y tipo. Entradas: r, f. | [L4229](../WorkSpace.html#L4229) |
| wsSet | Asigna un campo usando el adaptador del tipo de registro. Entradas: r, f, v. | [L4233](../WorkSpace.html#L4233) |
| wsRows | Obtiene los elementos o definiciones de la sección y tipo activos. | [L4240](../WorkSpace.html#L4240) |
| wsOptions | Resuelve opciones declaradas o derivadas de una clasificación. Entradas: f, id. | [L4255](../WorkSpace.html#L4255) |
| wsRelationName | Obtiene el nombre visible de un registro relacionado. Entradas: r. | [L4259](../WorkSpace.html#L4259) |
| wsRelationText | Construye el texto usado para buscar una relación. Entradas: r. | [L4266](../WorkSpace.html#L4266) |
| wsRelationPicker | Construye el buscador visual de relaciones sin exigir identidades técnicas. Entradas: label, initial, . | [L4275](../WorkSpace.html#L4275) |
| storeSelection | Resuelve una parte acotada de la operación de su módulo (storeSelection). | [L4291](../WorkSpace.html#L4291) |
| draw-2 | Actualiza la presentación del módulo desde sus datos locales. | [L4296](../WorkSpace.html#L4296) |
| host.wsSetSelection | Resuelve una parte acotada de la operación de su módulo (host.wsSetSelection). Entradas: values, reset. | [L4331](../WorkSpace.html#L4331) |
| search.oninput | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L4337](../WorkSpace.html#L4337) |
| fold.ontoggle | Resuelve una parte acotada de la operación de su módulo (fold.ontoggle). | [L4338](../WorkSpace.html#L4338) |
| wsDataExpression | Representa datos literales como expresiones del dialecto SQL interno. Entradas: value. | [L4342](../WorkSpace.html#L4342) |
| wsReadableValue | Presenta listas y propiedades como texto legible, sin exigir editar JSON. Entradas: value. | [L4348](../WorkSpace.html#L4348) |
| wsStructuredEditor | Construye controles visuales recursivos para listas, propiedades y valores tipados. Entradas: host, initial, onChange, name, rootType. | [L4356](../WorkSpace.html#L4356) |
| changed-2 | Publica el valor validado del editor visual a su borrador. | [L4360](../WorkSpace.html#L4360) |
| part | Construye un valor o fragmento del editor recursivo y su lectura tipada. Entradas: container, current, label, depth, fixedType. | [L4361](../WorkSpace.html#L4361) |
| paint | Reconstruye los controles del borrador actual sin escribir en la base. Entradas: next. | [L4368](../WorkSpace.html#L4368) |
| getter | Resuelve valores o coincidencias para la operación actual (getter). | [L4371](../WorkSpace.html#L4371) |
| getter-2 | Resuelve valores o coincidencias para la operación actual (getter). | [L4374](../WorkSpace.html#L4374) |
| append | Agrega un control de valor o propiedad al grupo visual correspondiente. Entradas: key, item. | [L4375](../WorkSpace.html#L4375) |
| getter-3 | Resuelve valores o coincidencias para la operación actual (getter). | [L4388](../WorkSpace.html#L4388) |
| getter-4 | Resuelve valores o coincidencias para la operación actual (getter). | [L4389](../WorkSpace.html#L4389) |
| getter-5 | Resuelve valores o coincidencias para la operación actual (getter). | [L4394](../WorkSpace.html#L4394) |
| type.onchange | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L4397](../WorkSpace.html#L4397) |
| draw-3 | Actualiza la presentación del módulo desde sus datos locales. | [L4400](../WorkSpace.html#L4400) |
| host.wsGetValue | Resuelve una parte acotada de la operación de su módulo (host.wsGetValue). | [L4402](../WorkSpace.html#L4402) |
| host.wsSetValue | Resuelve una parte acotada de la operación de su módulo (host.wsSetValue). Entradas: v. | [L4403](../WorkSpace.html#L4403) |
| wsControl | Construye el control visual adecuado para el tipo de campo. Entradas: f, value, id, blank. | [L4406](../WorkSpace.html#L4406) |
| wsReadControl | Lee y valida el valor tipado de un control visual. Entradas: node, f. | [L4502](../WorkSpace.html#L4502) |
| wsReadInputs | Aplica los valores de los controles al borrador del registro. Entradas: host, item, fields. | [L4537](../WorkSpace.html#L4537) |
| ownRelationId | Resuelve una parte acotada de la operación de su módulo (ownRelationId). | [L4567](../WorkSpace.html#L4567) |
| change | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4571](../WorkSpace.html#L4571) |
| change-2 | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4576](../WorkSpace.html#L4576) |
| wsRelationRows | Recupera los registros que pueden mostrarse como relaciones. | [L4595](../WorkSpace.html#L4595) |
| wsDrawRelations | Actualiza los controles visuales de relaciones del editor. | [L4602](../WorkSpace.html#L4602) |
| wsValidateRelations | Rechaza relaciones propias y ciclos de parentesco. Entradas: item, rows. | [L4609](../WorkSpace.html#L4609) |
| wsReviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsReviewButton.onclick). | [L4640](../WorkSpace.html#L4640) |
| openWsElement-3 | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element. | [L4658](../WorkSpace.html#L4658) |
| updateFieldChoices | Sincroniza el estado y los controles de la operación actual (updateFieldChoices). | [L4744](../WorkSpace.html#L4744) |
| evento-newTask-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick). | [L4812](../WorkSpace.html#L4812) |
| evento-wsElementCancel-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick). | [L4821](../WorkSpace.html#L4821) |
| evento-wsElementForm-onsubmit-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). Entradas: e. | [L4825](../WorkSpace.html#L4825) |
| syncDefinitionAdapters | Actualiza adaptadores de secciones y campos desde las definiciones validadas. Entradas: config. | [L4947](../WorkSpace.html#L4947) |
| applyQuickEdit-2 | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). Entradas: task, field, value. | [L5003](../WorkSpace.html#L5003) |
| wsText | Obtiene la representación breve de un valor para tablas y filtros. Entradas: v, f. | [L5028](../WorkSpace.html#L5028) |
| wsRelatedRecordLink | Construye un enlace accesible al registro relacionado. Entradas: record, label. | [L5041](../WorkSpace.html#L5041) |
| wsRenderValue | Presenta un campo respetando tipo, formato y referencias disponibles. Entradas: host, r, f. | [L5048](../WorkSpace.html#L5048) |
| name | Genera una representación estable y legible del dato (name). Entradas: value. | [L5054](../WorkSpace.html#L5054) |
| wsChangeCycle | Calcula el cambio de ciclo y conserva las propiedades que no se editan. Entradas: old, target, . | [L5101](../WorkSpace.html#L5101) |
| wsSyncAutomaticCycles | Actualiza ciclos locales solo en los registros configurados para ese comportamiento. | [L5116](../WorkSpace.html#L5116) |
| wsDeadlineField | Resuelve una parte acotada de la operación de su módulo (wsDeadlineField). Entradas: id. | [L5131](../WorkSpace.html#L5131) |
| wsDeadlineTimestamp | Resuelve fecha, hora y zona de un vencimiento. Entradas: value, type. | [L5137](../WorkSpace.html#L5137) |
| wsTemporalState | Clasifica el estado temporal de un elemento para vistas y filtros. Entradas: record, now. | [L5152](../WorkSpace.html#L5152) |
| taskDueAlerts-2 | Calcula avisos de vencimiento sin modificar los elementos. Entradas: records, now. | [L5179](../WorkSpace.html#L5179) |
| matchesDueFilter-2 | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). Entradas: record, value, now. | [L5189](../WorkSpace.html#L5189) |
| wsMatchesBaseView | Aplica los filtros principales de la sección a un elemento. Entradas: record. | [L5194](../WorkSpace.html#L5194) |
| publishTaskAlerts-2 | Anuncia los avisos que corresponden a los registros consultados. Entradas: records, now. | [L5207](../WorkSpace.html#L5207) |
| wsUpdateDueFilterCounts | Actualiza los contadores de vencimiento con los mismos filtros de la tabla. Entradas: records, now. | [L5235](../WorkSpace.html#L5235) |
| upgradeOperationalDefinitions | Resuelve una parte acotada de la operación de su módulo (upgradeOperationalDefinitions). Entradas: config. | [L5253](../WorkSpace.html#L5253) |
| wsNormalizeFilterAliases | Interpreta o adapta datos conservando los límites del motor (wsNormalizeFilterAliases). Entradas: fields, filters. | [L5263](../WorkSpace.html#L5263) |
| wsBulkFields | Resuelve una parte acotada de la operación de su módulo (wsBulkFields). | [L5281](../WorkSpace.html#L5281) |
| wsBuildBulkField | Construye un control tipado para una modificación por lote. Entradas: field, templateId. | [L5288](../WorkSpace.html#L5288) |
| showHint | Construye o actualiza los controles y la representación visible (showHint). Entradas: text. | [L5301](../WorkSpace.html#L5301) |
| reset | Resuelve una parte acotada de la operación de su módulo (reset). | [L5303](../WorkSpace.html#L5303) |
| wsReadBulkField | Interpreta la opción elegida sin confundir no cambiar, cero, falso y vacío. Entradas: wrap, field. | [L5330](../WorkSpace.html#L5330) |
| wsRefreshTransfer | Actualiza destinos y opciones de copia o movimiento. | [L5359](../WorkSpace.html#L5359) |
| wsSourceKeys | Resuelve una parte acotada de la operación de su módulo (wsSourceKeys). Entradas: data. | [L5370](../WorkSpace.html#L5370) |
| visit-2 | Resuelve una parte acotada de la operación de su módulo (visit). Entradas: n. | [L5372](../WorkSpace.html#L5372) |
| wsCheckDestinationRule | Comprueba compatibilidad entre la regla y la sección de destino. Entradas: data, template. | [L5385](../WorkSpace.html#L5385) |
| wsNextFieldKey | Genera una clave de campo que no colisiona con las existentes. Entradas: pkg, base. | [L5390](../WorkSpace.html#L5390) |
| wsTransferSelection | Prepara copias o movimientos del conjunto seleccionado conservando referencias. Entradas: mode, targetId, explicitRows. | [L5396](../WorkSpace.html#L5396) |
| wsTransferAction | Resuelve una parte acotada de la operación de su módulo (wsTransferAction). Entradas: mode, target. | [L5480](../WorkSpace.html#L5480) |
| wsFilterData | Obtiene el valor de un campo para los filtros universales. | [L5492](../WorkSpace.html#L5492) |
| wsMatchesFilters | Evalúa las condiciones de filtro configuradas para la vista. Entradas: r. | [L5496](../WorkSpace.html#L5496) |
| syncTemplateControls-2 | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). Entradas: force. | [L5518](../WorkSpace.html#L5518) |
| check.onchange-2 | Comprueba condiciones y datos antes de continuar (check.onchange). | [L5581](../WorkSpace.html#L5581) |
| x.onchange-2 | Resuelve una parte acotada de la operación de su módulo (x.onchange). | [L5595](../WorkSpace.html#L5595) |
| update | Actualiza el registro elegido conservando identidad e historial. | [L5648](../WorkSpace.html#L5648) |
| captureCurrentView-2 | Captura columnas, filtros y orden de la vista actual. | [L5671](../WorkSpace.html#L5671) |
| restoreTemplateView-2 | Recupera la vista guardada de la sección. Entradas: id. | [L5680](../WorkSpace.html#L5680) |
| evento-clearFilters-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick). | [L5703](../WorkSpace.html#L5703) |
| wsAppendRecordContent | Agrega el contenido del registro a su presentación detallada. Entradas: host, record, fields. | [L5736](../WorkSpace.html#L5736) |
| wsUpdateEditorPreview | Actualiza la vista previa del borrador sin guardarlo. | [L5782](../WorkSpace.html#L5782) |
| wsPreviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsPreviewButton.onclick). | [L5795](../WorkSpace.html#L5795) |
| wsDetail | Construye el detalle de un registro con sus campos e historial. Entradas: r, fields, key. | [L5803](../WorkSpace.html#L5803) |
| wsMoveRecord | Prepara y valida el movimiento de un registro a otra sección. Entradas: key, direction. | [L5872](../WorkSpace.html#L5872) |
| getKey | Resuelve valores o coincidencias para la operación actual (getKey). Entradas: record. | [L5876](../WorkSpace.html#L5876) |
| render-2 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L5902](../WorkSpace.html#L5902) |
| moveUp.onclick | Resuelve una parte acotada de la operación de su módulo (moveUp.onclick). | [L6000](../WorkSpace.html#L6000) |
| moveDown.onclick | Resuelve una parte acotada de la operación de su módulo (moveDown.onclick). | [L6001](../WorkSpace.html#L6001) |
| evento-taskList-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). Entradas: e. | [L6021](../WorkSpace.html#L6021) |
| evento-applyBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick). | [L6090](../WorkSpace.html#L6090) |
| wsArchive | Archiva o restaura un registro y mantiene su historial. Entradas: restore. | [L6137](../WorkSpace.html#L6137) |
| evento-archiveBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick). | [L6171](../WorkSpace.html#L6171) |
| evento-restoreBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick). | [L6172](../WorkSpace.html#L6172) |
| evento-deleteBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick). | [L6175](../WorkSpace.html#L6175) |
| wsRefreshCycleChoices | Sincroniza el estado y los controles de la operación actual (wsRefreshCycleChoices). | [L6230](../WorkSpace.html#L6230) |
| evento-migrateBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick). | [L6243](../WorkSpace.html#L6243) |
| wsLabeled | Asocia un texto visible con su control de formulario. Entradas: host, label, node. | [L6257](../WorkSpace.html#L6257) |
| wsSelect | Construye una lista de opciones con el valor seleccionado. Entradas: choices, value. | [L6264](../WorkSpace.html#L6264) |
| wsExpressionEditor | Edita expresiones declarativas mediante tablas y controles visuales. Entradas: host, initial, onChange, fields, label. | [L6275](../WorkSpace.html#L6275) |
| ruleChoices | Resuelve una parte acotada de la operación de su módulo (ruleChoices). | [L6286](../WorkSpace.html#L6286) |
| publish | Propaga el borrador visual y vuelve a dibujar su representación. | [L6287](../WorkSpace.html#L6287) |
| rowFor | Construye una fila con encabezado, valor y acciones para una expresión. Entradas: name, depth. | [L6289](../WorkSpace.html#L6289) |
| addExpression | Agrega recursivamente una expresión y sus argumentos al editor visual. Entradas: x, replace, name, depth. | [L6294](../WorkSpace.html#L6294) |
| own-2 | Resuelve una parte acotada de la operación de su módulo (own). Entradas: key. | [L6298](../WorkSpace.html#L6298) |
| set | Resuelve una parte acotada de la operación de su módulo (set). Entradas: next. | [L6302](../WorkSpace.html#L6302) |
| modeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (modeSelect.onchange). | [L6303](../WorkSpace.html#L6303) |
| mutate | Resuelve una parte acotada de la operación de su módulo (mutate). Entradas: fn. | [L6310](../WorkSpace.html#L6310) |
| op.onchange | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6327](../WorkSpace.html#L6327) |
| select.onchange | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6334](../WorkSpace.html#L6334) |
| input.onchange | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6336](../WorkSpace.html#L6336) |
| select.onchange-2 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6340](../WorkSpace.html#L6340) |
| select.onchange-3 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6342](../WorkSpace.html#L6342) |
| select.onchange-4 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6345](../WorkSpace.html#L6345) |
| keyInput.onchange | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6349](../WorkSpace.html#L6349) |
| keyInput.onchange-2 | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6358](../WorkSpace.html#L6358) |
| typeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6370](../WorkSpace.html#L6370) |
| commit | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6375](../WorkSpace.html#L6375) |
| typeSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6376](../WorkSpace.html#L6376) |
| cells.value.lastElementChild.onchange | Resuelve una parte acotada de la operación de su módulo (cells.value.lastElementChild.onchange). | [L6381](../WorkSpace.html#L6381) |
| paint-2 | Reconstruye los controles del borrador actual sin escribir en la base. | [L6386](../WorkSpace.html#L6386) |
| wsSqlQuoteText | Escapa un literal de texto del SQL interno. Entradas: value. | [L6391](../WorkSpace.html#L6391) |
| wsSqlQuoteName | Escapa un nombre de campo del SQL interno. Entradas: value. | [L6395](../WorkSpace.html#L6395) |
| wsSqlFieldName | Resuelve una etiqueta visible de campo sin introducir ambigüedad. Entradas: key, fields. | [L6399](../WorkSpace.html#L6399) |
| wsSqlTemplateName | Obtiene el nombre inequívoco de una sección para mostrar SQL. Entradas: id. | [L6407](../WorkSpace.html#L6407) |
| wsSqlRuleName | Obtiene el nombre inequívoco de una regla para mostrar SQL. Entradas: id. | [L6412](../WorkSpace.html#L6412) |
| wsSqlSnake | Resuelve una parte acotada de la operación de su módulo (wsSqlSnake). Entradas: name. | [L6419](../WorkSpace.html#L6419) |
| wsSqlFormatExpr | Representa una expresión declarativa mediante el dialecto SQL interno. Entradas: x, fields. | [L6423](../WorkSpace.html#L6423) |
| v-2 | Resuelve una parte acotada de la operación de su módulo (v). Entradas: i. | [L6445](../WorkSpace.html#L6445) |
| wsSqlFormatRule | Genera SQL a partir de la configuración visual de una regla. Entradas: draft, fields. | [L6463](../WorkSpace.html#L6463) |
| wsSqlTokenize | Divide SQL en tokens con posición para informar errores de sintaxis. Entradas: source. | [L6493](../WorkSpace.html#L6493) |
| push | Resuelve una parte acotada de la operación de su módulo (push). Entradas: type, value, startLine, startCol. | [L6496](../WorkSpace.html#L6496) |

### SQL de reglas

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsSqlParse | Interpreta el dialecto SQL de reglas y produce una definición validable. Entradas: source, base, fields, sandbox. | [L6525](../WorkSpace.html#L6525) |
| peek | Resuelve una parte acotada de la operación de su módulo (peek). Entradas: v. | [L6528](../WorkSpace.html#L6528) |
| take | Resuelve una parte acotada de la operación de su módulo (take). | [L6529](../WorkSpace.html#L6529) |
| fail | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message, t. | [L6530](../WorkSpace.html#L6530) |
| need | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L6531](../WorkSpace.html#L6531) |
| maybe | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L6532](../WorkSpace.html#L6532) |
| collectBaseFields | Resuelve una parte acotada de la operación de su módulo (collectBaseFields). Entradas: node. | [L6534](../WorkSpace.html#L6534) |
| resolveTemplate | Resuelve una parte acotada de la operación de su módulo (resolveTemplate). Entradas: name, t. | [L6536](../WorkSpace.html#L6536) |
| resolveRule | Resuelve una parte acotada de la operación de su módulo (resolveRule). Entradas: name, t. | [L6537](../WorkSpace.html#L6537) |
| resolveTargetField | Resuelve una parte acotada de la operación de su módulo (resolveTargetField). Entradas: name, templateId, t. | [L6538](../WorkSpace.html#L6538) |
| resolveField | Resuelve una parte acotada de la operación de su módulo (resolveField). Entradas: name, t. | [L6539](../WorkSpace.html#L6539) |
| primary | Resuelve una parte acotada de la operación de su módulo (primary). | [L6548](../WorkSpace.html#L6548) |
| call | Resuelve una parte acotada de la operación de su módulo (call). Entradas: name, args, t. | [L6590](../WorkSpace.html#L6590) |
| expr | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: min. | [L6625](../WorkSpace.html#L6625) |
| drawUniversalRule | Construye el editor visual de reglas y su representación SQL de desarrollo. Entradas: host, draft, id. | [L6694](../WorkSpace.html#L6694) |
| refreshSqlView | Sincroniza el estado y los controles de la operación actual (refreshSqlView). | [L6701](../WorkSpace.html#L6701) |
| cb.onchange-2 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6727](../WorkSpace.html#L6727) |
| cb.onchange-3 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6754](../WorkSpace.html#L6754) |
| conditionParts | Resuelve una parte acotada de la operación de su módulo (conditionParts). | [L6774](../WorkSpace.html#L6774) |
| simpleAtom | Resuelve una parte acotada de la operación de su módulo (simpleAtom). Entradas: c. | [L6783](../WorkSpace.html#L6783) |
| renderConditions | Construye o actualiza los controles y la representación visible (renderConditions). | [L6792](../WorkSpace.html#L6792) |
| commit-2 | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6817](../WorkSpace.html#L6817) |
| drawRows | Construye o actualiza los controles y la representación visible (drawRows). | [L6819](../WorkSpace.html#L6819) |
| op.onchange-2 | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6823](../WorkSpace.html#L6823) |
| field.onchange | Resuelve una parte acotada de la operación de su módulo (field.onchange). | [L6827](../WorkSpace.html#L6827) |
| type.onchange-2 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6834](../WorkSpace.html#L6834) |
| valueSelect.onchange | Resuelve una parte acotada de la operación de su módulo (valueSelect.onchange). | [L6838](../WorkSpace.html#L6838) |
| input.onchange-2 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6842](../WorkSpace.html#L6842) |
| joinSelect.onchange | Resuelve una parte acotada de la operación de su módulo (joinSelect.onchange). | [L6848](../WorkSpace.html#L6848) |
| renderConditionAdvanced | Construye o actualiza los controles y la representación visible (renderConditionAdvanced). | [L6860](../WorkSpace.html#L6860) |
| renderActions | Construye o actualiza los controles y la representación visible (renderActions). | [L6874](../WorkSpace.html#L6874) |
| type.onchange-3 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6885](../WorkSpace.html#L6885) |
| templateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (templateSelect.onchange). | [L6889](../WorkSpace.html#L6889) |
| matchSelect.onchange | Resuelve valores o coincidencias para la operación actual (matchSelect.onchange). | [L6893](../WorkSpace.html#L6893) |
| fieldChoice.onchange | Resuelve una parte acotada de la operación de su módulo (fieldChoice.onchange). | [L6902](../WorkSpace.html#L6902) |
| target.onchange | Resuelve una parte acotada de la operación de su módulo (target.onchange). | [L6910](../WorkSpace.html#L6910) |
| renderInputs | Construye o actualiza los controles y la representación visible (renderInputs). | [L6939](../WorkSpace.html#L6939) |
| key.onchange | Resuelve una parte acotada de la operación de su módulo (key.onchange). | [L6944](../WorkSpace.html#L6944) |
| label.onchange | Genera una representación estable y legible del dato (label.onchange). | [L6945](../WorkSpace.html#L6945) |
| typeChoice.onchange | Resuelve una parte acotada de la operación de su módulo (typeChoice.onchange). | [L6946](../WorkSpace.html#L6946) |
| required.onchange | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L6947](../WorkSpace.html#L6947) |
| renderParameters | Construye o actualiza los controles y la representación visible (renderParameters). | [L6953](../WorkSpace.html#L6953) |
| input.onchange-3 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6959](../WorkSpace.html#L6959) |
| renameReference | Resuelve una parte acotada de la operación de su módulo (renameReference). Entradas: node. | [L6959](../WorkSpace.html#L6959) |
| renderOutput | Construye o actualiza los controles y la representación visible (renderOutput). | [L6973](../WorkSpace.html#L6973) |
| renderDependencies | Construye o actualiza los controles y la representación visible (renderDependencies). | [L6983](../WorkSpace.html#L6983) |
| select.onchange-5 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6988](../WorkSpace.html#L6988) |
| drawTemplateFields | Construye el editor visual de campos de una sección. Entradas: host, draft. | [L7047](../WorkSpace.html#L7047) |
| draw-4 | Actualiza la presentación del módulo desde sus datos locales. | [L7068](../WorkSpace.html#L7068) |
| name.oninput | Genera una representación estable y legible del dato (name.oninput). | [L7076](../WorkSpace.html#L7076) |
| type.onchange-4 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L7093](../WorkSpace.html#L7093) |
| role.onchange | Resuelve una parte acotada de la operación de su módulo (role.onchange). | [L7105](../WorkSpace.html#L7105) |
| required.onchange-2 | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L7115](../WorkSpace.html#L7115) |
| inTable.onchange | Resuelve una parte acotada de la operación de su módulo (inTable.onchange). | [L7123](../WorkSpace.html#L7123) |
| show.onchange | Construye o actualiza los controles y la representación visible (show.onchange). | [L7142](../WorkSpace.html#L7142) |
| options.onchange | Resuelve una parte acotada de la operación de su módulo (options.onchange). | [L7154](../WorkSpace.html#L7154) |
| classification.onchange | Resuelve una parte acotada de la operación de su módulo (classification.onchange). | [L7165](../WorkSpace.html#L7165) |
| checkbox.onchange | Comprueba condiciones y datos antes de continuar (checkbox.onchange). | [L7250](../WorkSpace.html#L7250) |
| cb.onchange-4 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L7281](../WorkSpace.html#L7281) |
| drawAdmin-2 | Construye o actualiza los controles y la representación visible (drawAdmin). | [L7290](../WorkSpace.html#L7290) |
| evento-adminCreate-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick). | [L7341](../WorkSpace.html#L7341) |
| evento-adminRename-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick). | [L7346](../WorkSpace.html#L7346) |
| wsDownload | Prepara una descarga portable de Workspace. Entradas: data, name. | [L7356](../WorkSpace.html#L7356) |
| buildBackupData-2 | Construye el backup portable con estructura, elementos, configuración e historial. | [L7369](../WorkSpace.html#L7369) |
| updateExportScopeHelp | Sincroniza el estado y los controles de la operación actual (updateExportScopeHelp). | [L7433](../WorkSpace.html#L7433) |
| wsRuleDependencies | Resuelve las dependencias transitivas de las reglas elegidas. Entradas: r. | [L7446](../WorkSpace.html#L7446) |
| walk | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7449](../WorkSpace.html#L7449) |
| wsValidateRulePackage | Comprueba estructura y referencias de un paquete de reglas. Entradas: incoming, current. | [L7458](../WorkSpace.html#L7458) |
| wsRuleExport | Exporta reglas seleccionadas junto con sus dependencias necesarias. Entradas: selectedOnly. | [L7483](../WorkSpace.html#L7483) |
| wsExport | Construye una exportación según el alcance elegido. Entradas: scope. | [L7499](../WorkSpace.html#L7499) |
| walk-2 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7548](../WorkSpace.html#L7548) |
| wsDownloadText | Prepara una descarga de texto con nombre y tipo explícitos. Entradas: content, name, mime. | [L7600](../WorkSpace.html#L7600) |
| wsExchangeRows | Obtiene los registros incluidos en el alcance de intercambio. Entradas: rows. | [L7606](../WorkSpace.html#L7606) |
| wsExchangeText | Representa registros como CSV o Markdown. Entradas: rows, format. | [L7613](../WorkSpace.html#L7613) |
| value | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L7616](../WorkSpace.html#L7616) |
| quote | Resuelve una parte acotada de la operación de su módulo (quote). Entradas: v. | [L7618](../WorkSpace.html#L7618) |
| fillCalendarEditor | Sincroniza el estado y los controles de la operación actual (fillCalendarEditor). | [L7673](../WorkSpace.html#L7673) |
| importFile.onchange | Resuelve una parte acotada de la operación de su módulo (importFile.onchange). | [L7693](../WorkSpace.html#L7693) |
| evento-openWorkspaceDefinitions-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openWorkspaceDefinitions-onclick). | [L7712](../WorkSpace.html#L7712) |
| evento-exportTemplatePackage-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick). | [L7723](../WorkSpace.html#L7723) |
| prepareLegacyImportedConfig | Adapta el catálogo anterior durante una importación explícita. Entradas: next, records. | [L7734](../WorkSpace.html#L7734) |
| add | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L7750](../WorkSpace.html#L7750) |
| wsSafeImportTree | Rechaza propiedades peligrosas y estructuras excesivas antes de importar. Entradas: x, depth. | [L7766](../WorkSpace.html#L7766) |
| validatePortableSettings | Valida las preferencias que pueden trasladarse con un paquete. Entradas: settings. | [L7776](../WorkSpace.html#L7776) |
| portableSettings | Extrae únicamente las preferencias permitidas para compartir. Entradas: config. | [L7807](../WorkSpace.html#L7807) |
| showWorkspaceImport | Presenta la revisión de la importación antes de confirmar su escritura. Entradas: data, controls, preview, status. | [L7814](../WorkSpace.html#L7814) |
| updateImportModeHelp | Sincroniza el estado y los controles de la operación actual (updateImportModeHelp). | [L7898](../WorkSpace.html#L7898) |
| drawMergePreview | Construye o actualiza los controles y la representación visible (drawMergePreview). | [L7924](../WorkSpace.html#L7924) |
| pageDraw | Resuelve una parte acotada de la operación de su módulo (pageDraw). | [L7936](../WorkSpace.html#L7936) |
| b.onclick-3 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L7939](../WorkSpace.html#L7939) |
| remap | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: x. | [L7992](../WorkSpace.html#L7992) |
| downloadBackup-2 | Prepara una copia descargable sin afirmar que se confirmó una escritura local. | [L8108](../WorkSpace.html#L8108) |
| validateImport-2 | Valida el formato de entrada antes de ofrecer su restauración. Entradas: data. | [L8115](../WorkSpace.html#L8115) |
| evento-importJson-onchange-2 | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). Entradas: e. | [L8124](../WorkSpace.html#L8124) |
| coerceImportField | Convierte valores de importación a los tipos declarados y explica la fila con error. Entradas: value, type, label, row. | [L8155](../WorkSpace.html#L8155) |
| fail-2 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message. | [L8157](../WorkSpace.html#L8157) |
| switchMainView-2 | Alterna la sección principal y administra el foco de navegación. Entradas: view. | [L8208](../WorkSpace.html#L8208) |
| applyWorkspaceSpace-2 | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). Entradas: moveFocus. | [L8226](../WorkSpace.html#L8226) |
| kindSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L8243](../WorkSpace.html#L8243) |
| loadConfig-2 | Recupera preferencias y aplica los valores compatibles con esta instalación. | [L8248](../WorkSpace.html#L8248) |
| r.onsuccess-18 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L8251](../WorkSpace.html#L8251) |
| r.onerror-18 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L8252](../WorkSpace.html#L8252) |
| evento-saveDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick). | [L8265](../WorkSpace.html#L8265) |
| evento-resetDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick). | [L8278](../WorkSpace.html#L8278) |
| restoreDefaultView-2 | Selecciona la vista inicial configurada. | [L8294](../WorkSpace.html#L8294) |
| wsRuleNeedsPreviousValue | Resuelve una parte acotada de la operación de su módulo (wsRuleNeedsPreviousValue). Entradas: expression. | [L8299](../WorkSpace.html#L8299) |
| updateRuleScopeHint | Sincroniza el estado y los controles de la operación actual (updateRuleScopeHint). | [L8332](../WorkSpace.html#L8332) |
| refreshManualRules | Sincroniza el estado y los controles de la operación actual (refreshManualRules). | [L8354](../WorkSpace.html#L8354) |
| wsExecutionLog.ontoggle | Resuelve una parte acotada de la operación de su módulo (wsExecutionLog.ontoggle). | [L8477](../WorkSpace.html#L8477) |
| wsCheckFieldCompatibility | Comprueba la compatibilidad de un cambio de tipo con los valores existentes. Entradas: template, old, rows. | [L8496](../WorkSpace.html#L8496) |
| wsPlanClassification | Prepara la reasignación de opciones de clasificación con revisión previa. Entradas: old, item, rows. | [L8531](../WorkSpace.html#L8531) |
| convert | Resuelve una parte acotada de la operación de su módulo (convert). Entradas: v. | [L8588](../WorkSpace.html#L8588) |
| el | Resuelve una parte acotada de la operación de su módulo (el). Entradas: id. | [L8636](../WorkSpace.html#L8636) |
| fresh | Resuelve una parte acotada de la operación de su módulo (fresh). | [L8639](../WorkSpace.html#L8639) |
| stamp | Resuelve una parte acotada de la operación de su módulo (stamp). Entradas: t. | [L8641](../WorkSpace.html#L8641) |
| name-2 | Genera una representación estable y legible del dato (name). Entradas: d. | [L8642](../WorkSpace.html#L8642) |
| say | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L8643](../WorkSpace.html#L8643) |
| fail-3 | Resuelve una parte acotada de la operación de su módulo (fail). | [L8644](../WorkSpace.html#L8644) |
| items | Resuelve una parte acotada de la operación de su módulo (items). | [L8649](../WorkSpace.html#L8649) |
| menu | Resuelve una parte acotada de la operación de su módulo (menu). | [L8657](../WorkSpace.html#L8657) |
| preview | Construye una vista previa sin escribir registros. | [L8664](../WorkSpace.html#L8664) |
| historyList | Resuelve una parte acotada de la operación de su módulo (historyList). | [L8670](../WorkSpace.html#L8670) |
| load | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: entry. | [L8675](../WorkSpace.html#L8675) |
| persist | Prepara o persiste el cambio correspondiente con las validaciones del módulo (persist). Entradas: force. | [L8683](../WorkSpace.html#L8683) |
| edit | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: e. | [L8711](../WorkSpace.html#L8711) |
| el-Open-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Open").onclick). | [L8721](../WorkSpace.html#L8721) |
| el-New-.onclick | Resuelve una parte acotada de la operación de su módulo (el("New").onclick). | [L8726](../WorkSpace.html#L8726) |
| list.onchange | Resuelve una parte acotada de la operación de su módulo (list.onchange). | [L8727](../WorkSpace.html#L8727) |
| el-Save-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Save").onclick). | [L8732](../WorkSpace.html#L8732) |
| el-History-.ontoggle | Resuelve una parte acotada de la operación de su módulo (el("History").ontoggle). | [L8733](../WorkSpace.html#L8733) |
| el-Restore-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Restore").onclick). | [L8735](../WorkSpace.html#L8735) |
| el-Copy-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Copy").onclick). | [L8742](../WorkSpace.html#L8742) |
| el-Download-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Download").onclick). | [L8747](../WorkSpace.html#L8747) |
| el-Remove-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Remove").onclick). | [L8753](../WorkSpace.html#L8753) |
| dialog.oncancel | Resuelve una parte acotada de la operación de su módulo (dialog.oncancel). Entradas: e. | [L8760](../WorkSpace.html#L8760) |
| el-Close-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Close").onclick). | [L8761](../WorkSpace.html#L8761) |
| dialog.onclose | Resuelve una parte acotada de la operación de su módulo (dialog.onclose). | [L8762](../WorkSpace.html#L8762) |
| id | Resuelve una parte acotada de la operación de su módulo (id). | [L8763](../WorkSpace.html#L8763) |
| saveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveText). Entradas: text. | [L8763](../WorkSpace.html#L8763) |
| globalThis.wsResultTable | Resuelve una parte acotada de la operación de su módulo (wsResultTable). Entradas: host, result. | [L8774](../WorkSpace.html#L8774) |
| el-2 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L8775](../WorkSpace.html#L8775) |
| value-2 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L8787](../WorkSpace.html#L8787) |
| draw-5 | Actualiza la presentación del módulo desde sus datos locales. | [L8790](../WorkSpace.html#L8790) |
| b.onclick-4 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8799](../WorkSpace.html#L8799) |
| b.onclick-5 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8807](../WorkSpace.html#L8807) |
| search.oninput-2 | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L8814](../WorkSpace.html#L8814) |
| prev.onclick | Resuelve una parte acotada de la operación de su módulo (prev.onclick). | [L8814](../WorkSpace.html#L8814) |
| next.onclick | Resuelve una parte acotada de la operación de su módulo (next.onclick). | [L8814](../WorkSpace.html#L8814) |

### Lectura del código público

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks | Divide código o archivos en fragmentos para análisis acotado. Entradas: html. | [L8838](../WorkSpace.html#L8838) |
| flush | Resuelve una parte acotada de la operación de su módulo (flush). | [L8858](../WorkSpace.html#L8858) |
| load-2 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: signal. | [L8872](../WorkSpace.html#L8872) |
| report | Resuelve una parte acotada de la operación de su módulo (report). Entradas: value, source. | [L8883](../WorkSpace.html#L8883) |
| clean | Resuelve una parte acotada de la operación de su módulo (clean). Entradas: v, n. | [L8885](../WorkSpace.html#L8885) |
| markdown-2 | Resuelve una parte acotada de la operación de su módulo (markdown). Entradas: r. | [L8892](../WorkSpace.html#L8892) |
| globalThis.wsIssueDraft | Resuelve una parte acotada de la operación de su módulo (wsIssueDraft). Entradas: title, body. | [L8903](../WorkSpace.html#L8903) |
| run-2 | Ejecuta la regla o simulación preparada con sus límites de contexto. Entradas: sql, fixture. | [L8914](../WorkSpace.html#L8914) |
| evaluate-3 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L8925](../WorkSpace.html#L8925) |
| available | Resuelve una parte acotada de la operación de su módulo (available). | [L8953](../WorkSpace.html#L8953) |
| database | Resuelve una parte acotada de la operación de su módulo (database). | [L8955](../WorkSpace.html#L8955) |
| r.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (r.onupgradeneeded). | [L8960](../WorkSpace.html#L8960) |
| r.onsuccess-19 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L8961](../WorkSpace.html#L8961) |
| db.onversionchange | Resuelve una parte acotada de la operación de su módulo (db.onversionchange). | [L8961](../WorkSpace.html#L8961) |
| r.onerror-19 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L8962](../WorkSpace.html#L8962) |
| r.onblocked | Resuelve una parte acotada de la operación de su módulo (r.onblocked). | [L8963](../WorkSpace.html#L8963) |
| id-2 | Resuelve una parte acotada de la operación de su módulo (id). Entradas: slot. | [L8967](../WorkSpace.html#L8967) |
| transaction | Resuelve una parte acotada de la operación de su módulo (transaction). Entradas: mode, fn. | [L8969](../WorkSpace.html#L8969) |
| req.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). | [L8974](../WorkSpace.html#L8974) |
| tx.oncomplete-4 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L8976](../WorkSpace.html#L8976) |
| tx.onerror-6 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L8976](../WorkSpace.html#L8976) |
| tx.onabort-5 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L8977](../WorkSpace.html#L8977) |
| aad | Resuelve una parte acotada de la operación de su módulo (aad). Entradas: slot. | [L8980](../WorkSpace.html#L8980) |
| save | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: slot, value. | [L8981](../WorkSpace.html#L8981) |
| load-3 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: slot. | [L8990](../WorkSpace.html#L8990) |
| remove | Elimina la preferencia o entrada explícitamente elegida en este módulo. Entradas: slot. | [L8998](../WorkSpace.html#L8998) |

### Planificación y validación

| Marcador | Propósito | Código |
| --- | --- | --- |
| emptyDefinitions | Resuelve una parte acotada de la operación de su módulo (emptyDefinitions). | [L9006](../WorkSpace.html#L9006) |
| allowedSettings | Resuelve una parte acotada de la operación de su módulo (allowedSettings). | [L9007](../WorkSpace.html#L9007) |
| catalog | Construye el catálogo autorizado de tipos, secciones, campos y registros. | [L9012](../WorkSpace.html#L9012) |
| searchFields | Resuelve una parte acotada de la operación de su módulo (searchFields). Entradas: obj, prefix, out. | [L9022](../WorkSpace.html#L9022) |
| context | Construye el contexto de trabajo que utilizará el planificador. Entradas: kind, ids, definitionIds. | [L9048](../WorkSpace.html#L9048) |
| compactContext | Reduce el contexto conservando identidades, tipos y estructura autorizada. Entradas: ctx. | [L9066](../WorkSpace.html#L9066) |
| describeSchema | Describe campos y formatos de las secciones sin enviar sus elementos. | [L9090](../WorkSpace.html#L9090) |
| normalize-2 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L9110](../WorkSpace.html#L9110) |
| repairProposal | Adapta formas compatibles de propuesta sin ampliar la selección autorizada. Entradas: input, context. | [L9116](../WorkSpace.html#L9116) |
| compileSql | Interpreta las reglas SQL incluidas en una propuesta. Entradas: plan. | [L9142](../WorkSpace.html#L9142) |
| settings | Resuelve una parte acotada de la operación de su módulo (settings). Entradas: next, patch. | [L9170](../WorkSpace.html#L9170) |
| checkElement | Comprueba condiciones y datos antes de continuar (checkElement). Entradas: r, pkg, rows. | [L9195](../WorkSpace.html#L9195) |
| prepare | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: plan, next, definitionChanges, permittedContext, maxOperations. | [L9216](../WorkSpace.html#L9216) |
| evaluateExpression | Resuelve una parte acotada de la operación de su módulo (evaluateExpression). Entradas: expr, record. | [L9273](../WorkSpace.html#L9273) |
| recordError | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordError). Entradas: e, source, where. | [L9277](../WorkSpace.html#L9277) |
| evaluate-4 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, depth. | [L9298](../WorkSpace.html#L9298) |
| find-2 | Busca una coincidencia en el conjunto local del módulo. Entradas: id. | [L9342](../WorkSpace.html#L9342) |
| resolve | Resuelve una parte acotada de la operación de su módulo (resolve). Entradas: id. | [L9343](../WorkSpace.html#L9343) |
| template | Resuelve una parte acotada de la operación de su módulo (template). Entradas: id. | [L9344](../WorkSpace.html#L9344) |
| setValues | Resuelve una parte acotada de la operación de su módulo (setValues). Entradas: r, values. | [L9345](../WorkSpace.html#L9345) |
| automatic | Resuelve una parte acotada de la operación de su módulo (automatic). Entradas: r, old, trigger. | [L9353](../WorkSpace.html#L9353) |
| references | Resuelve una parte acotada de la operación de su módulo (references). Entradas: value. | [L9480](../WorkSpace.html#L9480) |
| allowedSettingsFrom | Resuelve una parte acotada de la operación de su módulo (allowedSettingsFrom). Entradas: config. | [L9529](../WorkSpace.html#L9529) |
| unchanged | Resuelve una parte acotada de la operación de su módulo (unchanged). Entradas: snapshot. | [L9533](../WorkSpace.html#L9533) |
| query | Consulta registros o definiciones con los criterios del motor. Entradas: queries, permitted, simulationRows. | [L9536](../WorkSpace.html#L9536) |
| evaluate-5 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L9543](../WorkSpace.html#L9543) |
| attachDeviceKeys | Recupera y elimina claves recordadas sin una contraseña adicional; Guardar configuración conserva las nuevas. | [L9580](../WorkSpace.html#L9580) |
| loadDeviceKey | Evita que una lectura tardía reemplace otra clave que se está editando. | [L9584](../WorkSpace.html#L9584) |
| forgetDeviceKey | Elimina solo la clave del proveedor elegido y actualiza su estado sin contraseña adicional. | [L9591](../WorkSpace.html#L9591) |
| resetDeviceKeyLoad | Invalida lecturas en curso cuando cambia la sesión o el proveedor. | [L9597](../WorkSpace.html#L9597) |
| node | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L9600](../WorkSpace.html#L9600) |
| scopedDefinitions | Reúne estructura, reglas globales y dependencias de las secciones autorizadas sin incorporar elementos ajenos. | [L9601](../WorkSpace.html#L9601) |
| addDefinition | Incluye una definición y conserva sus dependencias sin duplicados ni ciclos. | [L9606](../WorkSpace.html#L9606) |
| visit | Recorre referencias declarativas a otras definiciones, nunca consulta elementos de esas secciones. | [L9608](../WorkSpace.html#L9608) |

### SQL de Workspace

| Marcador | Propósito | Código |
| --- | --- | --- |
| fields | Resuelve una parte acotada de la operación de su módulo (fields). Entradas: plan, extraFields. | [L9632](../WorkSpace.html#L9632) |
| dataExpr | Resuelve una parte acotada de la operación de su módulo (dataExpr). Entradas: value. | [L9641](../WorkSpace.html#L9641) |
| formatExpr | Genera una representación estable y legible del dato (formatExpr). Entradas: value, fs. | [L9650](../WorkSpace.html#L9650) |
| pairs | Resuelve una parte acotada de la operación de su módulo (pairs). Entradas: values, fs, mode. | [L9656](../WorkSpace.html#L9656) |
| hasLegacy | Resuelve una parte acotada de la operación de su módulo (hasLegacy). Entradas: x. | [L9661](../WorkSpace.html#L9661) |
| format | Genera la representación SQL de la propuesta o expresión interna. Entradas: input. | [L9665](../WorkSpace.html#L9665) |
| insert | Resuelve una parte acotada de la operación de su módulo (insert). Entradas: table, value. | [L9668](../WorkSpace.html#L9668) |
| parse | Interpreta texto del dialecto o formato de entrada de este módulo. Entradas: source, extraFields. | [L9752](../WorkSpace.html#L9752) |
| pos | Resuelve una parte acotada de la operación de su módulo (pos). Entradas: t. | [L9757](../WorkSpace.html#L9757) |
| is | Resuelve una parte acotada de la operación de su módulo (is). Entradas: v, at. | [L9759](../WorkSpace.html#L9759) |
| fail-4 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: m. | [L9760](../WorkSpace.html#L9760) |
| take-2 | Resuelve una parte acotada de la operación de su módulo (take). | [L9761](../WorkSpace.html#L9761) |
| need-2 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L9762](../WorkSpace.html#L9762) |
| maybe-2 | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L9763](../WorkSpace.html#L9763) |
| text | Genera una representación estable y legible del dato (text). | [L9764](../WorkSpace.html#L9764) |
| name-3 | Genera una representación estable y legible del dato (name). | [L9765](../WorkSpace.html#L9765) |
| expr-2 | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: s, fs. | [L9766](../WorkSpace.html#L9766) |
| group | Resuelve una parte acotada de la operación de su módulo (group). | [L9768](../WorkSpace.html#L9768) |
| data | Resuelve una parte acotada de la operación de su módulo (data). Entradas: s, fs. | [L9780](../WorkSpace.html#L9780) |
| add-2 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L9781](../WorkSpace.html#L9781) |
| readPairs | Resuelve valores o coincidencias para la operación actual (readPairs). Entradas: fs, mode. | [L9782](../WorkSpace.html#L9782) |
| takeValue | Resuelve una parte acotada de la operación de su módulo (takeValue). Entradas: s. | [L9800](../WorkSpace.html#L9800) |
| display | Representa un valor para lectura sin ejecutar su contenido. Entradas: value. | [L9926](../WorkSpace.html#L9926) |

### Importación

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks-2 | Divide código o archivos en fragmentos para análisis acotado. Entradas: file, progress. | [L9941](../WorkSpace.html#L9941) |
| jsonTokens | Lee tokens JSON por partes con límites de tamaño. Entradas: file, progress. | [L9950](../WorkSpace.html#L9950) |
| walkJSON | Recorre un archivo JSON local sin convertirlo en una interfaz de edición. Entradas: file, emit, progress. | [L9970](../WorkSpace.html#L9970) |
| take-3 | Resuelve una parte acotada de la operación de su módulo (take). | [L9973](../WorkSpace.html#L9973) |
| need-3 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: t. | [L9976](../WorkSpace.html#L9976) |
| value-3 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: path, capture. | [L9977](../WorkSpace.html#L9977) |
| lines | Resuelve una parte acotada de la operación de su módulo (lines). Entradas: file, progress. | [L10012](../WorkSpace.html#L10012) |
| walkCSV | Recorre registros CSV conservando comillas y saltos válidos. Entradas: file, emit, progress. | [L10022](../WorkSpace.html#L10022) |
| finish | Resuelve una parte acotada de la operación de su módulo (finish). | [L10025](../WorkSpace.html#L10025) |
| walkMD | Extrae registros del formato Markdown admitido. Entradas: file, emit, progress. | [L10051](../WorkSpace.html#L10051) |
| walk-3 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: file, emit, progress. | [L10065](../WorkSpace.html#L10065) |
| sampleValue | Resuelve una parte acotada de la operación de su módulo (sampleValue). Entradas: v, depth. | [L10073](../WorkSpace.html#L10073) |
| scan | Analiza el archivo local y registra las colecciones que se pueden importar. Entradas: file, progress. | [L10081](../WorkSpace.html#L10081) |
| rows | Recorre las filas de la colección elegida del archivo local. Entradas: state, datasetId, visit, progress. | [L10108](../WorkSpace.html#L10108) |
| emit | Resuelve una parte acotada de la operación de su módulo (emit). Entradas: id, path, index, row. | [L10111](../WorkSpace.html#L10111) |
| coerce | Interpreta o adapta datos conservando los límites del motor (coerce). Entradas: value, field, row. | [L10118](../WorkSpace.html#L10118) |
| preview-2 | Construye una vista previa sin escribir registros. Entradas: planImports, state, progress, plan. | [L10137](../WorkSpace.html#L10137) |
| evaluate-6 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: e. | [L10154](../WorkSpace.html#L10154) |
| expand | Convierte el mapeo revisado en operaciones locales de importación. Entradas: plan, preview, context. | [L10180](../WorkSpace.html#L10180) |
| normalize-3 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L10201](../WorkSpace.html#L10201) |
| describe | Resuelve una parte acotada de la operación de su módulo (describe). Entradas: state. | [L10238](../WorkSpace.html#L10238) |
| sample | Resuelve una parte acotada de la operación de su módulo (sample). Entradas: state, id. | [L10245](../WorkSpace.html#L10245) |
| wsOpenIssue | Prepara un formulario de reporte para que la persona lo revise en GitHub. Entradas: initialTitle, initialBody. | [L10256](../WorkSpace.html#L10256) |
| field | Resuelve una parte acotada de la operación de su módulo (field). Entradas: name, tag. | [L10261](../WorkSpace.html#L10261) |
| update-2 | Actualiza el registro elegido conservando identidad e historial. | [L10266](../WorkSpace.html#L10266) |
| close.onclick | Resuelve una parte acotada de la operación de su módulo (close.onclick). | [L10267](../WorkSpace.html#L10267) |
| d.onclose | Resuelve una parte acotada de la operación de su módulo (d.onclose). | [L10268](../WorkSpace.html#L10268) |

### Asistente de IA

| Marcador | Propósito | Código |
| --- | --- | --- |
| node-2 | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L10275](../WorkSpace.html#L10275) |
| button | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, label, fn. | [L10280](../WorkSpace.html#L10280) |
| label | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L10284](../WorkSpace.html#L10284) |
| select | Resuelve una parte acotada de la operación de su módulo (select). Entradas: items. | [L10287](../WorkSpace.html#L10287) |
| input | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L10294](../WorkSpace.html#L10294) |
| area | Resuelve una parte acotada de la operación de su módulo (area). Entradas: rows. | [L10295](../WorkSpace.html#L10295) |
| openConnectionSettings | Abre Configuración sin descartar la solicitud ni su propuesta pendiente. | [L10314](../WorkSpace.html#L10314) |
| showKeyState | Construye o actualiza los controles y la representación visible (showKeyState). | [L10327](../WorkSpace.html#L10327) |
| remember | Resuelve una parte acotada de la operación de su módulo (remember). Entradas: id, secret. | [L10330](../WorkSpace.html#L10330) |
| selectAudit | Selecciona el fragmento público de código que se compartirá para una auditoría. | [L10351](../WorkSpace.html#L10351) |
| loadAudit | Recupera el código del repositorio público y conserva su revisión de origen. | [L10359](../WorkSpace.html#L10359) |
| auditEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (auditEnabled.onchange). | [L10372](../WorkSpace.html#L10372) |
| showAuditReport | Presenta hallazgos y permite documentarlos después de revisarlos. Entradas: report. | [L10377](../WorkSpace.html#L10377) |
| refreshSqlContext | Sincroniza el catálogo SQL para IA con su vista previa visual. | [L10440](../WorkSpace.html#L10440) |
| memoryEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (memoryEnabled.onchange). | [L10455](../WorkSpace.html#L10455) |
| importContext | Resuelve una parte acotada de la operación de su módulo (importContext). Entradas: base. | [L10467](../WorkSpace.html#L10467) |
| syncImportContext | Sincroniza el estado y los controles de la operación actual (syncImportContext). | [L10479](../WorkSpace.html#L10479) |
| drawSourceSchema | Construye o actualiza los controles y la representación visible (drawSourceSchema). | [L10484](../WorkSpace.html#L10484) |
| progressText | Resuelve una parte acotada de la operación de su módulo (progressText). Entradas: seq, phase. | [L10493](../WorkSpace.html#L10493) |
| loadSource | Analiza localmente un archivo antes de ofrecer datos a la IA. Entradas: file. | [L10502](../WorkSpace.html#L10502) |
| sourceFile.onchange | Resuelve una parte acotada de la operación de su módulo (sourceFile.onchange). | [L10520](../WorkSpace.html#L10520) |
| datasetSelect.onchange | Resuelve una parte acotada de la operación de su módulo (datasetSelect.onchange). | [L10521](../WorkSpace.html#L10521) |
| allowSettings.onchange | Resuelve una parte acotada de la operación de su módulo (allowSettings.onchange). | [L10525](../WorkSpace.html#L10525) |
| registerRecordAliases | Resuelve nombres de referencia sin exponer ni editar identidades protegidas. | [L10545](../WorkSpace.html#L10545) |
| register | Conecta una acción con su editor o recorrido de navegación (register). Entradas: r, prefix. | [L10547](../WorkSpace.html#L10547) |
| replaceSqlReferences | Sustituye referencias exactas dentro de literales SQL. Entradas: sql, replacements. | [L10561](../WorkSpace.html#L10561) |
| refreshPlanSql | Genera SQL desde el estado interno de la propuesta para su edición técnica. | [L10570](../WorkSpace.html#L10570) |
| commitPlanSql | Interpreta los cambios del editor SQL y actualiza la propuesta pendiente. | [L10579](../WorkSpace.html#L10579) |
| planSql.oninput | Resuelve una parte acotada de la operación de su módulo (planSql.oninput). | [L10585](../WorkSpace.html#L10585) |
| planFile.onchange | Resuelve una parte acotada de la operación de su módulo (planFile.onchange). | [L10590](../WorkSpace.html#L10590) |
| drawImportRows | Presenta filas de importación con selección y paginación. | [L10617](../WorkSpace.html#L10617) |
| updateCount | Sincroniza el estado y los controles de la operación actual (updateCount). | [L10625](../WorkSpace.html#L10625) |
| cb.onchange-5 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L10633](../WorkSpace.html#L10633) |
| prepareImport | Construye la revisión de filas antes de aplicar una importación propuesta. Entradas: plan. | [L10645](../WorkSpace.html#L10645) |
| prepareSqlRequest | Recupera el pedido para una nueva propuesta sin enviar ni ampliar su alcance. | [L10662](../WorkSpace.html#L10662) |
| runQueries | Ejecuta consultas locales de solo lectura sobre el alcance autorizado. | [L10668](../WorkSpace.html#L10668) |
| syncAuditMode | Ajusta los controles visibles y el contexto cuando se audita código público. | [L10680](../WorkSpace.html#L10680) |
| allowSettingsPlaceholder | Resuelve una parte acotada de la operación de su módulo (allowSettingsPlaceholder). | [L10689](../WorkSpace.html#L10689) |
| journalWrite | Resuelve una parte acotada de la operación de su módulo (journalWrite). Entradas: id, patch. | [L10697](../WorkSpace.html#L10697) |
| hideInternalIds | Resuelve una parte acotada de la operación de su módulo (hideInternalIds). Entradas: s. | [L10700](../WorkSpace.html#L10700) |
| say-2 | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L10701](../WorkSpace.html#L10701) |
| showDiagnostic | Construye o actualiza los controles y la representación visible (showDiagnostic). | [L10702](../WorkSpace.html#L10702) |
| describeFailure | Resuelve una parte acotada de la operación de su módulo (describeFailure). Entradas: response, stage, model, apiKey. | [L10707](../WorkSpace.html#L10707) |
| invalidate | Resuelve una parte acotada de la operación de su módulo (invalidate). | [L10726](../WorkSpace.html#L10726) |
| syncProposalControls | Impide validar un borrador vacío y conserva bloqueada la aprobación hasta la vista previa. | [L10732](../WorkSpace.html#L10732) |
| invalidateConsent | Resuelve una parte acotada de la operación de su módulo (invalidateConsent). | [L10734](../WorkSpace.html#L10734) |
| defaults | Resuelve una parte acotada de la operación de su módulo (defaults). | [L10735](../WorkSpace.html#L10735) |
| provider.onchange | Resuelve una parte acotada de la operación de su módulo (provider.onchange). | [L10747](../WorkSpace.html#L10747) |
| request.onsuccess-3 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L10750](../WorkSpace.html#L10750) |
| modelChoice.onchange | Resuelve una parte acotada de la operación de su módulo (modelChoice.onchange). | [L10757](../WorkSpace.html#L10757) |
| updateContext | Reconstruye el contexto autorizado de la IA y descarta consentimientos anteriores. | [L10786](../WorkSpace.html#L10786) |
| normalizeSearch | Interpreta o adapta datos conservando los límites del motor (normalizeSearch). Entradas: s. | [L10830](../WorkSpace.html#L10830) |
| pickerMatches | Filtra por el tipo, la sección, el campo y el texto visibles, sin ampliar la selección. | [L10831](../WorkSpace.html#L10831) |
| renderPicker | Presenta la lista paginada de registros disponibles para compartir. | [L10837](../WorkSpace.html#L10837) |
| cb.onchange-6 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L10862](../WorkSpace.html#L10862) |
| updatePickerStatus | Cuenta elementos y definiciones seleccionados sin ampliar su alcance. Entradas: count, pages. | [L10871](../WorkSpace.html#L10871) |
| pickerSearch.oninput | Resuelve una parte acotada de la operación de su módulo (pickerSearch.oninput). | [L10881](../WorkSpace.html#L10881) |
| fieldSelect.onchange | Resuelve una parte acotada de la operación de su módulo (fieldSelect.onchange). | [L10884](../WorkSpace.html#L10884) |
| allDefs.onchange | Resuelve una parte acotada de la operación de su módulo (allDefs.onchange). | [L10885](../WorkSpace.html#L10885) |
| pickerTemplateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (pickerTemplateSelect.onchange). | [L10891](../WorkSpace.html#L10891) |
| contextChoice.onchange | Resuelve una parte acotada de la operación de su módulo (contextChoice.onchange). | [L10897](../WorkSpace.html#L10897) |
| drawSqlEditors | Sincroniza las propuestas SQL con sus controles visuales de revisión. | [L10928](../WorkSpace.html#L10928) |
| sync-2 | Sincroniza el estado y los controles de la operación actual (sync). | [L10942](../WorkSpace.html#L10942) |
| sync-3 | Sincroniza el estado y los controles de la operación actual (sync). | [L10961](../WorkSpace.html#L10961) |
| sql.oninput | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L10971](../WorkSpace.html#L10971) |
| retryDelay | Espera entre reintentos de una solicitud y respeta su cancelación. Entradas: attempt, signal. | [L10985](../WorkSpace.html#L10985) |
| cancel | Resuelve una parte acotada de la operación de su módulo (cancel). | [L10989](../WorkSpace.html#L10989) |
| availableModels | Consulta modelos disponibles solo después de un envío autorizado. Entradas: gemini, apiKey, signal. | [L10995](../WorkSpace.html#L10995) |
| generate | Envía una solicitud autorizada al proveedor y valida la respuesta SQL recibida. | [L11038](../WorkSpace.html#L11038) |
| prepareDefinitions | Combina parches de definiciones con los datos existentes y valida el resultado. Entradas: pkg. | [L11248](../WorkSpace.html#L11248) |
| prepare-2 | Prepara y valida la operación de este módulo antes de permitir su confirmación. | [L11309](../WorkSpace.html#L11309) |
| previewNames | Construye el mapa de nombres visibles usado para explicar los cambios. Entradas: changes, config. | [L11327](../WorkSpace.html#L11327) |
| add-3 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: id, label. | [L11330](../WorkSpace.html#L11330) |
| valueText | Presenta valores de la revisión con nombres visibles y sin metadatos internos. Entradas: v, names. | [L11341](../WorkSpace.html#L11341) |
| displayReference | Resuelve una parte acotada de la operación de su módulo (displayReference). Entradas: v, names. | [L11350](../WorkSpace.html#L11350) |
| renderChanges | Presenta el resumen o detalle de una propuesta antes de su aprobación. Entradas: changes, nextConfig, detailed. | [L11354](../WorkSpace.html#L11354) |
| show-3 | Construye o actualiza los controles y la representación visible (show). Entradas: v. | [L11360](../WorkSpace.html#L11360) |
| draw-6 | Actualiza la presentación del módulo desde sus datos locales. | [L11402](../WorkSpace.html#L11402) |
| approval.onchange | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L11486](../WorkSpace.html#L11486) |
| close | Resuelve una parte acotada de la operación de su módulo (close). | [L11489](../WorkSpace.html#L11489) |
| saveAiConfiguration | Guarda preferencias y claves pendientes en su almacén seguro sin enviarlas al proveedor. | [L11516](../WorkSpace.html#L11516) |
| fileStore | Resuelve una parte acotada de la operación de su módulo (fileStore). Entradas: mode, operation. | [L11540](../WorkSpace.html#L11540) |
| request.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (request.onupgradeneeded). | [L11544](../WorkSpace.html#L11544) |
| request.onsuccess-4 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11545](../WorkSpace.html#L11545) |
| request.onerror-2 | Resuelve una parte acotada de la operación de su módulo (request.onerror). | [L11546](../WorkSpace.html#L11546) |
| request.onblocked | Resuelve una parte acotada de la operación de su módulo (request.onblocked). | [L11547](../WorkSpace.html#L11547) |
| request.onsuccess-5 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11553](../WorkSpace.html#L11553) |
| tx.oncomplete-5 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L11554](../WorkSpace.html#L11554) |
| tx.onabort-7 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11555](../WorkSpace.html#L11555) |
| refreshDraftFiles | Recupera adjuntos locales del borrador y actualiza su lista. | [L11558](../WorkSpace.html#L11558) |
| draftFile.onchange | Resuelve una parte acotada de la operación de su módulo (draftFile.onchange). | [L11579](../WorkSpace.html#L11579) |
| refreshAiAttachments | Ofrece los adjuntos locales al importador del asistente. | [L11596](../WorkSpace.html#L11596) |
| attachedChoice.onchange | Resuelve una parte acotada de la operación de su módulo (attachedChoice.onchange). | [L11604](../WorkSpace.html#L11604) |
| openComposer | Abre el compositor conservando el borrador correspondiente. Entradas: from, importMode, scope, command. | [L11608](../WorkSpace.html#L11608) |
| globalThis.wsOpenAiSettings | Conecta una acción con su editor o recorrido de navegación (wsOpenAiSettings). | [L11622](../WorkSpace.html#L11622) |
| chatKey | Resuelve una parte acotada de la operación de su módulo (chatKey). | [L11628](../WorkSpace.html#L11628) |
| rememberChat | Conserva el intercambio autorizado de la conversación actual. Entradas: question, answer. | [L11629](../WorkSpace.html#L11629) |
| globalThis.wsOpenChat | Conecta una acción con su editor o recorrido de navegación (wsOpenChat). Entradas: text, id, from. | [L11634](../WorkSpace.html#L11634) |
| setRequestMode | Configura los controles del asistente para el tipo de consulta elegido. Entradas: mode. | [L11646](../WorkSpace.html#L11646) |
| requestMode.onchange | Resuelve una parte acotada de la operación de su módulo (requestMode.onchange). | [L11652](../WorkSpace.html#L11652) |
| commandForm.onsubmit | Resuelve una parte acotada de la operación de su módulo (commandForm.onsubmit). Entradas: e. | [L11655](../WorkSpace.html#L11655) |
| mainAi.onclick | Resuelve una parte acotada de la operación de su módulo (mainAi.onclick). | [L11696](../WorkSpace.html#L11696) |
| document.getElementById-wsSaveCommand-.onclick | Resuelve una parte acotada de la operación de su módulo (document.getElementById("wsSaveCommand").onclick). | [L11698](../WorkSpace.html#L11698) |
| draftAi.onclick | Resuelve una parte acotada de la operación de su módulo (draftAi.onclick). | [L11702](../WorkSpace.html#L11702) |
| shortcut.onclick | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L11716](../WorkSpace.html#L11716) |

### Base común y combinación de sincronización

| Marcador | Propósito | Código |
| --- | --- | --- |
| stableSyncValue | Compara valores por contenido sin depender del orden de las propiedades. | [L11729](../WorkSpace.html#L11729) |
| syncModel | Separa datos replicados, metadatos de exportación y preferencias propias del dispositivo. | [L11731](../WorkSpace.html#L11731) |
| mergeSyncSnapshots | Detecta edición contra eliminación y cambios contradictorios sin elegir un ganador por fecha. | [L11738](../WorkSpace.html#L11738) |
| mergeSyncValue | Combina propiedades distintas; conserva el conflicto cuando ambas copias editaron el mismo valor. | [L11744](../WorkSpace.html#L11744) |
| mergeSyncCollection | Mantiene identidades y reconoce eliminaciones a partir de la copia común. | [L11752](../WorkSpace.html#L11752) |
| equalSyncSnapshots | Ignora fecha/manual de exportación y orden de filas al identificar la misma copia. | [L11768](../WorkSpace.html#L11768) |
| compactSyncBaseline | Guarda la base común del dispositivo sin duplicar manuales ni metadatos efímeros. | [L11770](../WorkSpace.html#L11770) |

### Integraciones

| Marcador | Propósito | Código |
| --- | --- | --- |
| el-3 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L11781](../WorkSpace.html#L11781) |
| button-2 | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, text, fn. | [L11782](../WorkSpace.html#L11782) |
| b.onclick-9 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L11782](../WorkSpace.html#L11782) |
| label-2 | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L11783](../WorkSpace.html#L11783) |
| input-2 | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L11784](../WorkSpace.html#L11784) |
| read-2 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: k. | [L11785](../WorkSpace.html#L11785) |
| r.onsuccess-21 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L11785](../WorkSpace.html#L11785) |
| r.onerror-21 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L11785](../WorkSpace.html#L11785) |
| write-2 | Resuelve una parte acotada de la operación de su módulo (write). Entradas: k, v. | [L11786](../WorkSpace.html#L11786) |
| tx.onerror-9 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L11786](../WorkSpace.html#L11786) |
| tx.onabort-8 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11786](../WorkSpace.html#L11786) |
| native | Resuelve una parte acotada de la operación de su módulo (native). | [L11787](../WorkSpace.html#L11787) |
| fillTemplates | Actualiza las opciones de secciones disponibles. | [L11795](../WorkSpace.html#L11795) |
| fillFields | Actualiza las opciones de campos de la sección elegida. | [L11802](../WorkSpace.html#L11802) |
| showRules | Presenta reglas de avisos con sus campos y fechas. | [L11805](../WorkSpace.html#L11805) |
| permission | Resuelve una parte acotada de la operación de su módulo (permission). | [L11811](../WorkSpace.html#L11811) |
| scheduleNow | Resuelve una parte acotada de la operación de su módulo (scheduleNow). | [L11816](../WorkSpace.html#L11816) |
| schedule | Programa avisos nativos después de revisar sus permisos. | [L11840](../WorkSpace.html#L11840) |
| scheduleUpload | Programa el próximo intento de sincronización con la aplicación abierta. | [L11874](../WorkSpace.html#L11874) |
| setStatus | Comunica el resultado Dropbox al estado accesible común sin exportar secretos. | [L11876](../WorkSpace.html#L11876) |
| markDirty | Conserva cambios pendientes hasta que Dropbox confirme el guardado. | [L11878](../WorkSpace.html#L11878) |
| connected | Actualiza el estado local después de autorizar una conexión. | [L11881](../WorkSpace.html#L11881) |
| rememberDropbox | Guarda la conexión autorizada fuera de las exportaciones. | [L11887](../WorkSpace.html#L11887) |
| loadBrowserDropbox | Recupera la conexión guardada en este perfil de navegador. | [L11908](../WorkSpace.html#L11908) |
| b64 | Resuelve una parte acotada de la operación de su módulo (b64). Entradas: a. | [L11922](../WorkSpace.html#L11922) |
| url64 | Resuelve una parte acotada de la operación de su módulo (url64). Entradas: a. | [L11923](../WorkSpace.html#L11923) |
| tokenRequest | Solicita tokens al proveedor usando el flujo configurado. Entradas: params. | [L11924](../WorkSpace.html#L11924) |
| access | Obtiene o renueva el token de acceso autorizado de Dropbox. | [L11931](../WorkSpace.html#L11931) |
| api | Ejecuta una llamada a Dropbox usando la conexión de esta instalación. Entradas: route, body, content. | [L11940](../WorkSpace.html#L11940) |
| dropboxFailure | Clasifica el error de Dropbox sin mostrar el cuerpo ni los tokens de la petición. | [L11941](../WorkSpace.html#L11941) |
| saveDropboxConfiguration | Integra preferencias, clave pública y conexión con Guardar configuración. | [L11966](../WorkSpace.html#L11966) |
| revKey | Resuelve una parte acotada de la operación de su módulo (revKey). | [L11975](../WorkSpace.html#L11975) |
| send | Escribe el backup autorizado en Dropbox respetando la revisión conocida. | [L11976](../WorkSpace.html#L11976) |
| queuedSend | Coordina la cola de sincronización sin duplicar escrituras. | [L12021](../WorkSpace.html#L12021) |
| pendingDropboxAuth | Conserva temporalmente PKCE fuera del backup para completar el permiso aunque la app se recargue. | [L12023](../WorkSpace.html#L12023) |
| clearDropboxAuth | Elimina únicamente el intento temporal de conexión al completarlo o desconectar. | [L12031](../WorkSpace.html#L12031) |
| authorizedDropboxSession | Valida la nueva autorización antes de sustituir una conexión ya recordada. | [L12051](../WorkSpace.html#L12051) |
| completeConnection | Completa el código OAuth al guardar la configuración y conserva la conexión autorizada. | [L12057](../WorkSpace.html#L12057) |
| finishRedirect | Completa la autorización de Dropbox y valida el retorno esperado. | [L12070](../WorkSpace.html#L12070) |
| downloadDropbox | Usa la descarga normal y un enlace temporal oficial si el cliente rechaza ese transporte. | [L12088](../WorkSpace.html#L12088) |
| reviewDropbox | Descarga con GET y vincula la revisión solamente tras importar o elegir reemplazarla. | [L12101](../WorkSpace.html#L12101) |
| wsTransaction-2 | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: opciones. | [L12127](../WorkSpace.html#L12127) |
| synchronize | Ejecuta una sincronización explícita con control de conflictos. | [L12158](../WorkSpace.html#L12158) |
| setStorageMode | Persiste si el dispositivo usa solo local, Dropbox manual o automático. Entradas: mode. | [L12165](../WorkSpace.html#L12165) |
| setSyncSettings | Persiste el destino y la automatización independientemente del perfil y de los datos portables. | [L12170](../WorkSpace.html#L12170) |
| evento-saveBackup-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick). | [L12181](../WorkSpace.html#L12181) |
| retry | Revisa cambios con la app abierta sin ignorar conflictos ni solicitar permisos automáticamente. | [L12182](../WorkSpace.html#L12182) |

### Aprendizaje

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12221](../WorkSpace.html#L12221) |
| create | Crea el registro de este módulo con identidad nueva. Entradas: question, conversationScope. | [L12227](../WorkSpace.html#L12227) |
| update-3 | Actualiza el registro elegido conservando identidad e historial. Entradas: id, patch. | [L12257](../WorkSpace.html#L12257) |
| markdownResults | Resuelve una parte acotada de la operación de su módulo (markdownResults). Entradas: results. | [L12266](../WorkSpace.html#L12266) |
| cell | Resuelve una parte acotada de la operación de su módulo (cell). Entradas: v. | [L12268](../WorkSpace.html#L12268) |
| responseMarkdown | Prepara una respuesta legible para el historial de la solicitud. Entradas: summary, plan, results. | [L12278](../WorkSpace.html#L12278) |
| examples | Selecciona ejemplos aprobados y pertinentes del historial local. Entradas: question, scope. | [L12291](../WorkSpace.html#L12291) |
| words | Resuelve una parte acotada de la operación de su módulo (words). Entradas: s. | [L12293](../WorkSpace.html#L12293) |
| dataset | Exporta ejemplos realmente aplicados para un entrenamiento posterior. | [L12300](../WorkSpace.html#L12300) |
| suggestions | Convierte hallazgos revisados en registros pendientes de mejoras. Entradas: report. | [L12305](../WorkSpace.html#L12305) |
| changes | Obtiene los valores anteriores y posteriores que documentan una aplicación. Entradas: items. | [L12319](../WorkSpace.html#L12319) |
| values | Resuelve una parte acotada de la operación de su módulo (values). Entradas: r. | [L12326](../WorkSpace.html#L12326) |

### Consultas locales

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12338](../WorkSpace.html#L12338) |
| stem | Resuelve una parte acotada de la operación de su módulo (stem). Entradas: w. | [L12339](../WorkSpace.html#L12339) |
| words-2 | Resuelve una parte acotada de la operación de su módulo (words). Entradas: v. | [L12340](../WorkSpace.html#L12340) |
| terms | Resuelve una parte acotada de la operación de su módulo (terms). Entradas: v. | [L12341](../WorkSpace.html#L12341) |
| overlaps | Resuelve una parte acotada de la operación de su módulo (overlaps). Entradas: a, b. | [L12342](../WorkSpace.html#L12342) |
| matchTemplate | Resuelve valores o coincidencias para la operación actual (matchTemplate). Entradas: text. | [L12343](../WorkSpace.html#L12343) |
| read-3 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12354](../WorkSpace.html#L12354) |
| draw-7 | Actualiza la presentación del módulo desde sus datos locales. Entradas: host, result. | [L12396](../WorkSpace.html#L12396) |
| wsImportedElementPlan | Reconcilia identidades entrantes sin confundir copias ni códigos colisionados. Entradas: incoming, existing. | [L12413](../WorkSpace.html#L12413) |
| content | Resuelve una parte acotada de la operación de su módulo (content). Entradas: x. | [L12440](../WorkSpace.html#L12440) |
| wsMergeImportedElements | Combina elementos importados conservando la identidad y referencias locales. Entradas: incoming, existing. | [L12449](../WorkSpace.html#L12449) |
| ai.onclick | Resuelve una parte acotada de la operación de su módulo (ai.onclick). | [L12493](../WorkSpace.html#L12493) |
| b.onclick-10 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12497](../WorkSpace.html#L12497) |

### Consultas y navegación por código

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm-2 | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12515](../WorkSpace.html#L12515) |
| all | Resuelve una parte acotada de la operación de su módulo (all). | [L12518](../WorkSpace.html#L12518) |
| find-3 | Busca una coincidencia en el conjunto local del módulo. Entradas: code. | [L12520](../WorkSpace.html#L12520) |
| searchTerm | Resuelve una parte acotada de la operación de su módulo (searchTerm). Entradas: text. | [L12523](../WorkSpace.html#L12523) |
| freeSearch | Resuelve una parte acotada de la operación de su módulo (freeSearch). Entradas: text. | [L12527](../WorkSpace.html#L12527) |
| read-4 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12533](../WorkSpace.html#L12533) |
| open | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12553](../WorkSpace.html#L12553) |
| navigate | Conecta una acción con su editor o recorrido de navegación (navigate). Entradas: code, mode. | [L12555](../WorkSpace.html#L12555) |
| changeRequest | Resuelve una parte acotada de la operación de su módulo (changeRequest). Entradas: text. | [L12579](../WorkSpace.html#L12579) |
| actionRequest | Resuelve una parte acotada de la operación de su módulo (actionRequest). Entradas: text. | [L12584](../WorkSpace.html#L12584) |

### Solicitudes de IA y borradores

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial-2 | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12608](../WorkSpace.html#L12608) |
| ensure | Comprueba condiciones y datos antes de continuar (ensure). | [L12610](../WorkSpace.html#L12610) |
| create-2 | Crea el registro de este módulo con identidad nueva. Entradas: text, request. | [L12621](../WorkSpace.html#L12621) |
| update-4 | Actualiza el registro elegido conservando identidad e historial. Entradas: ids, status, response. | [L12637](../WorkSpace.html#L12637) |
| response | Conserva una respuesta vinculada a su solicitud de origen. Entradas: id, markdown. | [L12654](../WorkSpace.html#L12654) |
| message | Resuelve una parte acotada de la operación de su módulo (message). Entradas: text. | [L12656](../WorkSpace.html#L12656) |
| save-2 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: request. | [L12658](../WorkSpace.html#L12658) |
| openSection | Conecta una acción con su editor o recorrido de navegación (openSection). | [L12664](../WorkSpace.html#L12664) |
| selected | Resuelve valores o coincidencias para la operación actual (selected). | [L12671](../WorkSpace.html#L12671) |
| searchSection | Resuelve una parte acotada de la operación de su módulo (searchSection). Entradas: text. | [L12673](../WorkSpace.html#L12673) |
| open-2 | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12684](../WorkSpace.html#L12684) |
| install | Conecta una acción con su editor o recorrido de navegación (install). | [L12686](../WorkSpace.html#L12686) |
| evento-wsSaveCommand-onclick | Resuelve una parte acotada de la operación de su módulo (evento-wsSaveCommand-onclick). | [L12691](../WorkSpace.html#L12691) |
| send.onclick | Resuelve una parte acotada de la operación de su módulo (send.onclick). | [L12693](../WorkSpace.html#L12693) |
| saveRequest.onclick | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveRequest.onclick). | [L12695](../WorkSpace.html#L12695) |
| form.onsubmit | Resuelve una parte acotada de la operación de su módulo (form.onsubmit). Entradas: e. | [L12697](../WorkSpace.html#L12697) |
| view.onchange | Resuelve una parte acotada de la operación de su módulo (view.onchange). | [L12713](../WorkSpace.html#L12713) |
| b.onclick-11 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12716](../WorkSpace.html#L12716) |
| sendOne.onclick | Resuelve una parte acotada de la operación de su módulo (sendOne.onclick). | [L12719](../WorkSpace.html#L12719) |
| wsMatchesBaseView-2 | Aplica los filtros principales de la sección a un elemento. Entradas: r. | [L12726](../WorkSpace.html#L12726) |
| shortcut.onclick-2 | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L12731](../WorkSpace.html#L12731) |
| recover.onclick | Resuelve una parte acotada de la operación de su módulo (recover.onclick). | [L12735](../WorkSpace.html#L12735) |
| refresh | Sincroniza los controles con el estado vigente del módulo. | [L12741](../WorkSpace.html#L12741) |

### Edición local y conciliación de identidades

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsDefinitionView | Expone metadatos de una definición como campos de consulta y edición. Entradas: record. | [L12764](../WorkSpace.html#L12764) |
| wsReconcileImportData | Reconcilia alias de origen durante una importación validada. Entradas: input. | [L12770](../WorkSpace.html#L12770) |
| remap-2 | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: value. | [L12790](../WorkSpace.html#L12790) |
| wsResolveDefinition | Resuelve la identidad inequívoca de una definición existente. Entradas: reference, pkg. | [L12813](../WorkSpace.html#L12813) |
| wsExpandDefinitionBatches | Aplica criterios de lote a definiciones respetando la selección autorizada. Entradas: input, context. | [L12819](../WorkSpace.html#L12819) |
| evaluate-7 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: value, record. | [L12827](../WorkSpace.html#L12827) |
| edit-2 | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: source, op. | [L12831](../WorkSpace.html#L12831) |
| wsChangeSummary | Resume las cantidades, tipos y acciones de los cambios preparados. Entradas: host, changes, config. | [L12873](../WorkSpace.html#L12873) |
| prepare-3 | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: sql. | [L12895](../WorkSpace.html#L12895) |
| apply | Sincroniza el estado y los controles de la operación actual (apply). Entradas: result. | [L12904](../WorkSpace.html#L12904) |
| wsRuleChangeNotice | Informa la activación pendiente sin confundir guardar una definición con ejecutar sus acciones. | [L12911](../WorkSpace.html#L12911) |
| findSqlRecord | Resuelve un registro guardado por su código o identidad, conservando el tipo solicitado. | [L12918](../WorkSpace.html#L12918) |
| statementSqlRecord | Genera una actualización del registro guardado con valores SQL y referencias protegidas por el motor. | [L12925](../WorkSpace.html#L12925) |
| ruleActivationSql | Prepara la habilitación explícita como operación separada de la edición de lógica. | [L12937](../WorkSpace.html#L12937) |
| ruleManualSql | Prepara la aplicación revisada a la única sección de una regla sin habilitar eventos automáticos. | [L12939](../WorkSpace.html#L12939) |
| evento-closeConfig-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick). | [L12946](../WorkSpace.html#L12946) |
| approval.onchange-2 | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L12973](../WorkSpace.html#L12973) |
| sql.oninput-2 | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L12974](../WorkSpace.html#L12974) |
| visibility | Resuelve una parte acotada de la operación de su módulo (visibility). | [L12992](../WorkSpace.html#L12992) |
| open.onclick | Conecta una acción con su editor o recorrido de navegación (open.onclick). | [L12994](../WorkSpace.html#L12994) |
| wsOpenRecordSql | Abre el mismo editor SQL para elementos, secciones, campos, reglas, clasificaciones y tipos. | [L12999](../WorkSpace.html#L12999) |

### Modos de uso y contexto SQL

| Marcador | Propósito | Código |
| --- | --- | --- |
| q | Resuelve una parte acotada de la operación de su módulo (q). Entradas: v. | [L13021](../WorkSpace.html#L13021) |
| n | Resuelve una parte acotada de la operación de su módulo (n). Entradas: v. | [L13022](../WorkSpace.html#L13022) |
| data-2 | Resuelve una parte acotada de la operación de su módulo (data). Entradas: v. | [L13023](../WorkSpace.html#L13023) |
| render-3 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. Entradas: ctx. | [L13042](../WorkSpace.html#L13042) |
| prompt | Compone instrucciones y contexto SQL para una solicitud autorizada de IA. Entradas: ctx, objective, chat. | [L13077](../WorkSpace.html#L13077) |
| globalThis.wsSaveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (wsSaveText). Entradas: content, name, mime. | [L13083](../WorkSpace.html#L13083) |
| localStatus | Anuncia también desde el botón principal los resultados y errores del archivo local. | [L13095](../WorkSpace.html#L13095) |
| native-2 | Resuelve una parte acotada de la operación de su módulo (native). | [L13099](../WorkSpace.html#L13099) |
| canRemember | Resuelve una parte acotada de la operación de su módulo (canRemember). | [L13100](../WorkSpace.html#L13100) |
| pref | Resuelve una parte acotada de la operación de su módulo (pref). Entradas: key. | [L13101](../WorkSpace.html#L13101) |
| r.onsuccess-22 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L13101](../WorkSpace.html#L13101) |
| r.onerror-22 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L13101](../WorkSpace.html#L13101) |
| put | Resuelve una parte acotada de la operación de su módulo (put). Entradas: key, value. | [L13102](../WorkSpace.html#L13102) |
| tx.oncomplete-6 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L13105](../WorkSpace.html#L13105) |
| tx.onerror-10 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L13105](../WorkSpace.html#L13105) |
| render-4 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L13107](../WorkSpace.html#L13107) |
| recordSaved | Registra fecha y destino solo después de una escritura confirmada. Entradas: name, method. | [L13130](../WorkSpace.html#L13130) |
| save-3 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. | [L13138](../WorkSpace.html#L13138) |
| forget | Olvida el destino recordado sin borrar el archivo ni la fecha de guardado. | [L13183](../WorkSpace.html#L13183) |
| bind | Asocia los controles de backup con su estado y las opciones de destino. Entradas: button, status. | [L13190](../WorkSpace.html#L13190) |
| button.onclick | Resuelve una parte acotada de la operación de su módulo (button.onclick). | [L13198](../WorkSpace.html#L13198) |
| lastSaved | Resuelve una parte acotada de la operación de su módulo (lastSaved). | [L13202](../WorkSpace.html#L13202) |
| fileName | Resuelve una parte acotada de la operación de su módulo (fileName). | [L13202](../WorkSpace.html#L13202) |
| syncPreference | Lee o escribe estado de este dispositivo fuera del backup portable. | [L13209](../WorkSpace.html#L13209) |
| persistSyncState | Serializa las preferencias para no reemplazar un resultado nuevo con uno anterior. | [L13211](../WorkSpace.html#L13211) |
| renderSyncStatus | Mantiene el estado y las fechas disponibles también fuera de Configuración. | [L13213](../WorkSpace.html#L13213) |
| reportSyncStatus | Registra el último resultado y actualiza la región viva sin mover el foco. | [L13221](../WorkSpace.html#L13221) |
| markLocalPending | Conserva la marca de cambios hasta un guardado local confirmado. | [L13223](../WorkSpace.html#L13223) |
| synchronizationSnapshot | Compara datos reales sin incluir fechas de exportación ni secretos de conexión. | [L13225](../WorkSpace.html#L13225) |
| synchronizeDestinations | Guarda cada destino elegido y comunica éxito parcial, cancelación o conflicto por separado. | [L13228](../WorkSpace.html#L13228) |
| scheduleSynchronization | Programa solo destinos disponibles y no abre selectores ni reintenta conflictos en bucle. | [L13251](../WorkSpace.html#L13251) |
| checkSynchronization | Detecta cambios de sesiones o configuración que no pasaron por una edición de elementos. | [L13258](../WorkSpace.html#L13258) |
| globalThis.wsDatabaseBrowser | Resuelve una parte acotada de la operación de su módulo (wsDatabaseBrowser). Entradas: host, sql. | [L13268](../WorkSpace.html#L13268) |
| add-4 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: name, count, fields, query. | [L13275](../WorkSpace.html#L13275) |
| listSqlRecords | Busca entre los registros de un tipo sin imponer el límite de las consultas de ejemplo. | [L13285](../WorkSpace.html#L13285) |
| loadConfig-3 | Recupera preferencias y aplica los valores compatibles con esta instalación. | [L13294](../WorkSpace.html#L13294) |
| current | Resuelve el modo actual conservando compatibilidad con preferencias previas. | [L13316](../WorkSpace.html#L13316) |
| profile | Resuelve el perfil Básico o Enterprise y su compatibilidad con modos anteriores. | [L13318](../WorkSpace.html#L13318) |
| refresh-2 | Sincroniza los controles con el estado vigente del módulo. | [L13320](../WorkSpace.html#L13320) |
| setExperience | Persiste perfil y herramientas de interfaz por separado sin cambiar los registros. Entradas: nextProfile, developer. | [L13333](../WorkSpace.html#L13333) |
| mode.onchange | Resuelve una parte acotada de la operación de su módulo (mode.onchange). | [L13339](../WorkSpace.html#L13339) |
| usageProfile.onchange | Resuelve una parte acotada de la operación de su módulo (usageProfile.onchange). | [L13340](../WorkSpace.html#L13340) |
| interfaceMode.onchange | Resuelve una parte acotada de la operación de su módulo (interfaceMode.onchange). | [L13341](../WorkSpace.html#L13341) |
| storage.onchange | Resuelve una parte acotada de la operación de su módulo (storage.onchange). | [L13342](../WorkSpace.html#L13342) |
| skip.onclick | Resuelve una parte acotada de la operación de su módulo (skip.onclick). Entradas: e. | [L13345](../WorkSpace.html#L13345) |

### Configuración organizada

| Marcador | Propósito | Código |
| --- | --- | --- |
| settingsGroup | Crea una región con un encabezado al que se puede saltar con teclado o lector de pantalla. | [L13371](../WorkSpace.html#L13371) |
| settingsSubsection | Ajusta la jerarquía de los encabezados al conservar un bloque dentro de su apartado. | [L13377](../WorkSpace.html#L13377) |
| refreshSettingsTools | Mantiene visibles las opciones avanzadas solo cuando el modo de desarrollo está habilitado. | [L13410](../WorkSpace.html#L13410) |
