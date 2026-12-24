-- Revisión 28 o posterior. Todas las secciones, no sus elementos.
-- Validar, revisar el resumen y aprobar antes de aplicar.
SELECT * FROM TYPE 'template' LIMIT 100;
BULK UPDATE FROM TYPE 'template'
  SET ("title" = REMOVE_SUFFIX("title", ' (Copia)', FALSE));
