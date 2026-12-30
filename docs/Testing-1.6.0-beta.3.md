# Validación de 1.6.0-beta.3

Build 42. Candidata de prueba con el mismo HTML en navegador, Android y Windows. Conserva identidad Android, certificado persistente, origen y upgradeCode Windows. La publicación estable requiere la validación de Katherine.

## Cambios y pruebas

- El campo principal ya no reconstruye el selector al escribir. La búsqueda del selector espera una pausa y respeta composición de texto.
- La preparación de registros y SQL cede tiempo a la interfaz, cancela resultados obsoletos y conserva los valores completos. Para contextos grandes se ofrece descargar el SQL.
- El límite local es de 32.000.000 de caracteres. Después del consentimiento, entradas SQL superiores a 1.000.000 de caracteres se cuentan con el proveedor. Gemini informa su límite; OpenAI recibe la solicitud con truncamiento desactivado.
- Las pruebas sintéticas de conteo verifican éxito, rechazo por capacidad, errores y conservación de texto largo. Comparan SQL síncrono y por grupos y verifican cancelación. Se comprueba sintaxis de scripts.
- El informe de Ferda contiene ANR asociados a pantalla apagada y una excepción antigua de voz. No incluye una traza del bloqueo al redactar. Queda pendiente medir con Ferda y NVDA físicos.

## Compilación

La ejecución de GitHub Actions verifica las suites del motor, compila Android con firma persistente y Windows con Tauri, y compara los HTML empaquetados. La [ejecución 52743629796](https://github.com/KathWare/WorkSpace/actions/runs/52743629796) terminó correctamente con 27 pruebas automatizadas de script, APK firmada con el certificado persistente y EXE/MSI Windows 1.6.42. Los hashes de los cuatro archivos coinciden con los manifiestos y los digests de [la candidata publicada](https://github.com/KathWare/WorkSpace/releases/tag/v1.6.0-beta.3). EXE y MSI figuran como `NotSigned`; Windows puede advertir sobre el editor desconocido. La validación física con lectores de pantalla sigue pendiente.
