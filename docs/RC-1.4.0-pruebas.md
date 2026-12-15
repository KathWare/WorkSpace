# Workspace 1.4.0 RC 1: pruebas antes de publicar

11 de diciembre de 2026. Candidato para probar; todavía no se promovió a estable.

El HTML, el manual incluido, los metadatos de prueba y el paquete portable se identifican como 1.4.0 RC 1. La estructura de los datos y las identidades existentes se conservan.

## Correcciones de esta ronda

- Las notas con un tipo histórico textarea vuelven a respetar su formato Markdown, CSV o JSON en la vista de detalle.
- El campo asociado de una clasificación se presenta como selector y permite revisar la reasignación de valores.
- Las entradas manuales de fecha aceptan fechas reales AAAA-MM-DD y rechazan fechas imposibles y marcas de tiempo.
- La regla manual elegida se ejecuta una sola vez con sus entradas. La preparación del resultado conserva la validación y el historial sin ejecutar de nuevo todas las reglas manuales.
- Las escrituras normalizan las identidades. Abrir registros ya migrados no los reescribe por faltar vínculos opcionales vacíos.

## Validación automática

Las seis suites de `tests` pasaron con Node 24 y fake-indexeddb/jsdom. Cubren arranque, conservación de 104 registros e historiales al reiniciar, formularios tipados, importación y restauración, relaciones, filtros, avisos de vencimiento, lotes y las nuevas reglas manuales.

La suite nueva comprueba que la vista previa no escriba, que dos registros de origen compartan un único registro relacionado, que repetir la regla reutilice ese registro, que cancelar o ingresar una fecha inválida no escriba y que una confirmación obsoleta no sobrescriba una edición posterior. Las pruebas se alinearon con la interfaz tabular y la automatización de ciclos desactivada que ya definía la beta.

```sh
cd tests
npm ci
npm test
```

## Ronda de Kathy

1. Exportar un backup completo de los datos actuales. Abrir el candidato en un perfil de prueba y restaurar una copia del backup.
2. Comparar cantidades, notas, adjuntos o referencias, sesiones de tiempo e historiales. Cerrar y reabrir; comprobar que siguen iguales.
3. Con NVDA, recorrer selector de tipo y plantilla, filtros, tabla, detalle, editor y acciones en lote. Revisar foco al abrir, cancelar y guardar, además de los anuncios de estado.
4. Abrir una nota con enlaces, negrita y tabla Markdown. Comprobar las vistas CSV y JSON y copiar su contenido.
5. Editar una clasificación, retirar una opción y elegir cómo reasignarla. Revisar el resultado y el historial.
6. Ejecutar una regla manual con un número de work item de prueba. Revisar la vista previa, cancelar, volver a ejecutar y confirmar. Repetir el mismo número y verificar que reutiliza el registro relacionado.
7. Probar una fecha válida y una imposible; filtrar vencidas/próximas/sin revisión y comparar con las filas visibles.
8. Aplicar un lote pequeño y revisar `false`, cero, lista vacía y «No cambiar». Confirmar que los campos no elegidos conservan sus valores.
9. Exportar el backup de salida y comprobar que puede restaurarse en otro perfil de prueba.

La activación automática al abrir la aplicación o por fecha sigue pendiente. Este candidato no la habilita. La publicación estable queda para después de esta ronda humana.

## Verificación de la migración del 15/12/2026

Las seis suites originales pasaron después del traslado. También se restauraron los ocho registros ficticios de examples/workspace-demo.json mediante el importador real de la aplicación en jsdom/fake-indexeddb, sin cambios en sus datos. La revisión con NVDA y navegador real sigue pendiente.
