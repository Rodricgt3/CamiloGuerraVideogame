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
 const slides=[...document.querySelectorAll('#introReel img')];
 const introAudio=document.getElementById('introAudio');
 const soundBtn=document.getElementById('introSound');
 const introStart=performance.now();
 let slideIdx=0,introEnded=false;
 const reelTimer=slides.length>1?setInterval(()=>{
  if(introEnded)return;
  slides[slideIdx].classList.remove('on');
  slideIdx=(slideIdx+1)%slides.length;
  slides[slideIdx].classList.add('on');
 },680):null;
 const unlockMusic=()=>{
  if(introEnded||!introAudio)return;
  introAudio.volume=.85;
  introAudio.play().then(()=>{if(soundBtn)soundBtn.hidden=true}).catch(()=>{if(soundBtn)soundBtn.hidden=false});
 };
 if(introAudio){
  unlockMusic();
  if(soundBtn)soundBtn.onclick=e=>{e.stopPropagation();unlockMusic()};
  addEventListener('pointerdown',unlockMusic,{once:true});
  addEventListener('keydown',unlockMusic,{once:true});
 }
 window.finishLoading=()=>{
  if(introEnded){loading.classList.add('fade');return}
  const wait=Math.max(0,3400-(performance.now()-introStart));
  setTimeout(()=>{
   introEnded=true;
   clearInterval(reelTimer);
   loading.classList.add('fade');
   if(introAudio&&!introAudio.paused){
    let v=introAudio.volume;
    const fadeOut=setInterval(()=>{
     v=Math.max(0,v-.14);introAudio.volume=v;
     if(v<=0){clearInterval(fadeOut);introAudio.pause()}
    },45);
   }
   setTimeout(()=>loading.classList.add('intro-done'),460);
  },wait);
 };
 window.stage=(n,msg)=>{loading.querySelector('progress').value=n;loading.querySelector('p').textContent=msg};
 window.loadingError=()=>{introEnded=true;clearInterval(reelTimer);introAudio?.pause();loading.classList.remove('fade');stage(0,'No se pudo cargar el juego. Comprueba tu conexión.');loading.querySelector('a').hidden=false};
 window.addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT')loadingError()},true);
})();
