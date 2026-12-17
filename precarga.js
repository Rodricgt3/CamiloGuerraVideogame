// Un solo modelo en tránsito. La geometría se decodifica únicamente al elegirlo.
const flota=(()=>{
 const files=Object.values(lineup).map(v=>v.file),ready=new Set();
 const disk=window.isSecureContext&&'caches' in window?caches.open('cg-autos-1').catch(()=>null):Promise.resolve(null);
 try{navigator.storage?.persist?.().catch(()=>{})}catch{}
 let job,foreground=0;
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
 async function load(file,bg=false){
  const cache=await disk;
  if(cache){
   const hit=await cache.match(file,{ignoreSearch:true}).catch(()=>null);
   if(hit){ready.add(file);status();if(bg)return;try{return await hit.arrayBuffer()}catch{await cache.delete(file)}}
  }
  if(bg&&!cache)return;
  if(job?.file===file){const result=await job.done;return result||load(file,bg)}
  if(!bg)job?.controller.abort();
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
     if(job?.visible&&performance.now()-last>120){
      last=performance.now();
      stage(12+Math.min(1,size/(total||Infinity))*32,'DESCARGANDO · '+(size/1048576).toFixed(1)+(total?' / '+(total/1048576).toFixed(1):'')+' MB')
     }
    }
    buffer=await new Blob(chunks).arrayBuffer()
   }
   if(cache){
    const save=cache.put(file,new Response(buffer,{headers:{'Content-Type':'model/gltf-binary'}})).then(()=>{ready.add(file);status()}).catch(()=>{});
    if(bg)await save
   }
   return buffer
  })();
  job={file,controller,done,visible:!bg};
  try{return await done}finally{if(job?.done===done)job=null}
 }
 async function get(file){foreground++;try{return await load(file)}finally{foreground--}}
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function start(){
  if(!await disk||navigator.connection?.saveData){document.getElementById('descargas').textContent='Carga bajo demanda';return}
  for(const file of files){
   while(!ready.has(file)){
    await wait(550);
    if(document.hidden)continue;
    if(foreground)continue;
    try{await load(file,true);break}catch(e){if(e.name!=='AbortError')break}
   }
  }
 }
 return {get,start}
})();
