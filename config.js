/* =========================================================
   OSO TEES · CONFIGURACIÓN
   Cambia aquí tu WhatsApp, textos y opciones de compra.
   ========================================================= */
window.TIENDA = {
  marca: "Oso Tees",
  lema: "Fresh & Chill",

  // WhatsApp que recibe los pedidos: código de país + número, solo dígitos.
  // Ejemplo El Salvador: "50370001234"
  whatsapp: "50374584325",

  instagram: "https://instagram.com/osotees", // deja "" para ocultarlo

  moneda: "USD",
  idioma: "es-SV",

  // Cortes disponibles. "extra" suma al precio de la prenda (0 = mismo precio).
  cortes: [
    { id: "oversize", nombre: "Oversize", extra: 0 },
    { id: "regular", nombre: "Regular", extra: 0 },
    { id: "tank", nombre: "Tank top", extra: 0 },
    { id: "crop", nombre: "Crop top", extra: 0 },
  ],

  tallas: ["S", "M", "L", "XL", "XXL"],
  cantidadMaxima: 20,

  // Cinta animada de arriba. activa: false la oculta.
  // minimo: desde cuántas prendas aplica la promo (se avisa en la ficha y en el mensaje de WhatsApp).
  promo: {
    activa: true,
    nombre: "Promo navideña",
    minimo: 2,
    mensajes: [
      "Promo navideña: llevá 2 o más prendas y obtené precio especial",
      "Envíos a todo El Salvador",
      "Personalizá tu camiseta con tu idea",
      "Fresh & Chill",
    ],
  },

  // Texto pequeño bajo el botón de ordenar
  notaPedido: "Te confirmamos disponibilidad, pago y costo de envío por WhatsApp.",
};
