## Revisión 35

`dropboxFailure` reconoce texto plano y JSON con causas y permisos conocidos, sin mostrar el cuerpo recibido. `authorizedDropboxSession` valida una autorización antes de sustituir la anterior. `downloadDropbox` distingue el segundo fallo de transporte y evita repetir un permiso ausente por otra vía. Hay 1.532 comentarios en el HTML (40 HTML, 143 CSS, 1.349 JavaScript), todos con KWComment. [Permisos](Dropbox-rev35.md) · [Pruebas](Testing-rev35.md).

## Revisión 34

`KWComment WS:MODULO wsSyncMerge` compara una base común y combina cambios compatibles; `pendingDropboxAuth` conserva el intento PKCE temporal; `downloadDropbox` recupera una descarga mediante un enlace temporal oficial. `wsConfigurationWriters` integra las conexiones con Guardar configuración y `wsTransaction` comprueba la base esperada antes de aplicar cambios remotos. Hay 1.530 comentarios verificados (40 HTML, 143 CSS, 1.347 JavaScript), todos con KWComment. [Uso](Dropbox-rev34.md) · [Pruebas](Testing-rev34.md). Los recuentos anteriores corresponden a sus revisiones históricas.

# Mapa del código de WorkSpace

Revisión 33: se incorpora `KWComment WS:MODULO wsSynchronization`, coordinador del botón, estados y destinos; `reviewDropbox` gestiona la revisión; `setSyncSettings` conserva preferencias; `localStatus` comunica el guardado local. Hay 1.512 comentarios verificados con KWComment. [Uso y estado](Sync-rev33.md). Los recuentos de las etapas de anotación anteriores se conservan como evidencia histórica.

Revisión 32: se añaden los recorridos `KWComment WS:FUNCION syncProposalControls` y `KWComment WS:FUNCION prepareSqlRequest`. El primero bloquea la validación vacía; el segundo recupera un pedido sin enviarlo. La anotación y los recuentos siguientes describen la etapa original 31; la corrección funcional se valida por separado en [Testing-rev32-native.md](Testing-rev32-native.md).

Revisión 31. Los comentarios están en el HTML original, sin separar ni duplicar el motor. Todos los comentarios empiezan con `KWComment`; buscá esa palabra para recorrerlos sin cambiar delimitadores. Para una parte concreta, usá `KWComment WS:INDICE`, `WS:MODULO`, `WS:FUNCION`, `WS:ESTADO`, `WS:ENLACE`, `WS:ESTILO` o `WS:INTERFAZ`. Se usan comentarios HTML, CSS y JavaScript según la sección.

La anotación comprobó que los diez scripts ejecutables conservan el mismo árbol sintáctico antes y después de insertar los comentarios. Esta equivalencia verifica solo la etapa de anotación; las modificaciones funcionales se validan en las suites. Digest de esa comparación: `c229d4da8d4e70a012c81a20c423f2c2bf6d7d5fffc1b1b452d9a32aa7e334b7`.

Hay 995 funciones, métodos o manejadores con marcador y 1356 comentarios nuevos en total. Los callbacks breves de recorridos se explican en su función contenedora. Las cadenas de datos, las expresiones SQL y el catálogo JSON se conservan como datos; no se insertan comentarios dentro de ellos.

El HTML conserva implementaciones históricas y adaptadores que luego se sustituyen. El orden de ejecución y las asignaciones posteriores determinan la versión activa; no se eliminan esas capas durante una revisión de documentación. Los marcadores `@workspace-section` mantienen el particionado para auditoría.

El prefijo común `KWComment` está verificado en 1497 comentarios: 40 de HTML, 143 de CSS y 1314 de JavaScript, sin comentarios omitidos. La incorporación del prefijo también conservó el árbol de los diez scripts; digest de esa etapa: `d34e2e6a3993905e9b389a4471ce7e5b539e6eacd6bb22d13ff9f4785a7dbfaf`. Los literales y cadenas de datos no se tratan como comentarios.

## Recorridos principales

- Arranque y almacenamiento: `initializeApp`, `openDB`, `wsTransaction`.
- Tipos, identidades y campos: `definitionPackage`, `wsAssignCodes`, `wsControl`, `wsReadControl`.
- Editor visual: `wsStructuredEditor`, `openWsElement`, `drawUniversalRule`, `drawTemplateFields`.
- SQL: `wsSqlTokenize`, `wsSqlParse`, `wsSqlFormatRule`, `globalThis.wsAiSql`, `globalThis.wsDatabase`.
- IA: `updateContext`, `refreshSqlContext`, `generate`, `prepare`, `renderChanges`.
- Perfiles: `globalThis.wsExperience`, `setExperience`, `profile`.
- Backup y conexión: `globalThis.wsLocalBackup`, `globalThis.wsCloudSync`.

## Índice de funciones y estado

