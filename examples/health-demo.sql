-- KWComment WS:MODULO healthDemo — Modelo de evaluación del motor con datos enteramente ficticios. No instala una app clínica ni configura recordatorios reales.

INSERT INTO TYPE 'template' SET ("title" = 'Planes ficticios', "templateId" = 'demo-regimens', "fields" = ARRAY[JSON_OBJECT('key', 'title', 'label', 'Título', 'type', 'text', 'required', TRUE), JSON_OBJECT('key', 'regimenKey', 'label', 'Referencia del plan', 'type', 'text'), JSON_OBJECT('key', 'amount', 'label', 'Cantidad', 'type', 'number'), JSON_OBJECT('key', 'unit', 'label', 'Unidad', 'type', 'text'), JSON_OBJECT('key', 'days', 'label', 'Días', 'type', 'multiselect', 'options', ARRAY['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']), JSON_OBJECT('key', 'times', 'label', 'Horarios', 'type', 'json'), JSON_OBJECT('key', 'timeZone', 'label', 'Zona horaria', 'type', 'text')]);

INSERT INTO TYPE 'template' SET ("title" = 'Eventos ficticios', "templateId" = 'demo-occurrences', "fields" = ARRAY[JSON_OBJECT('key', 'title', 'label', 'Título', 'type', 'text', 'required', TRUE), JSON_OBJECT('key', 'regimenKey', 'label', 'Referencia del plan', 'type', 'text'), JSON_OBJECT('key', 'occurrenceKey', 'label', 'Referencia del evento', 'type', 'text'), JSON_OBJECT('key', 'scheduledAt', 'label', 'Fecha programada', 'type', 'datetime'), JSON_OBJECT('key', 'actualAt', 'label', 'Fecha registrada', 'type', 'datetime'), JSON_OBJECT('key', 'status', 'label', 'Estado', 'type', 'classification', 'options', ARRAY['pendiente', 'confirmado', 'omitido']), JSON_OBJECT('key', 'amount', 'label', 'Cantidad', 'type', 'number')]);

INSERT INTO TYPE 'template' SET ("title" = 'Mediciones ficticias', "templateId" = 'demo-measurements', "fields" = ARRAY[JSON_OBJECT('key', 'title', 'label', 'Título', 'type', 'text', 'required', TRUE), JSON_OBJECT('key', 'observedAt', 'label', 'Fecha de medición', 'type', 'datetime'), JSON_OBJECT('key', 'indicator', 'label', 'Indicador', 'type', 'text'), JSON_OBJECT('key', 'value', 'label', 'Valor', 'type', 'number'), JSON_OBJECT('key', 'unit', 'label', 'Unidad', 'type', 'text')]);

INSERT INTO TYPE 'template' SET ("title" = 'Movimientos ficticios', "templateId" = 'demo-stock', "fields" = ARRAY[JSON_OBJECT('key', 'title', 'label', 'Título', 'type', 'text', 'required', TRUE), JSON_OBJECT('key', 'regimenKey', 'label', 'Referencia del plan', 'type', 'text'), JSON_OBJECT('key', 'occurrenceKey', 'label', 'Referencia del evento', 'type', 'text'), JSON_OBJECT('key', 'delta', 'label', 'Movimiento', 'type', 'number'), JSON_OBJECT('key', 'at', 'label', 'Fecha', 'type', 'datetime')]);

INSERT INTO TYPE 'template' SET ("title" = 'Cuestionarios ficticios', "templateId" = 'demo-questionnaires', "fields" = ARRAY[JSON_OBJECT('key', 'title', 'label', 'Título', 'type', 'text', 'required', TRUE), JSON_OBJECT('key', 'formVersion', 'label', 'Versión del formulario', 'type', 'text'), JSON_OBJECT('key', 'period', 'label', 'Período', 'type', 'text'), JSON_OBJECT('key', 'answers', 'label', 'Respuestas', 'type', 'json'), JSON_OBJECT('key', 'score', 'label', 'Resultado de ejemplo', 'type', 'number')]);

INSERT INTO TYPE 'template' SET ("title" = 'Actividad ficticia', "templateId" = 'demo-activity', "fields" = ARRAY[JSON_OBJECT('key', 'title', 'label', 'Título', 'type', 'text', 'required', TRUE), JSON_OBJECT('key', 'day', 'label', 'Día', 'type', 'date'), JSON_OBJECT('key', 'kind', 'label', 'Tipo de actividad', 'type', 'text'), JSON_OBJECT('key', 'value', 'label', 'Valor', 'type', 'number'), JSON_OBJECT('key', 'unit', 'label', 'Unidad', 'type', 'text')]);

INSERT INTO TEMPLATE 'demo-regimens' SET ("title" = 'Plan de ejemplo A', "regimenKey" = 'DEMO-A', "amount" = 1, "unit" = 'unidad ficticia', "days" = ARRAY['lunes', 'viernes'], "times" = ARRAY['09:00', '18:00'], "timeZone" = 'America/Argentina/Buenos_Aires');

INSERT INTO TEMPLATE 'demo-occurrences' SET ("title" = 'Evento de ejemplo A', "regimenKey" = 'DEMO-A', "occurrenceKey" = 'DEMO-A/2026-12-01/09:00', "scheduledAt" = '2026-12-01T09:00:00-03:00', "actualAt" = '2026-12-01T09:05:00-03:00', "status" = 'confirmado', "amount" = 1);

INSERT INTO TEMPLATE 'demo-occurrences' SET ("title" = 'Evento de ejemplo B', "regimenKey" = 'DEMO-A', "occurrenceKey" = 'DEMO-A/2026-12-01/18:00', "scheduledAt" = '2026-12-01T18:00:00-03:00', "status" = 'omitido', "amount" = 1);

INSERT INTO TEMPLATE 'demo-measurements' SET ("title" = 'Lectura de ejemplo A', "observedAt" = '2026-12-01T10:00:00-03:00', "indicator" = 'Indicador sintético', "value" = 12, "unit" = 'unidad ficticia');

INSERT INTO TEMPLATE 'demo-measurements' SET ("title" = 'Lectura de ejemplo B', "observedAt" = '2026-12-02T10:00:00-03:00', "indicator" = 'Indicador sintético', "value" = 14, "unit" = 'unidad ficticia');

INSERT INTO TEMPLATE 'demo-stock' SET ("title" = 'Entrada ficticia', "regimenKey" = 'DEMO-A', "delta" = 10, "at" = '2026-12-01T08:00:00-03:00');

INSERT INTO TEMPLATE 'demo-stock' SET ("title" = 'Salida ficticia', "regimenKey" = 'DEMO-A', "occurrenceKey" = 'DEMO-A/2026-12-01/09:00', "delta" = -1, "at" = '2026-12-01T09:05:00-03:00');

INSERT INTO TEMPLATE 'demo-questionnaires' SET ("title" = 'Encuesta ficticia', "formVersion" = 'demo-form/1', "period" = '2026-12', "answers" = JSON_OBJECT('pregunta_1', 2, 'pregunta_2', 3), "score" = 5);

INSERT INTO TEMPLATE 'demo-activity' SET ("title" = 'Actividad ficticia', "day" = '2026-12-01', "kind" = 'Ejemplo', "value" = 20, "unit" = 'unidad ficticia');
