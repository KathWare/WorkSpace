/* KWComment WS:MODULO KSQL — Primera interfaz portable del motor: el adaptador aporta analizador, validación, almacenamiento y transacción. */
(function(root){
 "use strict";
 /* KWComment WS:FUNCION createKSQL — Cada instancia mantiene sus propias propuestas privadas, sin otra base ni ejecución de código generado. */
 function createKSQL(adapter){
  for(const name of ["parse","prepare","apply","schema"])if(typeof adapter[name]!=="function")throw Error("Falta el adaptador KSQL: "+name);
  const tickets=new WeakMap();
  const clone=value=>structuredClone(value);
  /* KWComment WS:FUNCION freeze — Inmoviliza la vista pública de una propuesta, conservando el original dentro del motor. */
  function freeze(value){if(value&&typeof value==="object"){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  /* KWComment WS:FUNCION parse — Verifica el tipo y tamaño de entrada antes de usar el analizador existente. */
  function parse(sql){
   if(typeof sql!=="string"||!sql.trim())throw Error("Escribí una instrucción KSQL.");
   if(sql.length>32000000)throw Error("La instrucción supera el límite local de KSQL.");
   return adapter.parse(sql);
  }
  /* KWComment WS:FUNCION prepare — Valida sin escribir y devuelve una vista inmutable; ningún resultado público autoriza modificaciones adicionales. */
  async function prepare(sql){
   parse(sql);const prepared=await adapter.prepare(sql);
   const changes=clone(prepared.changes||[]),results=clone(prepared.results||[]);
   const ticket=freeze({dialect:"KSQL",version:"0.1.0",changes,results,hasChanges:changes.some(change=>change.type!=="resumen")});
   tickets.set(ticket,{prepared,state:"ready"});return ticket;
  }
  /* KWComment WS:FUNCION apply — Exige aprobación explícita y consume una propuesta una sola vez; el adaptador comprueba concurrencia dentro de IndexedDB. */
  async function apply(ticket,options={}){
   const entry=tickets.get(ticket);
   if(!entry||entry.state!=="ready")throw Error("La propuesta KSQL no está disponible; volvé a prepararla.");
   if(options.approved!==true)throw Error("Revisá y aprobá la propuesta KSQL antes de aplicar.");
   if(!ticket.hasChanges)throw Error("La consulta no contiene cambios para aplicar.");
   entry.state="applying";
   try{await adapter.apply(entry.prepared);entry.state="applied";return {status:"applied",changes:ticket.changes.length};}
   catch(error){entry.state="invalid";throw error;}
  }
  /* KWComment WS:FUNCION discard — Descarta la propuesta local sin escribir ni alterar los registros. */
  function discard(ticket){const entry=tickets.get(ticket);if(entry?.state!=="ready")return false;entry.state="discarded";return true;}
  /* KWComment WS:FUNCION query — Solo admite un plan de lectura; nunca prepara escrituras cuando se solicita una consulta. */
  async function query(sql){
   const plan=parse(sql),mutations=["operations","bulkOperations","sqlRules","imports"];
   if(mutations.some(key=>plan[key]?.length)||plan.definitions||plan.settings||!plan.queries?.length)throw Error("KSQL.query admite únicamente consultas de lectura.");
   const ticket=await prepare(sql);if(ticket.hasChanges)throw Error("La consulta preparó cambios inesperados.");discard(ticket);return ticket.results;
  }
  return Object.freeze({dialect:"KSQL",version:"0.1.0",parse,prepare,apply,discard,query,schema:()=>freeze({...clone(adapter.schema()),dialect:"KSQL",version:"0.1.0",compatibleDialect:"WorkSpace SQL"})});
 }
 if(typeof module==="object"&&module.exports)module.exports={createKSQL};
 else root.createKSQL=createKSQL;
})(globalThis);
