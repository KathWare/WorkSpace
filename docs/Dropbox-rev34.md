# Dropbox y configuración en WorkSpace 34

28/12/2026. Corrige la conexión y los recorridos de la revisión 33. Las pruebas de la 33 verificaban el flujo simulado, pero no demostraban que el rechazo de Dropbox en el dispositivo de Katherine estuviera resuelto. Esta revisión agrega recuperación, comparación de datos y diagnósticos más específicos; la conexión real sigue necesitando su comprobación.

## Conectar y guardar

En Configuración están las conexiones de IA, el proveedor/modelo, la sincronización y Dropbox. **Guardar configuración** conserva las preferencias y las credenciales de esos apartados. Los botones de guardado específicos de la configuración habitual se sustituyen por esa acción. El asistente conserva un acceso a Configuración y puede volver a la solicitud sin descartar su propuesta. Las herramientas anteriores de recuperación con contraseña quedan como opciones avanzadas.

| Dato | Quién lo proporciona | Cómo se conserva |
| --- | --- | --- |
| Identificación pública de WorkSpace ante Dropbox | La distribución de WorkSpace; también está incluida en el HTML autónomo. | Forma parte del código público y de los paquetes. No concede acceso a una cuenta ni es un secreto. |
| Clave de Gemini u OpenAI | Cada persona, para su proveedor de IA opcional. | Guardar configuración la conserva en el almacén seguro del dispositivo. |
| Autorización Dropbox | La persona inicia sesión en Dropbox y autoriza WorkSpace. | Se recuerda el permiso renovable en el dispositivo; WorkSpace no solicita ni almacena la contraseña de la cuenta Dropbox. |

No hace falta crear una aplicación de Dropbox ni copiar su App key para usar la distribución oficial. La identificación incluida es la misma aplicación pública que ya empleaban los paquetes, para conservar la carpeta de datos. Una distribución propia puede configurar otra identificación desde las opciones de desarrollo; las revisiones se separan ahora por cuenta e identificación de app para evitar mezclar sus carpetas.

El HTML de las versiones anteriores no incluía ese identificador, aunque Android sí lo incorporaba durante la compilación. Además, una conexión recuperada podía descartarse por un error temporal de red. La 34 conserva la conexión ante errores temporales y distingue una autorización revocada o un cliente rechazado, que sí requieren una nueva autorización o revisión del registro de la app.

En HTML local y HTTPS se usa un código PKCE, con el enlace visible en Configurar Dropbox; no se supone que la ubicación del HTML sea una dirección de retorno registrada en Dropbox. El código temporal y el verificador PKCE sobreviven a una recarga durante quince minutos en el almacén seguro. En el flujo con código, se pega el código entregado por Dropbox y se pulsa Guardar configuración. El intento temporal se elimina al completarlo. La autorización inicial es necesaria; el guardado cotidiano renueva el acceso sin pedir otra identificación o permiso en cada sincronización.

Las preferencias de destino y automático se aplican al guardar la configuración. La acción es única, pero los almacenes seguros y las preferencias son recursos separados: si una parte falla, se informa el fallo y se permite reintentar conservando los datos ya guardados. Las claves y tokens permanecen fuera de los backups y del contexto enviado a la IA.

## Descarga y rechazo de la conexión

Se conserva la descarga oficial con sus metadatos. Si el cliente rechaza el transporte con HTTP 400 o no expone el metadato de revisión, se solicita un enlace temporal mediante la API oficial. Ese enlace solo se descarga en memoria desde un host HTTPS de Dropbox, sin reenviar el encabezado de autorización ni conservar el enlace en la configuración. No se presenta como un enlace público permanente.

Se distinguen permisos de lectura ausentes, autorización revocada, cliente inválido, archivo ausente, conflicto y fallos temporales. El diagnóstico no muestra tokens ni el cuerpo de la petición. Un cambio de transporte no demuestra por sí solo que la cuenta y los permisos del dispositivo real estén correctos.

## Confirmaciones y cambios de otros dispositivos

Después de una sincronización correcta se recuerda una base común de datos en este dispositivo, fuera del backup portable. Si cambia la revisión remota, se comparan esa base, los datos locales y los remotos:

- Cambios en registros o propiedades distintos pueden combinarse automáticamente y se informa que se integraron datos de Dropbox.
- Cambiar solo la fecha de exportación o la revisión de Dropbox no crea un conflicto. El perfil, modo de desarrollo, apariencia y vista inicial permanecen propios de cada dispositivo durante la sincronización.
- Editar y eliminar el mismo registro, modificar de forma distinta el mismo campo, reutilizar una identidad/código o producir relaciones cíclicas mantiene el conflicto para revisión. No se elige un ganador por la fecha del reloj.
- El historial de IA no se elimina automáticamente por una copia remota que lo omita.
- El primer vínculo de copias distintas sin una base común puede requerir revisión. Esa decisión no se repite en todos los guardados; después se dispone de la base común.

La subida sigue condicionada a la revisión exacta de Dropbox. Antes de aplicar datos recibidos se comprueba dentro de la transacción que los datos locales no cambiaron. Una edición hecha durante la subida se conserva y se recupera en el siguiente intento. No se ejecutan reglas de negocio durante la recepción. La revisión manual continúa disponible para conflictos reales.

## Referencias de producto y API

La guía de Diarium describe seleccionar Dropbox en Ajustes, autorizar la cuenta por dispositivo y sincronizar automáticamente después. La documentación de @Voice describe habilitar la sincronización desde Ajustes, autorizar Dropbox y elegir comportamiento continuo o bajo demanda. Son referencias de experiencia de uso, no una afirmación sobre su código interno. No se identificó con certeza qué producto se nombró como «Easi Recorder»; no se le atribuye una implementación no comprobada.

- [Diarium: guía oficial](https://diariumapp.com/help/en).
- [Diarium: funcionamiento de la sincronización](https://forum.diariumapp.com/d/13-sync/24).
- [@Voice: guía oficial de sincronización](https://www.hyperionics.com/atvoice/sync/index.asp).
- [Dropbox: OAuth y permisos](https://docs.dropboxapi.com/dropbox-api/docs/oauth).
- [Dropbox: enlaces temporales](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/get-temporary-link).
- [Dropbox: formatos de petición](https://docs.dropboxapi.com/dropbox-api/docs/technical-reference/request-response-formats).
- [Pruebas de la revisión 34](Testing-rev34.md).
