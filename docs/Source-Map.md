# Mapa del código de WorkSpace

Motor 1.5.1-work.3, build 39. Comentarios verificados: 40 HTML, 143 CSS y 1.358 JavaScript, 1.541 en total; todos con KWComment. Buscá KWComment WS:FUNCION para navegar funciones o KWComment WS:MODULO para bloques. Índice regenerado desde comentarios sintácticos; 1022 funciones/manejadores y 17 módulos de auditoría. Los callbacks breves se describen en la función contenedora. Las implementaciones históricas se conservan y las asignaciones posteriores determinan el comportamiento vigente.

## Módulos

| Marcador | Propósito | Código |
| --- | --- | --- |
| rules | Motor de reglas | [L2961](../WorkSpace.html#L2961) |
| storage | Persistencia local | [L3995](../WorkSpace.html#L3995) |
| rule-sql | SQL de reglas | [L6570](../WorkSpace.html#L6570) |
| audit | Lectura del código público | [L8864](../WorkSpace.html#L8864) |
| plan | Planificación y validación | [L9049](../WorkSpace.html#L9049) |
| sql | SQL de Workspace | [L9672](../WorkSpace.html#L9672) |
| import | Importación | [L10010](../WorkSpace.html#L10010) |
| assistant | Asistente de IA | [L10345](../WorkSpace.html#L10345) |
| sync-merge | Base común y combinación de sincronización | [L11800](../WorkSpace.html#L11800) |
| integrations | Integraciones | [L11852](../WorkSpace.html#L11852) |
| learning | Aprendizaje | [L12270](../WorkSpace.html#L12270) |
| commands | Consultas locales | [L12409](../WorkSpace.html#L12409) |
| natural | Consultas y navegación por código | [L12586](../WorkSpace.html#L12586) |
| requests | Solicitudes de IA y borradores | [L12670](../WorkSpace.html#L12670) |
| database | Edición local y conciliación de identidades | [L12837](../WorkSpace.html#L12837) |
| experience | Modos de uso y contexto SQL | [L13093](../WorkSpace.html#L13093) |
| settings | Configuración organizada | [L13457](../WorkSpace.html#L13457) |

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
| prepareElement | Prepara un elemento y valida sus campos antes de escribirlo. Entradas: item, old, . | [L4047](../WorkSpace.html#L4047) |
| kindSelect.onchange | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L4126](../WorkSpace.html#L4126) |
| sqlFields | Reutiliza las rutas del editor visual y expone las estructuras editables sin permitir cambiar identidades. | [L4213](../WorkSpace.html#L4213) |
| sqlLiteral | Evalúa valores constantes de INSERT; impide convertir silenciosamente una referencia a columna en NULL. | [L4215](../WorkSpace.html#L4215) |
| sqlCreate | Construye un registro nuevo con valores tipados, claves generadas y las mismas rutas y validadores del editor. | [L4220](../WorkSpace.html#L4220) |
| sqlSchema | Publica el contrato vigente para el editor y el contexto de IA, sin datos de usuario ni credenciales. | [L4244](../WorkSpace.html#L4244) |
| wsDisplayFields | Resuelve una parte acotada de la operación de su módulo (wsDisplayFields). | [L4249](../WorkSpace.html#L4249) |
| wsRecordFields | Obtiene los campos visibles o editables del tipo de registro actual. Entradas: context. | [L4255](../WorkSpace.html#L4255) |
| wsValue | Lee un campo del registro según su ruta y tipo. Entradas: r, f. | [L4274](../WorkSpace.html#L4274) |
| wsSet | Asigna un campo usando el adaptador del tipo de registro. Entradas: r, f, v. | [L4278](../WorkSpace.html#L4278) |
| wsRows | Obtiene los elementos o definiciones de la sección y tipo activos. | [L4285](../WorkSpace.html#L4285) |
| wsOptions | Resuelve opciones declaradas o derivadas de una clasificación. Entradas: f, id. | [L4300](../WorkSpace.html#L4300) |
| wsRelationName | Obtiene el nombre visible de un registro relacionado. Entradas: r. | [L4304](../WorkSpace.html#L4304) |
| wsRelationText | Construye el texto usado para buscar una relación. Entradas: r. | [L4311](../WorkSpace.html#L4311) |
| wsRelationPicker | Construye el buscador visual de relaciones sin exigir identidades técnicas. Entradas: label, initial, . | [L4320](../WorkSpace.html#L4320) |
| storeSelection | Resuelve una parte acotada de la operación de su módulo (storeSelection). | [L4336](../WorkSpace.html#L4336) |
| draw-2 | Actualiza la presentación del módulo desde sus datos locales. | [L4341](../WorkSpace.html#L4341) |
| host.wsSetSelection | Resuelve una parte acotada de la operación de su módulo (host.wsSetSelection). Entradas: values, reset. | [L4376](../WorkSpace.html#L4376) |
| search.oninput | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L4382](../WorkSpace.html#L4382) |
| fold.ontoggle | Resuelve una parte acotada de la operación de su módulo (fold.ontoggle). | [L4383](../WorkSpace.html#L4383) |
| wsDataExpression | Representa datos literales como expresiones del dialecto SQL interno. Entradas: value. | [L4387](../WorkSpace.html#L4387) |
| wsReadableValue | Presenta listas y propiedades como texto legible, sin exigir editar JSON. Entradas: value. | [L4393](../WorkSpace.html#L4393) |
| wsStructuredEditor | Construye controles visuales recursivos para listas, propiedades y valores tipados. Entradas: host, initial, onChange, name, rootType. | [L4401](../WorkSpace.html#L4401) |
| changed-2 | Publica el valor validado del editor visual a su borrador. | [L4405](../WorkSpace.html#L4405) |
| part | Construye un valor o fragmento del editor recursivo y su lectura tipada. Entradas: container, current, label, depth, fixedType. | [L4406](../WorkSpace.html#L4406) |
| paint | Reconstruye los controles del borrador actual sin escribir en la base. Entradas: next. | [L4413](../WorkSpace.html#L4413) |
| getter | Resuelve valores o coincidencias para la operación actual (getter). | [L4416](../WorkSpace.html#L4416) |
| getter-2 | Resuelve valores o coincidencias para la operación actual (getter). | [L4419](../WorkSpace.html#L4419) |
| append | Agrega un control de valor o propiedad al grupo visual correspondiente. Entradas: key, item. | [L4420](../WorkSpace.html#L4420) |
| getter-3 | Resuelve valores o coincidencias para la operación actual (getter). | [L4433](../WorkSpace.html#L4433) |
| getter-4 | Resuelve valores o coincidencias para la operación actual (getter). | [L4434](../WorkSpace.html#L4434) |
| getter-5 | Resuelve valores o coincidencias para la operación actual (getter). | [L4439](../WorkSpace.html#L4439) |
| type.onchange | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L4442](../WorkSpace.html#L4442) |
| draw-3 | Actualiza la presentación del módulo desde sus datos locales. | [L4445](../WorkSpace.html#L4445) |
| host.wsGetValue | Resuelve una parte acotada de la operación de su módulo (host.wsGetValue). | [L4447](../WorkSpace.html#L4447) |
| host.wsSetValue | Resuelve una parte acotada de la operación de su módulo (host.wsSetValue). Entradas: v. | [L4448](../WorkSpace.html#L4448) |
| wsControl | Construye el control visual adecuado para el tipo de campo. Entradas: f, value, id, blank. | [L4451](../WorkSpace.html#L4451) |
| wsReadControl | Lee y valida el valor tipado de un control visual. Entradas: node, f. | [L4547](../WorkSpace.html#L4547) |
| wsReadInputs | Aplica los valores de los controles al borrador del registro. Entradas: host, item, fields. | [L4582](../WorkSpace.html#L4582) |
| ownRelationId | Resuelve una parte acotada de la operación de su módulo (ownRelationId). | [L4612](../WorkSpace.html#L4612) |
| change | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4616](../WorkSpace.html#L4616) |
| change-2 | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4621](../WorkSpace.html#L4621) |
| wsRelationRows | Recupera los registros que pueden mostrarse como relaciones. | [L4640](../WorkSpace.html#L4640) |
| wsDrawRelations | Actualiza los controles visuales de relaciones del editor. | [L4647](../WorkSpace.html#L4647) |
| wsValidateRelations | Rechaza relaciones propias y ciclos de parentesco. Entradas: item, rows. | [L4654](../WorkSpace.html#L4654) |
| wsReviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsReviewButton.onclick). | [L4685](../WorkSpace.html#L4685) |
| openWsElement-3 | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element. | [L4703](../WorkSpace.html#L4703) |
| updateFieldChoices | Sincroniza el estado y los controles de la operación actual (updateFieldChoices). | [L4789](../WorkSpace.html#L4789) |
| evento-newTask-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick). | [L4857](../WorkSpace.html#L4857) |
| evento-wsElementCancel-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick). | [L4866](../WorkSpace.html#L4866) |
| evento-wsElementForm-onsubmit-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). Entradas: e. | [L4870](../WorkSpace.html#L4870) |
| syncDefinitionAdapters | Actualiza adaptadores de secciones y campos desde las definiciones validadas. Entradas: config. | [L4993](../WorkSpace.html#L4993) |
| applyQuickEdit-2 | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). Entradas: task, field, value. | [L5049](../WorkSpace.html#L5049) |
| wsText | Obtiene la representación breve de un valor para tablas y filtros. Entradas: v, f. | [L5074](../WorkSpace.html#L5074) |
| wsRelatedRecordLink | Construye un enlace accesible al registro relacionado. Entradas: record, label. | [L5087](../WorkSpace.html#L5087) |
| wsRenderValue | Presenta un campo respetando tipo, formato y referencias disponibles. Entradas: host, r, f. | [L5094](../WorkSpace.html#L5094) |
| name | Genera una representación estable y legible del dato (name). Entradas: value. | [L5100](../WorkSpace.html#L5100) |
| wsChangeCycle | Calcula el cambio de ciclo y conserva las propiedades que no se editan. Entradas: old, target, . | [L5147](../WorkSpace.html#L5147) |
| wsSyncAutomaticCycles | Actualiza ciclos locales solo en los registros configurados para ese comportamiento. | [L5162](../WorkSpace.html#L5162) |
| wsDeadlineField | Resuelve una parte acotada de la operación de su módulo (wsDeadlineField). Entradas: id. | [L5177](../WorkSpace.html#L5177) |
| wsDeadlineTimestamp | Resuelve fecha, hora y zona de un vencimiento. Entradas: value, type. | [L5183](../WorkSpace.html#L5183) |
| wsTemporalState | Clasifica el estado temporal de un elemento para vistas y filtros. Entradas: record, now. | [L5198](../WorkSpace.html#L5198) |
| taskDueAlerts-2 | Calcula avisos de vencimiento sin modificar los elementos. Entradas: records, now. | [L5225](../WorkSpace.html#L5225) |
| matchesDueFilter-2 | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). Entradas: record, value, now. | [L5235](../WorkSpace.html#L5235) |
| wsMatchesBaseView | Aplica los filtros principales de la sección a un elemento. Entradas: record. | [L5240](../WorkSpace.html#L5240) |
| publishTaskAlerts-2 | Anuncia los avisos que corresponden a los registros consultados. Entradas: records, now. | [L5253](../WorkSpace.html#L5253) |
| wsUpdateDueFilterCounts | Actualiza los contadores de vencimiento con los mismos filtros de la tabla. Entradas: records, now. | [L5281](../WorkSpace.html#L5281) |
| upgradeOperationalDefinitions | Resuelve una parte acotada de la operación de su módulo (upgradeOperationalDefinitions). Entradas: config. | [L5299](../WorkSpace.html#L5299) |
| wsNormalizeFilterAliases | Interpreta o adapta datos conservando los límites del motor (wsNormalizeFilterAliases). Entradas: fields, filters. | [L5309](../WorkSpace.html#L5309) |
| wsBulkFields | Resuelve una parte acotada de la operación de su módulo (wsBulkFields). | [L5327](../WorkSpace.html#L5327) |
| wsBuildBulkField | Construye un control tipado para una modificación por lote. Entradas: field, templateId. | [L5334](../WorkSpace.html#L5334) |
| showHint | Construye o actualiza los controles y la representación visible (showHint). Entradas: text. | [L5347](../WorkSpace.html#L5347) |
| reset | Resuelve una parte acotada de la operación de su módulo (reset). | [L5349](../WorkSpace.html#L5349) |
| wsReadBulkField | Interpreta la opción elegida sin confundir no cambiar, cero, falso y vacío. Entradas: wrap, field. | [L5376](../WorkSpace.html#L5376) |
| wsRefreshTransfer | Actualiza destinos y opciones de copia o movimiento. | [L5405](../WorkSpace.html#L5405) |
| wsSourceKeys | Resuelve una parte acotada de la operación de su módulo (wsSourceKeys). Entradas: data. | [L5416](../WorkSpace.html#L5416) |
| visit-2 | Resuelve una parte acotada de la operación de su módulo (visit). Entradas: n. | [L5418](../WorkSpace.html#L5418) |
| wsCheckDestinationRule | Comprueba compatibilidad entre la regla y la sección de destino. Entradas: data, template. | [L5431](../WorkSpace.html#L5431) |
| wsNextFieldKey | Genera una clave de campo que no colisiona con las existentes. Entradas: pkg, base. | [L5436](../WorkSpace.html#L5436) |
| wsTransferSelection | Prepara copias o movimientos del conjunto seleccionado conservando referencias. Entradas: mode, targetId, explicitRows. | [L5442](../WorkSpace.html#L5442) |
| wsTransferAction | Resuelve una parte acotada de la operación de su módulo (wsTransferAction). Entradas: mode, target. | [L5526](../WorkSpace.html#L5526) |
| wsFilterData | Obtiene el valor de un campo para los filtros universales. | [L5538](../WorkSpace.html#L5538) |
| wsMatchesFilters | Evalúa las condiciones de filtro configuradas para la vista. Entradas: r. | [L5542](../WorkSpace.html#L5542) |
| syncTemplateControls-2 | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). Entradas: force. | [L5564](../WorkSpace.html#L5564) |
| check.onchange-2 | Comprueba condiciones y datos antes de continuar (check.onchange). | [L5627](../WorkSpace.html#L5627) |
| x.onchange-2 | Resuelve una parte acotada de la operación de su módulo (x.onchange). | [L5641](../WorkSpace.html#L5641) |
| update | Actualiza el registro elegido conservando identidad e historial. | [L5694](../WorkSpace.html#L5694) |
| captureCurrentView-2 | Captura columnas, filtros y orden de la vista actual. | [L5717](../WorkSpace.html#L5717) |
| restoreTemplateView-2 | Recupera la vista guardada de la sección. Entradas: id. | [L5726](../WorkSpace.html#L5726) |
| evento-clearFilters-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick). | [L5749](../WorkSpace.html#L5749) |
| wsAppendRecordContent | Agrega el contenido del registro a su presentación detallada. Entradas: host, record, fields. | [L5782](../WorkSpace.html#L5782) |
| wsUpdateEditorPreview | Actualiza la vista previa del borrador sin guardarlo. | [L5828](../WorkSpace.html#L5828) |
| wsPreviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsPreviewButton.onclick). | [L5841](../WorkSpace.html#L5841) |
| wsDetail | Construye el detalle de un registro con sus campos e historial. Entradas: r, fields, key. | [L5849](../WorkSpace.html#L5849) |
| wsMoveRecord | Prepara y valida el movimiento de un registro a otra sección. Entradas: key, direction. | [L5918](../WorkSpace.html#L5918) |
| getKey | Resuelve valores o coincidencias para la operación actual (getKey). Entradas: record. | [L5922](../WorkSpace.html#L5922) |
| render-2 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L5948](../WorkSpace.html#L5948) |
| moveUp.onclick | Resuelve una parte acotada de la operación de su módulo (moveUp.onclick). | [L6046](../WorkSpace.html#L6046) |
| moveDown.onclick | Resuelve una parte acotada de la operación de su módulo (moveDown.onclick). | [L6047](../WorkSpace.html#L6047) |
| evento-taskList-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). Entradas: e. | [L6067](../WorkSpace.html#L6067) |
| evento-applyBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick). | [L6136](../WorkSpace.html#L6136) |
| wsArchive | Archiva o restaura un registro y mantiene su historial. Entradas: restore. | [L6183](../WorkSpace.html#L6183) |
| evento-archiveBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick). | [L6217](../WorkSpace.html#L6217) |
| evento-restoreBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick). | [L6218](../WorkSpace.html#L6218) |
| evento-deleteBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick). | [L6221](../WorkSpace.html#L6221) |
| wsRefreshCycleChoices | Sincroniza el estado y los controles de la operación actual (wsRefreshCycleChoices). | [L6276](../WorkSpace.html#L6276) |
| evento-migrateBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick). | [L6289](../WorkSpace.html#L6289) |
| wsLabeled | Asocia un texto visible con su control de formulario. Entradas: host, label, node. | [L6303](../WorkSpace.html#L6303) |
| wsSelect | Construye una lista de opciones con el valor seleccionado. Entradas: choices, value. | [L6310](../WorkSpace.html#L6310) |
| wsExpressionEditor | Edita expresiones declarativas mediante tablas y controles visuales. Entradas: host, initial, onChange, fields, label. | [L6321](../WorkSpace.html#L6321) |
| ruleChoices | Resuelve una parte acotada de la operación de su módulo (ruleChoices). | [L6332](../WorkSpace.html#L6332) |
| publish | Propaga el borrador visual y vuelve a dibujar su representación. | [L6333](../WorkSpace.html#L6333) |
| rowFor | Construye una fila con encabezado, valor y acciones para una expresión. Entradas: name, depth. | [L6335](../WorkSpace.html#L6335) |
| addExpression | Agrega recursivamente una expresión y sus argumentos al editor visual. Entradas: x, replace, name, depth. | [L6340](../WorkSpace.html#L6340) |
| own-2 | Resuelve una parte acotada de la operación de su módulo (own). Entradas: key. | [L6344](../WorkSpace.html#L6344) |
| set | Resuelve una parte acotada de la operación de su módulo (set). Entradas: next. | [L6348](../WorkSpace.html#L6348) |
| modeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (modeSelect.onchange). | [L6349](../WorkSpace.html#L6349) |
| mutate | Resuelve una parte acotada de la operación de su módulo (mutate). Entradas: fn. | [L6356](../WorkSpace.html#L6356) |
| op.onchange | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6373](../WorkSpace.html#L6373) |
| select.onchange | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6380](../WorkSpace.html#L6380) |
| input.onchange | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6382](../WorkSpace.html#L6382) |
| select.onchange-2 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6386](../WorkSpace.html#L6386) |
| select.onchange-3 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6388](../WorkSpace.html#L6388) |
| select.onchange-4 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6391](../WorkSpace.html#L6391) |
| keyInput.onchange | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6395](../WorkSpace.html#L6395) |
| keyInput.onchange-2 | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6404](../WorkSpace.html#L6404) |
| typeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6416](../WorkSpace.html#L6416) |
| commit | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6421](../WorkSpace.html#L6421) |
| typeSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6422](../WorkSpace.html#L6422) |
| cells.value.lastElementChild.onchange | Resuelve una parte acotada de la operación de su módulo (cells.value.lastElementChild.onchange). | [L6427](../WorkSpace.html#L6427) |
| paint-2 | Reconstruye los controles del borrador actual sin escribir en la base. | [L6432](../WorkSpace.html#L6432) |
| wsSqlQuoteText | Escapa un literal de texto del SQL interno. Entradas: value. | [L6437](../WorkSpace.html#L6437) |
| wsSqlQuoteName | Escapa un nombre de campo del SQL interno. Entradas: value. | [L6441](../WorkSpace.html#L6441) |
| wsSqlFieldName | Resuelve una etiqueta visible de campo sin introducir ambigüedad. Entradas: key, fields. | [L6445](../WorkSpace.html#L6445) |
| wsSqlTemplateName | Obtiene el nombre inequívoco de una sección para mostrar SQL. Entradas: id. | [L6453](../WorkSpace.html#L6453) |
| wsSqlRuleName | Obtiene el nombre inequívoco de una regla para mostrar SQL. Entradas: id. | [L6458](../WorkSpace.html#L6458) |
| wsSqlSnake | Resuelve una parte acotada de la operación de su módulo (wsSqlSnake). Entradas: name. | [L6465](../WorkSpace.html#L6465) |
| wsSqlFormatExpr | Representa una expresión declarativa mediante el dialecto SQL interno. Entradas: x, fields. | [L6469](../WorkSpace.html#L6469) |
| v-2 | Resuelve una parte acotada de la operación de su módulo (v). Entradas: i. | [L6491](../WorkSpace.html#L6491) |
| wsSqlFormatRule | Genera SQL a partir de la configuración visual de una regla. Entradas: draft, fields. | [L6509](../WorkSpace.html#L6509) |
| wsSqlTokenize | Divide SQL en tokens con posición para informar errores de sintaxis. Entradas: source. | [L6539](../WorkSpace.html#L6539) |
| push | Resuelve una parte acotada de la operación de su módulo (push). Entradas: type, value, startLine, startCol. | [L6542](../WorkSpace.html#L6542) |

### SQL de reglas

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsSqlParse | Interpreta el dialecto SQL de reglas y produce una definición validable. Entradas: source, base, fields, sandbox. | [L6571](../WorkSpace.html#L6571) |
| peek | Resuelve una parte acotada de la operación de su módulo (peek). Entradas: v. | [L6574](../WorkSpace.html#L6574) |
| take | Resuelve una parte acotada de la operación de su módulo (take). | [L6575](../WorkSpace.html#L6575) |
| fail | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message, t. | [L6576](../WorkSpace.html#L6576) |
| need | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L6577](../WorkSpace.html#L6577) |
| maybe | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L6578](../WorkSpace.html#L6578) |
| collectBaseFields | Resuelve una parte acotada de la operación de su módulo (collectBaseFields). Entradas: node. | [L6580](../WorkSpace.html#L6580) |
| resolveTemplate | Resuelve una parte acotada de la operación de su módulo (resolveTemplate). Entradas: name, t. | [L6582](../WorkSpace.html#L6582) |
| resolveRule | Resuelve una parte acotada de la operación de su módulo (resolveRule). Entradas: name, t. | [L6583](../WorkSpace.html#L6583) |
| resolveTargetField | Resuelve una parte acotada de la operación de su módulo (resolveTargetField). Entradas: name, templateId, t. | [L6584](../WorkSpace.html#L6584) |
| resolveField | Resuelve una parte acotada de la operación de su módulo (resolveField). Entradas: name, t. | [L6585](../WorkSpace.html#L6585) |
| primary | Resuelve una parte acotada de la operación de su módulo (primary). | [L6594](../WorkSpace.html#L6594) |
| call | Resuelve una parte acotada de la operación de su módulo (call). Entradas: name, args, t. | [L6636](../WorkSpace.html#L6636) |
| expr | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: min. | [L6671](../WorkSpace.html#L6671) |
| drawUniversalRule | Construye el editor visual de reglas y su representación SQL de desarrollo. Entradas: host, draft, id. | [L6740](../WorkSpace.html#L6740) |
| refreshSqlView | Sincroniza el estado y los controles de la operación actual (refreshSqlView). | [L6747](../WorkSpace.html#L6747) |
| cb.onchange-2 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6773](../WorkSpace.html#L6773) |
| cb.onchange-3 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6800](../WorkSpace.html#L6800) |
| conditionParts | Resuelve una parte acotada de la operación de su módulo (conditionParts). | [L6820](../WorkSpace.html#L6820) |
| simpleAtom | Resuelve una parte acotada de la operación de su módulo (simpleAtom). Entradas: c. | [L6829](../WorkSpace.html#L6829) |
| renderConditions | Construye o actualiza los controles y la representación visible (renderConditions). | [L6838](../WorkSpace.html#L6838) |
| commit-2 | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6863](../WorkSpace.html#L6863) |
| drawRows | Construye o actualiza los controles y la representación visible (drawRows). | [L6865](../WorkSpace.html#L6865) |
| op.onchange-2 | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6869](../WorkSpace.html#L6869) |
| field.onchange | Resuelve una parte acotada de la operación de su módulo (field.onchange). | [L6873](../WorkSpace.html#L6873) |
| type.onchange-2 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6880](../WorkSpace.html#L6880) |
| valueSelect.onchange | Resuelve una parte acotada de la operación de su módulo (valueSelect.onchange). | [L6884](../WorkSpace.html#L6884) |
| input.onchange-2 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6888](../WorkSpace.html#L6888) |
| joinSelect.onchange | Resuelve una parte acotada de la operación de su módulo (joinSelect.onchange). | [L6894](../WorkSpace.html#L6894) |
| renderConditionAdvanced | Construye o actualiza los controles y la representación visible (renderConditionAdvanced). | [L6906](../WorkSpace.html#L6906) |
| renderActions | Construye o actualiza los controles y la representación visible (renderActions). | [L6920](../WorkSpace.html#L6920) |
| type.onchange-3 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6931](../WorkSpace.html#L6931) |
| templateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (templateSelect.onchange). | [L6935](../WorkSpace.html#L6935) |
| matchSelect.onchange | Resuelve valores o coincidencias para la operación actual (matchSelect.onchange). | [L6939](../WorkSpace.html#L6939) |
| fieldChoice.onchange | Resuelve una parte acotada de la operación de su módulo (fieldChoice.onchange). | [L6948](../WorkSpace.html#L6948) |
| target.onchange | Resuelve una parte acotada de la operación de su módulo (target.onchange). | [L6956](../WorkSpace.html#L6956) |
| renderInputs | Construye o actualiza los controles y la representación visible (renderInputs). | [L6985](../WorkSpace.html#L6985) |
| key.onchange | Resuelve una parte acotada de la operación de su módulo (key.onchange). | [L6990](../WorkSpace.html#L6990) |
| label.onchange | Genera una representación estable y legible del dato (label.onchange). | [L6991](../WorkSpace.html#L6991) |
| typeChoice.onchange | Resuelve una parte acotada de la operación de su módulo (typeChoice.onchange). | [L6992](../WorkSpace.html#L6992) |
| required.onchange | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L6993](../WorkSpace.html#L6993) |
| renderParameters | Construye o actualiza los controles y la representación visible (renderParameters). | [L6999](../WorkSpace.html#L6999) |
| input.onchange-3 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L7005](../WorkSpace.html#L7005) |
| renameReference | Resuelve una parte acotada de la operación de su módulo (renameReference). Entradas: node. | [L7005](../WorkSpace.html#L7005) |
| renderOutput | Construye o actualiza los controles y la representación visible (renderOutput). | [L7019](../WorkSpace.html#L7019) |
| renderDependencies | Construye o actualiza los controles y la representación visible (renderDependencies). | [L7029](../WorkSpace.html#L7029) |
| select.onchange-5 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L7034](../WorkSpace.html#L7034) |
| drawTemplateFields | Construye el editor visual de campos de una sección. Entradas: host, draft. | [L7093](../WorkSpace.html#L7093) |
| draw-4 | Actualiza la presentación del módulo desde sus datos locales. | [L7114](../WorkSpace.html#L7114) |
| name.oninput | Genera una representación estable y legible del dato (name.oninput). | [L7122](../WorkSpace.html#L7122) |
| type.onchange-4 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L7139](../WorkSpace.html#L7139) |
| role.onchange | Resuelve una parte acotada de la operación de su módulo (role.onchange). | [L7151](../WorkSpace.html#L7151) |
| required.onchange-2 | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L7161](../WorkSpace.html#L7161) |
| inTable.onchange | Resuelve una parte acotada de la operación de su módulo (inTable.onchange). | [L7169](../WorkSpace.html#L7169) |
| show.onchange | Construye o actualiza los controles y la representación visible (show.onchange). | [L7188](../WorkSpace.html#L7188) |
| options.onchange | Resuelve una parte acotada de la operación de su módulo (options.onchange). | [L7200](../WorkSpace.html#L7200) |
| classification.onchange | Resuelve una parte acotada de la operación de su módulo (classification.onchange). | [L7211](../WorkSpace.html#L7211) |
| checkbox.onchange | Comprueba condiciones y datos antes de continuar (checkbox.onchange). | [L7296](../WorkSpace.html#L7296) |
| cb.onchange-4 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L7327](../WorkSpace.html#L7327) |
| drawAdmin-2 | Construye o actualiza los controles y la representación visible (drawAdmin). | [L7336](../WorkSpace.html#L7336) |
| evento-adminCreate-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick). | [L7387](../WorkSpace.html#L7387) |
| evento-adminRename-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick). | [L7392](../WorkSpace.html#L7392) |
| wsDownload | Prepara una descarga portable de Workspace. Entradas: data, name. | [L7402](../WorkSpace.html#L7402) |
| buildBackupData-2 | Construye el backup portable con estructura, elementos, configuración e historial. | [L7415](../WorkSpace.html#L7415) |
| updateExportScopeHelp | Sincroniza el estado y los controles de la operación actual (updateExportScopeHelp). | [L7479](../WorkSpace.html#L7479) |
| wsRuleDependencies | Resuelve las dependencias transitivas de las reglas elegidas. Entradas: r. | [L7492](../WorkSpace.html#L7492) |
| walk | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7495](../WorkSpace.html#L7495) |
| wsValidateRulePackage | Comprueba estructura y referencias de un paquete de reglas. Entradas: incoming, current. | [L7504](../WorkSpace.html#L7504) |
| wsRuleExport | Exporta reglas seleccionadas junto con sus dependencias necesarias. Entradas: selectedOnly. | [L7529](../WorkSpace.html#L7529) |
| wsExport | Construye una exportación según el alcance elegido. Entradas: scope. | [L7545](../WorkSpace.html#L7545) |
| walk-2 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7594](../WorkSpace.html#L7594) |
| wsDownloadText | Prepara una descarga de texto con nombre y tipo explícitos. Entradas: content, name, mime. | [L7646](../WorkSpace.html#L7646) |
| wsExchangeRows | Obtiene los registros incluidos en el alcance de intercambio. Entradas: rows. | [L7652](../WorkSpace.html#L7652) |
| wsExchangeText | Representa registros como CSV o Markdown. Entradas: rows, format. | [L7659](../WorkSpace.html#L7659) |
| value | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L7662](../WorkSpace.html#L7662) |
| quote | Resuelve una parte acotada de la operación de su módulo (quote). Entradas: v. | [L7664](../WorkSpace.html#L7664) |
| fillCalendarEditor | Sincroniza el estado y los controles de la operación actual (fillCalendarEditor). | [L7719](../WorkSpace.html#L7719) |
| importFile.onchange | Resuelve una parte acotada de la operación de su módulo (importFile.onchange). | [L7739](../WorkSpace.html#L7739) |
| evento-openWorkspaceDefinitions-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openWorkspaceDefinitions-onclick). | [L7758](../WorkSpace.html#L7758) |
| evento-exportTemplatePackage-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick). | [L7769](../WorkSpace.html#L7769) |
| prepareLegacyImportedConfig | Adapta el catálogo anterior durante una importación explícita. Entradas: next, records. | [L7780](../WorkSpace.html#L7780) |
| add | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L7796](../WorkSpace.html#L7796) |
| wsSafeImportTree | Rechaza propiedades peligrosas y estructuras excesivas antes de importar. Entradas: x, depth. | [L7812](../WorkSpace.html#L7812) |
| validatePortableSettings | Valida las preferencias que pueden trasladarse con un paquete. Entradas: settings. | [L7822](../WorkSpace.html#L7822) |
| portableSettings | Extrae únicamente las preferencias permitidas para compartir. Entradas: config. | [L7853](../WorkSpace.html#L7853) |
| showWorkspaceImport | Presenta la revisión de la importación antes de confirmar su escritura. Entradas: data, controls, preview, status. | [L7860](../WorkSpace.html#L7860) |
| updateImportModeHelp | Sincroniza el estado y los controles de la operación actual (updateImportModeHelp). | [L7944](../WorkSpace.html#L7944) |
| drawMergePreview | Construye o actualiza los controles y la representación visible (drawMergePreview). | [L7970](../WorkSpace.html#L7970) |
| pageDraw | Resuelve una parte acotada de la operación de su módulo (pageDraw). | [L7982](../WorkSpace.html#L7982) |
| b.onclick-3 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L7985](../WorkSpace.html#L7985) |
| remap | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: x. | [L8038](../WorkSpace.html#L8038) |
| downloadBackup-2 | Prepara una copia descargable sin afirmar que se confirmó una escritura local. | [L8154](../WorkSpace.html#L8154) |
| validateImport-2 | Valida el formato de entrada antes de ofrecer su restauración. Entradas: data. | [L8161](../WorkSpace.html#L8161) |
| evento-importJson-onchange-2 | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). Entradas: e. | [L8170](../WorkSpace.html#L8170) |
| coerceImportField | Convierte valores de importación a los tipos declarados y explica la fila con error. Entradas: value, type, label, row. | [L8201](../WorkSpace.html#L8201) |
| fail-2 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message. | [L8203](../WorkSpace.html#L8203) |
| switchMainView-2 | Alterna la sección principal y administra el foco de navegación. Entradas: view. | [L8254](../WorkSpace.html#L8254) |
| applyWorkspaceSpace-2 | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). Entradas: moveFocus. | [L8272](../WorkSpace.html#L8272) |
| kindSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L8289](../WorkSpace.html#L8289) |
| loadConfig-2 | Recupera preferencias y aplica los valores compatibles con esta instalación. | [L8294](../WorkSpace.html#L8294) |
| r.onsuccess-18 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L8297](../WorkSpace.html#L8297) |
| r.onerror-18 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L8298](../WorkSpace.html#L8298) |
| evento-saveDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick). | [L8311](../WorkSpace.html#L8311) |
| evento-resetDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick). | [L8324](../WorkSpace.html#L8324) |
| restoreDefaultView-2 | Selecciona la vista inicial configurada. | [L8340](../WorkSpace.html#L8340) |
| wsRuleNeedsPreviousValue | Resuelve una parte acotada de la operación de su módulo (wsRuleNeedsPreviousValue). Entradas: expression. | [L8345](../WorkSpace.html#L8345) |
| updateRuleScopeHint | Sincroniza el estado y los controles de la operación actual (updateRuleScopeHint). | [L8378](../WorkSpace.html#L8378) |
| refreshManualRules | Sincroniza el estado y los controles de la operación actual (refreshManualRules). | [L8400](../WorkSpace.html#L8400) |
| wsExecutionLog.ontoggle | Resuelve una parte acotada de la operación de su módulo (wsExecutionLog.ontoggle). | [L8523](../WorkSpace.html#L8523) |
| wsCheckFieldCompatibility | Comprueba la compatibilidad de un cambio de tipo con los valores existentes. Entradas: template, old, rows. | [L8542](../WorkSpace.html#L8542) |
| wsPlanClassification | Prepara la reasignación de opciones de clasificación con revisión previa. Entradas: old, item, rows. | [L8577](../WorkSpace.html#L8577) |
| convert | Resuelve una parte acotada de la operación de su módulo (convert). Entradas: v. | [L8634](../WorkSpace.html#L8634) |
| el | Resuelve una parte acotada de la operación de su módulo (el). Entradas: id. | [L8682](../WorkSpace.html#L8682) |
| fresh | Resuelve una parte acotada de la operación de su módulo (fresh). | [L8685](../WorkSpace.html#L8685) |
| stamp | Resuelve una parte acotada de la operación de su módulo (stamp). Entradas: t. | [L8687](../WorkSpace.html#L8687) |
| name-2 | Genera una representación estable y legible del dato (name). Entradas: d. | [L8688](../WorkSpace.html#L8688) |
| say | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L8689](../WorkSpace.html#L8689) |
| fail-3 | Resuelve una parte acotada de la operación de su módulo (fail). | [L8690](../WorkSpace.html#L8690) |
| items | Resuelve una parte acotada de la operación de su módulo (items). | [L8695](../WorkSpace.html#L8695) |
| menu | Resuelve una parte acotada de la operación de su módulo (menu). | [L8703](../WorkSpace.html#L8703) |
| preview | Construye una vista previa sin escribir registros. | [L8710](../WorkSpace.html#L8710) |
| historyList | Resuelve una parte acotada de la operación de su módulo (historyList). | [L8716](../WorkSpace.html#L8716) |
| load | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: entry. | [L8721](../WorkSpace.html#L8721) |
| persist | Prepara o persiste el cambio correspondiente con las validaciones del módulo (persist). Entradas: force. | [L8729](../WorkSpace.html#L8729) |
| edit | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: e. | [L8757](../WorkSpace.html#L8757) |
| el-Open-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Open").onclick). | [L8767](../WorkSpace.html#L8767) |
| el-New-.onclick | Resuelve una parte acotada de la operación de su módulo (el("New").onclick). | [L8772](../WorkSpace.html#L8772) |
| list.onchange | Resuelve una parte acotada de la operación de su módulo (list.onchange). | [L8773](../WorkSpace.html#L8773) |
| el-Save-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Save").onclick). | [L8778](../WorkSpace.html#L8778) |
| el-History-.ontoggle | Resuelve una parte acotada de la operación de su módulo (el("History").ontoggle). | [L8779](../WorkSpace.html#L8779) |
| el-Restore-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Restore").onclick). | [L8781](../WorkSpace.html#L8781) |
| el-Copy-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Copy").onclick). | [L8788](../WorkSpace.html#L8788) |
| el-Download-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Download").onclick). | [L8793](../WorkSpace.html#L8793) |
| el-Remove-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Remove").onclick). | [L8799](../WorkSpace.html#L8799) |
| dialog.oncancel | Resuelve una parte acotada de la operación de su módulo (dialog.oncancel). Entradas: e. | [L8806](../WorkSpace.html#L8806) |
| el-Close-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Close").onclick). | [L8807](../WorkSpace.html#L8807) |
| dialog.onclose | Resuelve una parte acotada de la operación de su módulo (dialog.onclose). | [L8808](../WorkSpace.html#L8808) |
| id | Resuelve una parte acotada de la operación de su módulo (id). | [L8809](../WorkSpace.html#L8809) |
| saveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveText). Entradas: text. | [L8809](../WorkSpace.html#L8809) |
| globalThis.wsResultTable | Resuelve una parte acotada de la operación de su módulo (wsResultTable). Entradas: host, result. | [L8820](../WorkSpace.html#L8820) |
| el-2 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L8821](../WorkSpace.html#L8821) |
| value-2 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L8833](../WorkSpace.html#L8833) |
| draw-5 | Actualiza la presentación del módulo desde sus datos locales. | [L8836](../WorkSpace.html#L8836) |
| b.onclick-4 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8845](../WorkSpace.html#L8845) |
| b.onclick-5 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8853](../WorkSpace.html#L8853) |
| search.oninput-2 | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L8860](../WorkSpace.html#L8860) |
| prev.onclick | Resuelve una parte acotada de la operación de su módulo (prev.onclick). | [L8860](../WorkSpace.html#L8860) |
| next.onclick | Resuelve una parte acotada de la operación de su módulo (next.onclick). | [L8860](../WorkSpace.html#L8860) |

### Lectura del código público

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks | Divide código o archivos en fragmentos para análisis acotado. Entradas: html. | [L8884](../WorkSpace.html#L8884) |
| flush | Resuelve una parte acotada de la operación de su módulo (flush). | [L8904](../WorkSpace.html#L8904) |
| load-2 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: signal. | [L8918](../WorkSpace.html#L8918) |
| report | Resuelve una parte acotada de la operación de su módulo (report). Entradas: value, source. | [L8929](../WorkSpace.html#L8929) |
| clean | Resuelve una parte acotada de la operación de su módulo (clean). Entradas: v, n. | [L8931](../WorkSpace.html#L8931) |
| markdown-2 | Resuelve una parte acotada de la operación de su módulo (markdown). Entradas: r. | [L8938](../WorkSpace.html#L8938) |
| globalThis.wsIssueDraft | Resuelve una parte acotada de la operación de su módulo (wsIssueDraft). Entradas: title, body. | [L8949](../WorkSpace.html#L8949) |
| run-2 | Ejecuta la regla o simulación preparada con sus límites de contexto. Entradas: sql, fixture. | [L8960](../WorkSpace.html#L8960) |
| evaluate-3 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L8971](../WorkSpace.html#L8971) |
| available | Resuelve una parte acotada de la operación de su módulo (available). | [L8999](../WorkSpace.html#L8999) |
| database | Resuelve una parte acotada de la operación de su módulo (database). | [L9001](../WorkSpace.html#L9001) |
| r.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (r.onupgradeneeded). | [L9006](../WorkSpace.html#L9006) |
| r.onsuccess-19 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L9007](../WorkSpace.html#L9007) |
| db.onversionchange | Resuelve una parte acotada de la operación de su módulo (db.onversionchange). | [L9007](../WorkSpace.html#L9007) |
| r.onerror-19 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L9008](../WorkSpace.html#L9008) |
| r.onblocked | Resuelve una parte acotada de la operación de su módulo (r.onblocked). | [L9009](../WorkSpace.html#L9009) |
| id-2 | Resuelve una parte acotada de la operación de su módulo (id). Entradas: slot. | [L9013](../WorkSpace.html#L9013) |
| transaction | Resuelve una parte acotada de la operación de su módulo (transaction). Entradas: mode, fn. | [L9015](../WorkSpace.html#L9015) |
| req.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). | [L9020](../WorkSpace.html#L9020) |
| tx.oncomplete-4 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L9022](../WorkSpace.html#L9022) |
| tx.onerror-6 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L9022](../WorkSpace.html#L9022) |
| tx.onabort-5 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L9023](../WorkSpace.html#L9023) |
| aad | Resuelve una parte acotada de la operación de su módulo (aad). Entradas: slot. | [L9026](../WorkSpace.html#L9026) |
| save | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: slot, value. | [L9027](../WorkSpace.html#L9027) |
| load-3 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: slot. | [L9036](../WorkSpace.html#L9036) |
| remove | Elimina la preferencia o entrada explícitamente elegida en este módulo. Entradas: slot. | [L9044](../WorkSpace.html#L9044) |

### Planificación y validación

| Marcador | Propósito | Código |
| --- | --- | --- |
| emptyDefinitions | Resuelve una parte acotada de la operación de su módulo (emptyDefinitions). | [L9052](../WorkSpace.html#L9052) |
| allowedSettings | Resuelve una parte acotada de la operación de su módulo (allowedSettings). | [L9053](../WorkSpace.html#L9053) |
| catalog | Construye el catálogo autorizado de tipos, secciones, campos y registros. | [L9058](../WorkSpace.html#L9058) |
| searchFields | Resuelve una parte acotada de la operación de su módulo (searchFields). Entradas: obj, prefix, out. | [L9068](../WorkSpace.html#L9068) |
| context | Construye el contexto de trabajo que utilizará el planificador. Entradas: kind, ids, definitionIds. | [L9094](../WorkSpace.html#L9094) |
| compactContext | Reduce el contexto conservando identidades, tipos y estructura autorizada. Entradas: ctx. | [L9112](../WorkSpace.html#L9112) |
| describeSchema | Describe campos y formatos de las secciones sin enviar sus elementos. | [L9136](../WorkSpace.html#L9136) |
| normalize-2 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L9156](../WorkSpace.html#L9156) |
| repairProposal | Adapta formas compatibles de propuesta sin ampliar la selección autorizada. Entradas: input, context. | [L9162](../WorkSpace.html#L9162) |
| compileSql | Interpreta las reglas SQL incluidas en una propuesta. Entradas: plan. | [L9188](../WorkSpace.html#L9188) |
| settings | Resuelve una parte acotada de la operación de su módulo (settings). Entradas: next, patch. | [L9216](../WorkSpace.html#L9216) |
| checkElement | Comprueba condiciones y datos antes de continuar (checkElement). Entradas: r, pkg, rows. | [L9241](../WorkSpace.html#L9241) |
| prepare | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: plan, next, definitionChanges, permittedContext, maxOperations. | [L9262](../WorkSpace.html#L9262) |
| evaluateExpression | Resuelve una parte acotada de la operación de su módulo (evaluateExpression). Entradas: expr, record. | [L9319](../WorkSpace.html#L9319) |
| recordError | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordError). Entradas: e, source, where. | [L9323](../WorkSpace.html#L9323) |
| evaluate-4 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, depth. | [L9344](../WorkSpace.html#L9344) |
| find-2 | Busca una coincidencia en el conjunto local del módulo. Entradas: id. | [L9388](../WorkSpace.html#L9388) |
| resolve | Resuelve una parte acotada de la operación de su módulo (resolve). Entradas: id. | [L9389](../WorkSpace.html#L9389) |
| template | Resuelve una parte acotada de la operación de su módulo (template). Entradas: id. | [L9390](../WorkSpace.html#L9390) |
| setValues | Resuelve una parte acotada de la operación de su módulo (setValues). Entradas: r, values. | [L9391](../WorkSpace.html#L9391) |
| automatic | Resuelve una parte acotada de la operación de su módulo (automatic). Entradas: r, old, trigger. | [L9399](../WorkSpace.html#L9399) |
| references | Resuelve una parte acotada de la operación de su módulo (references). Entradas: value. | [L9527](../WorkSpace.html#L9527) |
| allowedSettingsFrom | Resuelve una parte acotada de la operación de su módulo (allowedSettingsFrom). Entradas: config. | [L9576](../WorkSpace.html#L9576) |
| unchanged | Resuelve una parte acotada de la operación de su módulo (unchanged). Entradas: snapshot. | [L9580](../WorkSpace.html#L9580) |
| query | Consulta registros o definiciones con los criterios del motor. Entradas: queries, permitted, simulationRows. | [L9583](../WorkSpace.html#L9583) |
| evaluate-5 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L9590](../WorkSpace.html#L9590) |
| attachDeviceKeys | Recupera y elimina claves recordadas sin una contraseña adicional; Guardar configuración conserva las nuevas. | [L9627](../WorkSpace.html#L9627) |
| loadDeviceKey | Evita que una lectura tardía reemplace otra clave que se está editando. | [L9631](../WorkSpace.html#L9631) |
| forgetDeviceKey | Elimina solo la clave del proveedor elegido y actualiza su estado sin contraseña adicional. | [L9638](../WorkSpace.html#L9638) |
| resetDeviceKeyLoad | Invalida lecturas en curso cuando cambia la sesión o el proveedor. | [L9644](../WorkSpace.html#L9644) |
| node | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L9647](../WorkSpace.html#L9647) |
| scopedDefinitions | Reúne estructura, reglas globales y dependencias de las secciones autorizadas sin incorporar elementos ajenos. | [L9648](../WorkSpace.html#L9648) |
| addDefinition | Incluye una definición y conserva sus dependencias sin duplicados ni ciclos. | [L9653](../WorkSpace.html#L9653) |
| visit | Recorre referencias declarativas a otras definiciones, nunca consulta elementos de esas secciones. | [L9655](../WorkSpace.html#L9655) |

### SQL de Workspace

| Marcador | Propósito | Código |
| --- | --- | --- |
| fields | Resuelve una parte acotada de la operación de su módulo (fields). Entradas: plan, extraFields. | [L9679](../WorkSpace.html#L9679) |
| dataExpr | Resuelve una parte acotada de la operación de su módulo (dataExpr). Entradas: value. | [L9688](../WorkSpace.html#L9688) |
| formatExpr | Genera una representación estable y legible del dato (formatExpr). Entradas: value, fs. | [L9697](../WorkSpace.html#L9697) |
| pairs | Resuelve una parte acotada de la operación de su módulo (pairs). Entradas: values, fs, mode. | [L9703](../WorkSpace.html#L9703) |
| hasLegacy | Resuelve una parte acotada de la operación de su módulo (hasLegacy). Entradas: x. | [L9708](../WorkSpace.html#L9708) |
| format | Genera la representación SQL de la propuesta o expresión interna. Entradas: input. | [L9712](../WorkSpace.html#L9712) |
| insert | Resuelve una parte acotada de la operación de su módulo (insert). Entradas: table, value. | [L9715](../WorkSpace.html#L9715) |
| parse | Interpreta texto del dialecto o formato de entrada de este módulo. Entradas: source, extraFields. | [L9799](../WorkSpace.html#L9799) |
| pos | Resuelve una parte acotada de la operación de su módulo (pos). Entradas: t. | [L9804](../WorkSpace.html#L9804) |
| is | Resuelve una parte acotada de la operación de su módulo (is). Entradas: v, at. | [L9806](../WorkSpace.html#L9806) |
| fail-4 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: m. | [L9807](../WorkSpace.html#L9807) |
| take-2 | Resuelve una parte acotada de la operación de su módulo (take). | [L9808](../WorkSpace.html#L9808) |
| need-2 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L9809](../WorkSpace.html#L9809) |
| maybe-2 | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L9810](../WorkSpace.html#L9810) |
| text | Genera una representación estable y legible del dato (text). | [L9811](../WorkSpace.html#L9811) |
| name-3 | Genera una representación estable y legible del dato (name). | [L9812](../WorkSpace.html#L9812) |
| expr-2 | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: s, fs. | [L9813](../WorkSpace.html#L9813) |
| group | Resuelve una parte acotada de la operación de su módulo (group). | [L9815](../WorkSpace.html#L9815) |
| data | Resuelve una parte acotada de la operación de su módulo (data). Entradas: s, fs. | [L9827](../WorkSpace.html#L9827) |
| add-2 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L9828](../WorkSpace.html#L9828) |
| readPairs | Resuelve valores o coincidencias para la operación actual (readPairs). Entradas: fs, mode. | [L9829](../WorkSpace.html#L9829) |
| takeValue | Resuelve una parte acotada de la operación de su módulo (takeValue). Entradas: s. | [L9847](../WorkSpace.html#L9847) |
| display | Representa un valor para lectura sin ejecutar su contenido. Entradas: value. | [L9999](../WorkSpace.html#L9999) |

### Importación

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks-2 | Divide código o archivos en fragmentos para análisis acotado. Entradas: file, progress. | [L10014](../WorkSpace.html#L10014) |
| jsonTokens | Lee tokens JSON por partes con límites de tamaño. Entradas: file, progress. | [L10023](../WorkSpace.html#L10023) |
| walkJSON | Recorre un archivo JSON local sin convertirlo en una interfaz de edición. Entradas: file, emit, progress. | [L10043](../WorkSpace.html#L10043) |
| take-3 | Resuelve una parte acotada de la operación de su módulo (take). | [L10046](../WorkSpace.html#L10046) |
| need-3 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: t. | [L10049](../WorkSpace.html#L10049) |
| value-3 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: path, capture. | [L10050](../WorkSpace.html#L10050) |
| lines | Resuelve una parte acotada de la operación de su módulo (lines). Entradas: file, progress. | [L10085](../WorkSpace.html#L10085) |
| walkCSV | Recorre registros CSV conservando comillas y saltos válidos. Entradas: file, emit, progress. | [L10095](../WorkSpace.html#L10095) |
| finish | Resuelve una parte acotada de la operación de su módulo (finish). | [L10098](../WorkSpace.html#L10098) |
| walkMD | Extrae registros del formato Markdown admitido. Entradas: file, emit, progress. | [L10124](../WorkSpace.html#L10124) |
| walk-3 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: file, emit, progress. | [L10138](../WorkSpace.html#L10138) |
| sampleValue | Resuelve una parte acotada de la operación de su módulo (sampleValue). Entradas: v, depth. | [L10146](../WorkSpace.html#L10146) |
| scan | Analiza el archivo local y registra las colecciones que se pueden importar. Entradas: file, progress. | [L10154](../WorkSpace.html#L10154) |
| rows | Recorre las filas de la colección elegida del archivo local. Entradas: state, datasetId, visit, progress. | [L10181](../WorkSpace.html#L10181) |
| emit | Resuelve una parte acotada de la operación de su módulo (emit). Entradas: id, path, index, row. | [L10184](../WorkSpace.html#L10184) |
| coerce | Interpreta o adapta datos conservando los límites del motor (coerce). Entradas: value, field, row. | [L10191](../WorkSpace.html#L10191) |
| preview-2 | Construye una vista previa sin escribir registros. Entradas: planImports, state, progress, plan. | [L10210](../WorkSpace.html#L10210) |
| evaluate-6 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: e. | [L10227](../WorkSpace.html#L10227) |
| expand | Convierte el mapeo revisado en operaciones locales de importación. Entradas: plan, preview, context. | [L10253](../WorkSpace.html#L10253) |
| normalize-3 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L10274](../WorkSpace.html#L10274) |
| describe | Resuelve una parte acotada de la operación de su módulo (describe). Entradas: state. | [L10311](../WorkSpace.html#L10311) |
| sample | Resuelve una parte acotada de la operación de su módulo (sample). Entradas: state, id. | [L10318](../WorkSpace.html#L10318) |
| wsOpenIssue | Prepara un formulario de reporte para que la persona lo revise en GitHub. Entradas: initialTitle, initialBody. | [L10329](../WorkSpace.html#L10329) |
| field | Resuelve una parte acotada de la operación de su módulo (field). Entradas: name, tag. | [L10334](../WorkSpace.html#L10334) |
| update-2 | Actualiza el registro elegido conservando identidad e historial. | [L10339](../WorkSpace.html#L10339) |
| close.onclick | Resuelve una parte acotada de la operación de su módulo (close.onclick). | [L10340](../WorkSpace.html#L10340) |
| d.onclose | Resuelve una parte acotada de la operación de su módulo (d.onclose). | [L10341](../WorkSpace.html#L10341) |

### Asistente de IA

| Marcador | Propósito | Código |
| --- | --- | --- |
| node-2 | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L10348](../WorkSpace.html#L10348) |
| button | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, label, fn. | [L10353](../WorkSpace.html#L10353) |
| label | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L10357](../WorkSpace.html#L10357) |
| select | Resuelve una parte acotada de la operación de su módulo (select). Entradas: items. | [L10360](../WorkSpace.html#L10360) |
| input | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L10367](../WorkSpace.html#L10367) |
| area | Resuelve una parte acotada de la operación de su módulo (area). Entradas: rows. | [L10368](../WorkSpace.html#L10368) |
| openConnectionSettings | Abre Configuración sin descartar la solicitud ni su propuesta pendiente. | [L10387](../WorkSpace.html#L10387) |
| showKeyState | Construye o actualiza los controles y la representación visible (showKeyState). | [L10400](../WorkSpace.html#L10400) |
| remember | Resuelve una parte acotada de la operación de su módulo (remember). Entradas: id, secret. | [L10403](../WorkSpace.html#L10403) |
| selectAudit | Selecciona el fragmento público de código que se compartirá para una auditoría. | [L10424](../WorkSpace.html#L10424) |
| loadAudit | Recupera el código del repositorio público y conserva su revisión de origen. | [L10432](../WorkSpace.html#L10432) |
| auditEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (auditEnabled.onchange). | [L10445](../WorkSpace.html#L10445) |
| showAuditReport | Presenta hallazgos y permite documentarlos después de revisarlos. Entradas: report. | [L10450](../WorkSpace.html#L10450) |
| refreshSqlContext | Sincroniza el catálogo SQL para IA con su vista previa visual. | [L10513](../WorkSpace.html#L10513) |
| memoryEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (memoryEnabled.onchange). | [L10528](../WorkSpace.html#L10528) |
| importContext | Resuelve una parte acotada de la operación de su módulo (importContext). Entradas: base. | [L10540](../WorkSpace.html#L10540) |
| syncImportContext | Sincroniza el estado y los controles de la operación actual (syncImportContext). | [L10552](../WorkSpace.html#L10552) |
| drawSourceSchema | Construye o actualiza los controles y la representación visible (drawSourceSchema). | [L10557](../WorkSpace.html#L10557) |
| progressText | Resuelve una parte acotada de la operación de su módulo (progressText). Entradas: seq, phase. | [L10566](../WorkSpace.html#L10566) |
| loadSource | Analiza localmente un archivo antes de ofrecer datos a la IA. Entradas: file. | [L10575](../WorkSpace.html#L10575) |
| sourceFile.onchange | Resuelve una parte acotada de la operación de su módulo (sourceFile.onchange). | [L10593](../WorkSpace.html#L10593) |
| datasetSelect.onchange | Resuelve una parte acotada de la operación de su módulo (datasetSelect.onchange). | [L10594](../WorkSpace.html#L10594) |
| allowSettings.onchange | Resuelve una parte acotada de la operación de su módulo (allowSettings.onchange). | [L10598](../WorkSpace.html#L10598) |
| registerRecordAliases | Resuelve nombres de referencia sin exponer ni editar identidades protegidas. | [L10618](../WorkSpace.html#L10618) |
| register | Conecta una acción con su editor o recorrido de navegación (register). Entradas: r, prefix. | [L10620](../WorkSpace.html#L10620) |
| replaceSqlReferences | Sustituye referencias exactas dentro de literales SQL. Entradas: sql, replacements. | [L10634](../WorkSpace.html#L10634) |
| refreshPlanSql | Genera SQL desde el estado interno de la propuesta para su edición técnica. | [L10643](../WorkSpace.html#L10643) |
| commitPlanSql | Interpreta los cambios del editor SQL y actualiza la propuesta pendiente. | [L10652](../WorkSpace.html#L10652) |
| planSql.oninput | Resuelve una parte acotada de la operación de su módulo (planSql.oninput). | [L10658](../WorkSpace.html#L10658) |
| planFile.onchange | Resuelve una parte acotada de la operación de su módulo (planFile.onchange). | [L10663](../WorkSpace.html#L10663) |
| drawImportRows | Presenta filas de importación con selección y paginación. | [L10690](../WorkSpace.html#L10690) |
| updateCount | Sincroniza el estado y los controles de la operación actual (updateCount). | [L10698](../WorkSpace.html#L10698) |
| cb.onchange-5 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L10706](../WorkSpace.html#L10706) |
| prepareImport | Construye la revisión de filas antes de aplicar una importación propuesta. Entradas: plan. | [L10718](../WorkSpace.html#L10718) |
| prepareSqlRequest | Recupera el pedido para una nueva propuesta sin enviar ni ampliar su alcance. | [L10735](../WorkSpace.html#L10735) |
| runQueries | Ejecuta consultas locales de solo lectura sobre el alcance autorizado. | [L10741](../WorkSpace.html#L10741) |
| syncAuditMode | Ajusta los controles visibles y el contexto cuando se audita código público. | [L10753](../WorkSpace.html#L10753) |
| allowSettingsPlaceholder | Resuelve una parte acotada de la operación de su módulo (allowSettingsPlaceholder). | [L10762](../WorkSpace.html#L10762) |
| journalWrite | Resuelve una parte acotada de la operación de su módulo (journalWrite). Entradas: id, patch. | [L10770](../WorkSpace.html#L10770) |
| hideInternalIds | Resuelve una parte acotada de la operación de su módulo (hideInternalIds). Entradas: s. | [L10773](../WorkSpace.html#L10773) |
| say-2 | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L10774](../WorkSpace.html#L10774) |
| showDiagnostic | Construye o actualiza los controles y la representación visible (showDiagnostic). | [L10775](../WorkSpace.html#L10775) |
| describeFailure | Resuelve una parte acotada de la operación de su módulo (describeFailure). Entradas: response, stage, model, apiKey. | [L10780](../WorkSpace.html#L10780) |
| invalidate | Resuelve una parte acotada de la operación de su módulo (invalidate). | [L10799](../WorkSpace.html#L10799) |
| syncProposalControls | Impide validar un borrador vacío y conserva bloqueada la aprobación hasta la vista previa. | [L10805](../WorkSpace.html#L10805) |
| invalidateConsent | Resuelve una parte acotada de la operación de su módulo (invalidateConsent). | [L10807](../WorkSpace.html#L10807) |
| defaults | Resuelve una parte acotada de la operación de su módulo (defaults). | [L10808](../WorkSpace.html#L10808) |
| provider.onchange | Resuelve una parte acotada de la operación de su módulo (provider.onchange). | [L10820](../WorkSpace.html#L10820) |
| request.onsuccess-3 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L10823](../WorkSpace.html#L10823) |
| modelChoice.onchange | Resuelve una parte acotada de la operación de su módulo (modelChoice.onchange). | [L10830](../WorkSpace.html#L10830) |
| updateContext | Reconstruye el contexto autorizado de la IA y descarta consentimientos anteriores. | [L10859](../WorkSpace.html#L10859) |
| normalizeSearch | Interpreta o adapta datos conservando los límites del motor (normalizeSearch). Entradas: s. | [L10903](../WorkSpace.html#L10903) |
| pickerMatches | Filtra por el tipo, la sección, el campo y el texto visibles, sin ampliar la selección. | [L10904](../WorkSpace.html#L10904) |
| renderPicker | Presenta la lista paginada de registros disponibles para compartir. | [L10910](../WorkSpace.html#L10910) |
| cb.onchange-6 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L10935](../WorkSpace.html#L10935) |
| updatePickerStatus | Cuenta elementos y definiciones seleccionados sin ampliar su alcance. Entradas: count, pages. | [L10944](../WorkSpace.html#L10944) |
| pickerSearch.oninput | Resuelve una parte acotada de la operación de su módulo (pickerSearch.oninput). | [L10954](../WorkSpace.html#L10954) |
| fieldSelect.onchange | Resuelve una parte acotada de la operación de su módulo (fieldSelect.onchange). | [L10957](../WorkSpace.html#L10957) |
| allDefs.onchange | Resuelve una parte acotada de la operación de su módulo (allDefs.onchange). | [L10958](../WorkSpace.html#L10958) |
| pickerTemplateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (pickerTemplateSelect.onchange). | [L10964](../WorkSpace.html#L10964) |
| contextChoice.onchange | Resuelve una parte acotada de la operación de su módulo (contextChoice.onchange). | [L10970](../WorkSpace.html#L10970) |
| drawSqlEditors | Sincroniza las propuestas SQL con sus controles visuales de revisión. | [L11001](../WorkSpace.html#L11001) |
| sync-2 | Sincroniza el estado y los controles de la operación actual (sync). | [L11015](../WorkSpace.html#L11015) |
| sync-3 | Sincroniza el estado y los controles de la operación actual (sync). | [L11034](../WorkSpace.html#L11034) |
| sql.oninput | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L11044](../WorkSpace.html#L11044) |
| retryDelay | Espera entre reintentos de una solicitud y respeta su cancelación. Entradas: attempt, signal. | [L11058](../WorkSpace.html#L11058) |
| cancel | Resuelve una parte acotada de la operación de su módulo (cancel). | [L11062](../WorkSpace.html#L11062) |
| availableModels | Consulta modelos disponibles solo después de un envío autorizado. Entradas: gemini, apiKey, signal. | [L11068](../WorkSpace.html#L11068) |
| generate | Envía una solicitud autorizada al proveedor y valida la respuesta SQL recibida. | [L11111](../WorkSpace.html#L11111) |
| prepareDefinitions | Combina parches de definiciones con los datos existentes y valida el resultado. Entradas: pkg. | [L11321](../WorkSpace.html#L11321) |
| prepare-2 | Prepara y valida la operación de este módulo antes de permitir su confirmación. | [L11383](../WorkSpace.html#L11383) |
| previewNames | Construye el mapa de nombres visibles usado para explicar los cambios. Entradas: changes, config. | [L11401](../WorkSpace.html#L11401) |
| add-3 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: id, label. | [L11404](../WorkSpace.html#L11404) |
| valueText | Presenta valores de la revisión con nombres visibles y sin metadatos internos. Entradas: v, names. | [L11415](../WorkSpace.html#L11415) |
| displayReference | Resuelve una parte acotada de la operación de su módulo (displayReference). Entradas: v, names. | [L11424](../WorkSpace.html#L11424) |
| renderChanges | Presenta el resumen o detalle de una propuesta antes de su aprobación. Entradas: changes, nextConfig, detailed. | [L11428](../WorkSpace.html#L11428) |
| show-3 | Construye o actualiza los controles y la representación visible (show). Entradas: v. | [L11434](../WorkSpace.html#L11434) |
| draw-6 | Actualiza la presentación del módulo desde sus datos locales. | [L11476](../WorkSpace.html#L11476) |
| approval.onchange | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L11560](../WorkSpace.html#L11560) |
| close | Resuelve una parte acotada de la operación de su módulo (close). | [L11563](../WorkSpace.html#L11563) |
| saveAiConfiguration | Guarda preferencias y claves pendientes en su almacén seguro sin enviarlas al proveedor. | [L11590](../WorkSpace.html#L11590) |
| fileStore | Resuelve una parte acotada de la operación de su módulo (fileStore). Entradas: mode, operation. | [L11614](../WorkSpace.html#L11614) |
| request.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (request.onupgradeneeded). | [L11618](../WorkSpace.html#L11618) |
| request.onsuccess-4 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11619](../WorkSpace.html#L11619) |
| request.onerror-2 | Resuelve una parte acotada de la operación de su módulo (request.onerror). | [L11620](../WorkSpace.html#L11620) |
| request.onblocked | Resuelve una parte acotada de la operación de su módulo (request.onblocked). | [L11621](../WorkSpace.html#L11621) |
| request.onsuccess-5 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11627](../WorkSpace.html#L11627) |
| tx.oncomplete-5 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L11628](../WorkSpace.html#L11628) |
| tx.onabort-7 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11629](../WorkSpace.html#L11629) |
| refreshDraftFiles | Recupera adjuntos locales del borrador y actualiza su lista. | [L11632](../WorkSpace.html#L11632) |
| draftFile.onchange | Resuelve una parte acotada de la operación de su módulo (draftFile.onchange). | [L11653](../WorkSpace.html#L11653) |
| refreshAiAttachments | Ofrece los adjuntos locales al importador del asistente. | [L11670](../WorkSpace.html#L11670) |
| attachedChoice.onchange | Resuelve una parte acotada de la operación de su módulo (attachedChoice.onchange). | [L11678](../WorkSpace.html#L11678) |
| openComposer | Abre el compositor conservando el borrador correspondiente. Entradas: from, importMode, scope, command. | [L11682](../WorkSpace.html#L11682) |
| globalThis.wsOpenAiSettings | Conecta una acción con su editor o recorrido de navegación (wsOpenAiSettings). | [L11696](../WorkSpace.html#L11696) |
| chatKey | Resuelve una parte acotada de la operación de su módulo (chatKey). | [L11702](../WorkSpace.html#L11702) |
| rememberChat | Conserva el intercambio autorizado de la conversación actual. Entradas: question, answer. | [L11703](../WorkSpace.html#L11703) |
| globalThis.wsOpenChat | Conecta una acción con su editor o recorrido de navegación (wsOpenChat). Entradas: text, id, from. | [L11708](../WorkSpace.html#L11708) |
| setRequestMode | Configura los controles del asistente para el tipo de consulta elegido. Entradas: mode. | [L11720](../WorkSpace.html#L11720) |
| requestMode.onchange | Resuelve una parte acotada de la operación de su módulo (requestMode.onchange). | [L11726](../WorkSpace.html#L11726) |
| commandForm.onsubmit | Resuelve una parte acotada de la operación de su módulo (commandForm.onsubmit). Entradas: e. | [L11729](../WorkSpace.html#L11729) |
| mainAi.onclick | Resuelve una parte acotada de la operación de su módulo (mainAi.onclick). | [L11770](../WorkSpace.html#L11770) |
| document.getElementById-wsSaveCommand-.onclick | Resuelve una parte acotada de la operación de su módulo (document.getElementById("wsSaveCommand").onclick). | [L11772](../WorkSpace.html#L11772) |
| draftAi.onclick | Resuelve una parte acotada de la operación de su módulo (draftAi.onclick). | [L11776](../WorkSpace.html#L11776) |
| shortcut.onclick | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L11790](../WorkSpace.html#L11790) |

### Base común y combinación de sincronización

| Marcador | Propósito | Código |
| --- | --- | --- |
| stableSyncValue | Compara valores por contenido sin depender del orden de las propiedades. | [L11803](../WorkSpace.html#L11803) |
| syncModel | Separa datos replicados, metadatos de exportación y preferencias propias del dispositivo. | [L11805](../WorkSpace.html#L11805) |
| mergeSyncSnapshots | Detecta edición contra eliminación y cambios contradictorios sin elegir un ganador por fecha. | [L11812](../WorkSpace.html#L11812) |
| mergeSyncValue | Combina propiedades distintas; conserva el conflicto cuando ambas copias editaron el mismo valor. | [L11818](../WorkSpace.html#L11818) |
| mergeSyncCollection | Mantiene identidades y reconoce eliminaciones a partir de la copia común. | [L11826](../WorkSpace.html#L11826) |
| equalSyncSnapshots | Ignora fecha/manual de exportación y orden de filas al identificar la misma copia. | [L11842](../WorkSpace.html#L11842) |
| compactSyncBaseline | Guarda la base común del dispositivo sin duplicar manuales ni metadatos efímeros. | [L11844](../WorkSpace.html#L11844) |

### Integraciones

| Marcador | Propósito | Código |
| --- | --- | --- |
| el-3 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L11855](../WorkSpace.html#L11855) |
| button-2 | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, text, fn. | [L11856](../WorkSpace.html#L11856) |
| b.onclick-9 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L11856](../WorkSpace.html#L11856) |
| label-2 | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L11857](../WorkSpace.html#L11857) |
| input-2 | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L11858](../WorkSpace.html#L11858) |
| read-2 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: k. | [L11859](../WorkSpace.html#L11859) |
| r.onsuccess-21 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L11859](../WorkSpace.html#L11859) |
| r.onerror-21 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L11859](../WorkSpace.html#L11859) |
| write-2 | Resuelve una parte acotada de la operación de su módulo (write). Entradas: k, v. | [L11860](../WorkSpace.html#L11860) |
| tx.onerror-9 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L11860](../WorkSpace.html#L11860) |
| tx.onabort-8 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11860](../WorkSpace.html#L11860) |
| native | Resuelve una parte acotada de la operación de su módulo (native). | [L11861](../WorkSpace.html#L11861) |
| fillTemplates | Actualiza las opciones de secciones disponibles. | [L11869](../WorkSpace.html#L11869) |
| fillFields | Actualiza las opciones de campos de la sección elegida. | [L11876](../WorkSpace.html#L11876) |
| showRules | Presenta reglas de avisos con sus campos y fechas. | [L11879](../WorkSpace.html#L11879) |
| permission | Resuelve una parte acotada de la operación de su módulo (permission). | [L11885](../WorkSpace.html#L11885) |
| scheduleNow | Resuelve una parte acotada de la operación de su módulo (scheduleNow). | [L11890](../WorkSpace.html#L11890) |
| schedule | Programa avisos nativos después de revisar sus permisos. | [L11914](../WorkSpace.html#L11914) |
| scheduleUpload | Programa el próximo intento de sincronización con la aplicación abierta. | [L11948](../WorkSpace.html#L11948) |
| setStatus | Comunica el resultado Dropbox al estado accesible común sin exportar secretos. | [L11950](../WorkSpace.html#L11950) |
| markDirty | Conserva cambios pendientes hasta que Dropbox confirme el guardado. | [L11952](../WorkSpace.html#L11952) |
| connected | Actualiza el estado local después de autorizar una conexión. | [L11955](../WorkSpace.html#L11955) |
| rememberDropbox | Guarda la conexión autorizada fuera de las exportaciones. | [L11961](../WorkSpace.html#L11961) |
| loadBrowserDropbox | Recupera la conexión guardada en este perfil de navegador. | [L11982](../WorkSpace.html#L11982) |
| b64 | Resuelve una parte acotada de la operación de su módulo (b64). Entradas: a. | [L11996](../WorkSpace.html#L11996) |
| url64 | Resuelve una parte acotada de la operación de su módulo (url64). Entradas: a. | [L11997](../WorkSpace.html#L11997) |
| tokenRequest | Solicita tokens al proveedor usando el flujo configurado. Entradas: params. | [L11998](../WorkSpace.html#L11998) |
| access | Obtiene o renueva el token de acceso autorizado de Dropbox. | [L12005](../WorkSpace.html#L12005) |
| api | Ejecuta una llamada a Dropbox usando la conexión de esta instalación. Entradas: route, body, content. | [L12014](../WorkSpace.html#L12014) |
| dropboxFailure | Clasifica el error de Dropbox sin mostrar el cuerpo ni los tokens de la petición. | [L12015](../WorkSpace.html#L12015) |
| saveDropboxConfiguration | Integra preferencias, clave pública y conexión con Guardar configuración. | [L12040](../WorkSpace.html#L12040) |
| revKey | Resuelve una parte acotada de la operación de su módulo (revKey). | [L12049](../WorkSpace.html#L12049) |
| send | Escribe el backup autorizado en Dropbox respetando la revisión conocida. | [L12050](../WorkSpace.html#L12050) |
| queuedSend | Coordina la cola de sincronización sin duplicar escrituras. | [L12095](../WorkSpace.html#L12095) |
| pendingDropboxAuth | Conserva temporalmente PKCE fuera del backup para completar el permiso aunque la app se recargue. | [L12097](../WorkSpace.html#L12097) |
| clearDropboxAuth | Elimina únicamente el intento temporal de conexión al completarlo o desconectar. | [L12105](../WorkSpace.html#L12105) |
| authorizedDropboxSession | Valida la nueva autorización antes de sustituir una conexión ya recordada. | [L12125](../WorkSpace.html#L12125) |
| completeConnection | Completa el código OAuth al guardar la configuración y conserva la conexión autorizada. | [L12131](../WorkSpace.html#L12131) |
| finishRedirect | Completa la autorización de Dropbox y valida el retorno esperado. | [L12144](../WorkSpace.html#L12144) |
| downloadDropbox | Usa la descarga normal y un enlace temporal oficial si el cliente rechaza ese transporte. | [L12162](../WorkSpace.html#L12162) |
| reviewDropbox | Descarga con GET y vincula la revisión solamente tras importar o elegir reemplazarla. | [L12175](../WorkSpace.html#L12175) |
| wsTransaction-2 | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: opciones. | [L12201](../WorkSpace.html#L12201) |
| synchronize | Ejecuta una sincronización explícita con control de conflictos. | [L12232](../WorkSpace.html#L12232) |
| setStorageMode | Persiste si el dispositivo usa solo local, Dropbox manual o automático. Entradas: mode. | [L12239](../WorkSpace.html#L12239) |
| setSyncSettings | Persiste el destino y la automatización independientemente del perfil y de los datos portables. | [L12244](../WorkSpace.html#L12244) |
| evento-saveBackup-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick). | [L12255](../WorkSpace.html#L12255) |
| retry | Revisa cambios con la app abierta sin ignorar conflictos ni solicitar permisos automáticamente. | [L12256](../WorkSpace.html#L12256) |

### Aprendizaje

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12295](../WorkSpace.html#L12295) |
| create | Crea el registro de este módulo con identidad nueva. Entradas: question, conversationScope. | [L12301](../WorkSpace.html#L12301) |
| update-3 | Actualiza el registro elegido conservando identidad e historial. Entradas: id, patch. | [L12331](../WorkSpace.html#L12331) |
| markdownResults | Resuelve una parte acotada de la operación de su módulo (markdownResults). Entradas: results. | [L12340](../WorkSpace.html#L12340) |
| cell | Resuelve una parte acotada de la operación de su módulo (cell). Entradas: v. | [L12342](../WorkSpace.html#L12342) |
| responseMarkdown | Prepara una respuesta legible para el historial de la solicitud. Entradas: summary, plan, results. | [L12352](../WorkSpace.html#L12352) |
| examples | Selecciona ejemplos aprobados y pertinentes del historial local. Entradas: question, scope. | [L12365](../WorkSpace.html#L12365) |
| words | Resuelve una parte acotada de la operación de su módulo (words). Entradas: s. | [L12367](../WorkSpace.html#L12367) |
| dataset | Exporta ejemplos realmente aplicados para un entrenamiento posterior. | [L12374](../WorkSpace.html#L12374) |
| suggestions | Convierte hallazgos revisados en registros pendientes de mejoras. Entradas: report. | [L12379](../WorkSpace.html#L12379) |
| changes | Obtiene los valores anteriores y posteriores que documentan una aplicación. Entradas: items. | [L12393](../WorkSpace.html#L12393) |
| values | Resuelve una parte acotada de la operación de su módulo (values). Entradas: r. | [L12400](../WorkSpace.html#L12400) |

### Consultas locales

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12412](../WorkSpace.html#L12412) |
| stem | Resuelve una parte acotada de la operación de su módulo (stem). Entradas: w. | [L12413](../WorkSpace.html#L12413) |
| words-2 | Resuelve una parte acotada de la operación de su módulo (words). Entradas: v. | [L12414](../WorkSpace.html#L12414) |
| terms | Resuelve una parte acotada de la operación de su módulo (terms). Entradas: v. | [L12415](../WorkSpace.html#L12415) |
| overlaps | Resuelve una parte acotada de la operación de su módulo (overlaps). Entradas: a, b. | [L12416](../WorkSpace.html#L12416) |
| matchTemplate | Resuelve valores o coincidencias para la operación actual (matchTemplate). Entradas: text. | [L12417](../WorkSpace.html#L12417) |
| read-3 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12428](../WorkSpace.html#L12428) |
| draw-7 | Actualiza la presentación del módulo desde sus datos locales. Entradas: host, result. | [L12470](../WorkSpace.html#L12470) |
| wsImportedElementPlan | Reconcilia identidades entrantes sin confundir copias ni códigos colisionados. Entradas: incoming, existing. | [L12487](../WorkSpace.html#L12487) |
| content | Resuelve una parte acotada de la operación de su módulo (content). Entradas: x. | [L12514](../WorkSpace.html#L12514) |
| wsMergeImportedElements | Combina elementos importados conservando la identidad y referencias locales. Entradas: incoming, existing. | [L12523](../WorkSpace.html#L12523) |
| ai.onclick | Resuelve una parte acotada de la operación de su módulo (ai.onclick). | [L12567](../WorkSpace.html#L12567) |
| b.onclick-10 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12571](../WorkSpace.html#L12571) |

### Consultas y navegación por código

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm-2 | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12589](../WorkSpace.html#L12589) |
| all | Resuelve una parte acotada de la operación de su módulo (all). | [L12592](../WorkSpace.html#L12592) |
| find-3 | Busca una coincidencia en el conjunto local del módulo. Entradas: code. | [L12594](../WorkSpace.html#L12594) |
| searchTerm | Resuelve una parte acotada de la operación de su módulo (searchTerm). Entradas: text. | [L12597](../WorkSpace.html#L12597) |
| freeSearch | Resuelve una parte acotada de la operación de su módulo (freeSearch). Entradas: text. | [L12601](../WorkSpace.html#L12601) |
| read-4 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12607](../WorkSpace.html#L12607) |
| open | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12627](../WorkSpace.html#L12627) |
| navigate | Conecta una acción con su editor o recorrido de navegación (navigate). Entradas: code, mode. | [L12629](../WorkSpace.html#L12629) |
| changeRequest | Resuelve una parte acotada de la operación de su módulo (changeRequest). Entradas: text. | [L12653](../WorkSpace.html#L12653) |
| actionRequest | Resuelve una parte acotada de la operación de su módulo (actionRequest). Entradas: text. | [L12658](../WorkSpace.html#L12658) |

### Solicitudes de IA y borradores

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial-2 | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12682](../WorkSpace.html#L12682) |
| ensure | Comprueba condiciones y datos antes de continuar (ensure). | [L12684](../WorkSpace.html#L12684) |
| create-2 | Crea el registro de este módulo con identidad nueva. Entradas: text, request. | [L12695](../WorkSpace.html#L12695) |
| update-4 | Actualiza el registro elegido conservando identidad e historial. Entradas: ids, status, response. | [L12711](../WorkSpace.html#L12711) |
| response | Conserva una respuesta vinculada a su solicitud de origen. Entradas: id, markdown. | [L12728](../WorkSpace.html#L12728) |
| message | Resuelve una parte acotada de la operación de su módulo (message). Entradas: text. | [L12730](../WorkSpace.html#L12730) |
| save-2 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: request. | [L12732](../WorkSpace.html#L12732) |
| openSection | Conecta una acción con su editor o recorrido de navegación (openSection). | [L12738](../WorkSpace.html#L12738) |
| selected | Resuelve valores o coincidencias para la operación actual (selected). | [L12745](../WorkSpace.html#L12745) |
| searchSection | Resuelve una parte acotada de la operación de su módulo (searchSection). Entradas: text. | [L12747](../WorkSpace.html#L12747) |
| open-2 | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12758](../WorkSpace.html#L12758) |
| install | Conecta una acción con su editor o recorrido de navegación (install). | [L12760](../WorkSpace.html#L12760) |
| evento-wsSaveCommand-onclick | Resuelve una parte acotada de la operación de su módulo (evento-wsSaveCommand-onclick). | [L12765](../WorkSpace.html#L12765) |
| send.onclick | Resuelve una parte acotada de la operación de su módulo (send.onclick). | [L12767](../WorkSpace.html#L12767) |
| saveRequest.onclick | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveRequest.onclick). | [L12769](../WorkSpace.html#L12769) |
| form.onsubmit | Resuelve una parte acotada de la operación de su módulo (form.onsubmit). Entradas: e. | [L12771](../WorkSpace.html#L12771) |
| view.onchange | Resuelve una parte acotada de la operación de su módulo (view.onchange). | [L12787](../WorkSpace.html#L12787) |
| b.onclick-11 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12790](../WorkSpace.html#L12790) |
| sendOne.onclick | Resuelve una parte acotada de la operación de su módulo (sendOne.onclick). | [L12793](../WorkSpace.html#L12793) |
| wsMatchesBaseView-2 | Aplica los filtros principales de la sección a un elemento. Entradas: r. | [L12800](../WorkSpace.html#L12800) |
| shortcut.onclick-2 | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L12805](../WorkSpace.html#L12805) |
| recover.onclick | Resuelve una parte acotada de la operación de su módulo (recover.onclick). | [L12809](../WorkSpace.html#L12809) |
| refresh | Sincroniza los controles con el estado vigente del módulo. | [L12815](../WorkSpace.html#L12815) |

### Edición local y conciliación de identidades

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsDefinitionView | Expone metadatos de una definición como campos de consulta y edición. Entradas: record. | [L12838](../WorkSpace.html#L12838) |
| wsReconcileImportData | Reconcilia alias de origen durante una importación validada. Entradas: input. | [L12844](../WorkSpace.html#L12844) |
| remap-2 | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: value. | [L12864](../WorkSpace.html#L12864) |
| wsResolveDefinition | Resuelve la identidad inequívoca de una definición existente. Entradas: reference, pkg. | [L12887](../WorkSpace.html#L12887) |
| wsExpandDefinitionBatches | Aplica criterios de lote a definiciones respetando la selección autorizada. Entradas: input, context. | [L12893](../WorkSpace.html#L12893) |
| evaluate-7 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: value, record. | [L12901](../WorkSpace.html#L12901) |
| edit-2 | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: source, op. | [L12905](../WorkSpace.html#L12905) |
| wsChangeSummary | Resume las cantidades, tipos y acciones de los cambios preparados. Entradas: host, changes, config. | [L12947](../WorkSpace.html#L12947) |
| prepare-3 | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: sql. | [L12969](../WorkSpace.html#L12969) |
| apply | Sincroniza el estado y los controles de la operación actual (apply). Entradas: result. | [L12978](../WorkSpace.html#L12978) |
| wsRuleChangeNotice | Informa la activación pendiente sin confundir guardar una definición con ejecutar sus acciones. | [L12985](../WorkSpace.html#L12985) |
| findSqlRecord | Resuelve un registro guardado por su código o identidad, conservando el tipo solicitado. | [L12992](../WorkSpace.html#L12992) |
| statementSqlRecord | Genera una actualización del registro guardado con valores SQL y referencias protegidas por el motor. | [L12999](../WorkSpace.html#L12999) |
| ruleActivationSql | Prepara la habilitación explícita como operación separada de la edición de lógica. | [L13011](../WorkSpace.html#L13011) |
| ruleManualSql | Prepara la aplicación revisada a la única sección de una regla sin habilitar eventos automáticos. | [L13013](../WorkSpace.html#L13013) |
| evento-closeConfig-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick). | [L13020](../WorkSpace.html#L13020) |
| approval.onchange-2 | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L13047](../WorkSpace.html#L13047) |
| sql.oninput-2 | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L13048](../WorkSpace.html#L13048) |
| visibility | Resuelve una parte acotada de la operación de su módulo (visibility). | [L13066](../WorkSpace.html#L13066) |
| open.onclick | Conecta una acción con su editor o recorrido de navegación (open.onclick). | [L13068](../WorkSpace.html#L13068) |
| wsOpenRecordSql | Abre el mismo editor SQL para elementos, secciones, campos, reglas, clasificaciones y tipos. | [L13073](../WorkSpace.html#L13073) |

### Modos de uso y contexto SQL

| Marcador | Propósito | Código |
| --- | --- | --- |
| q | Resuelve una parte acotada de la operación de su módulo (q). Entradas: v. | [L13096](../WorkSpace.html#L13096) |
| n | Resuelve una parte acotada de la operación de su módulo (n). Entradas: v. | [L13097](../WorkSpace.html#L13097) |
| data-2 | Resuelve una parte acotada de la operación de su módulo (data). Entradas: v. | [L13098](../WorkSpace.html#L13098) |
| render-3 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. Entradas: ctx. | [L13118](../WorkSpace.html#L13118) |
| prompt | Compone instrucciones y contexto SQL para una solicitud autorizada de IA. Entradas: ctx, objective, chat. | [L13153](../WorkSpace.html#L13153) |
| globalThis.wsSaveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (wsSaveText). Entradas: content, name, mime. | [L13159](../WorkSpace.html#L13159) |
| localStatus | Anuncia también desde el botón principal los resultados y errores del archivo local. | [L13171](../WorkSpace.html#L13171) |
| native-2 | Resuelve una parte acotada de la operación de su módulo (native). | [L13175](../WorkSpace.html#L13175) |
| canRemember | Resuelve una parte acotada de la operación de su módulo (canRemember). | [L13176](../WorkSpace.html#L13176) |
| pref | Resuelve una parte acotada de la operación de su módulo (pref). Entradas: key. | [L13177](../WorkSpace.html#L13177) |
| r.onsuccess-22 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L13177](../WorkSpace.html#L13177) |
| r.onerror-22 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L13177](../WorkSpace.html#L13177) |
| put | Resuelve una parte acotada de la operación de su módulo (put). Entradas: key, value. | [L13178](../WorkSpace.html#L13178) |
| tx.oncomplete-6 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L13181](../WorkSpace.html#L13181) |
| tx.onerror-10 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L13181](../WorkSpace.html#L13181) |
| render-4 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L13183](../WorkSpace.html#L13183) |
| recordSaved | Registra fecha y destino solo después de una escritura confirmada. Entradas: name, method. | [L13206](../WorkSpace.html#L13206) |
| save-3 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. | [L13214](../WorkSpace.html#L13214) |
| forget | Olvida el destino recordado sin borrar el archivo ni la fecha de guardado. | [L13259](../WorkSpace.html#L13259) |
| bind | Asocia los controles de backup con su estado y las opciones de destino. Entradas: button, status. | [L13266](../WorkSpace.html#L13266) |
| button.onclick | Resuelve una parte acotada de la operación de su módulo (button.onclick). | [L13274](../WorkSpace.html#L13274) |
| lastSaved | Resuelve una parte acotada de la operación de su módulo (lastSaved). | [L13278](../WorkSpace.html#L13278) |
| fileName | Resuelve una parte acotada de la operación de su módulo (fileName). | [L13278](../WorkSpace.html#L13278) |
| syncPreference | Lee o escribe estado de este dispositivo fuera del backup portable. | [L13285](../WorkSpace.html#L13285) |
| persistSyncState | Serializa las preferencias para no reemplazar un resultado nuevo con uno anterior. | [L13287](../WorkSpace.html#L13287) |
| renderSyncStatus | Mantiene el estado y las fechas disponibles también fuera de Configuración. | [L13289](../WorkSpace.html#L13289) |
| reportSyncStatus | Registra el último resultado y actualiza la región viva sin mover el foco. | [L13297](../WorkSpace.html#L13297) |
| markLocalPending | Conserva la marca de cambios hasta un guardado local confirmado. | [L13299](../WorkSpace.html#L13299) |
| synchronizationSnapshot | Compara datos reales sin incluir fechas de exportación ni secretos de conexión. | [L13301](../WorkSpace.html#L13301) |
| synchronizeDestinations | Guarda cada destino elegido y comunica éxito parcial, cancelación o conflicto por separado. | [L13304](../WorkSpace.html#L13304) |
| scheduleSynchronization | Programa solo destinos disponibles y no abre selectores ni reintenta conflictos en bucle. | [L13327](../WorkSpace.html#L13327) |
| checkSynchronization | Detecta cambios de sesiones o configuración que no pasaron por una edición de elementos. | [L13334](../WorkSpace.html#L13334) |
| globalThis.wsDatabaseBrowser | Resuelve una parte acotada de la operación de su módulo (wsDatabaseBrowser). Entradas: host, sql. | [L13344](../WorkSpace.html#L13344) |
| add-4 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: name, count, fields, query. | [L13351](../WorkSpace.html#L13351) |
| prepareNewSqlRecord | Genera una instrucción INSERT editable sin escribir ni asignar identidades de registros existentes. | [L13361](../WorkSpace.html#L13361) |
| listSqlRecords | Busca entre los registros de un tipo sin imponer el límite de las consultas de ejemplo. | [L13373](../WorkSpace.html#L13373) |
| loadConfig-3 | Migra modos anteriores a Básico/Desarrollador sin cambiar los registros ni las conexiones. | [L13382](../WorkSpace.html#L13382) |
| current | Resuelve el modo actual conservando compatibilidad con preferencias previas. | [L13404](../WorkSpace.html#L13404) |
| profile | Resuelve el modo Básico o Desarrollador y conserva la compatibilidad de lectura anterior. | [L13406](../WorkSpace.html#L13406) |
| refresh-2 | Sincroniza los controles con el estado vigente del módulo. | [L13408](../WorkSpace.html#L13408) |
| setExperience | Persiste el modo Básico o Desarrollador sin cambiar los registros ni las conexiones. Entradas: nextProfile, developer. | [L13421](../WorkSpace.html#L13421) |
| mode.onchange | Resuelve una parte acotada de la operación de su módulo (mode.onchange). | [L13428](../WorkSpace.html#L13428) |
| usageProfile.onchange | Resuelve una parte acotada de la operación de su módulo (usageProfile.onchange). | [L13429](../WorkSpace.html#L13429) |
| interfaceMode.onchange | Resuelve una parte acotada de la operación de su módulo (interfaceMode.onchange). | [L13430](../WorkSpace.html#L13430) |
| storage.onchange | Resuelve una parte acotada de la operación de su módulo (storage.onchange). | [L13431](../WorkSpace.html#L13431) |
| skip.onclick | Resuelve una parte acotada de la operación de su módulo (skip.onclick). Entradas: e. | [L13434](../WorkSpace.html#L13434) |

### Configuración organizada

| Marcador | Propósito | Código |
| --- | --- | --- |
| settingsGroup | Crea una región con un encabezado al que se puede saltar con teclado o lector de pantalla. | [L13460](../WorkSpace.html#L13460) |
| settingsSubsection | Ajusta la jerarquía de los encabezados al conservar un bloque dentro de su apartado. | [L13466](../WorkSpace.html#L13466) |
| refreshSettingsTools | Mantiene visibles las opciones avanzadas solo cuando el modo de desarrollo está habilitado. | [L13499](../WorkSpace.html#L13499) |
