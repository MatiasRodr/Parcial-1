// Importamos las interfaces necesarias
import type { CartItem, Product } from "../../../types/product";

const CART_KEY = "cart"; // Variable para la clave del localStorage

// Obtener todos los items del carrito
export const getCart = (): CartItem[] => {
    try{
        const data = localStorage.getItem(CART_KEY);
        return data ? (JSON.parse(data) as CartItem[]) : [];
    } catch (error) {
        console.error("Error al obtener el carrito:", error);
        return [];
    }
};


// Guardar el carrito completo en localStorage
const saveCart = (cart: CartItem[]): void => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}



// Agregar un producto al carrito
// Si ya existe, suma 1 a la cantidad en lugar de duplicarlo
export const addToCart = (product: Product): void => {
    const cart = getCart();

    const itemExistente = cart.find((item) => item.id === product.id);

    if (itemExistente) {
        // Ya existe → solo sumamos cantidad
        itemExistente.cantidad += 1;
    } else {
        // No existe → lo agregamos con cantidad 1
        const nuevoItem: CartItem = {
            ...product,  // spread: copia todas las props de Product
            cantidad: 1,
        };
        cart.push(nuevoItem);
    }

    saveCart(cart);
};


// Calcular el total del carrito
export const calcularTotal = (cart: CartItem[]): number => {
    return cart.reduce((total, item) => {
        return total + item.precio * item.cantidad;
    }, 0);
};


// Obtener la cantidad total de items (para el badge del carrito)
export const getCantidadTotal = (): number => {
    return getCart().reduce((total, item) => total + item.cantidad, 0);
};

// Vaciar el carrito completo
export const clearCart = (): void => {
    localStorage.removeItem(CART_KEY);
};