# Programación de la tienda Key Pad

## 1. Recorrido y reparto

El recorrido empieza en [Inicio](web/index.html). La portada ya enlaza con Producto, Contacto y Simular pedido. Cada página interior tiene un encabezado y un enlace de vuelta. El simulador de pedido ya incluye un carrito para el Key Pad y sus accesorios. La galería y los formularios de contacto quedan pendientes.

| Responsable | Página | Qué debe poder enseñar al grupo |
| --- | --- | --- |
| Persona 1 | Inicio | Explicar para quién se diseña el accesorio, su relación con el ODS 10 y cómo se navega por la tienda. |
| Persona 2 | Producto | Mostrar qué hacen los siete pulsadores, alternar entre tres vistas y consultar el precio unitario. |
| Persona 3 | Contacto | Validar una consulta y dar de alta un correo en la newsletter simulada, detectando el segundo intento. |
| Persona 4 | Simular pedido | Arrastrar el Key Pad al carrito y mostrar cómo aumenta el total con cada unidad. Ofrecer la misma acción con teclado. |

### Antes de escribir código

1. Sustituid «Persona 1-4» por vuestros nombres en la tabla de ficheros del apartado 4. Cada fichero de código tiene un único responsable.
2. Probad los tres enlaces de la portada y «Volver a Inicio» en cada sección con Tab y Enter. Acordad con la persona 1 el aspecto de los enlaces y de su foco.
3. Las personas 2 y 4 usarán el mismo precio unitario de `web/js/datos-producto.js`. Comprobad que la ficha y el carrito muestran 192,39 € por una unidad.

### Punto de partida

Las cuatro páginas cargan primero `web/css/estilos.css` y después su propia hoja de estilo. El CSS global define fondo, tipografía, tamaños de títulos, espaciado, botones y foco de teclado. La hoja de Pedido organiza el catálogo y el carrito en dos columnas que se apilan en pantallas estrechas. Usad en ellas las variables de `:root` para mantener el estilo común. El plan, el HTML inicial, el CSS global y esta versión del simulador de pedido se prepararon con asistencia de IA. El equipo desarrollará y probará las funcionalidades.

### Otras dos ideas de las prácticas que podéis elegir

- **Producto - «¿Sirve para mi emisora?»** Adaptad la búsqueda por identificador de `buscarCamara` (P3). Si el visitante escribe «ic-7300», mostrad «Compatible con el Icom IC-7300». Para otro modelo, mostrad «Compatibilidad sin confirmar» y un enlace a Contacto.
- **Pedido - Comparar presupuestos.** Adaptad el historial de revisiones de P3. «Guardar cálculo» añade una fila con hora, unidades e importe. Guardad un cálculo de una unidad y otro de dos: las dos filas deben conservar sus importes, 192,39 € y 384,78 €, aunque se edite el carrito.

## 2. Inicio y ficha del producto

### Inicio - Persona 1

Presentad un caso concreto. Mientras la pantalla del IC-7300 muestra el espectro, una persona quiere activar una memoria de voz. El Key Pad le ofrece cuatro teclas de memoria al alcance de la mano. Desde Inicio se podrá consultar la ficha, abrir Contacto para preguntar por un equipo concreto o simular un pedido.

Relacionad ese ejemplo con el **ODS 10, Reducción de las desigualdades**. El diseño busca facilitar el acceso a ciertos mandos físicos. La utilidad para personas con distintas necesidades queda pendiente de validación con usuarios. En la web sí podréis demostrar que se puede navegar con teclado y que los errores de los formularios se explican mediante texto además del color.

### Producto - Persona 2

| Dato de la ficha | Contenido que debe encontrar el visitante |
| --- | --- |
| Equipo previsto | Icom IC-7300. El accesorio se intercala entre el transceptor y el micrófono. |
| Siete pulsadores | Cuatro activan memorias según el modo (voz, CW o RTTY). UP y DOWN permiten subir o bajar la frecuencia. PTT activa la transmisión. |
| Precio orientativo | 159,00 € de base más 33,39 € de IVA según la memoria de GTEPT. Precio unitario para la simulación: 192,39 €. |

| Placa | Tapa | Base |
| --- | --- | --- |
| ![Placa del Key Pad con los pulsadores](web/img/producto/placa.png) | ![Tapa de la carcasa con aberturas para los pulsadores](web/img/producto/tapa.png) | ![Base de la carcasa](web/img/producto/base.png) |

Estas son las tres vistas originales en color. En `producto.html` preparad una sola imagen y tres botones, uno por vista. Al elegir «Tapa», por ejemplo, `producto.js` debe cargar `../img/producto/tapa.png`, actualizar el texto alternativo y el pie e indicar qué botón está seleccionado. Añadid a la ficha un enlace a `pedido.html`.

