## Seguimiento del 28/12/2026

La revisión 31 separa el perfil Básico/Enterprise de las herramientas visuales/SQL y corrige recorridos que exigían editar JSON. El perfil Enterprise actual es local. Cuentas, roles, espacios de empresa, autorización compartida, concurrencia y auditoría de equipo siguen pendientes; consultar la [auditoría de arquitectura](Architecture-rev31.md). Se prioriza validar el lanzamiento actual antes del CMS u otra infraestructura.

La revisión 29 incorpora modos, backup local, SQL para IA, memoria y dataset de ejemplos aprobados. Próximos pasos:

- Windows Tauri 2 ya tiene instaladores EXE/MSI x64 publicados desde GitHub Actions. Completar la prueba física con NVDA e incorporar un certificado Authenticode de confianza. Ver [Windows.md](Windows.md).

- Configurar las credenciales de OpenAI y la API de GitHub en una sesión posterior, manteniendo secretos fuera del código. Ambos proveedores de IA ya comparten el protocolo SQL de la app.
- Elegir modelo local, formato de entrenamiento, evaluación separada y hardware antes de entrenar con el dataset. El diario no ejecuta entrenamientos por sí solo.
- Evaluar con usuarios el modo simple: recorrido inicial guiado, ayuda por tarea y accesos favoritos. No agregar más controles al inicio sin una prueba de uso.
- Probar la actualización Android, el selector de documentos y los encabezados con lectores de pantalla reales.

# Próximas versiones de WorkSpace

## Evaluación iOS — 28/12/2026

El contrato y las etapas de integración se detallan ahora en [iOS.md](iOS.md). La entrega nativa 32 compila Android y Windows; iOS permanece documentado y pendiente de implementación y pruebas.

Consulta de viabilidad, sin implementar ni publicar un paquete iOS. Se propone empezar con el HTML servido por HTTPS en Safari y probarlo con VoiceOver; se puede agregar un acceso a la pantalla de inicio. La compatibilidad del guardado, la persistencia y los permisos debe comprobarse en el dispositivo; no se da por validada por funcionar en Android o Windows. No hace falta una membresía Apple para esta prueba web ni se publica un backup en el sitio.

Para una app instalable se reutilizaría el mismo HTML con Capacitor. El proyecto actual incluye Capacitor 8.7.1, Android y el complemento Java WorkspaceSecureStore; no contiene plataforma ni puente iOS. Haría falta agregar la plataforma con una versión compatible, adaptar el almacenamiento seguro a Keychain, el selector de documentos, la autorización Dropbox y las notificaciones, y probar actualizaciones y persistencia de IndexedDB con identidad y origen estables. La complejidad se estima media por esas integraciones; no se promete un plazo.

GitHub Actions puede compilar y firmar en un runner macOS con Xcode, sin instalar herramientas de desarrollo en la PC de uso. Para distribuir la beta mediante TestFlight se necesita la membresía Apple Developer Program (precio de referencia oficial consultado: USD 99 por año, con variaciones regionales), un registro de app, firma y acceso a App Store Connect. Cada build de TestFlight permite pruebas durante hasta 90 días; la primera beta externa requiere revisión. La persona que prueba instala TestFlight en su iPhone o iPad. Una cuenta gratuita permite pruebas personales mediante Xcode, pero no reemplaza el circuito TestFlight desde GitHub.

Antes de una implementación: elegir prueba web o beta nativa y disponer de un iPhone/iPad para VoiceOver. No se contrata la membresía ni se crean certificados por esta consulta. Las fuentes oficiales revisadas son [Capacitor iOS v8](https://capacitorjs.com/docs/v8/ios), [firma en macOS de GitHub Actions](https://docs.github.com/en/actions/how-tos/deploy/deploy-to-third-party-platforms/sign-xcode-applications), [Apple Developer Program](https://developer.apple.com/programs/), [TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview) y [webs como apps en iPhone](https://support.apple.com/guide/iphone/iphea86e5236/ios).

## Integraciones previstas

Decisiones del 24/12/2026. Estas integraciones están pendientes; la revisión 27 implementa backup en Dropbox con la app abierta.

| Función | Complejidad estimada | Trabajo necesario |
| --- | --- | --- |
| Google Drive | Media para un backup; alta para edición simultánea | Registrar OAuth para HTML y Android, elegir carpeta visible o datos de aplicación, permisos acotados, renovación de tokens y revisiones. La carpeta appDataFolder solo es accesible por la propia app y no aparece en la interfaz de Drive: no sirve para intercambiar archivos manualmente con otros asistentes. |
| OneDrive | Media para un backup; alta para edición simultánea | Registrar la app en Microsoft Entra, autorización delegada, guardar tokens en el dispositivo y usar Microsoft Graph. La carpeta de aplicación puede limitar el acceso con Files.ReadWrite.AppFolder. Agregar control de revisiones antes de reemplazar archivos. |
| Un motor para varios proveedores | Alta | Separar autorización, lectura y escritura del archivo del modelo común de backup. Mantener una revisión conocida por cuenta y archivo, cola local de cambios, procedencia, detección de conflictos, eliminaciones y cambios simultáneos. Probar dos dispositivos, cortes de red y credenciales vencidas. |
| Importar PDF de MyTherapy y otros informes | Media con texto; alta con escaneos o tablas variables | Extraer texto localmente cuando sea posible, conservar páginas y origen, reconocer tablas y unidades, elegir qué datos enviar a la IA y revisar el mapeo antes de importar. Preparar fixtures ficticios y luego pedir un informe de ejemplo autorizado. Un PDF no debe ejecutar instrucciones ni generar cambios automáticamente. No inferir diagnósticos ni alterar tratamientos. |
| Actualizaciones conservando configuración | Media para distribución; alta para un sistema propio | Mantener applicationId, firma, origen WebView y migraciones de IndexedDB. Por ahora se instala la APK nueva sobre la anterior. Evaluar distribución estable o un flujo verificable de actualizaciones; no ejecutar HTML remoto sin verificar ni cambiar de identidad para actualizar. |

La dificultad se estima por el trabajo de autorización, interoperabilidad y resolución de conflictos; no representa un plazo prometido. La lectura y escritura de un backup es más acotada que sincronizar registros editados en varios dispositivos.

Fuentes oficiales revisadas:

- [Google Drive: datos específicos de la aplicación](https://developers.google.com/workspace/drive/api/guides/appdata).
- [Microsoft Graph: carpeta de aplicación](https://learn.microsoft.com/en-us/graph/onedrive-sharepoint-appfolder).
- [Capacitor: flujo de desarrollo y compilación](https://capacitorjs.com/docs/basics/workflow).

La integración de PDFs seguirá usando la entrada común de IA y el mismo motor de importación y revisión. No se agrega una pantalla distinta para cada aplicación de origen.
