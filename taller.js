// La edición se mantiene en memoria hasta guardar.
function garageUI({get,set,apply,close,focus}){
 const el=id=>document.getElementById(id);
 let saved,comparing=false;
 const colors=[...document.querySelectorAll('[data-color]')];
 const names=['Original','Blanco','Cobre','Azul','Grafito','Oro','Verde'];
 const titles={paint:'Carrocería',rim:'Rines',trim:'Interior'};
 colors.forEach((b,i)=>{b.textContent=names[i];b.style.removeProperty('background');if(i)b.style.setProperty('--sample',b.dataset.color)});
 function update(){
 let key=focus(),hex=get()[key],i=colors.findIndex(b=>b.dataset.color===hex);
 el('finishInfo').innerHTML='<small>'+titles[key].toUpperCase()+'</small><b>'+(names[i]||'Personalizado')+'</b><output></output>';
 el('finishInfo').lastChild.textContent=hex?hex.toUpperCase():'Acabado original';
 el('compare').textContent=comparing?'Ver propuesta':'Ver anterior';
 el('compare').classList.toggle('active',comparing)}
 function preview(value){let current=comparing?draft:get();comparing=false;set({...current,[focus()]:value});update()}
 for(let b of colors)b.onclick=()=>preview(b.dataset.color);
 el('custom').oninput=e=>preview(e.target.value);
 for(let b of document.querySelectorAll('[data-part]'))b.addEventListener('click',()=>{if(comparing)set({...draft});comparing=false;update()});
 let draft;
 el('compare').onclick=()=>{if(!comparing){draft={...get()};set({...saved})}else set({...draft});comparing=!comparing;update()};
 function finish(commit){
 if(!saved)return;
 if(commit){if(comparing)set(draft);apply()}else set(saved);
 saved=null;document.body.classList.remove('editing');el('done').textContent='Volver';close()}
 el('closeStudio').onclick=()=>finish(false);
 return {open(){saved={...get()};comparing=false;document.body.classList.add('editing');el('done').textContent='Guardar';update()},
 finish,editing:()=>!!saved};
}
