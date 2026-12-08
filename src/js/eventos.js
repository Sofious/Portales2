
// ==========================================
// EVENTOS Y LANZAMIENTOS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    const filtros = document.querySelectorAll(".evento-filter");
    const tarjetas = document.querySelectorAll(".evento-card");
    const resultados = document.querySelector(".eventos-results");
    const mensajeVacio = document.querySelector(".eventos-empty");

    // ==========================================
    // FILTROS POR CATEGORÍA
    // ==========================================

    function filtrarEventos(categoria) {
        let cantidadVisible = 0;

        tarjetas.forEach((tarjeta) => {
            const categoriaTarjeta = tarjeta.dataset.category;

            const mostrar =
                categoria === "Todos" ||
                categoriaTarjeta === categoria;

            tarjeta.hidden = !mostrar;

            if (mostrar) {
                cantidadVisible++;
            }
        });

        resultados.textContent =
            `Mostrando ${cantidadVisible} de ${tarjetas.length} eventos`;

        mensajeVacio.hidden = cantidadVisible !== 0;
    }

    filtros.forEach((filtro) => {
        filtro.addEventListener("click", () => {
            filtros.forEach((boton) => {
                boton.classList.remove("active");
                boton.setAttribute("aria-pressed", "false");
            });

            filtro.classList.add("active");
            filtro.setAttribute("aria-pressed", "true");

            filtrarEventos(filtro.dataset.filter);
        });
    });

    // Mostrar todos los eventos al iniciar
    filtrarEventos("Todos");

    // ==========================================
    // MODAL DE DETALLES DEL EVENTO
    // ==========================================

    const modal = document.querySelector(".evento-modal");

    const modalImagen = document.querySelector(
        ".evento-modal__image"
    );

    const modalTitulo = document.querySelector(
        ".evento-modal__title"
    );

    const modalDescripcion = document.querySelector(
        ".evento-modal__description"
    );

    const modalCategoria = document.querySelector(
        ".evento-modal__category"
    );

    const modalEstado = document.querySelector(
        ".evento-modal__status"
    );

    const modalFecha = document.querySelector(
        ".evento-modal__date"
    );

    const modalHora = document.querySelector(
        ".evento-modal__time"
    );

    const modalUbicacion = document.querySelector(
        ".evento-modal__location"
    );

    const cerrarModal = document.querySelector(
        ".evento-modal__close"
    );

    // Seleccionar los botones de todos los eventos
    // Incluyendo el evento destacado

    const botonesEventos = document.querySelectorAll(
        ".evento-card__button, .evento-featured__button"
    );

    // Abrir ventana de detalles

    botonesEventos.forEach((boton) => {
        boton.addEventListener("click", () => {
            modalImagen.src = boton.dataset.image;
            modalImagen.alt = boton.dataset.title;

            modalTitulo.textContent = boton.dataset.title;

            modalDescripcion.textContent =
                boton.dataset.description;

            modalCategoria.textContent =
                boton.dataset.category;

            modalEstado.textContent = boton.dataset.status;

            modalFecha.textContent = boton.dataset.date;

            modalHora.textContent = boton.dataset.time;

            modalUbicacion.textContent =
                boton.dataset.location;

            modal.showModal();

            document.body.style.overflow = "hidden";
        });
    });

    // Cerrar mediante el botón X

    cerrarModal.addEventListener("click", () => {
        modal.close();
    });

    // Cerrar al presionar fuera del contenido

    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            modal.close();
        }
    });

    // Restaurar desplazamiento al cerrar

    modal.addEventListener("close", () => {
        document.body.style.overflow = "";
    });
});
