# Metodología de desarrollo asistido por IA de KathWare

**Decisión definitiva de Katherine Vargas — 28 de diciembre de 2026.**  
Aplicable a WorkSpace, SubtitleReader, plugins, temas, herramientas, aplicaciones y futuros desarrollos propios de KathWare.

## Principio rector

La IA amplía la capacidad de desarrollo y automatiza la implementación, no reemplaza el conocimiento, el criterio ni la responsabilidad de quien desarrolla. Katherine no deja de saber programar ni de comprender cómo se hacen las cosas: delega la escritura manual de código, la compilación y otros procesos repetitivos. Conserva las decisiones funcionales, técnicas y arquitectónicas, los criterios de accesibilidad, las pruebas finales y la aprobación de cada publicación. La IA puede proponer y explicar alternativas, pero no asumir decisiones no autorizadas ni declarar una candidata estable por sí sola.

Una entrega que funciona pero cuyo código no puede comprender, estudiar, navegar y mantener su responsable no satisface el objetivo de KathWare. El proyecto debe seguir siendo mantenible sin acceso a una IA específica, a su proveedor ni al historial de conversaciones.

## Reglas de trabajo

1. Definir el objetivo y los criterios de aceptación antes de implementar. Registrar las decisiones relevantes y sus motivos, alternativas y consecuencias.
2. Mantener arquitectura y código comprensibles, con responsabilidades claras, interfaces estables y dependencias justificadas. Evitar abstracciones o complejidad innecesarias.
3. Documentar arquitectura, módulos, funciones, estados, entradas y salidas, integraciones, dependencias, flujos de datos, instalación, compilación, pruebas y mantenimiento. Explicar el porqué, no limitarse a repetir la sintaxis.
4. Diseñar accesibilidad desde el origen: tanto el producto como su código y documentación deben poder recorrerse con lector de pantalla. El análisis automático complementa, no reemplaza, la validación humana real de navegación, interacción y experiencia.
5. Automatizar implementación, compilación y pruebas reproducibles cuando corresponda. Mostrar los resultados reales, las limitaciones y las pruebas pendientes. Katherine conserva la validación final y la decisión de liberar versiones y publicar.
6. Versionar fuentes y documentación en el repositorio oficial; mantener historial de cambios y decisiones, evitar archivos divergentes o versiones no rastreables. Registrar de forma explícita qué se probó y qué queda pendiente.
7. Proteger datos y secretos, conservar licencias y atribuciones, y no sustituir una dependencia por una dependencia opaca de IA. Preferir flujos portables y reproducibles con herramientas intercambiables.
8. En cada entrega, explicar los cambios de forma que Katherine pueda localizar las áreas afectadas, comprenderlas, revisarlas y modificarlas a futuro.

## Norma obligatoria de código: KWComment

Todo comentario explicativo del código fuente propio de KathWare debe comenzar con el prefijo exacto, sensible a mayúsculas y minúsculas, `KWComment`, inmediatamente después del delimitador y espacio opcional. El objetivo es poder buscar una única palabra desde NVDA u otro lector de pantalla en cualquier lenguaje, sin cambiar delimitadores. Es una regla para todos los lenguajes del repositorio, no solamente HTML. Los bloques y funciones relevantes se documentan en español, manteniendo identificadores claros. Los marcadores específicos del proyecto (por ejemplo `WS:MODULO`, `WS:FUNCION`, `WS:ESTADO`, `WS:ESTILO`, `WS:INTERFAZ` y otros en WorkSpace) se preservan después del prefijo.

Ejemplos de sintaxis:

- HTML/XML: `<!-- KWComment INTERFAZ: propósito del bloque. -->`
- JavaScript/TypeScript/PHP/Java/C#/Swift/Kotlin/Rust: `// KWComment FUNCION: propósito del bloque.`
- CSS/JavaScript/PHP en bloque: `/* KWComment ESTILO: propósito del bloque. */`
- Python/shell/YAML: `# KWComment MODULO: propósito del bloque.`
- SQL: `-- KWComment CONSULTA: propósito de la operación.`

En comentarios multilínea el prefijo se coloca al inicio del comentario, no obligatoriamente en cada línea. No insertar comentarios en JSON estricto ni otros formatos que no los permiten; documentar por separado. No alterar cadenas, datos, shebangs, cabeceras de plugin/tema obligatorias, licencias, atribuciones, JSDoc/PHPDoc o directivas y comentarios interpretados por herramientas cuando hacerlo cambie su semántica; conservar el formato exigido y añadir el comentario KWComment explicativo adyacente cuando sea posible. No modificar dependencias, archivos generados, minificados o de terceros directamente. Las copias históricas se conservan.

La transición del código existente debe realizarse por proyecto, con revisión y comprobación de sintaxis/semántica antes y después. No mezclar esta normalización documental con cambios funcionales innecesarios. No declarar cumplimiento integral hasta completar el inventario y la validación real; todo código propio nuevo o modificado queda sujeto a la norma desde esta decisión; el código anterior no normalizado se registra como pendiente de cumplimiento.

## Avance multiplataforma y WorkSpace

El objetivo es extender el alcance de la desarrolladora sin abandonar sus lenguajes web (HTML, CSS y JavaScript). WorkSpace es un ejemplo: motor web único, interfaz visual para usuarios, SQL interno para desarrollo e IA y JSON como persistencia/intercambio. Los contenedores nativos y automatizaciones de compilación permiten explorar Android, Windows y ahora iOS sin duplicar innecesariamente el motor. iOS es un próximo paso explícito de desarrollo y validación, no una compilación o publicación ya verificada. Las diferencias de plataforma, accesibilidad, firma, permisos y distribución se documentan y prueban antes de afirmar compatibilidad.

## Criterio de cierre

Antes de solicitar aprobación final: revisar el código, comentarios y documentación; ejecutar las pruebas adecuadas con datos ficticios; documentar resultados y diferencias de plataforma; entregar fuentes versionadas y señalar qué requiere pruebas humanas. Una entrega no es estable ni se publica sin el criterio y la aprobación de Katherine según el proceso de cada proyecto.

**Idea central:** delegar la implementación no debe convertirse en delegar el conocimiento. Automatizar el trabajo manual no es automatizar la capacidad de decidir.

## Modalidad de entrega para el trabajo

La indicación «modo trabajo» activa la entrega de un único WorkSpace.html, publicado en main de GitHub y como archivo descargable en la conversación. Un enlace raw solo no satisface la entrega. Los cambios se documentan y se evita disparar compilaciones nativas mediante el commit correspondiente con [skip ci]. APK, EXE y MSI conservan su última entrega publicada hasta un pedido que los incluya expresamente. No se cambia automáticamente el perfil Básico/Enterprise, la configuración de sincronización ni las conexiones de la persona.

Un backup autorizado únicamente para revisión se trata como fuente temporal: extraer los pedidos y resultados necesarios, registrar hallazgos y casos sintéticos, verificar ese registro y eliminar después el archivo según lo solicitado. No restaurar ni modificar sus registros reales ni publicar su contenido. Revisar ejemplos para entrenamiento no equivale a entrenar un modelo ni a aprobar respuestas históricas fallidas. Los ejemplos positivos requieren evidencia del SQL revisado y aplicado. [Revisión de solicitudes](AI-Review-2026-12-29.md).
