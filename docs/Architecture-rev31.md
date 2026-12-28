La revisión 32 extiende esta entrega con la corrección de respuestas sin SQL y las compilaciones Android/Windows. Este documento conserva la evidencia de la etapa HTML 31; consultar [validación vigente](Testing-rev32-native.md).

# Arquitectura y perfiles: revisión 31

28/12/2026. Auditoría del motor principal y corrección de los recorridos que exigían editar JSON. El objetivo acordado es que una misma base sirva para organización cotidiana y administración de KathWare, con modalidades de uso adaptables. Esta entrega es solo HTML; Android y Windows permanecen en revisión 29.

## Contrato de trabajo

| Actor | Interfaz de trabajo | Responsabilidad |
| --- | --- | --- |
| Persona que usa WorkSpace | Editor visual | Crear y modificar registros, revisar propuestas y confirmar cambios sin escribir código. |
| Desarrollo y administración técnica | SQL interno | Consultar y modificar elementos, secciones, campos, clasificaciones y reglas con las validaciones del motor. |
| IA | SQL interno | Recibir catálogo y datos autorizados, proponer SQL y someterlo a la revisión y confirmación locales. |
| Persistencia e intercambio | IndexedDB y archivos | Serializar datos, guardar backups y trasladar información entre instalaciones. JSON es un formato interno y de archivo, no el entorno de trabajo de los tres actores anteriores. |

El SQL es el dialecto de WorkSpace, no un servidor MySQL, SQL Server ni un intérprete que ejecute JavaScript. El motor analiza texto y lo convierte a estructuras declarativas internas; esas estructuras, los objetos del código y el envoltorio HTTP de la IA pueden serializarse como JSON. Eso no obliga a una persona ni al modelo a editar un backup o a construir un plan JSON de datos.

La interfaz visual usa adaptadores de campos y reglas y el mismo modelo de registros, identidades, validación declarativa y transacciones. No se obliga a serializar y volver a analizar SQL por cada pulsación de un formulario. El editor técnico usa `wsDatabase.prepare/apply`; la IA usa `wsAiSql.parse`, validación del plan, revisión y aplicación transaccional. Se comprueba que editar visualmente, por SQL y por una propuesta de IA conserva la misma identidad y los campos no editados.

## Hallazgos y correcciones

| Parte | Antes de esta revisión | Resultado en 31 |
| --- | --- | --- |
| Catálogo y propuestas de IA | El catálogo ya era SQL; todavía se aceptaba un plan JSON como alternativa. | Las propuestas de modificación requieren `sql`. Se rechaza el plan JSON del proveedor antes de aplicarlo. Una conversación puede responder sin proponer escrituras. |
| Transporte de IA | Respuesta estructurada HTTP con resumen y contenido. | Se conserva `summary/sql` o `answerMarkdown/sql` como envoltorio de transporte; el lenguaje de operación es SQL. Los informes de auditoría son datos de informe, no planes de modificación de la base. |
| Contexto para la persona | Había un editor de contexto JSON y una vista SQL. | El estado interno queda oculto y de solo lectura; se presenta una revisión visual de secciones, campos, registros y muestras autorizadas. SQL se muestra con las herramientas de desarrollo. |
| Archivos de propuesta | Permitía cargar y descargar planes JSON. | El recorrido técnico carga y descarga SQL. Los backups JSON siguen disponibles como archivos de intercambio. |
| Campos y reglas con valores complejos | Algunas listas, literales y simulaciones exigían escribir JSON. | Editor visual recursivo con tipos, listas y propiedades. Se conservan falso, cero, vacío y referencias. Los grupos demasiado grandes o profundos se conservan sin cambios. |
| Perfil e interfaz | Usuario, Completo y Desarrollador mezclaban complejidad e interfaz. | Perfil Básico/Enterprise separado de Editor visual/Desarrollo SQL. Un perfil Enterprise puede usarse enteramente de forma visual. |
| IA y perfil | El contexto no identificaba expresamente el perfil de trabajo. | El contexto SQL incluye perfil y herramientas, y cambiar de perfil invalida la revisión y el consentimiento del contexto anterior. |
| Código original | Comentarios parciales y capas históricas difíciles de navegar. | Prefijo KWComment en todos los comentarios y marcadores en HTML, CSS, módulos, funciones y estado. Índice en [Source-Map.md](Source-Map.md); se conserva el orden de ejecución y se comprueba equivalencia sintáctica al insertar comentarios. |

