const articulos = [
    { id: "keypad", nombre: "Key Pad IC-7300", precio: precioKeyPadCentimos, carcasa: true },
    { id: "pedal", nombre: "Pedal PTT", precio: 1900, foto: "../img/pedido/pedal-ptt.webp", descripcion: "Pulsa con el pie para activar la transmisión." },
    { id: "microfono", nombre: "Micrófono externo", precio: 2900, foto: "../img/pedido/microfono-externo.webp", descripcion: "Para la entrada de micrófono del Key Pad." },
    { id: "cable", nombre: "Cable jack de 3,5 mm", precio: 900, foto: "../img/pedido/cable.jpg" },
    { id: "funda", nombre: "Funda de transporte", precio: 1200, foto: "../img/pedido/funda.jpg" },
    { id: "carcasa-superior", nombre: "Carcasa superior", precio: 800, carcasa: true },
    { id: "carcasa-inferior", nombre: "Carcasa inferior", precio: 600, carcasa: true }
];

const montajes = {
    montado: {
        precio: precioKeyPadCentimos,
        nombre: "Montado",
        descripcion: "Carcasa y placa con los componentes ya soldados."
    },
    "sin-componentes": {
        precio: 3900,
        nombre: "Placa sin componentes",
        descripcion: "Carcasa y placa desnuda."
    },
    kit: {
        precio: 8900,
        nombre: "Kit para soldar",
        descripcion: "Carcasa, placa y componentes sueltos para soldar en casa."
    }
};

const colores = { negro: "Negro", blanco: "Blanco", azul: "Azul", rojo: "Rojo" };

const destacado = document.getElementById("producto-destacado");
const catalogo = document.getElementById("catalogo");
const carrito = document.getElementById("carrito");
const lineas = document.getElementById("lineas");
const reiniciar = document.getElementById("reiniciar");
const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

function importe(centimos) {
    return euros.format(centimos / 100);
}

// La clave distingue dos configuraciones del mismo artículo en el carrito.
function leerConfiguracion(articulo, tarjeta) {
    const configuracion = {
        clave: articulo.id,
        precio: articulo.precio,
        foto: articulo.foto,
        detalles: []
    };

    const montaje = tarjeta.querySelector('input[name="montaje"]:checked');
    if (montaje) {
        const version = montajes[montaje.value];
        configuracion.clave += "-" + montaje.value;
        configuracion.precio = version.precio;
        configuracion.descripcion = version.descripcion;
        configuracion.detalles.push(version.nombre);
    }

    const color = tarjeta.querySelector(".color-carcasa:checked");
    if (color) {
        configuracion.clave += "-" + color.value;
        configuracion.color = colores[color.value];
        configuracion.foto = "../img/pedido/acabados/" + articulo.id + "-" + color.value + ".webp";
        configuracion.detalles.push(configuracion.color);
    }

    return configuracion;
}

function actualizarTarjeta(articulo, tarjeta) {
    const configuracion = leerConfiguracion(articulo, tarjeta);

    const precio = tarjeta.querySelector(".precio");
    const precioNuevo = importe(configuracion.precio);
    if (precio.textContent !== precioNuevo) precio.textContent = precioNuevo;

    if (configuracion.descripcion) {
        tarjeta.querySelector(".descripcion-montaje").textContent = configuracion.descripcion;
    }

    if (configuracion.foto) {
        const foto = tarjeta.querySelector("img");
        if (foto.getAttribute("src") !== configuracion.foto) foto.src = configuracion.foto;
    }

    if (configuracion.color && articulo.id === "keypad") {
        tarjeta.querySelector(".pie-foto").textContent = "Vista de la carcasa · " + configuracion.color;
    }
}

function actualizarTotal() {
    let suma = 0;
    let hayError = false;
    for (const linea of lineas.children) {
        const campo = linea.querySelector("input");
        const subtotal = campo.valueAsNumber * Number(linea.dataset.precio);
        const valido = campo.validity.valid && Number.isSafeInteger(subtotal);
        campo.setAttribute("aria-invalid", String(!valido));
        linea.querySelector(".error").hidden = valido;
        linea.querySelector(".subtotal").textContent = valido ? importe(subtotal) : "";
        if (valido) suma += subtotal;
        else hayError = true;
    }
    document.getElementById("total").textContent = hayError ? "—" : importe(suma);
    const vacio = lineas.children.length === 0;
    document.getElementById("vacio").hidden = !vacio;
    reiniciar.disabled = vacio;
}

