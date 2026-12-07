document.addEventListener("DOMContentLoaded", () => {
  const filtros = document.querySelectorAll(".blog-filter");
  const tarjetas = Array.from(document.querySelectorAll(".blog-card"));

  const contador = document.querySelector(".blog-results");
  const mensajeVacio = document.querySelector(".blog-empty");

  const contenedorPaginacion = document.querySelector(
    ".blog-pagination-container",
  );
  const paginacion = document.querySelector(".blog-pagination");
  const numeros = document.querySelector(".pagination-numbers");

  const anterior = document.querySelector(".pagination-prev");
  const siguiente = document.querySelector(".pagination-next");

  const articulosPorPagina = 6;

  let paginaActual = 1;
  let categoriaActual = "Todos";

  if (
    !filtros.length ||
    !tarjetas.length ||
    !contador ||
    !mensajeVacio ||
    !contenedorPaginacion ||
    !paginacion ||
    !numeros ||
    !anterior ||
    !siguiente
  ) {
    return;
  }

  function obtenerArticulosFiltrados() {
    return tarjetas.filter((tarjeta) => {
      return (
        categoriaActual === "Todos" ||
        tarjeta.dataset.category === categoriaActual
      );
    });
  }

  function crearNumeros(totalPaginas) {
    numeros.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {
      const boton = document.createElement("button");

      boton.type = "button";
      boton.textContent = i;
      boton.setAttribute("aria-label", `Ir a la página ${i}`);

      boton.classList.add("pagination-btn", "pagination-number");

      if (i === paginaActual) {
        boton.classList.add("active");
        boton.setAttribute("aria-current", "page");
      }

      boton.addEventListener("click", () => {
        paginaActual = i;
        mostrarArticulos();
      });

      numeros.appendChild(boton);
    }
  }

  function mostrarArticulos() {
    const articulosFiltrados = obtenerArticulosFiltrados();

    const totalArticulos = articulosFiltrados.length;

    const totalPaginas = Math.ceil(totalArticulos / articulosPorPagina);

    paginaActual = Math.min(paginaActual, Math.max(1, totalPaginas));

    const inicio = (paginaActual - 1) * articulosPorPagina;
    const fin = inicio + articulosPorPagina;

    tarjetas.forEach((tarjeta) => {
      tarjeta.hidden = true;
    });

    articulosFiltrados.slice(inicio, fin).forEach((tarjeta) => {
      tarjeta.hidden = false;
    });

    mensajeVacio.hidden = totalArticulos !== 0;

    // CONTADOR DE RESULTADOS
    if (totalArticulos === 0) {
      contador.textContent = "No hay artículos disponibles";
    } else {
      contador.textContent =
        `Mostrando ${inicio + 1} - ${Math.min(fin, totalArticulos)} ` +
        `de ${totalArticulos} artículos`;
    }

    crearNumeros(totalPaginas);

    anterior.disabled = paginaActual === 1;

    siguiente.disabled = paginaActual === totalPaginas || totalPaginas === 0;

    // OCULTAR TODO EL CONTENEDOR SI NO HAY VARIAS PÁGINAS
    contenedorPaginacion.hidden = totalPaginas <= 1;
  }

  anterior.addEventListener("click", () => {
    if (paginaActual > 1) {
      paginaActual--;
      mostrarArticulos();
    }
  });

  siguiente.addEventListener("click", () => {
    const totalPaginas = Math.ceil(
      obtenerArticulosFiltrados().length / articulosPorPagina,
    );

    if (paginaActual < totalPaginas) {
      paginaActual++;
      mostrarArticulos();
    }
  });

  filtros.forEach((filtro) => {
    filtro.addEventListener("click", () => {
      categoriaActual = filtro.dataset.filter;

      paginaActual = 1;

      filtros.forEach((boton) => {
        boton.classList.remove("active");
        boton.setAttribute("aria-pressed", "false");
      });

      filtro.classList.add("active");
      filtro.setAttribute("aria-pressed", "true");

      mostrarArticulos();
    });
  });

  mostrarArticulos();
});
