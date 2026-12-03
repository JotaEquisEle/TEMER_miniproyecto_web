# Miniproyecto web - Tienda Key Pad

El equipo desarrollará una tienda para presentar el Key Pad del Icom IC-7300 y sus accesorios y trabajar el ODS 10. El primer paso es asignar un nombre a cada una de las cuatro páginas en el [plan de trabajo](Plan_KeyPad_TEMER.md). Para editar la guía juntos, abrid `Plan_KeyPad_TEMER.docx` en la carpeta compartida de OneDrive.

| Carpeta | Qué contiene |
| --- | --- |
| `web/` | Abrid `index.html` para navegar a Producto, Contacto o Simular pedido. Los estilos y scripts del equipo irán en `css/` y `js/`. |
| `web/secciones/` | Producto, Contacto y el simulador de pedido con catálogo y carrito. |
| `web/img/` | Una carpeta por página: `index/`, `producto/`, `contacto/` y `pedido/`. Las tres vistas del Key Pad están en `producto/`. |
| `instrucciones/` | El enunciado de la asignatura y los requisitos de entrega. |

## Árbol del proyecto

```text
miniproyecto-web/
├── README.md
├── Plan_KeyPad_TEMER.md
├── web/
│   ├── index.html
│   ├── secciones/
│   │   ├── producto.html
│   │   ├── contacto.html
│   │   └── pedido.html
│   ├── css/
│   │   ├── estilos.css
│   │   ├── index.css
│   │   ├── producto.css
│   │   ├── pedido.css
│   │   └── contacto.css
│   ├── js/
│   │   ├── datos-producto.js
│   │   ├── producto.js
│   │   ├── contacto.js
│   │   └── pedido.js
│   └── img/
│       ├── index/
│       ├── producto/
│       │   ├── placa.png
│       │   ├── tapa.png
│       │   └── base.png
│       ├── contacto/
│       └── pedido/
│           ├── cable.jpg
│           ├── funda.jpg
│           └── icono_compra.png
└── instrucciones/
    ├── Miniproyecto-web-2026-27.pdf
    └── instrucciones_entrega.md
```

Al final del proyecto, `entrega/` podrá reunir los materiales para PoliformaT. Para preparar el ZIP de código, comprimid el contenido de `web/` conservando sus subcarpetas. Al descomprimirlo, podréis abrir `index.html` directamente.

## Ideas previas

1. Pagina web para comercializar el producto del trabajo de Gtept. (ODS: 9 y 10)
2. Aulas en vatios: pagina web para simular consumo energetico y concienciar a la población.(ODS: 7 y 12)
3. Nevera Cero: Organiza los alimentos de tu nevera y te propone recetas que aprovechen los ingredientes a utilizar(ODS 12)
4. Mercadillo universitario: Pagina web para el mercadillo de la UPV(ODS 12)
