# Florencia · carta web

Carta digital de Florencia (restaurante, bar y cafetería), construida con Astro 5 a partir de `src/data/carta.json`.

## Comandos

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/
```

Requiere Node 18.17 o superior. Se usa Astro 5 porque Astro 7 exige Node 22.23+.

## Estructura

- `src/data/carta.json`: productos, categorías, precios y lineamientos gráficos extraídos del PDF (copia de `../carta_florencia.json`). Para cambiar un precio, edita aquí y vuelve a construir.
- `src/lib/menu.ts`: lectura del JSON, formato de precios CLP y la agrupación en barras (Cafetería, Desayunos, Dulces…).
- `src/components/`: `Header` (cabecera y barra de categorías), `Carta` (hoja marmolada con buscador, secciones, miniaturas y lightbox), `Footer`.
- `src/styles/global.css`: tokens de color y tipografía tomados de la carta impresa.
- `public/img/`: logo, textura de mármol (`marmol.jpg`) y `placeholder.svg` para los productos sin foto.

## Fotos de productos

Cada producto muestra una miniatura que se expande al tocarla. Mientras no haya foto se usa el placeholder. Para asignar una, agrega `"imagen": "/img/productos/<archivo>.jpg"` al producto en `src/data/carta.json` y guarda el archivo en `public/img/productos/`.

## Antes de publicar

- Apuntar el enlace de Instagram a la cuenta real y poner la dirección en `Footer.astro`.
- Cargar las fotos de producto.
- Conseguir el isotipo en vector; hoy se usa el PNG extraído del PDF.