Guardad el precio como **19 239 céntimos** en `web/js/datos-producto.js` y pasadlo a euros al mostrarlo. Los datos de la ficha proceden de la tabla 2.1 de la memoria de GTEPT, las vistas de las figuras 2.4-2.6 y el precio de la tabla 4.9.

## 3. Contacto y simulador de pedido

### Contacto - Persona 3

Pensad en alguien que quiere saber si su pedal sirve para el Key Pad. Pedid un correo de respuesta, un motivo y un mensaje. Como ya tenéis el correo, el teléfono puede ser opcional. Indicad que el envío es simulado y probadlo con datos ficticios.

| Campo | Regla y prueba |
| --- | --- |
| Teléfono (opcional) | Si se rellena, debe contener 9 dígitos. Se admiten espacios entre grupos: `612 345 678` es válido. Una letra o un total de 8 o 10 dígitos debe mostrar «Introduce un teléfono de 9 dígitos». |
| Correo (obligatorio) | Usad un campo de tipo `email`. Debe tener una sola @, con texto a ambos lados y sin espacios internos. Probad `ana@example.com` (válido), `ana.example.com` y `ana@` (inválidos). |
| Motivo y mensaje | Pedid elegir un motivo y escribir una consulta. Si el mensaje contiene solo espacios, mostrad «Escribe tu consulta». |

Al pulsar «Revisar consulta», mostrad cada error junto a su campo y conservad lo ya escrito. Al corregir los errores, se podrá revisar el mensaje, editarlo y confirmar el envío simulado.

**Newsletter de la tienda.** Añadid un segundo formulario con un correo y el botón «Suscribirme». Cada botón valida solo su formulario. Probad a enviar una consulta y después a suscribir ese mismo correo por primera vez: la suscripción debe dar el alta. Para detectar un segundo intento, adaptad la búsqueda de códigos de vuelo de P4. Quitad los espacios exteriores del correo y pasadlo a minúsculas antes de buscarlo en el vector.

Probad tres casos: con `ana@` se pide corregir la dirección; con `ana@example.com` aparece «Suscripción registrada»; al repetir con `ANA@example.com` se muestra «Este correo ya está suscrito» y la lista sigue teniendo una sola entrada. El vector conserva las altas mientras la página está abierta. La ampliación opcional con `localStorage` permite repetir la prueba tras recargar en el mismo navegador. Usad correos ficticios para la simulación.

### Simular pedido - Persona 4

El catálogo incluye el Key Pad (192,39 €), un cable jack de 3,5 mm (9,00 €), una funda (12,00 €), la carcasa superior (8,00 €) y la carcasa inferior (6,00 €). La última tarjeta muestra «Próximamente». Los precios de los accesorios son de simulación. Cada artículo tiene su propia línea de cantidades y subtotal. Las fotos y el icono del carrito se cargan desde el proyecto.

**Arrastre y suelta (P5).** El visitante arrastra el Key Pad desde el catálogo hasta «Mi carrito». En la primera suelta válida, moved la ficha al carrito en el DOM y dejad otra disponible en el catálogo. Cada nueva suelta suma una unidad en la misma línea y actualiza el importe. El botón «Añadir al carrito» debe realizar la misma operación con el teclado.

| Entrada o acción | Resultado previsto |
| --- | --- |
| Soltar el Key Pad dos veces en el carrito | Primera vez: 1 unidad, 192,39 €. Segunda vez: 2 unidades en la misma línea, 384,78 €. |
| Soltar fuera del carrito | Se conservan la cantidad y el total anteriores. |
| Editar la cantidad a mano | Se recalcula el total con el precio unitario de la ficha. Si el campo está vacío o contiene 0, −1 o 1,5, se explica el error y se retira el total previo. |
| «Nuevo cálculo» | El carrito vuelve a 0 unidades y 0,00 €. El producto sigue disponible en el catálogo. |

## 4. Carpetas, ficheros y estilo común

Desde `web/index.html`, la ficha se enlaza con `secciones/producto.html`. Desde la ficha, usad `../index.html` para volver a Inicio y `pedido.html` para ir al simulador. Las tres páginas de `secciones/` acceden a los recursos compartidos mediante `../css/`, `../js/` y `../img/`.

