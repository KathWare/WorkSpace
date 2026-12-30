# Diagnóstico y paquetes para revisión

El diagnóstico registra en el dispositivo los cambios confirmados en elementos y definiciones, con fecha, versión, origen y valores anteriores/nuevos. Registra las transiciones de estado de sincronización y también errores de JavaScript, validaciones del editor, preparación/aplicación SQL, transacciones rechazadas y solicitudes de IA fallidas. La evaluación de reglas se puede activar por separado; sus trazas son evaluaciones, incluidas simulaciones, y no significan que se haya guardado una modificación.

## Activar y consultar

Entrá en **Configuración → Modo desarrollador → Diagnóstico y registro interno**. El registro de cambios y errores viene activo. Podés activar las trazas de reglas y elegir una retención de entre 100 y 10.000 eventos; el valor inicial es 1.000. Pulsá **Guardar configuración** para guardar estas preferencias del dispositivo. **Ver registros de diagnóstico** abre la vista tabulada y paginada, con códigos `DB-…`, fecha, versión, origen y detalles. La vista Diagnóstico es una plantilla técnica de solo lectura; no instala plantillas de negocio en una base vacía.

El diario usa una base IndexedDB separada, `kathwareWorkspaceDebugDB`, y no viaja automáticamente en backups ni en Dropbox. Se conservan las solicitudes y los aprendizajes de IA existentes; el diagnóstico enlaza el código público de la solicitud cuando está disponible, sin fusionar ni borrar sus historiales. El motor no recopila telemetría externa. Un fallo de cuota o almacenamiento del diario no revierte un guardado de trabajo; se informa al abrir el visor.

Se conservan los cambios de campos y estructuras y la lógica SQL de las reglas modificadas. No se copian en cada evento los historiales acumulados, sesiones de tiempo ni la configuración con credenciales. El diario no reemplaza un backup: la retención puede eliminar eventos antiguos y un error de la plataforma que cierre todo el proceso antes de registrarse puede no quedar capturado.

## Exportar Debug

En **Configuración → Backup JSON e intercambio → Importar y exportar Workspace**, elegí el alcance y el formato **Debug: diagnóstico para revisión**. También está el botón **Exportar diagnóstico** en el apartado del diario.

1. Elegí toda la base, una sección, una selección, las definiciones o las reglas con el selector universal. Se incluyen los eventos de cambios que corresponden a ese alcance. Los errores generales ayudan a diagnosticar fallos anteriores a la identificación de un registro.
2. Por defecto se incluyen códigos públicos, tipos, fechas, campos afectados y mensajes de error. Los valores de los registros y el SQL de las reglas quedan desmarcados.
3. Podés añadir **valores privados de los cambios y elementos elegidos**, **estructura y SQL de las reglas del alcance elegido**, o ambos. Las dependencias estructurales necesarias no añaden elementos de otras secciones. Las credenciales reconocibles y las referencias internas se retiran; revisá también los mensajes de error, que pueden mencionar nombres o texto escrito por vos.
4. La vista previa contiene exactamente el informe que se descargará como `WorkSpace-debug.json`. Se conserva el contenido autorizado completo: la paginación de la interfaz no corta los datos del archivo.
5. Enviá ese archivo para que otra persona o IA lo revise. No hace falta entregar un backup completo. Las reglas y las estructuras personales siguen siendo tuyas: este paso no las publica ni las incorpora al motor.

El formato es `kathware-workspace-debug`, versión de esquema 1. El importador admite informes de hasta 20 MiB y 10.000 eventos; para un historial más grande elegí un alcance menor o solo metadatos. Contiene eventos, versión/plataforma y, si se eligió, contexto SQL y proyecciones públicas de los registros y definiciones. No contiene tokens de conexión, claves de IA ni material de firma. No es un volcado binario íntegro ni un formato para recuperar el almacenamiento privado.

## Importar y GitHub

El importador universal reconoce el informe Debug y permite revisarlo antes de **Importar al diagnóstico local**. Se guarda como informe de solo lectura: su SQL y sus reglas no se ejecutan y no se modifican registros, plantillas ni conexiones de trabajo. Para trasladar o aplicar una configuración usá el importador normal de reglas/estructura, o el SQL con validación y aprobación.

**Preparar reporte en GitHub** abre un borrador con versión, plataforma, cantidades de eventos y espacios para pasos/resultado esperado/obtenido. No publica el issue ni sube archivos. El contenido del informe no se incorpora al enlace: vos decidís si adjuntarlo después de revisarlo. La plantilla del repositorio mantiene esta misma separación.

## Rendimiento y lectura accesible

El diario registra cantidades, caracteres, duración de preparación y número de nodos de la vista previa de IA, sin copiar el pedido en una métrica. Los detalles de reglas, secciones y registros se construyen al abrirlos y se paginan de a 25. Al cambiar de página se liberan los nodos anteriores. Los datos del envío autorizado continúan completos; un contexto demasiado grande se rechaza antes del envío, sin recortes silenciosos.

Se conservan encabezados, controles con nombre, navegación por teclado y regiones de estado. La automatización verifica estructura y cantidad de nodos; la comprobación de fluidez y anuncios con NVDA/Ferda físicos queda en la batería de uso.

## Escritura con lectores de pantalla

El cuadro de solicitud no reconstruye el selector al escribir. La preparación extensa registra duración, cantidad de registros y nodos sin copiar el contenido en las métricas. El issue [5](https://github.com/KathWare/WorkSpace/issues/5) conserva los criterios de prueba. Un ANR de pantalla apagada no demuestra por sí solo la causa de una pausa al redactar. La prueba con Ferda y NVDA físicos sigue pendiente.
