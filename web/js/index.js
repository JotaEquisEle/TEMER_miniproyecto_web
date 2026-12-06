// Cada grupo comparte un detalle activo. El clic lo fija y Escape lo cierra.
function prepararDetalles(bloques) {
    let botonActivo = null;
    let fijado = false;

    function mostrar(boton) {
        if (boton === botonActivo) {
            return;
        }

        if (botonActivo) {
            document.getElementById(botonActivo.getAttribute("aria-controls")).hidden = true;
            botonActivo.setAttribute("aria-expanded", "false");
        }

        botonActivo = boton;
        fijado = false;
        if (boton) {
            document.getElementById(boton.getAttribute("aria-controls")).hidden = false;
            boton.setAttribute("aria-expanded", "true");
        }
    }

    for (const bloque of bloques) {
        const boton = bloque.querySelector("button") || bloque;

        boton.addEventListener("click", function () {
            if (botonActivo === boton && fijado) {
                mostrar(null);
            } else {
                mostrar(boton);
                fijado = true;
            }
        });

        boton.addEventListener("focus", function () {
            mostrar(boton);
        });

        bloque.addEventListener("mouseenter", function () {
            mostrar(boton);
        });

        function cerrarAlSalir(evento) {
            if (botonActivo !== boton || fijado || bloque.contains(evento.relatedTarget)) {
                return;
            }
            if (evento.type === "mouseleave" && bloque.contains(document.activeElement)) {
                return;
            }
            mostrar(null);
        }

        bloque.addEventListener("mouseleave", cerrarAlSalir);
        bloque.addEventListener("focusout", cerrarAlSalir);
        bloque.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && botonActivo === boton) {
                boton.focus();
                mostrar(null);
            }
        });
    }
}

for (const tarjeta of document.querySelectorAll(".tarjeta-ventaja")) {
    prepararDetalles([tarjeta]);
}
prepararDetalles(document.querySelectorAll(".objetivo"));

// Los casos comparten una fotografía; solo hay un texto abierto cada vez.
const botonesCaso = document.querySelectorAll(".boton-caso");
const fotoCaso = document.getElementById("foto-caso");

for (const boton of botonesCaso) {
    boton.addEventListener("click", function () {
        const abrir = boton.getAttribute("aria-expanded") === "false";
        for (const otro of botonesCaso) {
            otro.setAttribute("aria-expanded", "false");
            document.getElementById(otro.getAttribute("aria-controls")).hidden = true;
        }
        if (abrir) {
            boton.setAttribute("aria-expanded", "true");
            document.getElementById(boton.getAttribute("aria-controls")).hidden = false;
            fotoCaso.src = boton.dataset.imagen;
            fotoCaso.alt = boton.dataset.descripcion;
        }
    });
}

// Solo una respuesta puede quedar abierta a la vez.
const botonesFaq = document.querySelectorAll(".pregunta-faq");
for (const boton of botonesFaq) {
    boton.addEventListener("click", function () {
        const abrir = boton.getAttribute("aria-expanded") === "false";
        for (const pregunta of botonesFaq) {
            pregunta.setAttribute("aria-expanded", "false");
            document.getElementById(pregunta.getAttribute("aria-controls")).hidden = true;
        }
        if (abrir) {
            boton.setAttribute("aria-expanded", "true");
            document.getElementById(boton.getAttribute("aria-controls")).hidden = false;
        }
    });
}
