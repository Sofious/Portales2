// ==========================================
// GALERÍA DE CLIENTES
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    const filtros = document.querySelectorAll(".galeria-filter");
    const tarjetas = document.querySelectorAll(".galeria-card");
    const resultados = document.querySelector(".galeria-results");
    const mensajeVacio = document.querySelector(".galeria-empty");

    // ==========================================
    // FILTROS POR CATEGORÍA
    // ==========================================

    function filtrarMotocicletas(categoria) {
        let cantidadVisible = 0;

        tarjetas.forEach((tarjeta) => {
            const categoriaTarjeta = tarjeta.dataset.category;

            const mostrar =
                categoria === "Todas" ||
                categoriaTarjeta === categoria;

            tarjeta.hidden = !mostrar;

            if (mostrar) {
                cantidadVisible++;
            }
        });

        resultados.textContent =
            `Mostrando ${cantidadVisible} de ${tarjetas.length} motocicletas`;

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

            filtrarMotocicletas(filtro.dataset.filter);
        });
    });

    // Mostrar todas las motocicletas al iniciar
    filtrarMotocicletas("Todas");

    // ==========================================
    // MODAL DE FOTOGRAFÍAS
    // ==========================================

    const modal = document.querySelector(".galeria-modal");

    const modalImagen = document.querySelector(
        ".galeria-modal__image"
    );

    const modalTitulo = document.querySelector(
        ".galeria-modal__title"
    );

    const modalDescripcion = document.querySelector(
        ".galeria-modal__description"
    );

    const cerrarModal = document.querySelector(
        ".galeria-modal__close"
    );

    const botonesFotografia = document.querySelectorAll(
        ".galeria-card__button"
    );

    // Abrir fotografía
    botonesFotografia.forEach((boton) => {
        boton.addEventListener("click", () => {
            modalImagen.src = boton.dataset.image;
            modalImagen.alt = boton.dataset.title;

            modalTitulo.textContent = boton.dataset.title;

            modalDescripcion.textContent =
                boton.dataset.description;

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
