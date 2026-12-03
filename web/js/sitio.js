// Cabecera, pie y selector de tema compartidos por las cuatro páginas.
const paginaActual = document.body.getAttribute("data-pagina");
const raizSitio = paginaActual === "inicio" ? "" : "../";
const paginasSitio = [
    { id: "inicio", nombre: "Inicio", ruta: "index.html" },
    { id: "producto", nombre: "Producto", ruta: "secciones/producto.html" },
    { id: "contacto", nombre: "Contacto", ruta: "secciones/contacto.html" },
    { id: "pedido", nombre: "Simular pedido", ruta: "secciones/pedido.html" }
];

let enlacesSitio = "";
for (const pagina of paginasSitio) {
    const actual = pagina.id === paginaActual ? ' aria-current="page"' : "";
    enlacesSitio += `<a href="${raizSitio}${pagina.ruta}"${actual}>${pagina.nombre}</a>`;
}

const cabeceraSitio = document.getElementById("cabecera-sitio");
cabeceraSitio.innerHTML = `
    <div class="limite contenido-cabecera">
        <a class="marca" href="${raizSitio}index.html">
            <strong>Tienda Key Pad</strong>
            <span>Para Icom IC-7300</span>
        </a>
        <div class="controles-cabecera">
            <nav aria-label="Secciones de la tienda">${enlacesSitio}</nav>
            <details class="selector-tema" id="tema-sitio">
                <summary class="boton boton-tema" aria-label="Cambiar tema de color" title="Cambiar tema de color">
                    <img src="${raizSitio}img/sitio/paleta.svg" width="20" height="20" alt="">
                </summary>
                <div class="opciones-tema" role="group" aria-label="Temas de color">
                    <button type="button" data-tema="verde" aria-pressed="true">Verde petróleo</button>
                    <button type="button" data-tema="solar" aria-pressed="false">Solar</button>
                    <button type="button" data-tema="lavanda" aria-pressed="false">Lavanda</button>
                </div>
            </details>
        </div>
    </div>`;

function ajustarAlturaCabecera() {
    // El carrito se coloca debajo aunque el menú ocupe dos filas.
    document.documentElement.style.setProperty("--alto-cabecera", cabeceraSitio.offsetHeight + "px");
}

ajustarAlturaCabecera();
window.addEventListener("resize", ajustarAlturaCabecera);

document.getElementById("pie-sitio").innerHTML = `
    <div class="limite contenido-pie">
        <div>
            <p class="marca-pie">Tienda Key Pad</p>
            <p>Proyecto académico - Programación Web y Sistemas Inmersivos</p>
            <p>Universitat Politècnica de València - Curso 2026/2027</p>
        </div>
        <button type="button" id="volver-arriba">Volver arriba</button>
    </div>`;

const selectorTema = document.getElementById("tema-sitio");
const botonTema = selectorTema.querySelector("summary");
const opcionesTema = selectorTema.querySelectorAll("button");

function aplicarTema(tema) {
    document.documentElement.setAttribute("data-tema", tema);
    for (const opcion of opcionesTema) {
        opcion.setAttribute("aria-pressed", String(opcion.dataset.tema === tema));
    }
}

aplicarTema("verde");

// Al volver atrás o adelante, el navegador puede recuperar la página anterior.
window.addEventListener("pageshow", function (evento) {
    if (evento.persisted) aplicarTema("verde");
});

for (const opcion of opcionesTema) {
    opcion.addEventListener("click", function () {
        aplicarTema(opcion.dataset.tema);
        selectorTema.open = false;
        botonTema.focus();
    });
}

document.addEventListener("click", function (evento) {
    if (!selectorTema.contains(evento.target)) selectorTema.open = false;
});

selectorTema.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && selectorTema.open) {
        selectorTema.open = false;
        botonTema.focus();
    }
});

document.getElementById("volver-arriba").addEventListener("click", function () {
    const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: movimientoReducido ? "instant" : "smooth" });
});
