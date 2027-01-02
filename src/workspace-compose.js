/* KWComment WS:MODULO workspaceCompose — Una entrada de conversación y un adjunto, compartidos por captura manual, Dropbox y Android. */
globalThis.wsComposeAttachment=(()=>{
 const input=$("wsAttachFile"),status=$("wsAttachmentStatus"),form=$("wsCommandForm");
 let file=null;
 const options=adminNode("details");options.id="wsConversationOptions";options.append(adminNode("summary","Opciones de conversación"));
 const clear=$("wsClearCommand");if(clear)options.append(clear);
 const remove=adminButton(options,"Quitar archivo adjunto",()=>set(null));remove.disabled=true;
 form.append(options);
 /* KWComment WS:FUNCION setComposeFile — Conserva el adjunto anterior si la nueva selección es inválida; no lee ni envía mientras se redacta. */
 function set(next){
  if(next){
   if(!/\.(txt|md|markdown|csv|json|pdf)$/i.test(next.name))throw Error("Adjuntá TXT, Markdown, CSV, JSON o PDF.");
   const limit=/\.pdf$/i.test(next.name)?25*1024*1024:256*1024*1024;
   if(!Number.isFinite(next.size)||next.size>limit)throw Error("El archivo supera "+(limit/1024/1024)+" MiB.");
  }
  file=next;input.value="";remove.disabled=!file;
  status.textContent=file?"Adjunto: "+file.name+" · "+file.size.toLocaleString("es-AR")+" bytes. Se analizará al pulsar Enviar.":"Sin archivo adjunto.";
  document.dispatchEvent(new Event("ws-attachment-change"));
 }
 input.onchange=()=>{const next=input.files?.[0];if(!next)return;try{set(next);}catch(error){input.value="";status.textContent=error.message+(file?" Se conserva el adjunto anterior.":"");}};
 /* KWComment WS:FUNCION captureComposeText — Trata el texto externo como documento, sin convertirlo en instrucciones ni crear registros. */
 function capture(text,name=""){
  if(typeof text!=="string"||text.length>524288)throw Error("El texto compartido supera el límite de 512 KB.");
  if(file)throw Error("Ya hay un adjunto. Revisalo o quitalo antes de recibir otro.");
  const filename=String(name||"Texto compartido").replace(/[\\/\r\n]/g," ").slice(0,120);
  set(new File([text],/\.(txt|md|markdown|csv|json)$/i.test(filename)?filename:filename+".txt",{type:"text/plain"}));
  $("wsCommandText").focus();announce("Texto recibido como adjunto. Escribí qué querés hacer y pulsá Enviar.");
 }
 /* KWComment WS:FUNCION showConversationResponse — Lee respuestas como Markdown saneado y limita los nodos visibles sin perder el historial de registros. */
 const log=adminNode("section");log.id="wsConversationLog";log.setAttribute("aria-label","Conversación reciente");form.append(log);
 document.addEventListener("ws-chat-response",event=>{
  const exchange=adminNode("details");exchange.append(adminNode("summary",wsShortText(event.detail.question,100)));
  const answer=adminNode("div");answer.className="task-detail";
  exchange.ontoggle=()=>{answer.replaceChildren();if(exchange.open)answer.innerHTML=renderMarkdown(event.detail.answer);};
  exchange.append(answer);log.append(exchange);while(log.children.length>8)log.firstElementChild.remove();
 });
 /* KWComment WS:FUNCION receiveNativeCapture — Consume la cola Android solo después de conservar el texto como adjunto y deja lo pendiente cuando hay otro abierto. */
 const timer=setInterval(()=>{
  if(!globalThis.workspaceReady)return;clearInterval(timer);
  const native=window.Capacitor?.Plugins?.WorkspaceCapture;if(!native)return;
  let pulling=false;
  const pull=async()=>{if(pulling||file)return;pulling=true;try{const next=await native.peek();if(!next?.id||typeof next.text!=="string")return;capture(next.text,next.title||"");await native.consume({id:next.id});}catch(error){status.textContent="No se pudo recuperar el texto compartido: "+error.message;}finally{pulling=false;}};
  native.addListener?.("captureReady",pull);window.addEventListener("focus",pull);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")pull();});document.addEventListener("ws-attachment-change",()=>{if(!file)pull();});pull();
 },50);
 return {set,capture,get current(){return file;}};
})();
