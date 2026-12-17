// Perfiles sonoros del juego. Pulsos por ciclo de 720°, régimen máximo,
// resonancias de escape y admisión, irregularidad de bancada, turbo y nivel.
const vocesMotor={
 porsche: [6,9000,128,675,.38,.00,1],
 turbo:   [6,7200,101,475,.52,.80,.94],
 rexy:    [6,9150,146,775,.62,.00,1.04],
 audi:    [8,6800,91,385,.82,.66,1.05],
 c8:      [8,6600,83,445,.93,.00,1.09],
 sf90:    [8,8000,142,725,.42,.53,.96],
 jesko:   [8,8500,119,838,.59,.89,1.02],
 apollo:  [12,9000,145,805,.65,.00,1.02],
 revuelto:[12,9500,185,1030,.47,.00,.98],
 carreragt:[10,8400,158,920,.34,.00,1.04],
 p918:    [8,9150,138,860,.44,.18,1.01],
 mclaren: [8,8500,126,760,.48,.85,.98],
 mustang: [8,7250,96,510,.86,.28,1.07],
 sterrato:[10,8500,152,890,.42,.00,1.03],
 sto:     [10,8600,156,915,.40,.00,1.04],
 tesla:   [0,0,100,470,0,0,.82]
};

function crearMotor(ctx,key){
 const [cyl,limit,bass,intake,bank,turbo,level]=vocesMotor[key];
 const sources=[],mix=ctx.createGain(),out=ctx.createGain();
 const gain=(dest,value=0)=>{
   const g=ctx.createGain();g.gain.value=value;g.connect(dest);return g
 };
 function filter(type,f,q,dest){
   const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;b.connect(dest);return b
 }
 const compressor=ctx.createDynamicsCompressor();
 compressor.threshold.value=-13;compressor.knee.value=9;compressor.ratio.value=4;
 compressor.attack.value=.004;compressor.release.value=.16;
 const cabin=filter('lowpass',3800,-3,compressor);
 mix.connect(filter('highpass',33,-3,cabin));compressor.connect(out);out.gain.value=0;out.connect(ctx.destination);
 function loop(buffer){
   const s=ctx.createBufferSource();s.buffer=buffer;s.loop=true;sources.push(s);return s
 }
 let seed=121+intake;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1}
 // Variaciones de encendido y presión. Las colas cruzan el borde del bucle.
 const rate=48000,base=2400,cycles=16,n=rate*cycles*120/base;
 const wave=ctx.createBuffer(1,n,rate),data=wave.getChannelData(0);
 if(cyl){
   const cross=key==='audi'||key==='c8';
   for(let i=0;i<cycles*cyl;i++){
     const side=cross?[1,-1,1,1,-1,1,-1,-1][i%8]:i%2?1:-1;
     const amp=(1+side*bank*.67)*(1+rand()*.13+.17*Math.cos(2*Math.PI*i/cyl));
     const start=Math.round((i+.06+rand()*.025+side*.035)*n/(cycles*cyl));
     for(let j=0;j<900;j++){
       const t=j/rate,phase=2*Math.PI*t;
       data[(start+j)%n]+=amp*(Math.sin(phase*175)*Math.exp(-t*370)+
         .36*Math.sin(phase*(intake*.62))*Math.exp(-t*640)+rand()*.12*Math.exp(-t*510));
     }
   }
 }else{
   for(let i=0;i<n;i++){
     const p=i*2*Math.PI*cycles/n;
     data[i]=.56*Math.sin(4*p)+.19*Math.sin(8*p)+.045*Math.sin(21*p)
   }
 }
 const recorded=grabacion(ctx,key,mix),synth=gain(mix,1);
 const engine=loop(wave),body=gain(synth),throat=gain(synth);
 engine.connect(filter('lowpass',bass*2.4,1,body));
 engine.connect(filter('bandpass',intake,1.1,throat));
 const noise=ctx.createBuffer(1,rate*3,rate),samples=noise.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=rand();
 const air=loop(noise),road=gain(mix),breath=gain(mix),spool=gain(mix);
 air.connect(filter('bandpass',186,.64,road));
 air.connect(filter('bandpass',intake*1.55,.88,breath));
 const turbine=filter('bandpass',1700,4,spool);air.connect(turbine);
 const start=ctx.currentTime;
 for(const s of sources)s.start(start);
 let lastGear=1,cut=-1,lastGas=false,release=-1,lastTime=-1;
 function update(rpm,speed,gas,gear,hood,mute){
   const now=ctx.currentTime;
   if(now===lastTime)return;
   lastTime=now;
   const set=(p,v,t=.055)=>p.setTargetAtTime(v,now,t);
   if(cyl&&gear!==lastGear)cut=now;
   if(lastGas&&!gas&&rpm>3300)release=now;
   lastGear=gear;lastGas=gas;
   const v=Math.min(1,speed/80),r=Math.max(0,Math.min(1,(rpm-950)/8050));
   const shift=Math.exp(-(now-cut)*19),lift=Math.exp(-(now-release)*6);
   const load=gas?1-shift*.88:0;
   const rev=cyl?(880+(limit-880)*r+11*Math.sin(now*5.1)+7*Math.sin(now*13.3)):(1000+v*6800);
   const coverage=recorded?.update(rev,load,shift,lift,now)||0;
   set(synth.gain,1-.78*coverage,.045);
   set(engine.playbackRate,cyl?rev/base:.45+v*4.6,.035);
   set(body.gain,cyl?.38+.46*load+.20*r:.03+v*.19+load*.09,.026);
   set(throat.gain,cyl?.08+.18*r+load*(.17+.24*r):.015+.08*v,.025);
   set(road.gain,.65*v);
   set(breath.gain,.026+v*v*.24+load*(.05+.18*r)+shift*.31,.03);
   set(turbine.frequency,1050+1750*(cyl?r:v));
   set(spool.gain,turbo*(load*r*.4+lift*.64));
   set(cabin.frequency,hood?1700:4200);
   set(out.gain,mute?0:level*.72*(cyl?.78+.45*r:.85+.4*v),.017)
 }
 return {update,ready:recorded?.ready,dispose(){recorded?.dispose();for(const s of sources)s.stop();out.disconnect()}}
}

