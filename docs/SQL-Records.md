# SQL para todos los registros

Con el modo Desarrollador activado, Ver y editar SQL aparece en cada fila de elementos, secciones, campos, clasificaciones, reglas, tipos de campo y tipos de registro. El editor SQL de la base tiene el mismo selector por tipo y búsqueda de registros. La base y los códigos son los existentes: no se crea otro almacenamiento ni un archivo JSON de trabajo.

Todos los tipos generan UPDATE RECORD con sus propiedades editables y el código existente. Las expresiones se evalúan sobre el registro original. INSERT INTO TYPE crea registros y ALTER RULE permite cambiar la lógica SQL de una regla existente de una sección. Las formas anteriores continúan compatibles; el motor sigue usando la misma base e identidades. [Referencia del motor](SQL-Engine.md).

Abrir o validar no escribe. Revisá la vista previa y aprobá antes de Aplicar cambios. Las escrituras de elementos siguen sujetas a reglas automáticas, incluso cuando el UPDATE repita valores actuales. Las definiciones conservan estructura y referencias cuando no se modifican. Los límites y restricciones de cada tipo siguen vigentes; compartir el modelo de registros no elimina las dependencias de una sección o una clasificación.

## Una regla de URL válida

Este ejemplo requiere una sección ficticia titulada Jira de ejemplo, con los campos Título, URL de Jira y WorkItemID. Las etiquetas se resuelven a sus claves si no hay ambigüedad:

```sql
ON EVENTS ('create', 'update', 'manual');
FOR TEMPLATES ('Jira de ejemplo');
PARAMETERS ("jiraBase" = 'https://example.org/browse/DEMO-');
WHEN TRUE;
DO BEGIN
  SET "URL de Jira" = CASE WHEN ("WorkItemID" IS EMPTY)
    THEN '' ELSE CONCAT(:"jiraBase", "WorkItemID") END;
END;
```

Con número 1234 genera la URL terminada en DEMO-1234; con cero conserva DEMO-0; con vacío limpia la URL. El título no cambia: no existe una acción que lo asigne. Para modificarlo, agregá una acción usando los campos reales de tu sección y comprobá que volver a ejecutar no duplique el enlace.

## Tres pasos distintos

| Acción | Resultado |
| --- | --- |
| Guardar definición | Conserva la lógica. Una propuesta nueva o modificada de IA/SQL queda desactivada para revisión. |
| Preparar habilitación/desactivación | Carga una operación SQL separada; después de validar y aprobar cambia la participación en eventos futuros. No actualiza registros anteriores. |
| Preparar ejecución manual | Para una regla de una sección, carga un lote sobre sus elementos. Validar presenta los cambios; aprobar permite guardarlos. No habilita por sí sola los eventos automáticos. |

Los botones preparan SQL y nunca ejecutan al pulsarlos. Si se requieren entradas, completalas antes de validar; la app informa lo que falta. La simulación del editor visual permite comprobar la lógica con datos ficticios sin guardar elementos. El resultado del guardado informa si quedaron reglas desactivadas, en lugar de dar a entender que sus efectos ya se aplicaron.
