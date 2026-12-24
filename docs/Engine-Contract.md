# Contrato de configuración del motor

## Revisión 26: integración Android

La programación de avisos usa Capacitor Local Notifications y permisos Android. El HTML conserva reglas locales de avisos y referencias a campos de fecha. No se requiere permiso de alarmas exactas. La clave pública de Dropbox se incorpora en el paquete Android durante la compilación; los tokens de cada cuenta quedan fuera de las exportaciones.

Referencia de integración para 1.4.0 RC 8, revisión 25. La implementación autoritativa es [WorkSpace.html](../WorkSpace.html), en particular Declarative.validate, Declarative.run y el analizador SQL de reglas. El [catálogo](../engine-schema.json) enumera tipos y operaciones; no es un JSON Schema formal ni sustituye la validación del motor.

## Paquetes e identidades

Un archivo de Workspace usa `format: "kathware-workspace"` y `schemaVersion: 2`. Contiene `definitions`; un paquete de definiciones usa `format: "kathware-definitions"`, `schemaVersion: 1` y `records`. Los backups pueden incluir elementos y sesiones. Para configurar reglas, exportá reglas y estructura sin elementos. Partí de [workspace-demo.json](../examples/workspace-demo.json) para obtener un paquete completo.

Cada definición tiene `uid` único, `type`, `title` y `data`. Puede incluir `description`, `parentId`, `related` e `history`. Conservá UID al actualizar una definición existente; para una copia independiente generá identificadores nuevos y actualizá sus referencias.

| Tipo | Datos principales |
| --- | --- |
| `template` | `data.templateId` identifica la plantilla; `data.fields` contiene sus campos con `key`, `label` y `type`. |
| `field` | `data.key`, `data.definition` y `data.templateIds` describen el campo del catálogo y sus asociaciones. |
| `classification` | `data.templateId` y `data.field` asocian una lista de opciones a un campo. Copiá la forma exacta de una exportación del editor. |
| `rule` | `data.enabled`, `templates`, `triggers`, `order`, `parameters`, `condition`, `actions` y `dependencies`. Puede incluir `inputs` y `output`. |

Las claves de campo empiezan con una letra y admiten letras ASCII, dígitos, guion y guion bajo, hasta 128 caracteres. No uses __proto__, constructor ni prototype. El identificador de plantilla es distinto del UID de su definición. Conservá ambas referencias.

## Expresiones y acciones

Una expresión puede ser un valor JSON simple, una lista de expresiones o una referencia como `{"field":"title"}`, `{"previous":"status"}`, `{"parameter":"dias"}` o `{"context":"today"}`. Una operación usa `{"op":"add","args":[1,2]}`. Los argumentos son posiciones, no nombres de parámetros: verificá cantidad y tipos en el manual y el código. Una referencia a otra regla usa `{"rule":"uid-de-regla"}` y puede incluir `parameters`.

Las acciones admitidas incluyen `setField`, `clearField`, `appendField`, `addToList`, `removeFromList` y `ensureRelatedRecord`. Las primeras señalan `field` y, salvo para limpiar, `value`. La última requiere plantilla de destino, campo de coincidencia, expresión de búsqueda y valores para crear el registro. Solo se usa en reglas manuales; ver el ejemplo SQL del manual.

El orden numérico menor se ejecuta antes. Los eventos de uso actual incluyen crear, actualizar, manual, consulta, revisión y migración según el contexto. Apertura y fecha figuran en la validación histórica, pero no son disparadores disponibles para nuevas reglas SQL. No hay ejecución con la aplicación cerrada.

## Ejemplo mínimo de regla

Este registro supone que existe la plantilla `collection-demo` y el campo booleano `catalogued`, como en el ejemplo ficticio:

```json
{
  "uid": "rule-catalogue-demo",
  "type": "rule",
  "title": "Marcar como catalogado",
  "data": {
    "enabled": false,
    "templates": ["collection-demo"],
    "triggers": ["manual"],
    "order": 100,
    "parameters": {},
    "condition": true,
    "actions": [{"type": "setField", "field": "catalogued", "value": true}],
    "dependencies": []
  }
}
```

## Compatibilidad y validación

Incluí definiciones de las plantillas, campos, clasificaciones y reglas referenciadas. No cambies identidades para forzar una actualización. Importá con Agregar o actualizar y revisá el resumen; Restaurar backup reemplaza datos. Ante una versión desconocida, detené la importación y adaptá una copia mediante el editor. Conservá un backup antes de cambios importantes.

La validación estructural no garantiza que la regla refleje la intención. Probá casos positivos, negativos y valores vacíos con registros ficticios. No incluyas secretos en parámetros o ejemplos.

## Solicitudes y borradores

La sección de solicitudes usa el identificador de plantilla `ai-requests`. Sus elementos incluyen `requestStatus` (Pendiente, Enviada o Archivada), `notes` para el historial y `lastSentAt` cuando corresponde. Los borradores se guardan como elementos de la sección actual con `workspaceDraftText`. Estos datos son locales y pueden contener información sensible. Los identificadores internos y códigos generados no se editan desde la interfaz.
