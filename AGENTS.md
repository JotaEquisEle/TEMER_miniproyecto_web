# Instrucciones del miniproyecto web

Estas reglas se aplican al desarrollo de la tienda del Key Pad para el Icom IC-7300.

## Diseño y comportamiento

El proyecto utiliza una sola maquetación para ordenador. Mantén las columnas y la navegación de escritorio en las cuatro páginas. Usa los anchos en porcentaje como en la práctica 4. Evita las variantes para móvil o tableta, las consultas `@media` y la selección de diseño desde JavaScript.

La referencia visual es [Prueba 2 en Figma](https://www.figma.com/design/lc6k6cJg0MgRxMSCddYXwx/?node-id=363-2). Sus cuatro pantallas son Inicio, Producto, Contacto y Simular pedido. Usa las imágenes del proyecto y los recursos visuales del diseño guardados en `web/img/`. La web debe poder abrirse desde el ZIP descomprimido con sus rutas relativas.

Conserva las interacciones del enunciado al modificar el diseño. Las preguntas frecuentes muestran y ocultan respuestas. La elección de canal cambia el estilo activo. El visor recoloca los puntos al cambiar de vista. El carrito permite arrastrar y soltar accesorios y ofrece también el botón Añadir. La suscripción al boletín y el pedido son simulaciones locales.

## Fuentes obligatorias

Usa [`resources/`](resources/) como única fuente de información para el contenido y la implementación de la web. Las rutas parten de la raíz del miniproyecto.

| Recurso | Uso |
| --- | --- |
| [`resources/Aplicaciones_web/`](resources/Aplicaciones_web/) | Temario obligatorio de HTML, CSS y JavaScript, con los ejemplos de clase. |
| [`resources/instrucciones/`](resources/instrucciones/) | Enunciado oficial y requisitos de la asignatura y de la entrega. |
| [`resources/Key_Pad_INFO.pdf`](resources/Key_Pad_INFO.pdf) | Documentación de referencia para describir el Key Pad, sus funciones, características y datos técnicos. |

## Criterios para el código

- Usa exclusivamente HTML, CSS y JavaScript nativos. Limita la implementación a la sintaxis y las técnicas del temario.
- Prioriza una sintaxis sencilla y fácil de explicar. Usa nombres descriptivos y escribe los pasos de forma explícita aunque eso suponga más líneas de código.
- Trabaja sin frameworks, bibliotecas, complementos, plugins ni otras dependencias externas.
