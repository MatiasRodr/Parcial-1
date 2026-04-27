// Importamos la interfaz de categoria
import type { ICategory } from "./category";

// Interface para los productos:
export interface Product{
    id: number;
    eliminado: boolean;
    createdAt: string;
    nombre: string;
    precio: number;
    descripcion: string;
    stock: number;
    imagen: string;
    disponible: boolean;
    categorias: ICategory[];
}


// Interface para los items dentro del carrito
// Extiende Product y agrega la cantidad
export interface CartItem extends Product {
    cantidad: number;
}