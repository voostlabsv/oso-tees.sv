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
   - colores: opcional. Si la prenda viene en varios colores, el cliente elige uno.
   - proximamente: true muestra el cuadro como "Próximo drop" (sin modelos).
   - personalizar: true muestra el cuadro que despliega el formulario de pedido personalizado.
   - precio: ya no se usa; los precios van por corte y talla en config.js → cortes.
   - fotos[].color (opcional): al elegir ese color en la ficha, la galería salta a su primera foto.
   - destacada: true no sale entre los cuadros de Colecciones: tiene su propia sección (Mood navideño).
   - personaliza (opcional, en un modelo): pide un texto para estampar (ej. el nombre de la familia).
   - diseno (opcional, en un modelo): foto que se usa en la sección Diseños.
           Si no está, se usa la foto de Espalda (o la primera).
   ========================================================= */
window.COLECCIONES = [
  {
    id: "mood-navideno",
    nombre: "Mood navideño",
    descripcion: "Suéter navideño en camiseta: renos, campanas y el nombre de tu familia. Para la foto de la cena y el intercambio.",
    destacada: true,
    // Paquetes que salen arriba de los modelos. Sin precio = se cotiza (formulario).
    paquetes: [
      { cantidad: 4, precio: 50, titulo: "4 camisas por $50", texto: "Para la familia: elegí 4 diseños del Mood navideño." },
      { cantidad: 6, precio: 70, titulo: "6 camisas por $70", texto: "Para la cena, el intercambio o el equipo." },
      { cantidad: 7, titulo: "+6 camisas", texto: "¿Más de 6 para tu familia o negocio? Te damos precio especial." },
    ],
    portada: "img/productos/navidad-familia-roja-frente.jpg",
    modelos: [
      {
        id: "navidad-familia-verde",
        nombre: "Merry Christmas Familia · Verde",
        precio: 25,
        color: "Verde",
        personaliza: "Nombre de tu familia o negocio",
        diseno: "img/productos/navidad-familia-verde-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/navidad-familia-verde-frente.jpg" },
          { vista: "Espalda", src: "img/productos/navidad-familia-verde-espalda.jpg" },
        ],
      },
      {
        id: "navidad-familia-azul",
        nombre: "Merry Christmas Familia · Azul",
        precio: 25,
        color: "Azul marino",
        personaliza: "Nombre de tu familia o negocio",
        diseno: "img/productos/navidad-familia-azul-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/navidad-familia-azul-frente.jpg" },
          { vista: "Espalda", src: "img/productos/navidad-familia-azul-espalda.jpg" },
        ],
      },
      {
        id: "navidad-familia-roja",
        nombre: "Merry Christmas Familia · Roja",
        precio: 25,
        color: "Rojo",
        personaliza: "Nombre de tu familia o negocio",
        diseno: "img/productos/navidad-familia-roja-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/navidad-familia-roja-frente.jpg" },
          { vista: "Espalda", src: "img/productos/navidad-familia-roja-espalda.jpg" },
        ],
      },
      {
        id: "navidad-love-blanca",
        nombre: "Christmas Love Abound · Blanca",
        precio: 25,
        color: "Blanco",
        personaliza: "Nombre de tu familia o negocio",
        diseno: "img/productos/navidad-love-blanca-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/navidad-love-blanca-frente.jpg" },
          { vista: "Espalda", src: "img/productos/navidad-love-blanca-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/navidad-love-blanca-diseno.jpg" },
        ],
      },
      {
        id: "navidad-love-verde",
        nombre: "Christmas Love Abound · Verde",
        precio: 25,
        color: "Verde",
        personaliza: "Nombre de tu familia o negocio",
        diseno: "img/productos/navidad-love-verde-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/navidad-love-verde-frente.jpg" },
          { vista: "Espalda", src: "img/productos/navidad-love-verde-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/navidad-love-verde-diseno.jpg" },
        ],
      },
      {
        id: "navidad-holiday",
        nombre: "Ho-Ho-Holiday · Verde",
        precio: 25,
        color: "Verde botella",
        diseno: "img/productos/navidad-holiday-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/navidad-holiday-frente.jpg" },
          { vista: "Espalda", src: "img/productos/navidad-holiday-espalda.jpg" },
        ],
      },
    ],
  },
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
        diseno: "img/productos/blanca-leonida-frente.jpg",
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
        diseno: "img/productos/azul-vicecity-frente.jpg",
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
        diseno: "img/productos/rosa-vicecity-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/rosa-vicecity-frente.jpg" },
          { vista: "Espalda", src: "img/productos/rosa-vicecity-espalda.jpg" },
        ],
      },
    ],
  },
  {
    id: "maradona",
    nombre: "Maradona",
    descripcion: "El Diez, el barrilete cósmico. Tres homenajes para llevar a Diego con vos.",
    portada: "img/productos/maradona-mindset-frente.jpg",
    modelos: [
      {
        id: "maradona-mindset",
        nombre: "Maradona Mindset · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/maradona-mindset-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/maradona-mindset-frente.jpg" },
          { vista: "Espalda", src: "img/productos/maradona-espalda.jpg" },
        ],
      },
      {
        id: "maradona-clasica",
        nombre: "Maradona Clásica · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/maradona-1961-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/maradona-1961-frente.jpg" },
          { vista: "Espalda", src: "img/productos/maradona-espalda.jpg" },
        ],
      },
      {
        id: "maradona-zagreb",
        nombre: "Maradona Zagreb 1994 · Negra",
        precio: 25,
        color: "Negro",
        fotos: [
          { vista: "Espalda", src: "img/productos/maradona-zagreb-espalda.jpg" },
          { vista: "Frente", src: "img/productos/maradona-zagreb-frente.jpg" },
        ],
      },
    ],
  },
  {
    id: "fuchibol",
    nombre: "Fuchibol",
    descripcion: "Cracks de la vieja y la nueva escuela: la magia de Ronaldinho y los goles de Haaland.",
    portada: "img/productos/ronaldinho-negra-espalda.jpg",
    modelos: [
      {
        id: "ronaldinho",
        nombre: "Ronaldinho Firma",
        precio: 25,
        color: "Azul marino, negro o verde",
        colores: ["Azul marino", "Negro", "Verde"],
        fotos: [
          { vista: "Frente", src: "img/productos/ronaldinho-negra-frente.jpg" },
          { vista: "Espalda", src: "img/productos/ronaldinho-negra-espalda.jpg" },
          { vista: "Colores", src: "img/productos/ronaldinho-frente.jpg" },
          { vista: "Colores", src: "img/productos/ronaldinho-espalda.jpg" },
        ],
      },
      {
        id: "haaland-9",
        nombre: "Haaland 9 · Negra",
        precio: 25,
        color: "Negro",
        fotos: [
          { vista: "Frente", src: "img/productos/haaland-frente.jpg" },
          { vista: "Espalda", src: "img/productos/haaland-espalda.jpg" },
        ],
      },
      {
        id: "little-dreamer",
        nombre: "Little Dreamer · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/little-dreamer-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/little-dreamer-frente.jpg" },
          { vista: "Espalda", src: "img/productos/little-dreamer-espalda.jpg" },
        ],
      },
      {
        id: "golden-boys-club",
        nombre: "Golden Boys Club · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/golden-boys-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/golden-boys-frente.jpg" },
          { vista: "Espalda", src: "img/productos/golden-boys-espalda.jpg" },
        ],
      },
    ],
  },
  {
    id: "barca",
    nombre: "Barça",
    descripcion: "Para los culés: estampillas blaugranas, \"Thank God I'm not Madridista\" y el Barça en letras góticas.",
    portada: "img/productos/barca-azul-espalda.jpg",
    modelos: [
      {
        id: "barca-negra",
        nombre: "Not Madridista · Negra",
        precio: 25,
        color: "Negro",
        fotos: [
          { vista: "Espalda", src: "img/productos/barca-negra-espalda.jpg" },
          { vista: "Frente", src: "img/productos/barca-negra-frente.jpg" },
        ],
      },
      {
        id: "barca-azul",
        nombre: "Not Madridista · Azul",
        precio: 25,
        color: "Azul marino",
        fotos: [
          { vista: "Espalda", src: "img/productos/barca-azul-espalda.jpg" },
          { vista: "Frente", src: "img/productos/barca-azul-frente.jpg" },
        ],
      },
      {
        id: "barca-crema",
        nombre: "Barça Gótica · Crema",
        precio: 25,
        color: "Crema",
        diseno: "img/productos/barca-crema-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/barca-crema-frente.jpg" },
          { vista: "Espalda", src: "img/productos/barca-crema-espalda.jpg" },
        ],
      },
    ],
  },
  {
    id: "sport",
    nombre: "Sport",
    descripcion: "Estilo deportivo de toda la vida: el clásico 1949 en cuatro colores y el \"Yesterday you said tomorrow\".",
    portada: "img/productos/sport-tomorrow-negra-espalda.jpg",
    modelos: [
      {
        id: "sport-tomorrow-negra",
        nombre: "Tomorrow · Negra",
        precio: 25,
        color: "Negro",
        fotos: [
          { vista: "Espalda", src: "img/productos/sport-tomorrow-negra-espalda.jpg" },
          { vista: "Frente", src: "img/productos/sport-tomorrow-negra-frente.jpg" },
        ],
      },
      {
        id: "sport-1949-negra",
        nombre: "Clásica 1949 · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/sport-1949-negra-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/sport-1949-negra-frente.jpg" },
          { vista: "Espalda", src: "img/productos/sport-1949-negra-espalda.jpg" },
        ],
      },
      {
        id: "sport-1949-verde",
        nombre: "Clásica 1949 · Verde",
        precio: 25,
        color: "Verde",
        diseno: "img/productos/sport-1949-verde-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/sport-1949-verde-frente.jpg" },
          { vista: "Espalda", src: "img/productos/sport-1949-verde-espalda.jpg" },
        ],
      },
      {
        id: "sport-1949-cafe",
        nombre: "Clásica 1949 · Café",
        precio: 25,
        color: "Café",
        diseno: "img/productos/sport-1949-cafe-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/sport-1949-cafe-frente.jpg" },
          { vista: "Espalda", src: "img/productos/sport-1949-cafe-espalda.jpg" },
        ],
      },
      {
        id: "sport-1949-menta",
        nombre: "Clásica 1949 · Menta",
        precio: 25,
        color: "Verde menta",
        diseno: "img/productos/sport-1949-menta-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/sport-1949-menta-frente.jpg" },
          { vista: "Espalda", src: "img/productos/sport-1949-menta-espalda.jpg" },
        ],
      },
      {
        id: "sport-1949-roja",
        nombre: "Clásica 1949 · Roja",
        precio: 25,
        color: "Roja",
        diseno: "img/productos/sport-1949-roja-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/sport-1949-roja-frente.jpg" },
          { vista: "Espalda", src: "img/productos/sport-1949-roja-espalda.jpg" },
        ],
      },
      {
        id: "sport-1949-blanca",
        nombre: "Clásica 1949 · Blanca",
        precio: 25,
        color: "Blanca",
        diseno: "img/productos/sport-1949-blanca-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/sport-1949-blanca-frente.jpg" },
          { vista: "Espalda", src: "img/productos/sport-1949-blanca-espalda.jpg" },
        ],
      },
    ],
  },
  {
    id: "freshh",
    nombre: "Freshh",
    descripcion: "Básicos con onda para salir a correr, a surfear o a pasear. Fresh & chill.",
    portada: "img/productos/nb-sportsclub-espalda.jpg",
    modelos: [
      {
        id: "nb-runners",
        nombre: "Runners · Blanca",
        precio: 25,
        color: "Blanco",
        fotos: [
          { vista: "Frente", src: "img/productos/nb-runners-frente.jpg" },
          { vista: "Espalda", src: "img/productos/nb-runners-espalda.jpg" },
        ],
      },
      {
        id: "nb-sports-club",
        nombre: "Sports Club · Blanca",
        precio: 25,
        color: "Blanco",
        fotos: [
          { vista: "Frente", src: "img/productos/nb-sportsclub-frente.jpg" },
          { vista: "Espalda", src: "img/productos/nb-sportsclub-espalda.jpg" },
        ],
      },
      {
        id: "desierto-1949",
        nombre: "Desierto 1949 · Crema",
        precio: 25,
        color: "Crema",
        fotos: [
          { vista: "Frente", src: "img/productos/adidas-desierto-frente.jpg" },
          { vista: "Espalda", src: "img/productos/adidas-desierto-espalda.jpg" },
        ],
      },
      {
        id: "midtown-padel-club",
        nombre: "Midtown Padel Club",
        precio: 25,
        color: "Celeste o verde oscuro",
        colores: ["Celeste", "Verde oscuro"],
        diseno: "img/productos/midtown-celeste-frente.jpg",
        fotos: [
          { vista: "Celeste", color: "Celeste", src: "img/productos/midtown-celeste-frente.jpg" },
          { vista: "Celeste", color: "Celeste", src: "img/productos/midtown-celeste-espalda.jpg" },
          { vista: "Verde oscuro", color: "Verde oscuro", src: "img/productos/midtown-verde-frente.jpg" },
          { vista: "Verde oscuro", color: "Verde oscuro", src: "img/productos/midtown-verde-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/midtown-celeste-diseno.jpg" },
          { vista: "Diseño", src: "img/productos/midtown-verde-diseno.jpg" },
        ],
      },
      {
        id: "match-point",
        nombre: "Match Point · Crema",
        precio: 25,
        color: "Crema",
        diseno: "img/productos/matchpoint-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/matchpoint-frente.jpg" },
          { vista: "Espalda", src: "img/productos/matchpoint-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/matchpoint-diseno.jpg" },
        ],
      },
      {
        id: "freshy-grocery",
        nombre: "Freshy Grocery · Azul",
        precio: 25,
        color: "Azul",
        diseno: "img/productos/freshy-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/freshy-frente.jpg" },
          { vista: "Espalda", src: "img/productos/freshy-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/freshy-diseno.jpg" },
        ],
      },
      {
        id: "berlin-1994",
        nombre: "Berlin 1994 · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/berlin-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/berlin-frente.jpg" },
          { vista: "Espalda", src: "img/productos/berlin-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/berlin-diseno.jpg" },
        ],
      },
      {
        id: "meow",
        nombre: "Meow · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/meow-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/meow-frente.jpg" },
          { vista: "Espalda", src: "img/productos/meow-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/meow-diseno.jpg" },
        ],
      },
      {
        id: "iconic-1969",
        nombre: "Iconic 1969 · Blanca",
        precio: 25,
        color: "Blanco",
        diseno: "img/productos/iconic-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/iconic-frente.jpg" },
          { vista: "Espalda", src: "img/productos/iconic-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/iconic-diseno.jpg" },
        ],
      },
      {
        id: "freshy-grocery-negra",
        nombre: "Freshy Grocery · Negra",
        precio: 25,
        color: "Negra",
        diseno: "img/productos/freshy-negra-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/freshy-negra-frente.jpg" },
          { vista: "Espalda", src: "img/productos/freshy-negra-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/freshy-negra-diseno.jpg" },
        ],
      },
    ],
  },
  {
    id: "para-las-girls",
    nombre: "Para las Girls",
    descripcion: "Marie, Snoopy y los Ositos cariñositos, para las que se visten bonito.",
    portada: "img/productos/marie-espalda.jpg",
    modelos: [
      {
        id: "marie-cutest-girl",
        nombre: "Marie Cutest Girl · Blanca",
        precio: 25,
        color: "Blanco",
        diseno: "img/productos/marie-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/marie-frente.jpg" },
          { vista: "Espalda", src: "img/productos/marie-espalda.jpg" },
        ],
      },
      {
        id: "ositos-dont-bother-negra",
        nombre: "Osito Don't Bother · Negra",
        precio: 25,
        color: "Negro",
        fotos: [
          { vista: "Frente", src: "img/productos/ositos-negra-frente.jpg" },
          { vista: "Espalda", src: "img/productos/ositos-negra-espalda.jpg" },
        ],
      },
      {
        id: "ositos-dont-bother-blanca",
        nombre: "Osito Don't Bother · Blanca",
        precio: 25,
        color: "Blanco",
        fotos: [
          { vista: "Frente", src: "img/productos/ositos-blanca-frente.jpg" },
          { vista: "Espalda", src: "img/productos/ositos-blanca-espalda.jpg" },
        ],
      },
      {
        id: "snoopy-1949",
        nombre: "Snoopy 1949 · Crema",
        precio: 25,
        color: "Crema",
        fotos: [
          { vista: "Frente", src: "img/productos/snoopy-1949-frente.jpg" },
          { vista: "Espalda", src: "img/productos/snoopy-1949-espalda.jpg" },
        ],
      },
      {
        id: "girls-who-lift",
        nombre: "Girls Who Lift · Rosada",
        precio: 25,
        color: "Rosado",
        diseno: "img/productos/girlswholift-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/girlswholift-frente.jpg" },
          { vista: "Espalda", src: "img/productos/girlswholift-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/girlswholift-diseno.jpg" },
        ],
      },
      {
        id: "paws",
        nombre: "Paws · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/paws-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/paws-frente.jpg" },
          { vista: "Espalda", src: "img/productos/paws-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/paws-diseno.jpg" },
        ],
      },
      {
        id: "adulting",
        nombre: "Coffee First · Crema",
        precio: 25,
        color: "Crema",
        diseno: "img/productos/adulting-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/adulting-frente.jpg" },
          { vista: "Espalda", src: "img/productos/adulting-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/adulting-diseno.jpg" },
        ],
      },
      {
        id: "snoopy",
        nombre: "Snoopy · Blanca",
        precio: 25,
        color: "Blanco",
        diseno: "img/productos/snoopy-cool-espalda.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/snoopy-cool-frente.jpg" },
          { vista: "Espalda", src: "img/productos/snoopy-cool-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/snoopy-cool-diseno.jpg" },
        ],
      },
      {
        id: "tokyo-rosa",
        nombre: "Tokyo Flores Rosa · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/tokyo-rosa-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/tokyo-rosa-frente.jpg" },
          { vista: "Espalda", src: "img/productos/tokyo-rosa-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/tokyo-rosa-diseno.jpg" },
        ],
      },
      {
        id: "tokyo-azul",
        nombre: "Tokyo Flores Azul · Negra",
        precio: 25,
        color: "Negro",
        diseno: "img/productos/tokyo-azul-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/tokyo-azul-frente.jpg" },
          { vista: "Espalda", src: "img/productos/tokyo-azul-espalda.jpg" },
        ],
      },
      {
        id: "jingle-chingoteo",
        nombre: "Jingle Bells and Chingoteo · Crema",
        precio: 25,
        color: "Crema",
        diseno: "img/productos/jingle-chingoteo-frente.jpg",
        fotos: [
          { vista: "Frente", src: "img/productos/jingle-chingoteo-frente.jpg" },
          { vista: "Espalda", src: "img/productos/jingle-chingoteo-espalda.jpg" },
          { vista: "Diseño", src: "img/productos/jingle-chingoteo-diseno.jpg" },
        ],
      },
    ],
  },
  {
    id: "personalizar",
    nombre: "Personalizar",
    descripcion: "Tu idea, nuestro estampado.",
    personalizar: true,
    modelos: [],
  },
];
