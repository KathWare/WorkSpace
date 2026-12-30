# Integración de WorkSpace con iOS

29/12/2026. Documento de integración actualizado para el motor 1.6.0-beta.2. La entrega compilada de esta versión corresponde a Android y Windows. iOS está documentado como siguiente plataforma; no existe todavía un proyecto iOS, una IPA ni una prueba de VoiceOver de WorkSpace. No se contrata una membresía de Apple por esta tarea.

## Motor compartido y alcance

Se conserva WorkSpace.html como motor único: persona final con editor visual, desarrollo e IA con SQL interno y IndexedDB como base activa y JSON/paquetes propios como intercambio. Los modos Básico/Desarrollador, las definiciones, los KathWare ID, las reglas y la validación no necesitan otra implementación para iOS. El contenedor debe copiar el HTML sin modificar sus bytes, igual que Android y Windows. El código propio del puente y sus comentarios usarán KWComment.

La integración prevista utiliza Capacitor, que ya usa Android, y WKWebView en iOS. El proyecto actual fija Capacitor core/android 8.7.1 y Local Notifications 8.3.2; al crear la plataforma se debe fijar una versión compatible de @capacitor/ios, conservar el lockfile y verificar sus requisitos. La documentación de Capacitor v8 consultada indica iOS 15 o posterior y Xcode 26 o posterior. La versión mínima final se confirmará al configurar el proyecto y sus plugins; no se afirma compatibilidad física con todas esas versiones.

## Adaptaciones necesarias

| Área | Reutilizable | Adaptación iOS pendiente |
| --- | --- | --- |
| Formularios, tablas, reglas y SQL | Motor y HTML de la raíz. | Probar pantalla táctil, teclado, foco, diálogos, tamaños de texto y VoiceOver. |
| Base local | Modelo IndexedDB, definiciones, importación y migraciones existentes. | Elegir una identidad y origen WKWebView permanentes y verificar la conservación al actualizar. Los datos de Safari y de una app instalada pertenecen a perfiles distintos. |
| Claves y conexión | Contrato del puente WorkspaceSecureStore. | Implementar load/save/remove con Keychain. Android Keystore y el código Java actual no se trasladan a iOS. |
| Backup JSON y JSONL | buildBackupData, wsSaveText y confirmación de fecha en wsLocalBackup. | Implementar saveDocument con el selector del sistema, confirmar solo después de escribir y devolver cancelación explícita. Si se recuerda un destino, gestionar su autorización persistente de iOS; un FileSystemFileHandle del navegador no equivale a una referencia de documentos iOS. |
| Dropbox | OAuth/PKCE y control de revisiones/conflictos del motor. | Adaptar openExternal y el retorno autorizado al contexto iOS. Usar el App key público de distribución, sin incorporar tokens ni App secret al código. Probar ida y vuelta antes de dar el flujo por operativo. |
| Avisos | Reglas, campos de fecha y plugin Local Notifications. | Verificar permisos, programación/cancelación, límites de iOS y recuperación al abrir. Ajustar detección y etiquetas del sistema para no presentar iOS como Android. |
| Compilación | Preparación del HTML y verificaciones de versión/hash. | Agregar proyecto iOS y flujo de GitHub Actions con runner macOS/Xcode; configurar firma y distribución solo en la etapa que las requiera. |

## Contrato del puente nativo

El HTML ya utiliza estas operaciones de WorkspaceSecureStore; la implementación Swift debe mantener el contrato y los errores comprensibles:

| Operación | Entrada y respuesta | Comportamiento requerido |
| --- | --- | --- |
| publicConfig | Sin entrada; configuración pública, por ejemplo dropboxAppKey. | Nunca devuelve secretos de una instalación. |
| save | slot y value; confirmación de éxito. | Almacena la conexión o clave correspondiente en el dispositivo. |
| load | slot; respuesta con value cuando existe. | Recupera el valor del slot autorizado o informa ausencia/error. |
| remove | slot; confirmación. | Elimina solo el dato de ese slot. |
| openExternal | url; confirmación o error. | Abre el flujo externo admitido de autorización, respetando las restricciones de destino del puente. |
| saveDocument | content, name, mime; respuesta cancelled. | Admite JSON/JSONL, Markdown, PDF y paquetes propios. Debe aceptar encoding utf8 o base64 y escribir los bytes decodificados, con límites equivalentes; nunca informa éxito por solo abrir el selector. La fecha avanza después de la confirmación de escritura. |

