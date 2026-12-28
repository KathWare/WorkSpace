La revisión 32 extiende esta entrega con la corrección de respuestas sin SQL y las compilaciones Android/Windows. Este documento conserva la evidencia de la etapa HTML 31; consultar [validación vigente](Testing-rev32-native.md).

# Validación de la revisión 31

28/12/2026. Candidata solo HTML. No modifica los paquetes Android/Windows 29 ni usa cuentas reales o APIs de pago. La revisión de arquitectura está en [Architecture-rev31.md](Architecture-rev31.md).

`tests/rev31.cjs` verifica con jsdom e IndexedDB simulada:

- Los perfiles Básico y Enterprise son independientes de las herramientas visuales y SQL. Las cuatro combinaciones conservan los registros; perfil y herramientas se recuperan al reabrir.
- El editor de valores complejos usa controles visuales, conserva listas, propiedades, falso, cero y null, valida números y claves, y mantiene sin cambios grupos que exceden el límite de edición visual.
- Editar un registro visualmente, mediante SQL y mediante una propuesta SQL de IA conserva UID, KathWare ID y campos ajenos al cambio. Los registros fuera de selección permanecen intactos.
- La persona revisa un contexto visual, las herramientas de desarrollo muestran SQL y el contexto interno de compatibilidad queda oculto y de solo lectura. No se ofrece descargar un plan JSON.
- Un proveedor simulado que responde con un plan JSON se rechaza sin escrituras. Una propuesta SQL se valida, se revisa, se aprueba, se aplica y se registra en el historial. El prompt no incluye el backup entero, claves ni elementos ajenos a la selección.
- Cambiar de perfil con una propuesta pendiente invalida aprobación y consentimiento; la nueva solicitud utiliza el perfil actualizado. Los constructores de datos conservan propiedades con espacios y Unicode y rechazan claves peligrosas o repetidas.
- El lector de auditoría pública recupera todos los módulos desde una fuente ficticia con comentarios prefijados por KWComment; no usa red real. La inserción del prefijo se comprueba sobre cada comentario de HTML, CSS y JavaScript, sin modificar literales de datos.

Las suites históricas 27 y 28 mantienen sus aserciones sobre selección, parches y datos conservados; sus proveedores simulados ahora envían SQL, que es el contrato vigente. La compatibilidad de archivos y estructuras internas sigue verificándose por las suites de importación y del motor.

El paso de insertar comentarios compara los árboles sintácticos de los diez scripts ejecutables antes y después de la anotación, eliminando únicamente metadatos de posición y comentarios. El resultado y el índice se documentan en [Source-Map.md](Source-Map.md). Los datos del catálogo no reciben comentarios dentro de su JSON. Los marcadores de auditoría pública existentes se conservan.

Se calculan doce combinaciones de contraste del tema: texto, texto secundario, acciones, borde y foco en claro/oscuro. Las combinaciones comprobadas superan los umbrales de 4.5:1 para texto y 3:1 para los bordes/foco medidos. Los resultados no reemplazan una revisión visual completa.

Resultado del 28/12/2026: `npm test --prefix tests` terminó con código 0; pasaron las catorce suites, incluidas la regresión del backup 30 y las pruebas del puente Windows simulado. La APK y los manifiestos Windows 29 conservan sus bytes. La etapa de comentarios registró 1.356 comentarios nuevos y 995 funciones, métodos o manejadores identificados, con equivalencia sintáctica de los diez scripts. El prefijo KWComment se verificó en los 1.497 comentarios totales de HTML, CSS y JavaScript, incluidos los anteriores, sin comentarios omitidos y sin cambios semánticos por el prefijo.

No hay comprobación física de NVDA/TalkBack/VoiceOver, captura de pantalla ni prueba de colaboración multiusuario. El navegador local no pudo iniciarse y su descarga no estuvo disponible. Los cambios de estilo se revisan en fuente y por sus valores de contraste. No se declara el perfil Enterprise como una implementación de autenticación, autorización o servicio compartido.
