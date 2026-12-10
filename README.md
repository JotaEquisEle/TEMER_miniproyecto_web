# Miniproyecto web - Tienda Key Pad

Tienda de demostración para presentar el Key Pad del Icom IC-7300 y sus accesorios y trabajar los ODS 9 y 10. Abrid [Inicio](web/index.html) en el navegador para recorrer las cuatro páginas. Todas comparten la navegación y el formulario de suscripción simulada.

| Página | Contenido |
| --- | --- |
| [Inicio](web/index.html) | Despiece del Key Pad, casos de uso, ODS y ubicación. |
| [Producto](web/secciones/ruben/producto.html) | Visor interactivo y especificaciones del Key Pad. |
| [Contacto](web/secciones/alejandro/contacto.html) | Presentación del equipo mediante los cuatro canales del osciloscopio. |
| [Simular pedido](web/secciones/junxiang/pedido.html) | Opciones del Key Pad, catálogo de accesorios y carrito. |

## Desarrollo

Las cuatro páginas comparten un diseño de escritorio con un ancho mínimo de 1200 píxeles. En ventanas más estrechas se puede recorrer la página con desplazamiento horizontal.

La página de inicio de Taylor, `web/index.html`, está en la raíz de la entrega para que se pueda abrir directamente. Los demás HTML se agrupan por responsable dentro de `web/secciones/`. Buscamos una sintaxis sencilla que todo el equipo pueda explicar, aunque ocupe más líneas. Las reglas de trabajo y las fuentes obligatorias están en [AGENTS.md](AGENTS.md).

## Dónde hacer cada cambio

| Si queréis cambiar… | Abrid… |
| --- | --- |
| Un texto o un enlace de una página | `web/index.html` o el HTML correspondiente en `web/secciones/`. |
| Un accesorio o una versión del Key Pad | [datos.js](web/js/junxiang/datos.js) contiene los nombres, fotos, opciones y precios. El campo `precioCentimos` se escribe en céntimos enteros, por ejemplo `1900` para 19,00 €. |
| El menú principal o el pie de las cuatro páginas | [header.html](web/secciones/junxiang/header.html) para la cabecera y [footer.html](web/secciones/alejandro/footer.html) para el pie y el boletín. |
| El aspecto de todas las páginas o de una concreta | `web/css/alejandro/estilos.css` para los estilos comunes y `web/css/junxiang/pedido.css` para Pedido. Para Inicio, Producto o Contacto, consultad la hoja en la carpeta de su responsable. |
| Lo que ocurre al pulsar un control | El fichero de la carpeta de su responsable en `web/js/`. En Pedido, `catalogo.js` muestra los datos de cada artículo y actualiza la tarjeta al elegir una opción. `carrito.js` añade al carrito la configuración elegida. |
| Una imagen | `web/img/` contiene las imágenes que se muestran, agrupadas por página. Las cuatro variantes de color están en `img/pedido/acabados/`. Los originales y las versiones anteriores se conservan fuera de la entrega en `resources/imagenes-de-trabajo/`. |

## Reparto propuesto para revisar, corregir y defender

Cada persona revisa, corrige y defiende una página completa. Junxiang se encarga también de la cabecera y la navegación. Alejandro se encarga del pie común y su boletín. Las rutas parten de `web/`.

| Responsable propuesto | Ficheros a su cargo | Qué revisar y corregir | Qué demostrar en el vídeo |
| --- | --- | --- | --- |
| Taylor · Inicio | `index.html`, `css/taylor/index.css`, `js/taylor/index.js`, `js/taylor/ubicacion.js` y el plano `img/index/campus-4d.svg` | Revisar el despiece, los ODS, las preguntas frecuentes y el mapa. Probar qué ocurre al aceptar y al denegar el permiso de ubicación. | Relacionar el Key Pad con un ODS, abrir una pregunta y explicar cómo se obtiene la distancia al edificio 4D. |
| Rubén · Producto | `secciones/ruben/producto.html`, `css/ruben/producto.css`, `js/ruben/producto.js`, `js/ruben/datos-producto.js` | Contrastar la tabla y los doce puntos del visor con la documentación del Key Pad. Comprobar el nombre, la función y la posición de cada punto en ambas vistas. | Seleccionar un pulsador, cambiar de placa montada a desnuda y explicar cómo se recoloca el punto sobre la imagen. |
| Alejandro · Contacto y pie de página | `secciones/alejandro/contacto.html`, `css/alejandro/contacto.css`, `js/alejandro/contacto.js`, `secciones/alejandro/footer.html`, `css/alejandro/estilos.css` y `js/alejandro/boletin.js` | Revisar las fotos y los cuatro canales. En el pie, comprobar los enlaces desde Inicio y desde las páginas de `secciones/`. Probar un correo válido y repetirlo en la misma página. | Cambiar de canal en el osciloscopio y usar el boletín para explicar cómo el formulario reconoce un correo repetido. |
| Junxiang · Simular pedido y cabecera | `secciones/junxiang/pedido.html`, `css/junxiang/pedido.css`, `js/junxiang/datos.js`, `js/junxiang/catalogo.js`, `js/junxiang/carrito.js`, `secciones/junxiang/header.html` y `js/junxiang/navegacion.js` | Comprobar las tres versiones, los cuatro colores, los precios y las cantidades. Verificar que dos unidades del mismo acabado se agrupan y dos acabados distintos quedan separados. | Elegir un montaje y un color, arrastrar un accesorio al carrito y cambiar las unidades para explicar el total. |

Cada página incluye dos `iframe` con rutas relativas. El fragmento de la ruta (por ejemplo, `header.html#pedido`) indica qué enlace debe marcarse como activo. Los enlaces de los marcos usan `_parent` para abrir su destino en la página completa.

Para ensayar, dedicad unos 35 segundos por persona en el orden de la tabla (2 min 20 s en total). En la relación de trabajo final, indicad los ficheros que asumió realmente cada persona y una corrección o comprobación que haya realizado.

## Entrega

Antes de entregar, preparad el ZIP con el contenido de `web/`, conservad sus subcarpetas y comprobad que `index.html` se abre desde una copia descomprimida.

Consultad el [enunciado](resources/instrucciones/Miniproyecto-web-2026-27.pdf) y las [instrucciones de entrega](resources/instrucciones/instrucciones_entrega.md) para preparar el ZIP, la relación de trabajo, la memoria y el vídeo.
