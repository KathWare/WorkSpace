# Pruebas de WorkSpace 1.6.0-work.45

## Alcance

La candidata usa el mismo HTML en navegador, Android y Windows. Android conserva el identificador y certificado de actualización. Windows conserva la identidad y el perfil WebView2. Los paquetes y hashes se publican en la [entrega](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-work.45).

## Comprobaciones

- La prueba manual de la vista de aprendizaje en Chrome con JAWS fue confirmada por Katherine.
- La prueba sintética de aprendizaje cubre 30 registros con textos largos, paginación, búsqueda completa, lectura y edición por partes y conservación al guardar.
- Las pruebas de reglas y respuestas simuladas cubren cierres SQL, referencias a parámetros, respuestas estructuradas incompletas y reintentos.
- El flujo conjunto ejecuta la batería en Android y Windows, comprueba los bytes HTML y verifica la firma persistente Android.
- El estado Authenticode de Windows queda registrado en windows-manifest.json. Las pruebas físicas con Ferda, TalkBack y lectores de Windows en los paquetes instalados siguen pendientes.

## Ejecutar la batería

Desde la raíz, ejecutar `npm ci --prefix tests --ignore-scripts` y `npm test --prefix tests` con Node 24. Las pruebas usan datos ficticios y proveedores simulados. Los resultados de los paquetes quedan en los manifiestos de la entrega.

## Verificación en dispositivos

1. Instalar sobre la versión anterior y comprobar que el perfil y la base se conservan.
2. Abrir aprendizaje, cambiar de página, buscar un texto al final de un campo y leerlo por partes.
3. Preparar una solicitud de IA sin enviarla y comprobar el foco y la conservación del borrador.
4. Comprobar la sincronización y los avisos en el dispositivo con sus permisos habituales.

## Compilación verificada

La [ejecución 52772750913](https://github.com/KathWare/WorkSpace/actions/runs/52772750913) terminó correctamente para Android y Windows desde `59d84b3f1b0dd4c7924a6d9a7a1fa90f7f029232`. Los manifiestos confirman el mismo SHA-256 del HTML en ambas plataformas. Android usa la firma persistente y versionCode 45. Windows genera EXE y MSI con versión 1.6.45 y estado Authenticode NotSigned.
