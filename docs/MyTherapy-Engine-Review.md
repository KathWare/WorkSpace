# Evaluación del motor para un modelo como MyTherapy

Se revisaron diez informes proporcionados para evaluar la estructura de marzo a diciembre de 2026 y se comprobó visualmente el diseño de un informe de nueve páginas. El análisis describe capacidades del motor; no importa historias personales, no prescribe tratamientos y no publica medicamentos, mediciones ni respuestas de una persona. Los ejemplos SQL y pruebas del repositorio son completamente ficticios.

## Qué muestran los informes

El formato distingue planes actualmente programados, elementos a demanda e inactivos; cantidad/unidad, frecuencias por días y horarios, existencias, notas y condiciones asociadas. El informe mensual agrega una grilla diaria de estados por elemento, notas, series temporales con resúmenes estadísticos, estado de ánimo, actividad y cuestionarios con respuestas y resultados a lo largo de varios períodos.

La sección de planes actuales y los eventos del período consultado son conceptos diferentes. Para reproducirlos hace falta conservar versiones del plan: modificar el plan vigente no debe reescribir el pasado. Las grillas usan indicadores visuales; extraer solo el texto de un PDF no recupera todos esos estados. No se deben inventar tomas desde un punto, color o icono omitido en la extracción.

## Capacidades y trabajo pendiente

| Necesidad | Motor actual | Qué falta para una modalidad completa |
| --- | --- | --- |
| Planes, elementos activos/inactivos y a demanda | Secciones, campos tipados, archivado, clasificaciones y referencias configurables mediante SQL o editor visual. | Perfil funcional con formularios y acciones propios; versiones temporales de cada plan. |
| Días, varios horarios y cantidades decimales | Listas, números, fechas y expresiones aritméticas; los valores pueden guardarse sin cambiar el motor. | Planificador de recurrencias: intervalos, fin/inicio, excepciones, zona horaria y horario de verano. |
| Agenda diaria y grilla de estados | Registros de eventos, filtros, agrupaciones y estados ya representables. | Generar ocurrencias sin duplicarlas, distinguir hora prevista/real y acciones de confirmar, posponer, omitir y corregir. |
| Existencias y reposiciones | Un libro de movimientos admite entradas/salidas; SQL suma el saldo por referencia. | Vincular evento/movimiento de forma idempotente, corregir con reversos, controlar unicidad, transiciones y saldo según las reglas del perfil. |
| Mediciones y unidades | Número, fecha/hora, texto/unidad, relaciones y consultas de media, mínimo y máximo. | Catálogo de unidades, compatibilidad de agregaciones, precisión y validaciones del perfil. |
| Síntomas y ánimo | Campos de opción, notas y fecha; se pueden configurar escalas y series. | Formularios y visualización de series accesibles, con tabla equivalente a cada gráfico. |
| Cuestionarios | Valores estructurados editables visualmente; reglas calculan resultados de ejemplo. | Formulario versionado, puntuación y referencias verificadas para cada instrumento, períodos y respuestas incompletas. No inferir resultados clínicos. |
| Actividad | Eventos/valores por día y agregaciones disponibles. | Integración de sensores o Health Connect y controles para no duplicar importaciones. |
| Alarmas | Android programa avisos a partir de fechas; Windows y navegador avisan con la app abierta. | Acciones de notificación, posposición, renovación del horizonte, cambios de zona, reinicio y pruebas de batería/dispositivo; ejecución cerrada en Windows sigue pendiente. |
| Informe mensual | Consultas producen tablas y el editor convierte Markdown a PDF con texto seleccionable. | Diseñador de informes por período, grilla de estados, gráficos/leyendas con alternativa textual, versiones de plan y estructura PDF etiquetada. |
| Portabilidad | JSON anterior y paquetes `.kwbackup`/`.kwrules`, compresión y cifrado opcional. | Resolver conflictos semánticos de un mismo evento confirmado en dos dispositivos; el control de revisión de Dropbox no sustituye esa unicidad. |
| Perfil familiar o colaboración | La base puede representar referencias y categorías de persona. | Identidad, permisos, separación de personas, auditoría y consentimiento compartido. Enterprise se posterga; no simular permisos con un selector local. |

## Prueba reproducible que ya pasa

[health-demo.sql](../examples/health-demo.sql) prepara seis secciones y nueve registros ficticios: planes, eventos, mediciones, movimientos, cuestionarios y actividad. Se valida y aprueba con el mismo editor SQL. No se instala automáticamente, no configura alarmas reales ni contiene datos de los informes.

`tests/health-model.cjs` comprueba creación sin editar el backup, estados agrupados, promedio/mínimo/máximo, saldo calculado desde movimientos y una regla aritmética de dos respuestas ficticias. Prueba el soporte actual de datos y expresiones; no afirma que exista ya un planificador completo o una implementación de MyTherapy.

La siguiente batería debería cubrir idempotencia de eventos, correcciones y reversos de stock, cambios de horario/zona, planes pasados, trabajo sin conexión, dos dispositivos editando la misma ocurrencia, notificaciones con pantalla bloqueada, gráficos y tablas equivalentes, y formularios/cuestionarios versionados.

## Fuentes de funciones públicas

La [descripción oficial de MyTherapy](https://www.mytherapyapp.com/es) documenta recordatorios, registros de tomas, existencias, síntomas e informes. La [ficha publicada por MyTherapy en Google Play](https://play.google.com/store/apps/details?id=eu.smartpatient.mytherapy&hl=es_419) añade Health Connect, perfiles familiares, registros de inyección y resúmenes PDF. Las brechas de WorkSpace de la tabla provienen de revisar su código y ejecutar las pruebas, no de suponer que guardar campos equivale a implementar todas esas funciones.
