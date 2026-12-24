# Validación de la revisión 27

La suite de `tests/` usa datos ficticios y no llama a proveedores reales. Incluye arranque, persistencia, reglas, importación, copia y restauración, relaciones, fechas, acciones en lote y el simulador. `rev27.cjs` agrega:

- Borrador en la sección actual, solicitud Pendiente, envío simulado como Enviada y limpieza del cuadro en guardar, enviar, buscar y cerrar.
- Lote local de 120 registros sin nombres individuales, consultas por sección y tipo, edición de definiciones, resumen sin enumeración y rechazo de una revisión obsoleta.
- Importación con UID estable, ID legado en colisión y código distinto; conservación del código local.
- Nombres de sección en clasificaciones, IDs ocultos y retorno de Configuración a la vista anterior.
- Dropbox simulado mediante la integración real: recuperación del dispositivo, guardado automático al reabrir, cola sin red y conflicto sin sobreescritura; sin descargar un Blob ni exportar tokens.

La entrega Android de esta revisión puede empaquetarse con `scripts/repackage-android.py` desde la APK firmada de la revisión 26. Solo cambia el HTML autónomo y la versión del manifiesto; conserva bytecode, recursos, configuración nativa pública y applicationId. El script compara el certificado anterior y posterior, verifica el HTML incluido, alinea y firma con las herramientas del SDK. Requiere la clave persistente fuera del repositorio. Una modificación nativa debe usar la compilación Gradle habitual.

La APK instalada de referencia usa `com.kathware.workspace.clean`, versión 26. La revisión nueva usa el mismo identificador y certificado, con versionCode 27. El appId histórico de Capacitor no sustituye la comprobación del manifiesto binario.

No hay dispositivo Android disponible en estas pruebas. Quedan para la prueba física: actualización sobre la instalación vigente, TalkBack, recuperación de las conexiones reales, autorización del proveedor y comportamiento de las notificaciones del sistema. Una respuesta simulada no garantiza qué plan devolverá un modelo real; el motor sigue validando su propuesta antes de aplicarla.
