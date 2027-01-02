/* Carta de Rukito Grill Drinks, copiada de una foto de su página "Cerdo". Precios por confirmar con el local. */
window.MESA360 = {
  restaurante: "Rukito",
  mesas: ["01", "02", "03", "04"],
  // Dirección de la base de Firebase (https://....firebaseio.com). Vacío: solo funciona en el mismo navegador.
  baseDatos: "",
  categorias: [
    { id: "cerdo", nombre: "Cerdo" }
  ],
  guarniciones: ["Moro", "Moroclo", "Mixto", "Arroz con menestra de fréjol canario", "Arroz con menestra de fréjol negro", "Ensalada", "Papas", "Patacones"],
  // La carta no dice alérgenos ni dieta. Mientras sea false, el menú oculta los filtros y pide consultar al mesero.
  // Antes de poner true, completa con el restaurante las "etiquetas" de TODOS los platos.
  alergenosConfirmados: false,
  platos: [
    { id: "costilla-ahumada", cat: "cerdo", nombre: "Costilla ahumada", precio: 15, emoji: "🍖",
      descripcion: "Costilla ahumada en salsa BBQ, acompañada de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Costilla de cerdo ahumada con salsa BBQ. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "costilla-st-louis", cat: "cerdo", nombre: "Costilla St. Louis", precio: 16, emoji: "🍖",
      descripcion: "Corte tipo americano en salsa BBQ, acompañada de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Costilla de cerdo con salsa BBQ. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "baby-back-ribs", cat: "cerdo", nombre: "Baby Back Ribs", precio: 19, emoji: "🍖",
      descripcion: "Full rack en salsa BBQ, acompañada de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Costillar de cerdo entero con salsa BBQ. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "panceta-grill", cat: "cerdo", nombre: "Panceta al grill", precio: 22, emoji: "🥓",
      descripcion: "Panceta de cerdo acompañada de dos porciones de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Panceta de cerdo a la parrilla. Viene con dos moros, ensalada y cebolla.",
      etiquetas: [] },
    { id: "panceta-crocante", cat: "cerdo", nombre: "Panceta crocante", precio: 24, emoji: "🥓",
      descripcion: "Panceta de cerdo crunchy acompañada de dos porciones de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Panceta de cerdo crocante. Viene con dos moros, ensalada y cebolla.",
      etiquetas: [] },
    { id: "rukito-monster", cat: "cerdo", nombre: "Rukito Monster", precio: 30, emoji: "🍖",
      descripcion: "3 libras de pura costilla de cerdo en salsa BBQ, acompañada de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Tres libras de costilla de cerdo con salsa BBQ. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "costilla", cat: "cerdo", nombre: "Costilla", precio: 11, emoji: "🍖",
      descripcion: "Filete de costilla, acompañada de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Filete de costilla de cerdo. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "chuletas", cat: "cerdo", nombre: "Chuletas", precio: 10, emoji: "🥩",
      descripcion: "Chuleta de cerdo a la parrilla, con moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Chuleta de cerdo a la parrilla. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "picana", cat: "cerdo", nombre: "Picaña", precio: 14, emoji: "🥩",
      descripcion: "Picaña de cerdo, acompañado de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Carne de cerdo, corte picaña. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "lomo-fino", cat: "cerdo", nombre: "Lomo fino", precio: 13.5, emoji: "🥩",
      descripcion: "Lomo fino de cerdo, acompañado de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Lomo de cerdo. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "matambre", cat: "cerdo", nombre: "Matambre", precio: 15, emoji: "🥩",
      descripcion: "Matambre de cerdo acompañado de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Carne de cerdo, corte matambre. Viene con moro, ensalada y cebolla.",
      etiquetas: [] },
    { id: "matambre-provolone", cat: "cerdo", nombre: "Matambre con provolone", precio: 17, emoji: "🧀",
      descripcion: "Matambre de cerdo cubierto por una capa de queso provolone y orégano, acompañado de moro a tu elección, ensalada y cebolla caramelizada.",
      facil: "Carne de cerdo con queso provolone y orégano encima. Viene con moro, ensalada y cebolla.",
      etiquetas: [] }
  ],
  // Ejemplo de realidad aumentada. No es de la carta de Rukito y no se puede pedir.
  ejemplosRA: [
    { id: "encebollado", foto: "fotos/encebollado.jpg", cat: "fuertes", nombre: "Encebollado", precio: 4.5, emoji: "🍲",
      descripcion: "Caldo de albacora con yuca, cebolla encurtida y chifles.",
      facil: "Sopa de pescado con yuca.",
      etiquetas: ["mariscos", "sin-gluten"],
      ra: { modelo: "modelos/encebollado.glb", medida: "El plato hondo se ve a tamaño real: 20 cm de ancho.",
        partes: [
          { nombre: "Albacora", texto: "Pescado cocido en trozos.", alergeno: "pescado", punto: [-0.0551, 0.0581, 0.0409] },
          { nombre: "Yuca", texto: "Cocida y suave.", punto: [0.0576, 0.0562, 0.0446] },
          { nombre: "Cebolla encurtida", texto: "Con limón. Va encima del caldo.", punto: [0, 0.0785, 0] },
          { nombre: "Chifles", texto: "Verde frito en rodajas. Van aparte.", punto: [0.15, 0.0405, 0.016] },
          { nombre: "Limón", texto: "Para exprimir al gusto.", punto: [0.183, 0.037, 0.052] }
        ] } }
  ],
  etiquetas: {
    "mariscos": { texto: "Mariscos", icono: "mariscos" },
    "picante": { texto: "Poco picante", icono: "picante" },
    "vegetariano": { texto: "Vegetariano", icono: "vegetariano" },
    "sin-gluten": { texto: "Sin gluten", icono: "gluten" },
    "lacteos": { texto: "Lácteos", icono: "lacteos" }
  },
  filtros: [
    { id: "vegetariano", texto: "Vegetariano", icono: "vegetariano", prueba: p => p.etiquetas.includes("vegetariano") },
    { id: "sin-mariscos", texto: "Sin mariscos", icono: "mariscos", prueba: p => !p.etiquetas.includes("mariscos") },
    { id: "sin-gluten", texto: "Sin gluten", icono: "gluten", prueba: p => p.etiquetas.includes("sin-gluten") },
    { id: "sin-lacteos", texto: "Sin lácteos", icono: "lacteos", prueba: p => !p.etiquetas.includes("lacteos") }
  ]
};
