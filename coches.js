// Índices de materiales de los archivos originales. Valores de conducción ajustados para el juego.
const lineup={
 sf90:{brand:'Ferrari',name:'SF90 XX Stradale',country:'Italia',scale:100,paint:21,tires:[25],roll:[25],rims:[25],trim:[3,15,16],glass:23,tail:24,accel:9.8,grip:15,limit:89},
 jesko:{brand:'Koenigsegg',name:'Jesko Attack',country:'Suecia',angle:0,paint:0,tires:[18],roll:[16,18],rims:[16],trim:[7],glass:14,tail:5,accel:9.9,grip:15.6,limit:100},
 apollo:{brand:'Apollo',name:'Intensa Emozione',country:'Alemania',angle:Math.PI,paint:19,tires:[17],roll:[12,15,17],skip:[16],rims:[12,15],trim:[20,30],glass:24,tail:25,accel:9.4,grip:15.3,limit:90},
 porsche:{brand:'Porsche',name:'911 GT3 RS',country:'Alemania',file:'direct.glb',scale:100,paint:19,rims:[21],trim:[1,12,13,14,20],glass:17,tail:18,tires:[21],roll:[21],fixed:[22],accel:8.8,grip:14.4,limit:82},
 audi:{brand:'Audi',name:'RS 6 Avant GT',country:'Alemania',file:'audi.glb',paint:7,rims:[15,16],trim:[33,35],glass:9,tail:10,tires:[14],roll:[14,15,16,17,18],fixed:[19,20,21],accel:7.6,grip:13.8,limit:84},
 rexy:{brand:'Porsche',name:'GT3 R · Rexy',country:'Alemania',locked:true,paint:2,roll:[5,6],tires:[6],accel:9.2,grip:15.4,limit:80},
 turbo:{brand:'Porsche',name:'911 Turbo',country:'Alemania',angle:0,paint:7,roll:[18,19,20,26],tires:[26],rims:[19,20],trim:[23,28,32,34],glass:2,tail:15,accel:9,grip:14,limit:87},
 c8:{brand:'Chevrolet',name:'Corvette C8',country:'Estados Unidos',angle:0,paint:9,roll:[38,39,40,41],tires:[38],rims:[41],trim:[20,22,24,26,44],glass:48,tail:18,accel:8.5,grip:14,limit:85},
 tesla:{brand:'Tesla',name:'Cybertruck',country:'Estados Unidos',angle:-Math.PI/2,scale:.0181,paint:0,tires:[2],roll:[2],rims:[2],trim:[7],tail:6,glass:3,accel:7.3,grip:11,limit:58},
 revuelto:{brand:'Lamborghini',name:'Revuelto',country:'Italia',scale:1.095,paint:26,tires:[19],roll:[19,22,23],fixed:[21],rims:[23],trim:[29,30],tail:6,glass:16,accel:9.7,grip:14.8,limit:95},
 carreragt:{brand:'Porsche',name:'Carrera GT Concept',country:'Alemania',file:'models/carreragt.glb?v=2',scale:.93,paint:4,tires:[73],roll:[73,74,65,66,13],fixed:[70,71,72],rims:[65],trim:[47,67,52],glass:5,tail:15,accel:9.1,grip:14.9,limit:92},
 p918:{brand:'Porsche',name:'918 Spyder',country:'Alemania',file:'models/p918.glb',scale:1,paint:0,tires:[39],roll:[39,41,42],fixed:[40,43],rims:[42],trim:[12,32,34,35,1],glass:22,tail:38,accel:9.9,grip:15.5,limit:96},
 mclaren:{brand:'McLaren',name:'650S',country:'Reino Unido',file:'models/mclaren650s.glb',scale:101,paint:14,tires:[16],roll:[16],fixed:[15],rims:[16],trim:[4,13],glass:11,tail:10,accel:9.3,grip:14.9,limit:91},
 mustang:{brand:'Ford',name:'Mustang GTD',country:'Estados Unidos',file:'models/mustang.glb',scale:98,paint:6,tires:[2],roll:[2],fixed:[1],rims:[2],trim:[22],glass:8,tail:9,accel:9.1,grip:14.7,limit:90},
 sterrato:{brand:'Lamborghini',name:'Huracán Sterrato',country:'Italia',file:'models/sterrato.glb',scale:101,paint:5,tires:[1,2],roll:[0,1,2],rims:[0],trim:[3,4],glass:9,tail:10,accel:9.3,grip:15.4,limit:85},
 sto:{brand:'Lamborghini',name:'Huracán STO',country:'Italia',file:'models/sto.glb',scale:100,paint:18,tires:[22],roll:[22],fixed:[23],rims:[22],trim:[11,12],glass:21,tail:15,accel:9.6,grip:15.8,limit:91}
};
for(let [key,v] of Object.entries(lineup)){v.key=key;v.file??='models/'+key+'.glb'}
