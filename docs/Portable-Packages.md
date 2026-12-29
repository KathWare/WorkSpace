# Backups y reglas en formato WorkSpace

La app conserva el backup JSON anterior y agrega `.kwbackup` para una base portable y `.kwrules` para reglas con sus dependencias. El motor sigue trabajando en IndexedDB mediante su modelo y SQL; el paquete es un formato de intercambio, no otra base activa. No hay que editar su contenido para usarlo.

## Elegir el formato

En **Configuración → Backup JSON e intercambio → Formato de backups y paquetes de reglas**, elegí JSON compatible o WorkSpace y pulsá **Guardar configuración**. Se aplica al backup local y a Dropbox. El destino de Sincronizar continúa en Sincronización: Local, Dropbox o Ambos.

Cada formato recuerda su archivo local por separado cuando el navegador permite conservar la autorización. Volver a JSON recupera su destino anterior. La fecha cambia después de una escritura confirmada; cancelar conserva destino y fecha. Los selectores nativos continúan siendo manuales. La configuración de formato y sus claves pertenecen al dispositivo y no se exportan.

En Dropbox el JSON usa `/workspace-backup.json` y el paquete usa `/workspace-backup.kwbackup`, con revisiones y copias comunes separadas. Cambiar de formato conserva el archivo remoto anterior. Los cambios compatibles del mismo formato siguen combinándose y los conflictos reales se revisan antes de reemplazar. Para usar un formato en varios dispositivos, elegilo en cada uno; no se convierte silenciosamente el otro archivo.

## Cifrado opcional

Para WorkSpace podés activar el cifrado y generar una clave de recuperación. Copiala y conservála para abrir los paquetes en otro dispositivo. **Guardar configuración** aplica la clave al formato activo; generar otra clave en el formulario no cambia por sí solo los backups existentes. Se puede recordar mediante el almacén del dispositivo, separada de los datos y de las claves de IA.

La identificación pública de la app reconoce el formato y no constituye una clave secreta. Cada instalación necesita la clave de recuperación del paquete. Si no se conserva esa clave, la identificación de WorkSpace no recupera un archivo cifrado.

Para revisar un archivo con otra clave, ingresala y elegí **Usar clave para abrir paquetes en esta sesión**. Esto no cambia la clave del backup activo ni la usada para sincronizar. Abrir o descifrar todavía no importa: primero aparece la revisión normal de datos e identidades.

El formato utiliza AES-GCM mediante Web Crypto, con clave aleatoria de 32 bytes y nonce nuevo de 12 bytes por escritura; autentica la cabecera de formato/tipo/compresión. Se rechaza un paquete dañado o una clave incorrecta sin importar datos. La implementación usa las primitivas establecidas del navegador; no usa un algoritmo criptográfico propio ni la identificación pública como contraseña.

## Reglas y compatibilidad

Los paquetes de reglas conservan el contrato existente de `wsRuleExport`: reglas seleccionadas/todas y sus dependencias. La estructura de secciones y campos debe existir compatible en el destino; para trasladar toda la base usá un backup completo. Las claves y conexiones nunca viajan en esos paquetes.

La acción **Revisar e importar un backup o paquete de reglas** acepta `.kwbackup`, `.kwrules` y JSON. La exportación **JSON compatible sin cifrar** está identificada como tal. El JSON antiguo sigue abriéndose por los recorridos anteriores; no se le impone el límite nuevo del contenedor.

## Especificación versionada

```text
KWSPACE/1|backup-o-rules|gzip-o-identity|aes-gcm-o-none|nonce-base64
contenido-base64
```

Los valores concretos de tipo son `backup` o `rules`, compresión `gzip` o `identity`, y protección `aes-gcm` o `none`. El contenido serializado interno conserva los esquemas de compatibilidad; puede comprimirse con gzip y cifrarse. No es un JSON renombrado: la cabecera y el contenedor se interpretan y verifican antes de la revisión de importación. El tamaño máximo descomprimido propio es 50 MiB. El soporte de compresión y cifrado requiere un WebView/navegador con esas APIs; una función ausente produce un error, nunca una copia supuestamente cifrada en texto claro.

Los formatos desconocidos se rechazan; las versiones futuras deberán incluir migración y pruebas de lectura anteriores. Las pruebas actuales comprueban apertura en otro dispositivo con clave, error sin escrituras, exportación sin secretos, guardado/cancelación, revisión Dropbox y destinos locales separados.
