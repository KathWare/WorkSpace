# KSQL 0.1: primera interfaz del motor

KSQL empieza como una API desacoplada de los controles visuales sobre el motor existente. `src/ksql-core.js` recibe cuatro adaptadores: `parse`, `prepare`, `apply` y `schema`. No abre otra base ni implementa otro dialecto, no ejecuta JavaScript de una respuesta y conserva WorkSpace SQL como sintaxis compatible. `scripts/bundle-modules.py` integra las fuentes legibles en el único HTML autónomo. Android y Windows copian ese mismo archivo.

| API | Resultado |
| --- | --- |
| `KSQL.schema()` | Siete tipos y propiedades editables; sin datos del usuario. |
| `KSQL.parse(sql)` | Plan declarativo, sin escrituras. |
| `await KSQL.query(sql)` | Resultados de lectura; rechaza instrucciones de escritura. |
| `await KSQL.prepare(sql)` | Propuesta pública inmutable con cambios/resultados; el estado completo queda privado. |
| `await KSQL.apply(ticket, {approved: true})` | Confirma una propuesta de esa instancia una sola vez. Comprueba concurrencia en la transacción IndexedDB. |
| `KSQL.discard(ticket)` | Invalida una propuesta pendiente sin escribir. |

Las propuestas no son serializables para aplicarlas en otra sesión: hay que prepararlas nuevamente sobre la base vigente. Una consulta sin cambios no puede aplicarse. Una aplicación fallida invalida su propuesta. El booleano de aprobación es un contrato de uso para el integrador, no una barrera de seguridad contra código que ya se ejecute en el dispositivo.

```js
// KWComment Ejemplo de desarrollo: preparar y revisar; la UI obtiene la aprobación de la persona.
const ticket = await KSQL.prepare("INSERT INTO TYPE 'template' SET (\"title\" = 'Notas de ejemplo');");
console.table(ticket.changes);
// KWComment Solo después de la aprobación explícita en el producto.
await KSQL.apply(ticket, {approved: true});
```

```sql
-- KWComment Estos ejemplos se prueban sobre una sección ficticia creada por la persona.
SELECT * FROM TYPE 'template' LIMIT 100;
SELECT * FROM TEMPLATE 'Notas de ejemplo' LIMIT 100;
```

La eliminación visual de secciones, campos, clasificaciones, reglas y tipos utiliza ya KSQL para preparar y confirmar el mismo DELETE RECORD. Una sección con elementos activos o archivados se rechaza; las referencias estructurales muestran nombres visibles y se resuelven antes de borrar. No hay eliminación en cascada, ampliación del alcance por IA ni cambio de identidades.

Próximos pasos: extraer el analizador, adaptadores de registros y validadores a módulos portables; reemplazar progresivamente los recorridos históricos del editor por esta interfaz; definir persistencias adicionales con las mismas pruebas atómicas. Esta versión no declara que toda la app haya sido reescrita en KSQL ni ofrece un servidor SQL completo.
