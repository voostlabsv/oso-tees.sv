/* =========================================================
   OSO TEES · CATÁLOGO
   Cada colección es un "cuadro" en la página. Dentro van sus modelos.

   Para agregar una colección: copia un bloque de colección completo.
   Para agregar un modelo: copia un bloque { id: ..., fotos: [...] }.

   - id: sin espacios ni tildes. Se usa en el link directo:
         tusitio.vercel.app/#gta-vi        → abre la colección
         tusitio.vercel.app/#negra-vi      → abre el modelo
   - fotos: la primera es la portada. Pon las fotos en img/productos/.
           vista: "Frente", "Espalda" o "Modelo" (fotos con modelo, las que quieras).
           Usa la versión "-sm.jpg" para la miniatura si la tienes.
   - proximamente: true muestra el cuadro como "Próximo drop" (sin modelos).
   ========================================================= */
window.COLECCIONES = [
  {
    id: "gta-vi",
    nombre: "GTA VI",
    descripcion: "Vice City, Leonida y palmeras. Una colección para esperar el juego con estilo.",
    portada: "img/productos/negra-vi-espalda.jpg",
    modelos: [
      {
        id: "negra-vi",
        nombre: "VI Palmeras · Negra",
        precio: 25,
        color: "Negro",
        fotos: [
          { vista: "Frente", src: "img/productos/negra-vi-frente.jpg" },
          { vista: "Espalda", src: "img/productos/negra-vi-espalda.jpg" },
        ],
      },
      {
        id: "azul-vi",
        nombre: "VI Palmeras · Azul",
        precio: 25,
        color: "Azul rey",
        fotos: [
          { vista: "Frente", src: "img/productos/azul-vi-frente.jpg" },
          { vista: "Espalda", src: "img/productos/azul-vi-espalda.jpg" },
        ],
      },
      {
        id: "blanca-leonida",
        nombre: "Leonida Croc · Blanca",
        precio: 25,
        color: "Blanco",
        fotos: [
          { vista: "Frente", src: "img/productos/blanca-leonida-frente.jpg" },
          { vista: "Espalda", src: "img/productos/blanca-leonida-espalda.jpg" },
          { vista: "Modelo", src: "img/productos/blanca-leonida-modelo-1.jpg" },
        ],
      },
      {
        id: "azul-vice-city",
        nombre: "Vice City Postal · Azul",
        precio: 25,
        color: "Azul rey",
        fotos: [
          { vista: "Frente", src: "img/productos/azul-vicecity-frente.jpg" },
          { vista: "Espalda", src: "img/productos/azul-vicecity-espalda.jpg" },
        ],
      },
      {
        id: "rosa-vice-city",
        nombre: "Vice City Postal · Rosa",
        precio: 25,
        color: "Rosa",
        fotos: [
          { vista: "Frente", src: "img/productos/rosa-vicecity-frente.jpg" },
          { vista: "Espalda", src: "img/productos/rosa-vicecity-espalda.jpg" },
        ],
      },
    ],
  },
  {
    id: "proximo-drop",
    nombre: "Próximo drop",
    descripcion: "Algo nuevo viene en camino.",
    proximamente: true,
    modelos: [],
  },
];