| Marcador | Propósito |
| --- | --- |
| `KWComment WS:MODULO nucleo` | Modelo de registros, persistencia, vistas, formularios, reglas, importación y compatibilidad histórica. |
| `KWComment WS:FUNCION workspaceTemplateOf` | Resuelve la sección de un elemento conservando compatibilidad con datos anteriores. |
| `KWComment WS:FUNCION workspaceEngineDefaults` | Resuelve una parte acotada de la operación de su módulo (workspaceEngineDefaults). |
| `KWComment WS:FUNCION normalizeWorkspaceEngine` | Completa la estructura del motor sin inventar registros de uso. |
| `KWComment WS:FUNCION applyWorkspaceRules` | Ejecuta las reglas declarativas autorizadas para una operación. |
| `KWComment WS:FUNCION equals` | Resuelve una parte acotada de la operación de su módulo (equals). |
| `KWComment WS:FUNCION notEquals` | Resuelve una parte acotada de la operación de su módulo (notEquals). |
| `KWComment WS:FUNCION isEmpty` | Resuelve una parte acotada de la operación de su módulo (isEmpty). |
| `KWComment WS:FUNCION isNotEmpty` | Resuelve una parte acotada de la operación de su módulo (isNotEmpty). |
| `KWComment WS:FUNCION changed` | Publica el valor validado del editor visual a su borrador. |
| `KWComment WS:FUNCION greaterThan` | Resuelve una parte acotada de la operación de su módulo (greaterThan). |
| `KWComment WS:FUNCION lessThan` | Resuelve una parte acotada de la operación de su módulo (lessThan). |
| `KWComment WS:FUNCION -` | Resuelve una parte acotada de la operación de su módulo ($). |
| `KWComment WS:FUNCION announce` | Resuelve una parte acotada de la operación de su módulo (announce). |
| `KWComment WS:FUNCION fillSelect` | Sincroniza el estado y los controles de la operación actual (fillSelect). |
| `KWComment WS:FUNCION addBlankOption` | Resuelve una parte acotada de la operación de su módulo (addBlankOption). |
| `KWComment WS:FUNCION openDB` | Abre IndexedDB y crea los almacenes necesarios sin reemplazar los datos existentes. |
| `KWComment WS:FUNCION req.onupgradeneeded` | Resuelve una parte acotada de la operación de su módulo (req.onupgradeneeded). |
| `KWComment WS:FUNCION req.onsuccess` | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). |
| `KWComment WS:FUNCION req.onerror` | Resuelve una parte acotada de la operación de su módulo (req.onerror). |
| `KWComment WS:FUNCION store` | Obtiene el almacén de registros para la transacción solicitada. |
| `KWComment WS:FUNCION getAll` | Lee los elementos persistidos para consultas, validaciones y vistas. |
| `KWComment WS:FUNCION r.onsuccess` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION normalizeElementRecord` | Completa la identidad y metadatos de un elemento persistido. |
| `KWComment WS:FUNCION migrateLegacyElementsToRecords` | Adapta identidades de tareas antiguas al modelo de registros. |
| `KWComment WS:FUNCION tx.onerror` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION tx.onabort` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION saveTask` | Persiste un elemento por el recorrido de compatibilidad de tareas. |
| `KWComment WS:FUNCION deleteTask` | Elimina el elemento indicado del almacén local. |
| `KWComment WS:FUNCION r.onsuccess-2` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-2` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION clearTasks` | Vacía el almacén de elementos durante un reemplazo explícito. |
| `KWComment WS:FUNCION r.onsuccess-3` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-3` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION getAllSessions` | Recupera las sesiones del registro de tiempo. |
| `KWComment WS:FUNCION r.onsuccess-4` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-4` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION saveSession` | Persiste una sesión de trabajo o pausa con sus tiempos. |
| `KWComment WS:FUNCION r.onsuccess-5` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-5` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION clearSessions` | Vacía las sesiones durante una restauración explícita. |
| `KWComment WS:FUNCION r.onsuccess-6` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-6` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION uuid` | Genera una identidad local para un registro nuevo. |
| `KWComment WS:FUNCION escapeHtml` | Escapa texto antes de incorporarlo a una representación HTML. |
| `KWComment WS:FUNCION markdown` | Resuelve una parte acotada de la operación de su módulo (markdown). |
| `KWComment WS:FUNCION configStore` | Accede a las preferencias internas del dispositivo, separadas del backup portable. |
| `KWComment WS:FUNCION loadConfig` | Recupera preferencias y aplica los valores compatibles con esta instalación. |
| `KWComment WS:FUNCION r.onsuccess-7` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-7` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION persistConfig` | Guarda la configuración local del motor. |
| `KWComment WS:FUNCION ensureUiPreferences` | Comprueba condiciones y datos antes de continuar (ensureUiPreferences). |
| `KWComment WS:FUNCION updateNotificationSettings` | Refleja permisos y preferencias de avisos en la configuración visible. |
| `KWComment WS:FUNCION playNoticeSound` | Emite el sonido configurado para un aviso. |
| `KWComment WS:FUNCION o.onended` | Resuelve una parte acotada de la operación de su módulo (o.onended). |
| `KWComment WS:FUNCION sendSystemNotice` | Solicita y presenta un aviso utilizando la capacidad disponible del dispositivo. |
| `KWComment WS:FUNCION n.onclick` | Resuelve una parte acotada de la operación de su módulo (n.onclick). |
| `KWComment WS:FUNCION evento-enableNotifications-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-enableNotifications-onclick). |
| `KWComment WS:FUNCION syncConfigGlobals` | Actualiza los adaptadores de interfaz desde la configuración vigente. |
| `KWComment WS:FUNCION refillSelect` | Sincroniza el estado y los controles de la operación actual (refillSelect). |
| `KWComment WS:FUNCION selectedFilterValues` | Resuelve valores o coincidencias para la operación actual (selectedFilterValues). |
| `KWComment WS:FUNCION refillCheckboxFilter` | Sincroniza el estado y los controles de la operación actual (refillCheckboxFilter). |
| `KWComment WS:FUNCION sprintFilterValue` | Resuelve una parte acotada de la operación de su módulo (sprintFilterValue). |
| `KWComment WS:FUNCION refillSprintFilter` | Sincroniza el estado y los controles de la operación actual (refillSprintFilter). |
| `KWComment WS:FUNCION updateBulkSprintTarget` | Sincroniza el estado y los controles de la operación actual (updateBulkSprintTarget). |
| `KWComment WS:FUNCION refillSelects` | Sincroniza el estado y los controles de la operación actual (refillSelects). |
| `KWComment WS:FUNCION calendarPattern` | Obtiene el patrón de etiquetas del calendario. |
| `KWComment WS:FUNCION calendarLabel` | Genera una etiqueta del calendario configurado. |
| `KWComment WS:FUNCION sprintForDate` | Calcula el ciclo que corresponde a una fecha según el calendario configurado. |
| `KWComment WS:FUNCION sprintLabel` | Genera la etiqueta visible de un ciclo. |
| `KWComment WS:FUNCION sprintOptionsAroundCurrent` | Construye las opciones de ciclos próximos al actual. |
| `KWComment WS:FUNCION refillSprintSelect` | Sincroniza el estado y los controles de la operación actual (refillSprintSelect). |
| `KWComment WS:FUNCION setDefaultSprint` | Resuelve una parte acotada de la operación de su módulo (setDefaultSprint). |
| `KWComment WS:FUNCION sprintEnd` | Calcula el último día de un ciclo. |
| `KWComment WS:FUNCION sprintMidpoints` | Calcula los puntos intermedios usados por las revisiones del ciclo. |
| `KWComment WS:FUNCION localDate` | Formatea una fecha para los controles locales. |
| `KWComment WS:FUNCION updateSprintInfo` | Presenta el ciclo actual y sus fechas en la interfaz. |
| `KWComment WS:FUNCION renameConfigValue` | Resuelve una parte acotada de la operación de su módulo (renameConfigValue). |
| `KWComment WS:FUNCION deleteConfigValue` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (deleteConfigValue). |
| `KWComment WS:FUNCION renderColumnLabelsEditor` | Construye o actualiza los controles y la representación visible (renderColumnLabelsEditor). |
| `KWComment WS:FUNCION renderConfigLists` | Construye o actualiza los controles y la representación visible (renderConfigLists). |
| `KWComment WS:FUNCION normalizeLegacyConfig` | Adapta la forma anterior de configuración conservando sus valores. |
| `KWComment WS:FUNCION normalizeLegacyTask` | Adapta los campos históricos de una tarea al formato compatible. |
| `KWComment WS:FUNCION migrateTo08` | Aplica la migración histórica correspondiente a las instalaciones anteriores. |
| `KWComment WS:FUNCION r.onsuccess-8` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-8` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION r.onsuccess-9` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-9` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION applyStatePriorityRule` | Sincroniza el estado y los controles de la operación actual (applyStatePriorityRule). |
| `KWComment WS:FUNCION isoLocalDate` | Obtiene la fecha local en formato de calendario. |
| `KWComment WS:FUNCION priorityPolicy` | Resuelve una parte acotada de la operación de su módulo (priorityPolicy). |
| `KWComment WS:FUNCION sprintFromLabel` | Interpreta una etiqueta de ciclo con el calendario vigente. |
| `KWComment WS:FUNCION recalculateTaskDates` | Resuelve una parte acotada de la operación de su módulo (recalculateTaskDates). |
| `KWComment WS:FUNCION updateSortHeaderIndicators` | Sincroniza el estado y los controles de la operación actual (updateSortHeaderIndicators). |
| `KWComment WS:FUNCION columnLabel` | Resuelve una parte acotada de la operación de su módulo (columnLabel). |
| `KWComment WS:FUNCION captureCurrentView` | Captura columnas, filtros y orden de la vista actual. |
| `KWComment WS:FUNCION ensureTemplateViews` | Comprueba condiciones y datos antes de continuar (ensureTemplateViews). |
| `KWComment WS:FUNCION restoreTemplateView` | Recupera la vista guardada de la sección. |
| `KWComment WS:FUNCION restoreDefaultView` | Selecciona la vista inicial configurada. |
| `KWComment WS:FUNCION applyColumnLabels` | Aplica nombres visibles a columnas y controles. |
| `KWComment WS:FUNCION checkHourlyNotice` | Comprueba condiciones y datos antes de continuar (checkHourlyNotice). |
| `KWComment WS:FUNCION wsSortKey` | Obtiene el valor que se usa para ordenar una columna. |
| `KWComment WS:FUNCION wsCompareSortValues` | Compara valores tipados para el orden de la vista. |
| `KWComment WS:FUNCION missing` | Resuelve una parte acotada de la operación de su módulo (missing). |
| `KWComment WS:FUNCION find` | Busca una coincidencia en el conjunto local del módulo. |
| `KWComment WS:FUNCION compareValues` | Resuelve una parte acotada de la operación de su módulo (compareValues). |
| `KWComment WS:FUNCION formatDuration` | Convierte una duración acumulada a texto legible. |
| `KWComment WS:FUNCION sessionDurations` | Suma trabajo y pausas de una sesión sin reescribir el historial. |
| `KWComment WS:FUNCION currentSessionState` | Determina la fase activa de una sesión. |
| `KWComment WS:FUNCION addDays` | Resuelve una parte acotada de la operación de su módulo (addDays). |
| `KWComment WS:FUNCION pendingTask` | Resuelve valores o coincidencias para la operación actual (pendingTask). |
| `KWComment WS:FUNCION manualEvents` | Resuelve una parte acotada de la operación de su módulo (manualEvents). |
| `KWComment WS:FUNCION reviewedInSprint` | Resuelve una parte acotada de la operación de su módulo (reviewedInSprint). |
| `KWComment WS:FUNCION recordManualChange` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordManualChange). |
| `KWComment WS:FUNCION taskDueAlerts` | Calcula avisos de vencimiento sin modificar los elementos. |
| `KWComment WS:FUNCION matchesDueFilter` | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). |
| `KWComment WS:FUNCION publishTaskAlerts` | Anuncia los avisos que corresponden a los registros consultados. |
| `KWComment WS:FUNCION migrateTo016` | Aplica la migración histórica de sesiones y tareas cuando corresponde. |
| `KWComment WS:FUNCION r.onsuccess-10` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-10` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION r.onsuccess-11` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-11` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION updateAutomaticSprints` | Sincroniza el estado y los controles de la operación actual (updateAutomaticSprints). |
| `KWComment WS:FUNCION updateSelectionUI` | Sincroniza el contador de selección y las acciones por lote. |
| `KWComment WS:FUNCION makeQuickSelect` | Construye o actualiza los controles y la representación visible (makeQuickSelect). |
| `KWComment WS:FUNCION applyQuickEdit` | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). |
| `KWComment WS:FUNCION renderMarkdown` | Convierte Markdown a la representación visual permitida por la aplicación. |
| `KWComment WS:FUNCION escape` | Resuelve una parte acotada de la operación de su módulo (escape). |
| `KWComment WS:FUNCION escapeAttr` | Resuelve una parte acotada de la operación de su módulo (escapeAttr). |
| `KWComment WS:FUNCION formatText` | Genera una representación estable y legible del dato (formatText). |
| `KWComment WS:FUNCION inline` | Resuelve una parte acotada de la operación de su módulo (inline). |
| `KWComment WS:FUNCION isSep` | Resuelve una parte acotada de la operación de su módulo (isSep). |
| `KWComment WS:FUNCION cells` | Resuelve una parte acotada de la operación de su módulo (cells). |
| `KWComment WS:FUNCION renderInlineMarkdown` | Presenta formato Markdown dentro de un texto breve. |
| `KWComment WS:FUNCION hasMarkdownLink` | Resuelve una parte acotada de la operación de su módulo (hasMarkdownLink). |
| `KWComment WS:FUNCION plainLabel` | Genera una representación estable y legible del dato (plainLabel). |
| `KWComment WS:FUNCION migrateLegacyLink` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (migrateLegacyLink). |
| `KWComment WS:FUNCION migrateTo0172` | Actualiza referencias históricas de enlaces conservando el contenido. |
| `KWComment WS:FUNCION r.onsuccess-12` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-12` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION r.onsuccess-13` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-13` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION buildHistorySection` | Presenta las entradas del historial de un registro. |
| `KWComment WS:FUNCION buildTaskDetail` | Construye el detalle de una tarea del recorrido compatible. |
| `KWComment WS:FUNCION copyMarkdownText` | Resuelve una parte acotada de la operación de su módulo (copyMarkdownText). |
| `KWComment WS:FUNCION render` | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. |
| `KWComment WS:FUNCION resetForm` | Resuelve una parte acotada de la operación de su módulo (resetForm). |
| `KWComment WS:FUNCION showEditor` | Construye o actualiza los controles y la representación visible (showEditor). |
| `KWComment WS:FUNCION updateReviewFields` | Sincroniza el estado y los controles de la operación actual (updateReviewFields). |
| `KWComment WS:FUNCION evento-reviewTask-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-reviewTask-onclick). |
| `KWComment WS:FUNCION evento-copyEditorMarkdown-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-copyEditorMarkdown-onclick). |
| `KWComment WS:FUNCION evento-newTask-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick). |
| `KWComment WS:FUNCION evento-cancelEdit-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-cancelEdit-onclick). |
| `KWComment WS:FUNCION evento-taskForm-onsubmit` | Resuelve una parte acotada de la operación de su módulo (evento-taskForm-onsubmit). |
| `KWComment WS:FUNCION evento-clearSelection-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-clearSelection-onclick). |
| `KWComment WS:FUNCION evento-clearFilters-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick). |
| `KWComment WS:FUNCION evento-applyBulk-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick). |
| `KWComment WS:FUNCION applyBulkArchive` | Sincroniza el estado y los controles de la operación actual (applyBulkArchive). |
| `KWComment WS:FUNCION evento-migrateBulk-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick). |
| `KWComment WS:FUNCION evento-archiveBulk-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick). |
| `KWComment WS:FUNCION evento-restoreBulk-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick). |
| `KWComment WS:FUNCION evento-deleteBulk-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick). |
| `KWComment WS:FUNCION request.onsuccess` | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). |
| `KWComment WS:FUNCION tx.onerror-2` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION tx.onabort-2` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION evento-taskList-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). |
| `KWComment WS:FUNCION evento-taskTable-query` | Resuelve una parte acotada de la operación de su módulo (evento-taskTable-query). |
| `KWComment WS:FUNCION evento-togglePreview-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-togglePreview-onclick). |
| `KWComment WS:FUNCION renderStructuredContent` | Presenta contenido Markdown, CSV o JSON almacenado como contenido del usuario. |
| `KWComment WS:FUNCION updatePreview` | Actualiza la vista previa sin guardar cambios. |
| `KWComment WS:FUNCION evento-openConfig-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-openConfig-onclick). |
| `KWComment WS:FUNCION evento-closeConfig-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick). |
| `KWComment WS:FUNCION evento-configLists-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-configLists-onclick). |
| `KWComment WS:FUNCION evento-resetColumnLabels-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-resetColumnLabels-onclick). |
| `KWComment WS:FUNCION evento-saveDefaultView-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick). |
| `KWComment WS:FUNCION evento-resetDefaultView-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick). |
| `KWComment WS:FUNCION evento-saveConfig-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-saveConfig-onclick). |
| `KWComment WS:FUNCION switchMainView` | Alterna la sección principal y administra el foco de navegación. |
| `KWComment WS:FUNCION drawReadmeSqlPlayground` | Construye el simulador del manual con datos ficticios y sin persistencia. |
| `KWComment WS:FUNCION addRow` | Resuelve una parte acotada de la operación de su módulo (addRow). |
| `KWComment WS:FUNCION evento-openReadme-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-openReadme-onclick). |
| `KWComment WS:FUNCION evento-closeReadme-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-closeReadme-onclick). |
| `KWComment WS:FUNCION updateTicketFields` | Sincroniza el estado y los controles de la operación actual (updateTicketFields). |
| `KWComment WS:FUNCION recalculateTicketForm` | Resuelve una parte acotada de la operación de su módulo (recalculateTicketForm). |
| `KWComment WS:FUNCION recalculateFormDates` | Resuelve una parte acotada de la operación de su módulo (recalculateFormDates). |
| `KWComment WS:FUNCION applySprintMode` | Sincroniza el estado y los controles de la operación actual (applySprintMode). |
| `KWComment WS:FUNCION pomSetting` | Resuelve una parte acotada de la operación de su módulo (pomSetting). |
| `KWComment WS:FUNCION pomPhaseLabel` | Resuelve una parte acotada de la operación de su módulo (pomPhaseLabel). |
| `KWComment WS:FUNCION pomLimit` | Resuelve una parte acotada de la operación de su módulo (pomLimit). |
| `KWComment WS:FUNCION pomElapsed` | Resuelve una parte acotada de la operación de su módulo (pomElapsed). |
| `KWComment WS:FUNCION advancePomodoro` | Avanza de fase en el temporizador y registra la transición. |
| `KWComment WS:FUNCION openTimePanel` | Abre el panel de seguimiento de tiempo para el registro elegido. |
| `KWComment WS:FUNCION updateTimePanel` | Actualiza los tiempos y acciones disponibles del panel. |
| `KWComment WS:FUNCION evento-timeStart-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-timeStart-onclick). |
| `KWComment WS:FUNCION evento-timePause-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-timePause-onclick). |
| `KWComment WS:FUNCION evento-timeStop-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-timeStop-onclick). |
| `KWComment WS:FUNCION heartbeatSessions` | Actualiza la presentación y persistencia del seguimiento de tiempo abierto. |
| `KWComment WS:FUNCION evento-timeClose-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-timeClose-onclick). |
| `KWComment WS:FUNCION restoreOpenSession` | Recupera una sesión pendiente al abrir la aplicación. |
| `KWComment WS:FUNCION resolveRecovery` | Aplica la decisión explícita sobre una sesión interrumpida. |
| `KWComment WS:FUNCION evento-recoveryContinue-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-recoveryContinue-onclick). |
| `KWComment WS:FUNCION evento-recoveryPause-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-recoveryPause-onclick). |
| `KWComment WS:FUNCION evento-recoveryStop-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-recoveryStop-onclick). |
| `KWComment WS:FUNCION rememberBackupHandle` | Persiste el destino local y espera la confirmación de la transacción IndexedDB. |
| `KWComment WS:FUNCION tx.oncomplete` | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). |
| `KWComment WS:FUNCION tx.onerror-3` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION recoverBackupHandle` | Recupera la referencia del JSON de backup elegido anteriormente. |
| `KWComment WS:FUNCION request.onsuccess-2` | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). |
| `KWComment WS:FUNCION request.onerror` | Resuelve una parte acotada de la operación de su módulo (request.onerror). |
| `KWComment WS:FUNCION buildBackupData` | Construye el backup portable con estructura, elementos, configuración e historial. |
| `KWComment WS:FUNCION writeBackup` | Escribe y cierra el archivo de backup elegido. |
| `KWComment WS:FUNCION formatBackupDateTime` | Presenta fecha y hora del guardado en el formato local de la interfaz. |
| `KWComment WS:FUNCION showLastBackupInfo` | Recupera la fecha legada del backup para compatibilidad. |
| `KWComment WS:FUNCION recordBackupSaved` | Registra la fecha por el recorrido histórico de exportación. |
| `KWComment WS:FUNCION evento-saveBackup-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick). |
| `KWComment WS:FUNCION downloadBackup` | Prepara una copia descargable sin afirmar que se confirmó una escritura local. |
| `KWComment WS:FUNCION replaceWorkspaceBackupAtomically` | Restaura registros, sesiones y configuración en una sola transacción. |
| `KWComment WS:FUNCION tx.oncomplete-2` | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). |
| `KWComment WS:FUNCION tx.onerror-4` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION tx.onabort-3` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION validateImport` | Valida el formato de entrada antes de ofrecer su restauración. |
| `KWComment WS:FUNCION evento-importJson-onchange` | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). |
| `KWComment WS:FUNCION backup.onclick` | Resuelve una parte acotada de la operación de su módulo (backup.onclick). |
| `KWComment WS:FUNCION importButton.onclick` | Resuelve una parte acotada de la operación de su módulo (importButton.onclick). |
| `KWComment WS:FUNCION bulletStatus` | Resuelve una parte acotada de la operación de su módulo (bulletStatus). |
| `KWComment WS:FUNCION migrateTo018` | Aplica la migración histórica de revisión y estados. |
| `KWComment WS:FUNCION r.onsuccess-14` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-14` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION r.onsuccess-15` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-15` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION migrateTo0181` | Completa la migración histórica de registros cuando está pendiente. |
| `KWComment WS:FUNCION r.onsuccess-16` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-16` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION r.onsuccess-17` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-17` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION migrateSelectedToSprint` | Reasigna el ciclo de los elementos seleccionados por el recorrido compatible. |
| `KWComment WS:FUNCION applyWorkspaceSpace` | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). |
| `KWComment WS:FUNCION wsFields` | Resuelve una parte acotada de la operación de su módulo (wsFields). |
| `KWComment WS:FUNCION openWsElement` | Conecta una acción con su editor o recorrido de navegación (openWsElement). |
| `KWComment WS:FUNCION evento-wsElementCancel-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick). |
| `KWComment WS:FUNCION evento-wsElementForm-onsubmit` | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). |
| `KWComment WS:FUNCION organizeWorkspaceNavigation` | Resuelve una parte acotada de la operación de su módulo (organizeWorkspaceNavigation). |
| `KWComment WS:FUNCION initializeApp` | Coordina apertura de base, recuperación, preferencias, vistas y temporizadores. |
| `KWComment WS:FUNCION initializeAppearance` | Recupera y valida tema, contraste, tamaño del texto y densidad. |
| `KWComment WS:FUNCION applyAppearance` | Aplica las preferencias visuales mediante atributos y estilos de la raíz. |
| `KWComment WS:FUNCION saveAppearance` | Persiste la apariencia elegida y comunica errores de guardado. |
| `KWComment WS:FUNCION -id-.onchange` | Resuelve una parte acotada de la operación de su módulo ($(id).onchange). |
| `KWComment WS:FUNCION evento-uiDensity-onchange` | Resuelve una parte acotada de la operación de su módulo (evento-uiDensity-onchange). |
| `KWComment WS:FUNCION evento-resetAppearance-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-resetAppearance-onclick). |
| `KWComment WS:FUNCION adminNode` | Resuelve una parte acotada de la operación de su módulo (adminNode). |
| `KWComment WS:FUNCION adminButton` | Resuelve una parte acotada de la operación de su módulo (adminButton). |
| `KWComment WS:FUNCION b.onclick` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION adminOptions` | Resuelve una parte acotada de la operación de su módulo (adminOptions). |
| `KWComment WS:FUNCION refreshAdminOptions` | Sincroniza el estado y los controles de la operación actual (refreshAdminOptions). |
| `KWComment WS:FUNCION adminSave` | Resuelve una parte acotada de la operación de su módulo (adminSave). |
| `KWComment WS:FUNCION drawAdmin` | Construye o actualiza los controles y la representación visible (drawAdmin). |
| `KWComment WS:FUNCION evento-openTemplateAdmin-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-openTemplateAdmin-onclick). |
| `KWComment WS:FUNCION evento-adminClose-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-adminClose-onclick). |
| `KWComment WS:FUNCION evento-adminCreate-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick). |
| `KWComment WS:FUNCION evento-adminRename-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick). |
| `KWComment WS:FUNCION evento-saveConfig-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-saveConfig-onclick). |
| `KWComment WS:FUNCION drawRelations` | Construye o actualiza los controles y la representación visible (drawRelations). |
| `KWComment WS:FUNCION check.onchange` | Comprueba condiciones y datos antes de continuar (check.onchange). |
| `KWComment WS:FUNCION openWsElement-2` | Conecta una acción con su editor o recorrido de navegación (openWsElement). |
| `KWComment WS:FUNCION templateValues` | Resuelve una parte acotada de la operación de su módulo (templateValues). |
| `KWComment WS:FUNCION syncTemplateControls` | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). |
| `KWComment WS:FUNCION show` | Construye o actualiza los controles y la representación visible (show). |
| `KWComment WS:FUNCION x.oninput` | Resuelve una parte acotada de la operación de su módulo (x.oninput). |
| `KWComment WS:FUNCION matchExtraFilters` | Resuelve valores o coincidencias para la operación actual (matchExtraFilters). |
| `KWComment WS:FUNCION extraBulkChanges` | Resuelve una parte acotada de la operación de su módulo (extraBulkChanges). |
| `KWComment WS:FUNCION drawRuleEditor` | Construye o actualiza los controles y la representación visible (drawRuleEditor). |
| `KWComment WS:FUNCION control` | Resuelve una parte acotada de la operación de su módulo (control). |
| `KWComment WS:FUNCION x.onchange` | Resuelve una parte acotada de la operación de su módulo (x.onchange). |
| `KWComment WS:FUNCION draw` | Actualiza la presentación del módulo desde sus datos locales. |
| `KWComment WS:FUNCION cb.onchange` | Resuelve una parte acotada de la operación de su módulo (cb.onchange). |
| `KWComment WS:FUNCION normalize` | Comprueba y normaliza la estructura de una propuesta interna. |
| `KWComment WS:FUNCION make` | Construye o actualiza los controles y la representación visible (make). |
| `KWComment WS:FUNCION validatePackage` | Comprueba condiciones y datos antes de continuar (validatePackage). |
| `KWComment WS:FUNCION showPackage` | Construye o actualiza los controles y la representación visible (showPackage). |
| `KWComment WS:FUNCION b.onclick-2` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION evento-exportTemplatePackage-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick). |
| `KWComment WS:FUNCION parseCSV` | Interpreta o adapta datos conservando los límites del motor (parseCSV). |
| `KWComment WS:FUNCION parseMD` | Interpreta o adapta datos conservando los límites del motor (parseMD). |
| `KWComment WS:FUNCION parseJSON` | Interpreta o adapta datos conservando los límites del motor (parseJSON). |
| `KWComment WS:FUNCION guess` | Interpreta o adapta datos conservando los límites del motor (guess). |
| `KWComment WS:FUNCION templateChoices` | Resuelve una parte acotada de la operación de su módulo (templateChoices). |
| `KWComment WS:FUNCION atomicUpsert` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (atomicUpsert). |
| `KWComment WS:FUNCION show-2` | Construye o actualiza los controles y la representación visible (show). |
| `KWComment WS:FUNCION updateMode` | Sincroniza el estado y los controles de la operación actual (updateMode). |
| `KWComment WS:FUNCION sync` | Sincroniza el estado y los controles de la operación actual (sync). |
| `KWComment WS:FUNCION refreshMatch` | Sincroniza el estado y los controles de la operación actual (refreshMatch). |
| `KWComment WS:FUNCION check.onclick` | Comprueba condiciones y datos antes de continuar (check.onclick). |
| `KWComment WS:FUNCION save.onclick` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (save.onclick). |
| `KWComment WS:FUNCION wsSafeKey` | Resuelve una parte acotada de la operación de su módulo (wsSafeKey). |
| `KWComment WS:FUNCION wsEqual` | Resuelve una parte acotada de la operación de su módulo (wsEqual). |
| `KWComment WS:FUNCION wsEmpty` | Resuelve una parte acotada de la operación de su módulo (wsEmpty). |
| `KWComment WS:FUNCION wsClone` | Resuelve una parte acotada de la operación de su módulo (wsClone). |
| `KWComment WS:FUNCION num` | Resuelve una parte acotada de la operación de su módulo (num). |
| `KWComment WS:FUNCION day` | Resuelve una parte acotada de la operación de su módulo (day). |
| `KWComment WS:FUNCION own` | Resuelve una parte acotada de la operación de su módulo (own). |
| `KWComment WS:FUNCION validateExpr` | Comprueba forma, operaciones y referencias de una expresión declarativa. |
| `KWComment WS:FUNCION safeTree` | Comprueba límites y claves de una estructura interna. |
| `KWComment WS:FUNCION dependencies` | Resuelve las referencias de dependencias de las reglas. |
| `KWComment WS:FUNCION validate` | Valida los datos del módulo antes de permitir su aplicación. |
| `KWComment WS:FUNCION visit` | Resuelve una parte acotada de la operación de su módulo (visit). |
| `KWComment WS:FUNCION evaluate` | Evalúa una expresión declarativa utilizando el contexto local autorizado. |
| `KWComment WS:FUNCION evaluateNode` | Resuelve un nodo del árbol declarativo sin ejecutar código arbitrario. |
| `KWComment WS:FUNCION v` | Resuelve una parte acotada de la operación de su módulo (v). |
| `KWComment WS:FUNCION fn` | Resuelve una parte acotada de la operación de su módulo (fn). |
| `KWComment WS:FUNCION run` | Ejecuta la regla o simulación preparada con sus límites de contexto. |
| `KWComment WS:FUNCION evaluate-2` | Evalúa una expresión declarativa utilizando el contexto local autorizado. |
| `KWComment WS:FUNCION definitionPackage` | Obtiene el catálogo de definiciones del motor activo. |
| `KWComment WS:FUNCION wsSyncFieldCatalog` | Sincroniza campos declarados en secciones con el catálogo compartido. |
| `KWComment WS:FUNCION wsApplyFieldRecord` | Aplica una definición de campo a las secciones asociadas. |
| `KWComment WS:FUNCION wsTemplate` | Busca una sección por su identidad interna. |
| `KWComment WS:FUNCION allWsFields` | Resuelve los campos propios y comunes de una sección. |
| `KWComment WS:FUNCION wsFields-2` | Resuelve una parte acotada de la operación de su módulo (wsFields). |
| `KWComment WS:FUNCION adminOptions-2` | Resuelve una parte acotada de la operación de su módulo (adminOptions). |
| `KWComment WS:FUNCION classificationFor` | Resuelve la clasificación que proporciona opciones a un campo. |
| `KWComment WS:FUNCION templateValues-2` | Resuelve una parte acotada de la operación de su módulo (templateValues). |
| `KWComment WS:FUNCION migrateDefinitionConfig` | Adapta las definiciones históricas a la configuración actual. |
| `KWComment WS:FUNCION preserveLegacyContentVisibility` | Conserva las preferencias anteriores de visibilidad del contenido. |
| `KWComment WS:FUNCION wsContext` | Construye el contexto local de evaluación de reglas y consultas. |
| `KWComment WS:FUNCION queryRule` | Aplica una consulta declarativa sobre los registros disponibles. |
| `KWComment WS:FUNCION applyWorkspaceRules-2` | Ejecuta las reglas declarativas autorizadas para una operación. |
| `KWComment WS:FUNCION pendingTask-2` | Resuelve valores o coincidencias para la operación actual (pendingTask). |
| `KWComment WS:FUNCION wsIndexCodes` | Construye índices entre KathWare ID e identidades internas. |
| `KWComment WS:FUNCION wsCodeTransform` | Traduce referencias públicas y locales sin cambiar la identidad persistida. |
| `KWComment WS:FUNCION wsAssignCodes` | Asigna códigos públicos únicos a los registros que todavía no los tienen. |
| `KWComment WS:FUNCION wsTransaction` | Valida y confirma escrituras de elementos y definiciones en una transacción local. |
| `KWComment WS:FUNCION rowsReq.onsuccess` | Resuelve una parte acotada de la operación de su módulo (rowsReq.onsuccess). |
| `KWComment WS:FUNCION cfgReq.onsuccess` | Resuelve una parte acotada de la operación de su módulo (cfgReq.onsuccess). |
| `KWComment WS:FUNCION tx.oncomplete-3` | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). |
| `KWComment WS:FUNCION tx.onerror-5` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION tx.onabort-4` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION prepareElement` | Prepara un elemento y valida sus campos antes de escribirlo. |
| `KWComment WS:FUNCION kindSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). |
| `KWComment WS:FUNCION wsDisplayFields` | Resuelve una parte acotada de la operación de su módulo (wsDisplayFields). |
| `KWComment WS:FUNCION wsRecordFields` | Obtiene los campos visibles o editables del tipo de registro actual. |
| `KWComment WS:FUNCION wsValue` | Lee un campo del registro según su ruta y tipo. |
| `KWComment WS:FUNCION wsSet` | Asigna un campo usando el adaptador del tipo de registro. |
| `KWComment WS:FUNCION wsRows` | Obtiene los elementos o definiciones de la sección y tipo activos. |
| `KWComment WS:FUNCION wsOptions` | Resuelve opciones declaradas o derivadas de una clasificación. |
| `KWComment WS:FUNCION wsRelationName` | Obtiene el nombre visible de un registro relacionado. |
| `KWComment WS:FUNCION wsRelationText` | Construye el texto usado para buscar una relación. |
| `KWComment WS:FUNCION wsRelationPicker` | Construye el buscador visual de relaciones sin exigir identidades técnicas. |
| `KWComment WS:FUNCION storeSelection` | Resuelve una parte acotada de la operación de su módulo (storeSelection). |
| `KWComment WS:FUNCION draw-2` | Actualiza la presentación del módulo desde sus datos locales. |
| `KWComment WS:FUNCION host.wsSetSelection` | Resuelve una parte acotada de la operación de su módulo (host.wsSetSelection). |
| `KWComment WS:FUNCION search.oninput` | Resuelve una parte acotada de la operación de su módulo (search.oninput). |
| `KWComment WS:FUNCION fold.ontoggle` | Resuelve una parte acotada de la operación de su módulo (fold.ontoggle). |
| `KWComment WS:FUNCION wsDataExpression` | Representa datos literales como expresiones del dialecto SQL interno. |
| `KWComment WS:FUNCION wsReadableValue` | Presenta listas y propiedades como texto legible, sin exigir editar JSON. |
| `KWComment WS:FUNCION wsStructuredEditor` | Construye controles visuales recursivos para listas, propiedades y valores tipados. |
| `KWComment WS:FUNCION changed-2` | Publica el valor validado del editor visual a su borrador. |
| `KWComment WS:FUNCION part` | Construye un valor o fragmento del editor recursivo y su lectura tipada. |
| `KWComment WS:FUNCION paint` | Reconstruye los controles del borrador actual sin escribir en la base. |
| `KWComment WS:FUNCION getter` | Resuelve valores o coincidencias para la operación actual (getter). |
| `KWComment WS:FUNCION getter-2` | Resuelve valores o coincidencias para la operación actual (getter). |
| `KWComment WS:FUNCION append` | Agrega un control de valor o propiedad al grupo visual correspondiente. |
| `KWComment WS:FUNCION getter-3` | Resuelve valores o coincidencias para la operación actual (getter). |
| `KWComment WS:FUNCION getter-4` | Resuelve valores o coincidencias para la operación actual (getter). |
| `KWComment WS:FUNCION getter-5` | Resuelve valores o coincidencias para la operación actual (getter). |
| `KWComment WS:FUNCION type.onchange` | Resuelve una parte acotada de la operación de su módulo (type.onchange). |
| `KWComment WS:FUNCION draw-3` | Actualiza la presentación del módulo desde sus datos locales. |
| `KWComment WS:FUNCION host.wsGetValue` | Resuelve una parte acotada de la operación de su módulo (host.wsGetValue). |
| `KWComment WS:FUNCION host.wsSetValue` | Resuelve una parte acotada de la operación de su módulo (host.wsSetValue). |
| `KWComment WS:FUNCION wsControl` | Construye el control visual adecuado para el tipo de campo. |
| `KWComment WS:FUNCION wsReadControl` | Lee y valida el valor tipado de un control visual. |
| `KWComment WS:FUNCION wsReadInputs` | Aplica los valores de los controles al borrador del registro. |
| `KWComment WS:FUNCION ownRelationId` | Resuelve una parte acotada de la operación de su módulo (ownRelationId). |
| `KWComment WS:FUNCION change` | Resuelve una parte acotada de la operación de su módulo (change). |
| `KWComment WS:FUNCION change-2` | Resuelve una parte acotada de la operación de su módulo (change). |
| `KWComment WS:FUNCION wsRelationRows` | Recupera los registros que pueden mostrarse como relaciones. |
| `KWComment WS:FUNCION wsDrawRelations` | Actualiza los controles visuales de relaciones del editor. |
| `KWComment WS:FUNCION wsValidateRelations` | Rechaza relaciones propias y ciclos de parentesco. |
| `KWComment WS:FUNCION wsReviewButton.onclick` | Resuelve una parte acotada de la operación de su módulo (wsReviewButton.onclick). |
| `KWComment WS:FUNCION openWsElement-3` | Conecta una acción con su editor o recorrido de navegación (openWsElement). |
| `KWComment WS:FUNCION updateFieldChoices` | Sincroniza el estado y los controles de la operación actual (updateFieldChoices). |
| `KWComment WS:FUNCION evento-newTask-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-newTask-onclick). |
| `KWComment WS:FUNCION evento-wsElementCancel-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-wsElementCancel-onclick). |
| `KWComment WS:FUNCION evento-wsElementForm-onsubmit-2` | Resuelve una parte acotada de la operación de su módulo (evento-wsElementForm-onsubmit). |
| `KWComment WS:FUNCION syncDefinitionAdapters` | Actualiza adaptadores de secciones y campos desde las definiciones validadas. |
| `KWComment WS:FUNCION applyQuickEdit-2` | Sincroniza el estado y los controles de la operación actual (applyQuickEdit). |
| `KWComment WS:FUNCION wsText` | Obtiene la representación breve de un valor para tablas y filtros. |
| `KWComment WS:FUNCION wsRelatedRecordLink` | Construye un enlace accesible al registro relacionado. |
| `KWComment WS:FUNCION wsRenderValue` | Presenta un campo respetando tipo, formato y referencias disponibles. |
| `KWComment WS:FUNCION name` | Genera una representación estable y legible del dato (name). |
| `KWComment WS:FUNCION wsChangeCycle` | Calcula el cambio de ciclo y conserva las propiedades que no se editan. |
| `KWComment WS:FUNCION wsSyncAutomaticCycles` | Actualiza ciclos locales solo en los registros configurados para ese comportamiento. |
| `KWComment WS:FUNCION wsDeadlineField` | Resuelve una parte acotada de la operación de su módulo (wsDeadlineField). |
| `KWComment WS:FUNCION wsDeadlineTimestamp` | Resuelve fecha, hora y zona de un vencimiento. |
| `KWComment WS:FUNCION wsTemporalState` | Clasifica el estado temporal de un elemento para vistas y filtros. |
| `KWComment WS:FUNCION taskDueAlerts-2` | Calcula avisos de vencimiento sin modificar los elementos. |
| `KWComment WS:FUNCION matchesDueFilter-2` | Resuelve valores o coincidencias para la operación actual (matchesDueFilter). |
| `KWComment WS:FUNCION wsMatchesBaseView` | Aplica los filtros principales de la sección a un elemento. |
| `KWComment WS:FUNCION publishTaskAlerts-2` | Anuncia los avisos que corresponden a los registros consultados. |
| `KWComment WS:FUNCION wsUpdateDueFilterCounts` | Actualiza los contadores de vencimiento con los mismos filtros de la tabla. |
| `KWComment WS:FUNCION upgradeOperationalDefinitions` | Resuelve una parte acotada de la operación de su módulo (upgradeOperationalDefinitions). |
| `KWComment WS:FUNCION wsNormalizeFilterAliases` | Interpreta o adapta datos conservando los límites del motor (wsNormalizeFilterAliases). |
| `KWComment WS:FUNCION wsBulkFields` | Resuelve una parte acotada de la operación de su módulo (wsBulkFields). |
| `KWComment WS:FUNCION wsBuildBulkField` | Construye un control tipado para una modificación por lote. |
| `KWComment WS:FUNCION showHint` | Construye o actualiza los controles y la representación visible (showHint). |
| `KWComment WS:FUNCION reset` | Resuelve una parte acotada de la operación de su módulo (reset). |
| `KWComment WS:FUNCION wsReadBulkField` | Interpreta la opción elegida sin confundir no cambiar, cero, falso y vacío. |
| `KWComment WS:FUNCION wsRefreshTransfer` | Actualiza destinos y opciones de copia o movimiento. |
| `KWComment WS:FUNCION wsSourceKeys` | Resuelve una parte acotada de la operación de su módulo (wsSourceKeys). |
| `KWComment WS:FUNCION visit-2` | Resuelve una parte acotada de la operación de su módulo (visit). |
| `KWComment WS:FUNCION wsCheckDestinationRule` | Comprueba compatibilidad entre la regla y la sección de destino. |
| `KWComment WS:FUNCION wsNextFieldKey` | Genera una clave de campo que no colisiona con las existentes. |
| `KWComment WS:FUNCION wsTransferSelection` | Prepara copias o movimientos del conjunto seleccionado conservando referencias. |
| `KWComment WS:FUNCION wsTransferAction` | Resuelve una parte acotada de la operación de su módulo (wsTransferAction). |
| `KWComment WS:FUNCION wsFilterData` | Obtiene el valor de un campo para los filtros universales. |
| `KWComment WS:FUNCION wsMatchesFilters` | Evalúa las condiciones de filtro configuradas para la vista. |
| `KWComment WS:FUNCION syncTemplateControls-2` | Sincroniza el estado y los controles de la operación actual (syncTemplateControls). |
| `KWComment WS:FUNCION check.onchange-2` | Comprueba condiciones y datos antes de continuar (check.onchange). |
| `KWComment WS:FUNCION x.onchange-2` | Resuelve una parte acotada de la operación de su módulo (x.onchange). |
| `KWComment WS:FUNCION update` | Actualiza el registro elegido conservando identidad e historial. |
| `KWComment WS:FUNCION captureCurrentView-2` | Captura columnas, filtros y orden de la vista actual. |
| `KWComment WS:FUNCION restoreTemplateView-2` | Recupera la vista guardada de la sección. |
| `KWComment WS:FUNCION evento-clearFilters-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-clearFilters-onclick). |
| `KWComment WS:FUNCION wsAppendRecordContent` | Agrega el contenido del registro a su presentación detallada. |
| `KWComment WS:FUNCION wsUpdateEditorPreview` | Actualiza la vista previa del borrador sin guardarlo. |
| `KWComment WS:FUNCION wsPreviewButton.onclick` | Resuelve una parte acotada de la operación de su módulo (wsPreviewButton.onclick). |
| `KWComment WS:FUNCION wsDetail` | Construye el detalle de un registro con sus campos e historial. |
| `KWComment WS:FUNCION wsMoveRecord` | Prepara y valida el movimiento de un registro a otra sección. |
| `KWComment WS:FUNCION getKey` | Resuelve valores o coincidencias para la operación actual (getKey). |
| `KWComment WS:FUNCION render-2` | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. |
| `KWComment WS:FUNCION moveUp.onclick` | Resuelve una parte acotada de la operación de su módulo (moveUp.onclick). |
| `KWComment WS:FUNCION moveDown.onclick` | Resuelve una parte acotada de la operación de su módulo (moveDown.onclick). |
| `KWComment WS:FUNCION evento-taskList-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-taskList-onclick). |
| `KWComment WS:FUNCION evento-applyBulk-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-applyBulk-onclick). |
| `KWComment WS:FUNCION wsArchive` | Archiva o restaura un registro y mantiene su historial. |
| `KWComment WS:FUNCION evento-archiveBulk-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-archiveBulk-onclick). |
| `KWComment WS:FUNCION evento-restoreBulk-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-restoreBulk-onclick). |
| `KWComment WS:FUNCION evento-deleteBulk-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-deleteBulk-onclick). |
| `KWComment WS:FUNCION wsRefreshCycleChoices` | Sincroniza el estado y los controles de la operación actual (wsRefreshCycleChoices). |
| `KWComment WS:FUNCION evento-migrateBulk-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-migrateBulk-onclick). |
| `KWComment WS:FUNCION wsLabeled` | Asocia un texto visible con su control de formulario. |
| `KWComment WS:FUNCION wsSelect` | Construye una lista de opciones con el valor seleccionado. |
| `KWComment WS:FUNCION wsExpressionEditor` | Edita expresiones declarativas mediante tablas y controles visuales. |
| `KWComment WS:FUNCION ruleChoices` | Resuelve una parte acotada de la operación de su módulo (ruleChoices). |
| `KWComment WS:FUNCION publish` | Propaga el borrador visual y vuelve a dibujar su representación. |
| `KWComment WS:FUNCION rowFor` | Construye una fila con encabezado, valor y acciones para una expresión. |
| `KWComment WS:FUNCION addExpression` | Agrega recursivamente una expresión y sus argumentos al editor visual. |
| `KWComment WS:FUNCION own-2` | Resuelve una parte acotada de la operación de su módulo (own). |
| `KWComment WS:FUNCION set` | Resuelve una parte acotada de la operación de su módulo (set). |
| `KWComment WS:FUNCION modeSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (modeSelect.onchange). |
| `KWComment WS:FUNCION mutate` | Resuelve una parte acotada de la operación de su módulo (mutate). |
| `KWComment WS:FUNCION op.onchange` | Resuelve una parte acotada de la operación de su módulo (op.onchange). |
| `KWComment WS:FUNCION select.onchange` | Resuelve una parte acotada de la operación de su módulo (select.onchange). |
| `KWComment WS:FUNCION input.onchange` | Resuelve una parte acotada de la operación de su módulo (input.onchange). |
| `KWComment WS:FUNCION select.onchange-2` | Resuelve una parte acotada de la operación de su módulo (select.onchange). |
| `KWComment WS:FUNCION select.onchange-3` | Resuelve una parte acotada de la operación de su módulo (select.onchange). |
| `KWComment WS:FUNCION select.onchange-4` | Resuelve una parte acotada de la operación de su módulo (select.onchange). |
| `KWComment WS:FUNCION keyInput.onchange` | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). |
| `KWComment WS:FUNCION keyInput.onchange-2` | Resuelve una parte acotada de la operación de su módulo (keyInput.onchange). |
| `KWComment WS:FUNCION typeSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). |
| `KWComment WS:FUNCION commit` | Confirma los valores de los controles en el borrador, sin guardado implícito. |
| `KWComment WS:FUNCION typeSelect.onchange-2` | Resuelve una parte acotada de la operación de su módulo (typeSelect.onchange). |
| `KWComment WS:FUNCION cells.value.lastElementChild.onchange` | Resuelve una parte acotada de la operación de su módulo (cells.value.lastElementChild.onchange). |
| `KWComment WS:FUNCION paint-2` | Reconstruye los controles del borrador actual sin escribir en la base. |
| `KWComment WS:FUNCION wsSqlQuoteText` | Escapa un literal de texto del SQL interno. |
| `KWComment WS:FUNCION wsSqlQuoteName` | Escapa un nombre de campo del SQL interno. |
| `KWComment WS:FUNCION wsSqlFieldName` | Resuelve una etiqueta visible de campo sin introducir ambigüedad. |
| `KWComment WS:FUNCION wsSqlTemplateName` | Obtiene el nombre inequívoco de una sección para mostrar SQL. |
| `KWComment WS:FUNCION wsSqlRuleName` | Obtiene el nombre inequívoco de una regla para mostrar SQL. |
| `KWComment WS:FUNCION wsSqlSnake` | Resuelve una parte acotada de la operación de su módulo (wsSqlSnake). |
| `KWComment WS:FUNCION wsSqlFormatExpr` | Representa una expresión declarativa mediante el dialecto SQL interno. |
| `KWComment WS:FUNCION v-2` | Resuelve una parte acotada de la operación de su módulo (v). |
| `KWComment WS:FUNCION wsSqlFormatRule` | Genera SQL a partir de la configuración visual de una regla. |
| `KWComment WS:FUNCION wsSqlTokenize` | Divide SQL en tokens con posición para informar errores de sintaxis. |
| `KWComment WS:FUNCION push` | Resuelve una parte acotada de la operación de su módulo (push). |
| `KWComment WS:FUNCION wsSqlParse` | Interpreta el dialecto SQL de reglas y produce una definición validable. |
| `KWComment WS:FUNCION peek` | Resuelve una parte acotada de la operación de su módulo (peek). |
| `KWComment WS:FUNCION take` | Resuelve una parte acotada de la operación de su módulo (take). |
| `KWComment WS:FUNCION fail` | Resuelve una parte acotada de la operación de su módulo (fail). |
| `KWComment WS:FUNCION need` | Resuelve una parte acotada de la operación de su módulo (need). |
| `KWComment WS:FUNCION maybe` | Resuelve una parte acotada de la operación de su módulo (maybe). |
| `KWComment WS:FUNCION collectBaseFields` | Resuelve una parte acotada de la operación de su módulo (collectBaseFields). |
| `KWComment WS:FUNCION resolveTemplate` | Resuelve una parte acotada de la operación de su módulo (resolveTemplate). |
| `KWComment WS:FUNCION resolveRule` | Resuelve una parte acotada de la operación de su módulo (resolveRule). |
| `KWComment WS:FUNCION resolveTargetField` | Resuelve una parte acotada de la operación de su módulo (resolveTargetField). |
| `KWComment WS:FUNCION resolveField` | Resuelve una parte acotada de la operación de su módulo (resolveField). |
| `KWComment WS:FUNCION primary` | Resuelve una parte acotada de la operación de su módulo (primary). |
| `KWComment WS:FUNCION call` | Resuelve una parte acotada de la operación de su módulo (call). |
| `KWComment WS:FUNCION expr` | Resuelve una parte acotada de la operación de su módulo (expr). |
| `KWComment WS:FUNCION drawUniversalRule` | Construye el editor visual de reglas y su representación SQL de desarrollo. |
| `KWComment WS:FUNCION refreshSqlView` | Sincroniza el estado y los controles de la operación actual (refreshSqlView). |
| `KWComment WS:FUNCION cb.onchange-2` | Resuelve una parte acotada de la operación de su módulo (cb.onchange). |
| `KWComment WS:FUNCION cb.onchange-3` | Resuelve una parte acotada de la operación de su módulo (cb.onchange). |
| `KWComment WS:FUNCION conditionParts` | Resuelve una parte acotada de la operación de su módulo (conditionParts). |
| `KWComment WS:FUNCION simpleAtom` | Resuelve una parte acotada de la operación de su módulo (simpleAtom). |
| `KWComment WS:FUNCION renderConditions` | Construye o actualiza los controles y la representación visible (renderConditions). |
| `KWComment WS:FUNCION commit-2` | Confirma los valores de los controles en el borrador, sin guardado implícito. |
| `KWComment WS:FUNCION drawRows` | Construye o actualiza los controles y la representación visible (drawRows). |
| `KWComment WS:FUNCION op.onchange-2` | Resuelve una parte acotada de la operación de su módulo (op.onchange). |
| `KWComment WS:FUNCION field.onchange` | Resuelve una parte acotada de la operación de su módulo (field.onchange). |
| `KWComment WS:FUNCION type.onchange-2` | Resuelve una parte acotada de la operación de su módulo (type.onchange). |
| `KWComment WS:FUNCION valueSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (valueSelect.onchange). |
| `KWComment WS:FUNCION input.onchange-2` | Resuelve una parte acotada de la operación de su módulo (input.onchange). |
| `KWComment WS:FUNCION joinSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (joinSelect.onchange). |
| `KWComment WS:FUNCION renderConditionAdvanced` | Construye o actualiza los controles y la representación visible (renderConditionAdvanced). |
| `KWComment WS:FUNCION renderActions` | Construye o actualiza los controles y la representación visible (renderActions). |
| `KWComment WS:FUNCION type.onchange-3` | Resuelve una parte acotada de la operación de su módulo (type.onchange). |
| `KWComment WS:FUNCION templateSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (templateSelect.onchange). |
| `KWComment WS:FUNCION matchSelect.onchange` | Resuelve valores o coincidencias para la operación actual (matchSelect.onchange). |
| `KWComment WS:FUNCION fieldChoice.onchange` | Resuelve una parte acotada de la operación de su módulo (fieldChoice.onchange). |
| `KWComment WS:FUNCION target.onchange` | Resuelve una parte acotada de la operación de su módulo (target.onchange). |
| `KWComment WS:FUNCION renderInputs` | Construye o actualiza los controles y la representación visible (renderInputs). |
| `KWComment WS:FUNCION key.onchange` | Resuelve una parte acotada de la operación de su módulo (key.onchange). |
| `KWComment WS:FUNCION label.onchange` | Genera una representación estable y legible del dato (label.onchange). |
| `KWComment WS:FUNCION typeChoice.onchange` | Resuelve una parte acotada de la operación de su módulo (typeChoice.onchange). |
| `KWComment WS:FUNCION required.onchange` | Resuelve una parte acotada de la operación de su módulo (required.onchange). |
| `KWComment WS:FUNCION renderParameters` | Construye o actualiza los controles y la representación visible (renderParameters). |
| `KWComment WS:FUNCION input.onchange-3` | Resuelve una parte acotada de la operación de su módulo (input.onchange). |
| `KWComment WS:FUNCION renameReference` | Resuelve una parte acotada de la operación de su módulo (renameReference). |
| `KWComment WS:FUNCION renderOutput` | Construye o actualiza los controles y la representación visible (renderOutput). |
| `KWComment WS:FUNCION renderDependencies` | Construye o actualiza los controles y la representación visible (renderDependencies). |
| `KWComment WS:FUNCION select.onchange-5` | Resuelve una parte acotada de la operación de su módulo (select.onchange). |
| `KWComment WS:FUNCION drawTemplateFields` | Construye el editor visual de campos de una sección. |
| `KWComment WS:FUNCION draw-4` | Actualiza la presentación del módulo desde sus datos locales. |
| `KWComment WS:FUNCION name.oninput` | Genera una representación estable y legible del dato (name.oninput). |
| `KWComment WS:FUNCION type.onchange-4` | Resuelve una parte acotada de la operación de su módulo (type.onchange). |
| `KWComment WS:FUNCION role.onchange` | Resuelve una parte acotada de la operación de su módulo (role.onchange). |
| `KWComment WS:FUNCION required.onchange-2` | Resuelve una parte acotada de la operación de su módulo (required.onchange). |
| `KWComment WS:FUNCION inTable.onchange` | Resuelve una parte acotada de la operación de su módulo (inTable.onchange). |
| `KWComment WS:FUNCION show.onchange` | Construye o actualiza los controles y la representación visible (show.onchange). |
| `KWComment WS:FUNCION options.onchange` | Resuelve una parte acotada de la operación de su módulo (options.onchange). |
| `KWComment WS:FUNCION classification.onchange` | Resuelve una parte acotada de la operación de su módulo (classification.onchange). |
| `KWComment WS:FUNCION checkbox.onchange` | Comprueba condiciones y datos antes de continuar (checkbox.onchange). |
| `KWComment WS:FUNCION cb.onchange-4` | Resuelve una parte acotada de la operación de su módulo (cb.onchange). |
| `KWComment WS:FUNCION drawAdmin-2` | Construye o actualiza los controles y la representación visible (drawAdmin). |
| `KWComment WS:FUNCION evento-adminCreate-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-adminCreate-onclick). |
| `KWComment WS:FUNCION evento-adminRename-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-adminRename-onclick). |
| `KWComment WS:FUNCION wsDownload` | Prepara una descarga portable de Workspace. |
| `KWComment WS:FUNCION buildBackupData-2` | Construye el backup portable con estructura, elementos, configuración e historial. |
| `KWComment WS:FUNCION updateExportScopeHelp` | Sincroniza el estado y los controles de la operación actual (updateExportScopeHelp). |
| `KWComment WS:FUNCION wsRuleDependencies` | Resuelve las dependencias transitivas de las reglas elegidas. |
| `KWComment WS:FUNCION walk` | Resuelve una parte acotada de la operación de su módulo (walk). |
| `KWComment WS:FUNCION wsValidateRulePackage` | Comprueba estructura y referencias de un paquete de reglas. |
| `KWComment WS:FUNCION wsRuleExport` | Exporta reglas seleccionadas junto con sus dependencias necesarias. |
| `KWComment WS:FUNCION wsExport` | Construye una exportación según el alcance elegido. |
| `KWComment WS:FUNCION walk-2` | Resuelve una parte acotada de la operación de su módulo (walk). |
| `KWComment WS:FUNCION wsDownloadText` | Prepara una descarga de texto con nombre y tipo explícitos. |
| `KWComment WS:FUNCION wsExchangeRows` | Obtiene los registros incluidos en el alcance de intercambio. |
| `KWComment WS:FUNCION wsExchangeText` | Representa registros como CSV o Markdown. |
| `KWComment WS:FUNCION value` | Resuelve una parte acotada de la operación de su módulo (value). |
| `KWComment WS:FUNCION quote` | Resuelve una parte acotada de la operación de su módulo (quote). |
| `KWComment WS:FUNCION fillCalendarEditor` | Sincroniza el estado y los controles de la operación actual (fillCalendarEditor). |
| `KWComment WS:FUNCION importFile.onchange` | Resuelve una parte acotada de la operación de su módulo (importFile.onchange). |
| `KWComment WS:FUNCION evento-openWorkspaceDefinitions-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-openWorkspaceDefinitions-onclick). |
| `KWComment WS:FUNCION evento-exportTemplatePackage-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-exportTemplatePackage-onclick). |
| `KWComment WS:FUNCION prepareLegacyImportedConfig` | Adapta el catálogo anterior durante una importación explícita. |
| `KWComment WS:FUNCION add` | Resuelve una parte acotada de la operación de su módulo (add). |
| `KWComment WS:FUNCION wsSafeImportTree` | Rechaza propiedades peligrosas y estructuras excesivas antes de importar. |
| `KWComment WS:FUNCION validatePortableSettings` | Valida las preferencias que pueden trasladarse con un paquete. |
| `KWComment WS:FUNCION portableSettings` | Extrae únicamente las preferencias permitidas para compartir. |
| `KWComment WS:FUNCION showWorkspaceImport` | Presenta la revisión de la importación antes de confirmar su escritura. |
| `KWComment WS:FUNCION updateImportModeHelp` | Sincroniza el estado y los controles de la operación actual (updateImportModeHelp). |
| `KWComment WS:FUNCION drawMergePreview` | Construye o actualiza los controles y la representación visible (drawMergePreview). |
| `KWComment WS:FUNCION pageDraw` | Resuelve una parte acotada de la operación de su módulo (pageDraw). |
| `KWComment WS:FUNCION b.onclick-3` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION remap` | Interpreta o adapta datos conservando los límites del motor (remap). |
| `KWComment WS:FUNCION downloadBackup-2` | Prepara una copia descargable sin afirmar que se confirmó una escritura local. |
| `KWComment WS:FUNCION validateImport-2` | Valida el formato de entrada antes de ofrecer su restauración. |
| `KWComment WS:FUNCION evento-importJson-onchange-2` | Resuelve una parte acotada de la operación de su módulo (evento-importJson-onchange). |
| `KWComment WS:FUNCION coerceImportField` | Convierte valores de importación a los tipos declarados y explica la fila con error. |
| `KWComment WS:FUNCION fail-2` | Resuelve una parte acotada de la operación de su módulo (fail). |
| `KWComment WS:FUNCION switchMainView-2` | Alterna la sección principal y administra el foco de navegación. |
| `KWComment WS:FUNCION applyWorkspaceSpace-2` | Sincroniza el estado y los controles de la operación actual (applyWorkspaceSpace). |
| `KWComment WS:FUNCION kindSelect.onchange-2` | Resuelve una parte acotada de la operación de su módulo (kindSelect.onchange). |
| `KWComment WS:FUNCION loadConfig-2` | Recupera preferencias y aplica los valores compatibles con esta instalación. |
| `KWComment WS:FUNCION r.onsuccess-18` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-18` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION evento-saveDefaultView-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-saveDefaultView-onclick). |
| `KWComment WS:FUNCION evento-resetDefaultView-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-resetDefaultView-onclick). |
| `KWComment WS:FUNCION restoreDefaultView-2` | Selecciona la vista inicial configurada. |
| `KWComment WS:FUNCION wsRuleNeedsPreviousValue` | Resuelve una parte acotada de la operación de su módulo (wsRuleNeedsPreviousValue). |
| `KWComment WS:FUNCION updateRuleScopeHint` | Sincroniza el estado y los controles de la operación actual (updateRuleScopeHint). |
| `KWComment WS:FUNCION refreshManualRules` | Sincroniza el estado y los controles de la operación actual (refreshManualRules). |
| `KWComment WS:FUNCION wsExecutionLog.ontoggle` | Resuelve una parte acotada de la operación de su módulo (wsExecutionLog.ontoggle). |
| `KWComment WS:FUNCION wsCheckFieldCompatibility` | Comprueba la compatibilidad de un cambio de tipo con los valores existentes. |
| `KWComment WS:FUNCION wsPlanClassification` | Prepara la reasignación de opciones de clasificación con revisión previa. |
| `KWComment WS:FUNCION convert` | Resuelve una parte acotada de la operación de su módulo (convert). |
| `KWComment WS:ESTADO DB_NAME-DB_VERSION-STORE-SESSION_STORE` | Estado y dependencias de DB_NAME, DB_VERSION, STORE, SESSION_STORE. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO WORKSPACE_VERSION` | Versión del motor compartido: debe coincidir con título, catálogo y manifiesto de la entrega. |
| `KWComment WS:ESTADO WORKSPACE_RECORD_TYPES` | Estado y dependencias de WORKSPACE_RECORD_TYPES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO WORKSPACE_ENGINE_SCHEMA` | Estado y dependencias de WORKSPACE_ENGINE_SCHEMA. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO WORKSPACE_OPERATORS` | Estado y dependencias de WORKSPACE_OPERATORS. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO WORKSPACE_ACTIONS` | Estado y dependencias de WORKSPACE_ACTIONS. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO LEGACY_WORKSPACE_TEMPLATES` | Estado y dependencias de LEGACY_WORKSPACE_TEMPLATES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO STATES` | Estado y dependencias de STATES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO PRIORITIES` | Estado y dependencias de PRIORITIES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO CATEGORIES` | Estado y dependencias de CATEGORIES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO db` | Estado y dependencias de db. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO DEFAULT_CONFIG` | Estado y dependencias de DEFAULT_CONFIG. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO appConfig` | Estado y dependencias de appConfig. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO notificationSeen` | Estado y dependencias de notificationSeen. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO COLUMN_KEYS` | Estado y dependencias de COLUMN_KEYS. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO COLUMN_DEFAULTS` | Estado y dependencias de COLUMN_DEFAULTS. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO selectedTimeTaskId-activeSession-timerInterval-recoverySession-heartbeatBusy` | Estado y dependencias de selectedTimeTaskId, activeSession, timerInterval, recoverySession, heartbeatBusy. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO hourlyAnnounced` | Estado y dependencias de hourlyAnnounced. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO HEARTBEAT_INTERVAL` | Estado y dependencias de HEARTBEAT_INTERVAL. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO REVIEW_WINDOW_MS` | Estado y dependencias de REVIEW_WINDOW_MS. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO expandedTasks` | Estado y dependencias de expandedTasks. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO selectedTaskIds` | Estado y dependencias de selectedTaskIds. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO visibleTaskIds` | Estado y dependencias de visibleTaskIds. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO workspaceRenderGeneration` | Estado y dependencias de workspaceRenderGeneration. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO reviewDraftDate` | Estado y dependencias de reviewDraftDate. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO README_MD` | Manual integrado y portable. La guía vigente se mantiene también en docs/Manual.md; esta cadena se incluye en los backups. |
| `KWComment WS:ESTADO pomodoroBusy` | Estado y dependencias de pomodoroBusy. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO backupHandle` | Estado y dependencias de backupHandle. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO BACKUP_HANDLE_KEY` | Estado y dependencias de BACKUP_HANDLE_KEY. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO BACKUP_SAVED_AT_KEY` | Estado y dependencias de BACKUP_SAVED_AT_KEY. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO BULLET_STATES` | Estado y dependencias de BULLET_STATES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO BULLET_SYMBOLS` | Estado y dependencias de BULLET_SYMBOLS. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO appearanceDefaults` | Estado y dependencias de appearanceDefaults. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE -adminTemplate-.onchange` | Conecta $("adminTemplate").onchange con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO saveLegacyConfig` | Estado y dependencias de saveLegacyConfig. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO relHost` | Estado y dependencias de relHost. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO relSearch` | Estado y dependencias de relSearch. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE relSearch.type` | Conecta relSearch.type con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO relList` | Estado y dependencias de relList. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO relGeneration` | Estado y dependencias de relGeneration. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE relSearch.oninput` | Conecta relSearch.oninput con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO originalOpenWsElement` | Estado y dependencias de originalOpenWsElement. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO extraFilters` | Estado y dependencias de extraFilters. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE extraFilters.id` | Conecta extraFilters.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO extraBulk` | Estado y dependencias de extraBulk. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE extraBulk.id` | Conecta extraBulk.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO controlsSignature` | Estado y dependencias de controlsSignature. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO DECLARATIVE_DEFAULTS` | Catálogo inicial de tipos y operaciones. Las configuraciones de cada instalación agregan sus propias definiciones. |
| `KWComment WS:ESTADO WS_TYPES` | Estado y dependencias de WS_TYPES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO WS_PROTECTED` | Estado y dependencias de WS_PROTECTED. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO Declarative` | Estado y dependencias de Declarative. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO legacyWsFields-legacyAdminOptions` | Estado y dependencias de legacyWsFields, legacyAdminOptions. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO WS_CODE_PREFIX` | Estado y dependencias de WS_CODE_PREFIX. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsCodeIndex` | Estado y dependencias de wsCodeIndex. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsKind-wsEditing-wsReview-wsRelations-wsEditorGeneration` | Estado y dependencias de wsKind, wsEditing, wsReview, wsRelations, wsEditorGeneration. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsTypeNames` | Estado y dependencias de wsTypeNames. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO kindSelect` | Estado y dependencias de kindSelect. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsDefFields` | Estado y dependencias de wsDefFields. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsEditorStatus` | Estado y dependencias de wsEditorStatus. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsEditorStatus.id` | Conecta wsEditorStatus.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE -wsParentId-.type` | Conecta $("wsParentId").type con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE -wsRelated-.hidden` | Conecta $("wsRelated").hidden con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE relHost.hidden` | Conecta relHost.hidden con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsRelUI` | Estado y dependencias de wsRelUI. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsRelUI.id` | Conecta wsRelUI.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO parentPicker` | Estado y dependencias de parentPicker. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO relatedPicker` | Estado y dependencias de relatedPicker. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO relationSearch` | Estado y dependencias de relationSearch. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE relationSearch.id` | Conecta relationSearch.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE relatedPicker.querySelector-ul-.id` | Conecta relatedPicker.querySelector("ul").id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO relationTable` | Estado y dependencias de relationTable. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE relationTable.className` | Conecta relationTable.className con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO relationHead-relationHeader` | Estado y dependencias de relationHead, relationHeader. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO relationBody` | Estado y dependencias de relationBody. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE -wsParentId-.closest-fieldset-.hidden` | Conecta $("wsParentId").closest("fieldset").hidden con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsHistoryUI` | Estado y dependencias de wsHistoryUI. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsHistoryContent` | Estado y dependencias de wsHistoryContent. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsReviewButton` | Estado y dependencias de wsReviewButton. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsReviewButton.type` | Conecta wsReviewButton.type con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsReviewButton.id` | Conecta wsReviewButton.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsRuleDraft-wsTemplateDraft` | Estado y dependencias de wsRuleDraft, wsTemplateDraft. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsTransferBox` | Estado y dependencias de wsTransferBox. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsTransferBox.id` | Conecta wsTransferBox.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsTransferHelp` | Estado y dependencias de wsTransferHelp. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsTransferLabel-wsTransferTarget` | Estado y dependencias de wsTransferLabel, wsTransferTarget. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsTransferTarget.id` | Conecta wsTransferTarget.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsTransferMove-wsTransferCopy-wsCopyHere` | Estado y dependencias de wsTransferMove, wsTransferCopy, wsCopyHere. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsTransferMove.onclick` | Conecta wsTransferMove.onclick con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsTransferCopy.onclick` | Conecta wsTransferCopy.onclick con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsCopyHere.onclick` | Conecta wsCopyHere.onclick con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsFilterState` | Estado y dependencias de wsFilterState. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsFilterDraft` | Estado y dependencias de wsFilterDraft. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE matchExtraFilters-2` | Conecta matchExtraFilters con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO legacyCaptureView-legacyRestoreTemplateView` | Estado y dependencias de legacyCaptureView, legacyRestoreTemplateView. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO WS_OP_NAMES` | Estado y dependencias de WS_OP_NAMES. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsPreviewButton-wsEditorPreview` | Estado y dependencias de wsPreviewButton, wsEditorPreview. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsPreviewButton.id` | Conecta wsPreviewButton.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsPreviewButton.type` | Conecta wsPreviewButton.type con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsEditorPreview.id` | Conecta wsEditorPreview.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsEditorPreview.className` | Conecta wsEditorPreview.className con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsEditorPreview.hidden` | Conecta wsEditorPreview.hidden con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsLegacyDelete` | Estado y dependencias de wsLegacyDelete. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsCyclePicker` | Estado y dependencias de wsCyclePicker. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsCycleSelect` | Estado y dependencias de wsCycleSelect. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsCycleSelect.id` | Conecta wsCycleSelect.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE -migrateBulk-.textContent` | Conecta $("migrateBulk").textContent con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsExportPanel` | Estado y dependencias de wsExportPanel. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsExportPanel.id` | Conecta wsExportPanel.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsExportSection-wsImportSection` | Estado y dependencias de wsExportSection, wsImportSection. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsExportSection.id` | Conecta wsExportSection.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsImportSection.id` | Conecta wsImportSection.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsExportHeading-wsImportHeading` | Estado y dependencias de wsExportHeading, wsImportHeading. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsExportHeading.id` | Conecta wsExportHeading.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE wsImportHeading.id` | Conecta wsImportHeading.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO exportScope` | Estado y dependencias de exportScope. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE exportScope.id` | Conecta exportScope.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO exportData` | Estado y dependencias de exportData. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE exportData.type` | Conecta exportData.type con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE exportData.id` | Conecta exportData.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO exportDataLabel` | Estado y dependencias de exportDataLabel. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO exportStatus` | Estado y dependencias de exportStatus. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE exportStatus.id` | Conecta exportStatus.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO wsImportStatus` | Estado y dependencias de wsImportStatus. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE wsImportStatus.id` | Conecta wsImportStatus.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO exchangeFormat` | Estado y dependencias de exchangeFormat. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO importFile` | Estado y dependencias de importFile. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE importFile.type` | Conecta importFile.type con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE importFile.accept` | Conecta importFile.accept con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE importFile.id` | Conecta importFile.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO importControls-importPreview` | Estado y dependencias de importControls, importPreview. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO calendarPanel` | Estado y dependencias de calendarPanel. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO calendarInputs` | Estado y dependencias de calendarInputs. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO calendarStatus` | Estado y dependencias de calendarStatus. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE -packageRecords-.checked` | Conecta $("packageRecords").checked con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO legacyBackupDownload` | Estado y dependencias de legacyBackupDownload. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO legacyImportValidate` | Estado y dependencias de legacyImportValidate. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO originalImportHandler` | Estado y dependencias de originalImportHandler. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO legacySwitchMainView` | Estado y dependencias de legacySwitchMainView. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsCurrentMainView-wsConfigReturnView` | Estado y dependencias de wsCurrentMainView, wsConfigReturnView. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO legacyApplySpace` | Estado y dependencias de legacyApplySpace. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO kindChange` | Estado y dependencias de kindChange. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO legacyRestoreDefault` | Estado y dependencias de legacyRestoreDefault. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO ruleAction` | Estado y dependencias de ruleAction. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE ruleAction.id` | Conecta ruleAction.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO manualRuleDetails` | Estado y dependencias de manualRuleDetails. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO actionPanel` | Estado y dependencias de actionPanel. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO useAll` | Estado y dependencias de useAll. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE useAll.type` | Conecta useAll.type con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE useAll.id` | Conecta useAll.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO scopeHint` | Estado y dependencias de scopeHint. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ENLACE scopeHint.id` | Conecta scopeHint.id con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ESTADO actionResult` | Estado y dependencias de actionResult. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsExecutionLog` | Estado y dependencias de wsExecutionLog. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO logHost` | Estado y dependencias de logHost. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:ESTADO wsClassificationReview` | Estado y dependencias de wsClassificationReview. Se utilizan en este módulo; su persistencia se realiza por los adaptadores explícitos. |
| `KWComment WS:MODULO compositor` | Borradores locales con historial y adjuntos, independientes de la base de registros. |
| `KWComment WS:FUNCION el` | Resuelve una parte acotada de la operación de su módulo (el). |
| `KWComment WS:FUNCION fresh` | Resuelve una parte acotada de la operación de su módulo (fresh). |
| `KWComment WS:FUNCION stamp` | Resuelve una parte acotada de la operación de su módulo (stamp). |
| `KWComment WS:FUNCION name-2` | Genera una representación estable y legible del dato (name). |
| `KWComment WS:FUNCION say` | Resuelve una parte acotada de la operación de su módulo (say). |
| `KWComment WS:FUNCION fail-3` | Resuelve una parte acotada de la operación de su módulo (fail). |
| `KWComment WS:FUNCION items` | Resuelve una parte acotada de la operación de su módulo (items). |
| `KWComment WS:FUNCION menu` | Resuelve una parte acotada de la operación de su módulo (menu). |
| `KWComment WS:FUNCION preview` | Construye una vista previa sin escribir registros. |
| `KWComment WS:FUNCION historyList` | Resuelve una parte acotada de la operación de su módulo (historyList). |
| `KWComment WS:FUNCION load` | Recupera los datos persistidos o la fuente autorizada de este módulo. |
| `KWComment WS:FUNCION persist` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (persist). |
| `KWComment WS:FUNCION edit` | Conecta una acción con su editor o recorrido de navegación (edit). |
| `KWComment WS:FUNCION el-Open-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("Open").onclick). |
| `KWComment WS:FUNCION el-New-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("New").onclick). |
| `KWComment WS:FUNCION list.onchange` | Resuelve una parte acotada de la operación de su módulo (list.onchange). |
| `KWComment WS:FUNCION el-Save-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("Save").onclick). |
| `KWComment WS:FUNCION el-History-.ontoggle` | Resuelve una parte acotada de la operación de su módulo (el("History").ontoggle). |
| `KWComment WS:FUNCION el-Restore-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("Restore").onclick). |
| `KWComment WS:FUNCION el-Copy-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("Copy").onclick). |
| `KWComment WS:FUNCION el-Download-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("Download").onclick). |
| `KWComment WS:FUNCION el-Remove-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("Remove").onclick). |
| `KWComment WS:FUNCION dialog.oncancel` | Resuelve una parte acotada de la operación de su módulo (dialog.oncancel). |
| `KWComment WS:FUNCION el-Close-.onclick` | Resuelve una parte acotada de la operación de su módulo (el("Close").onclick). |
| `KWComment WS:FUNCION dialog.onclose` | Resuelve una parte acotada de la operación de su módulo (dialog.onclose). |
| `KWComment WS:FUNCION id` | Resuelve una parte acotada de la operación de su módulo (id). |
| `KWComment WS:FUNCION saveText` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveText). |
| `KWComment WS:MODULO asistente` | Resultados locales, catálogo, validación, dialecto SQL y asistente con revisión de cambios. |
| `KWComment WS:FUNCION globalThis.wsResultTable` | Resuelve una parte acotada de la operación de su módulo (wsResultTable). |
| `KWComment WS:FUNCION el-2` | Resuelve una parte acotada de la operación de su módulo (el). |
| `KWComment WS:FUNCION value-2` | Resuelve una parte acotada de la operación de su módulo (value). |
| `KWComment WS:FUNCION draw-5` | Actualiza la presentación del módulo desde sus datos locales. |
| `KWComment WS:FUNCION b.onclick-4` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION b.onclick-5` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION search.oninput-2` | Resuelve una parte acotada de la operación de su módulo (search.oninput). |
| `KWComment WS:FUNCION prev.onclick` | Resuelve una parte acotada de la operación de su módulo (prev.onclick). |
| `KWComment WS:FUNCION next.onclick` | Resuelve una parte acotada de la operación de su módulo (next.onclick). |
| `KWComment WS:FUNCION chunks` | Divide código o archivos en fragmentos para análisis acotado. |
| `KWComment WS:FUNCION flush` | Resuelve una parte acotada de la operación de su módulo (flush). |
| `KWComment WS:FUNCION load-2` | Recupera los datos persistidos o la fuente autorizada de este módulo. |
| `KWComment WS:FUNCION report` | Resuelve una parte acotada de la operación de su módulo (report). |
| `KWComment WS:FUNCION clean` | Resuelve una parte acotada de la operación de su módulo (clean). |
| `KWComment WS:FUNCION markdown-2` | Resuelve una parte acotada de la operación de su módulo (markdown). |
| `KWComment WS:FUNCION globalThis.wsIssueDraft` | Resuelve una parte acotada de la operación de su módulo (wsIssueDraft). |
| `KWComment WS:FUNCION run-2` | Ejecuta la regla o simulación preparada con sus límites de contexto. |
| `KWComment WS:FUNCION evaluate-3` | Evalúa una expresión declarativa utilizando el contexto local autorizado. |
| `KWComment WS:FUNCION available` | Resuelve una parte acotada de la operación de su módulo (available). |
| `KWComment WS:FUNCION database` | Resuelve una parte acotada de la operación de su módulo (database). |
| `KWComment WS:FUNCION r.onupgradeneeded` | Resuelve una parte acotada de la operación de su módulo (r.onupgradeneeded). |
| `KWComment WS:FUNCION r.onsuccess-19` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION db.onversionchange` | Resuelve una parte acotada de la operación de su módulo (db.onversionchange). |
| `KWComment WS:FUNCION r.onerror-19` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION r.onblocked` | Resuelve una parte acotada de la operación de su módulo (r.onblocked). |
| `KWComment WS:FUNCION id-2` | Resuelve una parte acotada de la operación de su módulo (id). |
| `KWComment WS:FUNCION transaction` | Resuelve una parte acotada de la operación de su módulo (transaction). |
| `KWComment WS:FUNCION req.onsuccess-2` | Resuelve una parte acotada de la operación de su módulo (req.onsuccess). |
| `KWComment WS:FUNCION tx.oncomplete-4` | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). |
| `KWComment WS:FUNCION tx.onerror-6` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION tx.onabort-5` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION aad` | Resuelve una parte acotada de la operación de su módulo (aad). |
| `KWComment WS:FUNCION save` | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. |
| `KWComment WS:FUNCION load-3` | Recupera los datos persistidos o la fuente autorizada de este módulo. |
| `KWComment WS:FUNCION remove` | Elimina la preferencia o entrada explícitamente elegida en este módulo. |
| `KWComment WS:FUNCION emptyDefinitions` | Resuelve una parte acotada de la operación de su módulo (emptyDefinitions). |
| `KWComment WS:FUNCION allowedSettings` | Resuelve una parte acotada de la operación de su módulo (allowedSettings). |
| `KWComment WS:FUNCION catalog` | Construye el catálogo autorizado de tipos, secciones, campos y registros. |
| `KWComment WS:FUNCION searchFields` | Resuelve una parte acotada de la operación de su módulo (searchFields). |
| `KWComment WS:FUNCION context` | Construye el contexto de trabajo que utilizará el planificador. |
| `KWComment WS:FUNCION compactContext` | Reduce el contexto conservando identidades, tipos y estructura autorizada. |
| `KWComment WS:FUNCION describeSchema` | Describe campos y formatos de las secciones sin enviar sus elementos. |
| `KWComment WS:FUNCION normalize-2` | Comprueba y normaliza la estructura de una propuesta interna. |
| `KWComment WS:FUNCION repairProposal` | Adapta formas compatibles de propuesta sin ampliar la selección autorizada. |
| `KWComment WS:FUNCION compileSql` | Interpreta las reglas SQL incluidas en una propuesta. |
| `KWComment WS:FUNCION settings` | Resuelve una parte acotada de la operación de su módulo (settings). |
| `KWComment WS:FUNCION checkElement` | Comprueba condiciones y datos antes de continuar (checkElement). |
| `KWComment WS:FUNCION prepare` | Prepara y valida la operación de este módulo antes de permitir su confirmación. |
| `KWComment WS:FUNCION evaluateExpression` | Resuelve una parte acotada de la operación de su módulo (evaluateExpression). |
| `KWComment WS:FUNCION recordError` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (recordError). |
| `KWComment WS:FUNCION evaluate-4` | Evalúa una expresión declarativa utilizando el contexto local autorizado. |
| `KWComment WS:FUNCION find-2` | Busca una coincidencia en el conjunto local del módulo. |
| `KWComment WS:FUNCION resolve` | Resuelve una parte acotada de la operación de su módulo (resolve). |
| `KWComment WS:FUNCION template` | Resuelve una parte acotada de la operación de su módulo (template). |
| `KWComment WS:FUNCION setValues` | Resuelve una parte acotada de la operación de su módulo (setValues). |
| `KWComment WS:FUNCION automatic` | Resuelve una parte acotada de la operación de su módulo (automatic). |
| `KWComment WS:FUNCION references` | Resuelve una parte acotada de la operación de su módulo (references). |
| `KWComment WS:FUNCION allowedSettingsFrom` | Resuelve una parte acotada de la operación de su módulo (allowedSettingsFrom). |
| `KWComment WS:FUNCION unchanged` | Resuelve una parte acotada de la operación de su módulo (unchanged). |
| `KWComment WS:FUNCION query` | Consulta registros o definiciones con los criterios del motor. |
| `KWComment WS:FUNCION evaluate-5` | Evalúa una expresión declarativa utilizando el contexto local autorizado. |
| `KWComment WS:FUNCION attachVault` | Resuelve una parte acotada de la operación de su módulo (attachVault). |
| `KWComment WS:FUNCION loadNative` | Resuelve una parte acotada de la operación de su módulo (loadNative). |
| `KWComment WS:FUNCION action` | Resuelve una parte acotada de la operación de su módulo (action). |
| `KWComment WS:FUNCION b.onclick-6` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION run-3` | Ejecuta la regla o simulación preparada con sus límites de contexto. |
| `KWComment WS:FUNCION b.onclick-7` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION bytes` | Resuelve una parte acotada de la operación de su módulo (bytes). |
| `KWComment WS:FUNCION encode` | Resuelve una parte acotada de la operación de su módulo (encode). |
| `KWComment WS:FUNCION decode` | Resuelve una parte acotada de la operación de su módulo (decode). |
| `KWComment WS:FUNCION derive` | Deriva una clave local de la contraseña usando los parámetros configurados. |
| `KWComment WS:FUNCION read` | Lee o consulta el estado del módulo con sus filtros y límites. |
| `KWComment WS:FUNCION r.onsuccess-20` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-20` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION write` | Resuelve una parte acotada de la operación de su módulo (write). |
| `KWComment WS:FUNCION tx.onerror-7` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION tx.onabort-6` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION action-2` | Resuelve una parte acotada de la operación de su módulo (action). |
| `KWComment WS:FUNCION b.onclick-8` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION reset-2` | Resuelve una parte acotada de la operación de su módulo (reset). |
| `KWComment WS:FUNCION node` | Resuelve una parte acotada de la operación de su módulo (node). |
| `KWComment WS:FUNCION fields` | Resuelve una parte acotada de la operación de su módulo (fields). |
| `KWComment WS:FUNCION dataExpr` | Resuelve una parte acotada de la operación de su módulo (dataExpr). |
| `KWComment WS:FUNCION formatExpr` | Genera una representación estable y legible del dato (formatExpr). |
| `KWComment WS:FUNCION pairs` | Resuelve una parte acotada de la operación de su módulo (pairs). |
| `KWComment WS:FUNCION hasLegacy` | Resuelve una parte acotada de la operación de su módulo (hasLegacy). |
| `KWComment WS:FUNCION format` | Genera la representación SQL de la propuesta o expresión interna. |
| `KWComment WS:FUNCION insert` | Resuelve una parte acotada de la operación de su módulo (insert). |
| `KWComment WS:FUNCION parse` | Interpreta texto del dialecto o formato de entrada de este módulo. |
| `KWComment WS:FUNCION pos` | Resuelve una parte acotada de la operación de su módulo (pos). |
| `KWComment WS:FUNCION is` | Resuelve una parte acotada de la operación de su módulo (is). |
| `KWComment WS:FUNCION fail-4` | Resuelve una parte acotada de la operación de su módulo (fail). |
| `KWComment WS:FUNCION take-2` | Resuelve una parte acotada de la operación de su módulo (take). |
| `KWComment WS:FUNCION need-2` | Resuelve una parte acotada de la operación de su módulo (need). |
| `KWComment WS:FUNCION maybe-2` | Resuelve una parte acotada de la operación de su módulo (maybe). |
| `KWComment WS:FUNCION text` | Genera una representación estable y legible del dato (text). |
| `KWComment WS:FUNCION name-3` | Genera una representación estable y legible del dato (name). |
| `KWComment WS:FUNCION expr-2` | Resuelve una parte acotada de la operación de su módulo (expr). |
| `KWComment WS:FUNCION group` | Resuelve una parte acotada de la operación de su módulo (group). |
| `KWComment WS:FUNCION data` | Resuelve una parte acotada de la operación de su módulo (data). |
| `KWComment WS:FUNCION add-2` | Resuelve una parte acotada de la operación de su módulo (add). |
| `KWComment WS:FUNCION readPairs` | Resuelve valores o coincidencias para la operación actual (readPairs). |
| `KWComment WS:FUNCION takeValue` | Resuelve una parte acotada de la operación de su módulo (takeValue). |
| `KWComment WS:FUNCION display` | Representa un valor para lectura sin ejecutar su contenido. |
| `KWComment WS:FUNCION chunks-2` | Divide código o archivos en fragmentos para análisis acotado. |
| `KWComment WS:FUNCION jsonTokens` | Lee tokens JSON por partes con límites de tamaño. |
| `KWComment WS:FUNCION walkJSON` | Recorre un archivo JSON local sin convertirlo en una interfaz de edición. |
| `KWComment WS:FUNCION take-3` | Resuelve una parte acotada de la operación de su módulo (take). |
| `KWComment WS:FUNCION need-3` | Resuelve una parte acotada de la operación de su módulo (need). |
| `KWComment WS:FUNCION value-3` | Resuelve una parte acotada de la operación de su módulo (value). |
| `KWComment WS:FUNCION lines` | Resuelve una parte acotada de la operación de su módulo (lines). |
| `KWComment WS:FUNCION walkCSV` | Recorre registros CSV conservando comillas y saltos válidos. |
| `KWComment WS:FUNCION finish` | Resuelve una parte acotada de la operación de su módulo (finish). |
| `KWComment WS:FUNCION walkMD` | Extrae registros del formato Markdown admitido. |
| `KWComment WS:FUNCION walk-3` | Resuelve una parte acotada de la operación de su módulo (walk). |
| `KWComment WS:FUNCION sampleValue` | Resuelve una parte acotada de la operación de su módulo (sampleValue). |
| `KWComment WS:FUNCION scan` | Analiza el archivo local y registra las colecciones que se pueden importar. |
| `KWComment WS:FUNCION rows` | Recorre las filas de la colección elegida del archivo local. |
| `KWComment WS:FUNCION emit` | Resuelve una parte acotada de la operación de su módulo (emit). |
| `KWComment WS:FUNCION coerce` | Interpreta o adapta datos conservando los límites del motor (coerce). |
| `KWComment WS:FUNCION preview-2` | Construye una vista previa sin escribir registros. |
| `KWComment WS:FUNCION evaluate-6` | Evalúa una expresión declarativa utilizando el contexto local autorizado. |
| `KWComment WS:FUNCION expand` | Convierte el mapeo revisado en operaciones locales de importación. |
| `KWComment WS:FUNCION normalize-3` | Comprueba y normaliza la estructura de una propuesta interna. |
| `KWComment WS:FUNCION describe` | Resuelve una parte acotada de la operación de su módulo (describe). |
| `KWComment WS:FUNCION sample` | Resuelve una parte acotada de la operación de su módulo (sample). |
| `KWComment WS:FUNCION wsOpenIssue` | Prepara un formulario de reporte para que la persona lo revise en GitHub. |
| `KWComment WS:FUNCION field` | Resuelve una parte acotada de la operación de su módulo (field). |
| `KWComment WS:FUNCION update-2` | Actualiza el registro elegido conservando identidad e historial. |
| `KWComment WS:FUNCION close.onclick` | Resuelve una parte acotada de la operación de su módulo (close.onclick). |
| `KWComment WS:FUNCION d.onclose` | Resuelve una parte acotada de la operación de su módulo (d.onclose). |
| `KWComment WS:FUNCION node-2` | Resuelve una parte acotada de la operación de su módulo (node). |
| `KWComment WS:FUNCION button` | Resuelve una parte acotada de la operación de su módulo (button). |
| `KWComment WS:FUNCION label` | Genera una representación estable y legible del dato (label). |
| `KWComment WS:FUNCION select` | Resuelve una parte acotada de la operación de su módulo (select). |
| `KWComment WS:FUNCION input` | Resuelve una parte acotada de la operación de su módulo (input). |
| `KWComment WS:FUNCION area` | Resuelve una parte acotada de la operación de su módulo (area). |
| `KWComment WS:FUNCION showKeyState` | Construye o actualiza los controles y la representación visible (showKeyState). |
| `KWComment WS:FUNCION remember` | Resuelve una parte acotada de la operación de su módulo (remember). |
| `KWComment WS:FUNCION selectAudit` | Selecciona el fragmento público de código que se compartirá para una auditoría. |
| `KWComment WS:FUNCION loadAudit` | Recupera el código del repositorio público y conserva su revisión de origen. |
| `KWComment WS:FUNCION auditEnabled.onchange` | Resuelve una parte acotada de la operación de su módulo (auditEnabled.onchange). |
| `KWComment WS:FUNCION showAuditReport` | Presenta hallazgos y permite documentarlos después de revisarlos. |
| `KWComment WS:FUNCION refreshSqlContext` | Sincroniza el catálogo SQL para IA con su vista previa visual. |
| `KWComment WS:FUNCION memoryEnabled.onchange` | Resuelve una parte acotada de la operación de su módulo (memoryEnabled.onchange). |
| `KWComment WS:FUNCION importContext` | Resuelve una parte acotada de la operación de su módulo (importContext). |
| `KWComment WS:FUNCION syncImportContext` | Sincroniza el estado y los controles de la operación actual (syncImportContext). |
| `KWComment WS:FUNCION drawSourceSchema` | Construye o actualiza los controles y la representación visible (drawSourceSchema). |
| `KWComment WS:FUNCION progressText` | Resuelve una parte acotada de la operación de su módulo (progressText). |
| `KWComment WS:FUNCION loadSource` | Analiza localmente un archivo antes de ofrecer datos a la IA. |
| `KWComment WS:FUNCION sourceFile.onchange` | Resuelve una parte acotada de la operación de su módulo (sourceFile.onchange). |
| `KWComment WS:FUNCION datasetSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (datasetSelect.onchange). |
| `KWComment WS:FUNCION allowSettings.onchange` | Resuelve una parte acotada de la operación de su módulo (allowSettings.onchange). |
| `KWComment WS:FUNCION registerRecordAliases` | Resuelve nombres de referencia sin exponer ni editar identidades protegidas. |
| `KWComment WS:FUNCION register` | Conecta una acción con su editor o recorrido de navegación (register). |
| `KWComment WS:FUNCION replaceSqlReferences` | Sustituye referencias exactas dentro de literales SQL. |
| `KWComment WS:FUNCION refreshPlanSql` | Genera SQL desde el estado interno de la propuesta para su edición técnica. |
| `KWComment WS:FUNCION commitPlanSql` | Interpreta los cambios del editor SQL y actualiza la propuesta pendiente. |
| `KWComment WS:FUNCION planSql.oninput` | Resuelve una parte acotada de la operación de su módulo (planSql.oninput). |
| `KWComment WS:FUNCION planFile.onchange` | Resuelve una parte acotada de la operación de su módulo (planFile.onchange). |
| `KWComment WS:FUNCION drawImportRows` | Presenta filas de importación con selección y paginación. |
| `KWComment WS:FUNCION updateCount` | Sincroniza el estado y los controles de la operación actual (updateCount). |
| `KWComment WS:FUNCION cb.onchange-5` | Resuelve una parte acotada de la operación de su módulo (cb.onchange). |
| `KWComment WS:FUNCION prepareImport` | Construye la revisión de filas antes de aplicar una importación propuesta. |
| `KWComment WS:FUNCION runQueries` | Ejecuta consultas locales de solo lectura sobre el alcance autorizado. |
| `KWComment WS:FUNCION syncAuditMode` | Ajusta los controles visibles y el contexto cuando se audita código público. |
| `KWComment WS:FUNCION allowSettingsPlaceholder` | Resuelve una parte acotada de la operación de su módulo (allowSettingsPlaceholder). |
| `KWComment WS:FUNCION journalWrite` | Resuelve una parte acotada de la operación de su módulo (journalWrite). |
| `KWComment WS:FUNCION hideInternalIds` | Resuelve una parte acotada de la operación de su módulo (hideInternalIds). |
| `KWComment WS:FUNCION say-2` | Resuelve una parte acotada de la operación de su módulo (say). |
| `KWComment WS:FUNCION showDiagnostic` | Construye o actualiza los controles y la representación visible (showDiagnostic). |
| `KWComment WS:FUNCION describeFailure` | Resuelve una parte acotada de la operación de su módulo (describeFailure). |
| `KWComment WS:FUNCION invalidate` | Resuelve una parte acotada de la operación de su módulo (invalidate). |
| `KWComment WS:FUNCION invalidateConsent` | Resuelve una parte acotada de la operación de su módulo (invalidateConsent). |
| `KWComment WS:FUNCION defaults` | Resuelve una parte acotada de la operación de su módulo (defaults). |
| `KWComment WS:FUNCION provider.onchange` | Resuelve una parte acotada de la operación de su módulo (provider.onchange). |
| `KWComment WS:FUNCION request.onsuccess-3` | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). |
| `KWComment WS:FUNCION modelChoice.onchange` | Resuelve una parte acotada de la operación de su módulo (modelChoice.onchange). |
| `KWComment WS:FUNCION updateContext` | Reconstruye el contexto autorizado de la IA y descarta consentimientos anteriores. |
| `KWComment WS:FUNCION normalizeSearch` | Interpreta o adapta datos conservando los límites del motor (normalizeSearch). |
| `KWComment WS:FUNCION renderPicker` | Presenta la lista paginada de registros disponibles para compartir. |
| `KWComment WS:FUNCION cb.onchange-6` | Resuelve una parte acotada de la operación de su módulo (cb.onchange). |
| `KWComment WS:FUNCION updatePickerStatus` | Cuenta elementos y definiciones seleccionados sin ampliar su alcance. |
| `KWComment WS:FUNCION pickerSearch.oninput` | Resuelve una parte acotada de la operación de su módulo (pickerSearch.oninput). |
| `KWComment WS:FUNCION fieldSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (fieldSelect.onchange). |
| `KWComment WS:FUNCION allDefs.onchange` | Resuelve una parte acotada de la operación de su módulo (allDefs.onchange). |
| `KWComment WS:FUNCION pickerTemplateSelect.onchange` | Resuelve una parte acotada de la operación de su módulo (pickerTemplateSelect.onchange). |
| `KWComment WS:FUNCION contextChoice.onchange` | Resuelve una parte acotada de la operación de su módulo (contextChoice.onchange). |
| `KWComment WS:FUNCION drawSqlEditors` | Sincroniza las propuestas SQL con sus controles visuales de revisión. |
| `KWComment WS:FUNCION sync-2` | Sincroniza el estado y los controles de la operación actual (sync). |
| `KWComment WS:FUNCION sync-3` | Sincroniza el estado y los controles de la operación actual (sync). |
| `KWComment WS:FUNCION sql.oninput` | Resuelve una parte acotada de la operación de su módulo (sql.oninput). |
| `KWComment WS:FUNCION retryDelay` | Espera entre reintentos de una solicitud y respeta su cancelación. |
| `KWComment WS:FUNCION cancel` | Resuelve una parte acotada de la operación de su módulo (cancel). |
| `KWComment WS:FUNCION availableModels` | Consulta modelos disponibles solo después de un envío autorizado. |
| `KWComment WS:FUNCION generate` | Envía una solicitud autorizada al proveedor y valida la respuesta SQL recibida. |
| `KWComment WS:FUNCION prepareDefinitions` | Combina parches de definiciones con los datos existentes y valida el resultado. |
| `KWComment WS:FUNCION prepare-2` | Prepara y valida la operación de este módulo antes de permitir su confirmación. |
| `KWComment WS:FUNCION previewNames` | Construye el mapa de nombres visibles usado para explicar los cambios. |
| `KWComment WS:FUNCION add-3` | Resuelve una parte acotada de la operación de su módulo (add). |
| `KWComment WS:FUNCION valueText` | Presenta valores de la revisión con nombres visibles y sin metadatos internos. |
| `KWComment WS:FUNCION displayReference` | Resuelve una parte acotada de la operación de su módulo (displayReference). |
| `KWComment WS:FUNCION renderChanges` | Presenta el resumen o detalle de una propuesta antes de su aprobación. |
| `KWComment WS:FUNCION show-3` | Construye o actualiza los controles y la representación visible (show). |
| `KWComment WS:FUNCION draw-6` | Actualiza la presentación del módulo desde sus datos locales. |
| `KWComment WS:FUNCION approval.onchange` | Resuelve una parte acotada de la operación de su módulo (approval.onchange). |
| `KWComment WS:FUNCION close` | Resuelve una parte acotada de la operación de su módulo (close). |
| `KWComment WS:FUNCION tx.onerror-8` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION fileStore` | Resuelve una parte acotada de la operación de su módulo (fileStore). |
| `KWComment WS:FUNCION request.onupgradeneeded` | Resuelve una parte acotada de la operación de su módulo (request.onupgradeneeded). |
| `KWComment WS:FUNCION request.onsuccess-4` | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). |
| `KWComment WS:FUNCION request.onerror-2` | Resuelve una parte acotada de la operación de su módulo (request.onerror). |
| `KWComment WS:FUNCION request.onblocked` | Resuelve una parte acotada de la operación de su módulo (request.onblocked). |
| `KWComment WS:FUNCION request.onsuccess-5` | Resuelve una parte acotada de la operación de su módulo (request.onsuccess). |
| `KWComment WS:FUNCION tx.oncomplete-5` | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). |
| `KWComment WS:FUNCION tx.onabort-7` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION refreshDraftFiles` | Recupera adjuntos locales del borrador y actualiza su lista. |
| `KWComment WS:FUNCION draftFile.onchange` | Resuelve una parte acotada de la operación de su módulo (draftFile.onchange). |
| `KWComment WS:FUNCION refreshAiAttachments` | Ofrece los adjuntos locales al importador del asistente. |
| `KWComment WS:FUNCION attachedChoice.onchange` | Resuelve una parte acotada de la operación de su módulo (attachedChoice.onchange). |
| `KWComment WS:FUNCION openComposer` | Abre el compositor conservando el borrador correspondiente. |
| `KWComment WS:FUNCION globalThis.wsOpenAiSettings` | Conecta una acción con su editor o recorrido de navegación (wsOpenAiSettings). |
| `KWComment WS:FUNCION chatKey` | Resuelve una parte acotada de la operación de su módulo (chatKey). |
| `KWComment WS:FUNCION rememberChat` | Conserva el intercambio autorizado de la conversación actual. |
| `KWComment WS:FUNCION globalThis.wsOpenChat` | Conecta una acción con su editor o recorrido de navegación (wsOpenChat). |
| `KWComment WS:FUNCION setRequestMode` | Configura los controles del asistente para el tipo de consulta elegido. |
| `KWComment WS:FUNCION requestMode.onchange` | Resuelve una parte acotada de la operación de su módulo (requestMode.onchange). |
| `KWComment WS:FUNCION commandForm.onsubmit` | Resuelve una parte acotada de la operación de su módulo (commandForm.onsubmit). |
| `KWComment WS:FUNCION mainAi.onclick` | Resuelve una parte acotada de la operación de su módulo (mainAi.onclick). |
| `KWComment WS:FUNCION document.getElementById-wsSaveCommand-.onclick` | Resuelve una parte acotada de la operación de su módulo (document.getElementById("wsSaveCommand").onclick). |
| `KWComment WS:FUNCION draftAi.onclick` | Resuelve una parte acotada de la operación de su módulo (draftAi.onclick). |
| `KWComment WS:FUNCION shortcut.onclick` | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). |
| `KWComment WS:ENLACE globalThis.wsAudit` | Conecta globalThis.wsAudit con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsDemoFixture` | Conecta globalThis.wsDemoFixture con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsSimulation` | Conecta globalThis.wsSimulation con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsBrowserSecrets` | Conecta globalThis.wsBrowserSecrets con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsAiPlan` | Conecta globalThis.wsAiPlan con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsAiSql` | Conecta globalThis.wsAiSql con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsAiImport` | Conecta globalThis.wsAiImport con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:MODULO workspaceIntegrations` | Adaptadores de avisos y autorización/sincronización con Dropbox. |
| `KWComment WS:FUNCION el-3` | Resuelve una parte acotada de la operación de su módulo (el). |
| `KWComment WS:FUNCION button-2` | Resuelve una parte acotada de la operación de su módulo (button). |
| `KWComment WS:FUNCION b.onclick-9` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION label-2` | Genera una representación estable y legible del dato (label). |
| `KWComment WS:FUNCION input-2` | Resuelve una parte acotada de la operación de su módulo (input). |
| `KWComment WS:FUNCION read-2` | Lee o consulta el estado del módulo con sus filtros y límites. |
| `KWComment WS:FUNCION r.onsuccess-21` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-21` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION write-2` | Resuelve una parte acotada de la operación de su módulo (write). |
| `KWComment WS:FUNCION tx.onerror-9` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION tx.onabort-8` | Resuelve una parte acotada de la operación de su módulo (tx.onabort). |
| `KWComment WS:FUNCION native` | Resuelve una parte acotada de la operación de su módulo (native). |
| `KWComment WS:FUNCION fillTemplates` | Actualiza las opciones de secciones disponibles. |
| `KWComment WS:FUNCION fillFields` | Actualiza las opciones de campos de la sección elegida. |
| `KWComment WS:FUNCION showRules` | Presenta reglas de avisos con sus campos y fechas. |
| `KWComment WS:FUNCION permission` | Resuelve una parte acotada de la operación de su módulo (permission). |
| `KWComment WS:FUNCION scheduleNow` | Resuelve una parte acotada de la operación de su módulo (scheduleNow). |
| `KWComment WS:FUNCION schedule` | Programa avisos nativos después de revisar sus permisos. |
| `KWComment WS:FUNCION scheduleUpload` | Programa el próximo intento de sincronización con la aplicación abierta. |
| `KWComment WS:FUNCION connected` | Actualiza el estado local después de autorizar una conexión. |
| `KWComment WS:FUNCION rememberDropbox` | Guarda la conexión autorizada fuera de las exportaciones. |
| `KWComment WS:FUNCION rememberDevice.onchange` | Resuelve una parte acotada de la operación de su módulo (rememberDevice.onchange). |
| `KWComment WS:FUNCION loadBrowserDropbox` | Recupera la conexión guardada en este perfil de navegador. |
| `KWComment WS:FUNCION b64` | Resuelve una parte acotada de la operación de su módulo (b64). |
| `KWComment WS:FUNCION unb64` | Resuelve una parte acotada de la operación de su módulo (unb64). |
| `KWComment WS:FUNCION url64` | Resuelve una parte acotada de la operación de su módulo (url64). |
| `KWComment WS:FUNCION derive-2` | Deriva una clave local de la contraseña usando los parámetros configurados. |
| `KWComment WS:FUNCION saveVault` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveVault). |
| `KWComment WS:FUNCION tokenRequest` | Solicita tokens al proveedor usando el flujo configurado. |
| `KWComment WS:FUNCION access` | Obtiene o renueva el token de acceso autorizado de Dropbox. |
| `KWComment WS:FUNCION api` | Ejecuta una llamada a Dropbox usando la conexión de esta instalación. |
| `KWComment WS:FUNCION revKey` | Resuelve una parte acotada de la operación de su módulo (revKey). |
| `KWComment WS:FUNCION send` | Escribe el backup autorizado en Dropbox respetando la revisión conocida. |
| `KWComment WS:FUNCION queuedSend` | Coordina la cola de sincronización sin duplicar escrituras. |
| `KWComment WS:FUNCION finishRedirect` | Completa la autorización de Dropbox y valida el retorno esperado. |
| `KWComment WS:FUNCION auto.onchange` | Resuelve una parte acotada de la operación de su módulo (auto.onchange). |
| `KWComment WS:FUNCION wsTransaction-2` | Valida y confirma escrituras de elementos y definiciones en una transacción local. |
| `KWComment WS:FUNCION synchronize` | Ejecuta una sincronización explícita con control de conflictos. |
| `KWComment WS:FUNCION setStorageMode` | Persiste si el dispositivo usa solo local, Dropbox manual o automático. |
| `KWComment WS:FUNCION mode` | Resuelve una parte acotada de la operación de su módulo (mode). |
| `KWComment WS:FUNCION connected-2` | Actualiza el estado local después de autorizar una conexión. |
| `KWComment WS:FUNCION pending` | Resuelve valores o coincidencias para la operación actual (pending). |
| `KWComment WS:FUNCION evento-saveBackup-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-saveBackup-onclick). |
| `KWComment WS:FUNCION retry` | Resuelve una parte acotada de la operación de su módulo (retry). |
| `KWComment WS:MODULO workspaceLearning` | Historial de IA, ejemplos aprobados y consultas de lectura. |
| `KWComment WS:FUNCION serial` | Genera una representación estable y legible del dato (serial). |
| `KWComment WS:FUNCION create` | Crea el registro de este módulo con identidad nueva. |
| `KWComment WS:FUNCION update-3` | Actualiza el registro elegido conservando identidad e historial. |
| `KWComment WS:FUNCION markdownResults` | Resuelve una parte acotada de la operación de su módulo (markdownResults). |
| `KWComment WS:FUNCION cell` | Resuelve una parte acotada de la operación de su módulo (cell). |
| `KWComment WS:FUNCION responseMarkdown` | Prepara una respuesta legible para el historial de la solicitud. |
| `KWComment WS:FUNCION examples` | Selecciona ejemplos aprobados y pertinentes del historial local. |
| `KWComment WS:FUNCION words` | Resuelve una parte acotada de la operación de su módulo (words). |
| `KWComment WS:FUNCION dataset` | Exporta ejemplos realmente aplicados para un entrenamiento posterior. |
| `KWComment WS:FUNCION suggestions` | Convierte hallazgos revisados en registros pendientes de mejoras. |
| `KWComment WS:FUNCION changes` | Obtiene los valores anteriores y posteriores que documentan una aplicación. |
| `KWComment WS:FUNCION values` | Resuelve una parte acotada de la operación de su módulo (values). |
| `KWComment WS:FUNCION norm` | Resuelve una parte acotada de la operación de su módulo (norm). |
| `KWComment WS:FUNCION stem` | Resuelve una parte acotada de la operación de su módulo (stem). |
| `KWComment WS:FUNCION words-2` | Resuelve una parte acotada de la operación de su módulo (words). |
| `KWComment WS:FUNCION terms` | Resuelve una parte acotada de la operación de su módulo (terms). |
| `KWComment WS:FUNCION overlaps` | Resuelve una parte acotada de la operación de su módulo (overlaps). |
| `KWComment WS:FUNCION matchTemplate` | Resuelve valores o coincidencias para la operación actual (matchTemplate). |
| `KWComment WS:FUNCION read-3` | Lee o consulta el estado del módulo con sus filtros y límites. |
| `KWComment WS:FUNCION draw-7` | Actualiza la presentación del módulo desde sus datos locales. |
| `KWComment WS:ENLACE globalThis.wsLearning` | Conecta globalThis.wsLearning con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsCommand` | Conecta globalThis.wsCommand con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:MODULO workspaceRevision19` | Conciliación de importaciones y reorganización de la interfaz de configuración. |
| `KWComment WS:FUNCION wsImportedElementPlan` | Reconcilia identidades entrantes sin confundir copias ni códigos colisionados. |
| `KWComment WS:FUNCION content` | Resuelve una parte acotada de la operación de su módulo (content). |
| `KWComment WS:FUNCION wsMergeImportedElements` | Combina elementos importados conservando la identidad y referencias locales. |
| `KWComment WS:FUNCION ai.onclick` | Resuelve una parte acotada de la operación de su módulo (ai.onclick). |
| `KWComment WS:FUNCION b.onclick-10` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:MODULO workspaceNatural` | Búsqueda y navegación local desde la entrada común. |
| `KWComment WS:FUNCION norm-2` | Resuelve una parte acotada de la operación de su módulo (norm). |
| `KWComment WS:FUNCION all` | Resuelve una parte acotada de la operación de su módulo (all). |
| `KWComment WS:FUNCION find-3` | Busca una coincidencia en el conjunto local del módulo. |
| `KWComment WS:FUNCION searchTerm` | Resuelve una parte acotada de la operación de su módulo (searchTerm). |
| `KWComment WS:FUNCION freeSearch` | Resuelve una parte acotada de la operación de su módulo (freeSearch). |
| `KWComment WS:FUNCION read-4` | Lee o consulta el estado del módulo con sus filtros y límites. |
| `KWComment WS:FUNCION open` | Conecta una acción con su editor o recorrido de navegación (open). |
| `KWComment WS:FUNCION navigate` | Conecta una acción con su editor o recorrido de navegación (navigate). |
| `KWComment WS:FUNCION changeRequest` | Resuelve una parte acotada de la operación de su módulo (changeRequest). |
| `KWComment WS:FUNCION actionRequest` | Resuelve una parte acotada de la operación de su módulo (actionRequest). |
| `KWComment WS:ENLACE globalThis.wsNatural` | Conecta globalThis.wsNatural con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:MODULO workspaceRequests` | Solicitudes, borradores y conversación vinculados a registros. |
| `KWComment WS:FUNCION serial-2` | Genera una representación estable y legible del dato (serial). |
| `KWComment WS:FUNCION ensure` | Comprueba condiciones y datos antes de continuar (ensure). |
| `KWComment WS:FUNCION create-2` | Crea el registro de este módulo con identidad nueva. |
| `KWComment WS:FUNCION update-4` | Actualiza el registro elegido conservando identidad e historial. |
| `KWComment WS:FUNCION response` | Conserva una respuesta vinculada a su solicitud de origen. |
| `KWComment WS:FUNCION message` | Resuelve una parte acotada de la operación de su módulo (message). |
| `KWComment WS:FUNCION save-2` | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. |
| `KWComment WS:FUNCION openSection` | Conecta una acción con su editor o recorrido de navegación (openSection). |
| `KWComment WS:FUNCION selected` | Resuelve valores o coincidencias para la operación actual (selected). |
| `KWComment WS:FUNCION searchSection` | Resuelve una parte acotada de la operación de su módulo (searchSection). |
| `KWComment WS:FUNCION open-2` | Conecta una acción con su editor o recorrido de navegación (open). |
| `KWComment WS:FUNCION install` | Conecta una acción con su editor o recorrido de navegación (install). |
| `KWComment WS:FUNCION evento-wsSaveCommand-onclick` | Resuelve una parte acotada de la operación de su módulo (evento-wsSaveCommand-onclick). |
| `KWComment WS:FUNCION send.onclick` | Resuelve una parte acotada de la operación de su módulo (send.onclick). |
| `KWComment WS:FUNCION saveRequest.onclick` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (saveRequest.onclick). |
| `KWComment WS:FUNCION form.onsubmit` | Resuelve una parte acotada de la operación de su módulo (form.onsubmit). |
| `KWComment WS:FUNCION view.onchange` | Resuelve una parte acotada de la operación de su módulo (view.onchange). |
| `KWComment WS:FUNCION b.onclick-11` | Resuelve una parte acotada de la operación de su módulo (b.onclick). |
| `KWComment WS:FUNCION sendOne.onclick` | Resuelve una parte acotada de la operación de su módulo (sendOne.onclick). |
| `KWComment WS:FUNCION wsMatchesBaseView-2` | Aplica los filtros principales de la sección a un elemento. |
| `KWComment WS:FUNCION shortcut.onclick-2` | Resuelve una parte acotada de la operación de su módulo (shortcut.onclick). |
| `KWComment WS:FUNCION recover.onclick` | Resuelve una parte acotada de la operación de su módulo (recover.onclick). |
| `KWComment WS:FUNCION refresh` | Sincroniza los controles con el estado vigente del módulo. |
| `KWComment WS:ENLACE globalThis.wsRequests` | Conecta globalThis.wsRequests con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:MODULO workspaceDatabase` | Identidades, lotes sobre definiciones y editor SQL de la base. |
| `KWComment WS:FUNCION wsDefinitionView` | Expone metadatos de una definición como campos de consulta y edición. |
| `KWComment WS:FUNCION wsReconcileImportData` | Reconcilia alias de origen durante una importación validada. |
| `KWComment WS:FUNCION remap-2` | Interpreta o adapta datos conservando los límites del motor (remap). |
| `KWComment WS:FUNCION wsResolveDefinition` | Resuelve la identidad inequívoca de una definición existente. |
| `KWComment WS:FUNCION wsExpandDefinitionBatches` | Aplica criterios de lote a definiciones respetando la selección autorizada. |
| `KWComment WS:FUNCION evaluate-7` | Evalúa una expresión declarativa utilizando el contexto local autorizado. |
| `KWComment WS:FUNCION edit-2` | Conecta una acción con su editor o recorrido de navegación (edit). |
| `KWComment WS:FUNCION wsChangeSummary` | Resume las cantidades, tipos y acciones de los cambios preparados. |
| `KWComment WS:FUNCION prepare-3` | Prepara y valida la operación de este módulo antes de permitir su confirmación. |
| `KWComment WS:FUNCION apply` | Sincroniza el estado y los controles de la operación actual (apply). |
| `KWComment WS:FUNCION evento-closeConfig-onclick-2` | Resuelve una parte acotada de la operación de su módulo (evento-closeConfig-onclick). |
| `KWComment WS:FUNCION approval.onchange-2` | Resuelve una parte acotada de la operación de su módulo (approval.onchange). |
| `KWComment WS:FUNCION sql.oninput-2` | Resuelve una parte acotada de la operación de su módulo (sql.oninput). |
| `KWComment WS:FUNCION visibility` | Resuelve una parte acotada de la operación de su módulo (visibility). |
| `KWComment WS:FUNCION open.onclick` | Conecta una acción con su editor o recorrido de navegación (open.onclick). |
| `KWComment WS:ENLACE globalThis.wsDatabase` | Conecta globalThis.wsDatabase con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:MODULO workspaceRevision29` | Contexto SQL, perfiles, herramientas y guardado local recordado. |
| `KWComment WS:FUNCION q` | Resuelve una parte acotada de la operación de su módulo (q). |
| `KWComment WS:FUNCION n` | Resuelve una parte acotada de la operación de su módulo (n). |
| `KWComment WS:FUNCION data-2` | Resuelve una parte acotada de la operación de su módulo (data). |
| `KWComment WS:FUNCION render-3` | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. |
| `KWComment WS:FUNCION prompt` | Compone instrucciones y contexto SQL para una solicitud autorizada de IA. |
| `KWComment WS:FUNCION globalThis.wsSaveText` | Prepara o persiste el cambio correspondiente con las validaciones del módulo (wsSaveText). |
| `KWComment WS:FUNCION native-2` | Resuelve una parte acotada de la operación de su módulo (native). |
| `KWComment WS:FUNCION canRemember` | Resuelve una parte acotada de la operación de su módulo (canRemember). |
| `KWComment WS:FUNCION pref` | Resuelve una parte acotada de la operación de su módulo (pref). |
| `KWComment WS:FUNCION r.onsuccess-22` | Resuelve una parte acotada de la operación de su módulo (r.onsuccess). |
| `KWComment WS:FUNCION r.onerror-22` | Resuelve una parte acotada de la operación de su módulo (r.onerror). |
| `KWComment WS:FUNCION put` | Resuelve una parte acotada de la operación de su módulo (put). |
| `KWComment WS:FUNCION tx.oncomplete-6` | Resuelve una parte acotada de la operación de su módulo (tx.oncomplete). |
| `KWComment WS:FUNCION tx.onerror-10` | Resuelve una parte acotada de la operación de su módulo (tx.onerror). |
| `KWComment WS:FUNCION render-4` | Dibuja la vista de registros desde el estado vigente de filtros, sección y selección. |
| `KWComment WS:FUNCION recordSaved` | Registra fecha y destino solo después de una escritura confirmada. |
| `KWComment WS:FUNCION save-3` | Confirma el guardado preparado por este módulo y comunica cancelaciones o fallos. |
| `KWComment WS:FUNCION forget` | Olvida el destino recordado sin borrar el archivo ni la fecha de guardado. |
| `KWComment WS:FUNCION bind` | Asocia los controles de backup con su estado y las opciones de destino. |
| `KWComment WS:FUNCION button.onclick` | Resuelve una parte acotada de la operación de su módulo (button.onclick). |
| `KWComment WS:FUNCION lastSaved` | Resuelve una parte acotada de la operación de su módulo (lastSaved). |
| `KWComment WS:FUNCION fileName` | Resuelve una parte acotada de la operación de su módulo (fileName). |
| `KWComment WS:FUNCION globalThis.wsDatabaseBrowser` | Resuelve una parte acotada de la operación de su módulo (wsDatabaseBrowser). |
| `KWComment WS:FUNCION add-4` | Resuelve una parte acotada de la operación de su módulo (add). |
| `KWComment WS:FUNCION loadConfig-3` | Recupera preferencias y aplica los valores compatibles con esta instalación. |
| `KWComment WS:FUNCION current` | Resuelve el modo actual conservando compatibilidad con preferencias previas. |
| `KWComment WS:FUNCION profile` | Resuelve el perfil Básico o Enterprise y su compatibilidad con modos anteriores. |
| `KWComment WS:FUNCION refresh-2` | Sincroniza los controles con el estado vigente del módulo. |
| `KWComment WS:FUNCION setExperience` | Persiste perfil y herramientas de interfaz por separado sin cambiar los registros. |
| `KWComment WS:FUNCION mode.onchange` | Resuelve una parte acotada de la operación de su módulo (mode.onchange). |
| `KWComment WS:FUNCION usageProfile.onchange` | Resuelve una parte acotada de la operación de su módulo (usageProfile.onchange). |
| `KWComment WS:FUNCION interfaceMode.onchange` | Resuelve una parte acotada de la operación de su módulo (interfaceMode.onchange). |
| `KWComment WS:FUNCION storage.onchange` | Resuelve una parte acotada de la operación de su módulo (storage.onchange). |
| `KWComment WS:FUNCION skip.onclick` | Resuelve una parte acotada de la operación de su módulo (skip.onclick). |
| `KWComment WS:ENLACE globalThis.wsSqlContext` | Conecta globalThis.wsSqlContext con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsLocalBackup` | Conecta globalThis.wsLocalBackup con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
| `KWComment WS:ENLACE globalThis.wsExperience` | Conecta globalThis.wsExperience con el estado o la implementación de este módulo. Las redefiniciones conservan compatibilidad con recorridos anteriores. |
