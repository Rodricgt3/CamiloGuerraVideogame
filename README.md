# RODRICGT3 Videogame — Pegaso & Sierra

Simulador estático para navegador con WebGL 2. No necesita compilación ni dependencias externas.

## Publicación con GitHub Pages

1. Publica la rama main con index.html y los recursos en la raíz.
2. En Settings → Pages selecciona Deploy from a branch, la rama main y la carpeta / (root). Guarda los cambios.
3. Abre la URL que indique Pages. En teléfono gira la pantalla en horizontal.

Para pruebas locales sirve la raíz por HTTP. La portada index.html detecta el dispositivo y muestra una guía. La aplicación instalada inicia en juego.html. Al abrir el juego, se descargan el GLB original, el panorama HDR y las texturas. Requiere conexión.

## Vehículos

Selecciona el Porsche 911 GT3 RS o el Audi RS 6 Avant GT en el menú. La primera carga solicita únicamente el modelo elegido. Cambiar de vehículo durante una sesión reinicia la vuelta con confirmación. Las pinturas y mejores vueltas se guardan por vehículo en el navegador.

## Taller

Elige Carrocería, Rines o Interior para enfocar cada zona. Las muestras y el selector personalizado cambian únicamente la zona elegida. En el interior se sustituyen los acentos verdes del Porsche o el acabado del cuero y las costuras del Audi. Ver anterior compara la propuesta completa con la configuración inicial. Guardar conserva las tres elecciones en el dispositivo. La X descarta la propuesta.

## Controles

- Teléfono horizontal. Desliza el control izquierdo desde el centro para girar. Mantén el pedal derecho para acelerar y el izquierdo para frenar y pasar a reversa. El botón violeta activa el freno de mano. Puedes combinar varios dedos.
- Teclado. WASD o flechas, espacio para freno de mano, C para cámara, M para audio, R para reiniciar y 1 a 4 para ambientes.
- Abre Ajustes para cambiar sensibilidad y ambiente. La mejor vuelta y las preferencias se guardan en el navegador cuando permite almacenamiento local.

## Créditos

El trazado de Pegaso es una interpretación. El logotipo fue proporcionado por el usuario.

