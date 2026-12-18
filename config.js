/* =========================================================
   OSO TEES · CONFIGURACIÓN
   Cambia aquí tu WhatsApp, textos y opciones de compra.
   ========================================================= */
window.TIENDA = {
  // Colecciones que salen primero (en este orden). Las demás salen al azar.
  coleccionesPrimero: ["freshh", "para-las-girls", "gta-vi"],
  marca: "Oso Tees",
  lema: "Fresh & Chill",

  // WhatsApp que recibe los pedidos: código de país + número, solo dígitos.
  // Ejemplo El Salvador: "50370001234"
  whatsapp: "50374584325",

  instagram: "https://instagram.com/osotees", // deja "" para ocultarlo

  moneda: "USD",
  idioma: "es-SV",

  // Precios por corte y talla (iguales para todos los diseños).
  // El primer corte es el que sale marcado al abrir un diseño.
  // Si un corte no tiene "precios", usa los del corte indicado en "comoPrecio".
  // Las tallas que no están en "precios" no se muestran para ese corte.
  cortes: [
    { id: "regular", nombre: "Regular", precios: { S: 14.99, M: 14.99, L: 15.99, XL: 15.99, "2XL": 18.99, "3XL": 21.99 } },
    { id: "oversize", nombre: "Oversize", precios: { S: 18.99, M: 18.99, L: 19.99, XL: 19.99, "2XL": 23.99, "3XL": 25.99 } },
    { id: "tank", nombre: "Tank top", comoPrecio: "regular" },
    // Crop top: solo S a XL, y "pack" = 2 por $25.
    { id: "crop", nombre: "Crop top", precios: { S: 14.99, M: 14.99, L: 14.99, XL: 14.99 }, pack: { cantidad: 2, precio: 25 } },
  ],

  tallas: ["S", "M", "L", "XL", "2XL", "3XL"],
  cantidadMaxima: 20,

  // Cinta animada de arriba. activa: false la oculta.
  // minimo: desde cuántas prendas aplica la promo (se avisa en la ficha y en el mensaje de WhatsApp).
  promo: {
    activa: true,
    nombre: "Promo navideña",
    minimo: 2,
    // Descuentos por cantidad de prendas en todo el pedido (0.06 = 6%). No se suman al 2 por $25 del crop top.
    // El sitio no muestra el porcentaje: solo el precio anterior tachado y el precio especial.
    descuentos: [
      { desde: 2, pct: 0.06 },
      { desde: 4, pct: 0.10 },
    ],
    mensajes: [
      "Promo navideña: precio especial llevando 2 o más prendas",
      "Y aún mejor desde 4 prendas",
      "Envíos a todo El Salvador",
      "Entrega en 24 a 48 horas",
      "Personalizá tu camiseta con tu idea",
      "Fresh & Chill",
    ],
  },

  // Cuadros de la sección Promos (antes de Colecciones). Sin "coleccion" se muestran como "Muy pronto".
  promos: [
    { titulo: "3 x $24.99", texto: "Tres prendas por un solo precio." },
    { titulo: "Promo Navidad Los Boys", texto: "Para regalar o regalarte." },
    { titulo: "Promo Navidad Las Girls", texto: "Para regalar o regalarte." },
  ],

  // Texto pequeño bajo el botón de ordenar
  notaPedido: "Entrega en 24 a 48 horas. Te confirmamos disponibilidad, pago y costo de envío por WhatsApp.",
};
