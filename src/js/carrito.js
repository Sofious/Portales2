// Contrato con el catálogo: import { addToCart } from './carrito.js';
// addToCart({ id: 'sku-123', name: 'Repuesto', price: 350, quantity: 1 });
// price: número en lempiras, o null para artículos por cotizar.
export const CART_KEY = 'dub.cart.v1';
// Teléfono publicado en index.html, con prefijo de Honduras. Confirmar que recibe WhatsApp.
export const WHATSAPP_NUMBER = '50489639388';
const MAX_QTY = 99;
const MAX_ITEMS = 50;
const money = (value) => 'L ' + new Intl.NumberFormat('es-HN', {
    minimumFractionDigits: 2, maximumFractionDigits: 2
}).format(value);
let fallbackCart = [];
let storageFailed = false;

function normalize(item) {
    if (!item || typeof item !== 'object') return null;
    const id = String(item.id ?? '').trim().slice(0, 160);
    const name = String(item.name ?? '').trim().slice(0, 120);
    if (!id || !name) return null;
    const n = Number(item.price);
    const price = item.price == null || item.price === '' || !Number.isFinite(n) || n < 0 || n > 100000000
        ? null : Math.round(n * 100) / 100;
    const qty = Number(item.quantity ?? 1);
    const quantity = Number.isFinite(qty) ? Math.max(1, Math.min(MAX_QTY, Math.trunc(qty))) : 1;
    return { id, name, price, quantity, imagen: item.imagen ?? '' };
}

export function getCart() {
    if (storageFailed) return fallbackCart.slice();
    try {
        const raw = localStorage.getItem(CART_KEY);
        const parsed = JSON.parse(raw ?? '[]');
        if (!Array.isArray(parsed)) return [];
        const unique = new Map();
        for (const item of parsed) {
            const clean = normalize(item);
            if (clean && !unique.has(clean.id)) unique.set(clean.id, clean);
        }
        return Array.from(unique.values()).slice(0, MAX_ITEMS);
    } catch {
        return fallbackCart.slice();
    }
}

function saveCart(items) {
    fallbackCart = items;
    let persisted = true;
    try { localStorage.setItem(CART_KEY, JSON.stringify(items)); storageFailed = false; }
    catch { persisted = false; storageFailed = true; }
    window.dispatchEvent(new CustomEvent('dub:cart-updated', { detail: { persisted } }));
    return persisted;
}

export function addToCart(product) {
    const item = normalize(product);
    if (!item) throw new Error('El artículo necesita id y nombre.');
    const items = getCart();
    const index = items.findIndex(p => p.id === item.id);
    if (index >= 0) {
        items[index] = { ...item, quantity: Math.min(MAX_QTY, items[index].quantity + item.quantity) };
    } else {
        if (items.length >= MAX_ITEMS) throw new Error('La lista admite hasta 50 artículos distintos.');
        items.push(item);
    }
    saveCart(items);
    return items;
}

export function summarizeCart(items) {
    return items.reduce((sum, item) => {
        sum.units += item.quantity;
        if (item.price === null) sum.quotes++;
        else sum.cents += Math.round(item.price * 100) * item.quantity;
        return sum;
    }, { units: 0, quotes: 0, cents: 0 });
}

