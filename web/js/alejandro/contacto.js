const pestanasEquipo = document.querySelectorAll(".pestanas-equipo button");
const teclasOsciloscopio = document.querySelectorAll(".boton-osciloscopio");
const visorEquipo = document.getElementById("visor-equipo");
const fotoEquipo = document.getElementById("foto-equipo");
const numeroEquipo = document.getElementById("numero-equipo");
const nombreEquipo = document.getElementById("nombre-equipo");

function seleccionarCanal(numero) {
    const seleccion = document.getElementById("canal-" + numero);

    for (const pestana of pestanasEquipo) {
        const activa = pestana === seleccion;
        pestana.setAttribute("aria-selected", String(activa));
        pestana.tabIndex = activa ? 0 : -1;
    }

    for (const tecla of teclasOsciloscopio) {
        tecla.setAttribute("aria-pressed", String(tecla.dataset.canal === numero));
    }

    visorEquipo.setAttribute("aria-labelledby", seleccion.id);
    numeroEquipo.textContent = Texto_canal(numero);
    nombreEquipo.textContent = seleccion.textContent;
    fotoEquipo.src = "../../img/contacto/" + seleccion.dataset.foto;
}
function Texto_canal(numero) {
    switch (numero) {
        case "1":
            return "VHF(30-300 MHz)";
        case "2":
            return "UHF(300-3000 MHz)";
        case "3":
            return "SHF(3-30 GHz)";
        case "4":
            return "EHF(30-300 GHz)";
        default:
            return "VHF(30-300 MHz)";
    }
}
function pulsarCanal(evento) {
    seleccionarCanal(evento.currentTarget.dataset.canal);
}

// Las flechas recorren las pestañas. Tab lleva a los botones del instrumento.
function recorrerCanales(evento) {
    let indice = Number(evento.currentTarget.dataset.canal) - 1;
    const ultima = pestanasEquipo.length - 1;

    switch (evento.key) {
        case "ArrowRight":
            indice = indice === ultima ? 0 : indice + 1;
            break;
        case "ArrowLeft":
            indice = indice === 0 ? ultima : indice - 1;
            break;
        case "Home":
            indice = 0;
            break;
        case "End":
            indice = ultima;
            break;
        default:
            return;
    }

    evento.preventDefault();
    const siguiente = pestanasEquipo[indice];
    seleccionarCanal(siguiente.dataset.canal);
    siguiente.focus();
}

for (const pestana of pestanasEquipo) {
    pestana.addEventListener("click", pulsarCanal);
    pestana.addEventListener("keydown", recorrerCanales);
}

for (const tecla of teclasOsciloscopio) {
    tecla.addEventListener("click", pulsarCanal);
}


