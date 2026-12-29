# Dropbox: permisos y diagnóstico en la revisión 35

28/12/2026. Katherine confirmó que el mensaje de revisión distinta seguido de HTTP 400 aparece en la APK Android. La referencia identifica una petición para soporte, pero no permite deducir públicamente el contenido de su respuesta. La causa de esa petición concreta no se declara comprobada. Katherine revisará los permisos en su consola; esta tarea no inicia sesión ni cambia esos permisos en su nombre.

## Qué estaba mal

La revisión 34 llamaba «formato de la solicitud» a cualquier HTTP 400. Dropbox también puede devolver errores de permiso como texto plano; el código intentaba leer solo JSON y descartaba el detalle. Además, si fallaba la descarga alternativa sin un código HTTP propio, podía volver a mostrar únicamente el primer error. Por eso cambiar el transporte no bastaba para diagnosticar el rechazo real.

La revisión 35 reconoce causas conocidas en texto y en JSON. Extrae solo el tipo de error, un permiso de una lista conocida y la referencia. No muestra el cuerpo recibido, tokens ni contenido del backup. Un 400 desconocido se presenta sin atribuirle una causa inventada. Los fallos reconocidos de tipo de contenido y método HTTP se distinguen de los permisos. Si fallan ambas vías de transporte, se informan sus dos resultados en lugar de ocultar el segundo.

## Permisos de la distribución

| Permiso | Operación de WorkSpace |
| --- | --- |
| files.content.read | Descargar y comparar el backup; también obtener un enlace temporal oficial de descarga. |
| files.content.write | Crear y actualizar el backup mediante una revisión condicional. |

Estos son los permisos usados por las operaciones actuales. Quien administra la aplicación registrada los habilita en Dropbox App Console → la app → Permissions y confirma con Submit al pie de esa pestaña. El acceso a metadatos que llega con la descarga no implica que WorkSpace invoque una operación de listado: no se agrega un permiso de listado ni se cambia la carpeta raíz de la aplicación en esta revisión.

Después de habilitar permisos nuevos, cada dispositivo vuelve a autorizar una vez: Configuración → Configurar Dropbox → Conectar cuenta de Dropbox, autorizar en Dropbox, pegar el código y pulsar Guardar configuración. Los tokens anteriores no reciben permisos adicionales solo por marcar las casillas en la consola. El flujo de código PKCE de la 35 solicita explícitamente lectura y escritura; no pide crear otra aplicación, copiar su App key ni introducir la contraseña Dropbox en WorkSpace.

Si Dropbox devuelve una lista de permisos al completar la conexión, se comprueba que incluya ambos. Una respuesta incompleta o sin conexión renovable no sustituye la sesión anterior. Se conserva compatibilidad con respuestas anteriores que no informaban esa lista; el servicio sigue verificando el permiso al usar cada operación.

## Copias, conflictos y fechas

Una revisión Dropbox distinta significa que el archivo debe compararse antes de enviar. Si no se puede descargar, no se conoce aún si sus cambios son compatibles con los locales. La app conserva ambas copias y no fuerza una subida para eliminar el aviso. La base común y la combinación segura de la 34 siguen vigentes.

La fecha de último guardado solo avanza tras una sincronización confirmada. Que siga mostrando el 26/12 no demuestra que se hayan borrado los datos locales: indica que Dropbox todavía no confirmó un guardado posterior. Una falta de permiso no se reintenta mediante un enlace temporal que exige el mismo permiso. Los problemas de transporte sí conservan la alternativa oficial.

## Evidencia y límites

La suite rev35.cjs reproduce respuestas de texto de falta de scope, errores JSON equivalentes, un permiso ausente en la segunda vía, fallos de red, recuperación por transporte alternativo y autorización con permisos incompletos. Comprueba conservación de registros, fecha, sesión recordada y ausencia de credenciales en el diagnóstico. La batería completa y los paquetes se registran en [Testing-rev35.md](Testing-rev35.md).

Una comprobación HTTP sin cuenta ni credenciales reales confirmó que las variantes de descarga GET/POST y el RPC JSON llegan al servicio y reciben invalid_access_token para un token ficticio. Esa prueba verifica la forma de la llamada; no verifica la autorización real de Katherine ni resuelve su petición por referencia. El método GET ya está documentado como válido y no se cambia por suposición.

## Referencias oficiales

- [Descarga: files.content.read](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/download).
- [Enlace temporal: files.content.read](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/get-temporary-link).
- [Subida: files.content.write](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/upload).
- [OAuth, scopes y permisos de aplicación](https://docs.dropboxapi.com/dropbox-api/docs/oauth).
- [Formatos HTTP y soporte GET](https://docs.dropboxapi.com/dropbox-api/docs/technical-reference/request-response-formats).
- [Explicación del soporte Dropbox: permisos nuevos requieren autorización nueva](https://community.dropbox.com/en/discussion/633390/simple-file-name-retrieving-using-javascript).
