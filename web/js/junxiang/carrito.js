// El catálogo proporciona la configuración elegida y los precios en céntimos.
const catalogo = document.getElementById("catalogo");
const carrito = document.getElementById("carrito");
const lineas = document.getElementById("lineas");
const reiniciar = document.getElementById("reiniciar");

function actualizarTotal() {
    let suma = 0;
    let hayError = false;
    for (const linea of lineas.children) {
        const campo = linea.querySelector("input");
        const subtotal = campo.valueAsNumber * Number(linea.dataset.precio);
        const valido = campo.validity.valid && Number.isSafeInteger(subtotal);
        campo.setAttribute("aria-invalid", String(!valido));
        linea.querySelector(".error").hidden = valido;
        if (valido) {
            linea.querySelector(".subtotal").textContent = importe(subtotal);
            suma += subtotal;
        } else {
            linea.querySelector(".subtotal").textContent = "";
            hayError = true;
        }
    }
    const total = document.getElementById("total");
    if (hayError) {
        total.textContent = "—";
    } else {
        total.textContent = importe(suma);
    }
    const vacio = lineas.children.length === 0;
    document.getElementById("vacio").hidden = !vacio;
    reiniciar.disabled = vacio;
}

function anadir(tarjeta) {
    const configuracion = leerConfiguracion(tarjeta);
    const idLinea = "linea-" + configuracion.clave;
    const existente = document.getElementById(idLinea);
    if (existente) {
        const campo = existente.querySelector("input");
        if (campo.validity.valid) {
            campo.value = campo.valueAsNumber + 1;
        } else {
            campo.value = 1;
        }
    } else {
        const linea = document.createElement("li");
        linea.innerHTML = `
            <div class="resumen-articulo">
                <strong class="nombre"></strong>
                <p class="variante" hidden></p>
            </div>
            <label>Unidades <input type="number" min="1" step="1" value="1" required></label>
            <span class="subtotal"></span>
            <button type="button">Quitar</button>
            <span class="error" hidden>Introduce un número entero positivo.</span>`;
        linea.id = idLinea;
        linea.dataset.precio = configuracion.precio;
        linea.querySelector(".nombre").textContent = configuracion.nombre;

        const detalle = configuracion.detalles.join(", ");
        const variante = linea.querySelector(".variante");
        variante.textContent = detalle;
        variante.hidden = !detalle;
        let nombreCompleto = configuracion.nombre;
        if (detalle) {
            nombreCompleto += ", " + detalle;
        }

        const foto = document.createElement("img");
        foto.src = configuracion.foto;
        foto.alt = "";
        linea.insertBefore(foto, linea.firstElementChild);

        const campo = linea.querySelector("input");
        campo.setAttribute("aria-label", "Unidades de " + nombreCompleto);
        campo.addEventListener("input", actualizarTotal);

        const quitar = linea.querySelector("button");
        quitar.setAttribute("aria-label", "Quitar " + nombreCompleto);
        quitar.addEventListener("click", function () {
            linea.remove();
            actualizarTotal();
            tarjeta.querySelector("button").focus();
        });
        lineas.appendChild(linea);
    }
    actualizarTotal();
}

// Cada tarjeta envía su identificador al soltarla, como en la práctica de arrastre.
function prepararArrastre(tarjeta) {
    tarjeta.addEventListener("dragstart", function (evento) {
        evento.dataTransfer.setData("text/plain", tarjeta.id);
        evento.dataTransfer.effectAllowed = "copy";
    });
    tarjeta.addEventListener("dragend", function () {
        carrito.classList.remove("sobre");
    });
}

for (const tarjeta of document.querySelectorAll(".articulo")) {
    if (tarjeta.draggable) {
        prepararArrastre(tarjeta);
    }
    const boton = tarjeta.querySelector("button");
    const textoBoton = boton.textContent;
    let avisoPendiente;
    boton.addEventListener("click", function () {
        anadir(tarjeta);
        boton.textContent = "Añadido";
        clearTimeout(avisoPendiente);
        avisoPendiente = setTimeout(function () {
            boton.textContent = textoBoton;
        }, 1200);
    });
}

carrito.addEventListener("dragover", function (evento) {
    evento.preventDefault();
    evento.dataTransfer.dropEffect = "copy";
    carrito.classList.add("sobre");
});

carrito.addEventListener("dragleave", function (evento) {
    if (!carrito.contains(evento.relatedTarget)) {
        carrito.classList.remove("sobre");
    }
});

carrito.addEventListener("drop", function (evento) {
    evento.preventDefault();
    carrito.classList.remove("sobre");
    const id = evento.dataTransfer.getData("text/plain");
    const tarjeta = document.getElementById(id);
    if (tarjeta && tarjeta.parentElement === catalogo) {
        anadir(tarjeta);
    }
});

reiniciar.addEventListener("click", function () {
    lineas.textContent = "";
    actualizarTotal();
    document.querySelector("#keypad button").focus();
});