[2023 Porsche 911 GT3 RS 2.7 Carrera Tribute 992](https://sketchfab.com/3d-models/2023-porsche-911-gt3-rs-27-carrera-tribute-992-f17a982d5d8a4d97baef4b00b51a4e9a) de Ddiaz Design. Modelo y adaptación bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Adaptaciones en ejecución de escala, geometrías agrupadas, ruedas y materiales. Mantén la atribución y el uso no comercial del modelo.

[Audi RS 6 Avant GT](https://sketchfab.com/3d-models/unpacked-exmods-audi-rs6gt-avant-59b8492b5cd24723b39787bcb13b6bc3) de MattDoesBlender. Modelo aportado por el usuario. La adaptación de escala, materiales y ruedas se realiza en ejecución bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

Three.js r160 y GLTFLoader adaptado bajo MIT. Ver LICENSE. Poly Haven CC0, Kloofendal 48d Partly Cloudy PureSky, Asphalt 02 y Grass Path 2.

## Pantalla completa y pedales

En Android, pulsa Conducir para solicitar pantalla completa. El icono de las cuatro esquinas también permite activarla si el navegador lo admite. En el iPhone, usa Safari → Compartir → Agregar a Inicio → Abrir como app web y abre el juego desde el icono.

El pedal derecho acelera. El izquierdo frena y permite retroceder. Desliza el volante o arrastra sobre el freno para girar. El botón violeta activa el freno de mano. La flecha circular reinicia la vuelta.

## Mis autos y circuitos

Desliza las fichas o usa las flechas y confirma la selección. Las barras representan ajustes del juego. Los dos GT3 R conservan su acabado. Cambiar de circuito reinicia la vuelta. Sierra comparte la física de Pegaso y reutiliza dos texturas de tribuna de Suzuka. Los cuatro ambientes están en Ajustes.

Modelos aportados con adaptaciones de escala, materiales y ruedas según las licencias indicadas en sus metadatos.

- [porsche_992_gt3_r](https://sketchfab.com/3d-models/porsche-992-gt3-r-03ea07f7972648aa9350853b2a1a942a) de MattDoesBlender (https://sketchfab.com/MattDoesBlender) · CC-BY-NC-SA-4.0 (http://creativecommons.org/licenses/by-nc-sa/4.0/)
- [Porsche 992 GT3R- (Rexy Skeleton)](https://sketchfab.com/3d-models/porsche-992-gt3r-rexy-skeleton-2a253f7f524a45eb9ef560548c746753) de toddeppe (https://sketchfab.com/toddeppe) · CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)
- [Tesla Cybertruck](https://sketchfab.com/3d-models/tesla-cybertruck-8950fc178e254c9198b2a8555ef1590a) de TAIGA-ZOE (https://sketchfab.com/TAIGA-ZOE) · CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)
- [Free Lamborghini Revuelto](https://sketchfab.com/3d-models/free-lamborghini-revuelto-cf52245eb68f48daa909c7ad2a8deaa3) de ALIEEEN (https://sketchfab.com/ALIEEEN) · CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)

911 Turbo y Corvette C8 convertidos de FBX a GLB con materiales reconstruidos. Confirma los permisos de distribución de ambos y de Suzuka 2001 antes de publicar.

El catálogo guarda los GLB en Cache Storage sobre HTTPS cuando hay espacio y el navegador permite la precarga. Para reemplazar modelos actualiza la versión de caché en precarga.js.

- [2023 Ferrari SF90 XX Stradale](https://sketchfab.com/3d-models/2023-ferrari-sf90-xx-stradale-2c80c667232544649328cf3589921bcd) · Ddiaz Design (https://sketchfab.com/ddiaz-design) · CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/) · adaptación de ruedas y materiales.

- [koenigsegg jesko attack](https://sketchfab.com/3d-models/koenigsegg-jesko-attack-81f2ddc21a8a46ac8f3e811ee30c6805) · amogusstrikesback2 (https://sketchfab.com/amogusstrikesback2) · CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/) · adaptación de ruedas y materiales.

- [2018 | Apollo Intensa Emozione](https://sketchfab.com/3d-models/2018-apollo-intensa-emozione-03a9414deaea470b96e7af94414fef4e) · kevin (ケビン) (https://sketchfab.com/sohyalebret) · CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/) · adaptación de ruedas y materiales.

## Contra NPC

En Modo → Conducción selecciona Contra NPC y la dificultad. Una vuelta contra tres rivales. Saltar, Intro o Espacio omiten la presentación. El orden se calcula por avance acumulado, con tiempos de meta en el reloj de simulación. Al terminar el jugador, se simula el resto de los rivales hasta meta. La revancha vuelve a sortear la parrilla.

Pausa → Conducción → Desgaste visual por choques activa las marcas sin cambiar las físicas. Se borran al reiniciar o desactivar la opción.

### Selector de modos

Desde Modo, selecciona directamente una de las cinco tarjetas. Elige la dificultad antes de pulsar Contra NPC. Para limitar el trabajo por fotograma, los rivales salen del grupo Jesko, Revuelto, McLaren 650S y Huracán Sterrato. La revancha conserva los modelos y cambia los acabados.

- Contrarreloj muestra una guía azul hasta que completes la primera vuelta. Guarda el fantasma más rápido de ese auto y pista en este navegador. Los récords antiguos sin trayectoria requieren una vuelta nueva.
- Drift puntúa el deslizamiento lateral en curva por encima de 20 km/h. Usa el botón DRIFT o Espacio al girar. Acelera al soltarlo para continuar.
- Aceleración mide el tiempo desde la salida hasta los 120 metros. Modo libre no registra tiempos.
- El desgaste visual está activo inicialmente y respeta la preferencia guardada.
