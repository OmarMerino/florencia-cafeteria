import carta from "../data/carta.json";
import sitioData from "../data/sitio.json";

/** Datos generales del negocio (editables en Pages CMS → "Datos del local"). */
export const sitio = sitioData as {
  nombre: string;
  tagline: string;
  descripcion_seo: string;
  instagram?: string;
  direccion?: string;
  nota_pie?: string;
};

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

/** El CMS puede guardar filas vacías en listas (variantes, extras): se descartan. */
const completo = (x: { nombre?: string; [k: string]: unknown } | null | undefined, precio: string) =>
  !!x && !!x.nombre && typeof x[precio] === "number" && (x[precio] as number) > 0;

export const categorias = (carta.categorias as Categoria[])
  .filter((c) => c && c.id)
  .map((c) => ({
    ...c,
    extra: completo(c.extra, "precio_adicional") ? c.extra : undefined,
    extras: (c.extras ?? []).filter((e) => completo(e, "precio_adicional")),
    productos: (c.productos ?? [])
      .filter((p) => p && p.nombre)
      .map((p) => ({ ...p, variantes: (p.variantes ?? []).filter((v) => completo(v, "precio")) })),
  }));
export const meta = carta.meta;
export const byId = Object.fromEntries(categorias.map((c) => [c.id, c]));

export const clp = (n: number) => "$" + n.toLocaleString("es-CL");

export const PLACEHOLDER = "/img/placeholder.svg";
export const imagenDe = (p: Producto) => p.imagen || PLACEHOLDER;

/** Precio mínimo entre variantes, o null si no hay variantes con precio. */
export const precioDesde = (p: Producto) => {
  const precios = (p.variantes ?? []).map((v) => v.precio).filter((n) => typeof n === "number" && n > 0);
  return precios.length ? Math.min(...precios) : null;
};

type Seccion = { id: string; nombre: string; corto: string; cats: string[] };

/** Agrupación de categorías en la carta online, en el orden de la carta impresa. */
const seccionesBase: Seccion[] = [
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

/**
 * Secciones finales: se omiten categorías borradas desde el CMS, y las categorías
 * nuevas (que no están en seccionesBase) aparecen al final como sección propia.
 */
const asignadas = new Set(seccionesBase.flatMap((s) => s.cats));
export const secciones: Seccion[] = [
  ...seccionesBase.map((s) => ({ ...s, cats: s.cats.filter((id) => byId[id]?.productos.length) })),
  ...categorias.filter((c) => !asignadas.has(c.id) && c.productos.length).map((c) => ({ id: c.id, nombre: c.nombre, corto: c.nombre, cats: [c.id] })),
].filter((s) => s.cats.length > 0);

export const totalProductos = categorias.reduce((n, c) => n + c.productos.length, 0);

/** Texto normalizado para el buscador (sin tildes, minúsculas). */
export const textoBusqueda = (p: Producto, cat: Categoria) =>
  [p.nombre, p.nombre_original, p.descripcion, p.subcategoria, cat.nombre]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
