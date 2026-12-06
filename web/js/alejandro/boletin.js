// Alta simulada mientras la página está abierta.
const correosBoletin = [];
const formularioBoletin = document.getElementById("formNewsletter");
const correoBoletin = document.getElementById("email");
const avisoBoletin = document.getElementById("mensaje");

formularioBoletin.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const correo = correoBoletin.value.trim().toLowerCase();
    if (correosBoletin.includes(correo)) {
        avisoBoletin.textContent = "Este correo ya está suscrito.";
    } else {
        correosBoletin.push(correo);
        avisoBoletin.textContent = "Te has suscrito al boletín de demostración.";
        formularioBoletin.reset();
    }
});
