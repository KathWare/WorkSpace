-- KWComment Ejemplo ficticio de SQL aplicable: modifica solo la descripción de una regla existente.
-- KWComment Reemplazá RE-000001 por un código real autorizado; la validación debe mostrar un único cambio.
BULK UPDATE FROM TYPE 'rule'
  SET ("description" = 'Enlace de incidencias revisado')
  WHERE ("recordCode" = 'RE-000001');
-- KWComment Una explicación en lenguaje natural sin SQL no contiene una instrucción que validar.
