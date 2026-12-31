# Candidata work.46 — pruebas y próximos pasos

Cambios de experiencia, contenido, autosave e historial de IA. La siguiente publicación estable requiere validación física de la usuaria y reglas SQL sin errores básicos. F-Droid: preparar solicitud a principios de 2027, revisar licencia del código y activos y requisitos de compilación reproducible, sin descargar ejecutables desde la aplicación ni añadir servicios obligatorios. No enviar una solicitud de inclusión todavía.

## Validación local

`npm test --prefix tests` ejecutado con Node 24: 120 comprobaciones PASS, sin errores. Casos: motor y SQL, importación incremental, permisos, sincronización simulada, conservación de datos, notas Markdown y vista previa, modos, solicitud íntegra y contexto autorizado, sin contacto con proveedores reales. `tests/work46.cjs` prueba el guardado de notas en IndexedDB (450 ms), nueva preferencia de experiencia, ausencia de texto completo en el título y conservación de requestText. Cancelar antes de guardar sigue descartando el borrador; notas ya autoguardadas permanecen. No se ejecutaron pruebas de lector físico ni se verificó instalación real de esta candidata. El workflow registra los hashes de cada paquete y la firma.

## F-Droid — preflight pendiente

Consultar [política de inclusión](https://f-droid.org/docs/Inclusion_Policy/) y [FAQ del desarrollador](https://f-droid.org/docs/FAQ_-_App_Developers/). Verificar la compatibilidad de GPL-3.0 funcional con LAU 1.3 y CC BY-NC-SA de activos no funcionales; resolver el estado de licencia detectado como NOASSERTION. Mantener servicios de IA/Dropbox optativos, documentar dependencias incluidas y pasos reproducibles de Gradle/Capacitor; evitar descarga/instalación de código fuera del gestor (la consulta de actualizaciones solo avisa y enlaza). No cambiar licencias, firmas ni presentar solicitud sin revisión. Las versiones antiguas mantienen sus identidades y datos.
