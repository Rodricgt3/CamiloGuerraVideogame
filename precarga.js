// Un solo modelo en tránsito. La geometría se decodifica únicamente al elegirlo.
const flota=(()=>{
 const files=Object.values(lineup).map(v=>v.file),ready=new Set();
 const disk=window.isSecureContext&&'caches' in window?caches.open('cg-autos-1').catch(()=>null):Promise.resolve(null);
 let job,foreground=0;
 function status(){
  const label=document.getElementById('descargas');
  label.textContent=ready.size===files.length?'Colección descargada':ready.size+' / '+files.length+' en caché';
  document.querySelectorAll('#fichas button').forEach((b,i)=>b.classList.toggle('local',ready.has(files[i])))
 }
 async function load(file,bg=false){
  const cache=await disk;
  if(cache){
   const hit=await cache.match(file).catch(()=>null);
   if(hit){ready.add(file);status();if(bg)return;try{return await hit.arrayBuffer()}catch{await cache.delete(file)}}
  }
  if(bg&&!cache)return;
  if(job?.file===file){await job.done.catch(()=>{});return load(file,bg)}
  if(!bg)job?.controller.abort();
  const controller=new AbortController();
  const done=(async()=>{
   const r=await fetch(file,{signal:controller.signal,priority:bg?'low':'high'});
   if(!r.ok||r.headers.get('content-type')?.includes('text/html'))throw Error(file);
   if(!cache)return r.arrayBuffer();const buffer=bg?null:r.clone().arrayBuffer();
   if(cache)try{await cache.put(file,r);ready.add(file);status()}catch{}
   return buffer
  })();
  job={file,controller,done};
  try{return await done}finally{if(job?.done===done)job=null}
 }
 async function get(file){foreground++;try{return await load(file)}finally{foreground--}}
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function start(){
  if(!await disk||navigator.connection?.saveData){document.getElementById('descargas').textContent='Carga bajo demanda';return}
  for(const file of files){
   while(!ready.has(file)){
    await wait(500);
    if(foreground)continue;
    try{await load(file,true);break}catch(e){if(e.name!=='AbortError')break}
   }
  }
 }
 return {get,start}
})();
