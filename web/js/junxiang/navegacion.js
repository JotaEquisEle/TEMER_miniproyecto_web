/* 
    Ejemplo:
    URL: "http://127.0.0.1:5500/web/secciones/junxiang/header.html#pedido"
    partes[0] = http://127.0.0.1:5500/web/secciones/junxiang/header.html
    partes[1] = pedido
    paginaActual = "pedido"
*/
const partes = document.URL.split("#");
const paginaActual = partes[1] || ""; // Si partes[1] está vacío (undefined), paginaActual vale "" (cadena vacía)

// Unimos "menu-" con la paginaActual para conseguir el id del enlace, lo del "menu-" del header.html o footer.htmls
const idEnlace = "menu-" + paginaActual;

// Con esto buscamos el id que está en el header.html o footer.html, por ejemplo id="menu-pedido" o id="menu-inicio"
// Si existe, por ejemplo enlaceActual contendrá "<a id="menu-pedido" href="pedido.html">Simular pedido</a>"
const enlaceActual = document.getElementById(idEnlace);

// Si hemos encontrado el enlace, le añadimos aria-current="page" que corresponda a la página que estamos viendo
if (enlaceActual !== null) {
    enlaceActual.setAttribute("aria-current", "page");
}