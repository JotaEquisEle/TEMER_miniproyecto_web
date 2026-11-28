// La ficha de Producto y el pedido comparten este precio, expresado en céntimos.
const precioKeyPadCentimos = 19239;


// Las dos vistas de la placa que se pueden alternar en el visor
const vistas = {
    montada: {
        imagen: "../img/producto/ic7300keyboard-8P8C-key-frontal.png",
        alt: "Placa del Key Pad con los siete pulsadores montados"
    },
    desnuda: {
        imagen: "../img/producto/ic7300keyboard-8P8C-key-sin-componentes.png",
        alt: "Placa del Key Pad sin componentes, con la serigrafía a la vista"
    }
};

// Un objeto por pulsador
const pulsadores = [
    {
        id: "S1",
        tipo: "pulsador",
        nombre: "Memoria 1",
        texto: "Lanza la primera memoria de voz del transceptor sin tener que entrar en los menús de la pantalla.",
        montada: { x: 41.9, y: 29.5 },
        desnuda: { x: 40.8, y: 29.5 }
    },
    {
        id: "S5",
        tipo: "pulsador",
        nombre: "Subir",
        texto: "Sube un paso en frecuencia o en canal de memoria. Equivale a la tecla UP del micrófono original.",
        montada: { x: 49.8, y: 29.5 },
        desnuda: { x: 49.8, y: 29.5 }
    },
    {
        id: "S2",
        tipo: "pulsador",
        nombre: "Memoria 2",
        texto: "Lanza la segunda memoria de voz del transceptor.",
        montada: { x: 57.5, y: 29.5 },
        desnuda: { x: 58.5, y: 29.5 }
    },
    {
        id: "S7",
        tipo: "pulsador",
        nombre: "Transmitir",
        texto: "Activa la transmisión mientras se mantiene pulsado, sin necesidad de sujetar el micrófono con la mano.",
        montada: { x: 50, y: 50 },
        desnuda: { x: 50, y: 50 }
    },
    {
        id: "S3",
        tipo: "pulsador",
        nombre: "Memoria 3",
        texto: "Lanza la tercera memoria de voz del transceptor.",
        montada: { x: 42.3, y: 70.5 },
        desnuda: { x: 41.1, y: 70.5 }
    },
    {
        id: "S6",
        tipo: "pulsador",
        nombre: "Bajar",
        texto: "Baja un paso en frecuencia o en canal de memoria. Equivale a la tecla DOWN del micrófono original.",
        montada: { x: 50, y: 70.5 },
        desnuda: { x: 49.9, y: 70.5 }
    },
    {
        id: "S4",
        tipo: "pulsador",
        nombre: "Memoria 4",
        texto: "Lanza la cuarta memoria de voz del transceptor.",
        montada: { x: 57.8, y: 70.5 },
        desnuda: { x: 59, y: 70.5 }
    }
];

// Conectores de entrada y salida
const conectores = [
    {
        id: "P1",
        tipo: "conector",
        nombre: "Conector 8P8C superior",
        texto: "Conector RJ45 modular de 8 contactos del enlace con el transceptor.",
        montada: { x: 31.7, y: 39.2 },
        desnuda: { x: 29.5, y: 39.2 }
    },
    {
        id: "P2",
        tipo: "conector",
        nombre: "Conector 8P8C inferior",
        texto: "Conector RJ45 modular de 8 contactos del enlace con el micrófono.",
        montada: { x: 31.7, y: 60.1 },
        desnuda: { x: 29.5, y: 60.1}
    },
    {
        id: "PTT",
        tipo: "conector",
        nombre: "PTT",
        texto: "Jack para un pulsador externo de transmisión, por ejemplo un pedal.",
        montada: { x: 68.7, y: 36.8 },
        desnuda: { x: 71.5, y: 37.3 }
    },
    {
        id: "MIC",
        tipo: "conector",
        nombre: "MIC",
        texto: "Jack para conectar un micrófono externo a la cadena de audio.",
        montada: { x: 68.7, y: 50 },
        desnuda: { x: 71.5, y: 50.4 }
    },
    {
        id: "PHONES",
        tipo: "conector",
        nombre: "PHONES",
        texto: "Jack de salida de auriculares.",
        montada: { x: 68.7, y: 62.5 },
        desnuda: { x: 71.5, y: 62.9 }
    }
];