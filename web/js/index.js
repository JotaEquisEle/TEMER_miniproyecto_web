// 1. Datos de la página de inicio.

const casosUso = [
    {
        titulo: "Concursos de radioafición",
        descripcion: "Durante un concurso, cada segundo cuenta. El Key Pad permite activar las memorias de voz, CW o RTTY sin abandonar la visualización del espectro de la emisora.",
        ventaja: "Agilidad durante los contactos."
    },
    {
        titulo: "Comunicaciones habituales",
        descripcion: "Controla la frecuencia, activa la transmisión y accede a las memorias del IC-7300 mediante pulsadores físicos.",
        ventaja: "Mayor comodidad de operación."
    },
    {
        titulo: "Radioafición más accesible",
        descripcion: "Los pulsadores físicos buscan facilitar el acceso a determinadas funciones sin depender exclusivamente de la pantalla táctil.",
        ventaja: "Menor dependencia de la interfaz táctil."
    }
];

const preguntasFrecuentes = [
    {
        pregunta: "¿Con qué emisoras es compatible el Key Pad?",
        respuesta: "El dispositivo está diseñado específicamente para el Icom IC-7300. La compatibilidad con otros modelos requiere una validación adicional."
    },
    {
        pregunta: "¿Necesita alimentación externa?",
        respuesta: "No. El dispositivo está diseñado para funcionar mediante la conexión con la emisora."
    },
    {
        pregunta: "¿Es necesario modificar la emisora?",
        respuesta: "No. El Key Pad se conecta entre la emisora y el micrófono sin modificar internamente el equipo."
    },
    {
        pregunta: "¿Puedo seguir utilizando mi micrófono?",
        respuesta: "Sí. El dispositivo permite mantener conectado el micrófono de la emisora."
    },
    {
        pregunta: "¿Necesito instalar algún programa?",
        respuesta: "No. El dispositivo está diseñado para funcionar sin necesidad de un ordenador ni de software adicional."
    },
    {
        pregunta: "¿Está diseñado para personas con discapacidad visual?",
        respuesta: "Uno de sus objetivos es facilitar el acceso a determinadas funciones mediante pulsadores físicos. Su utilidad deberá validarse con usuarios."
    }
];

// Coordenadas de la tienda ficticia (edificio 4D, ETSIT).
const tienda = {
    latitud: 39.47961,
    longitud: -0.34257
};

// 2. Referencias al DOM y estado de la animación.

const montajeKeyPad = document.getElementById("montaje-keypad");
const vistaKeyPad = document.getElementById("vista-keypad");
const botonMontaje = document.getElementById("alternar-montaje");
const informacionPiezas = document.getElementById("informacion-piezas");

const botonesCaso = document.querySelectorAll(".boton-caso");
const tituloCaso = document.getElementById("titulo-caso");
const descripcionCaso = document.getElementById("descripcion-caso");
const ventajaCaso = document.getElementById("ventaja-caso");

const botonDistancia = document.getElementById("boton-distancia");
const mensajeDistancia = document.getElementById("mensaje-distancia");

const botonVolverArriba = document.getElementById("volver-arriba");

let vistaFijada = false;
let ratonEncima = false;

// 3. Animación del montaje.

function actualizarMontaje() {
    const abierto = vistaFijada || ratonEncima;

    montajeKeyPad.classList.toggle("abierto", abierto);

    botonMontaje.setAttribute("aria-expanded", String(abierto));

    botonMontaje.textContent = abierto
        ? "Montar el Key Pad"
        : "Ver las piezas";

    vistaKeyPad.setAttribute("aria-label", abierto
        ? "Key Pad separado en tres capas: carcasa superior arriba, PCB en el centro y base abajo"
        : "Key Pad montado: carcasa superior, placa electrónica y base");

    informacionPiezas.hidden = !abierto;
}

// 4. Casos de uso interactivos.

function mostrarCaso(indice) {
    const caso = casosUso[indice];
    if (!caso) {
        return;
    }

    tituloCaso.textContent = caso.titulo;
    descripcionCaso.textContent = caso.descripcion;
    ventajaCaso.textContent = caso.ventaja;

    for (const boton of botonesCaso) {
        const seleccionado = Number(boton.dataset.caso) === indice;

        boton.setAttribute("aria-pressed", String(seleccionado));
    }
}

// 5. Preguntas frecuentes.

