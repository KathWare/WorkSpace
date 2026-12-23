# Contrato de configuración del motor

Referencia de integración para 1.4.0 RC 7. La implementación autoritativa es [WorkSpace.html](../WorkSpace.html), en particular Declarative.validate, Declarative.run y el analizador SQL de reglas. El [catálogo](../engine-schema.json) enumera tipos y operaciones; no es un JSON Schema formal ni sustituye la validación del motor.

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


## Importar un JSON que contiene registros existentes — revisión 19

**Agregar o actualizar por identidad** agrega los elementos nuevos y reemplaza el contenido de los que coinciden por ID. Conserva el ID, UID y código del registro local; no borra elementos que no estén en el archivo. Los campos ausentes en el registro importado se quitan de esa coincidencia: no es una mezcla de campos. Los elementos idénticos no se reescriben. También agrega o actualiza sesiones por ID, sin eliminar las sesiones locales restantes.

La revisión anuncia cuántos elementos y sesiones son nuevos, se actualizarán o están sin cambios. El resumen se actualiza al cambiar el modo o la casilla de inclusión y es legible con lector de pantalla. Confirmá la importación para aplicar el archivo; no hace falta vaciar la base ni crear copias. Las identidades incompatibles se rechazan antes de escribir. No se ejecutan reglas sobre los elementos importados.

**Crear copia** sigue generando una plantilla independiente. **Restaurar backup** sigue reemplazando el Workspace completo. Podés descargar un backup antes de confirmar.
