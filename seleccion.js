function montarCatalogo(actual,elegir,cambiarPista,jp){
 const el=id=>document.getElementById(id);
 const dialog=el('catalogo'),rail=el('fichas'),keys=Object.keys(lineup);
 let index=0;
 function mostrar(n){
   index=(n+keys.length)%keys.length;
   const key=keys[index],v=lineup[key];
   el('foto').src='autos/'+key+'.jpg?v=15';
   el('marca').textContent=v.brand;
   el('modelo').textContent=v.name;
   el('pais').textContent=v.country;
   el('edicion').textContent=v.locked?'Edición especial · fija':'Personalizable';
   el('numero').textContent=String(index+1).padStart(2,'0')+' / '+String(keys.length).padStart(2,'0');
   el('elegir').textContent=key===actual()?'En uso ✓':'Seleccionar →';
   el('datos').replaceChildren();
   for(const [label,value] of [['Velocidad',v.limit/10],['Aceleración',v.accel],['Agarre',v.grip/1.6]]){
     const line=document.createElement('div');
     line.innerHTML='<b>'+value.toFixed(1)+'</b>'+label+'<meter min="0" max="10" value="'+value+'"></meter>';
     el('datos').append(line)
   }
   for(const [i,card] of [...rail.children].entries()){
     card.setAttribute('aria-pressed',i===index);
     card.classList.toggle('usado',keys[i]===actual())
   }
   rail.children[index].scrollIntoView({inline:'center',block:'nearest'})
 }
 // El juego bloquea el desplazamiento nativo para que iOS no haga zoom.
 let drag;
 rail.onpointerdown=e=>{
   const land=document.documentElement.classList.contains('auto-land');
   drag={id:e.pointerId,x:land?e.clientY:e.clientX,left:rail.scrollLeft,moved:false,land}
 };
 rail.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   let dx=(drag.land?e.clientY:e.clientX)-drag.x;
   if(Math.abs(dx)>6){drag.moved=true;rail.setPointerCapture(e.pointerId)}
   if(drag.moved)rail.scrollLeft=drag.left-dx
 };
 rail.onpointerup=rail.onpointercancel=()=>{drag=null};
 keys.forEach((key,i)=>{
   const v=lineup[key],card=document.createElement('button');
   card.innerHTML='<img alt="" src="autos/'+key+'.jpg"><span>'+v.name+'</span>';
   card.onclick=()=>mostrar(i);rail.append(card)
 });
 el('coleccion').onclick=()=>{dialog.showModal();mostrar(keys.indexOf(actual()))};
 el('cerrar').onclick=()=>dialog.close();
 el('previo').onclick=()=>mostrar(index-1);
 el('siguiente').onclick=()=>mostrar(index+1);
 el('elegir').onclick=()=>{dialog.close();elegir(keys[index])};
 dialog.onkeydown=e=>{
   e.stopPropagation();
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
     e.preventDefault();mostrar(index+(e.key==='ArrowRight'?1:-1));rail.children[index].focus({preventScroll:true})
   }
 };
 el('pista').onclick=()=>el('circuitos').showModal();
 el('circuitos').onkeydown=e=>e.stopPropagation();
 for(const b of document.querySelectorAll('[data-track]')){
   const same=(b.dataset.track==='sierra')===jp;
   b.setAttribute('aria-pressed',same);
   b.onclick=()=>{el('circuitos').close();if(!same)cambiarPista(b.dataset.track)}
 }
}

document.addEventListener('pointerdown',event=>{
 const b=event.target.closest('button:enabled');
 if(b&&!b.closest('#drive')&&b.animate)b.animate([{filter:'brightness(1.7)'},{filter:'brightness(1)'}],180)
},true);
