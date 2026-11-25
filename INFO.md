# Cómo trabajar en la web y plantear una duda a la IA

El profesorado os ha indicado que el miniproyecto debe ser trabajo del equipo. Usad los ejemplos de prompts de esta guía para repasar conceptos con ejercicios independientes, dentro de lo permitido en la asignatura. Escribid y probad vosotros el código que vais a entregar.

## Cómo trabajar en vuestra página

Abrid [Inicio](web/index.html) en el navegador. Para desarrollar, abrid la carpeta del proyecto en vuestro editor, cambiad un fichero, guardad y recargad la página. Si una interacción falla, mirad la consola del navegador y anotad el primer error y los pasos para reproducirlo.

| Página | HTML | CSS propio | JavaScript |
| --- | --- | --- | --- |
| Inicio | `web/index.html` | `web/css/index.css` | La navegación usa enlaces HTML. |
| Producto | `web/secciones/producto.html` | `web/css/producto.css` | `web/js/producto.js` y `web/js/datos-producto.js` |
| Contacto | `web/secciones/contacto.html` | `web/css/contacto.css` | `web/js/contacto.js` |
| Simular pedido | `web/secciones/pedido.html` | `web/css/pedido.css` | `web/js/pedido.js`. Comparte el precio definido en `datos-producto.js`. |

Todas las páginas cargan primero [estilos.css](web/css/estilos.css) y después su CSS propio. Ajustad la distribución de la galería en `producto.css`; si el equipo cambia el aspecto de todos los botones, hacedlo en la hoja global. Reutilizad sus variables, por ejemplo `var(--azul)` y `var(--espacio)`. Desde un HTML de `secciones/`, la ruta a un script empieza por `../js/`. Cuando desarrolléis cada interacción, comprobad que su HTML carga el script correspondiente.

## Cómo formular un prompt útil

Indicad el concepto que estáis estudiando, qué habéis probado, qué esperabais y qué ha sucedido. Si hay un error, copiad su texto exacto. Pedid una pista que podáis comprobar en el navegador. Esta plantilla sirve para empezar:

> Estoy practicando [concepto] con HTML, CSS y JavaScript. En un ejercicio de [ejemplo independiente], al hacer [acción] esperaba [resultado], pero ocurre [resultado observado]. Ya comprobé [prueba realizada]. Explícame qué puede causarlo y propón una comprobación para distinguir las causas. Quiero intentar la corrección por mi cuenta.

### Ejemplos relacionados con las prácticas

- **Inicio y CSS.** «En una página de prueba cargo una hoja común y luego otra de sección. El color de un enlace sigue viniendo de la primera. ¿Cómo puedo usar el inspector para averiguar qué selector gana y por qué?»
- **Producto y DOM (P3).** «En una galería de animales, al pulsar un botón cambia la foto pero se conserva la descripción de la anterior. ¿Qué diferencia hay entre el atributo alt y el pie visible? ¿Cómo compruebo cada uno?»
- **Contacto y duplicados (P4).** «En el alta de vuelos, mi lista admite tanto “AB123” como “ ab123 ”. ¿En qué momento conviene normalizar el identificador? Dame tres entradas con sus resultados esperados para probar mi razonamiento.»
- **Pedido y arrastre (P5).** «En un ejercicio con cartas, al soltar una carta el contador aumenta dos veces. ¿Cómo puedo registrar los eventos para distinguir si se ejecutan dos manejadores o si uno modifica dos veces el contador?»

Después de estudiar la respuesta, volved a vuestro [plan de trabajo](Plan_KeyPad_TEMER.md) y probad una acción concreta. Por ejemplo, en Pedido, añadir una unidad por arrastre y otra con el teclado debe dejar una sola línea con dos unidades y 384,78 €. Ese resultado observable os permite comprobar vuestra implementación y explicarla al grupo.