function anadir(articulo, tarjeta) {
    const configuracion = leerConfiguracion(articulo, tarjeta);
    const idLinea = "linea-" + configuracion.clave;
    const existente = document.getElementById(idLinea);
    if (existente) {
        const campo = existente.querySelector("input");
        campo.value = campo.validity.valid ? campo.valueAsNumber + 1 : 1;
    } else {
        const linea = document.getElementById("linea-carrito").content.firstElementChild.cloneNode(true);
        linea.id = idLinea;
        linea.dataset.precio = configuracion.precio;
        linea.querySelector(".nombre").textContent = articulo.nombre;

        const detalle = configuracion.detalles.join(", ");
        const variante = linea.querySelector(".variante");
        variante.textContent = detalle;
        variante.hidden = !detalle;
        const nombreCompleto = detalle ? articulo.nombre + ", " + detalle : articulo.nombre;

        if (configuracion.foto) {
            // Copiamos la vista elegida al carrito para conservar su color.
            const foto = tarjeta.querySelector("img").cloneNode(true);
            foto.draggable = false;
            linea.prepend(foto);
        }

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

for (const articulo of articulos) {
    const tarjeta = document.getElementById("tarjeta").content.firstElementChild.cloneNode(true);
    tarjeta.id = articulo.id;
    tarjeta.querySelector("h3").textContent = articulo.nombre;

    if (articulo.foto || articulo.carcasa) {
        tarjeta.querySelector(".foto-articulo").hidden = false;
    }

    if (articulo.descripcion) {
        const descripcion = tarjeta.querySelector(".descripcion-articulo");
        descripcion.textContent = articulo.descripcion;
        descripcion.hidden = false;
    }

    const opciones = tarjeta.querySelector(".opciones-articulo");
    if (articulo.id === "keypad") {
        opciones.appendChild(document.getElementById("opciones-montaje").content.cloneNode(true));
        tarjeta.querySelector(".pie-foto").hidden = false;
        const versiones = opciones.querySelectorAll('input[name="montaje"]');
        for (const version of versiones) {
            const precio = version.parentElement.querySelector(".precio-version");
            precio.textContent = importe(montajes[version.value].precio);
        }
    }
    if (articulo.carcasa) {
        opciones.appendChild(document.getElementById("opciones-carcasa").content.cloneNode(true));
        for (const color of opciones.querySelectorAll(".color-carcasa")) {
            color.name = articulo.id + "-color";
        }
        opciones.hidden = false;
        opciones.addEventListener("change", function () {
            actualizarTarjeta(articulo, tarjeta);
        });
    }
    actualizarTarjeta(articulo, tarjeta);

    const boton = tarjeta.querySelector("button");
    boton.setAttribute("aria-label", "Añadir " + articulo.nombre);
    boton.addEventListener("click", () => anadir(articulo, tarjeta));

    if (articulo.id === "keypad") {
        destacado.appendChild(tarjeta);
    } else {
        tarjeta.draggable = true;
        tarjeta.querySelector("img").draggable = true;

        // Como en el solitario de P5, se envía el identificador al destino.
        tarjeta.addEventListener("dragstart", function (evento) {
            evento.dataTransfer.setData("text/plain", articulo.id);
            evento.dataTransfer.effectAllowed = "copy";
        });
        tarjeta.addEventListener("dragend", () => carrito.classList.remove("sobre"));
        catalogo.insertBefore(tarjeta, document.getElementById("proximamente"));
    }
}

carrito.addEventListener("dragover", function (evento) {
    evento.preventDefault();
    evento.dataTransfer.dropEffect = "copy";
    carrito.classList.add("sobre");
});

carrito.addEventListener("dragleave", function (evento) {
    if (!carrito.contains(evento.relatedTarget)) carrito.classList.remove("sobre");
});

carrito.addEventListener("drop", function (evento) {
    evento.preventDefault();
    carrito.classList.remove("sobre");
    const id = evento.dataTransfer.getData("text/plain");
    const articulo = articulos.find(elemento => elemento.id === id);
    const tarjeta = document.getElementById(id);
    if (articulo && tarjeta && tarjeta.draggable) anadir(articulo, tarjeta);
});

reiniciar.addEventListener("click", function () {
    lineas.replaceChildren();
    actualizarTotal();
    destacado.querySelector("button").focus();
});
