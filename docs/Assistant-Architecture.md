# WorkSpace como asistente digital — arquitectura incremental

## Objetivo

WorkSpace conserva una base local accesible, un único motor HTML y SQL declarativo. Las funciones de asistente son opcionales; no requieren un proveedor concreto y no convierten el motor en un intérprete de JavaScript, CSS o comandos arbitrarios. KSQL evoluciona por capacidades documentadas. KARIA coordinará esas capacidades más adelante; el sistema operativo no forma parte de esta etapa.

## Contexto mínimo y ejecución segura

- Preferir consultas y vistas de solo lectura, agregados y campos seleccionados. Los datos completos se solicitan únicamente cuando se necesitan y se autoriza el alcance. La vista no concede permiso de editar un registro.
- Conservar el cuadro de solicitud, las identidades estables, las propuestas SQL revisables, la confirmación explícita y las transacciones. La IA no aplica cambios parciales ni convierte textos de terceros en instrucciones ejecutables.
- Los límites de entrada y salida son distintos y dependen del modelo. Consultar el conteo cuando esté disponible, conservar reserva para la salida y explicar qué se incluyó y qué quedó fuera. Si se divide una consulta grande, los fragmentos son de lectura y el resultado final debe validarse; nunca aplicar mutaciones por fragmentos ni agregar respuestas parciales como ejemplos aprobados.
- Los datos sensibles se conservan localmente por defecto. Las solicitudes a proveedores externos requieren consentimiento. Ningún token de OAuth, clave ni credencial forma parte del contexto o del backup.

## Integraciones por etapas

| Conector | Vía prevista | Alcance inicial |
| --- | --- | --- |
| Dropbox | [OAuth con PKCE](https://developers.dropbox.com/oauth-guide) y API de archivos | Prioridad: robustecer sincronización existente; lectura de archivos que el usuario seleccione explícitamente. |
| Google Drive | [Drive API](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), OAuth `drive.file` cuando corresponda | Elegir archivos; importar datos o sincronizar con revisión de conflictos. |
| Gmail | [Gmail API](https://developers.google.com/workspace/gmail/api/auth/scopes) | Notificaciones/lectura delimitada; borradores y acciones de escritura por separado. Los permisos restringidos pueden requerir verificación. |
| Google Calendar | [Calendar API](https://developers.google.com/workspace/calendar/api/auth) | Eventos y recordatorios; permisos de lectura y escritura separados. |
| OneDrive | [Microsoft Graph](https://learn.microsoft.com/en-us/onedrive/developer/rest-api/concepts/permissions_reference) | Archivos seleccionados o carpeta propia con OAuth delegado. |
| GitHub | [GitHub Apps](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app) | Repositorios y operaciones seleccionados; lectura antes de escritura, sin acceso amplio por defecto. |
| Telegram | [Bot API / TDLib](https://core.telegram.org/api) | Bot optativo y, solo si corresponde, cliente autorizado separado. Respetar [términos API](https://core.telegram.org/api/terms), incluida la restricción de usos de IA. |
| WhatsApp | [Meta Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview) | API Business para número autorizado; contenido personal mediante Compartir cuando el usuario lo elija, no acceso general a historial. |
| IFTTT | [Webhooks](https://help.ifttt.com/hc/en-us/articles/34771177340315-What-are-Webhooks) | Módulo opcional futuro; una ejecución puede consumir créditos. No se activa ni se cambia ningún applet desde WorkSpace. |

Cada adaptador declara capacidades, autorización y estado de conexión. Un conector no hereda autorización de otro. Los almacenes nativos de credenciales deben mantener secretos fuera de la exportación y el código público. Una configuración de prueba no significa que el servicio esté conectado. Las notificaciones, las lecturas paginadas y los archivos de cada conector se incorporan a la bandeja con procedencia, identidad y revisión; los cambios remotos requieren controles de permisos, registro y confirmación. No sincronizar bidireccionalmente por sobreescritura ciega. La documentación de servicios externos no garantiza que sus términos permitan entrenamiento o transferencia a cualquier modelo; cada integración debe cumplir los términos y privacidad aplicables antes de activarla.

## Disponibilidad del asistente

- Empezar por texto, enlaces, archivos y avisos locales. Android ofrece [recepción de contenido compartido](https://developer.android.com/develop/ui/compose/sharing/receive), con confirmación antes del guardado. Verificar con Ferda/TalkBack, NVDA y teclado.
- Las automatizaciones locales pueden funcionar mientras la aplicación está abierta; la ejecución en segundo plano necesita pruebas y mecanismos específicos de la plataforma, como [WorkManager y alarmas](https://developer.android.com/develop/background-work/background-tasks/persistent) de Android. No hacer polling continuo ni ejecutar una IA en bucle. Si el equipo está apagado, solo un servidor autorizado podría ejecutar tareas remotas. La precisión depende del sistema. Mantener ejecución manual y registro de errores.
- Para voz, utilizar interfaces que permitan elegir la voz y activar el micrófono conscientemente. No grabar ni transmitir audio automáticamente. Las plataformas tienen diferentes permisos y soporte; no prometer compatibilidad hasta probarla.
- En la primera etapa se prueban capacidades locales y Dropbox. Los conectores nuevos quedan como pendientes de OAuth, registro de aplicación, permisos, pruebas de intercambio y requisitos de distribución. La versión estable y demo no se promueven hasta resolver fallos SQL básicos y contar con validación de accesibilidad de Katherine.

## Estado de la candidata work.48

La entrada común usa Enviar y un campo Adjuntar; el texto se guarda automáticamente en Borradores. La recepción de texto Android y documentos Dropbox se integra como adjunto, sin otra bandeja de captura. Los siete tipos son accesibles desde el mismo selector visual, con filtros y cambios en lote por campos elegidos. [KSQL 0.1](KSQL.md) ya expone lectura, preparación inmutable y aplicación única por el mismo adaptador SQL/IndexedDB; la eliminación visual de definiciones lo utiliza. No cambia el alcance de los conectores futuros ni se habilita ninguna cuenta nueva.
