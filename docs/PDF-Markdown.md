# PDF y Markdown en el editor

En **Borradores → PDF y Markdown**, **Leer PDF a Markdown** abre un archivo local de hasta 25 MiB. Se extrae su capa textual página por página, se conserva el borrador anterior y se crea otro con el texto convertido. Revisá el orden de columnas antes de guardar la información como registros.

Un PDF protegido requiere su contraseña válida, solo para esa apertura. La app admite hasta 1.000 páginas por conversión. Un documento sin texto extraíble informa que necesita OCR; no crea un borrador vacío como si se hubiera leído correctamente. Gráficos, imágenes, colores e iconos no se convierten en datos estructurados. En particular, los estados visuales de una grilla de salud no pueden inferirse del texto que falta.

**Exportar Markdown a PDF** genera un PDF local con texto seleccionable, títulos, listas y tablas paginadas, con una fuente Unicode incluida. Los enlaces se muestran también por su destino y las imágenes por su texto alternativo. No descarga imágenes ni recursos externos. Si la fuente no contiene un carácter, se representa por su código Unicode y se informa; no se elimina silenciosamente.

El límite del Markdown es 1.000.000 de caracteres. No reproduce el diseño exacto del PDF original, ni dibuja los gráficos del informe de referencia. El PDF exportado conserva un orden sencillo de lectura y texto seleccionable; todavía no declara conformidad PDF/UA ni una estructura de tablas etiquetada. El Markdown editable sigue siendo la fuente estructurada para revisar el contenido con lector de pantalla.

Android y Windows guardan los bytes mediante el selector de documentos, con cancelación explícita. El navegador usa su selector o prepara una descarga, según sus capacidades. La operación no cambia el archivo recordado del backup ni su fecha. Los borradores independientes no forman parte del backup de registros: guardá el contenido en una sección o descargalo para trasladarlo.

La conversión no llama a Gemini/OpenAI ni envía el documento a servicios externos. Se incluyen PDF.js 6.5.438, jsPDF 4.2.1 y DejaVu Sans en el mismo HTML, con [versiones y hashes](Document-Dependencies.json) y [licencias](Third-Party-Documents.md). La app no requiere CDN. Para verificar esas copias, ejecutá `python3 scripts/document-bundles.py` después de instalar las dependencias fijadas de `tests`; `--write` vuelve a incluir los mismos bytes verificados.

Las pruebas generan y leen un PDF real de cuatro páginas con 100 filas de tabla, acentos y Unicode; comprueban el contenido final, la conservación del borrador anterior, bytes nativos exactos, cancelación y mensajes de PDF sin texto o con contraseña. Las pruebas físicas de WebView y lector de pantalla continúan siendo necesarias.
