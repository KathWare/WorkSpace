# Validación de 1.6.0-beta.1

29/12/2026. Motor HTML build 40, APK versionCode 40 y contenedor Windows 1.6.40. La entrega comparte el mismo HTML y conserva identidades, origen, upgradeCode y certificado Android. Es una candidata de prueba.

## Resultado local

`npm test` desde `tests/`: **24 suites, salida 0**, incluidas las 22 de la entrega urgente y las nuevas `documents-packages.cjs` y `health-model.cjs`. Se verificó adicionalmente la ayuda/configuración y la auditoría de fuente tras regenerar el manual incluido.

- Las regresiones anteriores mantienen el formulario de campos corregido, los siete tipos SQL, las identidades, selección/consentimiento de IA, reglas, datos estructurados, sincronización y fechas/destinos de backups.
- Los destinos JSON y `.kwbackup` se recuerdan por separado al reabrir. Cambiar de formato no sobrescribe el otro archivo; cancelar no cambia la fecha de éxito.
- Paquetes JSON/WorkSpace y reglas: compresión real, cifrado Web Crypto, apertura con clave en otra instalación, nonce distinto por escritura, clave incorrecta o contenido dañado rechazados sin importación, versión desconocida rechazada y secretos fuera del backup. La clave de apertura de otro paquete no modifica la del backup activo.
- Dropbox simulado por archivo y revisión: envío `.kwbackup`, combinación de cambios compatibles en paquetes cifrados, conexión/clave recuperadas al reabrir y vuelta a JSON conservando ambos archivos.
- Generación real de un PDF de cuatro páginas y lectura con PDF.js: 100 filas de tabla, texto final, acentos/Unicode y texto seleccionable. Revisión visual de páginas inicial y final del PDF ficticio; se verifican saltos, tabla y márgenes. La importación visual conserva el borrador anterior y crea uno nuevo. Sin texto, contraseña incorrecta, cancelación y bytes nativos tienen regresión.
- Modelo SQL ficticio: seis secciones, nueve elementos, estados agrupados, media/mínimo/máximo, saldo de movimientos y regla aritmética de cuestionario. No es una implementación completa de MyTherapy.
- Android/Windows tienen contratos de guardado UTF-8/base64 y MIME PDF/paquetes. El puente Windows transmite los bytes exactos en la prueba simulada.
- `python3 scripts/document-bundles.py` verifica versiones y hashes de PDF.js, worker, jsPDF y fuente incluidos. `npm run web:prepare` confirma copia byte por byte del HTML para Windows y coherencia de versión del contenedor. Los dos scripts Python nuevos pasan la comprobación de sintaxis.

Comentarios propios del HTML: **1.568**, todos con `KWComment` (40 HTML, 143 CSS, 1.385 JavaScript). [Mapa regenerado](Source-Map.md): 19 módulos y 1.042 funciones/manejadores. Las dependencias incluidas conservan sus licencias y no se cuentan como código propio.

## Revisión de informes

Se extrajo y comparó la estructura de diez informes MyTherapy, de marzo a diciembre, y se inspeccionó visualmente el diseño de un informe de nueve páginas. Se identificaron planes, demanda/inactivos, notas, mediciones, ánimo, cuestionarios y actividad. Los datos personales y PDF no se agregaron al repositorio; [el análisis](MyTherapy-Engine-Review.md) y [el ejemplo](../examples/health-demo.sql) usan categorías generales y datos ficticios.

## Verificación nativa

El workflow conjunto compila primero Android con el certificado persistente, verifica identidad/versión/HTML y entrega su APK al trabajo Windows. Windows ejecuta de nuevo la batería, compila con Tauri, comprueba el HTML compartido y publica los cuatro formatos con hashes y estado Authenticode.

La ejecución y la comprobación de los artefactos se incorporan aquí cuando terminen; preparar el flujo no equivale a haber compilado. Durante la compilación los manifiestos del repositorio conservan los datos reales anteriores; el manifiesto del artefacto de entrega registra el resultado verificado.

## Límites y comprobaciones de uso pendientes

Las pruebas locales usan JSDOM, IndexedDB y proveedores/red simulados; la conversión PDF sí usa las bibliotecas reales. Se verificó la composición del PDF ficticio, sin afirmar prueba física de todos los motores WebView o de NVDA/Ferda. Quedan las pruebas en los dispositivos, actualizaciones, permisos, Dropbox real de esta candidata y notificaciones. PDF sin capa textual necesita OCR; los gráficos/iconos no se infieren como registros y el PDF exportado aún no declara conformidad PDF/UA. El planificador completo de MyTherapy, informes gráficos accesibles e iOS siguen pendientes según sus guías.

## Publicación posterior

La ejecución [52595265124](https://github.com/KathWare/WorkSpace/actions/runs/52595265124) completó Android y Windows con éxito y publicó la [candidata beta.1](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-beta.1), con nombres WorkSpace y diez assets. Su metadata se revisó; la verificación completa descargando los diez artefactos de la sucesora se documenta en [beta.2](Testing-1.6.0-beta.2.md). No se confunden los binarios de ambas revisiones.
