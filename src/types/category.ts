// Interface para las categorias:
export interface ICategory {
    id: number;
    eliminado: boolean;
    createdAt: string;
    nombre: string;
    descripcion: string;
    emoji?: string;        // Campo para representar la categoría con un emoji
}
