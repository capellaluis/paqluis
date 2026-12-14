/* =====================================================
   EDITÁ SOLO ESTA PARTE
   ===================================================== */

/* Tu número: código de país + número, sin + ni espacios. Ej: 5491155551234 */
var WHATSAPP = "5491125418450";

/* Los textos grandes de la portada (título, subtítulo y cierre) están escritos directo en index.html. */

/* Otros lugares donde te encuentran (se ven discretos, abajo del todo).
   url: pegá el link de tu tienda. Si lo dejás vacío, se muestra solo el nombre sin link
   y el texto pide que te busquen como PAQ’LUIS. */
var CANALES_TEXTO = "También nos encontrás en";
var OTROS_CANALES = [
  { nombre: "Mercado Libre", url: "https://meli.la/2yx8gW6" },
  { nombre: "Rappi", url: "https://www.rappi.com.ar/restaurantes/274929-paq-luis?brand-id=110060" },
  { nombre: "PedidosYa", url: "https://www.pedidosya.com.ar/restaurantes/buenos-aires/paq-luis-3037c0ed-1c19-48d4-b548-aa9473976080-menu?origin=shop_list" }
];

/* Redes y reseñas */
var INSTAGRAM_URL = "https://www.instagram.com/paq_luis.ba/";
var RESENAS_URL = "https://g.page/r/CSUg1zh61yb_EAI/review";

/* Sección "Próximamente Club" (apagada por ahora). Para mostrarla de nuevo, poné true. */
var MOSTRAR_CLUB = false;
/* Sección "Próximamente" */
var CLUB_TITULO = "Club PAQ’LUIS";
var CLUB_TEXTO  = "Algo especial se viene para los que piden con nosotros. Escribinos y te avisamos primero.";

/* Cartel que corre arriba */
var CINTA = ["Tequeños venezolanos", "Chicha artesanal", "Golfeados", "Catalinas", "Chicharrones", "Papas fritas", "Hecho a mano", "Pedí por WhatsApp", "Envío a domicilio"];

/* ancho/alto: tamaño real de la foto en píxeles (evita saltos de diseño al cargar).
   Foto del producto. Para cambiarla poné foto: "img/tequenos.jpg". Si foto queda vacía se muestra un dibujo.
   Producto con varias cantidades. Poné el precio de cada una (sin puntos ni signo: 4500).
   top: true marca las más vendidas (se destacan en dorado). */
var PRODUCTOS = [
  { nombre: "Tequeños", detalle: "Elegí cuántos querés y pedilos calentitos.", foto: "img/tequenos.webp", ancho: 900, alto: 582, alt: "Tequeños venezolanos rellenos de queso de PAQ’LUIS", contener: true, ilustracion: "tequenos", icono: "🧀",
    opciones: [
      { cant: 3,  precio: 4800 },
      { cant: 6,  precio: 8000, top: true },
      { cant: 9,  precio: 12000 },
      { cant: 12, precio: 14000, top: true },
      { cant: 24, precio: 23500 }
    ] },
  { nombre: "Papas fritas", detalle: "Doradas, crocantes y recién hechas.", foto: "img/papas.webp", ancho: 640, alto: 666, alt: "Papas fritas doradas y crocantes", ilustracion: "papas", icono: "🍟",
    opciones: [
      { texto: "Porción de papas fritas", precio: 5100 }
    ] },
  { nombre: "Gaseosas Pepsi", detalle: "Bien fría para acompañar tu pedido.", foto: "img/pepsi.webp", ancho: 380, alto: 425, alt: "Pepsi lata", abajo: true,
    opciones: [
      { texto: "Pepsi lata 354 ml", precio: 2400 },
      { texto: "Pepsi botella 500 ml", precio: 3300 }
    ] },
  { nombre: "Chicha PAQ’LUIS", detalle: "Cremosa, refrescante y 100% artesanal. Botella de 500 ml, para tomar bien fría.", foto: "img/chicha.webp", ancho: 420, alto: 938, alt: "Chicha artesanal PAQ’LUIS en botella de 500 ml", contener: true, especial: true,
    opciones: [
      { texto: "Botella de 500 ml", precio: 6800, boton: "Agendar pedido", mensaje: "Hola, quiero agendar un pedido de Chicha PAQ’LUIS 500 ml" }
    ] },
  { nombre: "Golfeados", detalle: "Esponjosos, bañados en dulce de papelón y con queso blanco rallado.", foto: "img/golfeados.jpg", ancho: 700, alto: 700, alt: "Golfeados venezolanos con dulce de papelón y queso",
    opciones: [
      { texto: "Golfeado individual", precio: 0 },
      { texto: "Media docena (6)", precio: 0 }
    ] },
  { nombre: "Catalinas", detalle: "Galletas criollas suaves y esponjosas, con sabor casero. Ideales para el café.", foto: "img/catalinas.jpg", ancho: 450, alto: 450, alt: "Catalinas venezolanas artesanales",
    opciones: [
      { texto: "Porción de 4 catalinas", precio: 0 },
      { texto: "Docena (12 catalinas)", precio: 0 }
    ] },
  { nombre: "Chicharrones", detalle: "Chicharrón de cerdo artesanal, crocante y lleno de sabor. Natural o picante.", foto: "img/chicharrones.jpg", ancho: 620, alto: 620, alt: "Chicharrones de cerdo",
    opciones: [
      { texto: "Natural", precio: 0 },
      { texto: "Picante", precio: 0 }
    ] }
];

/* Combos. ahorro: cartelito arriba a la derecha (ej: "Más pedido" o "Ahorrás $500"), o "" para no mostrar. */
var COMBOS = [
  { nombre: "Combo 3", incluye: "3 tequeños + Pepsi lata 354 ml",  precio: 7200, icono: "🥤", foto: "img/combo-tequenos.webp", ancho: 640, alto: 640, ahorro: "" },
  { nombre: "Combo 6", incluye: "6 tequeños + Pepsi lata 354 ml",  precio: 10400, icono: "🥤", foto: "img/combo-tequenos.webp", ancho: 640, alto: 640, ahorro: "Más pedido" },
  { nombre: "Combo 12", incluye: "12 tequeños + Pepsi lata 354 ml", precio: 16400, icono: "🥤", foto: "img/combo-tequenos.webp", ancho: 640, alto: 640, ahorro: "Más pedido" },
  { nombre: "Combo papas", incluye: "Papas fritas + Pepsi lata 354 ml", precio: 7500, icono: "🍟", foto: "img/combo-papas.webp", ancho: 480, alto: 480, ahorro: "" }
];
