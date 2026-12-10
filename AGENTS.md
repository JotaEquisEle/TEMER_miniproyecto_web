# Instrucciones del miniproyecto web

Estas reglas se aplican al desarrollo de la tienda del Key Pad para el Icom IC-7300.

## Diseño y comportamiento

El proyecto utiliza una sola maquetación para ordenador. Mantén las columnas y la navegación de escritorio en las cuatro páginas. Usa los anchos en porcentaje como en la práctica 4. Evita las variantes para móvil o tableta, las consultas `@media` y la selección de diseño desde JavaScript.

La referencia visual es [Prueba 2 en Figma](https://www.figma.com/design/lc6k6cJg0MgRxMSCddYXwx/?node-id=363-2). Sus cuatro pantallas son Inicio, Producto, Contacto y Simular pedido. Usa las imágenes del proyecto y los recursos visuales del diseño guardados en `web/img/`. La web debe poder abrirse desde el ZIP descomprimido con sus rutas relativas.

Conserva las interacciones del enunciado al modificar el diseño. Las preguntas frecuentes muestran y ocultan respuestas. La elección de canal cambia el estilo activo. El visor recoloca los puntos al cambiar de vista. El carrito permite arrastrar y soltar accesorios y ofrece también el botón Añadir. La suscripción al boletín y el pedido son simulaciones locales.

En Inicio, mantén el despiece estático y reserva espacio para que las tarjetas de ventajas y los objetivos de la Agenda 2030 se puedan consultar sin desplazar el contenido de debajo.

## Organización y responsables

Cada fichero de código tiene un único responsable, tal como indican las [instrucciones de entrega](resources/instrucciones/instrucciones_entrega.md). Un mismo fichero puede utilizarse desde varias páginas. El reparto para la revisión y la defensa es el siguiente.

| Responsable | HTML | JavaScript | CSS | Imágenes |
| --- | --- | --- | --- | --- |
| Taylor Rodríguez Cuellar | `index.html` | `index.js`, `ubicacion.js` | `index.css` | `img/index/` |
| Ruben Verdeguer Asensio | `producto.html` | `producto.js`, `datos-producto.js` | `producto.css` | `img/producto/` |
| Junxiang Lin | `pedido.html`, `header.html` | `datos.js`, `catalogo.js`, `carrito.js`, `navegacion.js` | `pedido.css` | `img/pedido/` |
| Alejandro Bataller Sastre | `contacto.html`, `footer.html` | `contacto.js`, `boletin.js` | `contacto.css`, `estilos.css` | `img/contacto/` |

Conserva `web/index.html` como entrada de la entrega. Los demás HTML están en `web/secciones/`, los scripts en `web/js/` y las hojas de estilo externas en `web/css/`. En las tres carpetas, los archivos se agrupan por responsable. Los nombres de carpeta van en minúsculas y sin tildes.

En Simular pedido, guarda los nombres, fotos, versiones y colores en `web/js/junxiang/datos.js`. Escribe el `precioCentimos` de cada accesorio y versión del Key Pad como un número entero (por ejemplo, `19239` para 192,39 €). `catalogo.js` muestra esos datos en `pedido.html` y `carrito.js` añade la configuración elegida y calcula el total. Edita los estilos de la página en `css/junxiang/pedido.css` y aprovecha las reglas compartidas de `css/alejandro/estilos.css`.

Las cuatro páginas cargan `header.html` y `footer.html` mediante dos `iframe` con rutas relativas. Edita el menú en `header.html` y el pie y su formulario en `footer.html`. Ambos usan `navegacion.js` para marcar la página activa. El formulario del pie usa además `boletin.js`.

## Fuentes obligatorias

Usa [`resources/`](resources/) como única fuente de información para el contenido y la implementación de la web. Las rutas parten de la raíz del miniproyecto.

| Recurso | Uso |
| --- | --- |
| [`resources/Aplicaciones_web/`](resources/Aplicaciones_web/) | Temario obligatorio de HTML, CSS y JavaScript, con los ejemplos de clase. |
| [`resources/instrucciones/`](resources/instrucciones/) | Enunciado oficial y requisitos de la asignatura y de la entrega. |
| [`resources/Key_Pad_INFO.pdf`](resources/Key_Pad_INFO.pdf) | Documentación de referencia para describir el Key Pad, sus funciones, características y datos técnicos. |

`resources/imagenes-de-trabajo/` guarda originales y versiones de diseño. Las imágenes que carga la web están en `web/img/`. Para preparar el ZIP, empaqueta el contenido de `web/`, conserva las subcarpetas y comprueba la navegación, el boletín y las imágenes que cambian al interactuar desde una copia descomprimida.

## Criterios para el código

- Conserva íntegros todos los comentarios HTML (`<!-- ... -->`), incluido su formato. Solo puedes modificarlos o eliminarlos si el usuario lo pide expresamente, incluso cuando cambie el código que describen.
- Usa exclusivamente HTML, CSS y JavaScript nativos. Limita la implementación a la sintaxis y las técnicas del temario.
- Prioriza una sintaxis sencilla y fácil de explicar. Usa nombres descriptivos y escribe los pasos de forma explícita aunque eso suponga más líneas de código.
- Trabaja sin frameworks, bibliotecas, complementos, plugins ni otras dependencias externas.