| Responsable | Ficheros asignados dentro de web/ | Decisión que coordina |
| --- | --- | --- |
| Persona 1 | `index.html`, `css/estilos.css`, `css/index.css` | Menú, tipografía, enlaces y foco visibles en las cuatro páginas. |
| Persona 2 | `secciones/producto.html`, `css/producto.css`, `js/datos-producto.js`, `js/producto.js` | Precio único compartido con Pedido y selección de vista en la galería. |
| Persona 3 | `secciones/contacto.html`, `css/contacto.css`, `js/contacto.js` | Consulta y vista previa. Alta en la newsletter y aviso de correo repetido. |
| Persona 4 | `secciones/pedido.html`, `css/pedido.css`, `js/pedido.js` | Arrastre al pedido, alternativa de teclado, cantidad, cálculo y reinicio. |

### Resto del proyecto

- `web/img/` agrupa las imágenes por página en `index/`, `producto/`, `contacto/` y `pedido/`. Desde la ficha, la placa se carga con `../img/producto/placa.png`. La tapa y la base están en esa misma carpeta.
- Este Markdown está en la raíz del proyecto. La guía de programación en Word se edita en equipo en `Plan_KeyPad_TEMER.docx`, dentro de la carpeta compartida de OneDrive.
- `instrucciones/` contiene el enunciado y las normas originales. Al final del proyecto podréis reunir el ZIP, los dos documentos y el vídeo en `entrega/`.

### Acuerdos de presentación

Usad Arial, fondo blanco, texto oscuro y azul oscuro para los enlaces y los botones principales. Centrad el contenido con una anchura máxima de 900 px. En pantallas estrechas, dejad que el menú y las imágenes se ajusten al ancho. Conservad el mismo orden del menú, encabezados descriptivos, etiquetas para cada campo y un indicador visible al navegar con Tab.

Como referencia, en **P2 Final** ya trabajasteis navegación, imágenes y formularios. **P3 Final** muestra cómo actualizar un panel al cambiar datos. En **P5, sesión 2**, revisad cómo el solitario gestiona el inicio del arrastre, la entrada en un destino y la suelta. Adaptad esas ideas al recorrido que habéis acordado.

## 5. Integración, pruebas y entrega

### Calendario propuesto - noviembre y diciembre de 2026

| Fechas | Resultado que revisará el grupo |
| --- | --- |
| 23-25 de noviembre | Asignar nombres, dibujar las páginas y acordar menú, precio, campos de contacto y pasos del pedido. |
| 26 de noviembre-2 de diciembre | Cada responsable implementa su página y deja constancia de una prueba con resultado observable. |
| 3-6 de diciembre | Integrar los cuatro recorridos. Intercambiar páginas para probarlas con ratón, teclado y ventana estrecha. |
| 7-10 de diciembre | Corregir incidencias, redactar la relación de trabajo y la memoria, grabar el vídeo y probar el ZIP descomprimido. |
| 11 de diciembre | Entregar en PoliformaT y comprobar que quedan adjuntos los cuatro materiales. |

### Prueba conjunta

1. Abrid Inicio desde una copia descomprimida. Recorred las secciones con el teclado y volved por el enlace de cada página.
2. En Producto, elegid las tres vistas por turno y comprobad que cada pie coincide con su imagen. Anotad el precio unitario.
3. En Contacto, probad un teléfono de ocho dígitos y un correo sin @. Corregid ambos con el teclado y verificad que se conserva el mensaje. Después, probad el alta y el duplicado en la newsletter.
4. En Pedido, añadid una unidad por arrastre y otra con el botón «Añadir al carrito» usando el teclado. Debe haber una sola línea de 2 unidades y un total de 384,78 €. Reiniciad y comprobad que podéis volver a añadir la primera unidad.

### Material que se entrega

| Pieza | Comprobación antes de subirla |
| --- | --- |
| Código en ZIP | Incluye HTML, CSS, JS e imágenes con sus rutas relativas. Se abre desde `index.html` tras descomprimirlo. |
| Relación de trabajo - 1 hoja | Cada fichero tiene una persona responsable con nombre y figura la contribución real de cada integrante. |
| Memoria - máximo 10 páginas | Explica las tecnologías y su finalidad, las cuatro páginas implementadas y su aportación al ODS elegido. |
| Vídeo - 2-3 minutos, hasta 150 MB | Intervienen las cuatro personas y se ve el recorrido completo desde el punto de vista del visitante. |

Para un vídeo de 2 min 30 s, podéis dedicar 25 s a Inicio y el ODS, 35 s a la ficha, 40 s a la consulta de contacto y 50 s al pedido y el cierre. Las condiciones oficiales están en el [enunciado](instrucciones/Miniproyecto-web-2026-27.pdf) y en las [instrucciones de entrega](instrucciones/instrucciones_entrega.md).
