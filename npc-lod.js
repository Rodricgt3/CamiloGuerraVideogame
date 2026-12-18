importScripts('./meshopt_simplifier.js');
onmessage=async({data:{index,position}})=>{
 try{
  await MeshoptSimplifier.ready;
  const [out]=MeshoptSimplifier.simplify(index,position,3,Math.floor(index.length*.18/3)*3,.009);
  if(out.length>0&&out.length<index.length*.9){
   postMessage(out,[out.buffer]);return
  }
 }catch{}
 postMessage(null)
};
