for (const articulo of articulos) {
    let tarjeta;
    if (articulo.versiones) {
        tarjeta = document.getElementById(articulo.id);
        mostrarVersiones(tarjeta, articulo);
    } else {
        tarjeta = crearTarjetaAccesorio(articulo);
    }

    if (articulo.tieneColores) {
        mostrarColores(tarjeta, articulo);
    }

    const boton = tarjeta.querySelector("button");
    completarNombreBoton(boton, articulo.nombreCarrito || articulo.nombre);
    tarjeta.addEventListener("input", function () {
        actualizarTarjeta(tarjeta, articulo);
    });
    actualizarTarjeta(tarjeta, articulo);
}

function mostrarVersiones(tarjeta, articulo) {
    tarjeta.querySelector("h2").textContent = articulo.nombre;
    document.getElementById("compatibilidad").textContent = articulo.compatibilidad;
    const foto = document.createElement("img");
    tarjeta.querySelector("figure").appendChild(foto);

    let opciones = "";
    for (const version of articulo.versiones) {
        opciones += `<label class="opcion-version">
            <input type="radio" name="montaje" value="${version.id}">
            <span>${version.nombre}</span>
            <strong class="precio-version">${importe(version.precioCentimos)}</strong>
        </label>`;
    }
    const grupo = document.getElementById("versiones");
    grupo.innerHTML = opciones;
    grupo.querySelector("input").checked = true;
}

function importe(centimos) {
    let euros = String(Math.floor(centimos / 100));
    const resto = centimos % 100;
    let decimales = String(resto);
    if (resto < 10) {
        decimales = "0" + resto;
    }

    if (euros.length > 4) {
        for (let i = euros.length - 3; i > 0; i -= 3) {
            euros = euros.substring(0, i) + "." + euros.substring(i);
        }
    }
    return euros + "," + decimales + "\u00a0€";
}

function mostrarColores(tarjeta, articulo) {
    let opciones = "";
    for (const color in coloresCarcasa) {
        const nombre = coloresCarcasa[color];
        let muestra = `<span class="elegir-carcasa-color ${color}"></span> ${nombre}`;
        if (articulo.versiones) {
            muestra = `<span>${muestra}</span>`;
        }
        opciones += `<label class="opcion-breve" title="${nombre}">
            <input type="radio" name="${articulo.id}-color" class="color-carcasa" value="${color}">
            ${muestra}
        </label>`;
    }
    const grupo = tarjeta.querySelector(".opciones-breves");
    grupo.innerHTML = opciones;
    grupo.querySelector("input").checked = true;
}

function completarNombreBoton(boton, nombre) {
    const texto = document.createElement("span");
    texto.setAttribute("style", "position: absolute; width: 1px; height: 1px; overflow: hidden;");
    texto.textContent = " " + nombre;
    boton.appendChild(texto);
}

function actualizarTarjeta(tarjeta, articulo) {
    const configuracion = leerConfiguracion(tarjeta, articulo);
    const foto = tarjeta.querySelector("img");
    foto.src = configuracion.foto;
    foto.alt = configuracion.nombreCompleto;
    tarjeta.querySelector(".precio").textContent = importe(configuracion.precio);
    if (configuracion.descripcion) {
        document.getElementById("montaje").textContent = configuracion.descripcion;
    }
}

function leerConfiguracion(tarjeta, articulo) {
    let clave = articulo.id;
    let modelo = articulo;
    const detalles = [];
    if (articulo.versiones) {
        const montaje = tarjeta.querySelector('input[name="montaje"]:checked').value;
        for (const version of articulo.versiones) {
            if (version.id === montaje) {
                modelo = version;
                break;
            }
        }
        clave += "-" + modelo.id;
        detalles.push(modelo.nombre);
    }

    let foto = modelo.foto;
    if (articulo.tieneColores) {
        const color = tarjeta.querySelector(".color-carcasa:checked").value;
        clave += "-" + color;
        detalles.push(coloresCarcasa[color]);
        foto += "-" + color;
    }
    const nombre = articulo.nombreCarrito || articulo.nombre;
    const variante = detalles.join(", ");
    let nombreCompleto = nombre;
    if (variante) {
        nombreCompleto += ", " + variante;
    }
    return {
        clave: clave,
        nombre: nombre,
        nombreCompleto: nombreCompleto,
        variante: variante,
        descripcion: modelo.descripcion,
        foto: "../../img/pedido/" + foto + ".webp",
        precio: modelo.precioCentimos
    };
}

function crearTarjetaAccesorio(articulo) {
    const tarjeta = document.createElement("article");
    tarjeta.id = articulo.id;
    tarjeta.setAttribute("class", "articulo");
    tarjeta.draggable = true;

    let selectorColores = "";
    if (articulo.tieneColores) {
        selectorColores = `<fieldset>
            <legend>Color ${articulo.nombre.toLowerCase()}</legend>
            <div class="opciones-breves"></div>
        </fieldset>`;
    }
    tarjeta.innerHTML = `
        <figure><img alt="" draggable="false"></figure>
        <div class="datos-articulo">
            <h3>${articulo.nombre}</h3>
            ${selectorColores}
            <div class="compra-articulo">
                <p class="precio"></p>
                <button type="button">Añadir</button>
            </div>
        </div>
        `;
    document.getElementById("accesorio").appendChild(tarjeta);
    return tarjeta;
}
