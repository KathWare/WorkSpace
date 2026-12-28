# Validación de la revisión 30

Candidata HTML del 28/12/2026. Corrige el destino y la fecha del backup local de la revisión 29. La entrega solo cambia el HTML y su documentación; no recompila ni reemplaza APK o instaladores Windows. El manifiesto identifica la versión de cada plataforma. Los datos, archivos y permisos de las pruebas son ficticios; no se usa la cuenta Dropbox ni se consumen créditos de IA.

`tests/rev30.cjs` usa jsdom, IndexedDB y handles simulados con identidad persistente y clonación, para comprobar:

- Primera elección de JSON y carpeta; los siguientes guardados reutilizan el archivo sin volver a abrir el selector. El backup contiene datos actuales, estructura, configuración, historial y sesiones; el handle y las preferencias del dispositivo no se exportan.
- Recuperación del destino y fecha al reabrir. IndexedDB conserva la fecha incluso sin restaurar localStorage. Se migran la referencia de archivo y fecha legadas.
- Consulta y solicitud de permiso solo al guardar; permiso denegado sin escrituras. Cancelar al cambiar destino conserva archivo y fecha anteriores.
- Fallos al abrir, escribir o cerrar sin falsa confirmación; se intenta abortar la escritura. El nuevo destino y fecha solo se confirman después de finalizar `close`, y los controles se deshabilitan durante esa operación.
- Elegir otro archivo conserva el destino anterior como punto de partida del selector. Olvidar elimina solo la preferencia; conserva el contenido del archivo y la fecha, también al reabrir.
- Exportar JSONL y preparar un backup antes de importar no cambian el destino ni la fecha del backup principal. Sin selector compatible se prepara una descarga y se registra como preparación, sin afirmar un guardado confirmado.
- Ausencia de solicitudes de red en el guardado local. Archivo y fecha vinculados al botón mediante `aria-describedby`; el resultado se anuncia en un estado separado de Dropbox.

Los controles nativos simulados de revisión 29 y Windows siguen comprobando el selector, contenido y cancelación; la revisión 30 agrega fecha confirmada al flujo del HTML sin modificar los puentes. La suite rev29 comprueba ahora el JSON escrito por el navegador en lugar de suponer que siempre recibe un Blob: File System Access admite texto y Blob.

Resultado del 28/12/2026: `npm test --prefix tests` terminó con código 0; pasaron las trece suites, incluidas las cinco comprobaciones nuevas del backup y las regresiones de motor, importación, IA, Android y Windows simulados. La APK 29 conserva exactamente su SHA-256 anterior; los manifiestos e instaladores Windows 29 no se modifican.

No se dispone de NVDA ni de un navegador Windows físico con permisos persistentes en este entorno. Las regresiones simulan esas APIs; la validación final con NVDA y el selector real queda pendiente de uso. La API del navegador no revela la ruta absoluta: conservar la ubicación significa reutilizar el mismo handle. El estado pertenece al origen y perfil; reemplazar el HTML en la misma ubicación y abrirlo con el mismo navegador conserva el contexto existente. No se verificó ni se agregó persistencia de destino en los contenedores nativos; su actualización queda para la próxima entrega solicitada.
