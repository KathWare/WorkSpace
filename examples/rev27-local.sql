SELECT * FROM WORKSPACE LIMIT 100;

SELECT * FROM TYPE 'template' LIMIT 100;

SELECT * FROM TEMPLATE 'collection-demo' LIMIT 100;

BULK UPDATE FROM TYPE 'template'
  SET ("title" = REPLACE("title", ' (copia)', ''))
  WHERE (CONTAINS("title", ' (copia)'));
