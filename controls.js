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
 let uiCtx=null;
 function uiTone(type='tap'){
  if(!window.AudioContext||document.getElementById('audioBtn')?.classList.contains('muted'))return;
  try{
   if(navigator.audioSession)navigator.audioSession.type='ambient';
   uiCtx??=new AudioContext();
   if(uiCtx.state==='suspended')uiCtx.resume().catch(()=>{});
   const t=uiCtx.currentTime,g=uiCtx.createGain(),o=uiCtx.createOscillator();
   o.connect(g);g.connect(uiCtx.destination);
   if(type==='go'){
    o.type='triangle';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(820,t+.065);
    g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.085);
    o.start(t);o.stop(t+.09);
   }else if(type==='back'){
    o.type='sine';o.frequency.setValueAtTime(430,t);o.frequency.exponentialRampToValueAtTime(290,t+.055);
    g.gain.setValueAtTime(.075,t);g.gain.exponentialRampToValueAtTime(.001,t+.065);
    o.start(t);o.stop(t+.07);
   }else if(type==='tick'){
    o.type='sine';o.frequency.setValueAtTime(720,t);o.frequency.exponentialRampToValueAtTime(460,t+.028);
    g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.035);
    o.start(t);o.stop(t+.04);
   }else{
    o.type='triangle';o.frequency.setValueAtTime(540,t);o.frequency.exponentialRampToValueAtTime(660,t+.038);
    g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.048);
    o.start(t);o.stop(t+.055);
   }
  }catch{}
 }
 document.addEventListener('click',e=>{
  const b=e.target?.closest?.('button,a#guide');
  if(!b||b.disabled||b.closest('#drive'))return;
  const id=b.id;
  if(id==='play'||id==='elegir'||id==='done'||id==='ctrlSave')uiTone('go');
  else if(id==='cerrar'||id==='menuReturn'||id==='closeStudio'||id==='ctrlReset'||id==='tutSkip')uiTone('back');
  else if(b.closest('#optTabs,#choices,#horarios,#colors,#parts,#sensPresets,#fichas,#circuitos'))uiTone('tick');
  else uiTone('tap');
 },true);
 window.loadingError=()=>{introEnded=true;clearInterval(reelTimer);try{introSrc?.stop();introCtx?.close()}catch{};loading.classList.remove('fade');stage(0,'No se pudo cargar el juego. Comprueba tu conexión.');loading.querySelector('a').hidden=false};
 window.addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT')loadingError()},true);
})();
