# Oso Tees · tienda por WhatsApp (sitio estático para Vercel)

Sin dependencias ni compilación. Solo HTML, CSS y JavaScript.

## Qué editar
- `config.js`: número de WhatsApp que recibe pedidos, cortes (camiseta / tank top), tallas, Instagram.
- `catalogo.js`: colecciones (los cuadros) y sus modelos con fotos de frente y espalda.
- `img/productos/`: fotos de los modelos. Exporta a ~1400 px en JPG y crea una copia de ~640 px con `-sm.jpg` al final para las miniaturas.

## Links directos (para ads y bio)
- Inicio: `https://TU-SITIO.vercel.app/`
- Colección: `https://TU-SITIO.vercel.app/#gta-vi`
- Modelo: `https://TU-SITIO.vercel.app/#negra-vi` (abre la ficha lista para pedir)

## Publicar en Vercel
**Sin GitHub (más rápido):** instala la CLI `npm i -g vercel`, entra a esta carpeta y corre `vercel --prod`.
**Con GitHub (recomendado para actualizar fácil):** crea un repositorio vacío `oso-tees-web`, sube esta carpeta, y en vercel.com → Add New → Project → Import ese repo (Framework: Other, sin build). Cada cambio que subas se publica solo.
