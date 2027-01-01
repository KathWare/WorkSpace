# Mapa del código de WorkSpace

Motor 1.6.0-work.47, build 47. Los enlaces indican las líneas del HTML actual. Buscá `KWComment WS:FUNCION` para funciones y `KWComment WS:MODULO` para módulos. Los callbacks breves se describen en la función contenedora.

## Módulos

| Marcador | Propósito | Código |
| --- | --- | --- |
| rules | Motor de reglas | [L2994](../WorkSpace.html#L2994) |
| storage | Persistencia local | [L4031](../WorkSpace.html#L4031) |
| rule-sql | SQL de reglas | [L6786](../WorkSpace.html#L6786) |
| audit | Lectura del código público | [L9097](../WorkSpace.html#L9097) |
| plan | Planificación y validación | [L9288](../WorkSpace.html#L9288) |
| sql | SQL de Workspace | [L9959](../WorkSpace.html#L9959) |
| import | Importación | [L10380](../WorkSpace.html#L10380) |
| assistant | Asistente de IA | [L10715](../WorkSpace.html#L10715) |
| sync-merge | Base común y combinación de sincronización | [L12513](../WorkSpace.html#L12513) |
| packages | Paquetes de backup y reglas | [L12565](../WorkSpace.html#L12565) |
| integrations | Integraciones | [L12623](../WorkSpace.html#L12623) |
| learning | Aprendizaje | [L13089](../WorkSpace.html#L13089) |
| commands | Consultas locales | [L13229](../WorkSpace.html#L13229) |
| natural | Consultas y navegación por código | [L13406](../WorkSpace.html#L13406) |
| requests | Solicitudes de IA y borradores | [L13517](../WorkSpace.html#L13517) |
| database | Edición local y conciliación de identidades | [L13686](../WorkSpace.html#L13686) |
| experience | Modos de uso y contexto SQL | [L13942](../WorkSpace.html#L13942) |
| settings | Configuración organizada | [L14352](../WorkSpace.html#L14352) |
| documents | Lectura y exportación de documentos | [L14436](../WorkSpace.html#L14436) |
| diagnostics | Diagnóstico local y paquetes de revisión | [L14536](../WorkSpace.html#L14536) |


### Nuevos módulos del asistente

| Módulo | Propósito | Código |
| --- | --- | --- |
| wsGeminiBatch | División de contexto Gemini | [L10717](../WorkSpace.html#L10717) |
| wsAssistantSchedule | Agenda local | [L14693](../WorkSpace.html#L14693) |

| wsSavedViews | Vistas SQL guardadas | [L9963](../WorkSpace.html#L9963) |

| capture | Bandeja de captura | [L14631](../WorkSpace.html#L14631) |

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
| evaluate-2 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: x, c. | [L3730](../WorkSpace.html#L3730) |
| definitionPackage | Obtiene el catálogo de definiciones del motor activo. Entradas: config. | [L3752](../WorkSpace.html#L3752) |
| wsSyncFieldCatalog | Sincroniza campos declarados en secciones con el catálogo compartido. Entradas: config. | [L3758](../WorkSpace.html#L3758) |
| wsApplyFieldRecord | Aplica una definición de campo a las secciones asociadas. Entradas: config, record. | [L3786](../WorkSpace.html#L3786) |
| wsTemplate | Busca una sección por su identidad interna. Entradas: id, config. | [L3813](../WorkSpace.html#L3813) |
| allWsFields | Resuelve los campos propios y comunes de una sección. Entradas: id. | [L3819](../WorkSpace.html#L3819) |
| wsFields-2 | Resuelve una parte acotada de la operación de su módulo (wsFields). Entradas: id. | [L3833](../WorkSpace.html#L3833) |
| adminOptions-2 | Resuelve una parte acotada de la operación de su módulo (adminOptions). | [L3836](../WorkSpace.html#L3836) |
| classificationFor | Resuelve la clasificación que proporciona opciones a un campo. Entradas: id, f. | [L3845](../WorkSpace.html#L3845) |
| templateValues-2 | Resuelve una parte acotada de la operación de su módulo (templateValues). Entradas: id, key. | [L3855](../WorkSpace.html#L3855) |
| migrateDefinitionConfig | Adapta las definiciones históricas a la configuración actual. Entradas: legacyData. | [L3860](../WorkSpace.html#L3860) |
| preserveLegacyContentVisibility | Conserva las preferencias anteriores de visibilidad del contenido. Entradas: config. | [L3872](../WorkSpace.html#L3872) |
| wsContext | Construye el contexto local de evaluación de reglas y consultas. Entradas: records, extra. | [L3882](../WorkSpace.html#L3882) |
| queryRule | Aplica una consulta declarativa sobre los registros disponibles. Entradas: uid, record, extra. | [L3894](../WorkSpace.html#L3894) |
| applyWorkspaceRules-2 | Ejecuta las reglas declarativas autorizadas para una operación. Entradas: record, previous, config, trigger, context. | [L3903](../WorkSpace.html#L3903) |
| pendingTask-2 | Resuelve valores o coincidencias para la operación actual (pendingTask). Entradas: t. | [L3937](../WorkSpace.html#L3937) |
| wsIndexCodes | Construye índices entre KathWare ID e identidades internas. Entradas: records. | [L3952](../WorkSpace.html#L3952) |
| wsCodeTransform | Traduce referencias públicas y locales sin cambiar la identidad persistida. Entradas: value, decode. | [L3961](../WorkSpace.html#L3961) |
| wsDecodeSqlValue | Conserva los textos literales aunque coincidan con un código; solo traduce referencias de expresiones, nunca convierte contenido de usuario en UID. | [L3970](../WorkSpace.html#L3970) |
| wsAssignCodes | Asigna códigos públicos únicos a los registros que todavía no los tienen. Entradas: records, previous, config. | [L3972](../WorkSpace.html#L3972) |

### Persistencia local

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsTransaction | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: changes, config, sessions, . | [L3999](../WorkSpace.html#L3999) |
| rowsReq.onsuccess | Resuelve una parte acotada de la operación de su módulo (rowsReq.onsuccess). | [L4007](../WorkSpace.html#L4007) |
| cfgReq.onsuccess | Resuelve una parte acotada de la operación de su módulo (cfgReq.onsuccess). | [L4009](../WorkSpace.html#L4009) |
| tx.oncomplete-3 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L4041](../WorkSpace.html#L4041) |
| tx.onerror-5 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L4045](../WorkSpace.html#L4045) |
| tx.onabort-4 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L4046](../WorkSpace.html#L4046) |
| wsReadPlanState | Lee registros y configuración persistida en la misma transacción para distinguir la base validada de preferencias aún no guardadas de la interfaz. | [L4050](../WorkSpace.html#L4050) |
| prepareElement | Prepara un elemento y valida sus campos antes de escribirlo. Entradas: item, old, . | [L4052](../WorkSpace.html#L4052) |
| kindSelect.onchange | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L4131](../WorkSpace.html#L4131) |
| sqlFields | Reutiliza las rutas del editor visual y expone las estructuras editables sin permitir cambiar identidades. | [L4218](../WorkSpace.html#L4218) |
| sqlLiteral | Evalúa valores constantes de INSERT; impide convertir silenciosamente una referencia a columna en NULL. | [L4220](../WorkSpace.html#L4220) |
| sqlCreate | Construye un registro nuevo con valores tipados, claves generadas y las mismas rutas y validadores del editor. | [L4225](../WorkSpace.html#L4225) |
| sqlSchema | Publica el contrato vigente para el editor y el contexto de IA, sin datos de usuario ni credenciales. | [L4249](../WorkSpace.html#L4249) |
| publicTemplate | Resuelve una sección por su código público, nombre inequívoco o referencia compatible de una versión anterior. | [L4257](../WorkSpace.html#L4257) |
| publicField | Obtiene el catálogo de un campo a partir de su código o su asociación técnica, sin publicar esa asociación. | [L4259](../WorkSpace.html#L4259) |
| publicColumn | Elige el código de catálogo para campos opacos y conserva los nombres canónicos legibles de los campos históricos. | [L4261](../WorkSpace.html#L4261) |
| publicDefinitionValues | Proyecta solo las propiedades del editor, sin data.definition, catalogUid ni la clave de almacenamiento. | [L4263](../WorkSpace.html#L4263) |
| normalizePublicDefinitionValue | Traduce referencias públicas al guardar, manteniendo las identidades existentes y comprobando ambigüedades. | [L4265](../WorkSpace.html#L4265) |
| publicSqlView | Produce una vista de lectura de registros sin exponer almacenamiento interno ni cambiar sus datos persistidos. | [L4271](../WorkSpace.html#L4271) |
| wsDisplayFields | Resuelve una parte acotada de la operación de su módulo (wsDisplayFields). | [L4276](../WorkSpace.html#L4276) |
| wsRecordFields | Obtiene los campos visibles o editables del tipo de registro actual. Entradas: context. | [L4282](../WorkSpace.html#L4282) |
| wsValue | Lee un campo del registro según su ruta y tipo. Entradas: r, f. | [L4301](../WorkSpace.html#L4301) |
| wsSet | Asigna un campo usando el adaptador del tipo de registro. Entradas: r, f, v. | [L4305](../WorkSpace.html#L4305) |
| wsRows | Obtiene los elementos o definiciones de la sección y tipo activos. | [L4312](../WorkSpace.html#L4312) |
| wsOptions | Resuelve opciones declaradas o derivadas de una clasificación. Entradas: f, id. | [L4327](../WorkSpace.html#L4327) |
| wsRelationName | Obtiene el nombre visible de un registro relacionado. Entradas: r. | [L4331](../WorkSpace.html#L4331) |
| wsRelationText | Construye el texto usado para buscar una relación. Entradas: r. | [L4338](../WorkSpace.html#L4338) |
| wsRelationPicker | Construye el buscador visual de relaciones sin exigir identidades técnicas. Entradas: label, initial, . | [L4347](../WorkSpace.html#L4347) |
| storeSelection | Resuelve una parte acotada de la operación de su módulo (storeSelection). | [L4363](../WorkSpace.html#L4363) |
| draw-2 | Actualiza la presentación del módulo desde sus datos locales. | [L4368](../WorkSpace.html#L4368) |
| host.wsSetSelection | Resuelve una parte acotada de la operación de su módulo (host.wsSetSelection). Entradas: values, reset. | [L4403](../WorkSpace.html#L4403) |
| search.oninput | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L4409](../WorkSpace.html#L4409) |
| fold.ontoggle | Resuelve una parte acotada de la operación de su módulo (fold.ontoggle). | [L4410](../WorkSpace.html#L4410) |
| wsDataExpression | Representa datos literales como expresiones del dialecto SQL interno. Entradas: value. | [L4414](../WorkSpace.html#L4414) |
| wsReadableValue | Presenta listas y propiedades como texto legible, sin exigir editar JSON. Entradas: value. | [L4420](../WorkSpace.html#L4420) |
| wsStructuredEditor | Construye controles visuales recursivos para listas, propiedades y valores tipados. Entradas: host, initial, onChange, name, rootType. | [L4428](../WorkSpace.html#L4428) |
| changed-2 | Publica el valor validado del editor visual a su borrador. | [L4432](../WorkSpace.html#L4432) |
| part | Construye un valor o fragmento del editor recursivo y su lectura tipada. Entradas: container, current, label, depth, fixedType. | [L4433](../WorkSpace.html#L4433) |
| paint | Reconstruye los controles del borrador actual sin escribir en la base. Entradas: next. | [L4440](../WorkSpace.html#L4440) |
| getter | Resuelve valores o coincidencias para la operación actual (getter). | [L4443](../WorkSpace.html#L4443) |
| getter-2 | Resuelve valores o coincidencias para la operación actual (getter). | [L4446](../WorkSpace.html#L4446) |
| append | Agrega un control de valor o propiedad al grupo visual correspondiente. Entradas: key, item. | [L4447](../WorkSpace.html#L4447) |
| getter-3 | Resuelve valores o coincidencias para la operación actual (getter). | [L4460](../WorkSpace.html#L4460) |
| getter-4 | Resuelve valores o coincidencias para la operación actual (getter). | [L4461](../WorkSpace.html#L4461) |
| getter-5 | Resuelve valores o coincidencias para la operación actual (getter). | [L4466](../WorkSpace.html#L4466) |
| type.onchange | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L4469](../WorkSpace.html#L4469) |
| draw-3 | Actualiza la presentación del módulo desde sus datos locales. | [L4472](../WorkSpace.html#L4472) |
| host.wsGetValue | Resuelve una parte acotada de la operación de su módulo (host.wsGetValue). | [L4474](../WorkSpace.html#L4474) |
| host.wsSetValue | Resuelve una parte acotada de la operación de su módulo (host.wsSetValue). Entradas: v. | [L4475](../WorkSpace.html#L4475) |
| wsControl | Construye el control visual adecuado para el tipo de campo. Entradas: f, value, id, blank. | [L4478](../WorkSpace.html#L4478) |
| wsReadControl | Lee y valida el valor tipado de un control visual. Entradas: node, f. | [L4574](../WorkSpace.html#L4574) |
| wsReadInputs | Aplica los valores de los controles al borrador del registro. Entradas: host, item, fields. | [L4609](../WorkSpace.html#L4609) |
| ownRelationId | Resuelve una parte acotada de la operación de su módulo (ownRelationId). | [L4639](../WorkSpace.html#L4639) |
| change | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4643](../WorkSpace.html#L4643) |
| change-2 | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values. | [L4648](../WorkSpace.html#L4648) |
| wsRelationRows | Recupera los registros que pueden mostrarse como relaciones. | [L4667](../WorkSpace.html#L4667) |
| wsDrawRelations | Actualiza los controles visuales de relaciones del editor. | [L4674](../WorkSpace.html#L4674) |
| wsValidateRelations | Rechaza relaciones propias y ciclos de parentesco. Entradas: item, rows. | [L4681](../WorkSpace.html#L4681) |
| wsReviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsReviewButton.onclick). | [L4712](../WorkSpace.html#L4712) |
| openWsElement-3 | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element. | [L4730](../WorkSpace.html#L4730) |
| updateFieldChoices | Sincroniza el estado y los controles de la operación actual (updateFieldChoices). | [L4816](../WorkSpace.html#L4816) |
| evento-newTask-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick). | [L4884](../WorkSpace.html#L4884) |
| evento-wsElementCancel-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick). | [L4893](../WorkSpace.html#L4893) |
| evento-wsElementForm-onsubmit-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). Entradas: e. | [L4897](../WorkSpace.html#L4897) |
| syncDefinitionAdapters | Actualiza adaptadores de secciones y campos desde las definiciones validadas. Entradas: config. | [L5021](../WorkSpace.html#L5021) |
| applyQuickEdit-2 | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). Entradas: task, field, value. | [L5077](../WorkSpace.html#L5077) |
| wsText | Obtiene la representación breve de un valor para tablas y filtros. Entradas: v, f. | [L5102](../WorkSpace.html#L5102) |
| wsRelatedRecordLink | Construye un enlace accesible al registro relacionado. Entradas: record, label. | [L5115](../WorkSpace.html#L5115) |
| wsRenderValue | Presenta un campo respetando tipo, formato y referencias disponibles. Entradas: host, r, f. | [L5122](../WorkSpace.html#L5122) |
| name | Genera una representación estable y legible del dato (name). Entradas: value. | [L5128](../WorkSpace.html#L5128) |
| wsChangeCycle | Calcula el cambio de ciclo y conserva las propiedades que no se editan. Entradas: old, target, . | [L5175](../WorkSpace.html#L5175) |
| wsSyncAutomaticCycles | Actualiza ciclos locales solo en los registros configurados para ese comportamiento. | [L5190](../WorkSpace.html#L5190) |
| wsDeadlineField | Resuelve una parte acotada de la operación de su módulo (wsDeadlineField). Entradas: id. | [L5205](../WorkSpace.html#L5205) |
| wsDeadlineTimestamp | Resuelve fecha, hora y zona de un vencimiento. Entradas: value, type. | [L5211](../WorkSpace.html#L5211) |
| wsTemporalState | Clasifica el estado temporal de un elemento para vistas y filtros. Entradas: record, now. | [L5226](../WorkSpace.html#L5226) |
| taskDueAlerts-2 | Calcula avisos de vencimiento sin modificar los elementos. Entradas: records, now. | [L5253](../WorkSpace.html#L5253) |
| matchesDueFilter-2 | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). Entradas: record, value, now. | [L5263](../WorkSpace.html#L5263) |
| wsMatchesBaseView | Aplica los filtros principales de la sección a un elemento. Entradas: record. | [L5268](../WorkSpace.html#L5268) |
| publishTaskAlerts-2 | Anuncia los avisos que corresponden a los registros consultados. Entradas: records, now. | [L5281](../WorkSpace.html#L5281) |
| wsUpdateDueFilterCounts | Actualiza los contadores de vencimiento con los mismos filtros de la tabla. Entradas: records, now. | [L5309](../WorkSpace.html#L5309) |
| upgradeOperationalDefinitions | Resuelve una parte acotada de la operación de su módulo (upgradeOperationalDefinitions). Entradas: config. | [L5327](../WorkSpace.html#L5327) |
| wsNormalizeFilterAliases | Interpreta o adapta datos conservando los límites del motor (wsNormalizeFilterAliases). Entradas: fields, filters. | [L5337](../WorkSpace.html#L5337) |
| wsBulkFields | Resuelve una parte acotada de la operación de su módulo (wsBulkFields). | [L5355](../WorkSpace.html#L5355) |
| wsBuildBulkField | Construye un control tipado para una modificación por lote. Entradas: field, templateId. | [L5362](../WorkSpace.html#L5362) |
| showHint | Construye o actualiza los controles y la representación visible (showHint). Entradas: text. | [L5375](../WorkSpace.html#L5375) |
| reset | Resuelve una parte acotada de la operación de su módulo (reset). | [L5377](../WorkSpace.html#L5377) |
| wsReadBulkField | Interpreta la opción elegida sin confundir no cambiar, cero, falso y vacío. Entradas: wrap, field. | [L5404](../WorkSpace.html#L5404) |
| wsRefreshTransfer | Actualiza destinos y opciones de copia o movimiento. | [L5433](../WorkSpace.html#L5433) |
| wsSourceKeys | Resuelve una parte acotada de la operación de su módulo (wsSourceKeys). Entradas: data. | [L5444](../WorkSpace.html#L5444) |
| visit-2 | Resuelve una parte acotada de la operación de su módulo (visit). Entradas: n. | [L5446](../WorkSpace.html#L5446) |
| wsCheckDestinationRule | Comprueba compatibilidad entre la regla y la sección de destino. Entradas: data, template. | [L5459](../WorkSpace.html#L5459) |
| wsNextFieldKey | Genera una clave de campo que no colisiona con las existentes. Entradas: pkg, base. | [L5464](../WorkSpace.html#L5464) |
| wsTransferSelection | Prepara copias o movimientos del conjunto seleccionado conservando referencias. Entradas: mode, targetId, explicitRows. | [L5470](../WorkSpace.html#L5470) |
| wsTransferAction | Resuelve una parte acotada de la operación de su módulo (wsTransferAction). Entradas: mode, target. | [L5554](../WorkSpace.html#L5554) |
| wsFilterData | Obtiene el valor de un campo para los filtros universales. | [L5566](../WorkSpace.html#L5566) |
| wsMatchesFilters | Evalúa las condiciones de filtro configuradas para la vista. Entradas: r. | [L5570](../WorkSpace.html#L5570) |
| syncTemplateControls-2 | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). Entradas: force. | [L5592](../WorkSpace.html#L5592) |
| check.onchange-2 | Comprueba condiciones y datos antes de continuar (check.onchange). | [L5655](../WorkSpace.html#L5655) |
| x.onchange-2 | Resuelve una parte acotada de la operación de su módulo (x.onchange). | [L5669](../WorkSpace.html#L5669) |
| update | Actualiza el registro elegido conservando identidad e historial. | [L5722](../WorkSpace.html#L5722) |
| captureCurrentView-2 | Captura columnas, filtros y orden de la vista actual. | [L5745](../WorkSpace.html#L5745) |
| restoreTemplateView-2 | Recupera la vista guardada de la sección. Entradas: id. | [L5754](../WorkSpace.html#L5754) |
| evento-clearFilters-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick). | [L5777](../WorkSpace.html#L5777) |
| wsAppendRecordContent | Agrega el contenido del registro a su presentación detallada. Entradas: host, record, fields. | [L5810](../WorkSpace.html#L5810) |
| wsUpdateEditorPreview | Actualiza la vista previa del borrador sin guardarlo. | [L5856](../WorkSpace.html#L5856) |
| wsPreviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsPreviewButton.onclick). | [L5869](../WorkSpace.html#L5869) |
| wsDetail | Construye el detalle de un registro con sus campos e historial. Entradas: r, fields, key. | [L5877](../WorkSpace.html#L5877) |
| wsMoveRecord | Prepara y valida el movimiento de un registro a otra sección. Entradas: key, direction. | [L5946](../WorkSpace.html#L5946) |
| getKey | Resuelve valores o coincidencias para la operación actual (getKey). Entradas: record. | [L5950](../WorkSpace.html#L5950) |
| render-2 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L5976](../WorkSpace.html#L5976) |
| moveUp.onclick | Resuelve una parte acotada de la operación de su módulo (moveUp.onclick). | [L6074](../WorkSpace.html#L6074) |
| moveDown.onclick | Resuelve una parte acotada de la operación de su módulo (moveDown.onclick). | [L6075](../WorkSpace.html#L6075) |
| evento-taskList-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). Entradas: e. | [L6095](../WorkSpace.html#L6095) |
| evento-applyBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick). | [L6164](../WorkSpace.html#L6164) |
| wsArchive | Archiva o restaura un registro y mantiene su historial. Entradas: restore. | [L6211](../WorkSpace.html#L6211) |
| evento-archiveBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick). | [L6245](../WorkSpace.html#L6245) |
| evento-restoreBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick). | [L6246](../WorkSpace.html#L6246) |
| evento-deleteBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick). | [L6249](../WorkSpace.html#L6249) |
| wsRefreshCycleChoices | Sincroniza el estado y los controles de la operación actual (wsRefreshCycleChoices). | [L6304](../WorkSpace.html#L6304) |
| evento-migrateBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick). | [L6317](../WorkSpace.html#L6317) |
| wsLabeled | Asocia un texto visible con su control de formulario. Entradas: host, label, node. | [L6331](../WorkSpace.html#L6331) |
| wsSelect | Construye una lista de opciones con el valor seleccionado. Entradas: choices, value. | [L6338](../WorkSpace.html#L6338) |
| wsExpressionEditor | Edita expresiones declarativas mediante tablas y controles visuales. Entradas: host, initial, onChange, fields, label. | [L6349](../WorkSpace.html#L6349) |
| ruleChoices | Resuelve una parte acotada de la operación de su módulo (ruleChoices). | [L6360](../WorkSpace.html#L6360) |
| publish | Propaga el borrador visual y vuelve a dibujar su representación. | [L6361](../WorkSpace.html#L6361) |
| rowFor | Construye una fila con encabezado, valor y acciones para una expresión. Entradas: name, depth. | [L6363](../WorkSpace.html#L6363) |
| addExpression | Agrega recursivamente una expresión y sus argumentos al editor visual. Entradas: x, replace, name, depth. | [L6368](../WorkSpace.html#L6368) |
| own-2 | Resuelve una parte acotada de la operación de su módulo (own). Entradas: key. | [L6372](../WorkSpace.html#L6372) |
| set | Resuelve una parte acotada de la operación de su módulo (set). Entradas: next. | [L6376](../WorkSpace.html#L6376) |
| modeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (modeSelect.onchange). | [L6377](../WorkSpace.html#L6377) |
| mutate | Resuelve una parte acotada de la operación de su módulo (mutate). Entradas: fn. | [L6384](../WorkSpace.html#L6384) |
| op.onchange | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6401](../WorkSpace.html#L6401) |
| select.onchange | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6408](../WorkSpace.html#L6408) |
| input.onchange | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6410](../WorkSpace.html#L6410) |
| select.onchange-2 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6414](../WorkSpace.html#L6414) |
| select.onchange-3 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6416](../WorkSpace.html#L6416) |
| select.onchange-4 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L6419](../WorkSpace.html#L6419) |
| keyInput.onchange | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6423](../WorkSpace.html#L6423) |
| keyInput.onchange-2 | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). | [L6432](../WorkSpace.html#L6432) |
| typeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6444](../WorkSpace.html#L6444) |
| commit | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6449](../WorkSpace.html#L6449) |
| typeSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). | [L6450](../WorkSpace.html#L6450) |
| cells.value.lastElementChild.onchange | Resuelve una parte acotada de la operación de su módulo (cells.value.lastElementChild.onchange). | [L6455](../WorkSpace.html#L6455) |
| paint-2 | Reconstruye los controles del borrador actual sin escribir en la base. | [L6460](../WorkSpace.html#L6460) |
| wsSqlQuoteText | Escapa un literal de texto del SQL interno. Entradas: value. | [L6465](../WorkSpace.html#L6465) |
| wsSqlQuoteName | Escapa un nombre de campo del SQL interno. Entradas: value. | [L6469](../WorkSpace.html#L6469) |
| wsSqlFieldName | Resuelve una etiqueta visible de campo sin introducir ambigüedad. Entradas: key, fields. | [L6473](../WorkSpace.html#L6473) |
| wsSqlTemplateName | Obtiene el nombre inequívoco de una sección para mostrar SQL. Entradas: id. | [L6481](../WorkSpace.html#L6481) |
| wsSqlRuleName | Obtiene el nombre inequívoco de una regla para mostrar SQL. Entradas: id. | [L6486](../WorkSpace.html#L6486) |
| wsSqlSnake | Resuelve una parte acotada de la operación de su módulo (wsSqlSnake). Entradas: name. | [L6493](../WorkSpace.html#L6493) |
| wsSqlFormatExpr | Representa una expresión declarativa mediante el dialecto SQL interno. Entradas: x, fields. | [L6497](../WorkSpace.html#L6497) |
| v-2 | Resuelve una parte acotada de la operación de su módulo (v). Entradas: i. | [L6519](../WorkSpace.html#L6519) |
| wsSqlFormatRule | Genera SQL a partir de la configuración visual de una regla. Entradas: draft, fields. | [L6537](../WorkSpace.html#L6537) |
| wsSqlTokenize | Divide SQL en tokens con posición para informar errores de sintaxis. Entradas: source. | [L6567](../WorkSpace.html#L6567) |
| push | Resuelve una parte acotada de la operación de su módulo (push). Entradas: type, value, startLine, startCol. | [L6570](../WorkSpace.html#L6570) |

### SQL de reglas

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsSqlParse | Interpreta el dialecto SQL de reglas y produce una definición validable. Entradas: source, base, fields, sandbox. | [L6599](../WorkSpace.html#L6599) |
| peek | Resuelve una parte acotada de la operación de su módulo (peek). Entradas: v. | [L6602](../WorkSpace.html#L6602) |
| take | Resuelve una parte acotada de la operación de su módulo (take). | [L6603](../WorkSpace.html#L6603) |
| fail | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message, t. | [L6604](../WorkSpace.html#L6604) |
| need | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L6605](../WorkSpace.html#L6605) |
| maybe | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L6606](../WorkSpace.html#L6606) |
| collectBaseFields | Resuelve una parte acotada de la operación de su módulo (collectBaseFields). Entradas: node. | [L6608](../WorkSpace.html#L6608) |
| resolveTemplate | Resuelve una parte acotada de la operación de su módulo (resolveTemplate). Entradas: name, t. | [L6610](../WorkSpace.html#L6610) |
| resolveRule | Resuelve una parte acotada de la operación de su módulo (resolveRule). Entradas: name, t. | [L6611](../WorkSpace.html#L6611) |
| resolveTargetField | Resuelve una parte acotada de la operación de su módulo (resolveTargetField). Entradas: name, templateId, t. | [L6612](../WorkSpace.html#L6612) |
| resolveField | Resuelve una parte acotada de la operación de su módulo (resolveField). Entradas: name, t. | [L6613](../WorkSpace.html#L6613) |
| primary | Resuelve una parte acotada de la operación de su módulo (primary). | [L6622](../WorkSpace.html#L6622) |
| call | Resuelve una parte acotada de la operación de su módulo (call). Entradas: name, args, t. | [L6664](../WorkSpace.html#L6664) |
| expr | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: min. | [L6699](../WorkSpace.html#L6699) |
| drawUniversalRule | Construye el editor visual de reglas y su representación SQL de desarrollo. Entradas: host, draft, id. | [L6768](../WorkSpace.html#L6768) |
| refreshSqlView | Sincroniza el estado y los controles de la operación actual (refreshSqlView). | [L6775](../WorkSpace.html#L6775) |
| cb.onchange-2 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6801](../WorkSpace.html#L6801) |
| cb.onchange-3 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L6828](../WorkSpace.html#L6828) |
| conditionParts | Resuelve una parte acotada de la operación de su módulo (conditionParts). | [L6848](../WorkSpace.html#L6848) |
| simpleAtom | Resuelve una parte acotada de la operación de su módulo (simpleAtom). Entradas: c. | [L6857](../WorkSpace.html#L6857) |
| renderConditions | Construye o actualiza los controles y la representación visible (renderConditions). | [L6866](../WorkSpace.html#L6866) |
| commit-2 | Confirma los valores de los controles en el borrador, sin guardado implícito. | [L6891](../WorkSpace.html#L6891) |
| drawRows | Construye o actualiza los controles y la representación visible (drawRows). | [L6893](../WorkSpace.html#L6893) |
| op.onchange-2 | Resuelve una parte acotada de la operación de su módulo (op.onchange). | [L6897](../WorkSpace.html#L6897) |
| field.onchange | Resuelve una parte acotada de la operación de su módulo (field.onchange). | [L6901](../WorkSpace.html#L6901) |
| type.onchange-2 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6908](../WorkSpace.html#L6908) |
| valueSelect.onchange | Resuelve una parte acotada de la operación de su módulo (valueSelect.onchange). | [L6912](../WorkSpace.html#L6912) |
| input.onchange-2 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L6916](../WorkSpace.html#L6916) |
| joinSelect.onchange | Resuelve una parte acotada de la operación de su módulo (joinSelect.onchange). | [L6922](../WorkSpace.html#L6922) |
| renderConditionAdvanced | Construye o actualiza los controles y la representación visible (renderConditionAdvanced). | [L6934](../WorkSpace.html#L6934) |
| renderActions | Construye o actualiza los controles y la representación visible (renderActions). | [L6948](../WorkSpace.html#L6948) |
| type.onchange-3 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L6959](../WorkSpace.html#L6959) |
| templateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (templateSelect.onchange). | [L6963](../WorkSpace.html#L6963) |
| matchSelect.onchange | Resuelve valores o coincidencias para la operación actual (matchSelect.onchange). | [L6967](../WorkSpace.html#L6967) |
| fieldChoice.onchange | Resuelve una parte acotada de la operación de su módulo (fieldChoice.onchange). | [L6976](../WorkSpace.html#L6976) |
| target.onchange | Resuelve una parte acotada de la operación de su módulo (target.onchange). | [L6984](../WorkSpace.html#L6984) |
| renderInputs | Construye o actualiza los controles y la representación visible (renderInputs). | [L7013](../WorkSpace.html#L7013) |
| key.onchange | Resuelve una parte acotada de la operación de su módulo (key.onchange). | [L7018](../WorkSpace.html#L7018) |
| label.onchange | Genera una representación estable y legible del dato (label.onchange). | [L7019](../WorkSpace.html#L7019) |
| typeChoice.onchange | Resuelve una parte acotada de la operación de su módulo (typeChoice.onchange). | [L7020](../WorkSpace.html#L7020) |
| required.onchange | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L7021](../WorkSpace.html#L7021) |
| renderParameters | Construye o actualiza los controles y la representación visible (renderParameters). | [L7027](../WorkSpace.html#L7027) |
| input.onchange-3 | Resuelve una parte acotada de la operación de su módulo (input.onchange). | [L7033](../WorkSpace.html#L7033) |
| renameReference | Resuelve una parte acotada de la operación de su módulo (renameReference). Entradas: node. | [L7033](../WorkSpace.html#L7033) |
| renderOutput | Construye o actualiza los controles y la representación visible (renderOutput). | [L7047](../WorkSpace.html#L7047) |
| renderDependencies | Construye o actualiza los controles y la representación visible (renderDependencies). | [L7057](../WorkSpace.html#L7057) |
| select.onchange-5 | Resuelve una parte acotada de la operación de su módulo (select.onchange). | [L7062](../WorkSpace.html#L7062) |
| drawTemplateFields | Construye el editor visual de campos de una sección. Entradas: host, draft. | [L7121](../WorkSpace.html#L7121) |
| draw-4 | Actualiza la presentación del módulo desde sus datos locales. | [L7142](../WorkSpace.html#L7142) |
| name.oninput | Genera una representación estable y legible del dato (name.oninput). | [L7150](../WorkSpace.html#L7150) |
| type.onchange-4 | Resuelve una parte acotada de la operación de su módulo (type.onchange). | [L7167](../WorkSpace.html#L7167) |
| role.onchange | Resuelve una parte acotada de la operación de su módulo (role.onchange). | [L7179](../WorkSpace.html#L7179) |
| required.onchange-2 | Resuelve una parte acotada de la operación de su módulo (required.onchange). | [L7189](../WorkSpace.html#L7189) |
| inTable.onchange | Resuelve una parte acotada de la operación de su módulo (inTable.onchange). | [L7197](../WorkSpace.html#L7197) |
| show.onchange | Construye o actualiza los controles y la representación visible (show.onchange). | [L7216](../WorkSpace.html#L7216) |
| options.onchange | Resuelve una parte acotada de la operación de su módulo (options.onchange). | [L7228](../WorkSpace.html#L7228) |
| classification.onchange | Resuelve una parte acotada de la operación de su módulo (classification.onchange). | [L7239](../WorkSpace.html#L7239) |
| checkbox.onchange | Comprueba condiciones y datos antes de continuar (checkbox.onchange). | [L7324](../WorkSpace.html#L7324) |
| cb.onchange-4 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L7355](../WorkSpace.html#L7355) |
| drawAdmin-2 | Construye o actualiza los controles y la representación visible (drawAdmin). | [L7364](../WorkSpace.html#L7364) |
| evento-adminCreate-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick). | [L7415](../WorkSpace.html#L7415) |
| evento-adminRename-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick). | [L7420](../WorkSpace.html#L7420) |
| wsDownload | Prepara una descarga portable de Workspace. Entradas: data, name. | [L7430](../WorkSpace.html#L7430) |
| buildBackupData-2 | Construye el backup portable con estructura, elementos, configuración e historial. | [L7443](../WorkSpace.html#L7443) |
| updateExportScopeHelp | Sincroniza el estado y los controles de la operación actual (updateExportScopeHelp). | [L7507](../WorkSpace.html#L7507) |
| wsRuleDependencies | Resuelve las dependencias transitivas de las reglas elegidas. Entradas: r. | [L7520](../WorkSpace.html#L7520) |
| walk | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7523](../WorkSpace.html#L7523) |
| wsValidateRulePackage | Comprueba estructura y referencias de un paquete de reglas. Entradas: incoming, current. | [L7532](../WorkSpace.html#L7532) |
| wsRuleExport | Exporta reglas seleccionadas junto con sus dependencias necesarias. Entradas: selectedOnly. | [L7557](../WorkSpace.html#L7557) |
| wsExport | Construye una exportación según el alcance elegido. Entradas: scope. | [L7573](../WorkSpace.html#L7573) |
| walk-2 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x. | [L7622](../WorkSpace.html#L7622) |
| wsDownloadText | Prepara una descarga de texto con nombre y tipo explícitos. Entradas: content, name, mime. | [L7674](../WorkSpace.html#L7674) |
| wsExchangeRows | Obtiene los registros incluidos en el alcance de intercambio. Entradas: rows. | [L7680](../WorkSpace.html#L7680) |
| wsExchangeText | Representa registros como CSV o Markdown. Entradas: rows, format. | [L7687](../WorkSpace.html#L7687) |
| value | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L7690](../WorkSpace.html#L7690) |
| quote | Resuelve una parte acotada de la operación de su módulo (quote). Entradas: v. | [L7692](../WorkSpace.html#L7692) |
| fillCalendarEditor | Sincroniza el estado y los controles de la operación actual (fillCalendarEditor). | [L7748](../WorkSpace.html#L7748) |
| importFile.onchange | Resuelve una parte acotada de la operación de su módulo (importFile.onchange). | [L7768](../WorkSpace.html#L7768) |
| evento-openWorkspaceDefinitions-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openWorkspaceDefinitions-onclick). | [L7787](../WorkSpace.html#L7787) |
| evento-exportTemplatePackage-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick). | [L7798](../WorkSpace.html#L7798) |
| prepareLegacyImportedConfig | Adapta el catálogo anterior durante una importación explícita. Entradas: next, records. | [L7809](../WorkSpace.html#L7809) |
| add | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L7825](../WorkSpace.html#L7825) |
| wsSafeImportTree | Rechaza propiedades peligrosas y estructuras excesivas antes de importar. Entradas: x, depth. | [L7841](../WorkSpace.html#L7841) |
| validatePortableSettings | Valida las preferencias que pueden trasladarse con un paquete. Entradas: settings. | [L7851](../WorkSpace.html#L7851) |
| portableSettings | Extrae únicamente las preferencias permitidas para compartir. Entradas: config. | [L7882](../WorkSpace.html#L7882) |
| showWorkspaceImport | Presenta la revisión de la importación antes de confirmar su escritura. Entradas: data, controls, preview, status. | [L7889](../WorkSpace.html#L7889) |
| updateImportModeHelp | Sincroniza el estado y los controles de la operación actual (updateImportModeHelp). | [L7974](../WorkSpace.html#L7974) |
| drawMergePreview | Construye o actualiza los controles y la representación visible (drawMergePreview). | [L8000](../WorkSpace.html#L8000) |
| pageDraw | Resuelve una parte acotada de la operación de su módulo (pageDraw). | [L8012](../WorkSpace.html#L8012) |
| b.onclick-3 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8015](../WorkSpace.html#L8015) |
| remap | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: x. | [L8068](../WorkSpace.html#L8068) |
| downloadBackup-2 | Prepara una copia descargable sin afirmar que se confirmó una escritura local. | [L8184](../WorkSpace.html#L8184) |
| validateImport-2 | Valida el formato de entrada antes de ofrecer su restauración. Entradas: data. | [L8191](../WorkSpace.html#L8191) |
| evento-importJson-onchange-2 | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). Entradas: e. | [L8200](../WorkSpace.html#L8200) |
| coerceImportField | Convierte valores de importación a los tipos declarados y explica la fila con error. Entradas: value, type, label, row. | [L8231](../WorkSpace.html#L8231) |
| fail-2 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message. | [L8233](../WorkSpace.html#L8233) |
| switchMainView-2 | Alterna la sección principal y administra el foco de navegación. Entradas: view. | [L8284](../WorkSpace.html#L8284) |
| applyWorkspaceSpace-2 | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). Entradas: moveFocus. | [L8302](../WorkSpace.html#L8302) |
| kindSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). | [L8319](../WorkSpace.html#L8319) |
| loadConfig-2 | Recupera preferencias y aplica los valores compatibles con esta instalación. | [L8324](../WorkSpace.html#L8324) |
| r.onsuccess-18 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L8327](../WorkSpace.html#L8327) |
| r.onerror-18 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L8328](../WorkSpace.html#L8328) |
| evento-saveDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick). | [L8341](../WorkSpace.html#L8341) |
| evento-resetDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick). | [L8354](../WorkSpace.html#L8354) |
| restoreDefaultView-2 | Selecciona la vista inicial configurada. | [L8370](../WorkSpace.html#L8370) |
| wsRuleNeedsPreviousValue | Resuelve una parte acotada de la operación de su módulo (wsRuleNeedsPreviousValue). Entradas: expression. | [L8375](../WorkSpace.html#L8375) |
| updateRuleScopeHint | Sincroniza el estado y los controles de la operación actual (updateRuleScopeHint). | [L8408](../WorkSpace.html#L8408) |
| refreshManualRules | Sincroniza el estado y los controles de la operación actual (refreshManualRules). | [L8430](../WorkSpace.html#L8430) |
| wsExecutionLog.ontoggle | Resuelve una parte acotada de la operación de su módulo (wsExecutionLog.ontoggle). | [L8553](../WorkSpace.html#L8553) |
| wsCheckFieldCompatibility | Comprueba la compatibilidad de un cambio de tipo con los valores existentes. Entradas: template, old, rows. | [L8572](../WorkSpace.html#L8572) |
| wsPlanClassification | Prepara la reasignación de opciones de clasificación con revisión previa. Entradas: old, item, rows. | [L8607](../WorkSpace.html#L8607) |
| convert | Resuelve una parte acotada de la operación de su módulo (convert). Entradas: v. | [L8664](../WorkSpace.html#L8664) |
| el | Resuelve una parte acotada de la operación de su módulo (el). Entradas: id. | [L8712](../WorkSpace.html#L8712) |
| fresh | Resuelve una parte acotada de la operación de su módulo (fresh). | [L8715](../WorkSpace.html#L8715) |
| stamp | Resuelve una parte acotada de la operación de su módulo (stamp). Entradas: t. | [L8717](../WorkSpace.html#L8717) |
| name-2 | Genera una representación estable y legible del dato (name). Entradas: d. | [L8718](../WorkSpace.html#L8718) |
| say | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L8719](../WorkSpace.html#L8719) |
| fail-3 | Resuelve una parte acotada de la operación de su módulo (fail). | [L8720](../WorkSpace.html#L8720) |
| items | Resuelve una parte acotada de la operación de su módulo (items). | [L8725](../WorkSpace.html#L8725) |
| menu | Resuelve una parte acotada de la operación de su módulo (menu). | [L8733](../WorkSpace.html#L8733) |
| preview | Construye una vista previa sin escribir registros. | [L8740](../WorkSpace.html#L8740) |
| historyList | Resuelve una parte acotada de la operación de su módulo (historyList). | [L8746](../WorkSpace.html#L8746) |
| load | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: entry. | [L8751](../WorkSpace.html#L8751) |
| persist | Prepara o persiste el cambio correspondiente con las validaciones del módulo (persist). Entradas: force. | [L8759](../WorkSpace.html#L8759) |
| edit | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: e. | [L8787](../WorkSpace.html#L8788) |
| el-Open-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Open").onclick). | [L8797](../WorkSpace.html#L8806) |
| el-New-.onclick | Resuelve una parte acotada de la operación de su módulo (el("New").onclick). | [L8802](../WorkSpace.html#L8811) |
| list.onchange | Resuelve una parte acotada de la operación de su módulo (list.onchange). | [L8803](../WorkSpace.html#L8812) |
| el-Save-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Save").onclick). | [L8808](../WorkSpace.html#L8817) |
| el-History-.ontoggle | Resuelve una parte acotada de la operación de su módulo (el("History").ontoggle). | [L8809](../WorkSpace.html#L8818) |
| el-Restore-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Restore").onclick). | [L8811](../WorkSpace.html#L8820) |
| el-Copy-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Copy").onclick). | [L8818](../WorkSpace.html#L8827) |
| el-Download-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Download").onclick). | [L8823](../WorkSpace.html#L8832) |
| el-Remove-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Remove").onclick). | [L8829](../WorkSpace.html#L8838) |
| dialog.oncancel | Resuelve una parte acotada de la operación de su módulo (dialog.oncancel). Entradas: e. | [L8836](../WorkSpace.html#L8845) |
| el-Close-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Close").onclick). | [L8837](../WorkSpace.html#L8846) |
| dialog.onclose | Resuelve una parte acotada de la operación de su módulo (dialog.onclose). | [L8838](../WorkSpace.html#L8847) |
| id | Resuelve una parte acotada de la operación de su módulo (id). | [L8839](../WorkSpace.html#L8848) |
| saveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveText). Entradas: text. | [L8839](../WorkSpace.html#L8848) |
| globalThis.wsResultTable | Resuelve una parte acotada de la operación de su módulo (wsResultTable). Entradas: host, result. | [L8850](../WorkSpace.html#L8859) |
| el-2 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L8851](../WorkSpace.html#L8860) |
| value-2 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v. | [L8863](../WorkSpace.html#L8872) |
| draw-5 | Actualiza la presentación del módulo desde sus datos locales. | [L8866](../WorkSpace.html#L8875) |
| b.onclick-4 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8875](../WorkSpace.html#L8884) |
| b.onclick-5 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L8883](../WorkSpace.html#L8892) |
| search.oninput-2 | Resuelve una parte acotada de la operación de su módulo (search.oninput). | [L8890](../WorkSpace.html#L8899) |
| prev.onclick | Resuelve una parte acotada de la operación de su módulo (prev.onclick). | [L8890](../WorkSpace.html#L8899) |
| next.onclick | Resuelve una parte acotada de la operación de su módulo (next.onclick). | [L8890](../WorkSpace.html#L8899) |

### Lectura del código público

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks | Divide código o archivos en fragmentos para análisis acotado. Entradas: html. | [L8917](../WorkSpace.html#L8926) |
| flush | Resuelve una parte acotada de la operación de su módulo (flush). | [L8937](../WorkSpace.html#L8946) |
| load-2 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: signal. | [L8951](../WorkSpace.html#L8960) |
| auditOwnSource | Excluye los bytes de dependencias incluidas y conserva las líneas para auditar el código propio sin enviar fuentes de terceros. | [L8960](../WorkSpace.html#L8969) |
| report | Resuelve una parte acotada de la operación de su módulo (report). Entradas: value, source. | [L8965](../WorkSpace.html#L8974) |
| clean | Resuelve una parte acotada de la operación de su módulo (clean). Entradas: v, n. | [L8967](../WorkSpace.html#L8976) |
| markdown-2 | Resuelve una parte acotada de la operación de su módulo (markdown). Entradas: r. | [L8974](../WorkSpace.html#L8983) |
| globalThis.wsIssueDraft | Resuelve una parte acotada de la operación de su módulo (wsIssueDraft). Entradas: title, body. | [L8985](../WorkSpace.html#L8994) |
| run-2 | Ejecuta la regla o simulación preparada con sus límites de contexto. Entradas: sql, fixture. | [L8996](../WorkSpace.html#L9005) |
| evaluate-3 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L9007](../WorkSpace.html#L9016) |
| available | Resuelve una parte acotada de la operación de su módulo (available). | [L9035](../WorkSpace.html#L9044) |
| database | Resuelve una parte acotada de la operación de su módulo (database). | [L13686](../WorkSpace.html#L13686) |
| r.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (r.onupgradeneeded). | [L9042](../WorkSpace.html#L9051) |
| r.onsuccess-19 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L9043](../WorkSpace.html#L9052) |
| db.onversionchange | Resuelve una parte acotada de la operación de su módulo (db.onversionchange). | [L9043](../WorkSpace.html#L9052) |
| r.onerror-19 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L9044](../WorkSpace.html#L9053) |
| r.onblocked | Resuelve una parte acotada de la operación de su módulo (r.onblocked). | [L9045](../WorkSpace.html#L9054) |
| id-2 | Resuelve una parte acotada de la operación de su módulo (id). Entradas: slot. | [L9049](../WorkSpace.html#L9058) |
| transaction | Resuelve una parte acotada de la operación de su módulo (transaction). Entradas: mode, fn. | [L9051](../WorkSpace.html#L9060) |
| req.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). | [L9056](../WorkSpace.html#L9065) |
| tx.oncomplete-4 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L9058](../WorkSpace.html#L9067) |
| tx.onerror-6 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L9058](../WorkSpace.html#L9067) |
| tx.onabort-5 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L9059](../WorkSpace.html#L9068) |
| aad | Resuelve una parte acotada de la operación de su módulo (aad). Entradas: slot. | [L9062](../WorkSpace.html#L9071) |
| save | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: slot, value. | [L9063](../WorkSpace.html#L9072) |
| load-3 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: slot. | [L9072](../WorkSpace.html#L9081) |
| remove | Elimina la preferencia o entrada explícitamente elegida en este módulo. Entradas: slot. | [L9080](../WorkSpace.html#L9089) |

### Planificación y validación

| Marcador | Propósito | Código |
| --- | --- | --- |
| emptyDefinitions | Resuelve una parte acotada de la operación de su módulo (emptyDefinitions). | [L9088](../WorkSpace.html#L9125) |
| allowedSettings | Resuelve una parte acotada de la operación de su módulo (allowedSettings). | [L9089](../WorkSpace.html#L9126) |
| catalog | Construye el catálogo autorizado de tipos, secciones, campos y registros. | [L9094](../WorkSpace.html#L9131) |
| searchFields | Resuelve una parte acotada de la operación de su módulo (searchFields). Entradas: obj, prefix, out. | [L9104](../WorkSpace.html#L9141) |
| context | Construye el contexto de trabajo que utilizará el planificador. Entradas: kind, ids, definitionIds. | [L9130](../WorkSpace.html#L9168) |
| compactContext | Reduce el contexto conservando identidades, tipos y estructura autorizada. Entradas: ctx. | [L9148](../WorkSpace.html#L9187) |
| describeSchema | Describe campos y formatos de las secciones sin enviar sus elementos. | [L9172](../WorkSpace.html#L9211) |
| normalize-2 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L9194](../WorkSpace.html#L9238) |
| repairProposal | Adapta formas compatibles de propuesta sin ampliar la selección autorizada. Entradas: input, context. | [L9200](../WorkSpace.html#L9244) |
| compileSql | Interpreta las reglas SQL incluidas en una propuesta. Entradas: plan. | [L9226](../WorkSpace.html#L9270) |
| settings | Resuelve una parte acotada de la operación de su módulo (settings). Entradas: next, patch. | [L14352](../WorkSpace.html#L14352) |
| checkElement | Comprueba condiciones y datos antes de continuar (checkElement). Entradas: r, pkg, rows. | [L9279](../WorkSpace.html#L9323) |
| prepare | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: plan, next, definitionChanges, permittedContext, maxOperations. | [L9300](../WorkSpace.html#L9344) |
| evaluateExpression | Resuelve una parte acotada de la operación de su módulo (evaluateExpression). Entradas: expr, record. | [L9358](../WorkSpace.html#L9402) |
| recordError | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordError). Entradas: e, source, where. | [L9362](../WorkSpace.html#L9406) |
| evaluate-4 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, depth. | [L9383](../WorkSpace.html#L9427) |
| find-2 | Busca una coincidencia en el conjunto local del módulo. Entradas: id. | [L9427](../WorkSpace.html#L9471) |
| resolve | Resuelve una parte acotada de la operación de su módulo (resolve). Entradas: id. | [L9428](../WorkSpace.html#L9472) |
| template | Resuelve una parte acotada de la operación de su módulo (template). Entradas: id. | [L9429](../WorkSpace.html#L9473) |
| setValues | Resuelve una parte acotada de la operación de su módulo (setValues). Entradas: r, values. | [L9430](../WorkSpace.html#L9474) |
| automatic | Resuelve una parte acotada de la operación de su módulo (automatic). Entradas: r, old, trigger. | [L9438](../WorkSpace.html#L9482) |
| references | Resuelve una parte acotada de la operación de su módulo (references). Entradas: value. | [L9566](../WorkSpace.html#L9610) |
| allowedSettingsFrom | Resuelve una parte acotada de la operación de su módulo (allowedSettingsFrom). Entradas: config. | [L9615](../WorkSpace.html#L9659) |
| unchanged | Resuelve una parte acotada de la operación de su módulo (unchanged). Entradas: snapshot. | [L9619](../WorkSpace.html#L9663) |
| query | Consulta registros o definiciones con los criterios del motor. Entradas: queries, permitted, simulationRows. | [L9622](../WorkSpace.html#L9666) |
| evaluate-5 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record. | [L9629](../WorkSpace.html#L9673) |
| attachDeviceKeys | Recupera y elimina claves recordadas sin una contraseña adicional; Guardar configuración conserva las nuevas. | [L9666](../WorkSpace.html#L9710) |
| loadDeviceKey | Evita que una lectura tardía reemplace otra clave que se está editando. | [L9670](../WorkSpace.html#L9714) |
| forgetDeviceKey | Elimina solo la clave del proveedor elegido y actualiza su estado sin contraseña adicional. | [L9677](../WorkSpace.html#L9721) |
| resetDeviceKeyLoad | Invalida lecturas en curso cuando cambia la sesión o el proveedor. | [L9683](../WorkSpace.html#L9727) |
| node | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L9686](../WorkSpace.html#L9730) |
| scopedDefinitions | Reúne estructura, reglas globales y dependencias de las secciones autorizadas sin incorporar elementos ajenos. | [L9687](../WorkSpace.html#L9731) |
| addDefinition | Incluye una definición y conserva sus dependencias sin duplicados ni ciclos. | [L9692](../WorkSpace.html#L9736) |
| visit | Recorre referencias declarativas a otras definiciones, nunca consulta elementos de esas secciones. | [L9694](../WorkSpace.html#L9738) |

### SQL de Workspace

| Marcador | Propósito | Código |
| --- | --- | --- |
| fields | Resuelve una parte acotada de la operación de su módulo (fields). Entradas: plan, extraFields. | [L9718](../WorkSpace.html#L9762) |
| dataExpr | Resuelve una parte acotada de la operación de su módulo (dataExpr). Entradas: value. | [L9729](../WorkSpace.html#L9773) |
| formatExpr | Genera una representación estable y legible del dato (formatExpr). Entradas: value, fs. | [L9738](../WorkSpace.html#L9782) |
| pairs | Resuelve una parte acotada de la operación de su módulo (pairs). Entradas: values, fs, mode. | [L9744](../WorkSpace.html#L9788) |
| hasLegacy | Resuelve una parte acotada de la operación de su módulo (hasLegacy). Entradas: x. | [L9749](../WorkSpace.html#L9793) |
| format | Genera la representación SQL de la propuesta o expresión interna. Entradas: input. | [L9753](../WorkSpace.html#L9797) |
| insert | Resuelve una parte acotada de la operación de su módulo (insert). Entradas: table, value. | [L9756](../WorkSpace.html#L9800) |
| parse | Interpreta texto del dialecto o formato de entrada de este módulo. Entradas: source, extraFields. | [L9840](../WorkSpace.html#L9884) |
| pos | Resuelve una parte acotada de la operación de su módulo (pos). Entradas: t. | [L9845](../WorkSpace.html#L9889) |
| is | Resuelve una parte acotada de la operación de su módulo (is). Entradas: v, at. | [L9847](../WorkSpace.html#L9891) |
| fail-4 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: m. | [L9848](../WorkSpace.html#L9892) |
| take-2 | Resuelve una parte acotada de la operación de su módulo (take). | [L9849](../WorkSpace.html#L9893) |
| need-2 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v. | [L9850](../WorkSpace.html#L9894) |
| maybe-2 | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v. | [L9851](../WorkSpace.html#L9895) |
| text | Genera una representación estable y legible del dato (text). | [L9852](../WorkSpace.html#L9896) |
| name-3 | Genera una representación estable y legible del dato (name). | [L9853](../WorkSpace.html#L9897) |
| expr-2 | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: s, fs. | [L9854](../WorkSpace.html#L9898) |
| group | Resuelve una parte acotada de la operación de su módulo (group). | [L9856](../WorkSpace.html#L9900) |
| data | Resuelve una parte acotada de la operación de su módulo (data). Entradas: s, fs. | [L9868](../WorkSpace.html#L9912) |
| add-2 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value. | [L9869](../WorkSpace.html#L9913) |
| readPairs | Resuelve valores o coincidencias para la operación actual (readPairs). Entradas: fs, mode. | [L9870](../WorkSpace.html#L9914) |
| takeValue | Resuelve una parte acotada de la operación de su módulo (takeValue). Entradas: s. | [L9889](../WorkSpace.html#L9933) |
| display | Representa un valor para lectura sin ejecutar su contenido. Entradas: value. | [L10041](../WorkSpace.html#L10085) |

### Importación

| Marcador | Propósito | Código |
| --- | --- | --- |
| chunks-2 | Divide código o archivos en fragmentos para análisis acotado. Entradas: file, progress. | [L10056](../WorkSpace.html#L10100) |
| jsonTokens | Lee tokens JSON por partes con límites de tamaño. Entradas: file, progress. | [L10065](../WorkSpace.html#L10109) |
| walkJSON | Recorre un archivo JSON local sin convertirlo en una interfaz de edición. Entradas: file, emit, progress. | [L10085](../WorkSpace.html#L10129) |
| take-3 | Resuelve una parte acotada de la operación de su módulo (take). | [L10088](../WorkSpace.html#L10132) |
| need-3 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: t. | [L10091](../WorkSpace.html#L10135) |
| value-3 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: path, capture. | [L10092](../WorkSpace.html#L10136) |
| lines | Resuelve una parte acotada de la operación de su módulo (lines). Entradas: file, progress. | [L10127](../WorkSpace.html#L10171) |
| walkCSV | Recorre registros CSV conservando comillas y saltos válidos. Entradas: file, emit, progress. | [L10137](../WorkSpace.html#L10181) |
| finish | Resuelve una parte acotada de la operación de su módulo (finish). | [L10140](../WorkSpace.html#L10184) |
| walkMD | Extrae registros del formato Markdown admitido. Entradas: file, emit, progress. | [L10166](../WorkSpace.html#L10210) |
| walk-3 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: file, emit, progress. | [L10180](../WorkSpace.html#L10224) |
| sampleValue | Resuelve una parte acotada de la operación de su módulo (sampleValue). Entradas: v, depth. | [L10188](../WorkSpace.html#L10232) |
| scan | Analiza el archivo local y registra las colecciones que se pueden importar. Entradas: file, progress. | [L10196](../WorkSpace.html#L10240) |
| rows | Recorre las filas de la colección elegida del archivo local. Entradas: state, datasetId, visit, progress. | [L10223](../WorkSpace.html#L10267) |
| emit | Resuelve una parte acotada de la operación de su módulo (emit). Entradas: id, path, index, row. | [L10226](../WorkSpace.html#L10270) |
| coerce | Interpreta o adapta datos conservando los límites del motor (coerce). Entradas: value, field, row. | [L10233](../WorkSpace.html#L10277) |
| preview-2 | Construye una vista previa sin escribir registros. Entradas: planImports, state, progress, plan. | [L10252](../WorkSpace.html#L10296) |
| evaluate-6 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: e. | [L10269](../WorkSpace.html#L10313) |
| expand | Convierte el mapeo revisado en operaciones locales de importación. Entradas: plan, preview, context. | [L10295](../WorkSpace.html#L10339) |
| normalize-3 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value. | [L10316](../WorkSpace.html#L10360) |
| describe | Resuelve una parte acotada de la operación de su módulo (describe). Entradas: state. | [L10353](../WorkSpace.html#L10397) |
| sample | Resuelve una parte acotada de la operación de su módulo (sample). Entradas: state, id. | [L10360](../WorkSpace.html#L10404) |
| wsOpenIssue | Prepara un formulario de reporte para que la persona lo revise en GitHub. Entradas: initialTitle, initialBody. | [L10371](../WorkSpace.html#L10415) |
| field | Resuelve una parte acotada de la operación de su módulo (field). Entradas: name, tag. | [L10376](../WorkSpace.html#L10420) |
| update-2 | Actualiza el registro elegido conservando identidad e historial. | [L10381](../WorkSpace.html#L10425) |
| close.onclick | Resuelve una parte acotada de la operación de su módulo (close.onclick). | [L10382](../WorkSpace.html#L10426) |
| d.onclose | Resuelve una parte acotada de la operación de su módulo (d.onclose). | [L10383](../WorkSpace.html#L10427) |

### Asistente de IA

| Marcador | Propósito | Código |
| --- | --- | --- |
| node-2 | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text. | [L10390](../WorkSpace.html#L10434) |
| button | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, label, fn. | [L10395](../WorkSpace.html#L10439) |
| label | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L10399](../WorkSpace.html#L10443) |
| select | Resuelve una parte acotada de la operación de su módulo (select). Entradas: items. | [L10402](../WorkSpace.html#L10446) |
| input | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L10409](../WorkSpace.html#L10453) |
| area | Resuelve una parte acotada de la operación de su módulo (area). Entradas: rows. | [L10410](../WorkSpace.html#L10454) |
| openConnectionSettings | Abre Configuración sin descartar la solicitud ni su propuesta pendiente. | [L10429](../WorkSpace.html#L10473) |
| showKeyState | Construye o actualiza los controles y la representación visible (showKeyState). | [L10442](../WorkSpace.html#L10486) |
| remember | Resuelve una parte acotada de la operación de su módulo (remember). Entradas: id, secret. | [L10445](../WorkSpace.html#L10489) |
| selectAudit | Selecciona el fragmento público de código que se compartirá para una auditoría. | [L10466](../WorkSpace.html#L10510) |
| loadAudit | Recupera el código del repositorio público y conserva su revisión de origen. | [L10474](../WorkSpace.html#L10518) |
| auditEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (auditEnabled.onchange). | [L10487](../WorkSpace.html#L10531) |
| showAuditReport | Presenta hallazgos y permite documentarlos después de revisarlos. Entradas: report. | [L10492](../WorkSpace.html#L10536) |
| readContext | Reutiliza la lectura inmutable; los consumidores que transforman datos reciben su propia copia. | [L10557](../WorkSpace.html#L10604) |
| refreshSqlContext | Resume el alcance y construye detalles únicamente al abrirlos, por páginas; conserva completos los datos de envío. | [L10559](../WorkSpace.html#L10606) |
| previewGroup | Limita la vista accesible a 25 entradas y libera los nodos de las páginas anteriores. | [L10571](../WorkSpace.html#L10627) |
| drawPreviewPage | Dibuja solamente la página solicitada, sin acortar el archivo ni el contexto. | [L10574](../WorkSpace.html#L10630) |
| previewItem | Mantiene vacíos los contenidos extensos hasta que la persona los solicita. | [L10578](../WorkSpace.html#L10634) |
| memoryEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (memoryEnabled.onchange). | [L10589](../WorkSpace.html#L10647) |
| importContext | Resuelve una parte acotada de la operación de su módulo (importContext). Entradas: base. | [L10601](../WorkSpace.html#L10659) |
| syncImportContext | Sincroniza el estado y los controles de la operación actual (syncImportContext). | [L10613](../WorkSpace.html#L10671) |
| drawSourceSchema | Construye o actualiza los controles y la representación visible (drawSourceSchema). | [L10618](../WorkSpace.html#L10676) |
| progressText | Resuelve una parte acotada de la operación de su módulo (progressText). Entradas: seq, phase. | [L10627](../WorkSpace.html#L10685) |
| loadSource | Analiza localmente un archivo antes de ofrecer datos a la IA. Entradas: file. | [L10636](../WorkSpace.html#L10694) |
| sourceFile.onchange | Resuelve una parte acotada de la operación de su módulo (sourceFile.onchange). | [L10654](../WorkSpace.html#L10712) |
| datasetSelect.onchange | Resuelve una parte acotada de la operación de su módulo (datasetSelect.onchange). | [L10655](../WorkSpace.html#L10713) |
| allowSettings.onchange | Resuelve una parte acotada de la operación de su módulo (allowSettings.onchange). | [L10659](../WorkSpace.html#L10717) |
| registerRecordAliases | Resuelve nombres de referencia sin exponer ni editar identidades protegidas. | [L10679](../WorkSpace.html#L10737) |
| register | Conecta una acción con su editor o recorrido de navegación (register). Entradas: r, prefix. | [L10681](../WorkSpace.html#L10739) |
| replaceSqlReferences | Sustituye referencias exactas dentro de literales SQL. Entradas: sql, replacements. | [L10695](../WorkSpace.html#L10753) |
| refreshPlanSql | Genera SQL desde el estado interno de la propuesta para su edición técnica. | [L10704](../WorkSpace.html#L10762) |
| commitPlanSql | Interpreta los cambios del editor SQL y actualiza la propuesta pendiente. | [L10713](../WorkSpace.html#L10771) |
| planSql.oninput | Resuelve una parte acotada de la operación de su módulo (planSql.oninput). | [L10719](../WorkSpace.html#L10777) |
| planFile.onchange | Resuelve una parte acotada de la operación de su módulo (planFile.onchange). | [L10724](../WorkSpace.html#L10782) |
| drawImportRows | Presenta filas de importación con selección y paginación. | [L10751](../WorkSpace.html#L10809) |
| updateCount | Sincroniza el estado y los controles de la operación actual (updateCount). | [L10759](../WorkSpace.html#L10817) |
| cb.onchange-5 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L10767](../WorkSpace.html#L10825) |
| prepareImport | Construye la revisión de filas antes de aplicar una importación propuesta. Entradas: plan. | [L10779](../WorkSpace.html#L10837) |
| prepareSqlRequest | Recupera el pedido para una nueva propuesta sin enviar ni ampliar su alcance. | [L10796](../WorkSpace.html#L10854) |
| runQueries | Ejecuta consultas locales de solo lectura sobre el alcance autorizado. | [L10802](../WorkSpace.html#L10860) |
| syncAuditMode | Ajusta los controles visibles y el contexto cuando se audita código público. | [L10814](../WorkSpace.html#L10872) |
| allowSettingsPlaceholder | Resuelve una parte acotada de la operación de su módulo (allowSettingsPlaceholder). | [L10823](../WorkSpace.html#L10881) |
| journalWrite | Resuelve una parte acotada de la operación de su módulo (journalWrite). Entradas: id, patch. | [L10831](../WorkSpace.html#L10889) |
| hideInternalIds | Resuelve una parte acotada de la operación de su módulo (hideInternalIds). Entradas: s. | [L10834](../WorkSpace.html#L10892) |
| say-2 | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s. | [L10835](../WorkSpace.html#L10893) |
| showDiagnostic | Construye o actualiza los controles y la representación visible (showDiagnostic). | [L10836](../WorkSpace.html#L10894) |
| describeFailure | Resuelve una parte acotada de la operación de su módulo (describeFailure). Entradas: response, stage, model, apiKey. | [L10841](../WorkSpace.html#L10899) |
| invalidate | Resuelve una parte acotada de la operación de su módulo (invalidate). | [L10860](../WorkSpace.html#L10918) |
| syncProposalControls | Impide validar un borrador vacío y conserva bloqueada la aprobación hasta la vista previa. | [L10866](../WorkSpace.html#L10924) |
| invalidateConsent | Resuelve una parte acotada de la operación de su módulo (invalidateConsent). | [L10868](../WorkSpace.html#L10926) |
| defaults | Resuelve una parte acotada de la operación de su módulo (defaults). | [L10869](../WorkSpace.html#L10927) |
| provider.onchange | Resuelve una parte acotada de la operación de su módulo (provider.onchange). | [L10881](../WorkSpace.html#L10939) |
| request.onsuccess-3 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L10884](../WorkSpace.html#L10942) |
| modelChoice.onchange | Resuelve una parte acotada de la operación de su módulo (modelChoice.onchange). | [L10891](../WorkSpace.html#L10949) |
| updateContext | Reconstruye el contexto autorizado de la IA y descarta consentimientos anteriores. | [L10920](../WorkSpace.html#L10978) |
| normalizeSearch | Interpreta o adapta datos conservando los límites del motor (normalizeSearch). Entradas: s. | [L10969](../WorkSpace.html#L11040) |
| pickerMatches | Filtra por el tipo, la sección, el campo y el texto visibles, sin ampliar la selección. | [L10970](../WorkSpace.html#L11041) |
| renderPicker | Presenta la lista paginada de registros disponibles para compartir. | [L10976](../WorkSpace.html#L11047) |
| cb.onchange-6 | Resuelve una parte acotada de la operación de su módulo (cb.onchange). | [L11001](../WorkSpace.html#L11072) |
| updatePickerStatus | Cuenta elementos y definiciones seleccionados sin ampliar su alcance. Entradas: count, pages. | [L11010](../WorkSpace.html#L11081) |
| pickerSearch.oninput | Resuelve una parte acotada de la operación de su módulo (pickerSearch.oninput). | [L11020](../WorkSpace.html#L11091) |
| fieldSelect.onchange | Resuelve una parte acotada de la operación de su módulo (fieldSelect.onchange). | [L11023](../WorkSpace.html#L11101) |
| allDefs.onchange | Resuelve una parte acotada de la operación de su módulo (allDefs.onchange). | [L11024](../WorkSpace.html#L11102) |
| pickerTemplateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (pickerTemplateSelect.onchange). | [L11030](../WorkSpace.html#L11108) |
| contextChoice.onchange | Resuelve una parte acotada de la operación de su módulo (contextChoice.onchange). | [L11036](../WorkSpace.html#L11114) |
| drawSqlEditors | Sincroniza las propuestas SQL con sus controles visuales de revisión. | [L11067](../WorkSpace.html#L11146) |
| sync-2 | Sincroniza el estado y los controles de la operación actual (sync). | [L11081](../WorkSpace.html#L11160) |
| sync-3 | Sincroniza el estado y los controles de la operación actual (sync). | [L11100](../WorkSpace.html#L11179) |
| sql.oninput | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L11110](../WorkSpace.html#L11189) |
| retryDelay | Espera entre reintentos de una solicitud y respeta su cancelación. Entradas: attempt, signal. | [L11124](../WorkSpace.html#L11203) |
| cancel | Resuelve una parte acotada de la operación de su módulo (cancel). | [L11128](../WorkSpace.html#L11207) |
| availableModels | Consulta modelos disponibles solo después de un envío autorizado. Entradas: gemini, apiKey, signal. | [L11134](../WorkSpace.html#L11213) |
| generate | Envía una solicitud autorizada al proveedor y valida la respuesta SQL recibida. | [L11177](../WorkSpace.html#L11256) |
| prepareDefinitions | Combina parches de definiciones con los datos existentes y valida el resultado. Entradas: pkg. | [L11388](../WorkSpace.html#L11474) |
| prepare-2 | Prepara y valida la operación de este módulo antes de permitir su confirmación. | [L11452](../WorkSpace.html#L11538) |
| previewNames | Construye el mapa de nombres visibles usado para explicar los cambios. Entradas: changes, config. | [L11470](../WorkSpace.html#L11556) |
| add-3 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: id, label. | [L11473](../WorkSpace.html#L11559) |
| valueText | Presenta valores de la revisión con nombres visibles y sin metadatos internos. Entradas: v, names. | [L11484](../WorkSpace.html#L11570) |
| displayReference | Resuelve una parte acotada de la operación de su módulo (displayReference). Entradas: v, names. | [L11493](../WorkSpace.html#L11579) |
| renderChanges | Presenta el resumen o detalle de una propuesta antes de su aprobación. Entradas: changes, nextConfig, detailed. | [L11497](../WorkSpace.html#L11583) |
| show-3 | Construye o actualiza los controles y la representación visible (show). Entradas: v. | [L11503](../WorkSpace.html#L11589) |
| draw-6 | Actualiza la presentación del módulo desde sus datos locales. | [L11545](../WorkSpace.html#L11631) |
| approval.onchange | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L11629](../WorkSpace.html#L11715) |
| close | Resuelve una parte acotada de la operación de su módulo (close). | [L11632](../WorkSpace.html#L11718) |
| saveAiConfiguration | Guarda preferencias y claves pendientes en su almacén seguro sin enviarlas al proveedor. | [L11659](../WorkSpace.html#L11745) |
| fileStore | Resuelve una parte acotada de la operación de su módulo (fileStore). Entradas: mode, operation. | [L11683](../WorkSpace.html#L11769) |
| request.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (request.onupgradeneeded). | [L11687](../WorkSpace.html#L11773) |
| request.onsuccess-4 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11688](../WorkSpace.html#L11774) |
| request.onerror-2 | Resuelve una parte acotada de la operación de su módulo (request.onerror). | [L11689](../WorkSpace.html#L11775) |
| request.onblocked | Resuelve una parte acotada de la operación de su módulo (request.onblocked). | [L11690](../WorkSpace.html#L11776) |
| request.onsuccess-5 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). | [L11696](../WorkSpace.html#L11782) |
| tx.oncomplete-5 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L11697](../WorkSpace.html#L11783) |
| tx.onabort-7 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11698](../WorkSpace.html#L11784) |
| refreshDraftFiles | Recupera adjuntos locales del borrador y actualiza su lista. | [L11701](../WorkSpace.html#L11787) |
| draftFile.onchange | Resuelve una parte acotada de la operación de su módulo (draftFile.onchange). | [L11722](../WorkSpace.html#L11808) |
| refreshAiAttachments | Ofrece los adjuntos locales al importador del asistente. | [L11739](../WorkSpace.html#L11825) |
| attachedChoice.onchange | Resuelve una parte acotada de la operación de su módulo (attachedChoice.onchange). | [L11747](../WorkSpace.html#L11833) |
| openComposer | Abre el compositor conservando el borrador correspondiente. Entradas: from, importMode, scope, command. | [L11751](../WorkSpace.html#L11837) |
| globalThis.wsOpenAiSettings | Conecta una acción con su editor o recorrido de navegación (wsOpenAiSettings). | [L11765](../WorkSpace.html#L11851) |
| chatKey | Resuelve una parte acotada de la operación de su módulo (chatKey). | [L11771](../WorkSpace.html#L11857) |
| rememberChat | Conserva el intercambio autorizado de la conversación actual. Entradas: question, answer. | [L11772](../WorkSpace.html#L11858) |
| globalThis.wsOpenChat | Conecta una acción con su editor o recorrido de navegación (wsOpenChat). Entradas: text, id, from. | [L11777](../WorkSpace.html#L11863) |
| setRequestMode | Configura los controles del asistente para el tipo de consulta elegido. Entradas: mode. | [L11789](../WorkSpace.html#L11875) |
| requestMode.onchange | Resuelve una parte acotada de la operación de su módulo (requestMode.onchange). | [L11795](../WorkSpace.html#L11881) |
| commandForm.onsubmit | Resuelve una parte acotada de la operación de su módulo (commandForm.onsubmit). Entradas: e. | [L11798](../WorkSpace.html#L11884) |
| mainAi.onclick | Resuelve una parte acotada de la operación de su módulo (mainAi.onclick). | [L11839](../WorkSpace.html#L11925) |
| document.getElementById-wsSaveCommand-.onclick | Resuelve una parte acotada de la operación de su módulo (document.getElementById("wsSaveCommand").onclick). | [L11841](../WorkSpace.html#L11927) |
| draftAi.onclick | Resuelve una parte acotada de la operación de su módulo (draftAi.onclick). | [L11845](../WorkSpace.html#L11931) |
| shortcut.onclick | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L11859](../WorkSpace.html#L11945) |

### Base común y combinación de sincronización

| Marcador | Propósito | Código |
| --- | --- | --- |
| stableSyncValue | Compara valores por contenido sin depender del orden de las propiedades. | [L11872](../WorkSpace.html#L11958) |
| syncModel | Separa datos replicados, metadatos de exportación y preferencias propias del dispositivo. | [L11874](../WorkSpace.html#L11960) |
| mergeSyncSnapshots | Detecta edición contra eliminación y cambios contradictorios sin elegir un ganador por fecha. | [L11881](../WorkSpace.html#L11967) |
| mergeSyncValue | Combina propiedades distintas; conserva el conflicto cuando ambas copias editaron el mismo valor. | [L11887](../WorkSpace.html#L11973) |
| mergeSyncCollection | Mantiene identidades y reconoce eliminaciones a partir de la copia común. | [L11895](../WorkSpace.html#L11981) |
| equalSyncSnapshots | Ignora fecha/manual de exportación y orden de filas al identificar la misma copia. | [L11911](../WorkSpace.html#L11997) |
| compactSyncBaseline | Guarda la base común del dispositivo sin duplicar manuales ni metadatos efímeros. | [L11913](../WorkSpace.html#L11999) |

### Paquetes de backup y reglas

| Marcador | Propósito | Código |
| --- | --- | --- |
| recoveryBytes | Valida una clave de recuperación aleatoria de 256 bits, sin derivarla de la identificación pública. | [L11927](../WorkSpace.html#L12013) |
| drainPackageStream | Lee un flujo con un máximo descomprimido y rechaza archivos excesivos antes de importarlos. | [L11929](../WorkSpace.html#L12015) |
| packageReady | Recupera preferencias del dispositivo y su clave recordada, fuera de los registros y exportaciones. | [L11934](../WorkSpace.html#L12020) |
| encodePackage | Serializa la misma instantánea validable del motor en JSON compatible o en un paquete propio opcionalmente cifrado. | [L11936](../WorkSpace.html#L12022) |
| decodePackage | Reconoce versiones, autentica el cifrado cuando corresponde y devuelve datos para la revisión normal de importación. | [L11948](../WorkSpace.html#L12034) |
| configurePackages | Guarda las preferencias generales y la clave opcional en almacenes separados; espera la sincronización que esté en curso. | [L11965](../WorkSpace.html#L12051) |

### Integraciones

| Marcador | Propósito | Código |
| --- | --- | --- |
| el-3 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text. | [L11982](../WorkSpace.html#L12068) |
| button-2 | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, text, fn. | [L11983](../WorkSpace.html#L12069) |
| b.onclick-9 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L11983](../WorkSpace.html#L12069) |
| label-2 | Genera una representación estable y legible del dato (label). Entradas: host, text, input. | [L11984](../WorkSpace.html#L12070) |
| input-2 | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type. | [L11985](../WorkSpace.html#L12071) |
| read-2 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: k. | [L11986](../WorkSpace.html#L12072) |
| r.onsuccess-21 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L11986](../WorkSpace.html#L12072) |
| r.onerror-21 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L11986](../WorkSpace.html#L12072) |
| write-2 | Resuelve una parte acotada de la operación de su módulo (write). Entradas: k, v. | [L11987](../WorkSpace.html#L12073) |
| tx.onerror-9 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L11987](../WorkSpace.html#L12073) |
| tx.onabort-8 | Resuelve una parte acotada de la operación de su módulo (tx.onabort). | [L11987](../WorkSpace.html#L12073) |
| native | Resuelve una parte acotada de la operación de su módulo (native). | [L11988](../WorkSpace.html#L12074) |
| fillTemplates | Actualiza las opciones de secciones disponibles. | [L11996](../WorkSpace.html#L12082) |
| fillFields | Actualiza las opciones de campos de la sección elegida. | [L12003](../WorkSpace.html#L12089) |
| showRules | Presenta reglas de avisos con sus campos y fechas. | [L12006](../WorkSpace.html#L12092) |
| permission | Resuelve una parte acotada de la operación de su módulo (permission). | [L12012](../WorkSpace.html#L12098) |
| scheduleNow | Resuelve una parte acotada de la operación de su módulo (scheduleNow). | [L12017](../WorkSpace.html#L12103) |
| schedule | Programa avisos nativos después de revisar sus permisos. | [L12041](../WorkSpace.html#L12127) |
| scheduleUpload | Programa el próximo intento de sincronización con la aplicación abierta. | [L12075](../WorkSpace.html#L12161) |
| setStatus | Comunica el resultado Dropbox al estado accesible común sin exportar secretos. | [L12077](../WorkSpace.html#L12163) |
| markDirty | Conserva cambios pendientes hasta que Dropbox confirme el guardado. | [L12079](../WorkSpace.html#L12165) |
| connected | Actualiza el estado local después de autorizar una conexión. | [L12082](../WorkSpace.html#L12168) |
| rememberDropbox | Guarda la conexión autorizada fuera de las exportaciones. | [L12088](../WorkSpace.html#L12174) |
| loadBrowserDropbox | Recupera la conexión guardada en este perfil de navegador. | [L12109](../WorkSpace.html#L12195) |
| b64 | Resuelve una parte acotada de la operación de su módulo (b64). Entradas: a. | [L12123](../WorkSpace.html#L12209) |
| url64 | Resuelve una parte acotada de la operación de su módulo (url64). Entradas: a. | [L12124](../WorkSpace.html#L12210) |
| tokenRequest | Solicita tokens al proveedor usando el flujo configurado. Entradas: params. | [L12125](../WorkSpace.html#L12211) |
| access | Obtiene o renueva el token de acceso autorizado de Dropbox. | [L12132](../WorkSpace.html#L12218) |
| api | Ejecuta una llamada a Dropbox usando la conexión de esta instalación. Entradas: route, body, content. | [L12141](../WorkSpace.html#L12227) |
| dropboxFailure | Clasifica el error de Dropbox sin mostrar el cuerpo ni los tokens de la petición. | [L12142](../WorkSpace.html#L12228) |
| saveDropboxConfiguration | Integra preferencias, clave pública y conexión con Guardar configuración. | [L12167](../WorkSpace.html#L12253) |
| revKey | Resuelve una parte acotada de la operación de su módulo (revKey). | [L12176](../WorkSpace.html#L12262) |
| send | Escribe el backup autorizado en Dropbox respetando la revisión conocida. | [L12177](../WorkSpace.html#L12263) |
| queuedSend | Coordina la cola de sincronización sin duplicar escrituras. | [L12223](../WorkSpace.html#L12309) |
| pendingDropboxAuth | Conserva temporalmente PKCE fuera del backup para completar el permiso aunque la app se recargue. | [L12225](../WorkSpace.html#L12311) |
| clearDropboxAuth | Elimina únicamente el intento temporal de conexión al completarlo o desconectar. | [L12233](../WorkSpace.html#L12319) |
| authorizedDropboxSession | Valida la nueva autorización antes de sustituir una conexión ya recordada. | [L12253](../WorkSpace.html#L12339) |
| completeConnection | Completa el código OAuth al guardar la configuración y conserva la conexión autorizada. | [L12259](../WorkSpace.html#L12345) |
| finishRedirect | Completa la autorización de Dropbox y valida el retorno esperado. | [L12272](../WorkSpace.html#L12358) |
| downloadDropbox | Usa la descarga normal y un enlace temporal oficial si el cliente rechaza ese transporte. | [L12290](../WorkSpace.html#L12376) |
| reviewDropbox | Descarga con GET y vincula la revisión solamente tras importar o elegir reemplazarla. | [L12303](../WorkSpace.html#L12389) |
| wsTransaction-2 | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: opciones. | [L12329](../WorkSpace.html#L12415) |
| synchronize | Ejecuta una sincronización explícita con control de conflictos. | [L12361](../WorkSpace.html#L12447) |
| setStorageMode | Persiste si el dispositivo usa solo local, Dropbox manual o automático. Entradas: mode. | [L12368](../WorkSpace.html#L12454) |
| setSyncSettings | Persiste el destino y la automatización independientemente del perfil y de los datos portables. | [L12373](../WorkSpace.html#L12459) |
| setPackageFormat | Cambia de archivo remoto cuando la cola está libre, conservando revisiones y copias del formato anterior. | [L12382](../WorkSpace.html#L12468) |
| evento-saveBackup-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick). | [L12390](../WorkSpace.html#L12476) |
| retry | Revisa cambios con la app abierta sin ignorar conflictos ni solicitar permisos automáticamente. | [L12391](../WorkSpace.html#L12477) |

### Aprendizaje

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12430](../WorkSpace.html#L12516) |
| create | Crea el registro de este módulo con identidad nueva. Entradas: question, conversationScope. | [L12436](../WorkSpace.html#L12522) |
| update-3 | Actualiza el registro elegido conservando identidad e historial. Entradas: id, patch. | [L12466](../WorkSpace.html#L12552) |
| markdownResults | Resuelve una parte acotada de la operación de su módulo (markdownResults). Entradas: results. | [L12475](../WorkSpace.html#L12561) |
| cell | Resuelve una parte acotada de la operación de su módulo (cell). Entradas: v. | [L12477](../WorkSpace.html#L12563) |
| responseMarkdown | Prepara una respuesta legible para el historial de la solicitud. Entradas: summary, plan, results. | [L12487](../WorkSpace.html#L12573) |
| examples | Selecciona ejemplos aprobados y pertinentes del historial local. Entradas: question, scope. | [L12500](../WorkSpace.html#L12586) |
| words | Resuelve una parte acotada de la operación de su módulo (words). Entradas: s. | [L12502](../WorkSpace.html#L12588) |
| dataset | Exporta ejemplos realmente aplicados para un entrenamiento posterior. | [L12509](../WorkSpace.html#L12595) |
| suggestions | Convierte hallazgos revisados en registros pendientes de mejoras. Entradas: report. | [L12514](../WorkSpace.html#L12600) |
| changes | Obtiene los valores anteriores y posteriores que documentan una aplicación. Entradas: items. | [L12528](../WorkSpace.html#L12614) |
| values | Resuelve una parte acotada de la operación de su módulo (values). Entradas: r. | [L12535](../WorkSpace.html#L12621) |

### Consultas locales

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12547](../WorkSpace.html#L12633) |
| stem | Resuelve una parte acotada de la operación de su módulo (stem). Entradas: w. | [L12548](../WorkSpace.html#L12634) |
| words-2 | Resuelve una parte acotada de la operación de su módulo (words). Entradas: v. | [L12549](../WorkSpace.html#L12635) |
| terms | Resuelve una parte acotada de la operación de su módulo (terms). Entradas: v. | [L12550](../WorkSpace.html#L12636) |
| overlaps | Resuelve una parte acotada de la operación de su módulo (overlaps). Entradas: a, b. | [L12551](../WorkSpace.html#L12637) |
| matchTemplate | Resuelve valores o coincidencias para la operación actual (matchTemplate). Entradas: text. | [L12552](../WorkSpace.html#L12638) |
| read-3 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12563](../WorkSpace.html#L12649) |
| draw-7 | Actualiza la presentación del módulo desde sus datos locales. Entradas: host, result. | [L12605](../WorkSpace.html#L12691) |
| wsImportedElementPlan | Reconcilia identidades entrantes sin confundir copias ni códigos colisionados. Entradas: incoming, existing. | [L12622](../WorkSpace.html#L12708) |
| content | Resuelve una parte acotada de la operación de su módulo (content). Entradas: x. | [L12649](../WorkSpace.html#L12735) |
| wsMergeImportedElements | Combina elementos importados conservando la identidad y referencias locales. Entradas: incoming, existing. | [L12658](../WorkSpace.html#L12744) |
| ai.onclick | Resuelve una parte acotada de la operación de su módulo (ai.onclick). | [L12702](../WorkSpace.html#L12788) |
| b.onclick-10 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12706](../WorkSpace.html#L12792) |

### Consultas y navegación por código

| Marcador | Propósito | Código |
| --- | --- | --- |
| norm-2 | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v. | [L12724](../WorkSpace.html#L12810) |
| all | Resuelve una parte acotada de la operación de su módulo (all). | [L12727](../WorkSpace.html#L12813) |
| find-3 | Busca una coincidencia en el conjunto local del módulo. Entradas: code. | [L12729](../WorkSpace.html#L12815) |
| searchTerm | Resuelve una parte acotada de la operación de su módulo (searchTerm). Entradas: text. | [L12732](../WorkSpace.html#L12818) |
| freeSearch | Resuelve una parte acotada de la operación de su módulo (freeSearch). Entradas: text. | [L12736](../WorkSpace.html#L12822) |
| read-4 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text. | [L12742](../WorkSpace.html#L12828) |
| open | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12762](../WorkSpace.html#L12848) |
| navigate | Conecta una acción con su editor o recorrido de navegación (navigate). Entradas: code, mode. | [L12764](../WorkSpace.html#L12850) |
| changeRequest | Resuelve una parte acotada de la operación de su módulo (changeRequest). Entradas: text. | [L12788](../WorkSpace.html#L12874) |
| actionRequest | Resuelve una parte acotada de la operación de su módulo (actionRequest). Entradas: text. | [L12793](../WorkSpace.html#L12879) |
| rememberCommand | Guarda únicamente el texto modificado; no lee ni serializa la base de datos. | [L12809](../WorkSpace.html#L12895) |
| clearCommand | Limpia el campo por una acción explícita y devuelve el foco al editor. | [L12811](../WorkSpace.html#L12897) |

### Solicitudes de IA y borradores

| Marcador | Propósito | Código |
| --- | --- | --- |
| serial-2 | Genera una representación estable y legible del dato (serial). Entradas: fn. | [L12829](../WorkSpace.html#L12930) |
| ensure | Comprueba condiciones y datos antes de continuar (ensure). | [L12831](../WorkSpace.html#L12932) |
| create-2 | Crea el registro de este módulo con identidad nueva. Entradas: text, request. | [L12842](../WorkSpace.html#L12943) |
| update-4 | Actualiza el registro elegido conservando identidad e historial. Entradas: ids, status, response. | [L12858](../WorkSpace.html#L12959) |
| response | Conserva una respuesta vinculada a su solicitud de origen. Entradas: id, markdown. | [L12875](../WorkSpace.html#L12976) |
| message | Resuelve una parte acotada de la operación de su módulo (message). Entradas: text. | [L12877](../WorkSpace.html#L12978) |
| save-2 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: request. | [L12879](../WorkSpace.html#L12980) |
| openSection | Conecta una acción con su editor o recorrido de navegación (openSection). | [L12885](../WorkSpace.html#L12986) |
| selected | Resuelve valores o coincidencias para la operación actual (selected). | [L12892](../WorkSpace.html#L12993) |
| searchSection | Resuelve una parte acotada de la operación de su módulo (searchSection). Entradas: text. | [L12894](../WorkSpace.html#L12995) |
| open-2 | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code. | [L12905](../WorkSpace.html#L13006) |
| install | Conecta una acción con su editor o recorrido de navegación (install). | [L12907](../WorkSpace.html#L13008) |
| evento-wsSaveCommand-onclick | Resuelve una parte acotada de la operación de su módulo (evento-wsSaveCommand-onclick). | [L12912](../WorkSpace.html#L13013) |
| send.onclick | Resuelve una parte acotada de la operación de su módulo (send.onclick). | [L12914](../WorkSpace.html#L13015) |
| saveRequest.onclick | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveRequest.onclick). | [L12916](../WorkSpace.html#L13017) |
| form.onsubmit | Resuelve una parte acotada de la operación de su módulo (form.onsubmit). Entradas: e. | [L12918](../WorkSpace.html#L13019) |
| view.onchange | Resuelve una parte acotada de la operación de su módulo (view.onchange). | [L12934](../WorkSpace.html#L13035) |
| b.onclick-11 | Resuelve una parte acotada de la operación de su módulo (b.onclick). | [L12937](../WorkSpace.html#L13038) |
| sendOne.onclick | Resuelve una parte acotada de la operación de su módulo (sendOne.onclick). | [L12940](../WorkSpace.html#L13041) |
| wsMatchesBaseView-2 | Aplica los filtros principales de la sección a un elemento. Entradas: r. | [L12947](../WorkSpace.html#L13048) |
| shortcut.onclick-2 | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). | [L12952](../WorkSpace.html#L13053) |
| recover.onclick | Resuelve una parte acotada de la operación de su módulo (recover.onclick). | [L12956](../WorkSpace.html#L13057) |
| refresh | Sincroniza los controles con el estado vigente del módulo. | [L12962](../WorkSpace.html#L13063) |

### Edición local y conciliación de identidades

| Marcador | Propósito | Código |
| --- | --- | --- |
| wsDefinitionView | Expone metadatos de una definición como campos de consulta y edición. Entradas: record. | [L12985](../WorkSpace.html#L13086) |
| wsReconcileImportData | Reconcilia alias de origen durante una importación validada. Entradas: input. | [L12991](../WorkSpace.html#L13092) |
| remap-2 | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: value. | [L13011](../WorkSpace.html#L13112) |
| wsResolveDefinition | Resuelve la identidad inequívoca de una definición existente. Entradas: reference, pkg. | [L13034](../WorkSpace.html#L13135) |
| wsExpandDefinitionBatches | Aplica criterios de lote a definiciones respetando la selección autorizada. Entradas: input, context. | [L13040](../WorkSpace.html#L13141) |
| evaluate-7 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: value, record. | [L13048](../WorkSpace.html#L13149) |
| edit-2 | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: source, op. | [L13052](../WorkSpace.html#L13153) |
| wsChangeSummary | Resume las cantidades, tipos y acciones de los cambios preparados. Entradas: host, changes, config. | [L13094](../WorkSpace.html#L13195) |
| prepare-3 | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: sql. | [L13116](../WorkSpace.html#L13217) |
| apply | Sincroniza el estado y los controles de la operación actual (apply). Entradas: result. | [L13125](../WorkSpace.html#L13226) |
| wsRuleChangeNotice | Informa la activación pendiente sin confundir guardar una definición con ejecutar sus acciones. | [L13132](../WorkSpace.html#L13233) |
| findSqlRecord | Resuelve un registro guardado por su código o identidad, conservando el tipo solicitado. | [L13139](../WorkSpace.html#L13240) |
| statementSqlRecord | Genera una actualización del registro guardado con valores SQL y referencias protegidas por el motor. | [L13146](../WorkSpace.html#L13247) |
| ruleActivationSql | Prepara la habilitación explícita como operación separada de la edición de lógica. | [L13158](../WorkSpace.html#L13259) |
| ruleManualSql | Prepara la aplicación revisada a la única sección de una regla sin habilitar eventos automáticos. | [L13160](../WorkSpace.html#L13261) |
| evento-closeConfig-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick). | [L13167](../WorkSpace.html#L13268) |
| approval.onchange-2 | Resuelve una parte acotada de la operación de su módulo (approval.onchange). | [L13194](../WorkSpace.html#L13295) |
| sql.oninput-2 | Resuelve una parte acotada de la operación de su módulo (sql.oninput). | [L13195](../WorkSpace.html#L13296) |
| visibility | Resuelve una parte acotada de la operación de su módulo (visibility). | [L13213](../WorkSpace.html#L13314) |
| open.onclick | Conecta una acción con su editor o recorrido de navegación (open.onclick). | [L13215](../WorkSpace.html#L13316) |
| wsOpenRecordSql | Abre el mismo editor SQL para elementos, secciones, campos, reglas, clasificaciones y tipos. | [L13220](../WorkSpace.html#L13321) |

### Modos de uso y contexto SQL

| Marcador | Propósito | Código |
| --- | --- | --- |
| q | Resuelve una parte acotada de la operación de su módulo (q). Entradas: v. | [L13243](../WorkSpace.html#L13344) |
| n | Resuelve una parte acotada de la operación de su módulo (n). Entradas: v. | [L13244](../WorkSpace.html#L13345) |
| data-2 | Resuelve una parte acotada de la operación de su módulo (data). Entradas: v. | [L13245](../WorkSpace.html#L13346) |
| render-3 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. Entradas: ctx. | [L13265](../WorkSpace.html#L13366) |
| prompt | Compone instrucciones y contexto SQL para una solicitud autorizada de IA. Entradas: ctx, objective, chat. | [L13300](../WorkSpace.html#L13417) |
| globalThis.wsSaveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (wsSaveText). Entradas: content, name, mime. | [L13306](../WorkSpace.html#L13438) |
| localStatus | Anuncia también desde el botón principal los resultados y errores del archivo local. | [L13318](../WorkSpace.html#L13450) |
| native-2 | Resuelve una parte acotada de la operación de su módulo (native). | [L13322](../WorkSpace.html#L13454) |
| canRemember | Resuelve una parte acotada de la operación de su módulo (canRemember). | [L13323](../WorkSpace.html#L13455) |
| pref | Resuelve una parte acotada de la operación de su módulo (pref). Entradas: key. | [L13324](../WorkSpace.html#L13456) |
| r.onsuccess-22 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). | [L13324](../WorkSpace.html#L13456) |
| r.onerror-22 | Resuelve una parte acotada de la operación de su módulo (r.onerror). | [L13324](../WorkSpace.html#L13456) |
| put | Resuelve una parte acotada de la operación de su módulo (put). Entradas: key, value. | [L13325](../WorkSpace.html#L13457) |
| tx.oncomplete-6 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). | [L13328](../WorkSpace.html#L13460) |
| tx.onerror-10 | Resuelve una parte acotada de la operación de su módulo (tx.onerror). | [L13328](../WorkSpace.html#L13460) |
| render-4 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. | [L13330](../WorkSpace.html#L13462) |
| recordSaved | Registra fecha y destino solo después de una escritura confirmada. Entradas: name, method. | [L13354](../WorkSpace.html#L13486) |
| save-3 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. | [L13362](../WorkSpace.html#L13494) |
| forget | Olvida el destino recordado sin borrar el archivo ni la fecha de guardado. | [L13407](../WorkSpace.html#L13539) |
| bind | Asocia los controles de backup con su estado y las opciones de destino. Entradas: button, status. | [L13414](../WorkSpace.html#L13546) |
| button.onclick | Resuelve una parte acotada de la operación de su módulo (button.onclick). | [L13422](../WorkSpace.html#L13554) |
| switchBackupFormat | Recupera el archivo recordado de cada formato sin borrar el destino anterior ni sus fechas. | [L13426](../WorkSpace.html#L13558) |
| lastSaved | Resuelve una parte acotada de la operación de su módulo (lastSaved). | [L13428](../WorkSpace.html#L13560) |
| fileName | Resuelve una parte acotada de la operación de su módulo (fileName). | [L13428](../WorkSpace.html#L13560) |
| syncPreference | Lee o escribe estado de este dispositivo fuera del backup portable. | [L13435](../WorkSpace.html#L13567) |
| persistSyncState | Serializa las preferencias para no reemplazar un resultado nuevo con uno anterior. | [L13437](../WorkSpace.html#L13569) |
| renderSyncStatus | Mantiene el estado y las fechas disponibles también fuera de Configuración. | [L13439](../WorkSpace.html#L13571) |
| reportSyncStatus | Registra el último resultado y actualiza la región viva sin mover el foco. | [L13447](../WorkSpace.html#L13579) |
| markLocalPending | Conserva la marca de cambios hasta un guardado local confirmado. | [L13449](../WorkSpace.html#L13581) |
| synchronizationSnapshot | Compara datos reales sin incluir fechas de exportación ni secretos de conexión. | [L13451](../WorkSpace.html#L13583) |
| synchronizeDestinations | Guarda cada destino elegido y comunica éxito parcial, cancelación o conflicto por separado. | [L13454](../WorkSpace.html#L13586) |
| scheduleSynchronization | Programa solo destinos disponibles y no abre selectores ni reintenta conflictos en bucle. | [L13477](../WorkSpace.html#L13609) |
| checkSynchronization | Detecta cambios de sesiones o configuración que no pasaron por una edición de elementos. | [L13484](../WorkSpace.html#L13616) |
| globalThis.wsDatabaseBrowser | Resuelve una parte acotada de la operación de su módulo (wsDatabaseBrowser). Entradas: host, sql. | [L13494](../WorkSpace.html#L13626) |
| add-4 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: name, count, fields, query. | [L13501](../WorkSpace.html#L13633) |
| prepareNewSqlRecord | Genera una instrucción INSERT editable sin escribir ni asignar identidades de registros existentes. | [L13511](../WorkSpace.html#L13643) |
| listSqlRecords | Busca entre los registros de un tipo sin imponer el límite de las consultas de ejemplo. | [L13523](../WorkSpace.html#L13655) |
| loadConfig-3 | Migra modos anteriores a Básico/Desarrollador sin cambiar los registros ni las conexiones. | [L13532](../WorkSpace.html#L13664) |
| current | Resuelve el modo actual conservando compatibilidad con preferencias previas. | [L13554](../WorkSpace.html#L13686) |
| profile | Resuelve el modo Básico o Desarrollador y conserva la compatibilidad de lectura anterior. | [L13556](../WorkSpace.html#L13688) |
| refresh-2 | Sincroniza los controles con el estado vigente del módulo. | [L13558](../WorkSpace.html#L13690) |
| setExperience | Persiste el modo Básico o Desarrollador sin cambiar los registros ni las conexiones. Entradas: nextProfile, developer. | [L13571](../WorkSpace.html#L13703) |
| mode.onchange | Resuelve una parte acotada de la operación de su módulo (mode.onchange). | [L13578](../WorkSpace.html#L13710) |
| usageProfile.onchange | Resuelve una parte acotada de la operación de su módulo (usageProfile.onchange). | [L13579](../WorkSpace.html#L13711) |
| interfaceMode.onchange | Resuelve una parte acotada de la operación de su módulo (interfaceMode.onchange). | [L13580](../WorkSpace.html#L13712) |
| storage.onchange | Resuelve una parte acotada de la operación de su módulo (storage.onchange). | [L13581](../WorkSpace.html#L13713) |
| skip.onclick | Resuelve una parte acotada de la operación de su módulo (skip.onclick). Entradas: e. | [L13584](../WorkSpace.html#L13716) |

### Configuración organizada

| Marcador | Propósito | Código |
| --- | --- | --- |
| settingsGroup | Crea una región con un encabezado al que se puede saltar con teclado o lector de pantalla. | [L13610](../WorkSpace.html#L13742) |
| settingsSubsection | Ajusta la jerarquía de los encabezados al conservar un bloque dentro de su apartado. | [L13616](../WorkSpace.html#L13748) |
| refreshSettingsTools | Mantiene visibles las opciones avanzadas solo cuando el modo de desarrollo está habilitado. | [L13649](../WorkSpace.html#L13781) |

### Lectura y exportación de documentos

| Marcador | Propósito | Código |
| --- | --- | --- |
| documentLibraries | Carga una vez las copias incluidas de PDF.js y jsPDF; nunca descarga código ni documentos de una CDN. | [L13665](../WorkSpace.html#L13797) |
| pdfPageLines | Ordena el texto por línea y posición, preservando separaciones entre columnas sin inventar campos de un informe. | [L13672](../WorkSpace.html#L13804) |
| pdfToMarkdown | Extrae la capa textual de todas las páginas admitidas, con controles de tamaño y aviso explícito cuando haría falta OCR. | [L13674](../WorkSpace.html#L13806) |
| markdownToPdf | Genera texto seleccionable, títulos, listas y tablas paginadas con una fuente Unicode incluida. | [L13683](../WorkSpace.html#L13815) |
| pdfTextBlock | Compone líneas completas y añade páginas sin recortar el texto. | [L13690](../WorkSpace.html#L13822) |
| pdfReadableText | Conserva texto alternativo y destino de enlaces en un fragmento inerte, sin cargar imágenes ni otros recursos. | [L13693](../WorkSpace.html#L13825) |
| drawDocumentBlock | Conserva el orden de lectura del Markdown y representa imágenes por su texto alternativo, sin solicitudes externas. | [L13695](../WorkSpace.html#L13827) |
| saveDocumentBytes | Usa el selector nativo o una descarga binaria conservando exactamente los bytes del PDF. | [L13712](../WorkSpace.html#L13844) |
| importPdfDraft | Conserva el borrador anterior y crea otro solo cuando la extracción PDF completa termina correctamente. | [L13730](../WorkSpace.html#L13862) |
| exportNativeRules | Envuelve las reglas y sus dependencias en el formato propio conservando la selección y validación existentes. | [L13744](../WorkSpace.html#L13876) |
| refreshPackageLabels | Mantiene los nombres accesibles del guardado y del destino de sincronización de acuerdo con el formato elegido. | [L13752](../WorkSpace.html#L13884) |

### Diagnóstico local y paquetes de revisión

| Marcador | Propósito | Código |
| --- | --- | --- |
| publicReference | Usa únicamente códigos públicos; los registros aún no guardados no exponen su UID. | [L13767](../WorkSpace.html#L13899) |
| safeText | Quita credenciales reconocibles, parámetros de URL y referencias internas de los mensajes de diagnóstico. | [L13769](../WorkSpace.html#L13901) |
| cleanDebug | Recorre datos de diagnóstico con límites explícitos; elimina claves de credenciales y prototipos. | [L13771](../WorkSpace.html#L13903) |
| debugStore | Separa las transacciones del diario de las escrituras del motor para impedir recursión o bloqueos de guardado. | [L13773](../WorkSpace.html#L13905) |
| appendDebug | Serializa el diario y aplica retención por eventos; un fallo de diagnóstico nunca revierte datos ya confirmados. | [L13775](../WorkSpace.html#L13907) |
| debugProjectionIndex | Construye una sola vez los índices de referencias de un lote, evitando búsquedas cuadráticas en cada campo. | [L13777](../WorkSpace.html#L13909) |
| debugProjection | Convierte registros y definiciones a metadatos y valores públicos sin copiar configuración ni historiales acumulados. | [L13779](../WorkSpace.html#L13911) |
| captureDebug | Registra diferencias únicamente después de confirmar la transacción, incluidas altas y bajas de definiciones. | [L13790](../WorkSpace.html#L13922) |
| debugError | Conserva errores capturados y su etapa sin registrar cuerpos de red ni claves. | [L13798](../WorkSpace.html#L13930) |
| traceRule | Distingue evaluación y guardado: una simulación no se registra como un cambio aplicado. | [L13800](../WorkSpace.html#L13932) |
| debugList | Espera las escrituras pendientes y devuelve registros legibles para el visor. | [L13802](../WorkSpace.html#L13934) |
| debugOptions | Guarda solo preferencias del dispositivo, fuera del backup compartido. | [L13804](../WorkSpace.html#L13936) |
| debugScope | Reutiliza los alcances del exportador sin sumar registros ajenos a la selección. | [L13806](../WorkSpace.html#L13938) |
| debugBundle | Por defecto exporta solo metadatos; valores, esquemas y lógica exigen una elección explícita. | [L13813](../WorkSpace.html#L13945) |
| validateDebugReport | Comprueba informes recibidos como datos; nunca ejecuta su SQL ni sus reglas. | [L13821](../WorkSpace.html#L13953) |
| importDebugReport | Importa a la plantilla de diagnóstico local, sin alterar registros ni estructuras de trabajo. | [L13823](../WorkSpace.html#L13955) |
| debugGithub | Prepara un enlace de borrador público que solo contiene versión, plataforma y cantidades de eventos. | [L13825](../WorkSpace.html#L13957) |
| debugImportPreview | Permite revisar y guardar un informe como diagnóstico; no lo confunde con un backup. | [L13827](../WorkSpace.html#L13959) |
| openDebugExport | Presenta alcance, opciones y vista previa antes de producir el archivo o el borrador de GitHub. | [L13829](../WorkSpace.html#L13961) |
| updateDebugPreview | Invalida la descarga durante cambios de alcance y muestra exactamente el archivo que se descargará. | [L13835](../WorkSpace.html#L13967) |
| installDebug | Ubica preferencias y visor paginado dentro de Configuración, sin agregar datos personales al motor. | [L13843](../WorkSpace.html#L13975) |
| debugSqlBoundary | Registra también errores de preparación capturados por el editor, aunque no lleguen a una transacción. | [L13848](../WorkSpace.html#L13980) |

## Preparación de solicitudes y escritura

| Función | Propósito | Línea |
| --- | --- | --- |
| wsAiCapacity | Límites locales y conteo del proveedor para contextos extensos. | [L9096](../WorkSpace.html#L9096) |
| countPrompt | Cuenta solo después del consentimiento y consulta el límite de Gemini. | [L9100](../WorkSpace.html#L9100) |
| recordLine | Representa un registro completo en el dialecto interno. | [L13367](../WorkSpace.html#L13367) |
| renderAsync | Cede el hilo de interfaz entre grupos y cancela vistas obsoletas. | [L13418](../WorkSpace.html#L13418) |
| scheduleDraft | Guarda tras una pausa breve y también durante escritura continua. | [L8789](../WorkSpace.html#L8789) |
| schedule | Programa avisos nativos después de revisar sus permisos. | [L12127](../WorkSpace.html#L12127) |
| remember | Resuelve una parte acotada de la operación de su módulo (remember). Entradas: id, secret. | [L10489](../WorkSpace.html#L10489) |
