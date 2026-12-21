# Instrucciones para asistentes que trabajan en Workspace

- Leé [Contrato del motor](docs/Engine-Contract.md), [Guía para IA](docs/AI-Guide.md) y [Manual](docs/Manual.md) antes de proponer cambios.
- El HTML es autónomo y guarda datos en IndexedDB. Las reglas son definiciones declarativas JSON con un editor SQL limitado. No agregues ejecución de código arbitrario.
- Conservá la separación entre motor público y configuraciones privadas. Usá únicamente ejemplos ficticios; nunca agregues claves, URLs internas, backups o datos reales al repositorio.
- Para una función expresable con reglas existentes, proponé una configuración exportable. Si hace falta cambiar el motor, explicá qué operación falta y prepará el cambio de código por separado.
- Conservá UID y referencias al actualizar definiciones. Validá con el editor y con datos sintéticos. No actives reglas nuevas ni ejecutes cambios sobre registros reales sin autorización.
- Si modificás el contrato, actualizá el manual, el README incluido en HTML, los ejemplos y el historial de versiones. Documentá compatibilidad y accesibilidad.
- El asistente opcional solicita consentimiento para enviar contexto. Las claves pueden guardarse cifradas en una bóveda local fuera de las exportaciones; nunca incluyas secretos en el código. No agregues claves al código ni datos privados a ejemplos.
