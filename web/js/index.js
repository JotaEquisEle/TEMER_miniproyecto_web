const montajeKeyPad = document.getElementById("montaje-keypad");
const vistaKeyPad = document.getElementById("vista-keypad");
const botonMontaje = document.getElementById("alternar-montaje");
let vistaFijada = false;
let ratonEncima = false;

function actualizarMontaje() {
    const abierto = vistaFijada || ratonEncima;
    montajeKeyPad.classList.toggle("abierto", abierto);
    botonMontaje.setAttribute("aria-expanded", String(abierto));
    botonMontaje.textContent = abierto ? "Montar el Key Pad" : "Ver las piezas";
    vistaKeyPad.setAttribute("aria-label", abierto
        ? "Key Pad separado en tres capas: carcasa superior arriba, PCB en el centro y base abajo"
        : "Key Pad montado: carcasa superior, placa electrónica y base");
}

// El ratón abre la vista temporalmente; al salir vuelve a su estado anterior.
vistaKeyPad.addEventListener("pointerenter", function (evento) {
    if (evento.pointerType === "mouse") {
        ratonEncima = true;
        actualizarMontaje();
    }
});

vistaKeyPad.addEventListener("pointerleave", function (evento) {
    if (evento.pointerType === "mouse") {
        ratonEncima = false;
        actualizarMontaje();
    }
});

// Un botón normal admite clic, toque, Enter y la barra espaciadora.
botonMontaje.addEventListener("click", function () {
    vistaFijada = !montajeKeyPad.classList.contains("abierto");
    ratonEncima = false;
    actualizarMontaje();
});

montajeKeyPad.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        vistaFijada = false;
        ratonEncima = false;
        actualizarMontaje();
    }
});

// Con JavaScript desactivado se conserva la ilustración montada.
botonMontaje.hidden = false;
document.getElementById("ayuda-montaje").hidden = false;
