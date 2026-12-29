# Próximas implementaciones de WorkSpace

## Prioridades actuales

Los modos disponibles son Básico y Desarrollador. Enterprise se posterga. PDF/Markdown y paquetes propios se incorporan con límites explícitos; la próxima batería funcional parte del [análisis de MyTherapy](MyTherapy-Engine-Review.md): recurrencias, ocurrencias únicas, movimientos y reversos, acciones de avisos, cuestionarios e informes accesibles. OneDrive y Google Drive siguen pendientes como proveedores.

## Después de la primera estable

29/12/2026. Katherine confirmó la sincronización Dropbox Android y pidió la primera estable 1.5.0. La prioridad siguiente es ampliar los proveedores sin duplicar el motor ni exigir que cada persona registre una aplicación.

| Integración | Estado y trabajo previsto |
| --- | --- |
| Microsoft OneDrive | Pendiente. Conexión OAuth del editor, carpeta de aplicación de Microsoft Graph y control de revisiones/ETag. Mantener el flujo visual de Configuración y los estados por destino. |
| Google Drive | Pendiente. Definir si el backup se ubica en una carpeta visible o en appDataFolder; esta última es oculta y no se comparte. Registrar OAuth por plataforma, elegir scopes y conservar revisión y recuperación ante conflictos. |
| iOS | Integración documentada, sin proyecto nativo ni IPA. Conservar HTML y contrato SQL, adaptar archivos, Keychain, notificaciones y autorización, y comprobar VoiceOver. |
| Windows | Incorporar firma Authenticode y ampliar las pruebas físicas de actualización, NVDA, avisos y sincronización. |

Para OneDrive y Drive se reutilizará el coordinador de sincronización, con estados, credenciales y revisión propia por proveedor. La base común y las confirmaciones de cambios incompatibles seguirán protegiendo las copias. Antes de ofrecer esos destinos se verificará autorización renovable, descarga/subida, revocación, fallos, edición concurrente y recuperación en cada plataforma. No hay controles de conexión que simulen un proveedor todavía no implementado.

Fuentes: [Microsoft Graph: app folder](https://learn.microsoft.com/en-us/graph/onedrive-sharepoint-appfolder) · [Google Drive: appDataFolder](https://developers.google.com/workspace/drive/api/guides/appdata).

El siguiente lanzamiento público tendrá un borrador con HTML, EXE, MSI y APK. Katherine descargará los paquetes nuevos de GitHub y los reemplazará en sus enlaces Dropbox; el post se revisará después. No se publica un post ni se sustituyen archivos de Dropbox durante esta tarea.

## Capacidades posteriores

- Ampliar las pruebas de actualización, notificaciones y accesibilidad en dispositivos reales.
- Diseñar cuentas, roles, espacios compartidos, concurrencia y auditoría de equipo antes de ofrecer colaboración Enterprise. El perfil actual administra una base local.
- Evaluar IA local con modelos, hardware, datasets aprobados y mediciones separadas; el historial no inicia entrenamiento por sí solo.
- Evaluar exportación PDF, ayuda guiada y accesos favoritos con personas usuarias, conservando la navegación por teclado.

[Historial de decisiones y entregas](../version.md) · [Arquitectura y límites](Architecture-rev31.md).
