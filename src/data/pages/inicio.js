import catalogo from "./catalogo.js";

const detallesDestacados = {
    "Escape Akrapovic": "Escape deportivo de alto rendimiento para un sonido y una respuesta superiores.",
    "Kit de arrastre": "Kit completo de cadena y piñones para renovar la transmisión de tu moto.",
    "Batería de gel 12V": "Batería sellada de gel, libre de mantenimiento y con mayor duración.",
    "Llanta adventure": "Llanta doble propósito para asfalto y terracería, lista para el camino."
};

const nombresDestacados = [
    "Escape Akrapovic",
    "Kit de arrastre",
    "Batería de gel 12V",
    "Llanta adventure"
];

const destacados = nombresDestacados.map((nombre) => {
    const producto = catalogo.productos.find((item) => item.nombre === nombre);

    return {
        imagen: producto.imagen,
        nombre: producto.nombre,
        detalle: detallesDestacados[nombre],
        precio: producto.precioTexto,
        enlace: "catalogo.html"
    };
});

const fotos = [
    { inclinacion: "left", pin: "red", imagen: "/img/blog/cascos.jpg", alt: "Cascos de motocicleta", leyenda: "Cascos y seguridad" },
    { inclinacion: "right-subtle", pin: "green", imagen: "/img/blog/estribos.jpg", alt: "Estribos de motocicleta", leyenda: "Estribos y comodidad" },
    { inclinacion: "right", pin: "yellow", imagen: "/img/blog/protectores.jpg", alt: "Protectores de motocicleta", leyenda: "Protectores" },
    { inclinacion: "left-subtle", pin: "blue", imagen: "/img/blog/personalizacion.jpg", alt: "Personalización de motocicleta", leyenda: "Personalización" },
    { inclinacion: "left", pin: "yellow", imagen: "/img/blog/tendencias.jpg", alt: "Tendencias en accesorios", leyenda: "Tendencias" }
];

const data = {
    hero: {
        titulo: "Repuestos y accesorios para tu moto",
        texto: "Calidad, variedad y asesoría en un solo lugar.",
        boton: "Ver catálogo",
        enlace: "catalogo.html",
        fotos: [
            { imagen: "/img/carousel/moto1-hd.jpg", alt: "Moto deportiva negra entre humo" },
            { imagen: "/img/carousel/moto2-hd.jpg", alt: "Piloto inclinando en la pista" },
            { imagen: "/img/carousel/moto3-hd.jpg", alt: "Moto naranja en estudio" },
            { imagen: "/img/carousel/moto4.jpeg", alt: "Honda CBR roja al atardecer" },
            { imagen: "/img/carousel/moto5-hd.jpg", alt: "Moto deportiva en circuito" },
            { imagen: "/img/carousel/moto6-hd.jpg", alt: "Moto amarilla junto al lago" }
        ]
    },
    destacados,
    fotos
};

export default data;
