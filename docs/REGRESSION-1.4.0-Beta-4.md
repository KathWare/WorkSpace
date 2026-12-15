# Regresiones de KathWare Workspace 1.4.0 Beta 4

**Autora:** Katherine Vargas  
**Fecha:** 27/11/2026  
**Base:** WorkSpace.html de main, commit 12fd091a0a0d0a6708237e8dce23de3259812619.

## Fuentes y alcance

Cotejé la aplicación activa, las entregas Beta 1/Beta 2, los snapshots de Mis
Tareas 0.19.14 y 0.19.22, las decisiones de arquitectura y las conversaciones
sobre relaciones, filtros, Markdown y preservación de funciones. Revisé los
árboles de main de los seis repositorios disponibles: el código de Workspace
está en KathWare-WPCode; los demás no contienen una implementación de Workspace.
No modifiqué SubtitleReader, Accessibility Player ni Mis Tareas estable.

No considero suficiente comprobar que una función antigua siga escrita en el
HTML: verifico también que el recorrido actual de interfaz la alcance.

## Problemas y correcciones

| Problema | Causa comprobada | Corrección y verificación |
|---|---|---|
| Notas ausentes | La opción heredada para ocultar columnas se aplicaba también al detalle y al editor. El tipo textarea heredado tampoco renderizaba Markdown. | Visibilidad por contexto en metadatos; reparación de la definición del contenido sin cambiar el texto guardado. Vista previa, edición, búsqueda, copia, Markdown, CSV y JSON. |
| Vista previa del borrador inaccesible | El botón anterior pertenecía al editor sustituido. | Vista previa del editor universal, actualizada al escribir y sin guardar el registro. |
| Relacionados como lista de todas las tareas | Una búsqueda vacía coincidía con todos los registros; se usaban casillas y selectores completos. | Paneles contraídos, resultados solo con búsqueda y botones de elección/quitar. Título, descripción y contenido. Referencias ausentes conservadas y UID internos. |
| Encabezados de filtros perdidos | Se ocultaba el bloque anterior y se reemplazaban encabezados por leyendas. | Secciones con encabezados h3 y nombre accesible. Comparaciones adicionales contraídas. |
| Filtros anteriores ignorados | La nueva vista leía universalFilters y descartaba filters. | Adaptación en memoria de filtros de estado, prioridad, categoría, sprint y búsqueda por campo. Los grupos de sprint se describen en JSON. |
| Opciones personalizadas reemplazadas | La importación conservaba la clasificación predeterminada cuando coincidía su identidad. El adaptador volvía a copiar sus valores a la configuración. | El backup legado aporta sus propias listas; no se aplican listas iniciales encima. Se verifica exportación posterior y reapertura. |
| Campos de Tickets ausentes | La definición inicial omitía campos personalizados presentes en las etiquetas heredadas. | Recuperación de campos configurados y de sus etiquetas; no se heredan clasificaciones de otra plantilla. |
| Preferencias de ocultación perdidas | El adaptador copiaba hidden indefinido sobre la opción guardada. | Migración de metadatos antes del adaptador y conservación de las preferencias por contexto. |
| Actualizar definiciones eliminaba campos propios | El reemplazo de una plantilla descartaba campos que no estaban en el paquete. | Actualización aditiva de campos y conservación de columnas existentes; restauración completa sigue siendo un modo explícito. |
| Confusión entre definiciones y backup | Ambos son JSON y pueden llamarse workspace.json. | Botón Guardar backup completo y mensaje explícito al exportar solo definiciones. Un paquete sin datos no ofrece restauración completa. |

## Verificación

Las cuatro suites de Workspace/tests usan jsdom y fake-indexeddb. Incluyen
reglas declarativas, importaciones, edición rápida, lotes, datos históricos,
sesiones, formatos de contenido, filtros guardados, selección y referencias.
La nueva suite ui-regressions usa exclusivamente datos sintéticos.

Además comprobé una copia local del backup aportado, sin agregar sus datos ni
el programa de verificación privada al repositorio. Comparé cada propiedad de
todos los registros y sesiones tras importar, reabrir y volver a exportar.
Contrasté también las listas, el calendario, las columnas, las vistas,
la apariencia, las notificaciones, las notas y los campos personalizados.
Los archivos originales permanecieron intactos. El otro JSON aportado era un
paquete de definiciones y se verificó por separado.

El HTML mantiene IndexedDB kathwareWorkspaceBetaDB, versión 3. No reescribe
registros al abrir ni aplica reglas de negocio durante la importación.
Las definiciones del HTML y de workspace.json deben ser idénticas.

**Límites:** son verificaciones de DOM y almacenamiento simulado. El ejecutable
Chromium anunciado por el entorno no estaba instalado; no afirmo haber probado
Chrome, NVDA, teclado real, notificaciones ni File System Access. La validación
real de esas superficies continúa pendiente. Tampoco afirmo paridad exhaustiva
con cada commit histórico.

## Actualización

Reemplazo únicamente WorkSpace.html en su ubicación habitual y conservo el
navegador y perfil. No necesito importar workspace.json para actualizar el
programa: sus definiciones ya están incorporadas. Si los registros aparecen,
continúo con la base existente y guardo un backup completo. Un JSON que contiene
solo definiciones no sustituye al backup con registros y sesiones.
