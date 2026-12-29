# APIs y conexiones de WorkSpace

Las conexiones se administran en Configuración y se conservan con Guardar configuración, sin una contraseña adicional. La identificación pública Dropbox viene incluida en la distribución; las claves personales de IA se guardan en el dispositivo. No forman parte del backup ni se envían como contexto al asistente.

## Google Gemini

1. Abrí [Google AI Studio → API Keys](https://aistudio.google.com/api-keys) e iniciá sesión con tu cuenta Google.
2. Elegí un proyecto disponible o crealo desde AI Studio. Si ya tenés proyectos, puede ser necesario importarlos.
3. Usá Create API key y copiá la clave.
4. En WorkSpace, abrí Configuración → APIs de IA, seleccioná Google Gemini y pegala en Clave de API propia.
5. Pulsá Guardar configuración y probá una consulta con datos ficticios.

Revisá el uso y la facturación en AI Studio. La cuota y los modelos dependen del proyecto. Una clave nueva puede tardar aproximadamente un minuto en activarse. [Guía oficial de claves](https://aistudio.google.com/docs/api-key).

## OpenAI, proveedor de ChatGPT

1. Entrá en [OpenAI Platform](https://platform.openai.com/) y seleccioná tu organización y proyecto.
2. Abrí [API Keys](https://platform.openai.com/api-keys), creá una clave secreta para ese proyecto y copiala al crearla.
3. Comprobá los créditos o el método de pago de la organización en la [configuración de facturación](https://platform.openai.com/settings/organization/billing/overview).
4. En Configuración → APIs de IA de WorkSpace, elegí OpenAI, pegá la clave y pulsá Guardar configuración.
5. Probá una consulta pequeña, revisando antes su contexto.

ChatGPT y la API tienen facturación separada; una suscripción a ChatGPT no equivale a saldo disponible para estas solicitudes. WorkSpace usa la API de OpenAI, no inicia sesión en la interfaz de ChatGPT.

[Inicio oficial de la API](https://developers.openai.com/api/docs/quickstart) · [Facturación de ChatGPT y API](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform).

## Dropbox: usar WorkSpace

La app ya incluye su identificación pública. Abrí Configuración → Sincronización → Configurar Dropbox, pulsá Conectar cuenta de Dropbox, autorizá tu cuenta, pegá el código recibido y pulsá Guardar configuración. La autorización se recuerda en cada dispositivo y puede renovarse sin pedir otro código en cada guardado.

## Dropbox: registrar una distribución propia

Esta sección es para quien desarrolla o distribuye su propia app:

1. Abrí [Dropbox App Console](https://www.dropbox.com/developers/apps) y elegí Create app.
2. Creá una aplicación con acceso Scoped y App folder para su propia carpeta. Elegí un nombre para tu distribución.
3. En Permissions, habilitá files.content.read y files.content.write y pulsá Submit al pie de la pestaña.
4. En Settings, obtené el App key público. Incorporalo a tu distribución o, con Modo desarrollador habilitado en WorkSpace, configurá la identificación pública Dropbox y guardá la configuración.
5. Autorizá la cuenta desde la app. Después de ampliar permisos, cada dispositivo debe autorizar una vez de nuevo.

El flujo actual utiliza código de autorización con PKCE y acceso renovable. No requiere incluir un App secret en el HTML. No se pide a las personas que usan la distribución oficial que registren otra app. Usar otra identificación crea otro vínculo con su carpeta de aplicación; conservá la existente al actualizar una distribución ya instalada.

| Permiso | Uso |
| --- | --- |
| files.content.read | Descargar y comparar el backup, también por enlace temporal oficial. |
| files.content.write | Crear y actualizar el backup con control de revisión. |

[OAuth y registro oficial](https://docs.dropboxapi.com/dropbox-api/docs/oauth) · [Descarga](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/download) · [Subida](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/upload).

## Guardado y problemas habituales

Guardar configuración conserva las claves de IA y la conexión Dropbox mediante los almacenes del dispositivo. Podés olvidar una clave desde Administrar claves en este dispositivo. No se agrega una contraseña de bóveda. Cambiar de perfil de navegador, borrar los datos de la app o usar otra instalación puede requerir volver a configurar la conexión.

| Situación | Qué revisar |
| --- | --- |
| IA sin clave | Elegí el proveedor correcto y guardá su clave en APIs de IA. |
| Modelo no disponible o cuota agotada | Revisá el proyecto, modelo, créditos y cuota en el proveedor. |
| Dropbox no permite leer o escribir | Comprobá los permisos de la app registrada y volvé a autorizar la cuenta después de ampliarlos. |
| Dropbox HTTP 400 | Leé la causa reconocida y referencia; 400 no significa siempre error de formato. |
| Cambios incompatibles | Revisá la copia remota desde Opciones de sincronización antes de elegir cómo combinarlas. |

## Próximos proveedores de archivos

OneDrive y Google Drive están planificados. Tendrán sus conexiones en Configuración y conservarán las mismas reglas de revisión y protección de datos. No se presentan como disponibles ni se pide configurar claves de esas APIs en esta entrega.
