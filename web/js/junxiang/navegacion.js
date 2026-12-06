// El fragmento del marco indica qué página ha abierto el usuario.
const paginaActual = window.location.hash.substring(1);
const enlaceActual = document.getElementById("enlace-" + paginaActual);

if (enlaceActual) {
    enlaceActual.setAttribute("aria-current", "page");
}
