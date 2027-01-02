/* Datos de la empresa MESA360. Todo lo que cambia seguido está aquí.
   Los campos vacíos ("" o []) no se muestran en la página. */
window.EMPRESA = {
  contacto: {
    whatsapp: "",   // Solo números con código de país. Ejemplo: "593991234567"
    correo: "",     // Ejemplo: "hola@mesa360.ec"
    instagram: ""   // Usuario sin @. Ejemplo: "mesa360.ec"
  },
  ciudad: "Machala, El Oro, Ecuador",
  servicio: "Menús por código QR accesibles para restaurantes",
  // Ejemplo: [{ nombre: "Nombre Apellido", rol: "Diseño UX/UI" }]
  equipo: [],

  // El botón "Abrir su menú" y el nombre del acrílico salen solos: van con el restaurante
  // que tenga el menú publicado (el campo "restaurante" de ../datos.js).
  menu: "../?mesa=04",

  // Restaurantes reales que autorizaron el uso de su nombre y su logo.
  // No escribir que son clientes ni ponerles reseñas si ellos no lo han confirmado.
  reales: [
    { nombre: "Rukito", tipo: "Grill y bebidas, desde 2019", logo: "rukito-logo.jpg", ancho: 900, alto: 743,
      texto: "Restaurante real. Nos autorizó a usar su nombre y su logo para mostrar cómo se vería su menú con MESA360.", estado: "Propuesta en preparación", estadoConMenu: "Menú de muestra" }
  ],

  // Restaurantes ficticios.
  restaurantes: [
    { nombre: "Brasa & Marea", tipo: "Cocina costera", texto: "Ceviches, encebollado y bolones. Su menú funciona completo: elige un modo de lectura, mira el encebollado en 3D, arma un pedido y llama al mesero.", foto: "../fotos/ceviche-camaron.jpg", grande: true },
    { nombre: "Cevichería del Mar", tipo: "Mariscos", texto: "", foto: "../fotos/ceviche-mixto.jpg" },
    { nombre: "La Cocina de Mamá", tipo: "Comida casera", texto: "", foto: "../fotos/seco-pollo.jpg" }
  ],

  // Cuando tengas una opinión real, cambia el texto y pon ejemplo: false.
  resenas: [
    { texto: "Puse la letra grande y pedí sin buscar los lentes ni preguntarle a mi hija qué decía.", autor: "Clienta de 68 años", sobre: "Letra grande", ejemplo: true },
    { texto: "Soy sordo. Toqué un botón, el mesero vio mi número de mesa y vino. No tuve que hacer señas.", autor: "Cliente sordo", sobre: "Llamado al mesero", ejemplo: true },
    { texto: "Veo en el panel qué pidió cada mesa y cuál necesita ayuda, sin recorrer todo el salón.", autor: "Dueña de restaurante", sobre: "Panel del restaurante", ejemplo: true }
  ],

  // Orden: [Básico, Profesional, Premium]
  planes: [
    ["Menú digital por categorías", 1, 1, 1],
    ["Letra grande, lectura fácil, alto contraste y voz", 1, 1, 1],
    ["Llamado al mesero sin hablar", 1, 1, 1],
    ["QR propio en cada mesa", 1, 1, 1],
    ["Pedidos desde la mesa", 0, 1, 1],
    ["Promociones", 0, 1, 1],
    ["Estadísticas del restaurante", 0, 0, 1],
    ["Colores y marca del restaurante", 0, 0, 1]
  ]
};
