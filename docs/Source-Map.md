# Mapa del código de WorkSpace

Motor 1.6.0-work.48, build 48. Buscá KWComment para recorrer propósito, funciones, estado e interfaz. El HTML conserva capas históricas; una asignación posterior puede reemplazar una anterior.

Los módulos nuevos se editan en src y se integran mediante `python3 scripts/bundle-modules.py`. KSQL y conversación no necesitan dependencias de red.

## Módulos

| Módulo | Propósito | Fuente |
| --- | --- | --- |
| nucleo | Modelo de registros, persistencia, vistas, formularios, reglas, importación y compatibilidad histórica. | [L602](../WorkSpace.html#L602) |
| wsSqlModel | Describe los siete tipos y adapta SQL al mismo modelo de registros que utiliza el editor visual. No crea otra base ni ejecuta código generado. | [L4268](../WorkSpace.html#L4268) |
| wsSqlPublic | Presenta nombres y KathWare ID; las claves técnicas y UID se conservan exclusivamente en los adaptadores de almacenamiento. | [L4312](../WorkSpace.html#L4312) |
| sectionOverview | Contadores derivados de los registros actuales; no se guardan campos calculados en el backup. | [L4334](../WorkSpace.html#L4334) |
| compositor | Borradores locales con historial y adjuntos, independientes de la base de registros. | [L8964](../WorkSpace.html#L8964) |
| asistente | Resultados locales, catálogo, validación, dialecto SQL y asistente con revisión de cambios. | [L9116](../WorkSpace.html#L9116) |
| wsAiCapacity | Límites locales y conteo del proveedor para contextos extensos. | [L9356](../WorkSpace.html#L9356) |
| wsAiResponse | Contrato y lectura de respuestas de IA sin ejecutar ni reconstruir contenido incompleto. | [L10783](../WorkSpace.html#L10783) |
| wsGeminiBatch | Divide contexto ya autorizado, sintetiza y devuelve una única propuesta; no aplica cambios. | [L10784](../WorkSpace.html#L10784) |
| wsSyncMerge | Compara la última copia común y combina cambios compatibles sin ejecutar reglas. | [L12578](../WorkSpace.html#L12578) |
| workspacePackages | Contenedor portable versionado, compresión y cifrado opcional mediante Web Crypto; JSON antiguo conserva compatibilidad. | [L12630](../WorkSpace.html#L12630) |
| workspaceIntegrations | Adaptadores de avisos y autorización | [L12688](../WorkSpace.html#L12688) |
| workspaceLearning | Historial de IA, ejemplos aprobados y consultas de lectura. | [L13152](../WorkSpace.html#L13152) |
| workspaceRevision19 | Conciliación de importaciones y reorganización de la interfaz de configuración. | [L13371](../WorkSpace.html#L13371) |
| workspaceNatural | Búsqueda y navegación local desde la entrada común. | [L13471](../WorkSpace.html#L13471) |
| workspaceRequests | Solicitudes, borradores y conversación vinculados a registros. | [L13555](../WorkSpace.html#L13555) |
| wsCommandDraft | Conserva el texto principal durante la sesión sin borrar al enviar, buscar o cerrar el asistente. | [L13556](../WorkSpace.html#L13556) |
| workspaceDatabase | Identidades, lotes sobre definiciones y editor SQL de la base. | [L13748](../WorkSpace.html#L13748) |
| registroSql | Todos los tipos comparten generación SQL, validación y transacción sin duplicar la base ni exponer un editor JSON. | [L13902](../WorkSpace.html#L13902) |
| workspaceRevision29 | Contexto SQL, perfiles, herramientas y guardado local recordado. | [L14004](../WorkSpace.html#L14004) |
| wsSynchronization | Coordina el botón único, los destinos, avisos accesibles y guardados parciales. | [L14238](../WorkSpace.html#L14238) |
| configuración-unificada | Guarda conexiones y preferencias desde la acción general, fuera de los backups. | [L14400](../WorkSpace.html#L14400) |
| wsSettings | Agrupa las preferencias sin duplicar controles ni cambiar sus eventos y almacenamiento. | [L14414](../WorkSpace.html#L14414) |
| wsContextHelp | Ayuda por sección y guardado local de contenido, sin agregar reglas ni enviar datos. | [L14461](../WorkSpace.html#L14461) |
| wsUpdates | Consulta versiones públicas, no instala software ni transmite registros. | [L14485](../WorkSpace.html#L14485) |
| workspaceDocuments | Conversión PDF | [L14498](../WorkSpace.html#L14498) |
| documentPackageInterface | Controles accesibles del editor de documentos y preferencias del formato de backup, sin alterar registros al abrirlos. | [L14563](../WorkSpace.html#L14563) |
| wsDiagnostics | Diario separado del dispositivo: cambios confirmados, errores y trazas opcionales. Nunca sincroniza ni publica automáticamente. | [L14600](../WorkSpace.html#L14600) |
| capture | Captura de texto explícita, siempre revisada antes de guardar como registro. | [L14694](../WorkSpace.html#L14694) |
| wsAssistantSchedule | Agenda local de recordatorios y revisiones de reglas, sin escrituras automáticas de registros. | [L14702](../WorkSpace.html#L14702) |
| KSQL | Primera interfaz portable del motor: el adaptador aporta analizador, validación, almacenamiento y transacción. | [L14859](../WorkSpace.html#L14859) |
| workspaceCompose | Una entrada de conversación y un adjunto, compartidos por captura manual, Dropbox y Android. | [L14910](../WorkSpace.html#L14910) |

## Funciones comentadas

| Función | Propósito | Fuente |
| --- | --- | --- |
| workspaceTemplateOf | Resuelve la sección de un elemento conservando compatibilidad con datos anteriores. Entradas: element.  | [L621](../WorkSpace.html#L621) |
| workspaceEngineDefaults | Resuelve una parte acotada de la operación de su módulo (workspaceEngineDefaults).  | [L623](../WorkSpace.html#L623) |
| normalizeWorkspaceEngine | Completa la estructura del motor sin inventar registros de uso. Entradas: config.  | [L625](../WorkSpace.html#L625) |
| applyWorkspaceRules | Ejecuta las reglas declarativas autorizadas para una operación. Entradas: element, previous, config.  | [L633](../WorkSpace.html#L633) |
| equals | Resuelve una parte acotada de la operación de su módulo (equals).  | [L634](../WorkSpace.html#L634) |
| - | Resuelve una parte acotada de la operación de su módulo ($). Entradas: id.  | [L646](../WorkSpace.html#L646) |
| announce | Resuelve una parte acotada de la operación de su módulo (announce). Entradas: msg, area, important.  | [L647](../WorkSpace.html#L647) |
| fillSelect | Sincroniza el estado y los controles de la operación actual (fillSelect). Entradas: id, values.  | [L652](../WorkSpace.html#L652) |
| addBlankOption | Resuelve una parte acotada de la operación de su módulo (addBlankOption). Entradas: selectId, label.  | [L661](../WorkSpace.html#L661) |
| openDB | Abre IndexedDB y crea los almacenes necesarios sin reemplazar los datos existentes.  | [L669](../WorkSpace.html#L669) |
| req.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (req.onupgradeneeded). Entradas: e.  | [L673](../WorkSpace.html#L673) |
| req.onsuccess | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). Entradas: e.  | [L687](../WorkSpace.html#L687) |
| req.onerror | Resuelve una parte acotada de la operación de su módulo (req.onerror).  | [L688](../WorkSpace.html#L688) |
| store | Obtiene el almacén de registros para la transacción solicitada. Entradas: mode, storeName.  | [L691](../WorkSpace.html#L691) |
| getAll | Lee los elementos persistidos para consultas, validaciones y vistas.  | [L693](../WorkSpace.html#L693) |
| r.onsuccess | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L694](../WorkSpace.html#L694) |
| normalizeElementRecord | Completa la identidad y metadatos de un elemento persistido. Entradas: raw.  | [L697](../WorkSpace.html#L697) |
| wsShortText | Resume encabezados sin cortar pares Unicode; mantiene la fuente en el contenido.  | [L698](../WorkSpace.html#L698) |
| wsRequestText | Lee la solicitud completa y conserva compatibilidad con los backups previos.  | [L700](../WorkSpace.html#L700) |
| wsStructuredHeading | Reconoce contenido explícito, no cualquier mención de SQL o Markdown.  | [L702](../WorkSpace.html#L702) |
| wsNormalizeHeadings | Organiza registros visuales sin descartar texto ni convertir CSV/JSON. No ejecuta SQL.  | [L704](../WorkSpace.html#L704) |
| migrateLegacyElementsToRecords | Adapta identidades de tareas antiguas al modelo de registros.  | [L727](../WorkSpace.html#L727) |
| tx.onerror | Resuelve una parte acotada de la operación de su módulo (tx.onerror).  | [L738](../WorkSpace.html#L738) |
| tx.onabort | Resuelve una parte acotada de la operación de su módulo (tx.onabort).  | [L739](../WorkSpace.html#L739) |
| saveTask | Persiste un elemento por el recorrido de compatibilidad de tareas. Entradas: t.  | [L742](../WorkSpace.html#L742) |
| deleteTask | Elimina el elemento indicado del almacén local. Entradas: id.  | [L744](../WorkSpace.html#L744) |
| r.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L745](../WorkSpace.html#L745) |
| clearTasks | Vacía el almacén de elementos durante un reemplazo explícito.  | [L746](../WorkSpace.html#L746) |
| r.onsuccess-3 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L747](../WorkSpace.html#L747) |
| getAllSessions | Recupera las sesiones del registro de tiempo.  | [L748](../WorkSpace.html#L748) |
| r.onsuccess-4 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L749](../WorkSpace.html#L749) |
| saveSession | Persiste una sesión de trabajo o pausa con sus tiempos. Entradas: s.  | [L750](../WorkSpace.html#L750) |
| r.onsuccess-5 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L751](../WorkSpace.html#L751) |
| clearSessions | Vacía las sesiones durante una restauración explícita.  | [L752](../WorkSpace.html#L752) |
| r.onsuccess-6 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L753](../WorkSpace.html#L753) |
| uuid | Genera una identidad local para un registro nuevo.  | [L754](../WorkSpace.html#L754) |
| escapeHtml | Escapa texto antes de incorporarlo a una representación HTML. Entradas: s.  | [L757](../WorkSpace.html#L757) |
| markdown | Resuelve una parte acotada de la operación de su módulo (markdown). Entradas: md.  | [L759](../WorkSpace.html#L759) |
| configStore | Accede a las preferencias internas del dispositivo, separadas del backup portable. Entradas: mode.  | [L781](../WorkSpace.html#L781) |
| loadConfig | Recupera preferencias y aplica los valores compatibles con esta instalación.  | [L783](../WorkSpace.html#L783) |
| r.onsuccess-7 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L787](../WorkSpace.html#L787) |
| r.onerror-7 | Resuelve una parte acotada de la operación de su módulo (r.onerror).  | [L788](../WorkSpace.html#L788) |
| persistConfig | Guarda la configuración local del motor.  | [L791](../WorkSpace.html#L791) |
| ensureUiPreferences | Comprueba condiciones y datos antes de continuar (ensureUiPreferences).  | [L793](../WorkSpace.html#L793) |
| updateNotificationSettings | Refleja permisos y preferencias de avisos en la configuración visible.  | [L795](../WorkSpace.html#L795) |
| playNoticeSound | Emite el sonido configurado para un aviso.  | [L803](../WorkSpace.html#L803) |
| o.onended | Resuelve una parte acotada de la operación de su módulo (o.onended).  | [L806](../WorkSpace.html#L806) |
| sendSystemNotice | Solicita y presenta un aviso utilizando la capacidad disponible del dispositivo. Entradas: key, title, body.  | [L810](../WorkSpace.html#L810) |
| n.onclick | Resuelve una parte acotada de la operación de su módulo (n.onclick).  | [L814](../WorkSpace.html#L814) |
| evento-enableNotifications-onclick | Resuelve una parte acotada de la operación de su módulo (evento-enableNotifications-onclick).  | [L819](../WorkSpace.html#L819) |
| syncConfigGlobals | Actualiza los adaptadores de interfaz desde la configuración vigente.  | [L826](../WorkSpace.html#L826) |
| refillSelect | Sincroniza el estado y los controles de la operación actual (refillSelect). Entradas: id, values, blank, blankLabel.  | [L833](../WorkSpace.html#L833) |
| selectedFilterValues | Resuelve valores o coincidencias para la operación actual (selectedFilterValues). Entradas: id.  | [L840](../WorkSpace.html#L840) |
| refillCheckboxFilter | Sincroniza el estado y los controles de la operación actual (refillCheckboxFilter). Entradas: id, values, label.  | [L844](../WorkSpace.html#L844) |
| sprintFilterValue | Resuelve una parte acotada de la operación de su módulo (sprintFilterValue). Entradas: t, current.  | [L856](../WorkSpace.html#L856) |
| refillSprintFilter | Sincroniza el estado y los controles de la operación actual (refillSprintFilter).  | [L862](../WorkSpace.html#L862) |
| updateBulkSprintTarget | Sincroniza el estado y los controles de la operación actual (updateBulkSprintTarget).  | [L872](../WorkSpace.html#L872) |
| refillSelects | Sincroniza el estado y los controles de la operación actual (refillSelects).  | [L879](../WorkSpace.html#L879) |
| calendarPattern | Obtiene el patrón de etiquetas del calendario. Entradas: c.  | [L892](../WorkSpace.html#L892) |
| calendarLabel | Genera una etiqueta del calendario configurado. Entradas: x, c.  | [L894](../WorkSpace.html#L894) |
| sprintForDate | Calcula el ciclo que corresponde a una fecha según el calendario configurado. Entradas: dateValue.  | [L898](../WorkSpace.html#L898) |
| sprintLabel | Genera la etiqueta visible de un ciclo. Entradas: x.  | [L907](../WorkSpace.html#L907) |
| sprintOptionsAroundCurrent | Construye las opciones de ciclos próximos al actual.  | [L909](../WorkSpace.html#L909) |
| refillSprintSelect | Sincroniza el estado y los controles de la operación actual (refillSprintSelect). Entradas: selected.  | [L920](../WorkSpace.html#L920) |
| setDefaultSprint | Resuelve una parte acotada de la operación de su módulo (setDefaultSprint).  | [L930](../WorkSpace.html#L930) |
| sprintEnd | Calcula el último día de un ciclo. Entradas: x.  | [L935](../WorkSpace.html#L935) |
| sprintMidpoints | Calcula los puntos intermedios usados por las revisiones del ciclo. Entradas: x.  | [L937](../WorkSpace.html#L937) |
| localDate | Formatea una fecha para los controles locales. Entradas: d.  | [L939](../WorkSpace.html#L939) |
| updateSprintInfo | Presenta el ciclo actual y sus fechas en la interfaz.  | [L941](../WorkSpace.html#L941) |
| renameConfigValue | Resuelve una parte acotada de la operación de su módulo (renameConfigValue). Entradas: kind, oldValue, newValue.  | [L948](../WorkSpace.html#L948) |
| deleteConfigValue | Prepara o persiste el cambio correspondiente con las validaciones del módulo (deleteConfigValue). Entradas: kind, value, replacement.  | [L955](../WorkSpace.html#L955) |
| renderColumnLabelsEditor | Construye o actualiza los controles y la representación visible (renderColumnLabelsEditor).  | [L962](../WorkSpace.html#L962) |
| renderConfigLists | Construye o actualiza los controles y la representación visible (renderConfigLists).  | [L973](../WorkSpace.html#L973) |
| normalizeLegacyConfig | Adapta la forma anterior de configuración conservando sus valores.  | [L1007](../WorkSpace.html#L1007) |
| normalizeLegacyTask | Adapta los campos históricos de una tarea al formato compatible. Entradas: t.  | [L1026](../WorkSpace.html#L1026) |
| migrateTo08 | Aplica la migración histórica correspondiente a las instalaciones anteriores.  | [L1046](../WorkSpace.html#L1046) |
| r.onsuccess-8 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L1049](../WorkSpace.html#L1049) |
| r.onsuccess-9 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L1055](../WorkSpace.html#L1055) |
| applyStatePriorityRule | Sincroniza el estado y los controles de la operación actual (applyStatePriorityRule). Entradas: task.  | [L1059](../WorkSpace.html#L1059) |
| isoLocalDate | Obtiene la fecha local en formato de calendario. Entradas: d.  | [L1061](../WorkSpace.html#L1061) |
| priorityPolicy | Resuelve una parte acotada de la operación de su módulo (priorityPolicy). Entradas: priorityLabel.  | [L1066](../WorkSpace.html#L1066) |
| sprintFromLabel | Interpreta una etiqueta de ciclo con el calendario vigente. Entradas: label.  | [L1071](../WorkSpace.html#L1071) |
| recalculateTaskDates | Resuelve una parte acotada de la operación de su módulo (recalculateTaskDates).  | [L1086](../WorkSpace.html#L1086) |
| updateSortHeaderIndicators | Sincroniza el estado y los controles de la operación actual (updateSortHeaderIndicators). Entradas: root.  | [L1089](../WorkSpace.html#L1089) |
| columnLabel | Resuelve una parte acotada de la operación de su módulo (columnLabel). Entradas: key.  | [L1112](../WorkSpace.html#L1112) |
| captureCurrentView | Captura columnas, filtros y orden de la vista actual.  | [L1114](../WorkSpace.html#L1114) |
| ensureTemplateViews | Comprueba condiciones y datos antes de continuar (ensureTemplateViews).  | [L1122](../WorkSpace.html#L1122) |
| restoreTemplateView | Recupera la vista guardada de la sección. Entradas: templateId.  | [L1130](../WorkSpace.html#L1130) |
| restoreDefaultView | Selecciona la vista inicial configurada.  | [L1146](../WorkSpace.html#L1146) |
| applyColumnLabels | Aplica nombres visibles a columnas y controles.  | [L1155](../WorkSpace.html#L1155) |
| checkHourlyNotice | Comprueba condiciones y datos antes de continuar (checkHourlyNotice).  | [L1166](../WorkSpace.html#L1166) |
| wsSortKey | Obtiene el valor que se usa para ordenar una columna. Entradas: value.  | [L1181](../WorkSpace.html#L1181) |
| wsCompareSortValues | Compara valores tipados para el orden de la vista. Entradas: a, b, field, direction, options.  | [L1186](../WorkSpace.html#L1186) |
| missing | Resuelve una parte acotada de la operación de su módulo (missing). Entradas: value.  | [L1191](../WorkSpace.html#L1191) |
| find | Busca una coincidencia en el conjunto local del módulo. Entradas: key.  | [L1199](../WorkSpace.html#L1199) |
| compareValues | Resuelve una parte acotada de la operación de su módulo (compareValues). Entradas: a, b, key.  | [L1208](../WorkSpace.html#L1208) |
| formatDuration | Convierte una duración acumulada a texto legible. Entradas: ms.  | [L1215](../WorkSpace.html#L1215) |
| sessionDurations | Suma trabajo y pausas de una sesión sin reescribir el historial. Entradas: s, now.  | [L1217](../WorkSpace.html#L1217) |
| currentSessionState | Determina la fase activa de una sesión. Entradas: s.  | [L1219](../WorkSpace.html#L1219) |
| addDays | Resuelve una parte acotada de la operación de su módulo (addDays). Entradas: date, days.  | [L1224](../WorkSpace.html#L1224) |
| pendingTask | Resuelve valores o coincidencias para la operación actual (pendingTask). Entradas: t.  | [L1229](../WorkSpace.html#L1229) |
| manualEvents | Resuelve una parte acotada de la operación de su módulo (manualEvents). Entradas: t.  | [L1231](../WorkSpace.html#L1231) |
| reviewedInSprint | Resuelve una parte acotada de la operación de su módulo (reviewedInSprint). Entradas: t, label.  | [L1233](../WorkSpace.html#L1233) |
| recordManualChange | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordManualChange). Entradas: t, old, fields, at.  | [L1239](../WorkSpace.html#L1239) |
| taskDueAlerts | Calcula avisos de vencimiento sin modificar los elementos. Entradas: tasks, now.  | [L1247](../WorkSpace.html#L1247) |
| matchesDueFilter | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). Entradas: t, value, now.  | [L1260](../WorkSpace.html#L1260) |
| publishTaskAlerts | Anuncia los avisos que corresponden a los registros consultados. Entradas: tasks.  | [L1269](../WorkSpace.html#L1269) |
| migrateTo016 | Aplica la migración histórica de sesiones y tareas cuando corresponde.  | [L1282](../WorkSpace.html#L1282) |
| r.onsuccess-10 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L1285](../WorkSpace.html#L1285) |
| r.onsuccess-11 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L1294](../WorkSpace.html#L1294) |
| updateAutomaticSprints | Sincroniza el estado y los controles de la operación actual (updateAutomaticSprints).  | [L1299](../WorkSpace.html#L1299) |
| updateSelectionUI | Sincroniza el contador de selección y las acciones por lote.  | [L1332](../WorkSpace.html#L1332) |
| makeQuickSelect | Construye o actualiza los controles y la representación visible (makeQuickSelect). Entradas: task, field, values, label.  | [L1345](../WorkSpace.html#L1345) |
| applyQuickEdit | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). Entradas: task, field, value.  | [L1359](../WorkSpace.html#L1359) |
| renderMarkdown | Convierte Markdown a la representación visual permitida por la aplicación. Entradas: md, headingOffset.  | [L1377](../WorkSpace.html#L1377) |
| escape | Resuelve una parte acotada de la operación de su módulo (escape). Entradas: s.  | [L1379](../WorkSpace.html#L1379) |
| escapeAttr | Resuelve una parte acotada de la operación de su módulo (escapeAttr). Entradas: s.  | [L1380](../WorkSpace.html#L1380) |
| formatText | Genera una representación estable y legible del dato (formatText). Entradas: s.  | [L1381](../WorkSpace.html#L1381) |
| inline | Resuelve una parte acotada de la operación de su módulo (inline). Entradas: s.  | [L1385](../WorkSpace.html#L1385) |
| isSep | Resuelve una parte acotada de la operación de su módulo (isSep). Entradas: line.  | [L1421](../WorkSpace.html#L1421) |
| cells | Resuelve una parte acotada de la operación de su módulo (cells). Entradas: line.  | [L1425](../WorkSpace.html#L1425) |
| renderInlineMarkdown | Presenta formato Markdown dentro de un texto breve. Entradas: value.  | [L1479](../WorkSpace.html#L1479) |
| hasMarkdownLink | Resuelve una parte acotada de la operación de su módulo (hasMarkdownLink). Entradas: value.  | [L1485](../WorkSpace.html#L1485) |
| plainLabel | Genera una representación estable y legible del dato (plainLabel). Entradas: value.  | [L1490](../WorkSpace.html#L1490) |
| migrateLegacyLink | Prepara o persiste el cambio correspondiente con las validaciones del módulo (migrateLegacyLink). Entradas: task.  | [L1495](../WorkSpace.html#L1495) |
| migrateTo0172 | Actualiza referencias históricas de enlaces conservando el contenido.  | [L1515](../WorkSpace.html#L1515) |
| r.onsuccess-12 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L1518](../WorkSpace.html#L1518) |
| r.onsuccess-13 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L1522](../WorkSpace.html#L1522) |
| buildHistorySection | Presenta las entradas del historial de un registro. Entradas: t.  | [L1525](../WorkSpace.html#L1525) |
| buildTaskDetail | Construye el detalle de una tarea del recorrido compatible. Entradas: t.  | [L1543](../WorkSpace.html#L1543) |
| copyMarkdownText | Resuelve una parte acotada de la operación de su módulo (copyMarkdownText). Entradas: value.  | [L1574](../WorkSpace.html#L1574) |
| render | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección.  | [L1596](../WorkSpace.html#L1596) |
| resetForm | Resuelve una parte acotada de la operación de su módulo (resetForm).  | [L1650](../WorkSpace.html#L1650) |
| showEditor | Construye o actualiza los controles y la representación visible (showEditor).  | [L1659](../WorkSpace.html#L1659) |
| updateReviewFields | Sincroniza el estado y los controles de la operación actual (updateReviewFields). Entradas: lastReviewedAt.  | [L1666](../WorkSpace.html#L1666) |
| evento-reviewTask-onclick | Resuelve una parte acotada de la operación de su módulo (evento-reviewTask-onclick).  | [L1673](../WorkSpace.html#L1673) |
| evento-copyEditorMarkdown-onclick | Resuelve una parte acotada de la operación de su módulo (evento-copyEditorMarkdown-onclick).  | [L1681](../WorkSpace.html#L1681) |
| evento-newTask-onclick | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick).  | [L1682](../WorkSpace.html#L1682) |
| evento-cancelEdit-onclick | Resuelve una parte acotada de la operación de su módulo (evento-cancelEdit-onclick).  | [L1683](../WorkSpace.html#L1683) |
| evento-taskForm-onsubmit | Resuelve una parte acotada de la operación de su módulo (evento-taskForm-onsubmit). Entradas: e.  | [L1685](../WorkSpace.html#L1685) |
| evento-clearSelection-onclick | Resuelve una parte acotada de la operación de su módulo (evento-clearSelection-onclick).  | [L1749](../WorkSpace.html#L1749) |
| evento-clearFilters-onclick | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick).  | [L1753](../WorkSpace.html#L1753) |
| evento-applyBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick).  | [L1764](../WorkSpace.html#L1764) |
| applyBulkArchive | Sincroniza el estado y los controles de la operación actual (applyBulkArchive). Entradas: restore.  | [L1805](../WorkSpace.html#L1805) |
| evento-migrateBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick).  | [L1816](../WorkSpace.html#L1816) |
| evento-archiveBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick).  | [L1817](../WorkSpace.html#L1817) |
| evento-restoreBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick).  | [L1818](../WorkSpace.html#L1818) |
| evento-deleteBulk-onclick | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick).  | [L1819](../WorkSpace.html#L1819) |
| request.onsuccess | Resuelve una parte acotada de la operación de su módulo (request.onsuccess).  | [L1834](../WorkSpace.html#L1834) |
| tx.onerror-2 | Resuelve una parte acotada de la operación de su módulo (tx.onerror).  | [L1835](../WorkSpace.html#L1835) |
| evento-taskList-onclick | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). Entradas: e.  | [L1853](../WorkSpace.html#L1853) |
| evento-taskTable-query | Resuelve una parte acotada de la operación de su módulo (evento-taskTable-query). Entradas: e.  | [L1885](../WorkSpace.html#L1885) |
| evento-togglePreview-onclick | Resuelve una parte acotada de la operación de su módulo (evento-togglePreview-onclick).  | [L1886](../WorkSpace.html#L1886) |
| renderStructuredContent | Presenta contenido Markdown, CSV o JSON almacenado como contenido del usuario. Entradas: host, content, format.  | [L1892](../WorkSpace.html#L1892) |
| updatePreview | Actualiza la vista previa sin guardar cambios.  | [L1914](../WorkSpace.html#L1914) |
| evento-openConfig-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openConfig-onclick).  | [L1934](../WorkSpace.html#L1934) |
| evento-closeConfig-onclick | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick).  | [L1935](../WorkSpace.html#L1935) |
| evento-configLists-onclick | Resuelve una parte acotada de la operación de su módulo (evento-configLists-onclick). Entradas: e.  | [L1936](../WorkSpace.html#L1936) |
| evento-resetColumnLabels-onclick | Resuelve una parte acotada de la operación de su módulo (evento-resetColumnLabels-onclick).  | [L1948](../WorkSpace.html#L1948) |
| evento-saveDefaultView-onclick | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick).  | [L1952](../WorkSpace.html#L1952) |
| evento-resetDefaultView-onclick | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick).  | [L1960](../WorkSpace.html#L1960) |
| evento-saveConfig-onclick | Resuelve una parte acotada de la operación de su módulo (evento-saveConfig-onclick).  | [L1969](../WorkSpace.html#L1969) |
| switchMainView | Alterna la sección principal y administra el foco de navegación. Entradas: view.  | [L2000](../WorkSpace.html#L2000) |
| drawReadmeSqlPlayground | Construye el simulador del manual con datos ficticios y sin persistencia.  | [L2018](../WorkSpace.html#L2018) |
| addRow | Resuelve una parte acotada de la operación de su módulo (addRow). Entradas: labelText, control.  | [L2026](../WorkSpace.html#L2026) |
| evento-openReadme-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openReadme-onclick).  | [L2067](../WorkSpace.html#L2067) |
| updateTicketFields | Sincroniza el estado y los controles de la operación actual (updateTicketFields).  | [L2070](../WorkSpace.html#L2070) |
| recalculateTicketForm | Resuelve una parte acotada de la operación de su módulo (recalculateTicketForm).  | [L2074](../WorkSpace.html#L2074) |
| recalculateFormDates | Resuelve una parte acotada de la operación de su módulo (recalculateFormDates).  | [L2076](../WorkSpace.html#L2076) |
| applySprintMode | Sincroniza el estado y los controles de la operación actual (applySprintMode).  | [L2094](../WorkSpace.html#L2094) |
| pomSetting | Resuelve una parte acotada de la operación de su módulo (pomSetting). Entradas: id.  | [L2113](../WorkSpace.html#L2113) |
| pomPhaseLabel | Resuelve una parte acotada de la operación de su módulo (pomPhaseLabel). Entradas: p.  | [L2114](../WorkSpace.html#L2114) |
| pomLimit | Resuelve una parte acotada de la operación de su módulo (pomLimit). Entradas: p.  | [L2116](../WorkSpace.html#L2116) |
| pomElapsed | Resuelve una parte acotada de la operación de su módulo (pomElapsed). Entradas: p, now.  | [L2118](../WorkSpace.html#L2118) |
| advancePomodoro | Avanza de fase en el temporizador y registra la transición.  | [L2120](../WorkSpace.html#L2120) |
| openTimePanel | Abre el panel de seguimiento de tiempo para el registro elegido. Entradas: t, focusHeading.  | [L2144](../WorkSpace.html#L2144) |
| updateTimePanel | Actualiza los tiempos y acciones disponibles del panel.  | [L2154](../WorkSpace.html#L2154) |
| evento-timeStart-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timeStart-onclick).  | [L2172](../WorkSpace.html#L2172) |
| evento-timePause-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timePause-onclick).  | [L2178](../WorkSpace.html#L2178) |
| evento-timeStop-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timeStop-onclick).  | [L2184](../WorkSpace.html#L2184) |
| heartbeatSessions | Actualiza la presentación y persistencia del seguimiento de tiempo abierto.  | [L2192](../WorkSpace.html#L2192) |
| evento-timeClose-onclick | Resuelve una parte acotada de la operación de su módulo (evento-timeClose-onclick).  | [L2203](../WorkSpace.html#L2203) |
| restoreOpenSession | Recupera una sesión pendiente al abrir la aplicación.  | [L2216](../WorkSpace.html#L2216) |
| resolveRecovery | Aplica la decisión explícita sobre una sesión interrumpida. Entradas: action.  | [L2242](../WorkSpace.html#L2242) |
| evento-recoveryContinue-onclick | Resuelve una parte acotada de la operación de su módulo (evento-recoveryContinue-onclick).  | [L2263](../WorkSpace.html#L2263) |
| evento-recoveryPause-onclick | Resuelve una parte acotada de la operación de su módulo (evento-recoveryPause-onclick).  | [L2264](../WorkSpace.html#L2264) |
| evento-recoveryStop-onclick | Resuelve una parte acotada de la operación de su módulo (evento-recoveryStop-onclick).  | [L2265](../WorkSpace.html#L2265) |
| rememberBackupHandle | Persiste el destino local y espera la confirmación de la transacción IndexedDB. Entradas: handle.  | [L2271](../WorkSpace.html#L2271) |
| tx.oncomplete | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete).  | [L2276](../WorkSpace.html#L2276) |
| recoverBackupHandle | Recupera la referencia del JSON de backup elegido anteriormente.  | [L2279](../WorkSpace.html#L2279) |
| request.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess).  | [L2284](../WorkSpace.html#L2284) |
| request.onerror | Resuelve una parte acotada de la operación de su módulo (request.onerror).  | [L2285](../WorkSpace.html#L2285) |
| buildBackupData | Construye el backup portable con estructura, elementos, configuración e historial.  | [L2291](../WorkSpace.html#L2291) |
| writeBackup | Escribe y cierra el archivo de backup elegido. Entradas: handle.  | [L2320](../WorkSpace.html#L2320) |
| formatBackupDateTime | Presenta fecha y hora del guardado en el formato local de la interfaz. Entradas: value.  | [L2330](../WorkSpace.html#L2330) |
| showLastBackupInfo | Recupera la fecha legada del backup para compatibilidad.  | [L2336](../WorkSpace.html#L2336) |
| recordBackupSaved | Registra la fecha por el recorrido histórico de exportación.  | [L2342](../WorkSpace.html#L2342) |
| evento-saveBackup-onclick | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick).  | [L2351](../WorkSpace.html#L2351) |
| downloadBackup | Prepara una copia descargable sin afirmar que se confirmó una escritura local.  | [L2387](../WorkSpace.html#L2387) |
| replaceWorkspaceBackupAtomically | Restaura registros, sesiones y configuración en una sola transacción. Entradas: tasks, sessions, config.  | [L2402](../WorkSpace.html#L2402) |
| tx.oncomplete-2 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete).  | [L2411](../WorkSpace.html#L2411) |
| tx.onabort-3 | Resuelve una parte acotada de la operación de su módulo (tx.onabort).  | [L2412](../WorkSpace.html#L2412) |
| validateImport | Valida el formato de entrada antes de ofrecer su restauración. Entradas: data.  | [L2415](../WorkSpace.html#L2415) |
| evento-importJson-onchange | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). Entradas: e.  | [L2437](../WorkSpace.html#L2437) |
| backup.onclick | Resuelve una parte acotada de la operación de su módulo (backup.onclick).  | [L2447](../WorkSpace.html#L2447) |
| importButton.onclick | Resuelve una parte acotada de la operación de su módulo (importButton.onclick).  | [L2449](../WorkSpace.html#L2449) |
| bulletStatus | Resuelve una parte acotada de la operación de su módulo (bulletStatus). Entradas: value.  | [L2474](../WorkSpace.html#L2474) |
| migrateTo018 | Aplica la migración histórica de revisión y estados.  | [L2476](../WorkSpace.html#L2476) |
| r.onsuccess-14 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L2479](../WorkSpace.html#L2479) |
| r.onsuccess-15 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L2497](../WorkSpace.html#L2497) |
| migrateTo0181 | Completa la migración histórica de registros cuando está pendiente.  | [L2501](../WorkSpace.html#L2501) |
| r.onsuccess-16 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L2504](../WorkSpace.html#L2504) |
| r.onsuccess-17 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L2517](../WorkSpace.html#L2517) |
| migrateSelectedToSprint | Reasigna el ciclo de los elementos seleccionados por el recorrido compatible.  | [L2520](../WorkSpace.html#L2520) |
| applyWorkspaceSpace | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). Entradas: moveFocus.  | [L2547](../WorkSpace.html#L2547) |
| wsFields | Resuelve una parte acotada de la operación de su módulo (wsFields). Entradas: id.  | [L2570](../WorkSpace.html#L2570) |
| openWsElement | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element.  | [L2577](../WorkSpace.html#L2577) |
| evento-wsElementCancel-onclick | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick).  | [L2595](../WorkSpace.html#L2595) |
| evento-wsElementForm-onsubmit | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). Entradas: e.  | [L2596](../WorkSpace.html#L2596) |
| organizeWorkspaceNavigation | Resuelve una parte acotada de la operación de su módulo (organizeWorkspaceNavigation).  | [L2619](../WorkSpace.html#L2619) |
| initializeApp | Coordina apertura de base, recuperación, preferencias, vistas y temporizadores.  | [L2648](../WorkSpace.html#L2648) |
| initializeAppearance | Recupera y valida tema, contraste, tamaño del texto y densidad.  | [L2714](../WorkSpace.html#L2714) |
| applyAppearance | Aplica las preferencias visuales mediante atributos y estilos de la raíz.  | [L2721](../WorkSpace.html#L2721) |
| saveAppearance | Persiste la apariencia elegida y comunica errores de guardado.  | [L2723](../WorkSpace.html#L2723) |
| -id-.onchange | Resuelve una parte acotada de la operación de su módulo ($(id).onchange).  | [L2725](../WorkSpace.html#L2725) |
| evento-uiDensity-onchange | Resuelve una parte acotada de la operación de su módulo (evento-uiDensity-onchange).  | [L2726](../WorkSpace.html#L2726) |
| evento-resetAppearance-onclick | Resuelve una parte acotada de la operación de su módulo (evento-resetAppearance-onclick).  | [L2727](../WorkSpace.html#L2727) |
| adminNode | Resuelve una parte acotada de la operación de su módulo (adminNode). Entradas: tag, text.  | [L2730](../WorkSpace.html#L2730) |
| adminButton | Resuelve una parte acotada de la operación de su módulo (adminButton). Entradas: host, label, fn.  | [L2732](../WorkSpace.html#L2732) |
| b.onclick | Resuelve una parte acotada de la operación de su módulo (b.onclick).  | [L2733](../WorkSpace.html#L2733) |
| adminOptions | Resuelve una parte acotada de la operación de su módulo (adminOptions).  | [L2734](../WorkSpace.html#L2734) |
| refreshAdminOptions | Sincroniza el estado y los controles de la operación actual (refreshAdminOptions).  | [L2736](../WorkSpace.html#L2736) |
| adminSave | Resuelve una parte acotada de la operación de su módulo (adminSave).  | [L2738](../WorkSpace.html#L2738) |
| drawAdmin | Construye o actualiza los controles y la representación visible (drawAdmin).  | [L2740](../WorkSpace.html#L2740) |
| evento-openTemplateAdmin-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openTemplateAdmin-onclick).  | [L2742](../WorkSpace.html#L2742) |
| evento-saveConfig-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveConfig-onclick).  | [L2746](../WorkSpace.html#L2746) |
| drawRelations | Construye o actualiza los controles y la representación visible (drawRelations).  | [L2750](../WorkSpace.html#L2750) |
| templateValues | Resuelve una parte acotada de la operación de su módulo (templateValues). Entradas: id, key.  | [L2759](../WorkSpace.html#L2759) |
| syncTemplateControls | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). Entradas: force.  | [L2761](../WorkSpace.html#L2761) |
| show | Construye o actualiza los controles y la representación visible (show). Entradas: node, yes.  | [L2764](../WorkSpace.html#L2764) |
| x.oninput | Resuelve una parte acotada de la operación de su módulo (x.oninput).  | [L2775](../WorkSpace.html#L2775) |
| matchExtraFilters | Resuelve valores o coincidencias para la operación actual (matchExtraFilters). Entradas: t.  | [L2778](../WorkSpace.html#L2778) |
| extraBulkChanges | Resuelve una parte acotada de la operación de su módulo (extraBulkChanges).  | [L2780](../WorkSpace.html#L2780) |
| drawRuleEditor | Construye o actualiza los controles y la representación visible (drawRuleEditor). Entradas: id, host, engine.  | [L2782](../WorkSpace.html#L2782) |
| control | Resuelve una parte acotada de la operación de su módulo (control). Entradas: parent, label, value, options, change.  | [L2787](../WorkSpace.html#L2787) |
| x.onchange | Resuelve una parte acotada de la operación de su módulo (x.onchange).  | [L2788](../WorkSpace.html#L2788) |
| draw | Actualiza la presentación del módulo desde sus datos locales.  | [L2789](../WorkSpace.html#L2789) |
| cb.onchange | Resuelve una parte acotada de la operación de su módulo (cb.onchange).  | [L2790](../WorkSpace.html#L2790) |
| normalize | Comprueba y normaliza la estructura de una propuesta interna. Entradas: x.  | [L2803](../WorkSpace.html#L2803) |
| make | Construye o actualiza los controles y la representación visible (make). Entradas: tag, txt.  | [L2804](../WorkSpace.html#L2804) |
| validatePackage | Comprueba condiciones y datos antes de continuar (validatePackage). Entradas: pkg.  | [L2806](../WorkSpace.html#L2806) |
| showPackage | Construye o actualiza los controles y la representación visible (showPackage). Entradas: pkg.  | [L2819](../WorkSpace.html#L2819) |
| b.onclick-2 | Resuelve una parte acotada de la operación de su módulo (b.onclick).  | [L2826](../WorkSpace.html#L2826) |
| evento-exportTemplatePackage-onclick | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick).  | [L2829](../WorkSpace.html#L2829) |
| parseCSV | Interpreta o adapta datos conservando los límites del motor (parseCSV). Entradas: text.  | [L2830](../WorkSpace.html#L2830) |
| parseMD | Interpreta o adapta datos conservando los límites del motor (parseMD). Entradas: text.  | [L2845](../WorkSpace.html#L2845) |
| parseJSON | Interpreta o adapta datos conservando los límites del motor (parseJSON). Entradas: text.  | [L2853](../WorkSpace.html#L2853) |
| guess | Interpreta o adapta datos conservando los límites del motor (guess). Entradas: field.  | [L2857](../WorkSpace.html#L2857) |
| templateChoices | Resuelve una parte acotada de la operación de su módulo (templateChoices). Entradas: select.  | [L2859](../WorkSpace.html#L2859) |
| atomicUpsert | Prepara o persiste el cambio correspondiente con las validaciones del módulo (atomicUpsert). Entradas: changes, nextConfig.  | [L2861](../WorkSpace.html#L2861) |
| show-2 | Construye o actualiza los controles y la representación visible (show).  | [L2863](../WorkSpace.html#L2863) |
| updateMode | Sincroniza el estado y los controles de la operación actual (updateMode).  | [L2871](../WorkSpace.html#L2871) |
| sync | Sincroniza el estado y los controles de la operación actual (sync).  | [L2881](../WorkSpace.html#L2881) |
| refreshMatch | Sincroniza el estado y los controles de la operación actual (refreshMatch).  | [L2887](../WorkSpace.html#L2887) |
| check.onclick | Comprueba condiciones y datos antes de continuar (check.onclick).  | [L2893](../WorkSpace.html#L2893) |
| save.onclick | Prepara o persiste el cambio correspondiente con las validaciones del módulo (save.onclick).  | [L2920](../WorkSpace.html#L2920) |
| wsSafeKey | Resuelve una parte acotada de la operación de su módulo (wsSafeKey). Entradas: k.  | [L3014](../WorkSpace.html#L3014) |
| wsEqual | Resuelve una parte acotada de la operación de su módulo (wsEqual). Entradas: a, b.  | [L3018](../WorkSpace.html#L3018) |
| wsEmpty | Resuelve una parte acotada de la operación de su módulo (wsEmpty). Entradas: v.  | [L3019](../WorkSpace.html#L3019) |
| wsClone | Resuelve una parte acotada de la operación de su módulo (wsClone). Entradas: v.  | [L3021](../WorkSpace.html#L3021) |
| num | Resuelve una parte acotada de la operación de su módulo (num). Entradas: v.  | [L3082](../WorkSpace.html#L3082) |
| day | Resuelve una parte acotada de la operación de su módulo (day). Entradas: v.  | [L3087](../WorkSpace.html#L3087) |
| own | Resuelve una parte acotada de la operación de su módulo (own). Entradas: o, k.  | [L3101](../WorkSpace.html#L3101) |
| validateExpr | Comprueba forma, operaciones y referencias de una expresión declarativa. Entradas: x, depth.  | [L3106](../WorkSpace.html#L3106) |
| safeTree | Comprueba límites y claves de una estructura interna. Entradas: x, d.  | [L3164](../WorkSpace.html#L3164) |
| dependencies | Resuelve las referencias de dependencias de las reglas. Entradas: x, out.  | [L3175](../WorkSpace.html#L3175) |
| validate | Valida los datos del módulo antes de permitir su aplicación. Entradas: p.  | [L3183](../WorkSpace.html#L3183) |
| visit | Resuelve una parte acotada de la operación de su módulo (visit). Entradas: id.  | [L3357](../WorkSpace.html#L3357) |
| evaluate | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: x, c, depth.  | [L3375](../WorkSpace.html#L3375) |
| evaluateNode | Resuelve un nodo del árbol declarativo sin ejecutar código arbitrario. Entradas: x, c, depth.  | [L3386](../WorkSpace.html#L3386) |
| v | Resuelve una parte acotada de la operación de su módulo (v). Entradas: i.  | [L3429](../WorkSpace.html#L3429) |
| fn | Resuelve una parte acotada de la operación de su módulo (fn). Entradas: z, i.  | [L3592](../WorkSpace.html#L3592) |
| run | Ejecuta la regla o simulación preparada con sus límites de contexto. Entradas: r, record, previous, context, parameters, pkg, internal.  | [L3673](../WorkSpace.html#L3673) |
| evaluate-2 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: x, c.  | [L3791](../WorkSpace.html#L3791) |
| definitionPackage | Obtiene el catálogo de definiciones del motor activo. Entradas: config.  | [L3813](../WorkSpace.html#L3813) |
| wsSyncFieldCatalog | Sincroniza campos declarados en secciones con el catálogo compartido. Entradas: config.  | [L3819](../WorkSpace.html#L3819) |
| wsApplyFieldRecord | Aplica una definición de campo a las secciones asociadas. Entradas: config, record.  | [L3847](../WorkSpace.html#L3847) |
| wsTemplate | Busca una sección por su identidad interna. Entradas: id, config.  | [L3874](../WorkSpace.html#L3874) |
| allWsFields | Resuelve los campos propios y comunes de una sección. Entradas: id.  | [L3880](../WorkSpace.html#L3880) |
| wsFields-2 | Resuelve una parte acotada de la operación de su módulo (wsFields). Entradas: id.  | [L3894](../WorkSpace.html#L3894) |
| adminOptions-2 | Resuelve una parte acotada de la operación de su módulo (adminOptions).  | [L3897](../WorkSpace.html#L3897) |
| classificationFor | Resuelve la clasificación que proporciona opciones a un campo. Entradas: id, f.  | [L3906](../WorkSpace.html#L3906) |
| templateValues-2 | Resuelve una parte acotada de la operación de su módulo (templateValues). Entradas: id, key.  | [L3916](../WorkSpace.html#L3916) |
| migrateDefinitionConfig | Adapta las definiciones históricas a la configuración actual. Entradas: legacyData.  | [L3921](../WorkSpace.html#L3921) |
| preserveLegacyContentVisibility | Conserva las preferencias anteriores de visibilidad del contenido. Entradas: config.  | [L3933](../WorkSpace.html#L3933) |
| wsContext | Construye el contexto local de evaluación de reglas y consultas. Entradas: records, extra.  | [L3943](../WorkSpace.html#L3943) |
| queryRule | Aplica una consulta declarativa sobre los registros disponibles. Entradas: uid, record, extra.  | [L3955](../WorkSpace.html#L3955) |
| applyWorkspaceRules-2 | Ejecuta las reglas declarativas autorizadas para una operación. Entradas: record, previous, config, trigger, context.  | [L3964](../WorkSpace.html#L3964) |
| pendingTask-2 | Resuelve valores o coincidencias para la operación actual (pendingTask). Entradas: t.  | [L3998](../WorkSpace.html#L3998) |
| wsIndexCodes | Construye índices entre KathWare ID e identidades internas. Entradas: records.  | [L4013](../WorkSpace.html#L4013) |
| wsCodeTransform | Traduce referencias públicas y locales sin cambiar la identidad persistida. Entradas: value, decode.  | [L4022](../WorkSpace.html#L4022) |
| wsDecodeSqlValue | Conserva los textos literales aunque coincidan con un código; solo traduce referencias de expresiones, nunca convierte contenido de usuario en UID.  | [L4031](../WorkSpace.html#L4031) |
| wsAssignCodes | Asigna códigos públicos únicos a los registros que todavía no los tienen. Entradas: records, previous, config.  | [L4033](../WorkSpace.html#L4033) |
| wsTransaction | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: changes, config, sessions, .  | [L4060](../WorkSpace.html#L4060) |
| rowsReq.onsuccess | Resuelve una parte acotada de la operación de su módulo (rowsReq.onsuccess).  | [L4068](../WorkSpace.html#L4068) |
| cfgReq.onsuccess | Resuelve una parte acotada de la operación de su módulo (cfgReq.onsuccess).  | [L4070](../WorkSpace.html#L4070) |
| tx.oncomplete-3 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete).  | [L4099](../WorkSpace.html#L4099) |
| tx.onerror-5 | Resuelve una parte acotada de la operación de su módulo (tx.onerror).  | [L4103](../WorkSpace.html#L4103) |
| tx.onabort-4 | Resuelve una parte acotada de la operación de su módulo (tx.onabort).  | [L4104](../WorkSpace.html#L4104) |
| wsReadPlanState | Lee registros y configuración persistida en la misma transacción para distinguir la base validada de preferencias aún no guardadas de la interfaz.  | [L4108](../WorkSpace.html#L4108) |
| prepareElement | Prepara un elemento y valida sus campos antes de escribirlo. Entradas: item, old, .  | [L4110](../WorkSpace.html#L4110) |
| kindSelect.onchange | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange).  | [L4189](../WorkSpace.html#L4189) |
| sqlFields | Reutiliza las rutas del editor visual y expone las estructuras editables sin permitir cambiar identidades.  | [L4276](../WorkSpace.html#L4276) |
| sqlLiteral | Evalúa valores constantes de INSERT; impide convertir silenciosamente una referencia a columna en NULL.  | [L4278](../WorkSpace.html#L4278) |
| sqlCreate | Construye un registro nuevo con valores tipados, claves generadas y las mismas rutas y validadores del editor.  | [L4283](../WorkSpace.html#L4283) |
| sqlSchema | Publica el contrato vigente para el editor y el contexto de IA, sin datos de usuario ni credenciales.  | [L4307](../WorkSpace.html#L4307) |
| publicTemplate | Resuelve una sección por su código público, nombre inequívoco o referencia compatible de una versión anterior.  | [L4315](../WorkSpace.html#L4315) |
| publicField | Obtiene el catálogo de un campo a partir de su código o su asociación técnica, sin publicar esa asociación.  | [L4317](../WorkSpace.html#L4317) |
| publicColumn | Elige el código de catálogo para campos opacos y conserva los nombres canónicos legibles de los campos históricos.  | [L4319](../WorkSpace.html#L4319) |
| publicDefinitionValues | Proyecta solo las propiedades del editor, sin data.definition, catalogUid ni la clave de almacenamiento.  | [L4321](../WorkSpace.html#L4321) |
| normalizePublicDefinitionValue | Traduce referencias públicas al guardar, manteniendo las identidades existentes y comprobando ambigüedades.  | [L4323](../WorkSpace.html#L4323) |
| publicSqlView | Produce una vista de lectura de registros sin exponer almacenamiento interno ni cambiar sus datos persistidos.  | [L4329](../WorkSpace.html#L4329) |
| wsRefreshSectionCounts | Indexa una vez los elementos y cuenta definiciones aplicables, incluidos archivados.  | [L4344](../WorkSpace.html#L4344) |
| wsFieldPicker | Solo construye los formularios elegidos y retira su efecto al quitarlos.  | [L4360](../WorkSpace.html#L4360) |
| wsDisplayFields | Resuelve una parte acotada de la operación de su módulo (wsDisplayFields).  | [L4376](../WorkSpace.html#L4376) |
| wsRecordFields | Obtiene los campos visibles o editables del tipo de registro actual. Entradas: context.  | [L4382](../WorkSpace.html#L4382) |
| wsValue | Lee un campo del registro según su ruta y tipo. Entradas: r, f.  | [L4405](../WorkSpace.html#L4405) |
| wsSet | Asigna un campo usando el adaptador del tipo de registro. Entradas: r, f, v.  | [L4411](../WorkSpace.html#L4411) |
| wsRows | Obtiene los elementos o definiciones de la sección y tipo activos.  | [L4418](../WorkSpace.html#L4418) |
| wsOptions | Resuelve opciones declaradas o derivadas de una clasificación. Entradas: f, id.  | [L4435](../WorkSpace.html#L4435) |
| wsRelationName | Obtiene el nombre visible de un registro relacionado. Entradas: r.  | [L4439](../WorkSpace.html#L4439) |
| wsRelationText | Construye el texto usado para buscar una relación. Entradas: r.  | [L4446](../WorkSpace.html#L4446) |
| wsRelationPicker | Construye el buscador visual de relaciones sin exigir identidades técnicas. Entradas: label, initial, .  | [L4455](../WorkSpace.html#L4455) |
| storeSelection | Resuelve una parte acotada de la operación de su módulo (storeSelection).  | [L4471](../WorkSpace.html#L4471) |
| draw-2 | Actualiza la presentación del módulo desde sus datos locales.  | [L4476](../WorkSpace.html#L4476) |
| host.wsSetSelection | Resuelve una parte acotada de la operación de su módulo (host.wsSetSelection). Entradas: values, reset.  | [L4525](../WorkSpace.html#L4525) |
| fold.ontoggle | Resuelve una parte acotada de la operación de su módulo (fold.ontoggle).  | [L4537](../WorkSpace.html#L4537) |
| wsDataExpression | Representa datos literales como expresiones del dialecto SQL interno. Entradas: value.  | [L4541](../WorkSpace.html#L4541) |
| wsReadableValue | Presenta listas y propiedades como texto legible, sin exigir editar JSON. Entradas: value.  | [L4547](../WorkSpace.html#L4547) |
| wsStructuredEditor | Construye controles visuales recursivos para listas, propiedades y valores tipados. Entradas: host, initial, onChange, name, rootType.  | [L4555](../WorkSpace.html#L4555) |
| changed-2 | Publica el valor validado del editor visual a su borrador.  | [L4559](../WorkSpace.html#L4559) |
| part | Construye un valor o fragmento del editor recursivo y su lectura tipada. Entradas: container, current, label, depth, fixedType.  | [L4560](../WorkSpace.html#L4560) |
| paint | Reconstruye los controles del borrador actual sin escribir en la base. Entradas: next.  | [L4567](../WorkSpace.html#L4567) |
| getter | Resuelve valores o coincidencias para la operación actual (getter).  | [L4570](../WorkSpace.html#L4570) |
| getter-2 | Resuelve valores o coincidencias para la operación actual (getter).  | [L4573](../WorkSpace.html#L4573) |
| append | Agrega un control de valor o propiedad al grupo visual correspondiente. Entradas: key, item.  | [L4574](../WorkSpace.html#L4574) |
| getter-3 | Resuelve valores o coincidencias para la operación actual (getter).  | [L4587](../WorkSpace.html#L4587) |
| getter-4 | Resuelve valores o coincidencias para la operación actual (getter).  | [L4588](../WorkSpace.html#L4588) |
| getter-5 | Resuelve valores o coincidencias para la operación actual (getter).  | [L4593](../WorkSpace.html#L4593) |
| type.onchange | Resuelve una parte acotada de la operación de su módulo (type.onchange).  | [L4596](../WorkSpace.html#L4596) |
| draw-3 | Actualiza la presentación del módulo desde sus datos locales.  | [L4599](../WorkSpace.html#L4599) |
| host.wsGetValue | Resuelve una parte acotada de la operación de su módulo (host.wsGetValue).  | [L4601](../WorkSpace.html#L4601) |
| host.wsSetValue | Resuelve una parte acotada de la operación de su módulo (host.wsSetValue). Entradas: v.  | [L4602](../WorkSpace.html#L4602) |
| wsControl | Construye el control visual adecuado para el tipo de campo. Entradas: f, value, id, blank.  | [L4605](../WorkSpace.html#L4605) |
| wsReadControl | Lee y valida el valor tipado de un control visual. Entradas: node, f.  | [L4705](../WorkSpace.html#L4705) |
| wsReadInputs | Aplica los valores de los controles al borrador del registro. Entradas: host, item, fields.  | [L4741](../WorkSpace.html#L4741) |
| ownRelationId | Resuelve una parte acotada de la operación de su módulo (ownRelationId).  | [L4771](../WorkSpace.html#L4771) |
| change | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values.  | [L4775](../WorkSpace.html#L4775) |
| change-2 | Resuelve una parte acotada de la operación de su módulo (change). Entradas: values.  | [L4780](../WorkSpace.html#L4780) |
| wsRelationRows | Recupera los registros que pueden mostrarse como relaciones.  | [L4799](../WorkSpace.html#L4799) |
| wsDrawRelations | Actualiza los controles visuales de relaciones del editor.  | [L4806](../WorkSpace.html#L4806) |
| wsValidateRelations | Rechaza relaciones propias y ciclos de parentesco. Entradas: item, rows.  | [L4813](../WorkSpace.html#L4813) |
| wsReviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsReviewButton.onclick).  | [L4844](../WorkSpace.html#L4844) |
| openWsElement-3 | Conecta una acción con su editor o recorrido de navegación (openWsElement). Entradas: element.  | [L4862](../WorkSpace.html#L4862) |
| updateFieldChoices | Sincroniza el estado y los controles de la operación actual (updateFieldChoices).  | [L4949](../WorkSpace.html#L4949) |
| evento-newTask-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick).  | [L5019](../WorkSpace.html#L5019) |
| evento-wsElementCancel-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick).  | [L5028](../WorkSpace.html#L5028) |
| evento-wsElementForm-onsubmit-2 | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). Entradas: e.  | [L5032](../WorkSpace.html#L5032) |
| syncDefinitionAdapters | Actualiza adaptadores de secciones y campos desde las definiciones validadas. Entradas: config.  | [L5157](../WorkSpace.html#L5157) |
| applyQuickEdit-2 | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). Entradas: task, field, value.  | [L5213](../WorkSpace.html#L5213) |
| wsText | Obtiene la representación breve de un valor para tablas y filtros. Entradas: v, f.  | [L5325](../WorkSpace.html#L5325) |
| wsRelatedRecordLink | Construye un enlace accesible al registro relacionado. Entradas: record, label.  | [L5338](../WorkSpace.html#L5338) |
| wsRenderValue | Presenta un campo respetando tipo, formato y referencias disponibles. Entradas: host, r, f.  | [L5345](../WorkSpace.html#L5345) |
| name | Genera una representación estable y legible del dato (name). Entradas: value.  | [L5351](../WorkSpace.html#L5351) |
| wsChangeCycle | Calcula el cambio de ciclo y conserva las propiedades que no se editan. Entradas: old, target, .  | [L5398](../WorkSpace.html#L5398) |
| wsSyncAutomaticCycles | Actualiza ciclos locales solo en los registros configurados para ese comportamiento.  | [L5413](../WorkSpace.html#L5413) |
| wsDeadlineField | Resuelve una parte acotada de la operación de su módulo (wsDeadlineField). Entradas: id.  | [L5428](../WorkSpace.html#L5428) |
| wsDeadlineTimestamp | Resuelve fecha, hora y zona de un vencimiento. Entradas: value, type.  | [L5434](../WorkSpace.html#L5434) |
| wsTemporalState | Clasifica el estado temporal de un elemento para vistas y filtros. Entradas: record, now.  | [L5449](../WorkSpace.html#L5449) |
| taskDueAlerts-2 | Calcula avisos de vencimiento sin modificar los elementos. Entradas: records, now.  | [L5476](../WorkSpace.html#L5476) |
| matchesDueFilter-2 | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). Entradas: record, value, now.  | [L5486](../WorkSpace.html#L5486) |
| wsMatchesBaseView | Aplica los filtros principales de la sección a un elemento. Entradas: record.  | [L5491](../WorkSpace.html#L5491) |
| publishTaskAlerts-2 | Anuncia los avisos que corresponden a los registros consultados. Entradas: records, now.  | [L5505](../WorkSpace.html#L5505) |
| wsUpdateDueFilterCounts | Actualiza los contadores de vencimiento con los mismos filtros de la tabla. Entradas: records, now.  | [L5533](../WorkSpace.html#L5533) |
| upgradeOperationalDefinitions | Resuelve una parte acotada de la operación de su módulo (upgradeOperationalDefinitions). Entradas: config.  | [L5551](../WorkSpace.html#L5551) |
| wsNormalizeFilterAliases | Interpreta o adapta datos conservando los límites del motor (wsNormalizeFilterAliases). Entradas: fields, filters.  | [L5561](../WorkSpace.html#L5561) |
| wsBulkFields | Resuelve una parte acotada de la operación de su módulo (wsBulkFields).  | [L5579](../WorkSpace.html#L5579) |
| wsBuildBulkField | Construye un control tipado para una modificación por lote. Entradas: field, templateId.  | [L5586](../WorkSpace.html#L5586) |
| showHint | Construye o actualiza los controles y la representación visible (showHint). Entradas: text.  | [L5599](../WorkSpace.html#L5599) |
| reset | Resuelve una parte acotada de la operación de su módulo (reset).  | [L5601](../WorkSpace.html#L5601) |
| wsReadBulkField | Interpreta la opción elegida sin confundir no cambiar, cero, falso y vacío. Entradas: wrap, field.  | [L5628](../WorkSpace.html#L5628) |
| wsRefreshTransfer | Actualiza destinos y opciones de copia o movimiento.  | [L5657](../WorkSpace.html#L5657) |
| wsSourceKeys | Resuelve una parte acotada de la operación de su módulo (wsSourceKeys). Entradas: data.  | [L5668](../WorkSpace.html#L5668) |
| visit-2 | Resuelve una parte acotada de la operación de su módulo (visit). Entradas: n.  | [L5670](../WorkSpace.html#L5670) |
| wsCheckDestinationRule | Comprueba compatibilidad entre la regla y la sección de destino. Entradas: data, template.  | [L5683](../WorkSpace.html#L5683) |
| wsNextFieldKey | Genera una clave de campo que no colisiona con las existentes. Entradas: pkg, base.  | [L5688](../WorkSpace.html#L5688) |
| wsTransferSelection | Prepara copias o movimientos del conjunto seleccionado conservando referencias. Entradas: mode, targetId, explicitRows.  | [L5694](../WorkSpace.html#L5694) |
| wsTransferAction | Resuelve una parte acotada de la operación de su módulo (wsTransferAction). Entradas: mode, target.  | [L5778](../WorkSpace.html#L5778) |
| wsFilterData | Obtiene el valor de un campo para los filtros universales.  | [L5790](../WorkSpace.html#L5790) |
| wsMatchesFilters | Evalúa las condiciones de filtro configuradas para la vista. Entradas: r.  | [L5794](../WorkSpace.html#L5794) |
| syncTemplateControls-2 | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). Entradas: force.  | [L5816](../WorkSpace.html#L5816) |
| check.onchange-2 | Comprueba condiciones y datos antes de continuar (check.onchange).  | [L5879](../WorkSpace.html#L5879) |
| x.onchange-2 | Resuelve una parte acotada de la operación de su módulo (x.onchange).  | [L5893](../WorkSpace.html#L5893) |
| update | Actualiza el registro elegido conservando identidad e historial.  | [L5946](../WorkSpace.html#L5946) |
| captureCurrentView-2 | Captura columnas, filtros y orden de la vista actual.  | [L5970](../WorkSpace.html#L5970) |
| restoreTemplateView-2 | Recupera la vista guardada de la sección. Entradas: id.  | [L5979](../WorkSpace.html#L5979) |
| evento-clearFilters-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick).  | [L6002](../WorkSpace.html#L6002) |
| wsAppendRecordContent | Agrega el contenido del registro a su presentación detallada. Entradas: host, record, fields.  | [L6035](../WorkSpace.html#L6035) |
| wsUpdateEditorPreview | Actualiza la vista previa del borrador sin guardarlo.  | [L6087](../WorkSpace.html#L6087) |
| wsPreviewButton.onclick | Resuelve una parte acotada de la operación de su módulo (wsPreviewButton.onclick).  | [L6100](../WorkSpace.html#L6100) |
| wsDetail | Construye el detalle de un registro con sus campos e historial. Entradas: r, fields, key.  | [L6109](../WorkSpace.html#L6109) |
| wsMoveRecord | Prepara y valida el movimiento de un registro a otra sección. Entradas: key, direction.  | [L6178](../WorkSpace.html#L6178) |
| getKey | Resuelve valores o coincidencias para la operación actual (getKey). Entradas: record.  | [L6182](../WorkSpace.html#L6182) |
| render-2 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección.  | [L6213](../WorkSpace.html#L6213) |
| moveUp.onclick | Resuelve una parte acotada de la operación de su módulo (moveUp.onclick).  | [L6341](../WorkSpace.html#L6341) |
| moveDown.onclick | Resuelve una parte acotada de la operación de su módulo (moveDown.onclick).  | [L6342](../WorkSpace.html#L6342) |
| evento-taskList-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). Entradas: e.  | [L6363](../WorkSpace.html#L6363) |
| evento-applyBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick).  | [L6435](../WorkSpace.html#L6435) |
| wsArchive | Archiva o restaura un registro y mantiene su historial. Entradas: restore.  | [L6482](../WorkSpace.html#L6482) |
| evento-archiveBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick).  | [L6516](../WorkSpace.html#L6516) |
| evento-restoreBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick).  | [L6517](../WorkSpace.html#L6517) |
| evento-deleteBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick).  | [L6520](../WorkSpace.html#L6520) |
| wsRefreshCycleChoices | Sincroniza el estado y los controles de la operación actual (wsRefreshCycleChoices).  | [L6556](../WorkSpace.html#L6556) |
| evento-migrateBulk-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick).  | [L6569](../WorkSpace.html#L6569) |
| wsLabeled | Asocia un texto visible con su control de formulario. Entradas: host, label, node.  | [L6583](../WorkSpace.html#L6583) |
| wsSelect | Construye una lista de opciones con el valor seleccionado. Entradas: choices, value.  | [L6590](../WorkSpace.html#L6590) |
| wsExpressionEditor | Edita expresiones declarativas mediante tablas y controles visuales. Entradas: host, initial, onChange, fields, label.  | [L6601](../WorkSpace.html#L6601) |
| ruleChoices | Resuelve una parte acotada de la operación de su módulo (ruleChoices).  | [L6612](../WorkSpace.html#L6612) |
| publish | Propaga el borrador visual y vuelve a dibujar su representación.  | [L6613](../WorkSpace.html#L6613) |
| rowFor | Construye una fila con encabezado, valor y acciones para una expresión. Entradas: name, depth.  | [L6615](../WorkSpace.html#L6615) |
| addExpression | Agrega recursivamente una expresión y sus argumentos al editor visual. Entradas: x, replace, name, depth.  | [L6620](../WorkSpace.html#L6620) |
| own-2 | Resuelve una parte acotada de la operación de su módulo (own). Entradas: key.  | [L6624](../WorkSpace.html#L6624) |
| set | Resuelve una parte acotada de la operación de su módulo (set). Entradas: next.  | [L6628](../WorkSpace.html#L6628) |
| modeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (modeSelect.onchange).  | [L6629](../WorkSpace.html#L6629) |
| mutate | Resuelve una parte acotada de la operación de su módulo (mutate). Entradas: fn.  | [L6636](../WorkSpace.html#L6636) |
| op.onchange | Resuelve una parte acotada de la operación de su módulo (op.onchange).  | [L6653](../WorkSpace.html#L6653) |
| select.onchange | Resuelve una parte acotada de la operación de su módulo (select.onchange).  | [L6660](../WorkSpace.html#L6660) |
| input.onchange | Resuelve una parte acotada de la operación de su módulo (input.onchange).  | [L6662](../WorkSpace.html#L6662) |
| select.onchange-2 | Resuelve una parte acotada de la operación de su módulo (select.onchange).  | [L6666](../WorkSpace.html#L6666) |
| select.onchange-3 | Resuelve una parte acotada de la operación de su módulo (select.onchange).  | [L6668](../WorkSpace.html#L6668) |
| select.onchange-4 | Resuelve una parte acotada de la operación de su módulo (select.onchange).  | [L6671](../WorkSpace.html#L6671) |
| keyInput.onchange | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange).  | [L6675](../WorkSpace.html#L6675) |
| keyInput.onchange-2 | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange).  | [L6684](../WorkSpace.html#L6684) |
| typeSelect.onchange | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange).  | [L6696](../WorkSpace.html#L6696) |
| commit | Confirma los valores de los controles en el borrador, sin guardado implícito.  | [L6701](../WorkSpace.html#L6701) |
| typeSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange).  | [L6702](../WorkSpace.html#L6702) |
| cells.value.lastElementChild.onchange | Resuelve una parte acotada de la operación de su módulo (cells.value.lastElementChild.onchange).  | [L6707](../WorkSpace.html#L6707) |
| paint-2 | Reconstruye los controles del borrador actual sin escribir en la base.  | [L6712](../WorkSpace.html#L6712) |
| wsSqlQuoteText | Escapa un literal de texto del SQL interno. Entradas: value.  | [L6717](../WorkSpace.html#L6717) |
| wsSqlQuoteName | Escapa un nombre de campo del SQL interno. Entradas: value.  | [L6721](../WorkSpace.html#L6721) |
| wsSqlFieldName | Resuelve una etiqueta visible de campo sin introducir ambigüedad. Entradas: key, fields.  | [L6725](../WorkSpace.html#L6725) |
| wsSqlTemplateName | Obtiene el nombre inequívoco de una sección para mostrar SQL. Entradas: id.  | [L6733](../WorkSpace.html#L6733) |
| wsSqlRuleName | Obtiene el nombre inequívoco de una regla para mostrar SQL. Entradas: id.  | [L6738](../WorkSpace.html#L6738) |
| wsSqlSnake | Resuelve una parte acotada de la operación de su módulo (wsSqlSnake). Entradas: name.  | [L6745](../WorkSpace.html#L6745) |
| wsSqlFormatExpr | Representa una expresión declarativa mediante el dialecto SQL interno. Entradas: x, fields.  | [L6749](../WorkSpace.html#L6749) |
| v-2 | Resuelve una parte acotada de la operación de su módulo (v). Entradas: i.  | [L6771](../WorkSpace.html#L6771) |
| wsSqlFormatRule | Genera SQL a partir de la configuración visual de una regla. Entradas: draft, fields.  | [L6789](../WorkSpace.html#L6789) |
| wsSqlTokenize | Divide SQL en tokens con posición para informar errores de sintaxis. Entradas: source.  | [L6819](../WorkSpace.html#L6819) |
| push | Resuelve una parte acotada de la operación de su módulo (push). Entradas: type, value, startLine, startCol.  | [L6822](../WorkSpace.html#L6822) |
| wsSqlParse | Interpreta el dialecto SQL de reglas y produce una definición validable. Entradas: source, base, fields, sandbox.  | [L6851](../WorkSpace.html#L6851) |
| peek | Resuelve una parte acotada de la operación de su módulo (peek). Entradas: v.  | [L6854](../WorkSpace.html#L6854) |
| take | Resuelve una parte acotada de la operación de su módulo (take).  | [L6855](../WorkSpace.html#L6855) |
| fail | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message, t.  | [L6856](../WorkSpace.html#L6856) |
| need | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v.  | [L6857](../WorkSpace.html#L6857) |
| maybe | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v.  | [L6858](../WorkSpace.html#L6858) |
| collectBaseFields | Resuelve una parte acotada de la operación de su módulo (collectBaseFields). Entradas: node.  | [L6860](../WorkSpace.html#L6860) |
| resolveTemplate | Resuelve una parte acotada de la operación de su módulo (resolveTemplate). Entradas: name, t.  | [L6862](../WorkSpace.html#L6862) |
| resolveRule | Resuelve una parte acotada de la operación de su módulo (resolveRule). Entradas: name, t.  | [L6863](../WorkSpace.html#L6863) |
| resolveTargetField | Resuelve una parte acotada de la operación de su módulo (resolveTargetField). Entradas: name, templateId, t.  | [L6864](../WorkSpace.html#L6864) |
| resolveField | Resuelve una parte acotada de la operación de su módulo (resolveField). Entradas: name, t.  | [L6865](../WorkSpace.html#L6865) |
| primary | Resuelve una parte acotada de la operación de su módulo (primary).  | [L6874](../WorkSpace.html#L6874) |
| call | Resuelve una parte acotada de la operación de su módulo (call). Entradas: name, args, t.  | [L6921](../WorkSpace.html#L6921) |
| expr | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: min.  | [L6956](../WorkSpace.html#L6956) |
| drawUniversalRule | Construye el editor visual de reglas y su representación SQL de desarrollo. Entradas: host, draft, id.  | [L7026](../WorkSpace.html#L7026) |
| refreshSqlView | Sincroniza el estado y los controles de la operación actual (refreshSqlView).  | [L7033](../WorkSpace.html#L7033) |
| cb.onchange-2 | Resuelve una parte acotada de la operación de su módulo (cb.onchange).  | [L7059](../WorkSpace.html#L7059) |
| cb.onchange-3 | Resuelve una parte acotada de la operación de su módulo (cb.onchange).  | [L7086](../WorkSpace.html#L7086) |
| conditionParts | Resuelve una parte acotada de la operación de su módulo (conditionParts).  | [L7106](../WorkSpace.html#L7106) |
| simpleAtom | Resuelve una parte acotada de la operación de su módulo (simpleAtom). Entradas: c.  | [L7115](../WorkSpace.html#L7115) |
| renderConditions | Construye o actualiza los controles y la representación visible (renderConditions).  | [L7124](../WorkSpace.html#L7124) |
| commit-2 | Confirma los valores de los controles en el borrador, sin guardado implícito.  | [L7150](../WorkSpace.html#L7150) |
| drawRows | Construye o actualiza los controles y la representación visible (drawRows).  | [L7152](../WorkSpace.html#L7152) |
| op.onchange-2 | Resuelve una parte acotada de la operación de su módulo (op.onchange).  | [L7156](../WorkSpace.html#L7156) |
| field.onchange | Resuelve una parte acotada de la operación de su módulo (field.onchange).  | [L7160](../WorkSpace.html#L7160) |
| type.onchange-2 | Resuelve una parte acotada de la operación de su módulo (type.onchange).  | [L7167](../WorkSpace.html#L7167) |
| valueSelect.onchange | Resuelve una parte acotada de la operación de su módulo (valueSelect.onchange).  | [L7171](../WorkSpace.html#L7171) |
| input.onchange-2 | Resuelve una parte acotada de la operación de su módulo (input.onchange).  | [L7175](../WorkSpace.html#L7175) |
| joinSelect.onchange | Resuelve una parte acotada de la operación de su módulo (joinSelect.onchange).  | [L7181](../WorkSpace.html#L7181) |
| renderConditionAdvanced | Construye o actualiza los controles y la representación visible (renderConditionAdvanced).  | [L7193](../WorkSpace.html#L7193) |
| renderActions | Construye o actualiza los controles y la representación visible (renderActions).  | [L7207](../WorkSpace.html#L7207) |
| type.onchange-3 | Resuelve una parte acotada de la operación de su módulo (type.onchange).  | [L7218](../WorkSpace.html#L7218) |
| templateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (templateSelect.onchange).  | [L7222](../WorkSpace.html#L7222) |
| matchSelect.onchange | Resuelve valores o coincidencias para la operación actual (matchSelect.onchange).  | [L7226](../WorkSpace.html#L7226) |
| fieldChoice.onchange | Resuelve una parte acotada de la operación de su módulo (fieldChoice.onchange).  | [L7235](../WorkSpace.html#L7235) |
| target.onchange | Resuelve una parte acotada de la operación de su módulo (target.onchange).  | [L7243](../WorkSpace.html#L7243) |
| renderInputs | Construye o actualiza los controles y la representación visible (renderInputs).  | [L7272](../WorkSpace.html#L7272) |
| key.onchange | Resuelve una parte acotada de la operación de su módulo (key.onchange).  | [L7277](../WorkSpace.html#L7277) |
| label.onchange | Genera una representación estable y legible del dato (label.onchange).  | [L7278](../WorkSpace.html#L7278) |
| typeChoice.onchange | Resuelve una parte acotada de la operación de su módulo (typeChoice.onchange).  | [L7279](../WorkSpace.html#L7279) |
| required.onchange | Resuelve una parte acotada de la operación de su módulo (required.onchange).  | [L7280](../WorkSpace.html#L7280) |
| renderParameters | Construye o actualiza los controles y la representación visible (renderParameters).  | [L7286](../WorkSpace.html#L7286) |
| input.onchange-3 | Resuelve una parte acotada de la operación de su módulo (input.onchange).  | [L7292](../WorkSpace.html#L7292) |
| renderOutput | Construye o actualiza los controles y la representación visible (renderOutput).  | [L7306](../WorkSpace.html#L7306) |
| renderDependencies | Construye o actualiza los controles y la representación visible (renderDependencies).  | [L7316](../WorkSpace.html#L7316) |
| select.onchange-5 | Resuelve una parte acotada de la operación de su módulo (select.onchange).  | [L7321](../WorkSpace.html#L7321) |
| drawTemplateFields | Construye el editor visual de campos de una sección. Entradas: host, draft.  | [L7380](../WorkSpace.html#L7380) |
| draw-4 | Actualiza la presentación del módulo desde sus datos locales.  | [L7401](../WorkSpace.html#L7401) |
| name.oninput | Genera una representación estable y legible del dato (name.oninput).  | [L7409](../WorkSpace.html#L7409) |
| type.onchange-4 | Resuelve una parte acotada de la operación de su módulo (type.onchange).  | [L7426](../WorkSpace.html#L7426) |
| role.onchange | Resuelve una parte acotada de la operación de su módulo (role.onchange).  | [L7438](../WorkSpace.html#L7438) |
| required.onchange-2 | Resuelve una parte acotada de la operación de su módulo (required.onchange).  | [L7448](../WorkSpace.html#L7448) |
| inTable.onchange | Resuelve una parte acotada de la operación de su módulo (inTable.onchange).  | [L7456](../WorkSpace.html#L7456) |
| show.onchange | Construye o actualiza los controles y la representación visible (show.onchange).  | [L7475](../WorkSpace.html#L7475) |
| options.onchange | Resuelve una parte acotada de la operación de su módulo (options.onchange).  | [L7487](../WorkSpace.html#L7487) |
| classification.onchange | Resuelve una parte acotada de la operación de su módulo (classification.onchange).  | [L7498](../WorkSpace.html#L7498) |
| checkbox.onchange | Comprueba condiciones y datos antes de continuar (checkbox.onchange).  | [L7583](../WorkSpace.html#L7583) |
| cb.onchange-4 | Resuelve una parte acotada de la operación de su módulo (cb.onchange).  | [L7614](../WorkSpace.html#L7614) |
| drawAdmin-2 | Construye o actualiza los controles y la representación visible (drawAdmin).  | [L7623](../WorkSpace.html#L7623) |
| evento-adminCreate-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick).  | [L7674](../WorkSpace.html#L7674) |
| evento-adminRename-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick).  | [L7679](../WorkSpace.html#L7679) |
| wsDownload | Prepara una descarga portable de Workspace. Entradas: data, name.  | [L7689](../WorkSpace.html#L7689) |
| buildBackupData-2 | Construye el backup portable con estructura, elementos, configuración e historial.  | [L7702](../WorkSpace.html#L7702) |
| updateExportScopeHelp | Sincroniza el estado y los controles de la operación actual (updateExportScopeHelp).  | [L7766](../WorkSpace.html#L7766) |
| wsRuleDependencies | Resuelve las dependencias transitivas de las reglas elegidas. Entradas: r.  | [L7779](../WorkSpace.html#L7779) |
| walk | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x.  | [L7782](../WorkSpace.html#L7782) |
| wsValidateRulePackage | Comprueba estructura y referencias de un paquete de reglas. Entradas: incoming, current.  | [L7791](../WorkSpace.html#L7791) |
| wsRuleExport | Exporta reglas seleccionadas junto con sus dependencias necesarias. Entradas: selectedOnly.  | [L7816](../WorkSpace.html#L7816) |
| wsExport | Construye una exportación según el alcance elegido. Entradas: scope.  | [L7832](../WorkSpace.html#L7832) |
| walk-2 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: x.  | [L7881](../WorkSpace.html#L7881) |
| wsDownloadText | Prepara una descarga de texto con nombre y tipo explícitos. Entradas: content, name, mime.  | [L7933](../WorkSpace.html#L7933) |
| wsExchangeRows | Obtiene los registros incluidos en el alcance de intercambio. Entradas: rows.  | [L7939](../WorkSpace.html#L7939) |
| wsExchangeText | Representa registros como CSV o Markdown. Entradas: rows, format.  | [L7946](../WorkSpace.html#L7946) |
| value | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v.  | [L7949](../WorkSpace.html#L7949) |
| quote | Resuelve una parte acotada de la operación de su módulo (quote). Entradas: v.  | [L7951](../WorkSpace.html#L7951) |
| fillCalendarEditor | Sincroniza el estado y los controles de la operación actual (fillCalendarEditor).  | [L8007](../WorkSpace.html#L8007) |
| importFile.onchange | Resuelve una parte acotada de la operación de su módulo (importFile.onchange).  | [L8027](../WorkSpace.html#L8027) |
| evento-openWorkspaceDefinitions-onclick | Resuelve una parte acotada de la operación de su módulo (evento-openWorkspaceDefinitions-onclick).  | [L8046](../WorkSpace.html#L8046) |
| evento-exportTemplatePackage-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick).  | [L8057](../WorkSpace.html#L8057) |
| prepareLegacyImportedConfig | Adapta el catálogo anterior durante una importación explícita. Entradas: next, records.  | [L8068](../WorkSpace.html#L8068) |
| add | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value.  | [L8084](../WorkSpace.html#L8084) |
| wsSafeImportTree | Rechaza propiedades peligrosas y estructuras excesivas antes de importar. Entradas: x, depth.  | [L8100](../WorkSpace.html#L8100) |
| validatePortableSettings | Valida las preferencias que pueden trasladarse con un paquete. Entradas: settings.  | [L8110](../WorkSpace.html#L8110) |
| portableSettings | Extrae únicamente las preferencias permitidas para compartir. Entradas: config.  | [L8141](../WorkSpace.html#L8141) |
| showWorkspaceImport | Presenta la revisión de la importación antes de confirmar su escritura. Entradas: data, controls, preview, status.  | [L8148](../WorkSpace.html#L8148) |
| updateImportModeHelp | Sincroniza el estado y los controles de la operación actual (updateImportModeHelp).  | [L8233](../WorkSpace.html#L8233) |
| drawMergePreview | Construye o actualiza los controles y la representación visible (drawMergePreview).  | [L8259](../WorkSpace.html#L8259) |
| pageDraw | Resuelve una parte acotada de la operación de su módulo (pageDraw).  | [L8271](../WorkSpace.html#L8271) |
| b.onclick-3 | Resuelve una parte acotada de la operación de su módulo (b.onclick).  | [L8274](../WorkSpace.html#L8274) |
| remap | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: x.  | [L8327](../WorkSpace.html#L8327) |
| downloadBackup-2 | Prepara una copia descargable sin afirmar que se confirmó una escritura local.  | [L8443](../WorkSpace.html#L8443) |
| validateImport-2 | Valida el formato de entrada antes de ofrecer su restauración. Entradas: data.  | [L8450](../WorkSpace.html#L8450) |
| evento-importJson-onchange-2 | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). Entradas: e.  | [L8459](../WorkSpace.html#L8459) |
| coerceImportField | Convierte valores de importación a los tipos declarados y explica la fila con error. Entradas: value, type, label, row.  | [L8490](../WorkSpace.html#L8490) |
| fail-2 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: message.  | [L8492](../WorkSpace.html#L8492) |
| switchMainView-2 | Alterna la sección principal y administra el foco de navegación. Entradas: view.  | [L8543](../WorkSpace.html#L8543) |
| applyWorkspaceSpace-2 | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). Entradas: moveFocus.  | [L8556](../WorkSpace.html#L8556) |
| kindSelect.onchange-2 | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange).  | [L8573](../WorkSpace.html#L8573) |
| loadConfig-2 | Recupera preferencias y aplica los valores compatibles con esta instalación.  | [L8578](../WorkSpace.html#L8578) |
| r.onsuccess-18 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L8581](../WorkSpace.html#L8581) |
| r.onerror-18 | Resuelve una parte acotada de la operación de su módulo (r.onerror).  | [L8582](../WorkSpace.html#L8582) |
| evento-saveDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick).  | [L8595](../WorkSpace.html#L8595) |
| evento-resetDefaultView-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick).  | [L8608](../WorkSpace.html#L8608) |
| restoreDefaultView-2 | Selecciona la vista inicial configurada.  | [L8624](../WorkSpace.html#L8624) |
| wsRuleNeedsPreviousValue | Resuelve una parte acotada de la operación de su módulo (wsRuleNeedsPreviousValue). Entradas: expression.  | [L8629](../WorkSpace.html#L8629) |
| updateRuleScopeHint | Sincroniza el estado y los controles de la operación actual (updateRuleScopeHint).  | [L8662](../WorkSpace.html#L8662) |
| refreshManualRules | Sincroniza el estado y los controles de la operación actual (refreshManualRules).  | [L8684](../WorkSpace.html#L8684) |
| wsExecutionLog.ontoggle | Resuelve una parte acotada de la operación de su módulo (wsExecutionLog.ontoggle).  | [L8807](../WorkSpace.html#L8807) |
| wsCheckFieldCompatibility | Comprueba la compatibilidad de un cambio de tipo con los valores existentes. Entradas: template, old, rows.  | [L8826](../WorkSpace.html#L8826) |
| wsPlanClassification | Prepara la reasignación de opciones de clasificación con revisión previa. Entradas: old, item, rows.  | [L8861](../WorkSpace.html#L8861) |
| convert | Resuelve una parte acotada de la operación de su módulo (convert). Entradas: v.  | [L8918](../WorkSpace.html#L8918) |
| el | Resuelve una parte acotada de la operación de su módulo (el). Entradas: id.  | [L8966](../WorkSpace.html#L8966) |
| fresh | Resuelve una parte acotada de la operación de su módulo (fresh).  | [L8969](../WorkSpace.html#L8969) |
| stamp | Resuelve una parte acotada de la operación de su módulo (stamp). Entradas: t.  | [L8971](../WorkSpace.html#L8971) |
| name-2 | Genera una representación estable y legible del dato (name). Entradas: d.  | [L8972](../WorkSpace.html#L8972) |
| say | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s.  | [L8973](../WorkSpace.html#L8973) |
| fail-3 | Resuelve una parte acotada de la operación de su módulo (fail).  | [L8974](../WorkSpace.html#L8974) |
| items | Resuelve una parte acotada de la operación de su módulo (items).  | [L8979](../WorkSpace.html#L8979) |
| menu | Resuelve una parte acotada de la operación de su módulo (menu).  | [L8987](../WorkSpace.html#L8987) |
| preview | Construye una vista previa sin escribir registros.  | [L8994](../WorkSpace.html#L8994) |
| historyList | Resuelve una parte acotada de la operación de su módulo (historyList).  | [L9000](../WorkSpace.html#L9000) |
| load | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: entry.  | [L9005](../WorkSpace.html#L9005) |
| persist | Prepara o persiste el cambio correspondiente con las validaciones del módulo (persist). Entradas: force.  | [L9013](../WorkSpace.html#L9013) |
| edit | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: e.  | [L9042](../WorkSpace.html#L9042) |
| scheduleDraft | Guarda tras una pausa breve y también durante escritura continua. | [L9043](../WorkSpace.html#L9043) |
| el-Open-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Open").onclick).  | [L9060](../WorkSpace.html#L9060) |
| el-New-.onclick | Resuelve una parte acotada de la operación de su módulo (el("New").onclick).  | [L9065](../WorkSpace.html#L9065) |
| list.onchange | Resuelve una parte acotada de la operación de su módulo (list.onchange).  | [L9066](../WorkSpace.html#L9066) |
| el-Save-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Save").onclick).  | [L9071](../WorkSpace.html#L9071) |
| el-History-.ontoggle | Resuelve una parte acotada de la operación de su módulo (el("History").ontoggle).  | [L9072](../WorkSpace.html#L9072) |
| el-Restore-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Restore").onclick).  | [L9074](../WorkSpace.html#L9074) |
| el-Copy-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Copy").onclick).  | [L9081](../WorkSpace.html#L9081) |
| el-Download-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Download").onclick).  | [L9086](../WorkSpace.html#L9086) |
| el-Remove-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Remove").onclick).  | [L9092](../WorkSpace.html#L9092) |
| dialog.oncancel | Resuelve una parte acotada de la operación de su módulo (dialog.oncancel). Entradas: e.  | [L9099](../WorkSpace.html#L9099) |
| el-Close-.onclick | Resuelve una parte acotada de la operación de su módulo (el("Close").onclick).  | [L9100](../WorkSpace.html#L9100) |
| dialog.onclose | Resuelve una parte acotada de la operación de su módulo (dialog.onclose).  | [L9101](../WorkSpace.html#L9101) |
| id | Resuelve una parte acotada de la operación de su módulo (id).  | [L9102](../WorkSpace.html#L9102) |
| globalThis.wsResultTable | Resuelve una parte acotada de la operación de su módulo (wsResultTable). Entradas: host, result.  | [L9119](../WorkSpace.html#L9119) |
| el-2 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text.  | [L9120](../WorkSpace.html#L9120) |
| value-2 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: v.  | [L9132](../WorkSpace.html#L9132) |
| draw-5 | Actualiza la presentación del módulo desde sus datos locales.  | [L9135](../WorkSpace.html#L9135) |
| b.onclick-4 | Resuelve una parte acotada de la operación de su módulo (b.onclick).  | [L9144](../WorkSpace.html#L9144) |
| b.onclick-5 | Resuelve una parte acotada de la operación de su módulo (b.onclick).  | [L9152](../WorkSpace.html#L9152) |
| search.oninput-2 | Resuelve una parte acotada de la operación de su módulo (search.oninput).  | [L9159](../WorkSpace.html#L9159) |
| chunks | Divide código o archivos en fragmentos para análisis acotado. Entradas: html.  | [L9186](../WorkSpace.html#L9186) |
| flush | Resuelve una parte acotada de la operación de su módulo (flush).  | [L9206](../WorkSpace.html#L9206) |
| load-2 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: signal.  | [L9220](../WorkSpace.html#L9220) |
| auditOwnSource | Excluye los bytes de dependencias incluidas y conserva las líneas para auditar el código propio sin enviar fuentes de terceros.  | [L9229](../WorkSpace.html#L9229) |
| report | Resuelve una parte acotada de la operación de su módulo (report). Entradas: value, source.  | [L9234](../WorkSpace.html#L9234) |
| clean | Resuelve una parte acotada de la operación de su módulo (clean). Entradas: v, n.  | [L9236](../WorkSpace.html#L9236) |
| markdown-2 | Resuelve una parte acotada de la operación de su módulo (markdown). Entradas: r.  | [L9243](../WorkSpace.html#L9243) |
| globalThis.wsIssueDraft | Resuelve una parte acotada de la operación de su módulo (wsIssueDraft). Entradas: title, body.  | [L9254](../WorkSpace.html#L9254) |
| run-2 | Ejecuta la regla o simulación preparada con sus límites de contexto. Entradas: sql, fixture.  | [L9265](../WorkSpace.html#L9265) |
| evaluate-3 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record.  | [L9276](../WorkSpace.html#L9276) |
| available | Resuelve una parte acotada de la operación de su módulo (available).  | [L9304](../WorkSpace.html#L9304) |
| database | Resuelve una parte acotada de la operación de su módulo (database).  | [L9306](../WorkSpace.html#L9306) |
| r.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (r.onupgradeneeded).  | [L9311](../WorkSpace.html#L9311) |
| r.onsuccess-19 | Resuelve una parte acotada de la operación de su módulo (r.onsuccess).  | [L9312](../WorkSpace.html#L9312) |
| r.onerror-19 | Resuelve una parte acotada de la operación de su módulo (r.onerror).  | [L9313](../WorkSpace.html#L9313) |
| r.onblocked | Resuelve una parte acotada de la operación de su módulo (r.onblocked).  | [L9314](../WorkSpace.html#L9314) |
| id-2 | Resuelve una parte acotada de la operación de su módulo (id). Entradas: slot.  | [L9318](../WorkSpace.html#L9318) |
| transaction | Resuelve una parte acotada de la operación de su módulo (transaction). Entradas: mode, fn.  | [L9320](../WorkSpace.html#L9320) |
| req.onsuccess-2 | Resuelve una parte acotada de la operación de su módulo (req.onsuccess).  | [L9325](../WorkSpace.html#L9325) |
| tx.oncomplete-4 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete).  | [L9327](../WorkSpace.html#L9327) |
| tx.onabort-5 | Resuelve una parte acotada de la operación de su módulo (tx.onabort).  | [L9328](../WorkSpace.html#L9328) |
| aad | Resuelve una parte acotada de la operación de su módulo (aad). Entradas: slot.  | [L9331](../WorkSpace.html#L9331) |
| save | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: slot, value.  | [L9332](../WorkSpace.html#L9332) |
| load-3 | Recupera los datos persistidos o la fuente autorizada de este módulo. Entradas: slot.  | [L9341](../WorkSpace.html#L9341) |
| remove | Elimina la preferencia o entrada explícitamente elegida en este módulo. Entradas: slot.  | [L9349](../WorkSpace.html#L9349) |
| countPrompt | Cuenta solo después del consentimiento y consulta el límite de Gemini. | [L9360](../WorkSpace.html#L9360) |
| emptyDefinitions | Resuelve una parte acotada de la operación de su módulo (emptyDefinitions).  | [L9385](../WorkSpace.html#L9385) |
| allowedSettings | Resuelve una parte acotada de la operación de su módulo (allowedSettings).  | [L9386](../WorkSpace.html#L9386) |
| catalog | Construye el catálogo autorizado de tipos, secciones, campos y registros.  | [L9391](../WorkSpace.html#L9391) |
| searchFields | Resuelve una parte acotada de la operación de su módulo (searchFields). Entradas: obj, prefix, out.  | [L9401](../WorkSpace.html#L9401) |
| context | Construye el contexto de trabajo que utilizará el planificador. Entradas: kind, ids, definitionIds.  | [L9428](../WorkSpace.html#L9428) |
| compactContext | Reduce el contexto conservando identidades, tipos y estructura autorizada. Entradas: ctx.  | [L9448](../WorkSpace.html#L9448) |
| describeSchema | Describe campos y formatos de las secciones sin enviar sus elementos.  | [L9472](../WorkSpace.html#L9472) |
| normalize-2 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value.  | [L9499](../WorkSpace.html#L9499) |
| repairProposal | Adapta formas compatibles de propuesta sin ampliar la selección autorizada. Entradas: input, context.  | [L9505](../WorkSpace.html#L9505) |
| compileSql | Interpreta las reglas SQL incluidas en una propuesta. Entradas: plan.  | [L9531](../WorkSpace.html#L9531) |
| settings | Resuelve una parte acotada de la operación de su módulo (settings). Entradas: next, patch.  | [L9566](../WorkSpace.html#L9566) |
| checkElement | Comprueba condiciones y datos antes de continuar (checkElement). Entradas: r, pkg, rows.  | [L9591](../WorkSpace.html#L9591) |
| prepare | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: plan, next, definitionChanges, permittedContext, maxOperations.  | [L9612](../WorkSpace.html#L9612) |
| evaluateExpression | Resuelve una parte acotada de la operación de su módulo (evaluateExpression). Entradas: expr, record.  | [L9672](../WorkSpace.html#L9672) |
| recordError | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordError). Entradas: e, source, where.  | [L9676](../WorkSpace.html#L9676) |
| evaluate-4 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, depth.  | [L9697](../WorkSpace.html#L9697) |
| find-2 | Busca una coincidencia en el conjunto local del módulo. Entradas: id.  | [L9741](../WorkSpace.html#L9741) |
| resolve | Resuelve una parte acotada de la operación de su módulo (resolve). Entradas: id.  | [L9742](../WorkSpace.html#L9742) |
| template | Resuelve una parte acotada de la operación de su módulo (template). Entradas: id.  | [L9743](../WorkSpace.html#L9743) |
| setValues | Resuelve una parte acotada de la operación de su módulo (setValues). Entradas: r, values.  | [L9744](../WorkSpace.html#L9744) |
| automatic | Resuelve una parte acotada de la operación de su módulo (automatic). Entradas: r, old, trigger.  | [L9752](../WorkSpace.html#L9752) |
| references | Resuelve una parte acotada de la operación de su módulo (references). Entradas: value.  | [L9880](../WorkSpace.html#L9880) |
| allowedSettingsFrom | Resuelve una parte acotada de la operación de su módulo (allowedSettingsFrom). Entradas: config.  | [L9930](../WorkSpace.html#L9930) |
| unchanged | Resuelve una parte acotada de la operación de su módulo (unchanged). Entradas: snapshot.  | [L9934](../WorkSpace.html#L9934) |
| query | Consulta registros o definiciones con los criterios del motor. Entradas: queries, permitted, simulationRows.  | [L9937](../WorkSpace.html#L9937) |
| evaluate-5 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: expr, record.  | [L9944](../WorkSpace.html#L9944) |
| attachDeviceKeys | Recupera y elimina claves recordadas sin una contraseña adicional; Guardar configuración conserva las nuevas.  | [L9981](../WorkSpace.html#L9981) |
| loadDeviceKey | Evita que una lectura tardía reemplace otra clave que se está editando.  | [L9985](../WorkSpace.html#L9985) |
| forgetDeviceKey | Elimina solo la clave del proveedor elegido y actualiza su estado sin contraseña adicional.  | [L9992](../WorkSpace.html#L9992) |
| resetDeviceKeyLoad | Invalida lecturas en curso cuando cambia la sesión o el proveedor.  | [L9998](../WorkSpace.html#L9998) |
| node | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text.  | [L10001](../WorkSpace.html#L10001) |
| scopedDefinitions | Reúne estructura, reglas globales y dependencias de las secciones autorizadas sin incorporar elementos ajenos.  | [L10002](../WorkSpace.html#L10002) |
| addDefinition | Incluye una definición y conserva sus dependencias sin duplicados ni ciclos.  | [L10007](../WorkSpace.html#L10007) |
| visit | Recorre referencias declarativas a otras definiciones, nunca consulta elementos de esas secciones.  | [L10009](../WorkSpace.html#L10009) |
| fields | Resuelve una parte acotada de la operación de su módulo (fields). Entradas: plan, extraFields.  | [L10093](../WorkSpace.html#L10093) |
| dataExpr | Resuelve una parte acotada de la operación de su módulo (dataExpr). Entradas: value.  | [L10104](../WorkSpace.html#L10104) |
| formatExpr | Genera una representación estable y legible del dato (formatExpr). Entradas: value, fs.  | [L10113](../WorkSpace.html#L10113) |
| pairs | Resuelve una parte acotada de la operación de su módulo (pairs). Entradas: values, fs, mode.  | [L10119](../WorkSpace.html#L10119) |
| hasLegacy | Resuelve una parte acotada de la operación de su módulo (hasLegacy). Entradas: x.  | [L10124](../WorkSpace.html#L10124) |
| format | Genera la representación SQL de la propuesta o expresión interna. Entradas: input.  | [L10128](../WorkSpace.html#L10128) |
| insert | Resuelve una parte acotada de la operación de su módulo (insert). Entradas: table, value.  | [L10131](../WorkSpace.html#L10131) |
| parse | Interpreta texto del dialecto o formato de entrada de este módulo. Entradas: source, extraFields.  | [L10215](../WorkSpace.html#L10215) |
| pos | Resuelve una parte acotada de la operación de su módulo (pos). Entradas: t.  | [L10220](../WorkSpace.html#L10220) |
| is | Resuelve una parte acotada de la operación de su módulo (is). Entradas: v, at.  | [L10222](../WorkSpace.html#L10222) |
| fail-4 | Resuelve una parte acotada de la operación de su módulo (fail). Entradas: m.  | [L10223](../WorkSpace.html#L10223) |
| take-2 | Resuelve una parte acotada de la operación de su módulo (take).  | [L10224](../WorkSpace.html#L10224) |
| need-2 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: v.  | [L10225](../WorkSpace.html#L10225) |
| maybe-2 | Resuelve una parte acotada de la operación de su módulo (maybe). Entradas: v.  | [L10226](../WorkSpace.html#L10226) |
| text | Genera una representación estable y legible del dato (text).  | [L10227](../WorkSpace.html#L10227) |
| name-3 | Genera una representación estable y legible del dato (name).  | [L10242](../WorkSpace.html#L10242) |
| expr-2 | Resuelve una parte acotada de la operación de su módulo (expr). Entradas: s, fs.  | [L10243](../WorkSpace.html#L10243) |
| group | Resuelve una parte acotada de la operación de su módulo (group).  | [L10245](../WorkSpace.html#L10245) |
| data | Resuelve una parte acotada de la operación de su módulo (data). Entradas: s, fs.  | [L10257](../WorkSpace.html#L10257) |
| add-2 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: key, value.  | [L10258](../WorkSpace.html#L10258) |
| readPairs | Resuelve valores o coincidencias para la operación actual (readPairs). Entradas: fs, mode.  | [L10259](../WorkSpace.html#L10259) |
| takeValue | Resuelve una parte acotada de la operación de su módulo (takeValue). Entradas: s.  | [L10278](../WorkSpace.html#L10278) |
| display | Representa un valor para lectura sin ejecutar su contenido. Entradas: value.  | [L10436](../WorkSpace.html#L10436) |
| chunks-2 | Divide código o archivos en fragmentos para análisis acotado. Entradas: file, progress.  | [L10451](../WorkSpace.html#L10451) |
| jsonTokens | Lee tokens JSON por partes con límites de tamaño. Entradas: file, progress.  | [L10460](../WorkSpace.html#L10460) |
| walkJSON | Recorre un archivo JSON local sin convertirlo en una interfaz de edición. Entradas: file, emit, progress.  | [L10480](../WorkSpace.html#L10480) |
| take-3 | Resuelve una parte acotada de la operación de su módulo (take).  | [L10483](../WorkSpace.html#L10483) |
| need-3 | Resuelve una parte acotada de la operación de su módulo (need). Entradas: t.  | [L10486](../WorkSpace.html#L10486) |
| value-3 | Resuelve una parte acotada de la operación de su módulo (value). Entradas: path, capture.  | [L10487](../WorkSpace.html#L10487) |
| lines | Resuelve una parte acotada de la operación de su módulo (lines). Entradas: file, progress.  | [L10522](../WorkSpace.html#L10522) |
| walkCSV | Recorre registros CSV conservando comillas y saltos válidos. Entradas: file, emit, progress.  | [L10532](../WorkSpace.html#L10532) |
| finish | Resuelve una parte acotada de la operación de su módulo (finish).  | [L10535](../WorkSpace.html#L10535) |
| walkMD | Extrae registros del formato Markdown admitido. Entradas: file, emit, progress.  | [L10561](../WorkSpace.html#L10561) |
| walk-3 | Resuelve una parte acotada de la operación de su módulo (walk). Entradas: file, emit, progress.  | [L10575](../WorkSpace.html#L10575) |
| sampleValue | Resuelve una parte acotada de la operación de su módulo (sampleValue). Entradas: v, depth.  | [L10583](../WorkSpace.html#L10583) |
| scan | Analiza el archivo local y registra las colecciones que se pueden importar. Entradas: file, progress.  | [L10591](../WorkSpace.html#L10591) |
| rows | Recorre las filas de la colección elegida del archivo local. Entradas: state, datasetId, visit, progress.  | [L10618](../WorkSpace.html#L10618) |
| emit | Resuelve una parte acotada de la operación de su módulo (emit). Entradas: id, path, index, row.  | [L10621](../WorkSpace.html#L10621) |
| coerce | Interpreta o adapta datos conservando los límites del motor (coerce). Entradas: value, field, row.  | [L10628](../WorkSpace.html#L10628) |
| preview-2 | Construye una vista previa sin escribir registros. Entradas: planImports, state, progress, plan.  | [L10647](../WorkSpace.html#L10647) |
| evaluate-6 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: e.  | [L10664](../WorkSpace.html#L10664) |
| expand | Convierte el mapeo revisado en operaciones locales de importación. Entradas: plan, preview, context.  | [L10690](../WorkSpace.html#L10690) |
| normalize-3 | Comprueba y normaliza la estructura de una propuesta interna. Entradas: value.  | [L10711](../WorkSpace.html#L10711) |
| describe | Resuelve una parte acotada de la operación de su módulo (describe). Entradas: state.  | [L10748](../WorkSpace.html#L10748) |
| sample | Resuelve una parte acotada de la operación de su módulo (sample). Entradas: state, id.  | [L10755](../WorkSpace.html#L10755) |
| wsOpenIssue | Prepara un formulario de reporte para que la persona lo revise en GitHub. Entradas: initialTitle, initialBody.  | [L10766](../WorkSpace.html#L10766) |
| field | Resuelve una parte acotada de la operación de su módulo (field). Entradas: name, tag.  | [L10771](../WorkSpace.html#L10771) |
| update-2 | Actualiza el registro elegido conservando identidad e historial.  | [L10776](../WorkSpace.html#L10776) |
| close.onclick | Resuelve una parte acotada de la operación de su módulo (close.onclick).  | [L10777](../WorkSpace.html#L10777) |
| d.onclose | Resuelve una parte acotada de la operación de su módulo (d.onclose).  | [L10778](../WorkSpace.html#L10778) |
| object | Construye un esquema sencillo compatible con los dos proveedores.  | [L10863](../WorkSpace.html#L10863) |
| fail | Identifica fallos de respuesta sin guardar el texto recibido.  | [L10868](../WorkSpace.html#L10868) |
| request | Prepara el formato estructurado o la compatibilidad JSON solicitada por el proveedor.  | [L10870](../WorkSpace.html#L10870) |
| instruction | Explica también el formato de respaldo en los modelos sin esquema.  | [L10878](../WorkSpace.html#L10878) |
| schemaUnsupported | Solo habilita el respaldo ante un rechazo explícito del formato por el proveedor.  | [L10884](../WorkSpace.html#L10884) |
| reasonCode | Conserva solo códigos técnicos breves del proveedor.  | [L10893](../WorkSpace.html#L10893) |
| extract | Comprueba el cierre de la generación antes de leer sus partes de texto.  | [L10895](../WorkSpace.html#L10895) |
| parse | Acepta JSON completo, incluso con una única cerca Markdown exterior. No completa fragmentos.  | [L10924](../WorkSpace.html#L10924) |
| node-2 | Resuelve una parte acotada de la operación de su módulo (node). Entradas: tag, text.  | [L10940](../WorkSpace.html#L10940) |
| button | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, label, fn.  | [L10945](../WorkSpace.html#L10945) |
| label | Genera una representación estable y legible del dato (label). Entradas: host, text, input.  | [L10949](../WorkSpace.html#L10949) |
| select | Resuelve una parte acotada de la operación de su módulo (select). Entradas: items.  | [L10952](../WorkSpace.html#L10952) |
| input | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type.  | [L10959](../WorkSpace.html#L10959) |
| area | Resuelve una parte acotada de la operación de su módulo (area). Entradas: rows.  | [L10960](../WorkSpace.html#L10960) |
| openConnectionSettings | Abre Configuración sin descartar la solicitud ni su propuesta pendiente.  | [L10979](../WorkSpace.html#L10979) |
| showKeyState | Construye o actualiza los controles y la representación visible (showKeyState).  | [L10992](../WorkSpace.html#L10992) |
| remember | Resuelve una parte acotada de la operación de su módulo (remember). Entradas: id, secret.  | [L10995](../WorkSpace.html#L10995) |
| selectAudit | Selecciona el fragmento público de código que se compartirá para una auditoría.  | [L11016](../WorkSpace.html#L11016) |
| loadAudit | Recupera el código del repositorio público y conserva su revisión de origen.  | [L11024](../WorkSpace.html#L11024) |
| auditEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (auditEnabled.onchange).  | [L11037](../WorkSpace.html#L11037) |
| showAuditReport | Presenta hallazgos y permite documentarlos después de revisarlos. Entradas: report.  | [L11042](../WorkSpace.html#L11042) |
| readContext | Reutiliza la lectura inmutable; los consumidores que transforman datos reciben su propia copia.  | [L11133](../WorkSpace.html#L11133) |
| refreshSqlContext | Resume el alcance y construye detalles únicamente al abrirlos, por páginas; conserva completos los datos de envío.  | [L11135](../WorkSpace.html#L11135) |
| previewGroup | Limita la vista accesible a 25 entradas y libera los nodos de las páginas anteriores.  | [L11157](../WorkSpace.html#L11157) |
| drawPreviewPage | Dibuja solamente la página solicitada, sin acortar el archivo ni el contexto.  | [L11160](../WorkSpace.html#L11160) |
| previewItem | Mantiene vacíos los contenidos extensos hasta que la persona los solicita.  | [L11164](../WorkSpace.html#L11164) |
| memoryEnabled.onchange | Resuelve una parte acotada de la operación de su módulo (memoryEnabled.onchange).  | [L11180](../WorkSpace.html#L11180) |
| importContext | Resuelve una parte acotada de la operación de su módulo (importContext). Entradas: base.  | [L11192](../WorkSpace.html#L11192) |
| syncImportContext | Sincroniza el estado y los controles de la operación actual (syncImportContext).  | [L11204](../WorkSpace.html#L11204) |
| drawSourceSchema | Construye o actualiza los controles y la representación visible (drawSourceSchema).  | [L11210](../WorkSpace.html#L11210) |
| progressText | Resuelve una parte acotada de la operación de su módulo (progressText). Entradas: seq, phase.  | [L11219](../WorkSpace.html#L11219) |
| loadSource | Analiza localmente un archivo antes de ofrecer datos a la IA. Entradas: file.  | [L11228](../WorkSpace.html#L11228) |
| sourceFile.onchange | Resuelve una parte acotada de la operación de su módulo (sourceFile.onchange).  | [L11252](../WorkSpace.html#L11252) |
| datasetSelect.onchange | Resuelve una parte acotada de la operación de su módulo (datasetSelect.onchange).  | [L11253](../WorkSpace.html#L11253) |
| allowSettings.onchange | Resuelve una parte acotada de la operación de su módulo (allowSettings.onchange).  | [L11257](../WorkSpace.html#L11257) |
| registerRecordAliases | Resuelve nombres de referencia sin exponer ni editar identidades protegidas.  | [L11277](../WorkSpace.html#L11277) |
| register | Conecta una acción con su editor o recorrido de navegación (register). Entradas: r, prefix.  | [L11279](../WorkSpace.html#L11279) |
| replaceSqlReferences | Sustituye referencias exactas dentro de literales SQL. Entradas: sql, replacements.  | [L11293](../WorkSpace.html#L11293) |
| refreshPlanSql | Genera SQL desde el estado interno de la propuesta para su edición técnica.  | [L11302](../WorkSpace.html#L11302) |
| commitPlanSql | Interpreta los cambios del editor SQL y actualiza la propuesta pendiente.  | [L11311](../WorkSpace.html#L11311) |
| planSql.oninput | Resuelve una parte acotada de la operación de su módulo (planSql.oninput).  | [L11317](../WorkSpace.html#L11317) |
| planFile.onchange | Resuelve una parte acotada de la operación de su módulo (planFile.onchange).  | [L11322](../WorkSpace.html#L11322) |
| drawImportRows | Presenta filas de importación con selección y paginación.  | [L11349](../WorkSpace.html#L11349) |
| updateCount | Sincroniza el estado y los controles de la operación actual (updateCount).  | [L11357](../WorkSpace.html#L11357) |
| cb.onchange-5 | Resuelve una parte acotada de la operación de su módulo (cb.onchange).  | [L11365](../WorkSpace.html#L11365) |
| prepareImport | Construye la revisión de filas antes de aplicar una importación propuesta. Entradas: plan.  | [L11377](../WorkSpace.html#L11377) |
| prepareSqlRequest | Recupera el pedido para una nueva propuesta sin enviar ni ampliar su alcance.  | [L11394](../WorkSpace.html#L11394) |
| runQueries | Ejecuta consultas locales de solo lectura sobre el alcance autorizado.  | [L11400](../WorkSpace.html#L11400) |
| syncAuditMode | Ajusta los controles visibles y el contexto cuando se audita código público.  | [L11412](../WorkSpace.html#L11412) |
| allowSettingsPlaceholder | Resuelve una parte acotada de la operación de su módulo (allowSettingsPlaceholder).  | [L11421](../WorkSpace.html#L11421) |
| journalWrite | Resuelve una parte acotada de la operación de su módulo (journalWrite). Entradas: id, patch.  | [L11429](../WorkSpace.html#L11429) |
| hideInternalIds | Resuelve una parte acotada de la operación de su módulo (hideInternalIds). Entradas: s.  | [L11432](../WorkSpace.html#L11432) |
| say-2 | Resuelve una parte acotada de la operación de su módulo (say). Entradas: s.  | [L11433](../WorkSpace.html#L11433) |
| showDiagnostic | Construye o actualiza los controles y la representación visible (showDiagnostic).  | [L11434](../WorkSpace.html#L11434) |
| describeFailure | Resuelve una parte acotada de la operación de su módulo (describeFailure). Entradas: response, stage, model, apiKey.  | [L11439](../WorkSpace.html#L11439) |
| invalidate | Resuelve una parte acotada de la operación de su módulo (invalidate).  | [L11458](../WorkSpace.html#L11458) |
| syncProposalControls | Impide validar un borrador vacío y conserva bloqueada la aprobación hasta la vista previa.  | [L11464](../WorkSpace.html#L11464) |
| invalidateConsent | Resuelve una parte acotada de la operación de su módulo (invalidateConsent).  | [L11466](../WorkSpace.html#L11466) |
| defaults | Resuelve una parte acotada de la operación de su módulo (defaults).  | [L11467](../WorkSpace.html#L11467) |
| provider.onchange | Resuelve una parte acotada de la operación de su módulo (provider.onchange).  | [L11479](../WorkSpace.html#L11479) |
| request.onsuccess-3 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess).  | [L11482](../WorkSpace.html#L11482) |
| modelChoice.onchange | Resuelve una parte acotada de la operación de su módulo (modelChoice.onchange).  | [L11489](../WorkSpace.html#L11489) |
| updateContext | Reconstruye el contexto autorizado de la IA y descarta consentimientos anteriores.  | [L11518](../WorkSpace.html#L11518) |
| normalizeSearch | Interpreta o adapta datos conservando los límites del motor (normalizeSearch). Entradas: s.  | [L11602](../WorkSpace.html#L11602) |
| pickerMatches | Filtra por el tipo, la sección, el campo y el texto visibles, sin ampliar la selección.  | [L11603](../WorkSpace.html#L11603) |
| renderPicker | Presenta la lista paginada de registros disponibles para compartir.  | [L11609](../WorkSpace.html#L11609) |
| cb.onchange-6 | Resuelve una parte acotada de la operación de su módulo (cb.onchange).  | [L11634](../WorkSpace.html#L11634) |
| updatePickerStatus | Cuenta elementos y definiciones seleccionados sin ampliar su alcance. Entradas: count, pages.  | [L11643](../WorkSpace.html#L11643) |
| fieldSelect.onchange | Resuelve una parte acotada de la operación de su módulo (fieldSelect.onchange).  | [L11663](../WorkSpace.html#L11663) |
| allDefs.onchange | Resuelve una parte acotada de la operación de su módulo (allDefs.onchange).  | [L11664](../WorkSpace.html#L11664) |
| pickerTemplateSelect.onchange | Resuelve una parte acotada de la operación de su módulo (pickerTemplateSelect.onchange).  | [L11670](../WorkSpace.html#L11670) |
| contextChoice.onchange | Resuelve una parte acotada de la operación de su módulo (contextChoice.onchange).  | [L11676](../WorkSpace.html#L11676) |
| drawSqlEditors | Sincroniza las propuestas SQL con sus controles visuales de revisión.  | [L11709](../WorkSpace.html#L11709) |
| sync-2 | Sincroniza el estado y los controles de la operación actual (sync).  | [L11723](../WorkSpace.html#L11723) |
| sync-3 | Sincroniza el estado y los controles de la operación actual (sync).  | [L11742](../WorkSpace.html#L11742) |
| sql.oninput | Resuelve una parte acotada de la operación de su módulo (sql.oninput).  | [L11752](../WorkSpace.html#L11752) |
| retryDelay | Espera entre reintentos de una solicitud y respeta su cancelación. Entradas: attempt, signal.  | [L11766](../WorkSpace.html#L11766) |
| cancel | Resuelve una parte acotada de la operación de su módulo (cancel).  | [L11770](../WorkSpace.html#L11770) |
| availableModels | Consulta modelos disponibles solo después de un envío autorizado. Entradas: gemini, apiKey, signal.  | [L11776](../WorkSpace.html#L11776) |
| generate | Envía una solicitud autorizada al proveedor y valida la respuesta SQL recibida.  | [L11819](../WorkSpace.html#L11819) |
| prepareDefinitions | Combina parches de definiciones con los datos existentes y valida el resultado. Entradas: pkg.  | [L12097](../WorkSpace.html#L12097) |
| prepare-2 | Prepara y valida la operación de este módulo antes de permitir su confirmación.  | [L12161](../WorkSpace.html#L12161) |
| previewNames | Construye el mapa de nombres visibles usado para explicar los cambios. Entradas: changes, config.  | [L12179](../WorkSpace.html#L12179) |
| add-3 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: id, label.  | [L12182](../WorkSpace.html#L12182) |
| valueText | Presenta valores de la revisión con nombres visibles y sin metadatos internos. Entradas: v, names.  | [L12193](../WorkSpace.html#L12193) |
| displayReference | Resuelve una parte acotada de la operación de su módulo (displayReference). Entradas: v, names.  | [L12202](../WorkSpace.html#L12202) |
| renderChanges | Presenta el resumen o detalle de una propuesta antes de su aprobación. Entradas: changes, nextConfig, detailed.  | [L12206](../WorkSpace.html#L12206) |
| show-3 | Construye o actualiza los controles y la representación visible (show). Entradas: v.  | [L12212](../WorkSpace.html#L12212) |
| draw-6 | Actualiza la presentación del módulo desde sus datos locales.  | [L12254](../WorkSpace.html#L12254) |
| approval.onchange | Resuelve una parte acotada de la operación de su módulo (approval.onchange).  | [L12338](../WorkSpace.html#L12338) |
| close | Resuelve una parte acotada de la operación de su módulo (close).  | [L12341](../WorkSpace.html#L12341) |
| saveAiConfiguration | Guarda preferencias y claves pendientes en su almacén seguro sin enviarlas al proveedor.  | [L12368](../WorkSpace.html#L12368) |
| fileStore | Resuelve una parte acotada de la operación de su módulo (fileStore). Entradas: mode, operation.  | [L12392](../WorkSpace.html#L12392) |
| request.onupgradeneeded | Resuelve una parte acotada de la operación de su módulo (request.onupgradeneeded).  | [L12396](../WorkSpace.html#L12396) |
| request.onsuccess-4 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess).  | [L12397](../WorkSpace.html#L12397) |
| request.onerror-2 | Resuelve una parte acotada de la operación de su módulo (request.onerror).  | [L12398](../WorkSpace.html#L12398) |
| request.onblocked | Resuelve una parte acotada de la operación de su módulo (request.onblocked).  | [L12399](../WorkSpace.html#L12399) |
| request.onsuccess-5 | Resuelve una parte acotada de la operación de su módulo (request.onsuccess).  | [L12405](../WorkSpace.html#L12405) |
| tx.oncomplete-5 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete).  | [L12406](../WorkSpace.html#L12406) |
| tx.onabort-7 | Resuelve una parte acotada de la operación de su módulo (tx.onabort).  | [L12407](../WorkSpace.html#L12407) |
| refreshDraftFiles | Recupera adjuntos locales del borrador y actualiza su lista.  | [L12410](../WorkSpace.html#L12410) |
| draftFile.onchange | Resuelve una parte acotada de la operación de su módulo (draftFile.onchange).  | [L12431](../WorkSpace.html#L12431) |
| refreshAiAttachments | Ofrece los adjuntos locales al importador del asistente.  | [L12448](../WorkSpace.html#L12448) |
| attachedChoice.onchange | Resuelve una parte acotada de la operación de su módulo (attachedChoice.onchange).  | [L12456](../WorkSpace.html#L12456) |
| openComposer | Abre el compositor conservando el borrador correspondiente. Entradas: from, importMode, scope, command.  | [L12460](../WorkSpace.html#L12460) |
| globalThis.wsOpenAiSettings | Conecta una acción con su editor o recorrido de navegación (wsOpenAiSettings).  | [L12474](../WorkSpace.html#L12474) |
| chatKey | Resuelve una parte acotada de la operación de su módulo (chatKey).  | [L12480](../WorkSpace.html#L12480) |
| rememberChat | Conserva el intercambio autorizado de la conversación actual. Entradas: question, answer.  | [L12481](../WorkSpace.html#L12481) |
| globalThis.wsOpenChat | Conecta una acción con su editor o recorrido de navegación (wsOpenChat). Entradas: text, id, from.  | [L12487](../WorkSpace.html#L12487) |
| setRequestMode | Configura los controles del asistente para el tipo de consulta elegido. Entradas: mode.  | [L12502](../WorkSpace.html#L12502) |
| requestMode.onchange | Resuelve una parte acotada de la operación de su módulo (requestMode.onchange).  | [L12508](../WorkSpace.html#L12508) |
| commandForm.onsubmit | Resuelve una parte acotada de la operación de su módulo (commandForm.onsubmit). Entradas: e.  | [L12511](../WorkSpace.html#L12511) |
| mainAi.onclick | Resuelve una parte acotada de la operación de su módulo (mainAi.onclick).  | [L12553](../WorkSpace.html#L12553) |
| draftAi.onclick | Resuelve una parte acotada de la operación de su módulo (draftAi.onclick).  | [L12555](../WorkSpace.html#L12555) |
| shortcut.onclick | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick).  | [L12569](../WorkSpace.html#L12569) |
| stableSyncValue | Compara valores por contenido sin depender del orden de las propiedades.  | [L12582](../WorkSpace.html#L12582) |
| syncModel | Separa datos replicados, metadatos de exportación y preferencias propias del dispositivo.  | [L12584](../WorkSpace.html#L12584) |
| mergeSyncSnapshots | Detecta edición contra eliminación y cambios contradictorios sin elegir un ganador por fecha.  | [L12591](../WorkSpace.html#L12591) |
| mergeSyncValue | Combina propiedades distintas; conserva el conflicto cuando ambas copias editaron el mismo valor.  | [L12597](../WorkSpace.html#L12597) |
| mergeSyncCollection | Mantiene identidades y reconoce eliminaciones a partir de la copia común.  | [L12605](../WorkSpace.html#L12605) |
| equalSyncSnapshots | Ignora fecha/manual de exportación y orden de filas al identificar la misma copia.  | [L12621](../WorkSpace.html#L12621) |
| compactSyncBaseline | Guarda la base común del dispositivo sin duplicar manuales ni metadatos efímeros.  | [L12623](../WorkSpace.html#L12623) |
| recoveryBytes | Valida una clave de recuperación aleatoria de 256 bits, sin derivarla de la identificación pública.  | [L12637](../WorkSpace.html#L12637) |
| drainPackageStream | Lee un flujo con un máximo descomprimido y rechaza archivos excesivos antes de importarlos.  | [L12639](../WorkSpace.html#L12639) |
| packageReady | Recupera preferencias del dispositivo y su clave recordada, fuera de los registros y exportaciones.  | [L12644](../WorkSpace.html#L12644) |
| encodePackage | Serializa la misma instantánea validable del motor en JSON compatible o en un paquete propio opcionalmente cifrado.  | [L12646](../WorkSpace.html#L12646) |
| decodePackage | Reconoce versiones, autentica el cifrado cuando corresponde y devuelve datos para la revisión normal de importación.  | [L12658](../WorkSpace.html#L12658) |
| configurePackages | Guarda las preferencias generales y la clave opcional en almacenes separados; espera la sincronización que esté en curso.  | [L12675](../WorkSpace.html#L12675) |
| el-3 | Resuelve una parte acotada de la operación de su módulo (el). Entradas: tag, text.  | [L12692](../WorkSpace.html#L12692) |
| button-2 | Resuelve una parte acotada de la operación de su módulo (button). Entradas: host, text, fn.  | [L12693](../WorkSpace.html#L12693) |
| label-2 | Genera una representación estable y legible del dato (label). Entradas: host, text, input.  | [L12694](../WorkSpace.html#L12694) |
| input-2 | Resuelve una parte acotada de la operación de su módulo (input). Entradas: type.  | [L12695](../WorkSpace.html#L12695) |
| read-2 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: k.  | [L12696](../WorkSpace.html#L12696) |
| write-2 | Resuelve una parte acotada de la operación de su módulo (write). Entradas: k, v.  | [L12697](../WorkSpace.html#L12697) |
| native | Resuelve una parte acotada de la operación de su módulo (native).  | [L12698](../WorkSpace.html#L12698) |
| fillTemplates | Actualiza las opciones de secciones disponibles.  | [L12706](../WorkSpace.html#L12706) |
| fillFields | Actualiza las opciones de campos de la sección elegida.  | [L12713](../WorkSpace.html#L12713) |
| showRules | Presenta reglas de avisos con sus campos y fechas.  | [L12716](../WorkSpace.html#L12716) |
| permission | Resuelve una parte acotada de la operación de su módulo (permission).  | [L12722](../WorkSpace.html#L12722) |
| scheduleNow | Resuelve una parte acotada de la operación de su módulo (scheduleNow).  | [L12727](../WorkSpace.html#L12727) |
| schedule | Programa avisos nativos después de revisar sus permisos.  | [L12751](../WorkSpace.html#L12751) |
| scheduleUpload | Programa el próximo intento de sincronización con la aplicación abierta.  | [L12785](../WorkSpace.html#L12785) |
| setStatus | Comunica el resultado Dropbox al estado accesible común sin exportar secretos.  | [L12787](../WorkSpace.html#L12787) |
| markDirty | Conserva cambios pendientes hasta que Dropbox confirme el guardado.  | [L12789](../WorkSpace.html#L12789) |
| connected | Actualiza el estado local después de autorizar una conexión.  | [L12792](../WorkSpace.html#L12792) |
| rememberDropbox | Guarda la conexión autorizada fuera de las exportaciones.  | [L12798](../WorkSpace.html#L12798) |
| loadBrowserDropbox | Recupera la conexión guardada en este perfil de navegador.  | [L12819](../WorkSpace.html#L12819) |
| b64 | Resuelve una parte acotada de la operación de su módulo (b64). Entradas: a.  | [L12833](../WorkSpace.html#L12833) |
| url64 | Resuelve una parte acotada de la operación de su módulo (url64). Entradas: a.  | [L12834](../WorkSpace.html#L12834) |
| tokenRequest | Solicita tokens al proveedor usando el flujo configurado. Entradas: params.  | [L12835](../WorkSpace.html#L12835) |
| access | Obtiene o renueva el token de acceso autorizado de Dropbox.  | [L12842](../WorkSpace.html#L12842) |
| api | Ejecuta una llamada a Dropbox usando la conexión de esta instalación. Entradas: route, body, content.  | [L12853](../WorkSpace.html#L12853) |
| dropboxFailure | Clasifica el error de Dropbox sin mostrar el cuerpo ni los tokens de la petición.  | [L12854](../WorkSpace.html#L12854) |
| saveDropboxConfiguration | Integra preferencias, clave pública y conexión con Guardar configuración.  | [L12879](../WorkSpace.html#L12879) |
| revKey | Resuelve una parte acotada de la operación de su módulo (revKey).  | [L12888](../WorkSpace.html#L12888) |
| send | Escribe el backup autorizado en Dropbox respetando la revisión conocida.  | [L12889](../WorkSpace.html#L12889) |
| queuedSend | Coordina la cola de sincronización sin duplicar escrituras.  | [L12937](../WorkSpace.html#L12937) |
| pendingDropboxAuth | Conserva temporalmente PKCE fuera del backup para completar el permiso aunque la app se recargue.  | [L12939](../WorkSpace.html#L12939) |
| clearDropboxAuth | Elimina únicamente el intento temporal de conexión al completarlo o desconectar.  | [L12947](../WorkSpace.html#L12947) |
| authorizedDropboxSession | Valida la nueva autorización antes de sustituir una conexión ya recordada.  | [L12967](../WorkSpace.html#L12967) |
| completeConnection | Completa el código OAuth al guardar la configuración y conserva la conexión autorizada.  | [L12973](../WorkSpace.html#L12973) |
| finishRedirect | Completa la autorización de Dropbox y valida el retorno esperado.  | [L12986](../WorkSpace.html#L12986) |
| downloadDropbox | Usa la descarga normal y un enlace temporal oficial si el cliente rechaza ese transporte.  | [L13004](../WorkSpace.html#L13004) |
| reviewDropbox | Descarga con GET y vincula la revisión solamente tras importar o elegir reemplazarla.  | [L13017](../WorkSpace.html#L13017) |
| readDropboxText | Lee explícitamente un documento de texto autorizado sin ejecutar, importar ni enviar a IA su contenido.  | [L13035](../WorkSpace.html#L13035) |
| wsTransaction-2 | Valida y confirma escrituras de elementos y definiciones en una transacción local. Entradas: opciones.  | [L13079](../WorkSpace.html#L13079) |
| synchronize | Ejecuta una sincronización explícita con control de conflictos.  | [L13111](../WorkSpace.html#L13111) |
| setStorageMode | Persiste si el dispositivo usa solo local, Dropbox manual o automático. Entradas: mode.  | [L13118](../WorkSpace.html#L13118) |
| setSyncSettings | Persiste el destino y la automatización independientemente del perfil y de los datos portables.  | [L13123](../WorkSpace.html#L13123) |
| setPackageFormat | Cambia de archivo remoto cuando la cola está libre, conservando revisiones y copias del formato anterior.  | [L13132](../WorkSpace.html#L13132) |
| evento-saveBackup-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick).  | [L13140](../WorkSpace.html#L13140) |
| retry | Revisa cambios con la app abierta sin ignorar conflictos ni solicitar permisos automáticamente.  | [L13141](../WorkSpace.html#L13141) |
| serial | Genera una representación estable y legible del dato (serial). Entradas: fn.  | [L13181](../WorkSpace.html#L13181) |
| create | Crea el registro de este módulo con identidad nueva. Entradas: question, conversationScope.  | [L13187](../WorkSpace.html#L13187) |
| update-3 | Actualiza el registro elegido conservando identidad e historial. Entradas: id, patch.  | [L13217](../WorkSpace.html#L13217) |
| markdownResults | Resuelve una parte acotada de la operación de su módulo (markdownResults). Entradas: results.  | [L13226](../WorkSpace.html#L13226) |
| cell | Resuelve una parte acotada de la operación de su módulo (cell). Entradas: v.  | [L13228](../WorkSpace.html#L13228) |
| responseMarkdown | Prepara una respuesta legible para el historial de la solicitud. Entradas: summary, plan, results.  | [L13238](../WorkSpace.html#L13238) |
| examples | Selecciona ejemplos aprobados y pertinentes del historial local. Entradas: question, scope.  | [L13251](../WorkSpace.html#L13251) |
| words | Resuelve una parte acotada de la operación de su módulo (words). Entradas: s.  | [L13253](../WorkSpace.html#L13253) |
| dataset | Exporta ejemplos realmente aplicados para un entrenamiento posterior.  | [L13260](../WorkSpace.html#L13260) |
| suggestions | Convierte hallazgos revisados en registros pendientes de mejoras. Entradas: report.  | [L13265](../WorkSpace.html#L13265) |
| changes | Obtiene los valores anteriores y posteriores que documentan una aplicación. Entradas: items.  | [L13279](../WorkSpace.html#L13279) |
| values | Resuelve una parte acotada de la operación de su módulo (values). Entradas: r.  | [L13286](../WorkSpace.html#L13286) |
| norm | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v.  | [L13298](../WorkSpace.html#L13298) |
| stem | Resuelve una parte acotada de la operación de su módulo (stem). Entradas: w.  | [L13299](../WorkSpace.html#L13299) |
| words-2 | Resuelve una parte acotada de la operación de su módulo (words). Entradas: v.  | [L13300](../WorkSpace.html#L13300) |
| terms | Resuelve una parte acotada de la operación de su módulo (terms). Entradas: v.  | [L13301](../WorkSpace.html#L13301) |
| overlaps | Resuelve una parte acotada de la operación de su módulo (overlaps). Entradas: a, b.  | [L13302](../WorkSpace.html#L13302) |
| matchTemplate | Resuelve valores o coincidencias para la operación actual (matchTemplate). Entradas: text.  | [L13303](../WorkSpace.html#L13303) |
| read-3 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text.  | [L13314](../WorkSpace.html#L13314) |
| draw-7 | Actualiza la presentación del módulo desde sus datos locales. Entradas: host, result.  | [L13356](../WorkSpace.html#L13356) |
| wsImportedElementPlan | Reconcilia identidades entrantes sin confundir copias ni códigos colisionados. Entradas: incoming, existing.  | [L13373](../WorkSpace.html#L13373) |
| content | Resuelve una parte acotada de la operación de su módulo (content). Entradas: x.  | [L13400](../WorkSpace.html#L13400) |
| wsMergeImportedElements | Combina elementos importados conservando la identidad y referencias locales. Entradas: incoming, existing.  | [L13409](../WorkSpace.html#L13409) |
| ai.onclick | Resuelve una parte acotada de la operación de su módulo (ai.onclick).  | [L13453](../WorkSpace.html#L13453) |
| b.onclick-10 | Resuelve una parte acotada de la operación de su módulo (b.onclick).  | [L13457](../WorkSpace.html#L13457) |
| norm-2 | Resuelve una parte acotada de la operación de su módulo (norm). Entradas: v.  | [L13475](../WorkSpace.html#L13475) |
| all | Resuelve una parte acotada de la operación de su módulo (all).  | [L13478](../WorkSpace.html#L13478) |
| find-3 | Busca una coincidencia en el conjunto local del módulo. Entradas: code.  | [L13480](../WorkSpace.html#L13480) |
| searchTerm | Resuelve una parte acotada de la operación de su módulo (searchTerm). Entradas: text.  | [L13483](../WorkSpace.html#L13483) |
| freeSearch | Resuelve una parte acotada de la operación de su módulo (freeSearch). Entradas: text.  | [L13487](../WorkSpace.html#L13487) |
| read-4 | Lee o consulta el estado del módulo con sus filtros y límites. Entradas: text.  | [L13493](../WorkSpace.html#L13493) |
| open | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code.  | [L13513](../WorkSpace.html#L13513) |
| navigate | Conecta una acción con su editor o recorrido de navegación (navigate). Entradas: code, mode.  | [L13515](../WorkSpace.html#L13515) |
| changeRequest | Resuelve una parte acotada de la operación de su módulo (changeRequest). Entradas: text.  | [L13539](../WorkSpace.html#L13539) |
| actionRequest | Resuelve una parte acotada de la operación de su módulo (actionRequest). Entradas: text.  | [L13544](../WorkSpace.html#L13544) |
| remember | Vacía el guardado pendiente sin recorrer registros ni reconstruir controles. | [L13561](../WorkSpace.html#L13561) |
| schedule | Conserva cada edición en memoria y agrupa escrituras próximas. | [L13571](../WorkSpace.html#L13571) |
| clear | Solo la acción explícita vacía la solicitud durante la sesión. | [L13582](../WorkSpace.html#L13582) |
| serial-2 | Genera una representación estable y legible del dato (serial). Entradas: fn.  | [L13600](../WorkSpace.html#L13600) |
| ensure | Comprueba condiciones y datos antes de continuar (ensure).  | [L13602](../WorkSpace.html#L13602) |
| create-2 | Crea el registro de este módulo con identidad nueva. Entradas: text, request.  | [L13614](../WorkSpace.html#L13614) |
| update-4 | Actualiza el registro elegido conservando identidad e historial. Entradas: ids, status, response.  | [L13630](../WorkSpace.html#L13630) |
| response | Conserva una respuesta vinculada a su solicitud de origen. Entradas: id, markdown.  | [L13647](../WorkSpace.html#L13647) |
| message | Resuelve una parte acotada de la operación de su módulo (message). Entradas: text.  | [L13649](../WorkSpace.html#L13649) |
| save-2 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. Entradas: request.  | [L13651](../WorkSpace.html#L13651) |
| openSection | Conecta una acción con su editor o recorrido de navegación (openSection).  | [L13657](../WorkSpace.html#L13657) |
| selected | Resuelve valores o coincidencias para la operación actual (selected).  | [L13664](../WorkSpace.html#L13664) |
| searchSection | Resuelve una parte acotada de la operación de su módulo (searchSection). Entradas: text.  | [L13666](../WorkSpace.html#L13666) |
| open-2 | Conecta una acción con su editor o recorrido de navegación (open). Entradas: code.  | [L13677](../WorkSpace.html#L13677) |
| install | Conecta una acción con su editor o recorrido de navegación (install).  | [L13679](../WorkSpace.html#L13679) |
| view.onchange | Resuelve una parte acotada de la operación de su módulo (view.onchange).  | [L13703](../WorkSpace.html#L13703) |
| b.onclick-11 | Resuelve una parte acotada de la operación de su módulo (b.onclick).  | [L13706](../WorkSpace.html#L13706) |
| sendOne.onclick | Resuelve una parte acotada de la operación de su módulo (sendOne.onclick).  | [L13709](../WorkSpace.html#L13709) |
| wsMatchesBaseView-2 | Aplica los filtros principales de la sección a un elemento. Entradas: r.  | [L13716](../WorkSpace.html#L13716) |
| shortcut.onclick-2 | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick).  | [L13721](../WorkSpace.html#L13721) |
| recover.onclick | Resuelve una parte acotada de la operación de su módulo (recover.onclick).  | [L13725](../WorkSpace.html#L13725) |
| refresh | Sincroniza los controles con el estado vigente del módulo.  | [L13731](../WorkSpace.html#L13731) |
| wsDefinitionView | Expone metadatos de una definición como campos de consulta y edición. Entradas: record.  | [L13750](../WorkSpace.html#L13750) |
| wsReconcileImportData | Reconcilia alias de origen durante una importación validada. Entradas: input.  | [L13756](../WorkSpace.html#L13756) |
| remap-2 | Interpreta o adapta datos conservando los límites del motor (remap). Entradas: value.  | [L13776](../WorkSpace.html#L13776) |
| wsResolveDefinition | Resuelve la identidad inequívoca de una definición existente. Entradas: reference, pkg.  | [L13799](../WorkSpace.html#L13799) |
| wsExpandDefinitionBatches | Aplica criterios de lote a definiciones respetando la selección autorizada. Entradas: input, context.  | [L13805](../WorkSpace.html#L13805) |
| evaluate-7 | Evalúa una expresión declarativa utilizando el contexto local autorizado. Entradas: value, record.  | [L13813](../WorkSpace.html#L13813) |
| edit-2 | Conecta una acción con su editor o recorrido de navegación (edit). Entradas: source, op.  | [L13817](../WorkSpace.html#L13817) |
| wsChangeSummary | Resume las cantidades, tipos y acciones de los cambios preparados. Entradas: host, changes, config.  | [L13859](../WorkSpace.html#L13859) |
| prepare-3 | Prepara y valida la operación de este módulo antes de permitir su confirmación. Entradas: sql.  | [L13881](../WorkSpace.html#L13881) |
| apply | Sincroniza el estado y los controles de la operación actual (apply). Entradas: result.  | [L13890](../WorkSpace.html#L13890) |
| wsRuleChangeNotice | Informa la activación pendiente sin confundir guardar una definición con ejecutar sus acciones.  | [L13897](../WorkSpace.html#L13897) |
| findSqlRecord | Resuelve un registro guardado por su código o identidad, conservando el tipo solicitado.  | [L13904](../WorkSpace.html#L13904) |
| statementSqlRecord | Genera una actualización del registro guardado con valores SQL y referencias protegidas por el motor.  | [L13911](../WorkSpace.html#L13911) |
| ruleActivationSql | Prepara la habilitación explícita como operación separada de la edición de lógica.  | [L13923](../WorkSpace.html#L13923) |
| ruleManualSql | Prepara la aplicación revisada a la única sección de una regla sin habilitar eventos automáticos.  | [L13925](../WorkSpace.html#L13925) |
| evento-closeConfig-onclick-2 | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick).  | [L13932](../WorkSpace.html#L13932) |
| approval.onchange-2 | Resuelve una parte acotada de la operación de su módulo (approval.onchange).  | [L13959](../WorkSpace.html#L13959) |
| sql.oninput-2 | Resuelve una parte acotada de la operación de su módulo (sql.oninput).  | [L13960](../WorkSpace.html#L13960) |
| visibility | Resuelve una parte acotada de la operación de su módulo (visibility).  | [L13978](../WorkSpace.html#L13978) |
| open.onclick | Conecta una acción con su editor o recorrido de navegación (open.onclick).  | [L13980](../WorkSpace.html#L13980) |
| wsOpenRecordSql | Abre el mismo editor SQL para elementos, secciones, campos, reglas, clasificaciones y tipos.  | [L13985](../WorkSpace.html#L13985) |
| q | Resuelve una parte acotada de la operación de su módulo (q). Entradas: v.  | [L14008](../WorkSpace.html#L14008) |
| n | Resuelve una parte acotada de la operación de su módulo (n). Entradas: v.  | [L14009](../WorkSpace.html#L14009) |
| data-2 | Resuelve una parte acotada de la operación de su módulo (data). Entradas: v.  | [L14010](../WorkSpace.html#L14010) |
| render-3 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. Entradas: ctx.  | [L14031](../WorkSpace.html#L14031) |
| recordLine | Representa un registro completo en el dialecto interno. | [L14032](../WorkSpace.html#L14032) |
| prompt | Compone instrucciones y contexto SQL para una solicitud autorizada de IA. Entradas: ctx, objective, chat.  | [L14086](../WorkSpace.html#L14086) |
| renderAsync | Cede el hilo de interfaz entre grupos y cancela vistas obsoletas. | [L14087](../WorkSpace.html#L14087) |
| prompt | Compone instrucciones y contexto SQL para una solicitud autorizada de IA.  | [L14101](../WorkSpace.html#L14101) |
| globalThis.wsSaveText | Prepara o persiste el cambio correspondiente con las validaciones del módulo (wsSaveText). Entradas: content, name, mime.  | [L14114](../WorkSpace.html#L14114) |
| localStatus | Anuncia también desde el botón principal los resultados y errores del archivo local.  | [L14126](../WorkSpace.html#L14126) |
| native-2 | Resuelve una parte acotada de la operación de su módulo (native).  | [L14130](../WorkSpace.html#L14130) |
| canRemember | Resuelve una parte acotada de la operación de su módulo (canRemember).  | [L14131](../WorkSpace.html#L14131) |
| pref | Resuelve una parte acotada de la operación de su módulo (pref). Entradas: key.  | [L14132](../WorkSpace.html#L14132) |
| put | Resuelve una parte acotada de la operación de su módulo (put). Entradas: key, value.  | [L14133](../WorkSpace.html#L14133) |
| tx.oncomplete-6 | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete).  | [L14136](../WorkSpace.html#L14136) |
| render-4 | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección.  | [L14138](../WorkSpace.html#L14138) |
| recordSaved | Registra fecha y destino solo después de una escritura confirmada. Entradas: name, method.  | [L14162](../WorkSpace.html#L14162) |
| save-3 | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos.  | [L14170](../WorkSpace.html#L14170) |
| forget | Olvida el destino recordado sin borrar el archivo ni la fecha de guardado.  | [L14215](../WorkSpace.html#L14215) |
| bind | Asocia los controles de backup con su estado y las opciones de destino. Entradas: button, status.  | [L14222](../WorkSpace.html#L14222) |
| button.onclick | Resuelve una parte acotada de la operación de su módulo (button.onclick).  | [L14230](../WorkSpace.html#L14230) |
| switchBackupFormat | Recupera el archivo recordado de cada formato sin borrar el destino anterior ni sus fechas.  | [L14234](../WorkSpace.html#L14234) |
| lastSaved | Resuelve una parte acotada de la operación de su módulo (lastSaved).  | [L14236](../WorkSpace.html#L14236) |
| syncPreference | Lee o escribe estado de este dispositivo fuera del backup portable.  | [L14243](../WorkSpace.html#L14243) |
| persistSyncState | Serializa las preferencias para no reemplazar un resultado nuevo con uno anterior.  | [L14245](../WorkSpace.html#L14245) |
| renderSyncStatus | Mantiene el estado y las fechas disponibles también fuera de Configuración.  | [L14247](../WorkSpace.html#L14247) |
| reportSyncStatus | Registra el último resultado y actualiza la región viva sin mover el foco.  | [L14255](../WorkSpace.html#L14255) |
| markLocalPending | Conserva la marca de cambios hasta un guardado local confirmado.  | [L14257](../WorkSpace.html#L14257) |
| synchronizationSnapshot | Compara datos reales sin incluir fechas de exportación ni secretos de conexión.  | [L14259](../WorkSpace.html#L14259) |
| synchronizeDestinations | Guarda cada destino elegido y comunica éxito parcial, cancelación o conflicto por separado.  | [L14262](../WorkSpace.html#L14262) |
| scheduleSynchronization | Programa solo destinos disponibles y no abre selectores ni reintenta conflictos en bucle.  | [L14285](../WorkSpace.html#L14285) |
| checkSynchronization | Detecta cambios de sesiones o configuración que no pasaron por una edición de elementos.  | [L14292](../WorkSpace.html#L14292) |
| globalThis.wsDatabaseBrowser | Resuelve una parte acotada de la operación de su módulo (wsDatabaseBrowser). Entradas: host, sql.  | [L14302](../WorkSpace.html#L14302) |
| add-4 | Resuelve una parte acotada de la operación de su módulo (add). Entradas: name, count, fields, query.  | [L14309](../WorkSpace.html#L14309) |
| prepareNewSqlRecord | Genera una instrucción INSERT editable sin escribir ni asignar identidades de registros existentes.  | [L14319](../WorkSpace.html#L14319) |
| listSqlRecords | Busca entre los registros de un tipo sin imponer el límite de las consultas de ejemplo.  | [L14331](../WorkSpace.html#L14331) |
| loadConfig-3 | Migra modos anteriores a Básico/Desarrollador sin cambiar los registros ni las conexiones.  | [L14340](../WorkSpace.html#L14340) |
| current | Resuelve el modo actual conservando compatibilidad con preferencias previas.  | [L14362](../WorkSpace.html#L14362) |
| profile | Resuelve el modo Básico o Desarrollador y conserva la compatibilidad de lectura anterior.  | [L14364](../WorkSpace.html#L14364) |
| refresh-2 | Sincroniza los controles con el estado vigente del módulo.  | [L14366](../WorkSpace.html#L14366) |
| setExperience | Persiste el modo Básico o Desarrollador sin cambiar los registros ni las conexiones. Entradas: nextProfile, developer.  | [L14379](../WorkSpace.html#L14379) |
| mode.onchange | Resuelve una parte acotada de la operación de su módulo (mode.onchange).  | [L14386](../WorkSpace.html#L14386) |
| usageProfile.onchange | Resuelve una parte acotada de la operación de su módulo (usageProfile.onchange).  | [L14387](../WorkSpace.html#L14387) |
| interfaceMode.onchange | Resuelve una parte acotada de la operación de su módulo (interfaceMode.onchange).  | [L14388](../WorkSpace.html#L14388) |
| storage.onchange | Resuelve una parte acotada de la operación de su módulo (storage.onchange).  | [L14389](../WorkSpace.html#L14389) |
| skip.onclick | Resuelve una parte acotada de la operación de su módulo (skip.onclick). Entradas: e.  | [L14392](../WorkSpace.html#L14392) |
| settingsGroup | Crea una región con un encabezado al que se puede saltar con teclado o lector de pantalla.  | [L14418](../WorkSpace.html#L14418) |
| settingsSubsection | Ajusta la jerarquía de los encabezados al conservar un bloque dentro de su apartado.  | [L14424](../WorkSpace.html#L14424) |
| refreshSettingsTools | Mantiene visibles las opciones avanzadas solo cuando el modo de desarrollo está habilitado.  | [L14457](../WorkSpace.html#L14457) |
| documentLibraries | Carga una vez las copias incluidas de PDF.js y jsPDF; nunca descarga código ni documentos de una CDN.  | [L14504](../WorkSpace.html#L14504) |
| pdfPageLines | Ordena el texto por línea y posición, preservando separaciones entre columnas sin inventar campos de un informe.  | [L14511](../WorkSpace.html#L14511) |
| pdfToMarkdown | Extrae la capa textual de todas las páginas admitidas, con controles de tamaño y aviso explícito cuando haría falta OCR.  | [L14513](../WorkSpace.html#L14513) |
| markdownToPdf | Genera texto seleccionable, títulos, listas y tablas paginadas con una fuente Unicode incluida.  | [L14522](../WorkSpace.html#L14522) |
| pdfTextBlock | Compone líneas completas y añade páginas sin recortar el texto.  | [L14529](../WorkSpace.html#L14529) |
| pdfReadableText | Conserva texto alternativo y destino de enlaces en un fragmento inerte, sin cargar imágenes ni otros recursos.  | [L14532](../WorkSpace.html#L14532) |
| drawDocumentBlock | Conserva el orden de lectura del Markdown y representa imágenes por su texto alternativo, sin solicitudes externas.  | [L14534](../WorkSpace.html#L14534) |
| saveDocumentBytes | Usa el selector nativo o una descarga binaria conservando exactamente los bytes del PDF.  | [L14551](../WorkSpace.html#L14551) |
| importPdfDraft | Conserva el borrador anterior y crea otro solo cuando la extracción PDF completa termina correctamente.  | [L14569](../WorkSpace.html#L14569) |
| exportNativeRules | Envuelve las reglas y sus dependencias en el formato propio conservando la selección y validación existentes.  | [L14583](../WorkSpace.html#L14583) |
| refreshPackageLabels | Mantiene los nombres accesibles del guardado y del destino de sincronización de acuerdo con el formato elegido.  | [L14591](../WorkSpace.html#L14591) |
| publicReference | Usa únicamente códigos públicos; los registros aún no guardados no exponen su UID.  | [L14606](../WorkSpace.html#L14606) |
| safeText | Quita credenciales reconocibles, parámetros de URL y referencias internas de los mensajes de diagnóstico.  | [L14608](../WorkSpace.html#L14608) |
| cleanDebug | Recorre datos de diagnóstico con límites explícitos; elimina claves de credenciales y prototipos.  | [L14610](../WorkSpace.html#L14610) |
| debugStore | Separa las transacciones del diario de las escrituras del motor para impedir recursión o bloqueos de guardado.  | [L14612](../WorkSpace.html#L14612) |
| appendDebug | Serializa el diario y aplica retención por eventos; un fallo de diagnóstico nunca revierte datos ya confirmados.  | [L14614](../WorkSpace.html#L14614) |
| debugProjectionIndex | Construye una sola vez los índices de referencias de un lote, evitando búsquedas cuadráticas en cada campo.  | [L14616](../WorkSpace.html#L14616) |
| debugProjection | Convierte registros y definiciones a metadatos y valores públicos sin copiar configuración ni historiales acumulados.  | [L14618](../WorkSpace.html#L14618) |
| captureDebug | Registra diferencias únicamente después de confirmar la transacción, incluidas altas y bajas de definiciones.  | [L14629](../WorkSpace.html#L14629) |
| debugError | Conserva errores capturados y su etapa sin registrar cuerpos de red ni claves.  | [L14637](../WorkSpace.html#L14637) |
| traceRule | Distingue evaluación y guardado: una simulación no se registra como un cambio aplicado.  | [L14639](../WorkSpace.html#L14639) |
| debugList | Espera las escrituras pendientes y devuelve registros legibles para el visor.  | [L14641](../WorkSpace.html#L14641) |
| debugOptions | Guarda solo preferencias del dispositivo, fuera del backup compartido.  | [L14643](../WorkSpace.html#L14643) |
| debugScope | Reutiliza los alcances del exportador sin sumar registros ajenos a la selección.  | [L14645](../WorkSpace.html#L14645) |
| debugBundle | Por defecto exporta solo metadatos; valores, esquemas y lógica exigen una elección explícita.  | [L14652](../WorkSpace.html#L14652) |
| validateDebugReport | Comprueba informes recibidos como datos; nunca ejecuta su SQL ni sus reglas.  | [L14660](../WorkSpace.html#L14660) |
| importDebugReport | Importa a la plantilla de diagnóstico local, sin alterar registros ni estructuras de trabajo.  | [L14662](../WorkSpace.html#L14662) |
| debugGithub | Prepara un enlace de borrador público que solo contiene versión, plataforma y cantidades de eventos.  | [L14664](../WorkSpace.html#L14664) |
| debugImportPreview | Permite revisar y guardar un informe como diagnóstico; no lo confunde con un backup.  | [L14666](../WorkSpace.html#L14666) |
| openDebugExport | Presenta alcance, opciones y vista previa antes de producir el archivo o el borrador de GitHub.  | [L14668](../WorkSpace.html#L14668) |
| updateDebugPreview | Invalida la descarga durante cambios de alcance y muestra exactamente el archivo que se descargará.  | [L14674](../WorkSpace.html#L14674) |
| installDebug | Ubica preferencias y visor paginado dentro de Configuración, sin agregar datos personales al motor.  | [L14682](../WorkSpace.html#L14682) |
| debugSqlBoundary | Registra también errores de preparación capturados por el editor, aunque no lleguen a una transacción.  | [L14687](../WorkSpace.html#L14687) |
| edit | Serializa cambios del dispositivo y reclamaciones de vencimientos entre pestañas.  | [L14707](../WorkSpace.html#L14707) |
| availableRules | Solo permite preparar reglas manuales activas de una sección elegible.  | [L14724](../WorkSpace.html#L14724) |
| add | Crea una fecha explícita; no importa ni activa agendas de otros dispositivos.  | [L14729](../WorkSpace.html#L14729) |
| nextDate | Conserva hora local y agrupa vencimientos pasados; no reproduce una avalancha.  | [L14740](../WorkSpace.html#L14740) |
| tick | Emite avisos una vez y guarda actividad pendiente antes de notificar.  | [L14750](../WorkSpace.html#L14750) |
| review | Abre el recorrido manual original: calcular, revisar y confirmar permanecen separados.  | [L14779](../WorkSpace.html#L14779) |
| speak | Lee únicamente tras un gesto y con voz anunciada como local, sin reconocimiento remoto.  | [L14791](../WorkSpace.html#L14791) |
| install | Controles accesibles por teclado; no hace falta habilitar Modo desarrollador.  | [L14800](../WorkSpace.html#L14800) |
| createKSQL | Cada instancia mantiene sus propias propuestas privadas, sin otra base ni ejecución de código generado.  | [L14862](../WorkSpace.html#L14862) |
| freeze | Inmoviliza la vista pública de una propuesta, conservando el original dentro del motor.  | [L14867](../WorkSpace.html#L14867) |
| parse | Verifica el tipo y tamaño de entrada antes de usar el analizador existente.  | [L14869](../WorkSpace.html#L14869) |
| prepare | Valida sin escribir y devuelve una vista inmutable; ningún resultado público autoriza modificaciones adicionales.  | [L14875](../WorkSpace.html#L14875) |
| apply | Exige aprobación explícita y consume una propuesta una sola vez; el adaptador comprueba concurrencia dentro de IndexedDB.  | [L14882](../WorkSpace.html#L14882) |
| discard | Descarta la propuesta local sin escribir ni alterar los registros.  | [L14892](../WorkSpace.html#L14892) |
| query | Solo admite un plan de lectura; nunca prepara escrituras cuando se solicita una consulta.  | [L14894](../WorkSpace.html#L14894) |
| setComposeFile | Conserva el adjunto anterior si la nueva selección es inválida; no lee ni envía mientras se redacta.  | [L14918](../WorkSpace.html#L14918) |
| captureComposeText | Trata el texto externo como documento, sin convertirlo en instrucciones ni crear registros.  | [L14930](../WorkSpace.html#L14930) |
| showConversationResponse | Lee respuestas como Markdown saneado y limita los nodos visibles sin perder el historial de registros.  | [L14938](../WorkSpace.html#L14938) |
| receiveNativeCapture | Consume la cola Android solo después de conservar el texto como adjunto y deja lo pendiente cuando hay otro abierto.  | [L14946](../WorkSpace.html#L14946) |

## Fuentes extraídas

| Archivo | Responsabilidad |
| --- | --- |
| [ksql-core.js](../src/ksql-core.js) | API inmutable de preparación, lectura y confirmación. |
| [workspace-compose.js](../src/workspace-compose.js) | Adjunto común, texto externo, cola Android y conversación reciente. |
| [bundle-modules.py](../scripts/bundle-modules.py) | Integra ambas fuentes en el HTML autónomo. |
