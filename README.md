# Miniproyecto web - Tienda Key Pad

Tienda de demostración para presentar el Key Pad del Icom IC-7300 y sus accesorios y trabajar los ODS 9 y 10. Abrid [Inicio](web/index.html) en el navegador para recorrer las cuatro páginas. Todas comparten la navegación y el formulario de suscripción simulada.

| Página | Contenido |
| --- | --- |
| [Inicio](web/index.html) | Despiece del Key Pad, casos de uso, ODS y ubicación. |
| [Producto](web/secciones/producto.html) | Visor interactivo y especificaciones del Key Pad. |
| [Contacto](web/secciones/contacto.html) | Presentación del equipo mediante los cuatro canales del osciloscopio. |
| [Simular pedido](web/secciones/pedido.html) | Opciones del Key Pad, catálogo de accesorios y carrito. |

## Desarrollo

Las cuatro páginas comparten un diseño de escritorio con un ancho mínimo de 1200 píxeles. En ventanas más estrechas se puede recorrer la página con desplazamiento horizontal.

El código y las imágenes de la web están en `web/`. Buscamos una sintaxis sencilla que todo el equipo pueda explicar, aunque ocupe más líneas. Las reglas de trabajo y las fuentes obligatorias están en [AGENTS.md](AGENTS.md).

## Dónde hacer cada cambio

| Si queréis cambiar… | Abrid… |
| --- | --- |
| Un texto, un enlace o un artículo del catálogo | `web/index.html` o el HTML correspondiente en `web/secciones/`. El menú y el pie están escritos en cada página. |
| El aspecto de todas las páginas o de una concreta | `web/css/estilos.css` para los estilos comunes y la hoja con el nombre de la página para el resto. |
| Lo que ocurre al pulsar un control | El fichero de `web/js/` indicado en el reparto. En Pedido, `catalogo.js` lee la opción elegida y `carrito.js` añade al carrito esa configuración. |
| Una imagen | `web/img/` contiene las imágenes que se muestran, agrupadas por página. Las cuatro variantes de color están en `img/pedido/acabados/`. Los originales y las versiones anteriores se conservan fuera de la entrega en `resources/imagenes-de-trabajo/`. |

## Reparto propuesto para revisar, corregir y defender

Cada fila tiene una persona responsable y combina HTML, CSS y JavaScript. Contacto incluye los estilos comunes y el configurador para repartir la carga de Pedido. Producto incluye la ubicación de Inicio. Las rutas de esta tabla parten de `web/`.

| Responsable propuesto | Ficheros a su cargo | Qué revisar y corregir | Qué demostrar en el vídeo |
| --- | --- | --- | --- |
| Taylor · Inicio | `index.html`, `css/index.css`, `js/index.js` | Revisar los textos de los ODS, el orden del despiece y la posición de los rótulos. Probar ventajas, casos de uso y preguntas frecuentes con ratón y teclado. | Relacionar una característica del Key Pad con un ODS. Abrir una pregunta y después otra para explicar cómo el botón muestra y oculta la respuesta. |
| Alejandro · Producto y ubicación | `secciones/producto.html`, `css/producto.css`, `js/datos-producto.js`, `js/producto.js`, `js/ubicacion.js`; plano `img/index/campus-4d.svg` | Contrastar la tabla y los doce puntos con `resources/Key_Pad_INFO.pdf`. Comprobar la posición de un mismo pulsador en ambas vistas y la respuesta al aceptar o denegar la ubicación. | Cambiar de placa montada a desnuda, seleccionar un conector y explicar de dónde salen sus coordenadas. Identificar dónde se calcula la distancia al edificio 4D. |
| Rubén · Contacto y configuración | `secciones/contacto.html`, `css/contacto.css`, `css/estilos.css`, `js/contacto.js`, `js/boletin.js`, `js/catalogo.js` | Verificar nombres y fotos en los cuatro canales, navegación y boletín común. En Pedido, comprobar la foto y el precio al cambiar de montaje y color. | Seleccionar un canal con el osciloscopio. En Pedido, elegir un kit y una tapa azul y explicar qué datos recibirá el carrito. |
| Junxiang · Pedido y carrito | `secciones/pedido.html`, `css/pedido.css`, `js/carrito.js` | Comprobar los seis accesorios y sus precios en céntimos. Añadir dos veces el mismo acabado y luego otro color. Probar cantidades inválidas, quitar y vaciar. | Arrastrar una carcasa al carrito, añadir otra unidad y cambiar la cantidad. Explicar cómo se actualizan el subtotal y el total. |

Para ensayar, dedicad unos 35 segundos por persona en el orden de la tabla (2 min 20 s en total). En la relación de trabajo final, indicad los ficheros que asumió realmente cada persona y una corrección o comprobación que haya realizado.

## Entrega

Antes de entregar, preparad el ZIP con el contenido de `web/`, conservad sus subcarpetas y comprobad que `index.html` se abre desde una copia descomprimida.

Consultad el [enunciado](resources/instrucciones/Miniproyecto-web-2026-27.pdf) y las [instrucciones de entrega](resources/instrucciones/instrucciones_entrega.md) para preparar el ZIP, la relación de trabajo, la memoria y el vídeo.
