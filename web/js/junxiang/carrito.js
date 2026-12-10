const carrito = document.getElementById("carrito");
const articulosSeleccionados = document.getElementById("articulos-seleccionados");
const mensajeVacio = document.getElementById("vacio");
const total = document.getElementById("total");
const reiniciar = document.getElementById("reiniciar");
let articuloArrastrado = null;
let entradasCarrito = 0;

// Al abrir la página se prepara el botón «Añadir» de cada tarjeta.
for (const articulo of articulos) {
    const tarjeta = document.getElementById(articulo.id);
    const boton = tarjeta.querySelector("button");

    boton.addEventListener("click", function () {
        anadirCarrito(articulo);
    });

    if (tarjeta.draggable) {
        prepararArrastre(tarjeta, articulo);
    }
}

function prepararArrastre(tarjeta, articulo) {
    tarjeta.addEventListener("dragstart", function (evento) {
        if (evento.target !== tarjeta) {
            return;
        }
        articuloArrastrado = articulo;
        evento.dataTransfer.setData("text/plain", tarjeta.id);
    });
    tarjeta.addEventListener("dragend", function () {
        articuloArrastrado = null;
        entradasCarrito = 0;
        carrito.classList.remove("sobre");
    });
}

// Al pasar entre hijos del carrito también se producen entradas y salidas.
carrito.addEventListener("dragenter", function () {
    if (articuloArrastrado) {
        entradasCarrito++;
    }
});

carrito.addEventListener("dragover", function (evento) {
    if (articuloArrastrado) {
        evento.preventDefault();
        carrito.classList.add("sobre");
    }
});

carrito.addEventListener("dragleave", function () {
    if (entradasCarrito > 0) {
        entradasCarrito--;
    }
    if (entradasCarrito === 0) {
        carrito.classList.remove("sobre");
    }
});

carrito.addEventListener("drop", function (evento) {
    evento.preventDefault();
    entradasCarrito = 0;
    carrito.classList.remove("sobre");
    const id = evento.dataTransfer.getData("text/plain");
    if (articuloArrastrado && articuloArrastrado.id === id) {
        anadirCarrito(articuloArrastrado);
    }
    articuloArrastrado = null;
});

function anadirCarrito(articulo) {
    const tarjeta = document.getElementById(articulo.id);
    const configuracion = leerConfiguracion(tarjeta, articulo);
    const idLinea = "linea-" + configuracion.clave;
    const existente = document.getElementById(idLinea);

    if (existente) {
        const unidades = existente.querySelector(".unidades");
        unidades.textContent = Number(unidades.textContent) + 1;
    } else {
        const linea = crearLineaCarrito(configuracion);
        linea.id = idLinea;
        articulosSeleccionados.appendChild(linea);
    }

    actualizarImporte();
}

function crearLineaCarrito(configuracion) {
    const linea = document.createElement("li");
    linea.setAttribute("data-precio", configuracion.precio);
    linea.innerHTML = `
        <img alt="">
        <div style="width: 80%;"><strong></strong></div>
        <span>Unidades: <span class="unidades">1</span></span>
        <span class="subtotal"></span>
        <button type="button">Quitar</button>`;

    linea.querySelector("img").src = configuracion.foto;
    linea.querySelector("strong").textContent = configuracion.nombre;
    if (configuracion.variante) {
        const variante = document.createElement("p");
        variante.textContent = configuracion.variante;
        linea.querySelector("div").appendChild(variante);
    }

    const quitar = linea.querySelector("button");
    completarNombreBoton(quitar, configuracion.nombreCompleto);
    quitar.addEventListener("click", function () {
        articulosSeleccionados.removeChild(linea);
        actualizarImporte();
    });
    return linea;
}

function actualizarImporte() {
    let suma = 0;

    for (const linea of articulosSeleccionados.children) {
        const unidades = Number(linea.querySelector(".unidades").textContent);
        const precio = Number(linea.getAttribute("data-precio"));
        const subtotal = unidades * precio;
        linea.querySelector(".subtotal").textContent = importe(subtotal);
        suma += subtotal;
    }

    total.textContent = importe(suma);

    if (articulosSeleccionados.children.length === 0) {
        mensajeVacio.style.display = "block";
        reiniciar.disabled = true;
    } else {
        mensajeVacio.style.display = "none";
        reiniciar.disabled = false;
    }
}

reiniciar.addEventListener("click", function () {
    articulosSeleccionados.textContent = "";
    actualizarImporte();
});