Los slots deben validarse como en las plataformas existentes, incluido backup para la clave de recuperación opcional. PDF.js, jsPDF y la fuente se incluyen en el mismo HTML; hay que probar módulos/worker Blob y Web Crypto/CompressionStream en WKWebView y Safari. La clave de apertura de un paquete ajeno no debe reemplazar la clave del backup activo. Los colores o gráficos del PDF no se convierten en registros por extraer su texto. El backup no exporta claves, tokens, material de firma ni autorizaciones locales de archivos. No se cambia la identidad de registros al mover un backup entre plataformas.

## Etapas de integración

1. **Prueba web sin cuota de Apple.** Servir el HTML por HTTPS y probarlo en Safari con un iPhone/iPad real. Registrar diferencias de archivos, almacenamiento y accesibilidad. Agregar a la pantalla de inicio es una opción; el funcionamiento offline de una PWA necesita su implementación y prueba, no se supone por usar HTML.
2. **Proyecto y simulador.** Agregar la plataforma iOS compatible con las versiones fijadas, copiar el mismo HTML, implementar el puente y compilar en un runner macOS con Xcode. Un build de simulador o sin firma no es una aplicación instalable para cualquier iPhone ni una validación de VoiceOver en el teléfono.
3. **Prueba en dispositivo.** Elegir el circuito de firma autorizado. La prueba personal con cuenta gratuita mediante Xcode tiene restricciones y requiere volver a aprovisionar; no sustituye una distribución de beta a otras personas.
4. **Beta distribuible.** Solo cuando se decida asumir el costo, configurar Apple Developer Program, App Store Connect, certificados y perfiles, y credenciales del flujo como secretos. GitHub puede usar macOS para compilar y firmar sin instalar Xcode en la PC de Katherine. Las personas que prueban instalan TestFlight; cada build tiene un plazo de prueba de hasta 90 días y la primera beta externa requiere revisión.

La prioridad presupuestaria actual es probar la opción web antes de pagar una membresía anual. Este documento no autoriza compras, cambios de cuenta ni publicación en App Store Connect. Un futuro flujo deberá declarar expresamente si produce un build de simulador, una IPA firmada o una distribución TestFlight.

## Criterios de aceptación

- El hash del HTML empaquetado coincide con el de main y con el manifiesto de la versión.
- Crear, editar y consultar desde la interfaz visual y SQL conserva UID, KathWare ID, historial y campos no editados. Las propuestas de IA siguen requiriendo revisión y aprobación.
- Guardar, cancelar o fallar un backup produce el estado y la fecha correctos. Importar conserva los controles de identidades y compatibilidad.
- Claves y conexión se recuperan en la misma instalación y están fuera de los archivos exportados. Las cancelaciones y errores no dejan estados de éxito falsos.
- Actualizar sobre una instalación anterior conserva la base local y sus preferencias. Cambiar de Safari a la app se prueba como traslado de backup, no como base automáticamente compartida.
- Avisos, Dropbox, selección de documentos, diálogo de IA y acciones principales se comprueban con VoiceOver en dispositivo real; se registran también los resultados de teclado, zoom y texto grande.
- La entrega identifica commit, versiones, hashes, circuito de firma, pruebas hechas y pruebas pendientes. Katherine conserva la validación final.

## Fuentes oficiales consultadas

- [Capacitor iOS v8](https://capacitorjs.com/docs/v8/ios).
- [Local Notifications v8](https://capacitorjs.com/docs/v8/apis/local-notifications).
- [Selector de documentos de iOS](https://developer.apple.com/documentation/uikit/uidocumentpickerviewcontroller).
- [Keychain services](https://developer.apple.com/documentation/security/keychain-services).
- [Firma de Xcode en GitHub Actions](https://docs.github.com/en/actions/how-tos/deploy/deploy-to-third-party-platforms/sign-xcode-applications).
- [Cuenta de desarrollador y prueba personal](https://developer.apple.com/help/account/basics/about-your-developer-account).
- [TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview).
