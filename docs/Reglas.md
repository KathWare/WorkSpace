# Inventario de reglas de WorkSpace (RC4)

Fecha: 18/12/2026. 16 reglas de fábrica declaradas por identificador estable. No incluye registros de usuario. `config/definitions.json` es la fuente del arranque; `workspace.json` es un paquete portable con catálogo de campos normalizado. Sus reglas y operadores son iguales.

| Regla | Identificador | Activadores | Plantillas |
|---|---|---|---|
| Ciclo actual | `builtin-current-cycle` | query | Contextual |
| Nombre del ciclo | `builtin-cycle-label` | query | Contextual |
| Inicio del ciclo | `builtin-cycle-start` | query | Contextual |
| Número del ciclo seleccionado | `builtin-selected-cycle` | query | Contextual |
| Asignar ciclo | `builtin-cycle-selection` | create, update | tasks, tickets |
| Fechas del ciclo | `builtin-cycle-dates` | create, update, manual | tasks, tickets |
| Conservar título base | `builtin-ticket-base` | create, update | tickets |
| Título del ticket | `builtin-ticket-title` | create, update, manual | tickets |
| Limpiar RITM al cambiar de ciclo | `builtin-ticket-ritm` | update, manual | tickets |
| Registrar cierre | `builtin-closed` | create, update, manual | tasks |
| Elemento pendiente | `builtin-pending` | query | tasks |
| Días hasta vencimiento | `builtin-due` | query | Contextual |
| Registrar revisión manual | `builtin-review` | review | tasks, tickets |
| Migrar al sprint elegido | `builtin-migrate` | migrate | tasks |
| Estado del vencimiento | `builtin-deadline-state` | query | Contextual |
| Relacionar tarea con Jira | `rule-jira-workitem` | manual | tasks |

## Qué permanece en el motor
- Evaluación declarativa, operadores (61), parser SQL y validación de campos/dependencias, privilegios de edición, persistencia/transacciones y límites de ejecución: infraestructura, no reglas de usuario.
- Las definiciones de origen, valores iniciales de configuración y comparadores históricos de migración residen en JSON de desarrollo; se incorporan al HTML al construir (no fetch).
- El servicio que dispara la migración automática de ciclos al abrir o cambiar el día aún está codificado en JS: interpreta los campos de rol, pero distingue tareas pendientes. Siguiente paso: pasar el criterio de elegibilidad a una política configurable de plantilla y verificar la compatibilidad sin alterar registros. No activar eventos generales open/date sin especificación y tests.
- `wsInstallJiraStarter` instala el conjunto de definiciones Jira una vez; se mantiene como migración de versión para no reinstalar reglas eliminadas. La URL pública de ejemplo es ficticia; cada usuario configura la suya.
- Las constantes legadas y adaptadores que duplican las clasificaciones son compatibilidad con versiones previas; retirarlos solo con prueba de actualización.

## Edición del código
Modificar JSON en `config/`, ejecutar `node scripts/embed-config.cjs`, revisar el diff y ejecutar las pruebas. Si cambian reglas u operadores, actualizar también el paquete portable `workspace.json` conservando sus campos normalizados; la comprobación rechaza divergencias. No cambiar los identificadores de migración ni los comparadores históricos. No se modifican datos persistidos por esta reorganización.
