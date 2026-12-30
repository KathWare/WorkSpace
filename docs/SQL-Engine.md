# Motor WorkSpace SQL

WorkSpace SQL es el contrato común de desarrollo y de la IA. El editor visual adapta sus controles al mismo modelo de registros, validadores y transacción IndexedDB. El archivo JSON es una copia de intercambio y recuperación; no es la base sobre la que se escriben las operaciones. La app funciona sin conexión ni proveedor de IA.

## Modos de uso

**Básico** presenta el editor visual para trabajar con los elementos. **Desarrollador** agrega estructura, tipos, reglas y SQL. Ambos conservan la misma base y conexiones. Enterprise queda para una etapa posterior. Las preferencias anteriores se leen y migran a uno de estos dos modos; no representan permisos de un servicio multiusuario.

## Contrato de operaciones

| Operación | Sintaxis |
| --- | --- |
| Consultar un tipo | `SELECT * FROM TYPE 'field' LIMIT 500;` |
| Consultar elementos | `SELECT * FROM TYPE 'element' LIMIT 500;` o `SELECT * FROM WORKSPACE LIMIT 500;` |
| Consultar una sección | `SELECT * FROM TEMPLATE 'Nombre visible de la sección' LIMIT 500;` |
| Crear una definición | `INSERT INTO TYPE 'field' SET ("title" = 'Importe', "valueType" = 'number', "templateIds" = ARRAY['Nombre visible de la sección']);` |
| Crear un elemento | `INSERT INTO TYPE 'element' IN TEMPLATE 'Nombre visible de la sección' SET ("title" = 'Nuevo');` |
| Crear un elemento, forma abreviada | `INSERT INTO TEMPLATE 'Nombre visible de la sección' SET ("title" = 'Nuevo');` |
| Actualizar cualquier registro existente | `UPDATE RECORD 'CODIGO-EXISTENTE' SET ("title" = UPPER("title"));` |
| Archivar/restaurar un registro | `ARCHIVE RECORD 'CODIGO-EXISTENTE';` / `RESTORE RECORD 'CODIGO-EXISTENTE';` |
| Eliminar un registro | `DELETE RECORD 'CODIGO-EXISTENTE';` |
| Modificar lógica SQL de una regla existente de una sección | `ALTER RULE 'RE-CODIGO-EXISTENTE' AS BEGIN RULE … END RULE;` |

Los tipos son `element`, `template`, `field`, `classification`, `rule`, `fieldType` y `recordType`. Las operaciones están sujetas a validación y dependencias; no convierten tipos de catálogo en nuevos complementos ejecutables. Los tipos integrados no se eliminan. Los tipos de catálogo propios, sin referencias, sí pueden eliminarse. Crear una etiqueta de tipo no implementa un nuevo motor de almacenamiento o un nuevo control de campo.

Las formas anteriores `UPDATE ELEMENT`, `INSERT INTO DEFINITIONS`, `CREATE RULE`, importación de datasets y lotes siguen admitidas. Los constructores `ARRAY` y `JSON_OBJECT` son expresiones SQL para valores estructurados; no requieren editar ni enviar un backup. `INSERT` admite constantes y expresiones constantes. Las expresiones de `UPDATE RECORD` se evalúan sobre los valores originales del registro. El `SET` de `UPDATE ELEMENT` conserva su comportamiento histórico de valores literales.

## Campos de las definiciones

| Tipo | Propiedades SQL editables |
| --- | --- |
| `template` | `title`, `description`, `fields`, `services`, `review`, `deadlinePolicy` |
| `field` | `title`, `description`, `valueType`, `required`, `hidden`, `options`, `templateIds`, `definition` |
| `classification` | `title`, `description`, `values`, `templateId`, `field`, `multiple` |
| `rule` | `title`, `description`, `enabled`, `order`, `templates`, `triggers`, `parameters`, `inputs`, `condition`, `actions`, `dependencies`, `output` |
| `fieldType` | `title`, `description`, `valueType` |
| `recordType` | `title`, `description`, `valueType` |

La creación de una sección admite opcionalmente `templateId`; la de un campo admite `key`. Si se omiten, se generan. Las claves de secciones y campos existentes, UID, tipo y KathWare ID conservan su protección. La etiqueta del campo y su tipo de dato se conservan al editar; el campo nuevo del editor visual queda asociado inicialmente a la sección activa. `wsSqlModel.schema()` describe las capacidades de tipos sin datos del usuario. Cada tabla de elementos aporta además sus campos reales.

## Una sola revisión para una estructura y sus elementos