export function buildWhatsAppUrl(items, customer = '', notes = '') {
    const total = summarizeCart(items);
    const lines = ['¡Hola, DUB Accessories Shop!', 'Me gustaría consultar la disponibilidad y cotizar los siguientes artículos:', ''];
    if (customer.trim()) lines.push('Nombre: ' + customer.trim(), '');
    items.forEach((item, i) => {
        const amount = item.price === null ? 'Precio por confirmar' : money(Math.round(item.price * 100) * item.quantity / 100);
        lines.push(`${i + 1}. ${item.name} x${item.quantity} — ${amount}`);
    });
    lines.push('', 'Subtotal estimado: ' + money(total.cents / 100));
    if (total.quotes) lines.push('Artículos con precio pendiente: ' + total.quotes);
    if (notes.trim()) lines.push('Notas: ' + notes.trim());
    lines.push('Por favor, confirmen precios, disponibilidad y opciones de entrega y pago. ¡Gracias!');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function initCart(root) {
    const byId = id => root.querySelector('#' + id);
    const list = byId('dc-items');
    const status = byId('dc-status');
    const send = byId('dc-send');
    const customer = byId('dc-customer');
    const notes = byId('dc-notes');
    let items = getCart();
    function updateLink() {
        const available = items.length > 0;
        send.setAttribute('aria-disabled', String(!available));
        if (available) {
            send.href = buildWhatsAppUrl(items, customer.value, notes.value);
            send.removeAttribute('tabindex');
        } else {
            send.removeAttribute('href');
            send.setAttribute('tabindex', '-1');
        }
    }
    function makeItem(item) {
        const li = document.createElement('li');
        li.className = 'dc-item';
        // Esta plantilla es fija. Los valores del catálogo se insertan con textContent.
        li.innerHTML = `<div class="dc-item-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10M7.5 5l9 4" stroke-linejoin="round"/></svg></div>
            <div><div class="dc-item-name"></div><div class="dc-item-unit"></div><div class="dc-qty"><button type="button" data-action="minus">−</button><span></span><button type="button" data-action="plus">+</button></div></div>
            <div class="dc-item-right"><div class="dc-item-total"></div><button type="button" class="dc-text-button" data-action="remove">Eliminar</button></div>`;
        li.dataset.id = item.id;
        li.querySelector('.dc-item-name').textContent = item.name;
        li.querySelector('.dc-item-unit').textContent = item.price === null ? 'Precio por confirmar' : money(item.price) + ' / unidad';
        li.querySelector('.dc-item-total').textContent = item.price === null ? 'Por cotizar' : money(Math.round(item.price * 100) * item.quantity / 100);
        li.querySelector('.dc-qty span').textContent = item.quantity;
        const minus = li.querySelector('[data-action="minus"]');
        const plus = li.querySelector('[data-action="plus"]');
        minus.disabled = item.quantity === 1;
        plus.disabled = item.quantity === MAX_QTY;
        minus.setAttribute('aria-label', 'Disminuir cantidad de ' + item.name);
        plus.setAttribute('aria-label', 'Aumentar cantidad de ' + item.name);
        li.querySelector('[data-action="remove"]').setAttribute('aria-label', 'Eliminar ' + item.name);
        return li;
    }
    function render() {
        const total = summarizeCart(items);
        list.replaceChildren(...items.map(makeItem));
        byId('dc-empty').hidden = items.length !== 0;
        byId('dc-clear').hidden = items.length === 0;
        byId('dc-count').textContent = `${items.length} ${items.length === 1 ? 'artículo' : 'artículos'}`;
        byId('dc-units').textContent = total.units;
        byId('dc-quote').textContent = total.quotes;
        byId('dc-subtotal').textContent = money(total.cents / 100);
        updateLink();
    }
    function announce(message, persisted = true) {
        status.textContent = message + (persisted ? '' : ' El navegador no permitió guardar la lista de forma permanente.');
    }
    list.addEventListener('click', event => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;
        const row = button.closest('li');
        const item = items.find(p => p.id === row.dataset.id);
        if (!item) return;
        const action = button.dataset.action;
        if (action === 'remove') {
            items = items.filter(p => p.id !== item.id);
        } else {
            item.quantity = Math.max(1, Math.min(MAX_QTY, item.quantity + (action === 'plus' ? 1 : -1)));
        }
        const persisted = saveCart(items);
        announce(action === 'remove' ? 'Artículo eliminado.' : 'Cantidad actualizada.', persisted);
        const updatedRow = Array.from(list.children).find(el => el.dataset.id === item.id);
        const nextButton = updatedRow?.querySelector(`[data-action="${action}"]`);
        if (nextButton && !nextButton.disabled) nextButton.focus();
        else if (updatedRow) updatedRow.querySelector('button:not(:disabled)')?.focus();
        else byId('dc-manual-name').focus();
    });
    byId('dc-clear').addEventListener('click', () => {
        if (!window.confirm('¿Deseas vaciar toda tu lista de solicitudes?')) return;
        const persisted = saveCart([]);
        announce('Lista vaciada.', persisted);
        byId('dc-manual-name').focus();
    });
    byId('dc-manual-form').addEventListener('submit', event => {
        event.preventDefault();
        const input = byId('dc-manual-name');
        const name = input.value.trim();
        if (!name) { input.focus(); announce('Escribe el nombre del repuesto.'); return; }
        const quantity = Number(byId('dc-manual-qty').value);
        try {
            addToCart({ id: 'manual:' + name.toLocaleLowerCase('es-HN'), name, quantity, price: null });
            event.target.reset();
            input.focus();
        } catch (error) { announce(error.message); }
    });
    customer.addEventListener('input', updateLink);
    notes.addEventListener('input', updateLink);
    send.addEventListener('click', event => {
        if (!items.length) { event.preventDefault(); return; }
        announce('Revisa la solicitud en WhatsApp y pulsa enviar. Tu lista se conserva.');
    });
    window.addEventListener('dub:cart-updated', event => {
        items = getCart();
        render();
        announce('Lista actualizada.', event.detail.persisted);
    });
    window.addEventListener('storage', event => {
        if (event.key === CART_KEY || event.key === null) { items = getCart(); render(); }
    });
    render();
}

if (typeof document !== 'undefined') {
    const root = document.getElementById('dub-cart');
    if (root) initCart(root);
}


 
// Integracion con el catalogo del proyecto grupal

export function agregarProducto(producto) {
    return addToCart({
        id: producto.id,
        name: producto.nombre,
        price: producto.precio,
        quantity: producto.cantidad ?? 1,
        imagen: producto.imagen
    });
}

export function obtenerCarrito() {
    return getCart().map(item => ({
        id: item.id,
        nombre: item.name,
        precio: item.price,
        cantidad: item.quantity,
        imagen: item.imagen
    }));
}

export function contarProductos() {
    return summarizeCart(getCart()).units;
}

export function actualizarContador() {
    const contador = document.getElementById('cart-count');
    if (!contador) return;

    const total = contarProductos();
    contador.textContent = total;
    contador.hidden = total === 0;
}

// Recuperar solicitudes del almacenamiento anterior
try {
    if (localStorage.getItem(CART_KEY) === null) {
        const anterior = JSON.parse(
            localStorage.getItem('carrito') || '[]'
        );

        if (Array.isArray(anterior)) {
            anterior.forEach(producto => {
                agregarProducto(producto);
            });
        }
    }
} catch (error) {
    console.warn('No se recupero el carrito anterior', error);
}

actualizarContador();

window.addEventListener('dub:cart-updated', actualizarContador);
window.addEventListener('storage', actualizarContador);

