const montajes = {
    montado: {
        precio: 19239,
        nombre: "Montado",
        descripcion: "Carcasa y placa con los componentes ya soldados"
    },
    "sin-componentes": {
        precio: 3900,
        nombre: "Placa sin componentes",
        descripcion: "Carcasa y placa desnuda"
    },
    kit: {
        precio: 8900,
        nombre: "Kit para soldar",
        descripcion: "Carcasa, placa y componentes sueltos para soldar en casa"
    }
};

const colores = { negro: "Negro", blanco: "Blanco", azul: "Azul", rojo: "Rojo" };

function importe(centimos) {
    return (centimos / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

// La versión y el color distinguen las configuraciones que se añaden al carrito.
function leerConfiguracion(tarjeta) {
    const configuracion = {
        clave: tarjeta.id,
        nombre: "Key Pad IC-7300",
        precio: 0,
        foto: tarjeta.querySelector("img").getAttribute("src"),
        detalles: []
    };

    if (tarjeta.id !== "keypad") {
        configuracion.nombre = tarjeta.querySelector("h3").textContent;
        configuracion.precio = Number(tarjeta.dataset.precio);
    }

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
        configuracion.detalles.push(colores[color.value]);
        configuracion.foto = "../../img/pedido/acabados/" + tarjeta.id + "-" + color.value + ".webp";

        if (montaje && montaje.value !== "montado") {
            configuracion.foto = "../../img/producto/ic7300keyboard-8P8C-key-sin-componentes.png";
            configuracion.fotoCarcasa = "../../img/pedido/acabados/carcasa-superior-" + color.value + ".webp";
        }
    }

    return configuracion;
}

function actualizarTarjeta(tarjeta) {
    const configuracion = leerConfiguracion(tarjeta);
    tarjeta.querySelector(".precio").textContent = importe(configuracion.precio);
    const foto = tarjeta.querySelector("img");
    foto.src = configuracion.foto;

    tarjeta.querySelector("button").setAttribute("aria-label", "Añadir " + configuracion.nombre);

    if (tarjeta.id === "keypad") {
        document.getElementById("descripcion-montaje").textContent = configuracion.descripcion;
        foto.alt = configuracion.nombre + ", " + configuracion.detalles.join(", ");
        const detalle = tarjeta.querySelector(".detalle-carcasa");
        detalle.hidden = !configuracion.fotoCarcasa;
        if (configuracion.fotoCarcasa) {
            foto.alt = "Vista de la placa sin componentes";
            detalle.src = configuracion.fotoCarcasa;
            detalle.alt = "Tapa de la carcasa en el color seleccionado";
        }
    }
}

for (const tarjeta of document.querySelectorAll(".articulo")) {
    if (tarjeta.id === "keypad") {
        for (const version of tarjeta.querySelectorAll('input[name="montaje"]')) {
            const precio = version.parentElement.querySelector(".precio-version");
            precio.textContent = importe(montajes[version.value].precio);
        }
    }

    tarjeta.addEventListener("change", function () {
        actualizarTarjeta(tarjeta);
    });
    actualizarTarjeta(tarjeta);
}
