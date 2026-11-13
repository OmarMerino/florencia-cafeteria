import carta from "../data/carta.json";

export type Variante = { nombre: string; precio: number };
export type Producto = {
  nombre: string;
  nombre_original?: string;
  descripcion?: string | null;
  precio?: number;
  variantes?: Variante[];
  vegano?: boolean;
  promo?: string;
  subcategoria?: string;
  imagen?: string | null;
};
export type Categoria = {
  id: string;
  nombre: string;
  titulo_original: string;
  seccion_padre?: string;
  pagina: number;
  nota?: string;
  tipo?: string;
  extra?: { nombre: string; precio_adicional: number };
  extras?: { nombre: string; precio_adicional: number }[];
  productos: Producto[];
};

export const categorias = carta.categorias as Categoria[];
export const meta = carta.meta;
export const byId = Object.fromEntries(categorias.map((c) => [c.id, c]));

export const clp = (n: number) => "$" + n.toLocaleString("es-CL");

export const PLACEHOLDER = "/img/placeholder.svg";
export const imagenDe = (p: Producto) => p.imagen || PLACEHOLDER;

/** Secciones de la carta online, en el orden de la carta impresa. */
export const secciones: { id: string; nombre: string; corto: string; cats: string[] }[] = [
  { id: "cafeteria", nombre: "Cafetería", corto: "Cafetería", cats: ["bebidas-calientes", "infusiones", "cafeteria-helada", "smoothies-batidos"] },
  { id: "desayunos", nombre: "Desayunos", corto: "Desayunos", cats: ["desayunos", "tostadas-huevos", "brunch-bolleria"] },
  { id: "dulces", nombre: "Dulces y antojos", corto: "Dulces", cats: ["dulces-antojos"] },
  { id: "ensaladas", nombre: "Ensaladas y fajitas", corto: "Ensaladas", cats: ["ensaladas-fajitas", "especial-ninos"] },
  { id: "hamburguesas", nombre: "Hamburguesas", corto: "Hamburguesas", cats: ["hamburguesas"] },
  { id: "sandwiches", nombre: "Sándwiches", corto: "Sándwiches", cats: ["sandwiches"] },
  { id: "compartir", nombre: "Para compartir", corto: "Compartir", cats: ["para-compartir"] },
  { id: "fondo", nombre: "Platos de fondo", corto: "Fondo", cats: ["platos-de-fondo"] },
  { id: "bar", nombre: "Bar", corto: "Bar", cats: ["cocktails", "cervezas", "vinos", "whisky", "destilados", "tequila", "licores", "sin-alcohol"] },
  { id: "happy-hour", nombre: "Happy hour 2x", corto: "Happy hour", cats: ["happy-hour"] },
];

export const totalProductos = categorias.reduce((n, c) => n + c.productos.length, 0);

/** Texto normalizado para el buscador (sin tildes, minúsculas). */
export const textoBusqueda = (p: Producto, cat: Categoria) =>
  [p.nombre, p.nombre_original, p.descripcion, p.subcategoria, cat.nombre]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
