const articulos = [
    { id: "keypad", nombre: "Key Pad IC-7300", precio: precioKeyPadCentimos, foto: "../img/producto/placa.png" },
    { id: "cable", nombre: "Cable jack de 3,5 mm", precio: 900, foto: "../img/pedido/cable.jpg" },
    { id: "funda", nombre: "Funda de transporte", precio: 1200, foto: "../img/pedido/funda.jpg" },
    { id: "carcasa-superior", nombre: "Carcasa superior", precio: 800, foto: "../img/producto/tapa.png" },
    { id: "carcasa-inferior", nombre: "Carcasa inferior", precio: 600, foto: "../img/producto/base.png" }
];

const catalogo = document.getElementById("catalogo");
const carrito = document.getElementById("carrito");
const lineas = document.getElementById("lineas");
const reiniciar = document.getElementById("reiniciar");
const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

function importe(centimos) {
    return euros.format(centimos / 100);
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

function anadir(articulo) {
    const existente = document.getElementById("linea-" + articulo.id);
    if (existente) {
        const campo = existente.querySelector("input");
        campo.value = campo.validity.valid ? campo.valueAsNumber + 1 : 1;
    } else {
        const linea = document.getElementById("linea-carrito").content.firstElementChild.cloneNode(true);
        linea.id = "linea-" + articulo.id;
        linea.dataset.precio = articulo.precio;
        linea.querySelector(".nombre").textContent = articulo.nombre;

        // Movemos la imagen al carrito y dejamos otra en el catálogo para repetir el arrastre.
        const foto = document.getElementById(articulo.id).querySelector("img");
        foto.before(foto.cloneNode(true));
        foto.draggable = false;
        linea.prepend(foto);

        const campo = linea.querySelector("input");
        campo.setAttribute("aria-label", "Unidades de " + articulo.nombre);
        campo.addEventListener("input", actualizarTotal);
        const quitar = linea.querySelector("button");
        quitar.setAttribute("aria-label", "Quitar " + articulo.nombre);
        quitar.addEventListener("click", function () {
            linea.remove();
            actualizarTotal();
            document.getElementById(articulo.id).querySelector("button").focus();
        });
        lineas.appendChild(linea);
    }
    actualizarTotal();
}

for (const articulo of articulos) {
    const tarjeta = document.getElementById("tarjeta").content.firstElementChild.cloneNode(true);
    tarjeta.id = articulo.id;
    tarjeta.querySelector("img").src = articulo.foto;
    tarjeta.querySelector("h3").textContent = articulo.nombre;
    tarjeta.querySelector(".precio").textContent = importe(articulo.precio);
    const boton = tarjeta.querySelector("button");
    boton.setAttribute("aria-label", "Añadir " + articulo.nombre);
    boton.addEventListener("click", () => anadir(articulo));

    // Como en el solitario de P5, se envía el identificador al destino.
    tarjeta.addEventListener("dragstart", function (evento) {
        evento.dataTransfer.setData("text/plain", articulo.id);
        evento.dataTransfer.effectAllowed = "copy";
    });
    tarjeta.addEventListener("dragend", () => carrito.classList.remove("sobre"));
    catalogo.insertBefore(tarjeta, document.getElementById("proximamente"));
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
    if (articulo) anadir(articulo);
});

reiniciar.addEventListener("click", function () {
    lineas.replaceChildren();
    actualizarTotal();
    catalogo.querySelector("button").focus();
});
