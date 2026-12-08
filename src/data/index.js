import inicioPage from "./pages/inicio.js";
import acercaPage from "./pages/acerca.js";
import catalogoPage from "./pages/catalogo.js";
import contactoPage from "./pages/contacto.js";
import politicasPage from "./pages/politicas.js";
import blogPage from "./pages/blog.js";
import faqPage from "./pages/faq.js";
import categorias from "./categorias.js";
import galeriaPage from "./pages/galeria.js";
import eventosPage from "./pages/eventos.js";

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
    horario: "Lunes a sábado, 8:00 AM - 5:00 PM",
  },
  categorias,
};

// Cada pagina HTML apunta a su archivo de datos
const pages = {
  "/": inicioPage,
  "/index.html": inicioPage,
  "/acerca.html": acercaPage,
  "/catalogo.html": catalogoPage,
  "/contacto.html": contactoPage,
  "/politicas.html": politicasPage,
  "/blog.html": blogPage,
  "/faq.html": faqPage,
  "/galeria.html": galeriaPage,
  "/eventos.html": eventosPage,
};

const getPageContext = (pagePath) => {
  return { ...baseContext, ...(pages[pagePath] ?? {}) };
};

export default getPageContext;
