import type { Product } from "../../../types/product";
import type { ICategory } from "../../../types/category";
import { PRODUCTS, getCategories } from "../../../data/data";
import { addToCart, getCantidadTotal } from "../../../utils/cart";


// =============================================
// REFERENCIAS AL DOM
// =============================================
const contenedorProductos = document.getElementById("contenedor-productos") as HTMLElement;
const listaCategorias = document.getElementById("lista-categorias") as HTMLUListElement;
const inputBusqueda = document.getElementById("input-busqueda") as HTMLInputElement;
const msgSinResultados = document.getElementById("msg-sin-resultados") as HTMLParagraphElement;
const cartBadge = document.getElementById("cart-badge") as HTMLSpanElement;


// Estado para la categoria activa (null = todas)
let categoriaActiva: number | null = null;


// =============================================
// Funciones
// =============================================
// Actualizar el badge del carrito con la cantidad total
const actualizarBadge = (): void => {
    const cantidad = getCantidadTotal();
    cartBadge.textContent = cantidad.toString();
    cartBadge.style.display = cantidad > 0 ? "inline-block" : "none";
};

// Renderizar Productos
const renderProductos = (productos: Product[]): void => {
    contenedorProductos.innerHTML = ""; // Limpiar contenedor

    // Mostrar mensaje si no hay resultados
    if (productos.length === 0) {
        msgSinResultados.style.display = "block";
        return;
    }

    msgSinResultados.style.display = "none"; // Ocultar mensaje

    productos.forEach((producto) => {
        const article = document.createElement("article");
        article.classList.add("producto-card");

        // Productos sin stock
        if (!producto.disponible) {
            article.classList.add("producto-agotado");
        }


        article.innerHTML = `
            <div class="producto-imagen">
                <span class="producto-emoji">${getEmoji(producto.categorias[0]?.nombre)}</span>
                ${!producto.disponible ? '<span class="badge-agotado">Sin stock</span>' : ""}
            </div>
            <div class="producto-body">
                <span class="producto-categoria">${producto.categorias[0]?.nombre ?? "Sin categoría"}</span>
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <div class="producto-footer">
                    <span class="precio">$${producto.precio.toLocaleString("es-AR")}</span>
                    <button
                        class="btn-agregar"
                        ${!producto.disponible ? "disabled" : ""}
                        data-id="${producto.id}"
                    >
                        ${producto.disponible ? "+ Agregar" : "Agotado"}
                    </button>
                </div>
            </div>
         `;


        // Agregar evento al botón de agregar al carrito
        const btn = article.querySelector(".btn-agregar") as HTMLButtonElement;
        if (producto.disponible) {
            btn.addEventListener("click", () => {
                addToCart(producto);
                actualizarBadge();
                mostrarFeedback(btn);
            });
        }

        contenedorProductos.appendChild(article);
    });
    
};       


// Feedback visual al agregar al carrito
const mostrarFeedback = (btn: HTMLButtonElement): void => {
    const textoOriginal = btn.textContent ?? "+ Agregar";
    btn.textContent = "✅ Agregado";
    btn.disabled = true;
    setTimeout(() => {
        btn.textContent = textoOriginal;
        btn.disabled = false;
    }, 1000);
};

// Emeji Categoria
const getEmoji = (categoria: string | undefined): string => {
    const emojis: Record<string, string> = {
        "Pizzas": "🍕",
        "Hamburguesas": "🍔",
        "Bebidas": "🥤",
        "Postres": "🍰",
        "Empanadas": "🥟",
        "Ensaladas": "🥗",
    };
    return emojis[categoria ?? ""] || "🍽️";
};


// Filtrar productos
const filtrarProductos = (): void => {
    const busqueda = inputBusqueda.value.trim().toLowerCase();

    let resultado = PRODUCTS;

    //Filtar por categoria si hay una activa
    if(categoriaActiva !== null){
        resultado = resultado.filter(p =>
            p.categorias.some(cat => cat.id === categoriaActiva)
        );
    }

    // Filtrar por busqueda si hay texto
    if (busqueda !== "") {
        resultado = resultado.filter((p) => p.nombre.toLowerCase().includes(busqueda));
    }

    renderProductos(resultado);
};


// RENDERIZAR CATEGORÍAS
const renderCategorias = (): void => {
    const categorias: ICategory[] = getCategories();

    //Boton "Todos" para reseter el filtro
    const liTodos = document.createElement("li");
    liTodos.innerHTML = `<button class="btn-categoria activa" data-id="todos">Todos</button>`;
    listaCategorias.appendChild(liTodos);

    // Categorias
    categorias.forEach((categoria) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <button class="btn-categoria" data-id="${categoria.id}">
                ${getEmoji(categoria.nombre)} ${categoria.nombre}
            </button>
        `;      
        listaCategorias.appendChild(li);
    });

    // Eventos click en categorias
    listaCategorias.addEventListener("click", (e: MouseEvent) => {
        const target = e.target as HTMLButtonElement;
        if(!target.classList.contains("btn-categoria")) return;

        // Actualizar clase activa
        document.querySelectorAll(".btn-categoria").forEach((btn) => {
            btn.classList.remove("activa");
        });
        target.classList.add("activa");

        // Actualizar categoría activa
        const id = target.dataset.id;
        categoriaActiva = id === "todos" ? null : Number(id);

        // Limpiar búsqueda y filtrar
        inputBusqueda.value = "";
        filtrarProductos();
    });
};


// =============================================
// INICIALIZACIÓN
// =============================================
const init = (): void => {
    renderCategorias();
    renderProductos(PRODUCTS);
    actualizarBadge();

    // Búsqueda en tiempo real
    inputBusqueda.addEventListener("input", filtrarProductos);
};

init();