const emails = [];
const formulario = document.getElementById("formNewsletter");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const email = document.getElementById("email").value;

    if (emails.includes(email)) {
        mensaje.textContent = "Este correo ya está suscrito.";
        return;
    }

    emails.push(email);
    mensaje.textContent = "Te has suscrito al boletín.";
});

const pantalla = document.getElementById("pantallaOsciloscopio");
const canalActivo = document.getElementById("canal-activo");
const botones = document.querySelectorAll(".btn-interactivo");
const pantallaAlternativa = "../img/contacto/pantalla-base.jpg";

pantalla.addEventListener("error", function () {
    // Muestra la pantalla disponible si falta una foto del equipo.
    if (pantalla.getAttribute("src") !== pantallaAlternativa) {
        pantalla.src = pantallaAlternativa;
    }
});

botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
        botones.forEach(function (otroBoton) {
            otroBoton.setAttribute("aria-pressed", String(otroBoton === boton));
        });

        canalActivo.textContent = boton.dataset.nombre;
        pantalla.src = boton.dataset.imagen;
    });
});