## Qué significa Enterprise hoy

`config.workspaceProfile` admite `basic` y `enterprise`. `developerMode` y `experienceMode` conservan compatibilidad. El perfil Básico prioriza elementos y recorridos cotidianos; Enterprise ofrece administración de secciones, campos, clasificaciones, reglas y calendario. Las herramientas SQL se habilitan por separado en ambos perfiles. Cambiar de perfil no borra ni transforma los registros.

Estos perfiles son preferencias de interfaz en una instalación local. No constituyen roles de seguridad, licencias ni separación de empresas. Una variable del navegador no protege por sí sola registros frente a otra persona que acceda a ese mismo perfil.

## Lo pendiente para un producto empresarial compartido

| Capacidad | Base existente | Trabajo pendiente |
| --- | --- | --- |
| Configuración por necesidad | Secciones, tipos, campos, clasificaciones, reglas, vistas y perfiles. | Paquetes de configuración y recorridos iniciales adaptados a necesidades concretas, sin duplicar el motor. |
| Empresas y equipos | Una base local por origen y perfil; datos importables/exportables. | Identidad de organización, espacios aislados, cuentas e invitaciones si varias personas van a compartir un servicio. |
| Roles y permisos | Controles de interfaz y revisión explícita de cambios. | Autorización verificable sobre lectura y escritura, aplicada también al SQL, a la IA y a cualquier API compartida. |
| Colaboración simultánea | Backup/sincronización Dropbox con revisiones y conflictos de archivo. | Un protocolo y almacenamiento compartidos para concurrencia, edición por registro, resolución de conflictos e integridad entre clientes. Dropbox de backup no equivale a colaboración simultánea. |
| Auditoría de equipo | Historial local y diario de propuestas y aplicaciones de IA. | Atribución por identidad autenticada, retención, administración y verificación de eventos compartidos. |
| Organización de trabajo | Tablas, filtros, relaciones, consultas y reglas configurables. | Vistas de tablero y paneles operativos que se decidan después de validar el lanzamiento; integraciones concretas según la necesidad. |
| Distribución y operación | HTML, contenedores Android/Windows y manifiestos de entrega. | Validación con personas, lectores y dispositivos reales, soporte de actualizaciones y seguimiento de errores de uso. |

La revisión 31 mejora la base local; no anuncia un servicio multiusuario equivalente a Jira, Trello o Azure DevOps. Se prioriza terminar el lanzamiento de WorkSpace antes de construir el CMS o incorporar otra infraestructura.

## Interfaz visual y accesibilidad

La base ya tiene temas claro/oscuro, alto contraste, tamaño de texto configurable, densidad, foco visible, controles HTML nativos, encabezados y tablas semánticas. En 31 se refuerzan los bordes claros, se acotan los diálogos al ancho y alto disponibles y se habilita el foco en las regiones de tablas anchas principales. El editor estructurado usa controles con nombres accesibles y grupos con leyenda.

La auditoría de colores calcula contraste sobre los valores declarados del tema: texto y acciones principales superan 4.5:1 en las combinaciones medidas; bordes y foco superan 3:1. El borde claro anterior `#cbd5e3` se sustituye por `#748196`. Son comprobaciones de colores concretos, no una certificación integral de WCAG ni una prueba de todas las composiciones y estados.

No se pudo iniciar Chromium en este entorno: el ejecutable instalado era un lanzador sin el binario y la descarga del navegador no estuvo disponible. Por tanto, esta entrega no tiene revisión de capturas ni de distribución visual real en escritorio/móvil. Quedan por verificar reflujo y zoom, tablas extensas, tacto, foco tras cambios dinámicos y uso real con NVDA, TalkBack y VoiceOver.

Referencias de contraste: [W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) y [W3C 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Pruebas funcionales y límites en [Testing-rev31.md](Testing-rev31.md).
