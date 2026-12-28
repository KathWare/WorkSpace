## Seguimiento del 28/12/2026

La revisión 29 incorpora modos, backup local, SQL para IA, memoria y dataset de ejemplos aprobados. Próximos pasos:

- Windows Tauri 2 ya tiene instaladores EXE/MSI x64 publicados desde GitHub Actions. Completar la prueba física con NVDA e incorporar un certificado Authenticode de confianza. Ver [Windows.md](Windows.md).

- Configurar las credenciales de OpenAI y la API de GitHub en una sesión posterior, manteniendo secretos fuera del código. Ambos proveedores de IA ya comparten el protocolo SQL de la app.
- Elegir modelo local, formato de entrenamiento, evaluación separada y hardware antes de entrenar con el dataset. El diario no ejecuta entrenamientos por sí solo.
- Evaluar con usuarios el modo simple: recorrido inicial guiado, ayuda por tarea y accesos favoritos. No agregar más controles al inicio sin una prueba de uso.
- Probar la actualización Android, el selector de documentos y los encabezados con lectores de pantalla reales.

# Próximas versiones de WorkSpace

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
