# Revisiones oficiales y retrocesos

Cada revisión que Katherine recibe para probar debe estar en `main`, incluso si
todavía tiene errores. El estado de candidata o prueba se documenta por separado.
Una rama de trabajo puede servir durante el desarrollo; la entrega no termina
hasta que el código y los archivos distribuidos estén en main.

## Antes de entregar

1. Partir del main actual y conservar los cambios ajenos.
2. Preparar una sola versión de WorkSpace.html para navegador y contenedor Android.
3. Actualizar revisión visible, WORKSPACE_VERSION, versionCode y versionName. Mantener
   applicationId y firma persistente para conservar la instalación y sus datos.
4. Actualizar README, version.md, manuales afectados, catálogo, ejemplos y pruebas.
5. Validar con fixtures ficticios y declarar por separado las comprobaciones hechas
   y las que requieren el teléfono, conexiones reales o lector de pantalla.
6. Guardar la APK pública en releases/ y un manifiesto de entrega con sus hashes y
   el hash del HTML. Las configuraciones y registros personales se guardan fuera
   del repositorio público.
7. Incorporar los cambios a main y verificar por lectura desde GitHub que los
   archivos publicados coinciden con los entregados. Después avisar a Katherine.

## Si hay un error

Corregir con un commit nuevo o revertir los commits afectados mediante git revert.
Conservar el historial; no borrar la revisión ni forzar main para ocultarla.
Registrar en version.md la revisión afectada, el fallo observado, el commit
corregido o revertido, la revisión de reemplazo y su validación.

Si se recupera un motor anterior para Android, empaquetarlo como una revisión
nueva con versionCode mayor al instalado y con la misma identidad y firma. Así se
puede instalar como actualización. Verificar compatibilidad de los datos; no
proponer desinstalar para hacer un retroceso rutinario.

## Corrección de publicación de la revisión 27

La APK 27 se entregó primero mientras el HTML y los manuales seguían en la rama
work/rev27-sync-ai-sql, commit 0951f978238a3e2b5d560797380bac6ae4c3e021.
Main seguía en la revisión 26, commit 12beeeac216737276e1367048559ab605914dfc8.
La corrección incorpora a main la revisión entregada, su APK y su documentación,
sin cambiar el motor de la APK. La comparación byte a byte confirma que el HTML
publicado es el mismo que contiene la aplicación Android. Esta corrección registra
una entrega incompleta; no es un retroceso de código ni declara estable la revisión.

## Corrección funcional en la revisión 28

Sustituye para pruebas a la revisión 27 de main (`9c809337722be953b37e3ce269113f0eddbde599`).
El lote por tipo funcionaba desde SQL, pero el asistente perdía la selección de
definiciones y exigía estructuras completas para un cambio parcial de título.
Se corrige el recorrido y se agrega una regresión con selección de 123 secciones,
respuesta simulada, revisión, aprobación, aplicación y reapertura. La revisión 27
y sus artefactos se conservan. La APK 28 mantiene identidad, firma y origen web;
el HTML entregado es el mismo que el publicado en main. Los límites físicos se
registran en [Testing-rev28.md](Testing-rev28.md).
