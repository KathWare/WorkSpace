# Agenda y actividad local

Desde las acciones principales, elegí **Agenda y actividad**, o Configuración → Notificaciones y avisos → Agenda y actividad local. Disponible en los tres modos sin activar una IA.

- Escribí título, fecha y hora local futura; elegí una vez, cada día o cada semana.
- Para recordar revisar una regla manual habilitada, elegila y elegí su sección. En el aviso, pulsá **Revisar regla**. La agenda abre el recorrido manual existente, con selección explícita de registros y revisión previa. No se aplican cambios automáticamente ni se inventan entradas requeridas.
- Podés marcar un aviso revisado y quitar entradas sin perder su historial reciente. **Leer avisos pendientes** utiliza una voz indicada por el sistema como local, solo al pulsar; si no hay voz local disponible, utilizá tu lector de pantalla.
- Al vencer un recordatorio se registra actividad pendiente y se anuncia un aviso. Si ya consentiste notificaciones del navegador, se muestra una notificación de sistema con una cantidad de avisos, no su contenido. Los eventos se reclaman en una transacción local para evitar duplicados entre pestañas.
- Mientras la app esté abierta, la comprobación se realiza cada 30 segundos y al recuperar visibilidad. Al reabrir, se recupera un aviso por entrada que venció durante la ausencia. Las recurrencias se recalculan a su hora local; no se recupera cada repetición pasada.
- Los avisos nativos Android por fechas de los registros mantienen su configuración independiente. No prometemos ejecución precisa ni reglas en segundo plano, con la aplicación cerrada, el equipo apagado o la app suspendida. Para ello se necesita integrar y verificar un motor nativo. El dictado puede realizarse con el teclado o tecnología asistiva del dispositivo; no se agrega reconocimiento remoto.

### Contrato y límites

Las entradas de agenda e historial son preferencias/estado del dispositivo en el almacén config de IndexedDB, clave `workspaceAssistantScheduleV1`. Contienen identificador, título, próxima fecha, frecuencia, y referencias opcionales a regla/sección. No integran el backup portable, no se sincronizan ni se envían al modelo. Una importación no activa agenda nueva. Máximo 100 entradas y 200 eventos de historial reciente. No se vinculan cuentas ni disparan acciones externas.

Revisión manual: volver a comprobar que la regla sigue habilitada, admite el evento manual y corresponde a la sección. Se reutiliza la UI existente con validación y confirmación; no se ejecuta SQL directo en el temporizador. Las reglas automáticas por cambios de registro existentes no se modifican.

### Evidencia

`node tests/assistant-schedule.cjs` prueba en el HTML real mediante jsdom e IndexedDB simulado: crear desde UI, recurrencia, evitar aviso duplicado, conservar datos al abrir revisión, marcar revisado, recuperar sin repetir vencimientos y validar fecha. Permisos, voz real, segundo plano, lectores de pantalla y alarmas físicas necesitan prueba manual; no se declara verificación de estos puntos.
