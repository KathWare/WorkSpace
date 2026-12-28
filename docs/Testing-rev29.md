# Validación de la revisión 29

Candidata de prueba del 28/12/2026. Retoma la copia de trabajo iniciada el 27/12 que no había llegado a main. Los datos y los proveedores de las regresiones son ficticios; las pruebas no consumen crédito de APIs.

`tests/rev29.cjs` verifica el recorrido de la interfaz con jsdom e IndexedDB simulada:

- Encabezado H2 para Sección de trabajo; H3 distintos para exportar e importar bajo Configuración (H2), regiones identificadas, selector JSON visible y nombres explícitos para los dos selectores de archivos. El enlace inicial lleva al encabezado de registros.
- Modos Usuario, Completo y Desarrollador sin modificar los elementos existentes. El explorador SQL muestra base, tipos, secciones, campos, cantidades y consultas por tabla.
- Actualizaciones por KathWare ID de secciones, campos, clasificaciones, reglas, tipos de campo y tipos de registro: solo cambia la definición elegida; se conservan códigos, datos y referencias.
- El catálogo SQL resumido conserva KathWare ID y estructura de campos, tipos de campo y tipos de registro, además de secciones, clasificaciones y reglas. No necesita compartir elementos para describir la base.
- Respuesta SQL de Gemini simulado, validación, aprobación, aplicación individual y registro del SQL aplicado, contexto autorizado, antes/después y tokens. La selección no comparte el contenido de registros ajenos.
- OpenAI simulado con el mismo protocolo SQL. La exportación JSONL contiene solo ejemplos aplicados; las propuestas sin aplicar se excluyen. La memoria selecciona ejemplos pertinentes del historial aprobado.
- Sugerencias como elementos normales de una sección, con KathWare ID y estado pendiente; no se modifica el código de la app.
- Backup JSON mediante el puente Android simulado, cancelación sin falso éxito, backup completo sin secretos y sin llamar a Dropbox.
- Guardado local por defecto, Dropbox manual, ausencia de subidas automáticas después de elegir Local y persistencia de preferencias e historial al reabrir.

La suite de la revisión 27 configura ahora explícitamente Dropbox automático para probar cola, reapertura, cortes de red y conflictos. Una instalación nueva conserva el modo local por defecto. Se mantienen las regresiones de revisión 28 y las suites anteriores. Resultado del 28/12: las doce suites de `npm test --prefix tests` terminan con código 0 (62 grupos de comprobaciones informados).

La APK se compila desde el proyecto Capacitor porque esta revisión agrega `saveDocument` al complemento nativo. El selector Android usa `ACTION_CREATE_DOCUMENT`: no solicita acceso general al almacenamiento. El puente conserva el tipo JSON o JSONL, valida el tamaño en bytes UTF-8 y comunica cancelaciones y errores. Se comprueban firma persistente, applicationId, versionCode y coincidencia byte por byte del HTML empaquetado con el principal. Resultado del 28/12: compilación Gradle terminada; firma verificada con apksigner; applicationId com.kathware.workspace.clean, versionCode 29 y HTML idéntico al principal. El manifiesto de entrega contiene los hashes.

## Cobertura del pedido

| Pedido | Entrega y comprobación |
| --- | --- |
| Identificar selector, exportación e importación | Encabezados y regiones, nombres de controles y avisos separados; regresión de interfaz en rev29. |
| Conservar backup local y elegir Dropbox | Guardar backup JSON en cualquier modo; selector Android y navegador, cancelación, modo Local sin subidas, manual y automático. |
| Simplificar el uso y ofrecer herramientas de desarrollo | Usuario, Completo y Desarrollador; explorador de tablas, tipos y secciones con SQL y revisión de escrituras. |
| Todo es un registro; operar mediante SQL y KathWare ID | Catálogo estructural sin backup completo; respuesta SQL interpretada localmente; regresión de todos los tipos y conservación de identidades. |
| Conservar consultas, modificaciones y consumo | Aprendizaje de IA con propuesta, aplicación, antes/después, proveedor, modelo e información de tokens devuelta por la API. |
| Base de aprendizaje para IA local | Memoria contextual opcional y JSONL de ejemplos aplicados. El entrenamiento de pesos necesita un motor, modelo y proceso local configurados; se sigue en Roadmap. |
| Sugerencias de mejoras | Auditoría manual del código público y hallazgos guardables como registros pendientes de revisión. |
| Una sola entrega para navegador y Android | HTML principal idéntico al empaquetado; APK 29 con la identidad y certificado vigentes; manifiesto de hashes y documentación en main. |
| Mantener nombre y enlace de Dropbox | Pendiente de iniciar sesión web: el conector no sobrescribe archivos. Se conservará /Programas/WorkSpace.apk y su enlace; no se cambia el backup personal. |

No hay teléfono ni lector de pantalla físico conectado. Quedan para Kathy: instalar sobre la APK anterior, verificar TalkBack/NVDA, guardar el JSON en una ubicación elegida y probar consultas reales con sus claves. Las respuestas simuladas verifican la app; no predicen todas las respuestas de Gemini u OpenAI. El historial, la memoria contextual y un dataset no entrenan por sí solos los pesos de un modelo local.

## Windows agregado a la entrega

`tests/desktop.cjs` abre el mismo HTML con el puente Tauri simulado: verifica JSON/JSONL y cancelación por el selector nativo, autorización Dropbox en navegador externo, ausencia de subidas en modo local, permisos de avisos, reemplazo sin duplicados, cancelación, fechas lejanas y persistencia al reabrir. GitHub Actions compila EXE/MSI con el contenedor de desktop-project; sus resultados y la firma se registran en windows-manifest.json. La prueba de NVDA y los servicios reales en Windows sigue pendiente. Ver [Windows.md](Windows.md).

Resultado real del 28/12: [ejecución Windows 52224311568](https://github.com/KathWare/WorkSpace/actions/runs/52224311568) completada con éxito; las doce suites también pasan en el runner Windows. Se generaron y publicaron EXE y MSI x64 con estado Authenticode NotSigned, junto con APK, HTML y hashes. El origen HTML de Windows coincide con el hash de navegador y Android `1adb63e5d0f188d2d37b4e356985493505537d3c67a4510c392869fe6a8cc8e3`. Las verificaciones del paquete no son una prueba interactiva de NVDA ni de los servicios reales.
