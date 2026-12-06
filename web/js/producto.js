// Cada pieza tiene un punto y unas coordenadas para cada vista de la placa.
const placa = document.getElementById("placa");
const imagenPlaca = document.getElementById("imagenPlaca");
const fichaTitulo = document.getElementById("fichaTitulo");
const fichaTexto = document.getElementById("fichaTexto");
const botonesVista = document.querySelectorAll(".boton-vista");
const piezas = pulsadores.concat(conectores);
const puntos = [];

function mostrarFicha(indice) {
    fichaTitulo.textContent = piezas[indice].nombre;
    fichaTexto.textContent = piezas[indice].texto;
    for (let i = 0; i < puntos.length; i++) {
        puntos[i].setAttribute("aria-pressed", i === indice);
    }
}

function limpiarFicha() {
    fichaTitulo.textContent = "";
    fichaTexto.textContent = "";
    for (const punto of puntos) {
        punto.setAttribute("aria-pressed", "false");
    }
}

function cambiarVista(vista) {
    imagenPlaca.src = vistas[vista].imagen;
    imagenPlaca.alt = vistas[vista].alt;
    placa.classList.toggle("placa-desnuda", vista === "desnuda");
    for (let i = 0; i < puntos.length; i++) {
        puntos[i].style.left = piezas[i][vista].x + "%";
        puntos[i].style.top = piezas[i][vista].y + "%";
    }
    for (const boton of botonesVista) {
        boton.setAttribute("aria-pressed", boton.dataset.vista === vista);
    }
}

for (let i = 0; i < piezas.length; i++) {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "punto";
    punto.setAttribute("aria-pressed", "false");

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = piezas[i].nombre;
    punto.appendChild(etiqueta);

    punto.addEventListener("click", function () {
        mostrarFicha(i);
    });

    placa.appendChild(punto);
    puntos.push(punto);
}

for (const boton of botonesVista) {
    boton.addEventListener("click", function () {
        cambiarVista(boton.dataset.vista);
    });
}

placa.addEventListener("click", function (evento) {
    if (evento.target === imagenPlaca) {
        limpiarFicha();
    }
});

placa.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        limpiarFicha();
    }
});

cambiarVista("montada");
