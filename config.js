/* =========================================================
   OSO TEES · CONFIGURACIÓN
   Cambia aquí tu WhatsApp, textos y opciones de compra.
   ========================================================= */
window.TIENDA = {
  marca: "Oso Tees",
  lema: "Relax con estilo.",

  // WhatsApp que recibe los pedidos: código de país + número, solo dígitos.
  // Ejemplo El Salvador: "50370001234"
  whatsapp: "50374584325",

  instagram: "https://instagram.com/osotees", // deja "" para ocultarlo

  moneda: "USD",
  idioma: "es-SV",

  // Cortes disponibles. "extra" suma al precio de la prenda (0 = mismo precio).
  cortes: [
    { id: "camiseta", nombre: "Camiseta", extra: 0 },
    { id: "tank", nombre: "Tank top", extra: 0 },
  ],

  tallas: ["S", "M", "L", "XL", "XXL"],
  cantidadMaxima: 20,

  // Texto pequeño bajo el botón de ordenar
  notaPedido: "Te confirmamos disponibilidad, pago y costo de envío por WhatsApp.",
};
