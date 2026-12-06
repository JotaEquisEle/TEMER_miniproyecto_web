// Coordenadas de la tienda ficticia (edificio 4D, ETSIT).
const tienda = {
    latitud: 39.47961,
    longitud: -0.34257
};

// Geolocalización y cálculo de distancia.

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

const botonDistancia = document.getElementById("boton-distancia");
const mensajeDistancia = document.getElementById("mensaje-distancia");
botonDistancia.addEventListener("click", obtenerUbicacion);
