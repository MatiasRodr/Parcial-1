import type { CartItem } from "../../../types/product";
import { getCart, calcularTotal, clearCart } from "../../../utils/cart";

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
        <div class="cart-item">
            <div class="cart-item-info">
                <h3>${item.nombre}</h3>
                <p>${item.descripcion}</p>
            </div>
            <div class="cart-item-detalle">
                <span class="cart-item-cantidad">x${item.cantidad}</span>
                <span class="cart-item-precio">
                    $${(item.precio * item.cantidad).toLocaleString("es-AR")}
                </span>
            </div>
        </div>
    `;
};

// =============================================
// RENDERIZAR CARRITO COMPLETO
// =============================================
const renderCart = (): void => {
    const cart: CartItem[] = getCart();

    // Carrito vacío
    if (cart.length === 0) {
        cartVacio.style.display = "flex";
        cartContenido.style.display = "none";
        return;
    }

    // Carrito con productos
    cartVacio.style.display = "none";
    cartContenido.style.display = "grid";

    // Renderizar cada item
    listaCart.innerHTML = cart.map(renderItem).join("");

    // Calcular y mostrar total
    const total = calcularTotal(cart);
    const totalFormateado = `$${total.toLocaleString("es-AR")}`;
    subtotalEl.textContent = totalFormateado;
    totalEl.textContent = totalFormateado;
};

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