/* Datos de demostración. Platos y precios ficticios, solo para el prototipo académico. */
window.MESA360 = {
  restaurante: "Brasa & Marea",
  mesas: ["01", "02", "03", "04"],
  // Dirección de la base de Firebase (https://....firebaseio.com). Vacío: solo funciona en el mismo navegador.
  baseDatos: "",
  categorias: [
    { id: "ceviches", nombre: "Ceviches" },
    { id: "fuertes", nombre: "Platos fuertes" },
    { id: "compartir", nombre: "Para compartir" },
    { id: "bebidas", nombre: "Bebidas" }
  ],
  platos: [
    { id: "ceviche-camaron", foto: "fotos/ceviche-camaron.jpg", cat: "ceviches", nombre: "Ceviche de camarón", precio: 8.5, emoji: "🦐",
      descripcion: "Camarón en limón con cebolla, tomate y cilantro. Con chifles.",
      facil: "Camarón frío con limón. Viene con chifles.",
      etiquetas: ["mariscos", "picante"] },
    { id: "ceviche-mixto", foto: "fotos/ceviche-mixto.jpg", cat: "ceviches", nombre: "Ceviche mixto", precio: 10, emoji: "🐙",
      descripcion: "Pescado, camarón y pulpo en leche de tigre con canguil.",
      facil: "Pescado, camarón y pulpo con limón.",
      etiquetas: ["mariscos"] },
    { id: "encebollado", foto: "fotos/encebollado.jpg", cat: "fuertes", nombre: "Encebollado", precio: 4.5, emoji: "🍲",
      descripcion: "Caldo de albacora con yuca, cebolla encurtida y chifles.",
      facil: "Sopa de pescado con yuca.",
      etiquetas: ["mariscos", "sin-gluten"] },
    { id: "seco-pollo", foto: "fotos/seco-pollo.jpg", cat: "fuertes", nombre: "Seco de pollo", precio: 6.5, emoji: "🍗",
      descripcion: "Pollo guisado en salsa de naranjilla con arroz, maduro y aguacate.",
      facil: "Pollo con arroz y maduro.",
      etiquetas: ["sin-gluten"] },
    { id: "bolon", foto: "fotos/bolon.jpg", cat: "compartir", nombre: "Bolón de verde con queso", precio: 3.5, emoji: "🧆",
      descripcion: "Verde majado con queso criollo. Ideal con café pasado.",
      facil: "Bola de verde con queso.",
      etiquetas: ["vegetariano", "lacteos"] },
    { id: "patacones", foto: "fotos/patacones.jpg", cat: "compartir", nombre: "Patacones con queso", precio: 3, emoji: "🍌",
      descripcion: "Verde frito y aplastado con queso rallado y ají de la casa aparte.",
      facil: "Verde frito con queso.",
      etiquetas: ["vegetariano", "lacteos"] },
    { id: "limonada", foto: "fotos/limonada.jpg", cat: "bebidas", nombre: "Limonada natural", precio: 1.5, emoji: "🍋",
      descripcion: "Limón recién exprimido. Pídela con o sin azúcar.",
      facil: "Jugo de limón.",
      etiquetas: ["vegetariano", "sin-gluten"] },
    { id: "colada", foto: "fotos/colada.jpg", cat: "bebidas", nombre: "Colada de avena", precio: 1.75, emoji: "🥤",
      descripcion: "Avena con naranjilla, canela y clavo de olor.",
      facil: "Bebida de avena con fruta.",
      etiquetas: ["vegetariano"] }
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
