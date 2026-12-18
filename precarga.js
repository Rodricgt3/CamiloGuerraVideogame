// Un solo modelo en tránsito. La geometría se decodifica únicamente al elegirlo.
const flota=(()=>{
 const files=Object.values(lineup).map(v=>v.file),ready=new Set();
 const disk=window.isSecureContext&&'caches' in window?caches.open('cg-autos-1').catch(()=>null):Promise.resolve(null);
 try{navigator.storage?.persist?.().catch(()=>{})}catch{}
 let job,foreground=0;
 const priority=new Map();
 disk.then(async cache=>{
  if(!cache)return;
  for(const file of files){
   if(await cache.match(file,{ignoreSearch:true}).catch(()=>null))ready.add(file);
  }
  status();
 }).catch(()=>{});
 function status(){
  const label=document.getElementById('descargas');
  label.textContent=ready.size===files.length?'Colección descargada':ready.size+' / '+files.length+' en caché';
  document.querySelectorAll('#fichas button').forEach((b,i)=>b.classList.toggle('local',ready.has(files[i])))
 }
 async function load(file,bg=false,report){
  const cache=await disk;
  if(bg&&cache){
   const hit=await cache.match(file,{ignoreSearch:true}).catch(()=>null);
   if(hit){ready.add(file);status();return}
  }
  if(bg&&!cache)return;
  if(bg&&(foreground||job))throw new DOMException('Prioridad de carrera','AbortError');
  const controller=new AbortController();
  const done=(async()=>{
   const r=await fetch(file,{signal:controller.signal,priority:bg?'low':'high'});
   if(!r.ok||r.headers.get('content-type')?.includes('text/html'))throw Error(file);
   if(bg&&cache){
    await cache.put(file,r);
    ready.add(file);status();return null
   }
   const total=Number(r.headers.get('content-length'));
   let buffer;
   if(!r.body)buffer=await r.arrayBuffer();
   else{
    const reader=r.body.getReader(),chunks=[];
    let size=0,last=-200;
    while(true){
     const {done,value}=await reader.read();
     if(done)break;
     chunks.push(value);size+=value.length;
     if(!bg&&performance.now()-last>120){
      last=performance.now();
      if(report)report(size,total);else stage(12+Math.min(1,size/(total||Infinity))*32,'DESCARGANDO · '+(size/1048576).toFixed(1)+(total?' / '+(total/1048576).toFixed(1):'')+' MB')
     }
    }
    buffer=await new Blob(chunks).arrayBuffer()
   }
   const header=new DataView(buffer);
   if(header.getUint32(0,true)!==0x46546c67||header.getUint32(8,true)!==buffer.byteLength)throw Error('GLB incompleto: '+file);
   if(cache){
    cache.put(file,new Response(buffer,{headers:{'Content-Type':'model/gltf-binary'}})).then(()=>{ready.add(file);status()}).catch(()=>{});
   }
   return buffer
  })();
  if(bg)job={file,controller,done};
  try{return await done}finally{if(job?.done===done)job=null}
 }
 // Una sola petición por auto, incluso si ya se estaba precargando.
 function get(file,report){
  if(priority.has(file))return priority.get(file);
  foreground++;
  if(job&&job.file!==file&&!priority.has(job.file))job.controller.abort();
  const work=(async()=>{
   if(job?.file===file)await job.done.catch(()=>{});
   const cache=await disk;
   if(cache){
    const hit=await cache.match(file,{ignoreSearch:true}).catch(()=>null);
    if(hit){
     try{
      const buf=await hit.arrayBuffer();
      if(new DataView(buf).getUint32(0,true)===0x46546c67&&new DataView(buf).getUint32(8,true)===buf.byteLength)return buf
     }catch{}
     await cache.delete(file,{ignoreSearch:true}).catch(()=>{});
     ready.delete(file)
    }
   }
   return load(file,false,report)
  })().finally(()=>{priority.delete(file);foreground--});
  priority.set(file,work);return work
 }
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 let resumeDownloads=null;
 function racing(busy){
  if(busy){
   if(!resumeDownloads){
    let resume;
    const wait=new Promise(resolve=>{resume=resolve});
    resumeDownloads={wait,resume}
   }
  }else if(resumeDownloads){
   resumeDownloads.resume();resumeDownloads=null
  }
 }
 async function start(){
  if(!await disk||navigator.connection?.saveData){document.getElementById('descargas').textContent='Carga bajo demanda';return}
  for(const file of files){
   while(!ready.has(file)){
    await wait(550);
    if(resumeDownloads){await resumeDownloads.wait;continue}
    if(document.hidden)continue;
    if(foreground||job)continue;
    try{await load(file,true);break}catch(e){if(e.name!=='AbortError')break}
   }
  }
 }
 function warm(file){
  if(!job&&!foreground&&!ready.has(file))load(file,true).catch(()=>{})
 }
 return {get,start,warm,racing}
})();
