importScripts('./meshopt_simplifier.js');
let encoder;
async function ordered(indices){
 if(!encoder){
  importScripts('./meshopt_encoder.js');
  encoder=MeshoptEncoder;
  await encoder.ready
 }
 // Restaurar los números de vértice originales. Solo cambia el orden de los triángulos.
 const out=indices.slice(),[map,count]=encoder.reorderMesh(out,true,false);
 const inverse=new Uint32Array(count);
 for(let i=0;i<map.length;i++)if(map[i]<count)inverse[map[i]]=i;
 for(let i=0;i<out.length;i++)out[i]=inverse[out[i]];
 return out
}
onmessage=async({data:{index,position,opaque}})=>{
 try{
  await MeshoptSimplifier.ready;
  const [out]=MeshoptSimplifier.simplify(index,position,3,Math.floor(index.length*.18/3)*3,.009);
  let low=out.length>0&&out.length<index.length*.9?out:null,full=null;
  if(opaque)try{
   if(low)low=await ordered(low);
   full=await ordered(index)
  }catch{}
  postMessage({low,full},[low,full].filter(Boolean).map(a=>a.buffer))
 }catch{postMessage(null)}
};
