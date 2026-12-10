const coloresCarcasa = {
    negro: "Negro",
    blanco: "Blanco",
    azul: "Azul",
    rojo: "Rojo"
};

const articulos = [
    {
        id: "key-pad",
        nombre: "Key Pad",
        nombreCarrito: "Key Pad IC-7300",
        compatibilidad: "COMPATIBLE CON ICOM IC-7300",
        tieneColores: true,
        versiones: [
            {
                id: "montado",
                nombre: "Montado",
                precioCentimos: 19239,
                foto: "acabados/keypad",
                descripcion: "Carcasa y placa con los componentes ya soldados"
            },
            {
                id: "sin-componentes",
                nombre: "Placa sin componentes",
                precioCentimos: 3900,
                foto: "acabados/sin-componentes",
                descripcion: "Carcasa y placa desnuda"
            },
            {
                id: "kit",
                nombre: "Kit para soldar",
                precioCentimos: 8900,
                foto: "acabados/kit",
                descripcion: "Carcasa, placa y componentes sueltos para soldar en casa"
            }
        ]
    },
    {
        id: "pedal",
        nombre: "Pedal PTT",
        precioCentimos: 1900,
        foto: "pedal-ptt"
    },
    {
        id: "microfono",
        nombre: "Micrófono externo",
        precioCentimos: 2900,
        foto: "microfono-externo"
    },
    {
        id: "cable",
        nombre: "Cable jack de 3,5 mm",
        precioCentimos: 900,
        foto: "cable"
    },
    {
        id: "funda",
        nombre: "Funda de transporte",
        precioCentimos: 1200,
        foto: "funda"
    },
    {
        id: "carcasa-superior",
        nombre: "Carcasa superior",
        precioCentimos: 800,
        foto: "acabados/carcasa-superior",
        tieneColores: true
    },
    {
        id: "carcasa-inferior",
        nombre: "Carcasa inferior",
        precioCentimos: 600,
        foto: "acabados/carcasa-inferior",
        tieneColores: true
    }
];
