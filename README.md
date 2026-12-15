# KathWare Workspace

Aplicación local para organizar registros mediante plantillas, campos, clasificaciones y reglas. Funciona como un HTML con JavaScript integrado, guarda los datos en IndexedDB y permite importar y exportar JSON.

**Versión pública actual: 1.4.0 RC 2.** Es una candidata de publicación. La validación con NVDA y la revisión de uso real siguen pendientes.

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

El HTML es autocontenido y no necesita compilarse. Las pruebas requieren Node.js 20.19 o posterior:

```sh
cd tests
npm ci --ignore-scripts
npm test
```

Las suites usan jsdom y fake-indexeddb con datos sintéticos. Cubren persistencia, filtros, importación, formularios, lotes y reglas manuales.

## Datos y licencias

Los datos del navegador no se sincronizan con GitHub. Los ejemplos del repositorio son ficticios. Las licencias se describen en [LICENSE.md](LICENSE.md).

Autora: Katherine Vargas · [KathWare](https://kathware.com.ar) · [Portal de proyectos](https://kathware.github.io/).
