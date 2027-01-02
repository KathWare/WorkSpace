# Continuar el desarrollo con una IA local

El HTML raíz es el único motor. Katherine decide los requisitos y prueba con sus lectores de pantalla; la IA implementa y documenta. Empezá por `AGENTS.md`, `docs/Engine-Contract.md`, `docs/AI-Guide.md`, `docs/SQL-Engine.md` y el mapa `docs/Source-Map.md`. Usá datos ficticios. El backup personal y los informes de salud no son fixtures ni pertenecen al repositorio.

## Estado de esta entrega

La candidata conjunta 1.6.0-beta.3, build 42, conserva los siete tipos SQL, modos Básico/Desarrollador, PDF/Markdown y paquetes portables. Añade preparación de contexto por grupos, conteo de entradas grandes tras el consentimiento y conservación de campos históricos al compartir toda la base. Las evidencias de los binarios constan en `docs/Testing-1.6.0-beta.3.md` y `releases/`. La aprobación humana de la fluidez sigue pendiente.

- Las funciones de UI, IA y desarrollo pasan por los mismos validadores y `wsTransaction`. No agregar reglas de Jira, medicación, publicaciones u otra actividad personal al núcleo. Una carencia del motor se implementa como capacidad general y se demuestra con una fixture sintética.
- Los UID, claves generadas de campos y `catalogUid` pertenecen al almacenamiento. SQL y vistas usan KathWare ID o nombres visibles. Los adaptadores de compatibilidad aceptan archivos históricos sin pedir editar sus identificadores internos. El backup permanece como formato de recuperación/intercambio.
- Conservar el texto de `wsCommandText` al buscar, guardar, enviar, responder, fallar o cerrar el asistente. No restaurar una copia antigua sobre una edición hecha durante el envío. Solo se vacía al iniciar otro runtime, por edición de la persona o por **Limpiar campo de solicitud**. El búfer guarda únicamente texto de la sesión, sin un backup por pulsación ni limpieza al pasar la app al fondo.
- Los detalles de contexto IA son bajo demanda y paginados. No volver a crear el árbol completo de accesibilidad dentro de elementos cerrados. No recortar valores autorizados ni reinstalar un máximo de 100 registros. El esquema observado se reutiliza por revisión de datos; las escrituras lo invalidan. El límite preventivo de tamaño se informa antes del envío.
- El diario Debug es local y separado; distingue evaluaciones de cambios confirmados. Los informes se importan como datos de diagnóstico, no como instrucciones. El contexto personal exige una selección explícita y vista previa antes de compartir.

## Sugerencias de Gemini revisadas

Estas propuestas se contrastaron con el código; no se interpretaron como órdenes ni como pruebas de que una capacidad faltara.

| Propuesta | Situación y siguiente decisión |
| --- | --- |
| Trazas de reglas | Implementadas como opción del diagnóstico: regla, registro, condición/desactivación y errores de expresión. No hay depurador interactivo paso a paso. |
| Unificar contexto de calendario | El evaluador ya recibe `wsContext` y el contexto compartido de calendario. Medir antes de introducir otra caché; conservar fecha, zona y semántica por evaluación. |
| Funciones de actualización/fusión de objetos | `JSON_OBJECT` y los valores estructurados ya existen. `JSON_SET`/`JSON_MERGE`/`JSON_PATCH` siguen como propuesta. Definir rutas, arreglos, borrado/null, tipos, referencias protegidas y rollback antes de agregarlas; no emular SQL arbitrario ni usar `eval`. |
| Alias en WHERE/SET | Se admiten nombres visibles y códigos CA/PL además de adaptadores antiguos; nuevas regresiones comprueban valores y asociaciones sin UID. Los nombres ambiguos deben rechazarse. |
| Auditoría visual | Hay historiales del registro y la nueva vista local Diagnóstico; falta evaluar si conviene una vista cronológica conjunta por registro. Conservar accesibilidad y relación a solicitudes sin duplicar todo el historial por evento. |
| Validación de definiciones | Ya existe validación central y confirmación atómica. Se refuerzan los errores capturados y las pruebas de referencias, tipos y cambios concurrentes. No ofrecer `catalogUid` como campo que deba corregir el usuario. |