// Solo se mantiene en memoria el banco del coche actual.
const muestrasMotor={porsche:'gt3rs',rexy:'gt3rs',turbo:'turbos',
 audi:'audi',sf90:'sf90',c8:'c8',jesko:'765lt',apollo:'svj',revuelto:'svj',
 carreragt:'carreragt',p918:'p918',mclaren:'mclaren650s',mustang:'mustang',sterrato:'sterrato',sto:'sterrato',tesla:'tesla'};
function grabacion(ctx,key,dest){
 const id=muestrasMotor[key];
 if(!id||typeof bancos==='undefined')return null;
 const controller=new AbortController(),layers=[[],[]];
 const ready=fetch('./sonidos/'+id+'.wav',{signal:controller.signal}).then(async r=>{
  if(!r.ok)throw Error(r.status);
  const bytes=await r.arrayBuffer();
  // PCM mono 48 kHz. Mantener los índices exactos aunque el dispositivo use 44.1 kHz.
  const pcm=new DataView(bytes);let offset=44;
  for(const [rpm,on,n] of bancos[id]){
   const b=ctx.createBuffer(1,n,48000),d=b.getChannelData(0);
   for(let i=0;i<n;i++,offset+=2)d[i]=pcm.getInt16(offset,true)/32768;
   if(controller.signal.aborted)return;
   layers[on].push({rpm,b})
  }
  for(const layer of layers)layer.sort((a,b)=>a.rpm-b.rpm)
 }).catch(()=>{layers[0].length=layers[1].length=0});
 function fade(item,vol,rate,now){
  if(!item.src){
   if(vol<=.001)return;
   const src=ctx.createBufferSource(),g=ctx.createGain();
   src.buffer=item.b;src.loop=true;src.playbackRate.value=rate;
   g.gain.value=0;src.connect(g).connect(dest);src.start();
   item.src=src;item.g=g
  }
  item.src.playbackRate.setTargetAtTime(rate,now,.032);
  item.g.gain.setTargetAtTime(vol,now,.027);
  if(vol>.001)item.last=now;
  else if(now-item.last>.23){item.src.stop();item.g.disconnect();item.src=null}
 }
 function update(rev,load,shift,lift,now){
  let coverage=0;
  for(let j=0;j<2;j++){
   const layer=layers[j];if(!layer.length)continue;
   const upper=layer.findIndex(a=>a.rpm>=rev);
   const right=upper<0?layer.length-1:upper,left=upper<0?right:Math.max(0,right-1);
   const lo=layer[left].rpm,hi=layer[right].rpm;
   const blend=lo===hi?1:Math.log(rev/lo)/Math.log(hi/lo);
   const weight=j?(layers[0].length?load:1):1-load;
   const range=Math.max(0,Math.min(1,(rev/lo-.56)*4,(1.48-rev/hi)*4));
   coverage+=range*weight;
   for(let i=0;i<layer.length;i++){
    const a=layer[i],w=i===right?blend:i===left?1-blend:0;
    fade(a,Math.sqrt(w*weight)*range*(.98+1.95*load+.55*lift)*(1-.5*shift),rev/a.rpm,now)
   }
  }
  return coverage
 }
 return {ready,update,dispose(){controller.abort();for(const a of layers.flat())if(a.src){a.src.stop();a.g.disconnect()}}}
}
