# Pruebas del HTML de trabajo, build 37

Motor 1.5.1-work.1. Se corrige el motor 1.5.0 sin cambiar identidades, formato del backup, base IndexedDB, firmas ni paquetes nativos. Modo trabajo: HTML únicamente. El commit de publicación utiliza [skip ci]; la release estable y sus cuatro archivos no se reemplazan.

## Casos reproducidos

La suite work-context.cjs usa IndexedDB y HTTP simulados con datos ficticios. Comprueba 137 elementos, uno archivado y un texto de 5.000 caracteres; todos quedan completos en el contexto de sección. Incluye su regla y excluye una sección ajena. La búsqueda y Seleccionar todos los resultados abarcan todas las páginas. El cambio del sufijo « (Copia)» se valida, aprueba y aplica a los 137, conservando notas, UID y códigos.

También comprueba contextos vacío/global explícitos, consentimiento invalidado, bloqueo por tamaño sin recorte ni llamada al proveedor, y respuesta MAX_TOKENS guardada con etapa/motivo sin la clave. Las pruebas previas de selección de 123 definiciones y parches de reglas siguen cubriendo selección, conservación de estructura, revisión y aprobación.

No se usó el backup laboral como fixture ni se ejecutaron sus solicitudes. La nueva instantánea prestada confirma cuatro intentos adicionales de 1.5.0 sin respuesta válida, pero no contiene diagnóstico suficiente para determinar su causa. La nueva instrumentación permite identificarla en la próxima prueba real sin reconstruir una respuesta ausente. No se llamó a Gemini ni OpenAI reales durante estas pruebas.

## Resultado

La comprobación de comentarios y sintaxis encontró 1.527 comentarios KWComment (40 HTML, 143 CSS, 1.344 JavaScript), sin comentarios propios sin prefijo. El mapa de código se actualiza desde los comentarios sintácticos. El manifiesto distingue web build 37 de los nativos build 36 y conserva sus hashes.

Las veinte suites de npm test terminaron con código 0: diecinueve suites previas y work-context.cjs. Las regresiones de selección de definiciones, parches de reglas, consentimiento, claves, backup y Dropbox también pasaron. No se presenta la simulación como prueba física con NVDA/Ferda ni como verificación de una respuesta futura del modelo. El límite preventivo de contexto es un millón de caracteres; la estimación de tokens no sustituye los límites o costos del proveedor. Los lotes de escritura conservan su máximo de operaciones, independiente de cuántos registros puedan compartirse.

HTML: SHA-256 9a8626bc31d58be58ad180f1cc450f22f0b8080120902998653afcf8059f067c, 1017559 bytes. Mapa: 17 módulos de auditoría y 1.010 funciones/manejadores comentados. APK, instaladores y configuraciones de contenedores conservados, comprobados contra HEAD y el manifiesto.