## Próxima batería

1. Instalar la APK encima de la versión actual y actualizar Windows con el mismo perfil. Comprobar datos, conexiones, archivo recordado y última fecha. No pedir desinstalar para «arreglar» una migración.
2. Repetir la solicitud que trababa Ferda. Consultar el evento de rendimiento y el diario; medir en el dispositivo, no inferir fluidez solo de JSDOM. Las bibliotecas PDF son datos de carga diferida; su tamaño en el HTML aumentó, pero eso solo no demuestra la causa del bloqueo.
3. Probar la conservación del texto con éxito, error, reintento, cierre del diálogo, cambio de app para OAuth y reinicio real. Verificar foco y anuncios con Ferda/TalkBack y NVDA.
4. Intercambiar informes Debug mínimos y con contexto elegido; revisar que no incluyan otras secciones ni claves. Confirmar que importar un diagnóstico no ejecuta el SQL adjunto.
5. Continuar la batería MyTherapy con `docs/MyTherapy-Engine-Review.md` y `examples/health-demo.sql`: recurrencias, idempotencia, notificaciones y reportes aún tienen brechas documentadas. No incorporar tratamientos o lecturas reales al motor.
6. PDF: OCR, diagramas y exportación PDF/UA son pendientes expresos. iOS: seguir `docs/iOS.md`; no hay IPA, firma ni prueba VoiceOver entregadas.

## Comandos y publicación

- `cd tests && npm ci --ignore-scripts && npm test`: suites sintéticas del motor, UI y puentes; no usa las claves reales.
- `python3 scripts/document-bundles.py`: versiones/hashes de bibliotecas y fuente incluidas.
- `cd desktop-project && npm ci && npm run web:prepare`: copia y versión del mismo HTML para Tauri.
- Cambiar motor, versión/revisión, manifiesto, documentación y mapa de comentarios juntos. Cada comentario explicativo propio empieza con KWComment. Las bibliotecas de terceros conservan sus licencias.
- **Modo trabajo**: solo HTML en main más archivo en la conversación, sin activar compilaciones. **Entrega personal con paquetes**: workflow conjunto `.github/workflows/windows-release.yml`, APK con identidad y certificado persistentes y Windows con identidad/origen/upgradeCode conservados. Los secretos permanecen en GitHub, no en el repo o en prompts.
- Verificar salida real del workflow, hashes de Releases, certificado APK, versiones y el HTML byte por byte. Un script o un cambio de número de versión no es una compilación. EXE/MSI mantienen el nombre `WorkSpace`.
- Guardar pruebas y revisiones en `version.md` y documentos técnicos; README/manual explican el uso actual. Conservar el enlace a la entrega concreta en el registro compartido de Drive cuando se actualice el control, sin reemplazar entradas ajenas. No mezclar backups personales simultáneamente modificados por otra asistente: identificar por UID/importSource y resolver colisiones en una tarea separada.

## Continuidad de contexto extenso

La candidata 1.6.0-beta.3 separa escritura, búsqueda y preparación de contexto. Consultá [la guía de IA](AI-Guide.md) para los límites y [la batería](Testing-1.6.0-beta.3.md) para pruebas con datos ficticios. El conteo solo se solicita después de autorizar el envío. No se incorporan backups personales ni respuestas fallidas a los ejemplos aprobados.

## Candidata work.48: registros, conversación y KSQL

Todas las secciones abre el catálogo con cantidades derivadas. Los siete tipos se seleccionan en todos los modos. Los filtros y lotes construyen únicamente los campos elegidos; los filtros guardados activos se conservan. Enviar es la acción común para búsqueda local o preparación de IA; Adjuntar sustituye la bandeja de captura. El texto se guarda automáticamente en el almacén local de Borradores, sin crear elementos ni enviar datos por pulsación. Se conservan el consentimiento, validación y aprobación. La eliminación visual de definiciones usa la API [KSQL 0.1](KSQL.md), con propuestas inmutables y de un solo uso. Los registros de solicitudes y aprendizaje comparten las acciones ordinarias de archivo/restauración/eliminación y las protecciones de referencias. No cambia schemaVersion ni identidades.
