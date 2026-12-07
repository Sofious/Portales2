// Cada producto se guarda como: { id, nombre, precio, imagen, cantidad }
const CLAVE = "carrito";

export function obtenerCarrito() {
    try {
        return JSON.parse(localStorage.getItem(CLAVE)) || [];
    } catch {
        return [];
    }
}

function guardarCarrito(carrito) {
    localStorage.setItem(CLAVE, JSON.stringify(carrito));
    actualizarContador();
}

export function agregarProducto(producto) {
    const carrito = obtenerCarrito();
    const existente = carrito.find((item) => item.id === producto.id);

    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito(carrito);
}

export function contarProductos() {
    return obtenerCarrito().reduce((total, item) => total + item.cantidad, 0);
}

export function actualizarContador() {
    const contador = document.getElementById("cart-count");
    if (!contador) return;

    const total = contarProductos();
    contador.textContent = total;
    contador.hidden = total === 0;
}

actualizarContador();
window.addEventListener("storage", actualizarContador);