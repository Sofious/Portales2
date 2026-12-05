import contactoPage from "./pages/contacto.js";
import politicasPage from "./pages/politicas.js";

// Datos compartidos por todas las paginas
const baseContext = {
    nombreTienda: "Repuestos Moto"
};

// Cada pagina HTML apunta a su archivo de datos
const pages = {
    "/contacto.html": contactoPage,
    "/politicas.html": politicasPage
};

const getPageContext = (pagePath) => {
    return { ...baseContext, ...(pages[pagePath] ?? {}) };
};

export default getPageContext;
