import catalogoPage from "./pages/catalogo.js";
import contactoPage from "./pages/contacto.js";
import politicasPage from "./pages/politicas.js";
import categorias from "./categorias.js";

// Datos compartidos por todas las paginas (header y footer los usan)
const baseContext = {
    titulo: "DUB",
    nombreTienda: "Repuestos Moto",
    contacto: {
        telefono: "8963-9388",
        telefonoEnlace: "tel:+50489639388",
        whatsappEnlace: "https://wa.me/50489639388",
        correo: "dubshop019@gmail.com",
        ubicacion: "Tegucigalpa, Honduras",
        horario: "Lunes a sábado, 8:00 AM - 5:00 PM"
    },
    categorias
};

// Cada pagina HTML apunta a su archivo de datos
const pages = {
    "/catalogo.html": catalogoPage,
    "/contacto.html": contactoPage,
    "/politicas.html": politicasPage
};

const getPageContext = (pagePath) => {
    return { ...baseContext, ...(pages[pagePath] ?? {}) };
};

export default getPageContext;