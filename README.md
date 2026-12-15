# KathWare Workspace

Aplicación accesible para organizar registros mediante plantillas, campos, clasificaciones y reglas. Funciona como un archivo HTML con JavaScript integrado; guarda los datos en IndexedDB y permite importar y exportar JSON.

**Versión pública actual: 1.4.0 RC 1.** Es una candidata de publicación. La validación con NVDA y las pruebas de uso real siguen pendientes.

## Empezar

1. Descargá el repositorio y abrí [WorkSpace.html](WorkSpace.html) con Chrome o Edge, o serví la carpeta con un servidor estático local.
2. Para conocer la aplicación, importá [workspace-demo.json](examples/workspace-demo.json) desde el importador de Workspace. Incluye ocho registros inventados y las definiciones de tareas y tickets. Usá una instalación o perfil de prueba: restaurar un backup reemplaza los datos de esa instalación.
3. Elegí el tipo de registro y la plantilla; probá búsqueda, filtros, notas y acciones por lote.
4. Exportá una copia desde la aplicación para conservar tus cambios. El repositorio contiene código y ejemplos; los datos del navegador no se sincronizan con GitHub.

## Documentación

- [Manual de uso y reglas](docs/Manual.md).
- [Definiciones de plantillas y motor](workspace.json), sin registros personales.
- [Pruebas de la RC 1](docs/RC-1.4.0-pruebas.md).
- [Historial de versiones](version.md).
- [Seguimiento de pendientes](docs/Pendientes.md).

## Desarrollo

El HTML es autocontenido y no necesita compilarse. Las pruebas requieren Node.js 20.19 o posterior:

```sh
cd tests
npm ci --ignore-scripts
npm test
```

Las seis suites originales y la prueba de importación del ejemplo usan jsdom y fake-indexeddb con datos sintéticos. Cubren persistencia, filtros, importación, formularios, lotes y reglas manuales.

## Origen y datos

El código se separó de la línea 1.4.0 RC 1 el 15/12/2026, con un historial público nuevo. Se adaptaron los enlaces, la ubicación de las pruebas y un ejemplo de URL de tickets para este repositorio. El JSON de demostración se escribió desde cero. Los respaldos, las configuraciones de instalaciones personales, los datos laborales y los registros del sitio se administran por separado.

Autora: Katherine Vargas · [KathWare](https://kathware.com.ar) · [Portal de proyectos](https://kathware.github.io/).

Las licencias de código, documentación y accesibilidad se describen en [LICENSE.md](LICENSE.md).
