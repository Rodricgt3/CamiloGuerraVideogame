// Se interceptan los gestos del circuito, dejando los selectores nativos del garaje.
(()=>{
 const syncOrient=()=>{const cw=document.documentElement.clientWidth,ch=document.documentElement.clientHeight,land=matchMedia('(pointer:coarse)').matches&&ch>cw;document.documentElement.classList.toggle('auto-land',land);const w=land?ch:cw,h=land?cw:ch;document.documentElement.style.setProperty('--vw',(w/100)+'px');document.documentElement.style.setProperty('--vh',(h/100)+'px')};
 syncOrient();addEventListener('resize',syncOrient);
 try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
 const lock=e=>{if(e.cancelable)e.preventDefault()};
 const race=document.getElementById('drive');
 for(const name of ['touchstart','touchmove','touchend'])race.addEventListener(name,lock,{passive:false});
 for(const name of ['gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(name,lock,{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1)lock(e)},{passive:false});
 const loading=document.getElementById('loading');
 window.stage=(n,msg)=>{loading.querySelector('progress').value=n;loading.querySelector('p').textContent=msg};
 window.loadingError=()=>{loading.classList.remove('fade');stage(0,'No se pudo cargar el juego. Comprueba tu conexión.');loading.querySelector('a').hidden=false};
 window.addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT')loadingError()},true);
})();
