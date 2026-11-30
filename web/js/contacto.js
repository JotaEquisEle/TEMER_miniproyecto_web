const emails = [];

document
  .getElementById("formNewsletter")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("email").value;

    // Comprobar si el email ya está suscrito
    if (emails.includes(email)) {
      alert("Ya esta usted suscrito.");
      return;
    }

    // Crear y agregar nuevo email
    emails.push(email);
    alert("¡Felicitaciones! Te has suscrito al newsletter.");
  }
);


// Seleccionamos la imagen de la pantalla
const pantalla = document.getElementById("pantallaOsciloscopio");
// Seleccionamos todos los botones interactivos
const botones = document.querySelectorAll(".btn-interactivo");

botones.forEach((boton) => {
  // Escuchamos el clic en cada botón
  boton.addEventListener("click", function () {
    // Obtenemos la ruta de la imagen del atributo data-imagen
    const nuevaImagen = this.getAttribute("data-imagen");
    
    // Efecto de transición (parpadeo)
    pantalla.style.opacity = "0";
    
    // Esperamos 300ms (lo que dura la transición en CSS) para cambiar la imagen
    setTimeout(() => {
      pantalla.src = nuevaImagen;
      pantalla.style.opacity = "1";
    }, 300);
  });
});

