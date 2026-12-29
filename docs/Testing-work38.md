# Pruebas del SQL de registros, build 38

HTML 1.5.1-work.2 sobre c14f01bf39218139e33418dec23bd9661ca6b6d4. Modo trabajo: no se compilan ni reemplazan APK, EXE o MSI; se conserva la estable 1.5.0 y las identidades de datos y contenedores.

La regresión record-sql.cjs usa datos ficticios e IndexedDB/HTTP simulados. Reproduce el patrón de regla recibido con un dominio ficticio y nombres visibles: reconoce sección y etiquetas, parámetros, número, cero y vacío. Verifica que el título conserva su valor al no existir un SET de título.

Los siete tipos cargan SQL en el mismo editor. Las definiciones sin cambios conservan sus datos; UPDATE de elementos mantiene sus reglas automáticas y la preparación no escribe. La edición aprobada de una sección conserva código, UID y estructura, y cambiar una clave protegida se rechaza. El acceso desde filas, la ejecución manual sobre la sección y la habilitación separada se comprueban con una regla ficticia. Se verifica el aviso de desactivación y que habilitar no sea una ejecución retroactiva.

Los mensajes de propuesta/guardado no sustituyen la comprobación del resultado real de los registros. La confirmación de que la sintaxis de ejemplo es válida no determina el estado de una regla privada que no se inspeccionó. No se usaron backups laborales ni se hicieron llamadas a proveedores reales.

Las veintiuna suites de npm test finalizaron con código 0, incluida la nueva regresión record-sql.cjs. Las regresiones previas de 137 elementos, selección de definiciones, propuestas SQL, almacenamiento, sincronización y accesibilidad de controles también pasaron. Continúan pendientes las pruebas físicas con NVDA/Ferda y la respuesta del proveedor real en el dispositivo de uso.

Fuente: 1028228 bytes; SHA-256 16fae7aa9e0a627e9e0d7536c55ef1b270886a2d448b78083cdeb072c574ca77. Comentarios: 1.535 KWComment (40 HTML, 143 CSS, 1.352 JavaScript), sin faltantes y con análisis de sintaxis. Mapa de 17 módulos de auditoría y 1.017 funciones/manejadores. Manifiesto web build 38; nativos build 36 y hashes conservados.
