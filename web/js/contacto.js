const listaSuscriptores = new Set([]);


const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Referencias al DOM
const form    = document.getElementById("formNewsletter");
const input   = document.getElementById("email");
const mensaje = document.getElementById("mensaje");

/**
 * Muestra un mensaje en pantalla con el estilo adecuado.
 * @param {string} texto - Texto a mostrar
 * @param {"error"|"exito"} tipo - Clase CSS a aplicar
 */
function mostrar(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = tipo;
}

/**
 * Normaliza el email: quita espacios y pasa a minúsculas.
 * @param {string} valor
 * @returns {string}
 */
function normalizar(valor) {
  return valor.trim().toLowerCase();
}

/**
 * Valida el formato del email con la regex.
 * @param {string} email - Email ya normalizado
 * @returns {boolean}
 */
function esEmailValido(email) {
  return REGEX_EMAIL.test(email);
}

// Manejador del envío del formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = normalizar(input.value);

  // 0. Campo vacío
  if (!email) {
    mostrar("⚠️ Escribe un correo electrónico.", "error");
    return;
  }

  // 1. Validación de formato
  if (!esEmailValido(email)) {
    mostrar("❌ El formato del correo no es válido (ej: nombre@dominio.com).", "error");
    return;
  }

  // 2. Comprobación de duplicado
  if (listaSuscriptores.has(email)) {
    mostrar("❌ Ese correo ya está suscrito al newsletter.", "error");
    return;
  }

  // 3. Alta exitosa
  listaSuscriptores.add(email);
  mostrar("✅ ¡Gracias por unirte al newsletter!", "exito");

  form.reset();
});