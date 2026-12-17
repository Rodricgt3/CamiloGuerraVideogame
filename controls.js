// Se interceptan los gestos del circuito, dejando los selectores nativos del garaje.
(()=>{
 try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
 try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
 const lock=e=>{if(e.cancelable)e.preventDefault()};
 const race=document.getElementById('drive');
 race.addEventListener('touchmove',lock,{passive:false});
 for(const name of ['gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(name,lock,{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1)lock(e)},{passive:false});
 const loading=document.getElementById('loading');
 const reel=document.getElementById('introReel');
 const posters=['loading/load1.jpg','loading/load2.jpg','loading/load3.jpg','loading/load4.jpg','loading/load5.jpg','loading/load6.jpg'];
 // Shuffle posters randomly so every launch starts on a random hyperrealistic loading screen
 for(let i=posters.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[posters[i],posters[j]]=[posters[j],posters[i]]}
 const slides=posters.map((src,i)=>{const img=document.createElement('img');img.src=src;img.alt='';if(i===0)img.className='on';reel?.appendChild(img);return img});
 const introStart=performance.now();
 let slideIdx=0,introEnded=false,introCtx,introSrc,introGain;
 const reelTimer=slides.length>1?setInterval(()=>{
  if(introEnded)return;
  slides[slideIdx].classList.remove('on');
  slideIdx=(slideIdx+1)%slides.length;
  slides[slideIdx].classList.add('on');
 },1350):null;
 const introWav=fetch('sonidos/intro.wav').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
 const unlockMusic=async()=>{
  if(introEnded||introSrc||!window.AudioContext)return;
  try{
   if(navigator.audioSession)navigator.audioSession.type='ambient';
   introCtx??=new AudioContext();
   if(introCtx.state==='suspended')await introCtx.resume();
   const buf=await introWav;
   if(!buf||introEnded||introSrc)return;
   const decoded=await introCtx.decodeAudioData(buf.slice(0));
   if(introEnded)return;
   introGain=introCtx.createGain();
   introGain.gain.value=.55;
   introGain.connect(introCtx.destination);
   introSrc=introCtx.createBufferSource();
   introSrc.buffer=decoded;
   introSrc.connect(introGain);
   introSrc.start();
  }catch{}
 };
 unlockMusic();
 addEventListener('touchstart',unlockMusic,{once:true,passive:true});
 addEventListener('pointerdown',unlockMusic,{once:true});
 addEventListener('keydown',unlockMusic,{once:true});
 window.finishLoading=()=>{
  if(introEnded){loading.classList.add('fade');return}
  const wait=Math.max(0,3400-(performance.now()-introStart));
  setTimeout(()=>{
   introEnded=true;
   clearInterval(reelTimer);
   loading.classList.add('fade');
   if(introCtx&&introGain){
    try{
     const t=introCtx.currentTime;
     introGain.gain.setValueAtTime(introGain.gain.value,t);
     introGain.gain.linearRampToValueAtTime(0,t+.38);
     setTimeout(()=>{try{introSrc?.stop();introCtx?.close()}catch{}},420);
    }catch{}
   }
   setTimeout(()=>{if(loading.classList.contains('fade'))loading.classList.add('intro-done')},460);
  },wait);
 };
 let subTimer=null,subStart=0,hideTimer=null;
 window.showLoading=(msg='CARGANDO...',pct=10)=>{
  clearInterval(subTimer);clearTimeout(hideTimer);
  subStart=performance.now();
  const retry=loading.querySelector('a');if(retry)retry.hidden=true;
  if(slides.length>1){
   slides[slideIdx].classList.remove('on');
   slideIdx=(slideIdx+1+Math.floor(Math.random()*(slides.length-1)))%slides.length;
   slides[slideIdx].classList.add('on');
   subTimer=setInterval(()=>{
    slides[slideIdx].classList.remove('on');
    slideIdx=(slideIdx+1)%slides.length;
    slides[slideIdx].classList.add('on');
   },1350);
  }
  loading.classList.remove('intro-done','fade');
  stage(pct,msg);
 };
 window.hideLoading=(minMs=380)=>{
  clearInterval(subTimer);clearTimeout(hideTimer);
  const wait=Math.max(0,minMs-(performance.now()-subStart));
  hideTimer=setTimeout(()=>{
   loading.classList.add('fade');
   setTimeout(()=>{if(loading.classList.contains('fade'))loading.classList.add('intro-done')},460);
  },wait);
 };
 window.stage=(n,msg)=>{loading.querySelector('progress').value=n;loading.querySelector('p').textContent=msg};
 window.loadingError=()=>{introEnded=true;clearInterval(reelTimer);try{introSrc?.stop();introCtx?.close()}catch{};loading.classList.remove('fade');stage(0,'No se pudo cargar el juego. Comprueba tu conexión.');loading.querySelector('a').hidden=false};
 window.addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT')loadingError()},true);
})();
