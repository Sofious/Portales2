import { agregarProducto } from "./carrito.js";

const selectCategoria = document.getElementById("filtro-categoria");
const selectMoto = document.getElementById("filtro-moto");
const selectAnio = document.getElementById("filtro-anio");
const botonLimpiar = document.getElementById("filtro-limpiar");
const formulario = document.getElementById("catalog-filters");
const grid = document.getElementById("catalogo-grid");
const contador = document.getElementById("catalogo-contador");
const mensajeVacio = document.getElementById("catalogo-vacio");

const tarjetas = Array.from(document.querySelectorAll(".product-card"));

// Revisa si el producto sirve para la moto y el año elegidos
// Lista vacia = producto universal (sirve para todas)
function esCompatible(compatibilidad, moto, anio) {
    if (compatibilidad.length === 0) return true;

    return compatibilidad.some((item) => {
        const motoOk = !moto || item.modelo === moto;
        const anioOk = !anio || (anio >= item.desde && anio <= item.hasta);
        return motoOk && anioOk;
    });
}

// Muestra u oculta las tarjetas segun los filtros
function filtrar() {
    const categoria = selectCategoria.value;
    const moto = selectMoto.value;
    const anio = Number(selectAnio.value);

    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
        const compatibilidad = JSON.parse(tarjeta.dataset.compat);

        const categoriaOk = !categoria || tarjeta.dataset.categoria === categoria;
        const compatibleOk = esCompatible(compatibilidad, moto, anio);
        const mostrar = categoriaOk && compatibleOk;

        tarjeta.hidden = !mostrar;
        if (mostrar) visibles++;
    });

    contador.textContent = `Mostrando ${visibles} de ${tarjetas.length} productos`;
    mensajeVacio.hidden = visibles !== 0;
}

function limpiar() {
    selectCategoria.value = "";
    selectMoto.value = "";
    selectAnio.value = "";
    filtrar();
}

// Agregar al carrito (un solo listener para todas las tarjetas)
grid.addEventListener("click", (evento) => {
    const boton = evento.target.closest(".product-card-add");
    if (!boton) return;

    const tarjeta = boton.closest(".product-card");

    agregarProducto({
        id: Number(tarjeta.dataset.id),
        nombre: tarjeta.dataset.nombre,
        precio: Number(tarjeta.dataset.precio),
        imagen: tarjeta.dataset.imagen
    });

    // Aviso rapido en el boton
    boton.textContent = "Agregado ✓";
    boton.classList.add("is-added");
    setTimeout(() => {
        boton.textContent = "Agregar";
        boton.classList.remove("is-added");
    }, 1200);
});

// Eventos de los filtros
[selectCategoria, selectMoto, selectAnio].forEach((select) => {
    select.addEventListener("change", filtrar);
});
botonLimpiar.addEventListener("click", limpiar);
formulario.addEventListener("submit", (evento) => evento.preventDefault());

// Si llega ?categoria=motor (por ejemplo desde el footer), se aplica
const categoriaUrl = new URLSearchParams(window.location.search).get("categoria");
if (categoriaUrl) {
    selectCategoria.value = categoriaUrl;
}

filtrar();