// Generar dinámicamente las preguntas frecuentes.
function generarPreguntasFrecuentes() {
    const listaFaq = document.getElementById("lista-faq");
    listaFaq.textContent = "";

    for (let i = 0; i < preguntasFrecuentes.length; i++) {
        const elemento = preguntasFrecuentes[i];

        const articulo = document.createElement("article");
        articulo.classList.add("elemento-faq");

        const boton = document.createElement("button");
        boton.type = "button";
        boton.classList.add("pregunta-faq");
        boton.textContent = elemento.pregunta;
        boton.setAttribute("aria-expanded", "false");
        boton.setAttribute("aria-controls", "respuesta-faq-" + i);

        const respuesta = document.createElement("p");
        respuesta.classList.add("respuesta-faq");
        respuesta.id = "respuesta-faq-" + i;
        respuesta.textContent = elemento.respuesta;
        respuesta.hidden = true;

        boton.addEventListener("click", function () {
            alternarPregunta(boton, respuesta);
        });

        articulo.appendChild(boton);
        articulo.appendChild(respuesta);

        listaFaq.appendChild(articulo);
    }
}

// Abrir o cerrar una pregunta frecuente.
function alternarPregunta(boton, respuesta) {
    const estabaAbierta = !respuesta.hidden;

    const botones = document.querySelectorAll(".pregunta-faq");
    const respuestas = document.querySelectorAll(".respuesta-faq");

    // Cerrar todas las preguntas.
    for (const elemento of botones) {
        elemento.setAttribute("aria-expanded", "false");
    }

    for (const elemento of respuestas) {
        elemento.hidden = true;
    }

    // Abrir la pregunta seleccionada si estaba cerrada.
    if (!estabaAbierta) {
        respuesta.hidden = false;
        boton.setAttribute("aria-expanded", "true");
    }
}

// 6. Geolocalización y cálculo de distancia.

// Convertir grados a radianes.
function gradosARadianes(grados) {
    return grados * Math.PI / 180;
}

// Calcular la distancia entre dos coordenadas.
function calcularDistancia(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radio medio de la Tierra en km.

    const diferenciaLat = gradosARadianes(lat2 - lat1);
    const diferenciaLon = gradosARadianes(lon2 - lon1);

    const a =
        Math.sin(diferenciaLat / 2) ** 2 +
        Math.cos(gradosARadianes(lat1)) *
        Math.cos(gradosARadianes(lat2)) *
        Math.sin(diferenciaLon / 2) ** 2;

    const c = 2 * Math.atan2(
        Math.sqrt(Math.min(1, a)),
        Math.sqrt(Math.max(0, 1 - a))
    );

    return R * c;
}

// Obtener la ubicación del visitante.
function obtenerUbicacion() {
    if (!window.isSecureContext || !navigator.geolocation) {
        mensajeDistancia.textContent =
            "La geolocalización no está disponible en este contexto o navegador.";
        return;
    }

    mensajeDistancia.textContent = "Obteniendo tu ubicación...";

    botonDistancia.disabled = true;

    navigator.geolocation.getCurrentPosition(
        mostrarDistancia,
        mostrarErrorUbicacion,
        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
}

// Mostrar la distancia hasta la tienda.
function mostrarDistancia(posicion) {
    const latitudUsuario = posicion.coords.latitude;
    const longitudUsuario = posicion.coords.longitude;

    const distancia = calcularDistancia(
        latitudUsuario,
        longitudUsuario,
        tienda.latitud,
        tienda.longitud
    );

    if (distancia < 1) {
        mensajeDistancia.textContent =
            "Estás aproximadamente a " + Math.round(distancia * 1000) +
            " metros de nuestra tienda (en línea recta).";
    } else {
        mensajeDistancia.textContent =
            "Estás aproximadamente a " + distancia.toLocaleString("es-ES", { maximumFractionDigits: 2, minimumFractionDigits: 2 }) +
            " km de nuestra tienda (en línea recta).";
    }

    botonDistancia.disabled = false;
}

// Gestionar los errores de geolocalización.
function mostrarErrorUbicacion(error) {
    switch (error.code) {
        case 1:
            mensajeDistancia.textContent =
                "No se ha autorizado el acceso a tu ubicación. Revisa los permisos del navegador.";
            break;

        case 2:
            mensajeDistancia.textContent =
                "No se ha podido determinar tu ubicación.";
            break;

        case 3:
            mensajeDistancia.textContent =
                "Se ha agotado el tiempo de espera.";
            break;

        default:
            mensajeDistancia.textContent =
                "Se ha producido un error desconocido.";
    }

    botonDistancia.disabled = false;
}

// 7. Navegación dentro de la página.

// Volver al inicio respetando la preferencia de movimiento reducido.
function volverArriba() {
    const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
        top: 0,
        behavior: movimientoReducido ? "instant" : "smooth"
    });
}

// 8. Eventos e inicialización.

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

for (const boton of botonesCaso) {
    boton.addEventListener("click", function () {
        const indice = Number(boton.dataset.caso);

        mostrarCaso(indice);
    });
}

botonDistancia.addEventListener("click", obtenerUbicacion);
botonVolverArriba.addEventListener("click", volverArriba);

// Mostrar los controles interactivos cuando JavaScript está activo.
botonMontaje.hidden = false;
document.getElementById("ayuda-montaje").hidden = false;
actualizarMontaje();
mostrarCaso(0);
generarPreguntasFrecuentes();
