/* CATÁLOGO DE LETRAS — este es el único archivo que hay que tocar para añadir fuentes o combinaciones.
   Después de editarlo: node tools/comprobar.mjs  (ver README.md). */
window.CATALOGO = {
  /* t = tipo: serif · sans · display · script · mono
     escala = ajuste de tamaño en las muestras (algunas letras se ven más chicas o más anchas) */
  fuentes: [
    { n: "Instrument Serif", t: "serif" },
    { n: "Playfair Display", t: "serif" },
    { n: "Fraunces", t: "serif" },
    { n: "Cormorant Garamond", t: "serif", escala: 1.1 },
    { n: "DM Serif Display", t: "serif" },
    { n: "Bodoni Moda", t: "serif" },
    { n: "Libre Baskerville", t: "serif" },
    { n: "Lora", t: "serif" },
    { n: "EB Garamond", t: "serif" },
    { n: "Newsreader", t: "serif" },
    { n: "Marcellus", t: "serif" },
    { n: "Young Serif", t: "serif" },
    { n: "Gloock", t: "serif" },
    { n: "Prata", t: "serif" },
    { n: "Alice", t: "serif" },
    { n: "Gilda Display", t: "serif" },
    { n: "Libre Caslon Display", t: "serif" },

    { n: "Inter", t: "sans" },
    { n: "Jost", t: "sans" },
    { n: "DM Sans", t: "sans" },
    { n: "Raleway", t: "sans" },
    { n: "Manrope", t: "sans" },
    { n: "Nunito", t: "sans" },
    { n: "Quicksand", t: "sans" },
    { n: "Lato", t: "sans" },
    { n: "Poppins", t: "sans" },
    { n: "Montserrat", t: "sans" },
    { n: "Atkinson Hyperlegible", t: "sans" },
    { n: "Lexend", t: "sans" },
    { n: "Karla", t: "sans" },
    { n: "Work Sans", t: "sans" },
    { n: "Figtree", t: "sans" },
    { n: "Outfit", t: "sans" },
    { n: "Space Grotesk", t: "sans" },
    { n: "Josefin Sans", t: "sans" },
    { n: "Tenor Sans", t: "sans" },

    { n: "Italiana", t: "display", escala: 1.12 },
    { n: "Abril Fatface", t: "display" },
    { n: "Cinzel", t: "display" },
    { n: "Baloo 2", t: "display" },
    { n: "Fredoka", t: "display" },
    { n: "Bricolage Grotesque", t: "display" },
    { n: "Bebas Neue", t: "display", escala: 1.3 },
    { n: "Anton", t: "display", escala: 1.08 },
    { n: "Shrikhand", t: "display", escala: 0.88 },
    { n: "Unbounded", t: "display", escala: 0.76 },
    { n: "Syne", t: "display" },
    { n: "Righteous", t: "display" },
    { n: "Yeseva One", t: "display" },
    { n: "Poiret One", t: "display", escala: 1.05 },

    { n: "Great Vibes", t: "script", escala: 1.25 },
    { n: "Allura", t: "script", escala: 1.3 },
    { n: "Sacramento", t: "script", escala: 1.3 },
    { n: "Parisienne", t: "script", escala: 1.1 },
    { n: "Pinyon Script", t: "script", escala: 1.25 },
    { n: "Dancing Script", t: "script", escala: 1.1 },
    { n: "Satisfy", t: "script" },
    { n: "Kaushan Script", t: "script", escala: 0.95 },
    { n: "Pacifico", t: "script", escala: 0.84 },
    { n: "Caveat", t: "script", escala: 1.22 },
    { n: "Patrick Hand", t: "script" },
    { n: "Gochi Hand", t: "script" },

    { n: "DM Mono", t: "mono", escala: 0.85 },
    { n: "Space Mono", t: "mono", escala: 0.8 },
    { n: "JetBrains Mono", t: "mono", escala: 0.82 },
    { n: "Courier Prime", t: "mono", escala: 0.92 },
    { n: "IBM Plex Mono", t: "mono", escala: 0.85 }
  ],

  /* Textos de ejemplo por tipo de negocio (nombres inventados). *palabra* = se destaca. */
  grupos: [
    {
      id: "unas", nombre: "Uñas y belleza", ejemplo: "Uñas Begoña",
      es: { ceja: "Manicura y diseño", frase: "Tus manos, tu *mejor* accesorio", texto: "Diseños únicos, productos de calidad y un ratito solo para ti. Atención con cita, sin prisas ni esperas.", servicio: "Manicura en gel · 45 min", precio: "$25", boton: "Reservar cita", detalle: "con cariño, cada día" },
      en: { ceja: "Nails & design", frase: "Your hands, your *best* accessory", texto: "Unique designs, quality products and a little time just for you. By appointment only, no rush.", servicio: "Gel manicure · 45 min", precio: "$25", boton: "Book now", detalle: "made with love" }
    },
    {
      id: "educadoras", nombre: "Educadoras", ejemplo: "Aula Señorita Inés",
      es: { ceja: "Clases de español", frase: "Aprender también puede ser *divertido*", texto: "Grupos pequeños para niñas y niños de 5 a 11 años. Lectura, escritura y mucha conversación, paso a paso.", servicio: "Clase individual · 1 hora", precio: "$18", boton: "Pedir información", detalle: "¡cada niño a su ritmo!" },
      en: { ceja: "Spanish lessons", frase: "Learning can also be *fun*", texto: "Small groups for children aged 5 to 11. Reading, writing and lots of conversation, step by step.", servicio: "Private lesson · 1 hour", precio: "$18", boton: "Ask for info", detalle: "at your own pace!" }
    },
    {
      id: "tiendas", nombre: "Tiendas", ejemplo: "La Peña Tienda",
      es: { ceja: "Nueva colección", frase: "Cosas bonitas para *cada* día", texto: "Piezas escogidas una a una: accesorios, decoración y regalos. Envíos a toda la ciudad de lunes a sábado.", servicio: "Bolso de lino “Montaña”", precio: "$39", boton: "Añadir al carrito", detalle: "envío en 24 h" },
      en: { ceja: "New collection", frase: "Pretty things for *every* day", texto: "Pieces chosen one by one: accessories, home décor and gifts. Delivery across town Monday to Saturday.", servicio: "Linen bag “Montaña”", precio: "$39", boton: "Add to cart", detalle: "ships in 24 h" }
    },
    {
      id: "elegante", nombre: "Elegante y minimal", ejemplo: "Casa Núñez",
      es: { ceja: "Estudio de estética", frase: "La belleza está en lo *sencillo*", texto: "Tratamientos faciales y corporales en un espacio sereno. Escuchamos primero; después, cuidamos cada detalle.", servicio: "Limpieza facial · 60 min", precio: "$55", boton: "Reservar", detalle: "desde el corazón" },
      en: { ceja: "Beauty studio", frase: "Beauty lives in the *simple* things", texto: "Face and body treatments in a calm space. We listen first; then we take care of every detail.", servicio: "Facial cleansing · 60 min", precio: "$55", boton: "Book", detalle: "from the heart" }
    },
    {
      id: "juvenil", nombre: "Juvenil y atrevido", ejemplo: "Club Ñandú",
      es: { ceja: "Trenzas · color · brillo", frase: "Atrévete a *brillar* más", texto: "Looks con actitud para quinceañeras, fiestas y fines de semana. Trae tu idea y la hacemos realidad.", servicio: "Trenzas con color · 2 h", precio: "$40", boton: "¡Lo quiero!", detalle: "¡a todo color!" },
      en: { ceja: "Braids · color · shine", frase: "Dare to *shine* brighter", texto: "Looks with attitude for quinceañeras, parties and weekends. Bring your idea and we’ll make it real.", servicio: "Colour braids · 2 h", precio: "$40", boton: "I want it!", detalle: "full colour!" }
    },
    {
      id: "natural", nombre: "Natural y dulces", ejemplo: "Dulce Añoranza",
      es: { ceja: "Hecho a mano", frase: "Sabor y calma, como en *casa*", texto: "Tartas, jabones y velas en pequeñas tandas, con ingredientes de temporada. Pide con dos días de antelación.", servicio: "Tarta de piña · 8 raciones", precio: "$22", boton: "Hacer pedido", detalle: "recién horneado" },
      en: { ceja: "Handmade", frase: "Flavour and calm, just like *home*", texto: "Cakes, soaps and candles in small batches, with seasonal ingredients. Order two days ahead.", servicio: "Pineapple cake · 8 slices", precio: "$22", boton: "Place order", detalle: "freshly baked" }
    }
  ],

  /* Colores: [fondo, tarjeta, tinta, apagado, acento, texto sobre acento] */
  paletas: {
    nude:   { claro: ["#fbf4f1", "#ffffff", "#2a1f20", "#6d5a5a", "#9a4a47", "#ffffff"], oscuro: ["#221819", "#2e2223", "#f7ebe8", "#c9b2ae", "#e7a9a2", "#2a1516"] },
    oro:    { claro: ["#fbf8f4", "#ffffff", "#1c1a18", "#635c52", "#7d6138", "#ffffff"], oscuro: ["#121010", "#1e1a18", "#f4efe8", "#bdb4a7", "#d9c29a", "#201a10"] },
    mono:   { claro: ["#f7f6f3", "#ffffff", "#111111", "#5c5a56", "#111111", "#ffffff"], oscuro: ["#0e0e0e", "#1a1a1a", "#f5f4f0", "#b3b0aa", "#f5f4f0", "#111111"] },
    salvia: { claro: ["#f6f5f0", "#ffffff", "#1d2a24", "#56635c", "#2f5d50", "#ffffff"], oscuro: ["#141d19", "#1f2a25", "#eef2ec", "#abbab1", "#9fd0b9", "#10261c"] },
    cielo:  { claro: ["#f3f7fb", "#ffffff", "#16263a", "#4f5f74", "#1f5a96", "#ffffff"], oscuro: ["#0f1722", "#1a2433", "#eaf1fa", "#a9b9cf", "#9cc6f5", "#0b1c30"] },
    miel:   { claro: ["#fbf6ec", "#ffffff", "#2b2013", "#6b5b45", "#8a5312", "#ffffff"], oscuro: ["#1a140c", "#261d12", "#f8efdf", "#c6b494", "#f0bc6e", "#2a1a04"] },
    chicle: { claro: ["#fff3f8", "#ffffff", "#2b1022", "#6e4a61", "#b81d67", "#ffffff"], oscuro: ["#1d0a16", "#2b1222", "#ffeaf4", "#d3a9c1", "#ff8cc2", "#2b0317"] },
    lila:   { claro: ["#f7f4fd", "#ffffff", "#221a38", "#5e5478", "#5b3cc4", "#ffffff"], oscuro: ["#141024", "#201a36", "#efeafd", "#b6add4", "#c0adff", "#190f3d"] },
    coral:  { claro: ["#fff5f0", "#ffffff", "#2a1a14", "#6e5449", "#b0401f", "#ffffff"], oscuro: ["#1d120e", "#2b1c16", "#fdeee7", "#cfb0a2", "#ff9f7d", "#2d0d02"] }
  },

  /* titulo / texto / detalle: f = fuente, w = peso. texto.b = peso del botón.
     titulo.em = la palabra destacada va en cursiva · titulo.may = en mayúsculas.
     detalle.precio = la fuente de detalle también se usa en el precio.
     El número (id) no se reutiliza nunca: es el que se dice por WhatsApp. */
  combos: [
    { id: 1, nombre: "Perla", grupo: "unas", paleta: "nude", idea: "Delicada y femenina. La clásica de salón.", titulo: { f: "Cormorant Garamond", w: 600, em: true }, texto: { f: "Jost", w: 400, b: 500 }, detalle: { f: "Great Vibes", w: 400 } },
    { id: 2, nombre: "Nácar", grupo: "unas", paleta: "mono", idea: "Fina y de pasarela. Mejor con nombres cortos.", titulo: { f: "Italiana", w: 400, may: true }, texto: { f: "Jost", w: 400, b: 500 }, detalle: { f: "Allura", w: 400 } },
    { id: 3, nombre: "Rubor", grupo: "unas", paleta: "chicle", idea: "Cercana y moderna, con curvas suaves.", titulo: { f: "DM Serif Display", w: 400, em: true }, texto: { f: "DM Sans", w: 400, b: 600 }, detalle: { f: "Sacramento", w: 400 } },
    { id: 4, nombre: "Seda", grupo: "unas", paleta: "oro", idea: "Serena y de spa, muy legible.", titulo: { f: "Marcellus", w: 400 }, texto: { f: "Lato", w: 400, b: 700 }, detalle: { f: "Parisienne", w: 400 } },
    { id: 5, nombre: "Cereza", grupo: "unas", paleta: "chicle", idea: "Llamativa, con mucho carácter.", titulo: { f: "Abril Fatface", w: 400 }, texto: { f: "Poppins", w: 400, b: 600 }, detalle: { f: "Dancing Script", w: 600 } },
    { id: 6, nombre: "Gala", grupo: "unas", paleta: "nude", idea: "Alta costura: contraste fuerte y cursiva.", titulo: { f: "Bodoni Moda", w: 500, em: true }, texto: { f: "Montserrat", w: 400, b: 600 }, detalle: { f: "Pinyon Script", w: 400 } },

    { id: 7, nombre: "Cuaderno", grupo: "educadoras", paleta: "miel", idea: "Cálida, como una libreta de clase.", titulo: { f: "Fraunces", w: 600, em: true }, texto: { f: "Nunito", w: 400, b: 700 }, detalle: { f: "Caveat", w: 600 } },
    { id: 8, nombre: "Tiza", grupo: "educadoras", paleta: "cielo", idea: "Redonda y amable para peques.", titulo: { f: "Baloo 2", w: 700 }, texto: { f: "Quicksand", w: 500, b: 700 }, detalle: { f: "Patrick Hand", w: 400 } },
    { id: 9, nombre: "Pupitre", grupo: "educadoras", paleta: "salvia", idea: "La más fácil de leer, también con poca vista.", titulo: { f: "Lora", w: 600, em: true }, texto: { f: "Atkinson Hyperlegible", w: 400, b: 700 }, detalle: { f: "Courier Prime", w: 400 } },
    { id: 10, nombre: "Faro", grupo: "educadoras", paleta: "cielo", idea: "Una sola familia, clara y actual.", titulo: { f: "Lexend", w: 700 }, texto: { f: "Lexend", w: 400, b: 600 }, detalle: null },
    { id: 11, nombre: "Recreo", grupo: "educadoras", paleta: "lila", idea: "Juguetona sin perder claridad.", titulo: { f: "Fredoka", w: 600 }, texto: { f: "Nunito", w: 400, b: 700 }, detalle: { f: "Gochi Hand", w: 400 } },
    { id: 12, nombre: "Biblioteca", grupo: "educadoras", paleta: "oro", idea: "Seria y académica: tutorías y cursos.", titulo: { f: "Libre Baskerville", w: 700, em: true }, texto: { f: "Karla", w: 400, b: 700 }, detalle: { f: "DM Mono", w: 400 } },

    { id: 13, nombre: "Vitrina", grupo: "tiendas", paleta: "mono", idea: "Aire de revista.", usada: true, titulo: { f: "Instrument Serif", w: 400, em: true }, texto: { f: "Inter", w: 400, b: 500 }, detalle: null },
    { id: 14, nombre: "Mercado", grupo: "tiendas", paleta: "coral", idea: "Con energía; precios bien visibles.", titulo: { f: "Bricolage Grotesque", w: 700 }, texto: { f: "Work Sans", w: 400, b: 600 }, detalle: { f: "DM Mono", w: 500, precio: true } },
    { id: 15, nombre: "Lino", grupo: "tiendas", paleta: "miel", idea: "Artesanal y tranquila.", titulo: { f: "Newsreader", w: 500, em: true }, texto: { f: "Figtree", w: 400, b: 600 }, detalle: null },
    { id: 16, nombre: "Etiqueta", grupo: "tiendas", paleta: "mono", idea: "Como la etiqueta de una marca de ropa.", titulo: { f: "Bebas Neue", w: 400 }, texto: { f: "Karla", w: 400, b: 700 }, detalle: { f: "Space Mono", w: 400, precio: true } },
    { id: 17, nombre: "Bazar", grupo: "tiendas", paleta: "coral", idea: "Acogedora, para regalos y decoración.", titulo: { f: "Young Serif", w: 400 }, texto: { f: "Outfit", w: 400, b: 600 }, detalle: { f: "Satisfy", w: 400 } },
    { id: 18, nombre: "Boutique", grupo: "tiendas", paleta: "nude", idea: "Moda y accesorios con un toque fino.", titulo: { f: "Prata", w: 400 }, texto: { f: "Raleway", w: 400, b: 600 }, detalle: { f: "Allura", w: 400 } },

    { id: 19, nombre: "Portada", grupo: "elegante", paleta: "mono", idea: "Titular grande y rotundo, muy limpio.", titulo: { f: "Gloock", w: 400 }, texto: { f: "Inter", w: 400, b: 500 }, detalle: null },
    { id: 20, nombre: "Dorada", grupo: "elegante", paleta: "oro", idea: "Lujo cálido con firma manuscrita.", usada: true, titulo: { f: "Playfair Display", w: 500, em: true }, texto: { f: "Raleway", w: 400, b: 600 }, detalle: { f: "Great Vibes", w: 400 } },
    { id: 21, nombre: "Mármol", grupo: "elegante", paleta: "mono", idea: "Mayúsculas romanas, sobria y atemporal.", titulo: { f: "Cinzel", w: 500 }, texto: { f: "Jost", w: 400, b: 500 }, detalle: null },
    { id: 22, nombre: "Galería", grupo: "elegante", paleta: "mono", idea: "Al revés de lo normal: título sans, texto serif.", titulo: { f: "Tenor Sans", w: 400 }, texto: { f: "EB Garamond", w: 400, b: 600 }, detalle: null },
    { id: 23, nombre: "Niebla", grupo: "elegante", paleta: "cielo", idea: "Minimal total, una sola familia.", titulo: { f: "Manrope", w: 700 }, texto: { f: "Manrope", w: 400, b: 600 }, detalle: null },
    { id: 24, nombre: "Atelier", grupo: "elegante", paleta: "oro", idea: "Taller de autor, con precios en mono.", titulo: { f: "EB Garamond", w: 500, em: true }, texto: { f: "Jost", w: 400, b: 500 }, detalle: { f: "DM Mono", w: 400, precio: true } },

    { id: 25, nombre: "Chicle", grupo: "juvenil", paleta: "chicle", idea: "Gorda, dulce y retro.", titulo: { f: "Shrikhand", w: 400 }, texto: { f: "Nunito", w: 400, b: 800 }, detalle: null },
    { id: 26, nombre: "Neón", grupo: "juvenil", paleta: "lila", idea: "Ancha y futurista. Ocupa mucho: nombres cortos.", titulo: { f: "Unbounded", w: 700 }, texto: { f: "DM Sans", w: 400, b: 700 }, detalle: { f: "Space Mono", w: 400 } },
    { id: 27, nombre: "Pop", grupo: "juvenil", paleta: "coral", idea: "De marca nueva y creativa.", titulo: { f: "Syne", w: 800 }, texto: { f: "DM Sans", w: 400, b: 700 }, detalle: null },
    { id: 28, nombre: "Sticker", grupo: "juvenil", paleta: "chicle", idea: "Playera y divertida, nombre en manuscrita.", titulo: { f: "Pacifico", w: 400 }, texto: { f: "Quicksand", w: 500, b: 700 }, detalle: null },
    { id: 29, nombre: "Urbana", grupo: "juvenil", paleta: "mono", idea: "Cartel de calle, barbería o tatuajes.", titulo: { f: "Anton", w: 400, may: true }, texto: { f: "Space Grotesk", w: 400, b: 700 }, detalle: { f: "JetBrains Mono", w: 500, precio: true } },
    { id: 30, nombre: "Fiesta", grupo: "juvenil", paleta: "lila", idea: "Para cumpleaños, quinces y eventos.", titulo: { f: "Righteous", w: 400 }, texto: { f: "Poppins", w: 400, b: 600 }, detalle: { f: "Kaushan Script", w: 400 } },

    { id: 31, nombre: "Salvia", grupo: "natural", paleta: "salvia", idea: "Bienestar, masajes, cosmética natural.", titulo: { f: "Fraunces", w: 500, em: true }, texto: { f: "Manrope", w: 400, b: 600 }, detalle: null },
    { id: 32, nombre: "Canela", grupo: "natural", paleta: "miel", idea: "Repostería con sabor de antes.", titulo: { f: "Yeseva One", w: 400 }, texto: { f: "Josefin Sans", w: 400, b: 600 }, detalle: { f: "Sacramento", w: 400 } },
    { id: 33, nombre: "Miel", grupo: "natural", paleta: "miel", idea: "Tradicional y apetecible.", titulo: { f: "Libre Caslon Display", w: 400 }, texto: { f: "Lato", w: 400, b: 700 }, detalle: { f: "Dancing Script", w: 500 } },
    { id: 34, nombre: "Brisa", grupo: "natural", paleta: "cielo", idea: "Muy ligera; el título solo en grande.", titulo: { f: "Poiret One", w: 400 }, texto: { f: "Karla", w: 400, b: 700 }, detalle: null },
    { id: 35, nombre: "Horno", grupo: "natural", paleta: "coral", idea: "Casera y simpática.", titulo: { f: "Alice", w: 400 }, texto: { f: "Nunito", w: 400, b: 700 }, detalle: { f: "Satisfy", w: 400 } },
    { id: 36, nombre: "Jardín", grupo: "natural", paleta: "salvia", idea: "Floristerías y detalles hechos a mano.", titulo: { f: "Gilda Display", w: 400 }, texto: { f: "Figtree", w: 400, b: 600 }, detalle: { f: "Parisienne", w: 400 } }
  ]
};
