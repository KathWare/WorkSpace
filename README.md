# KathWare Workspace

Aplicación local para organizar registros mediante plantillas, campos, clasificaciones y reglas. Funciona como un HTML con JavaScript integrado, guarda los datos en IndexedDB y permite importar y exportar JSON.

**Versión pública actual: 1.4.0 RC 4.** Es una candidata de publicación. La validación con NVDA y la revisión de uso real siguen pendientes.

## Acceso rápido

- [WorkSpace.html](WorkSpace.html?raw=true): aplicación autónoma 1.4.0 RC4; guardá el HTML y abrilo en el navegador.
- [workspace-demo.json](examples/workspace-demo.json?raw=true): ejemplo ficticio para importar.
- [workspace.json](workspace.json): definiciones y reglas, no datos de trabajo.
- [Manual](docs/Manual.md) · [Pruebas y pendientes](docs/README.md) · [Historial](version.md).
- [Configuración declarativa de esta rama (en revisión)](https://github.com/KathWare/WorkSpace/pull/1): no mezclar con la entrega de main hasta revisar las pruebas.

## Empezar

1. Descargá el repositorio y abrí [WorkSpace.html](WorkSpace.html) con Chrome o Edge, o serví la carpeta con un servidor estático local.
2. Para conocer la aplicación, importá [workspace-demo.json](examples/workspace-demo.json). Incluye ocho registros ficticios y definiciones de tareas y tickets. Usá un perfil de prueba: restaurar un backup reemplaza los datos de esa instalación.
3. Elegí el tipo de registro y la plantilla; probá búsqueda, filtros, notas y acciones por lote.
4. Seleccioná filas y abrí Acciones en lote para mover o duplicar registros entre plantillas. Las reglas copiadas quedan desactivadas hasta su revisión.
5. Exportá una copia desde la aplicación para conservar tus cambios.

## Documentación

- [Manual de uso y reglas](docs/Manual.md), con guía SQL y simulador integrado en la aplicación.
- [Definiciones de plantillas y motor](workspace.json), sin registros personales.
- [Pruebas de la RC 1](docs/RC-1.4.0-pruebas.md).
- [Historial de versiones](version.md).
- [Seguimiento de pendientes](docs/Pendientes.md).

## Desarrollo

El HTML distribuido sigue siendo autocontenido y no necesita compilarse para utilizarlo. Para cambiar valores iniciales o reglas, editá `config/` y ejecutá `node scripts/embed-config.cjs`; `node scripts/embed-config.cjs --check` comprueba que el HTML y las reglas portables estén sincronizados. Consultá [inventario de reglas](docs/Reglas.md). Las pruebas requieren Node.js 20.19 o posterior:

```sh
cd tests
npm ci --ignore-scripts
npm test
```

Las suites usan jsdom y fake-indexeddb con datos sintéticos. Cubren persistencia, filtros, importación, formularios, lotes y reglas manuales.

## Borradores

Abrí **Borradores** junto a Guardar backup completo. El foco va al mensaje y se recupera el último borrador modificado. Usá Shift + Tab para ponerle título. Para escribir otro mensaje, elegí **Nuevo borrador**.

- Se guarda cada cambio en el almacenamiento local del navegador. No se envía texto a terceros. **Copiar texto** conserva el mensaje en el editor.
- **Guardar versión** protege el contenido actual para el siguiente cambio. Se conservan hasta 20 versiones anteriores por borrador. También se crean puntos de recuperación al cambiar de campo, cortar, pegar, reemplazar y durante la escritura prolongada.
- Si cortaste el texto y perdiste el portapapeles, abrí **Historial de versiones**, elegí la versión, revisá la vista previa y pulsá **Restaurar versión**.
- **Descargar .md** guarda solo el cuerpo del mensaje. El título se usa para el nombre del archivo. Escape cierra el diálogo y devuelve el foco al botón.
- Los borradores quedan fuera del backup JSON de tareas. Están en localStorage sin cifrado, vinculados al perfil y al origen del navegador. Si abrís un HTML local conservá su nombre y ruta. Borrar los datos del sitio o cerrar una sesión privada puede eliminarlos. Si falla el guardado, descargá el texto antes de salir.

## Datos y licencias

Los datos del navegador no se sincronizan con GitHub. Los ejemplos del repositorio son ficticios. Las licencias se describen en [LICENSE.md](LICENSE.md).

Autora: Katherine Vargas · [KathWare](https://kathware.com.ar) · [Portal de proyectos](https://kathware.github.io/).


## Ciclos, Jira e intercambio de registros

En **Acciones en lote**, seleccioná elementos y elegí el sprint de destino. Workspace calcula las fechas a partir del calendario configurado. El modo fijo conserva el sprint elegido. El modo automático actualiza el ciclo al abrir la aplicación y al cambiar el día mientras permanece abierta. Los tickets actualizan su título según su regla y limpian el RITM al cambiar de sprint.

Para relacionar una tarea con Jira, abrí la regla **Relacionar tarea con Jira** y cambiá una sola vez el parámetro **jiraBase** por la URL base de tu proyecto, incluyendo el guion final. El ejemplo público usa un dominio ficticio. Seleccioná una tarea de Mis Tareas y, dentro de **Acciones en lote**, elegí ejecutar la regla. Ingresá solo el número del work item y revisá antes de confirmar. Si existe un Jira con ese WorkItemID se relaciona; si no, se crea con el título de la tarea y la URL completa. No se consulta la API de Jira.

En **Importar y exportar Workspace**, elegí JSON para conservar reglas, estructura e historial. Para compartir campos de elementos, elegí CSV o Markdown y descargá la plantilla o los seleccionados. El importador universal acepta los tres formatos y permite revisar el mapeo antes de guardar.
