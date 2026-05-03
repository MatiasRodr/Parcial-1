

import type { CartItem } from "../../../types/product";
import { getCart, calcularTotal, clearCart, removeFromCart, updateQuantity } from "../../../utils/cart";

// =============================================
// REFERENCIAS AL DOM
// =============================================
const listaCart = document.getElementById("lista-cart") as HTMLDivElement;
const cartVacio = document.getElementById("cart-vacio") as HTMLDivElement;
const cartContenido = document.getElementById("cart-contenido") as HTMLDivElement;
const totalEl = document.getElementById("total") as HTMLSpanElement;
const subtotalEl = document.getElementById("subtotal") as HTMLSpanElement;
const btnVaciar = document.getElementById("btn-vaciar") as HTMLButtonElement;

// =============================================
// RENDERIZAR ITEM DEL CARRITO
// =============================================
const renderItem = (item: CartItem): string => {
    return `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-info">
                <h3>${item.nombre}</h3>
                <p class="cart-item-precio-unit">$${item.precio.toLocaleString("es-AR")} c/u</p>
            </div>
            <div class="cart-item-detalle">
                <div class="cart-item-controles">
                    <button class="btn-cantidad" data-action="restar" data-id="${item.id}">−</button>
                    <span class="cart-item-cantidad">${item.cantidad}</span>
                    <button class="btn-cantidad" data-action="sumar" data-id="${item.id}">+</button>
                </div>
                <span class="cart-item-precio">
                    $${(item.precio * item.cantidad).toLocaleString("es-AR")}
                </span>
                <button class="btn-eliminar" data-id="${item.id}" title="Eliminar producto">
                    🗑️
                </button>
            </div>
        </div>
    `;
};

// =============================================
// ACTUALIZAR TOTALES
// =============================================
const actualizarTotales = (cart: CartItem[]): void => {
    const total = calcularTotal(cart);
    const totalFormateado = `$${total.toLocaleString("es-AR")}`;
    subtotalEl.textContent = totalFormateado;
    totalEl.textContent = totalFormateado;
};


// =============================================
// RENDERIZAR CARRITO COMPLETO
// =============================================
const renderCart = (): void => {
    const cart: CartItem[] = getCart();

    if (cart.length === 0) {
        cartVacio.style.display = "flex";
        cartContenido.style.display = "none";
        return;
    }

    cartVacio.style.display = "none";
    cartContenido.style.display = "grid";

    listaCart.innerHTML = cart.map(renderItem).join("");

    actualizarTotales(cart);


};

// =============================================
// MANEJAR EVENTOS — event delegation en listaCart
// =============================================

listaCart.addEventListener("click", (e: MouseEvent) => {
    const target = e.target as HTMLElement;

    // Botón eliminar
    if (target.classList.contains("btn-eliminar")) {
        const id = Number(target.dataset.id);
        removeFromCart(id);
        renderCart();
        return;
    }

    // Botones de cantidad
    if (target.classList.contains("btn-cantidad")) {
        const id = Number(target.dataset.id);
        const action = target.dataset.action;
        const cart = getCart();
        const item = cart.find((i) => i.id === id);

        if (!item) return;

        if (action === "sumar") {
            updateQuantity(id, item.cantidad + 1);
        } else if (action === "restar") {
            if (item.cantidad === 1) {
                removeFromCart(id);
            } else {
                updateQuantity(id, item.cantidad - 1);
            }
        }

        renderCart();
    }
});

// =============================================
// VACIAR CARRITO
// =============================================
btnVaciar.addEventListener("click", () => {
    if (confirm("¿Estás seguro que querés vaciar el carrito?")) {
        clearCart();
        renderCart();
    }
});

// =============================================
// INICIALIZACIÓN
// =============================================
renderCart();