Este ejemplo es ficticio. Crearlo requiere validar y aprobar; no viene instalado en la app.

```sql
-- KWComment Crear sección, campo y primer elemento en la misma revisión.
INSERT INTO TYPE 'template' SET (
  "title" = 'Colección SQL', "templateId" = 'sql-demo'
);
INSERT INTO TYPE 'field' SET (
  "title" = 'Cantidad', "key" = 'quantity',
  "valueType" = 'number', "templateIds" = ARRAY['sql-demo']
);
INSERT INTO TYPE 'element' IN TEMPLATE 'sql-demo' SET (
  "title" = 'Ejemplo', "quantity" = 2
);
```

Las definiciones se preparan antes de validar los elementos de la propuesta. Si falla un tipo, una regla, una referencia o un campo requerido, no se confirma ninguna parte del lote. El dialecto no ofrece una secuencia arbitraria de sentencias SQL de servidor: consultas y lotes leen el estado local anterior a la aplicación; una consulta dentro de la propuesta no consulta todavía las escrituras pendientes.

## Reglas y transformaciones

El editor ofrece **Ver y editar SQL**, **Editar lógica SQL de la regla**, **Preparar habilitación** y **Preparar ejecución manual**. Cada acción prepara instrucciones. Guardar una lógica nueva o modificada la deja desactivada para revisión; habilitar y ejecutar sobre elementos anteriores son decisiones separadas.

```sql
-- KWComment Sustituir el código ficticio por el de una regla existente.
ALTER RULE 'RE-CODIGO-EXISTENTE' AS BEGIN RULE
ON EVENTS ('create', 'update', 'manual');
FOR TEMPLATES ('sql-demo');
WHEN TRUE;
DO BEGIN
  SET "quantity" = 7;
END;
END RULE;
```

Para una regla global o de varias secciones se editan sus valores y alcance con `UPDATE RECORD`, o con el editor visual. No se elige una sección de forma implícita.

Los lotes existentes conservan sus filtros y selección:

```sql
-- KWComment Cambiar solo el sufijo final de las secciones seleccionadas.
BULK UPDATE SELECTED SET (
  "title" = REMOVE_SUFFIX("title", ' (Copia)', FALSE)
);
```

## Validación y límites

Abrir, preparar o validar no escribe. Revisá la vista previa y autorizá la aplicación. Si los datos cambian después de validar, se exige validar otra vez. La comprobación final del estado y la escritura se realizan dentro de la misma transacción IndexedDB para evitar reemplazos de una edición intercalada. La IA usa el mismo analizador y validadores; enviar contexto no concede autorización para ampliar una selección explícita.

Las consultas devuelven 100 filas por defecto y permiten hasta 500, informando el total. Ese límite de presentación no limita el buscador de registros, el contexto autorizado ni el tamaño de un lote. Los lotes admiten hasta 10.000 operaciones, hasta 50 definiciones de lote y 500 definiciones nuevas/modificadas por propuesta. El SQL de una propuesta admite 500.000 caracteres. Las dependencias, tipos, referencias y claves protegidas siguen vigentes; no hay `JOIN`, servidor SQL, JavaScript generado ni ejecución con la app cerrada.

Las pruebas automatizadas usan registros ficticios y no sustituyen la prueba con NVDA/Ferda y con los dispositivos de Katherine. Esta entrega sigue siendo candidata de prueba; el contrato documentado del motor no es una garantía de ausencia de errores.


## Referencias públicas y campos nuevos

El SQL generado para un registro utiliza su KathWare ID. Las secciones y asociaciones admiten el código PL existente o un nombre visible no ambiguo; los campos generados aparecen con su código CA o etiqueta. La resolución conserva los UID del almacenamiento sin mostrarlos. Los textos que coinciden con un código público siguen siendo textos en títulos, descripciones y valores literales; solo las referencias tipadas se convierten al guardarse.

Un campo nuevo usa **Texto** de forma predeterminada y se asocia a la sección activa. Un campo de catálogo sin asociación se identifica como **Sin secciones asociadas (campo de catálogo)**. El SQL generado para él presenta tipo, etiqueta, opciones y asociaciones; no exige modificar `key`, `catalogUid` ni un objeto `definition`. Las formas estructuradas históricas siguen admitidas por compatibilidad, con validación y protección de identidades; no son la interfaz recomendada.

El diagnóstico usa una vista técnica de solo lectura en Configuración, con códigos DB. Sus informes no son instrucciones SQL ejecutables ni forman otra colección de datos de negocio. [Detalles y exportación Debug](Diagnostics.md).
