-- KWComment WS:EJEMPLO KSQL: estructura ficticia, sin datos personales ni reglas preactivadas.
-- KWComment Prepará, revisá las diferencias y aprobá; pegar este ejemplo no guarda nada por sí solo.
INSERT INTO TYPE 'template' SET (
  "title" = 'Notas KSQL de ejemplo', "templateId" = 'ksql-example'
);
INSERT INTO TYPE 'field' SET (
  "title" = 'Cantidad', "key" = 'quantity', "valueType" = 'number',
  "templateIds" = ARRAY['ksql-example']
);
INSERT INTO TYPE 'element' IN TEMPLATE 'ksql-example' SET (
  "title" = 'Registro de prueba', "description" = 'Ejemplo local', "quantity" = 0
);
-- KWComment Después de aplicar, consultá por separado para leer la base confirmada.
-- KWComment SELECT * FROM TEMPLATE 'ksql-example' LIMIT 100;
-- KWComment Para eliminar la sección, mové primero sus elementos; no se eliminan dependencias en cascada.
