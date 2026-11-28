// Funcion para calibrar los pixeles donde se encuentran los centros de los botones
// para representar su funcion 
/*
const placa = document.getElementById("placa");

placa.addEventListener("click", function (evento) {
    const caja = placa.getBoundingClientRect();
    const x = ((evento.clientX - caja.left) / caja.width) * 100;
    const y = ((evento.clientY - caja.top) / caja.height) * 100;
    console.log("x: " + x.toFixed(1) + ",  y: " + y.toFixed(1));
});
*/

// Visor interactivo de la página de producto
// Los datos de los pulsadores están en datos-producto.js

const placa = document.getElementById("placa");
const imagenPlaca = document.getElementById("imagenPlaca");
const fichaTitulo = document.getElementById("fichaTitulo");
const fichaTexto = document.getElementById("fichaTexto");
const botonesVista = document.querySelectorAll(".boton-vista");

// Pulsadores y conectores se dibujan igual, así que se recorren juntos
const elementos = pulsadores.concat(conectores);

// Cada entrada guarda el botón creado y los datos a los que corresponde
const puntos = [];


// ---------- Creación de los puntos ---------- 

elementos.forEach(function (dato) {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "punto punto-" + dato.tipo;



    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta";
    etiqueta.textContent = dato.nombre;
    punto.appendChild(etiqueta);

    punto.addEventListener("click", function () {
        mostrarFicha(dato);
    });

    placa.appendChild(punto);
    puntos.push({ elemento: punto, datos: dato });
});


// ---------- Funciones ---------- 

// Coloca cada punto en las coordenadas que le corresponden en esa vista. 
function colocarPuntos(vista) {
    puntos.forEach(function (punto) {
        punto.elemento.style.left = punto.datos[vista].x + "%";
        punto.elemento.style.top = punto.datos[vista].y + "%";
    });
}

// Escribe en el panel la información del elemento elegido y marca su punto.
function mostrarFicha(dato) {
    fichaTitulo.textContent = dato.nombre;
    fichaTexto.textContent = dato.texto;

    puntos.forEach(function (punto) {
        punto.elemento.classList.toggle("activo", punto.datos.id === dato.id);
    });
}

// Devuelve el panel a su estado inicial y desmarca todos los puntos.
function limpiarFicha() {
    fichaTitulo.textContent = "Selecciona un pulsador o conector";
    fichaTexto.textContent = "Recorre la placa con el ratón para descubrir sus pulsadores y conectores.";

    puntos.forEach(function (punto) {
        punto.elemento.classList.remove("activo");
    });
}

// Cambia la imagen, recoloca los puntos y actualiza los botones de vista. 
function cambiarVista(vista) {
    imagenPlaca.src = vistas[vista].imagen;
    imagenPlaca.alt = vistas[vista].alt;
    colocarPuntos(vista);

    botonesVista.forEach(function (boton) {
        boton.setAttribute("aria-pressed", boton.dataset.vista === vista);
    });
}

// Un clic fuera de cualquier punto deshace la selección.
document.addEventListener("click", function (evento) {
    if (!evento.target.closest(".punto")) {
        limpiarFicha();
    }
});


// ---------- Eventos y arranque ---------- 

botonesVista.forEach(function (boton) {
    boton.addEventListener("click", function () {
        cambiarVista(boton.dataset.vista);
    });
});

cambiarVista("montada");


