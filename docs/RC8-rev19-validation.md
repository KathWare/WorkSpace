# Validación de la revisión 19

Se comprobaron la sintaxis de cinco bloques JavaScript y 13 aserciones de la función de planificación: altas, actualizaciones, igualdad independiente del orden de claves, conservación de ID/UID/código, eliminación de campos ausentes y rechazo de identidades ambiguas.

## Pruebas en GitHub Actions

[Comparación completa con la revisión 18 original](https://github.com/KathWare/WorkSpace/actions/runs/51258059519).

| Grupo | Revisión 19 | Revisión 18 original |
| --- | --- | --- |
| identity-import | Pasa | Prueba nueva |
| imports | Pasa | No se repitió |
| integration | Pasa | No se repitió |
| regression | Pasa | No se repitió |
| manual-rules | Pasa | No se repitió |
| engine-only | Falla: código de registro de solo lectura | Mismo fallo |
| deadlines-bulk | Falla: conteo esperado de vencimientos | Mismo fallo |
| demo | Falla: la comparación no contempla recordCode generado | Mismo fallo |
| ui-regressions | Falla: la comparación no contempla recordCode generado | Mismo fallo |

La prueba nueva ejecuta el formulario de importación sobre IndexedDB simulado. Verifica actualizaciones, altas, identidad y referencias estables, conservación de elementos y sesiones ajenos, eliminación de campos ausentes, resumen accesible y una segunda importación sin duplicados. Forma parte de npm test. La batería completa sigue sin quedar verde debido a los cuatro fallos reproducidos también en el commit original b478d114936a0e300f22d39b23185fac9505370e. No se modificaron esas expectativas para ocultar los fallos.

## Pendiente Android

**No hay un APK nuevo compilado ni firmado.** El entorno Windows confirmó environment_offline y no se recuperó. Hace falta recuperar el entorno y el proyecto Android usado para la revisión 18, incorporar WorkSpace.html y compilar con la configuración y firma existentes. No desinstalar la app para forzar una actualización con otra firma. No se modificaron datos personales ni se incluyeron en el repositorio.

El ejemplo identity-update.json es ficticio: requiere haber importado la plantilla collection-demo del ejemplo público. No contiene datos personales.
