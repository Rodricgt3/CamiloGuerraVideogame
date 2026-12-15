# Camilo Guerra Cars — Pegaso

Simulador estático para navegador con WebGL 2. No necesita compilación ni dependencias externas.

## Publicación con GitHub Pages

1. Descomprime el ZIP en tu equipo y sube el contenido a la raíz del repositorio. Conserva todos los nombres y sitúa index.html en la raíz de la rama main.
2. En Settings → Pages selecciona Deploy from a branch, la rama main y la carpeta / (root). Guarda los cambios.
3. Abre la URL que indique Pages. En teléfono gira la pantalla en horizontal.

Para pruebas locales sirve la raíz por HTTP. La portada index.html detecta el dispositivo y muestra una guía. La aplicación instalada inicia en juego.html. Al abrir el juego, se descargan el GLB original, el panorama HDR y las texturas. Requiere conexión.

## Taller

Elige Carrocería, Rines o Interior para enfocar cada zona. Las muestras y el selector personalizado cambian únicamente la zona elegida. En el interior se sustituyen los acentos verdes. Ver anterior compara la propuesta completa con la configuración inicial. Guardar conserva las tres elecciones en el dispositivo. La X descarta la propuesta.

## Controles

- Teléfono horizontal. Desliza el control izquierdo desde el centro para girar. Mantén el pedal derecho para acelerar y el izquierdo para frenar y pasar a reversa. El botón violeta activa el freno de mano. Puedes combinar varios dedos.
- Teclado. WASD o flechas, espacio para freno de mano, C para cámara, M para audio, R para reiniciar y 1 a 4 para ambientes.
- Abre Ajustes para cambiar sensibilidad y ambiente. La mejor vuelta y las preferencias se guardan en el navegador cuando permite almacenamiento local.

## Créditos

El trazado de Pegaso es una interpretación. El logotipo fue proporcionado por el usuario.

[2023 Porsche 911 GT3 RS 2.7 Carrera Tribute 992](https://sketchfab.com/3d-models/2023-porsche-911-gt3-rs-27-carrera-tribute-992-f17a982d5d8a4d97baef4b00b51a4e9a) de Ddiaz Design. Modelo y adaptación bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Adaptaciones en ejecución de escala, geometrías agrupadas, ruedas y materiales. Mantén la atribución y el uso no comercial del modelo.

Three.js r160 y GLTFLoader adaptado bajo MIT. Ver LICENSE. Poly Haven CC0, Kloofendal 48d Partly Cloudy PureSky, Asphalt 02 y Grass Path 2.

## Pantalla completa y pedales

En Android, pulsa Conducir para solicitar pantalla completa. El icono de las cuatro esquinas también permite activarla si el navegador lo admite. En el iPhone, usa Safari → Compartir → Agregar a Inicio → Abrir como app web y abre el juego desde el icono.

El pedal derecho acelera. El izquierdo frena y permite retroceder. Desliza el volante o arrastra sobre el freno para girar. El botón violeta activa el freno de mano. La flecha circular reinicia la vuelta.
