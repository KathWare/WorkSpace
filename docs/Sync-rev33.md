# Sincronización de WorkSpace 33

28/12/2026. Corrige los recorridos de guardado de las revisiones 29–32 sin cambiar identidades, datos ni formato de backup. Las mejoras de IA y los comentarios KWComment se conservan.

## Un solo botón

El botón principal siempre se llama **Sincronizar**. En **Configuración → Sincronización** se elige el destino:

| Destino | Resultado del botón |
| --- | --- |
| Local (archivo JSON) | Guarda el backup completo en el archivo elegido. Reutiliza el destino recordado y su permiso cuando el navegador lo permite. |
| Dropbox | Envía el backup completo a Dropbox, sin generar un archivo de backup local. |
| Local y Dropbox | Intenta ambos guardados y comunica por separado éxito, cancelación o error de cada uno. |

La base interna de trabajo se conserva en el dispositivo en las tres modalidades. Elegir Dropbox solo se refiere al destino del archivo de backup; no convierte WorkSpace en un cliente que requiere conexión permanente ni elimina IndexedDB.

El destino y la opción **Sincronizar automáticamente mientras la app esté abierta** se recuerdan por dispositivo, fuera del backup portable. Los modos anteriores manual/auto migran a Dropbox y conservan su automatización, porque ese era su comportamiento real: no generaban un JSON local automáticamente. El modo anterior local se conserva. Los perfiles Básico/Enterprise y las herramientas visuales/SQL son independientes.

Las opciones de Dropbox, revisión de conflictos, automatización y archivo local están en Configuración. El botón local adicional de esa sección permite guardar un JSON explícito sin cambiar el destino habitual.

## Estado accesible y fechas

Junto al botón principal queda una región de estado con aria-live y aria-atomic. Informa progreso, cambios pendientes, cancelaciones, conflictos, éxito parcial y errores sin mover el foco. Muestra las fechas del último guardado local y del último guardado Dropbox confirmados; el último resultado se conserva al reabrir. Una descarga preparada no se informa como archivo escrito en disco. Cancelar o fallar no actualiza la fecha de éxito.

El automático local reutiliza únicamente un archivo con permiso ya concedido. Nunca solicita un archivo ni un permiso nuevo en segundo plano. En Android y Windows, el selector nativo se abre al pulsar Sincronizar; el automático puede guardar Dropbox y mantener pendiente el JSON local. Los cambios concurrentes durante una escritura permanecen pendientes. No hay guardado con la aplicación cerrada.

## Dropbox: descarga y revisión

La descarga usa el endpoint oficial files/download con GET, argumentos en Dropbox-API-Arg, sin cuerpo y sin Content-Type de subida. Evita el POST vacío cuyo tratamiento puede variar entre clientes. Se desactiva la caché y se exige la revisión devuelta en Dropbox-API-Result antes de permitir un reemplazo. No se añaden credenciales a la URL.

Un HTTP 400 muestra el código y, si existe, el identificador de petición de Dropbox. No se expone el cuerpo de la petición ni tokens. La causa precisa de un 400 en un dispositivo real requiere su referencia; las pruebas sintéticas verifican el formato nuevo, no afirman haber conectado la cuenta de Katherine.

**Hay otra versión en Dropbox** sigue bloqueando la subida para conservar cambios de otros dispositivos. En Configuración → Sincronización → Opciones de sincronización, **Descargar y revisar backup de Dropbox** ofrece:

1. Combinar o restaurar mediante el importador visual. La revisión se vincula automáticamente después de confirmar una importación exitosa.
2. Conservar la copia local y reemplazar la revisión descargada, marcando su casilla de revisión y pulsando el botón correspondiente.

En ambos casos, la siguiente subida usa update con la revisión exacta revisada, nunca overwrite sin condición. Si otro dispositivo cambia el archivo mientras se lo revisa, Dropbox vuelve a bloquear la escritura. Revisar, cancelar o fallar no vincula una revisión. El conflicto se recuerda por cuenta también al reabrir y detiene los reintentos automáticos. No hay fusión silenciosa.

## Distribución Windows

La candidata de GitHub Releases se llama **WorkSpace**. Sus archivos Windows tienen nombres constantes **WorkSpace.exe** y **WorkSpace.msi**; la revisión interna y el tag siguen cambiando para conservar historial y permitir actualizaciones. Android conserva WorkSpace.apk y la misma identidad/firma. Esto permite reemplazar el mismo archivo en Dropbox sin renombrarlo; los enlaces de Dropbox se conservan al reemplazar ese archivo existente, no al eliminarlo y crear otro. Los enlaces GitHub por tag siguen identificando una revisión concreta.

## Referencias

- [Formato oficial de peticiones y respuestas de Dropbox](https://docs.dropboxapi.com/dropbox-api/docs/technical-reference/request-response-formats).
- [Descarga y metadatos de revisión](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/download).
- [Subida y control de revisión](https://docs.dropboxapi.com/dropbox-api/api-reference/user-endpoints/files/upload).
- [Pruebas y compilaciones de la revisión 33](Testing-rev33.md).
