/* Página de la empresa MESA360 (prototipo académico, sin servidor). */
(function () {
  "use strict";
  const E = window.EMPRESA;
  const $ = id => document.getElementById(id);
  const raiz = document.documentElement;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Ajustes de lectura: se recuerdan en este navegador */
  const CLAVE = "mesa360-empresa-lectura";
  let ajustes = { letra: false, contraste: false };
  try { ajustes = Object.assign(ajustes, JSON.parse(localStorage.getItem(CLAVE))); } catch (e) { /* sin almacenamiento */ }
  function aplicarAjustes() {
    raiz.dataset.lectura = ajustes.letra ? "grande" : "estandar";
    raiz.dataset.tema = ajustes.contraste ? "contraste" : "estandar";
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(raiz).getPropertyValue("--marca-fondo").trim();
    $("btn-letra").setAttribute("aria-pressed", ajustes.letra);
    $("btn-contraste").setAttribute("aria-pressed", ajustes.contraste);
  }
  function alternar(k) {
    ajustes[k] = !ajustes[k];
    try { localStorage.setItem(CLAVE, JSON.stringify(ajustes)); } catch (e) { /* sin almacenamiento */ }
    aplicarAjustes();
  }
  $("btn-letra").addEventListener("click", () => alternar("letra"));
  $("btn-contraste").addEventListener("click", () => alternar("contraste"));
  aplicarAjustes();

  /* La mesa: cada persona lee el mismo plato a su manera */
  const FRASE = "Encebollado. Caldo de albacora con yuca, cebolla encurtida y chifles. Cuatro dólares con cincuenta centavos.";
  const personas = [
    { nombre: "Rosa", clase: "t-grande", pie: "Rosa olvidó los lentes. Elige letra grande.",
      pantalla: `<p class="t-nombre">Encebollado</p><p class="t-precio">$4,50</p><p>Caldo de albacora con yuca y chifles.</p>` },
    { nombre: "Luis", clase: "t-alerta", pie: "Luis es sordo. Llama al mesero sin hablar.",
      pantalla: `<p>El mesero viene a tu mesa</p><p class="t-mesa">Mesa 04</p><p>Muestra esta pantalla. No necesitas hablar.</p>` },
    { nombre: "Carmen", clase: "t-voz", pie: "Carmen tiene baja visión. Escucha cada plato.",
      pantalla: `<p class="t-nombre">Encebollado</p><p>“Caldo de albacora con yuca, cebolla encurtida y chifles…”</p><button type="button" id="btn-voz">Escuchar</button>` },
    { nombre: "Nico", clase: "t-facil", pie: "Nico está aprendiendo a leer. Usa lectura fácil.",
      pantalla: `<img src="../fotos/encebollado.jpg" alt="" width="640" height="430"><p class="t-nombre">Encebollado</p><p>Sopa de pescado con yuca.</p>` }
  ];
  const giro = $("giro");
  giro.innerHTML = personas.map((p, i) =>
    `<div class="puesto" style="--i:${i}"><span class="silla"></span><button type="button" class="plato" data-i="${i}">${p.nombre}</button></div>`).join("");
  let vueltas = 0, actual = 0;

  function callar() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const b = $("btn-voz"); if (b) b.textContent = "Escuchar";
  }
  function elegir(i) {
    callar();
    // Gira por el camino más corto hasta dejar el puesto elegido junto al teléfono
    let d = (i - actual) % 4;
    if (d > 2) d -= 4;
    if (d < -1) d += 4;
    vueltas -= d; actual = i;
    giro.style.setProperty("--giro", vueltas * 90 + "deg");
    giro.querySelectorAll(".plato").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    $("telefono").className = "telefono " + personas[i].clase;
    $("telefono").innerHTML = personas[i].pantalla;
    $("telefono-pie").textContent = personas[i].pie;
  }
  giro.addEventListener("click", e => { const b = e.target.closest(".plato"); if (b) elegir(+b.dataset.i); });
  $("telefono").addEventListener("click", e => {
    if (e.target.id !== "btn-voz") return;
    const b = e.target;
    if (!("speechSynthesis" in window)) { b.textContent = "Este navegador no tiene voz"; return; }
    if (b.textContent === "Detener") { callar(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(FRASE);
    u.voice = speechSynthesis.getVoices().find(v => v.lang.startsWith("es")) || null;
    u.lang = u.voice ? u.voice.lang : "es-ES";
    u.onend = u.onerror = () => { if (b.isConnected) b.textContent = "Escuchar"; };
    b.textContent = "Detener";
    speechSynthesis.speak(u);
  });
  window.addEventListener("pagehide", callar);
  elegir(0);

  /* Restaurantes, reseñas, planes y ficha */
  // El menú publicado es de un solo restaurante a la vez: el enlace sigue a ese nombre
  const conMenu = window.MESA360 ? window.MESA360.restaurante : "";
  if (conMenu) $("acrilico-nombre").textContent = conMenu;
  const tieneMenu = r => r.nombre === conMenu;
  const botonMenu = `<a class="boton" href="${esc(E.menu)}">Abrir su menú</a>`;

  $("lista-reales").innerHTML = E.reales.map(r => `
    <article class="real">
      <img src="${esc(r.logo)}" alt="Logo de ${esc(r.nombre)}" width="${r.ancho}" height="${r.alto}" loading="lazy">
      <div><h3>${esc(r.nombre)}</h3><p>${esc(r.tipo)}</p><p>${esc(r.texto)}</p><p class="estado">${esc(tieneMenu(r) ? r.estadoConMenu : r.estado)}</p>${tieneMenu(r) ? botonMenu : ""}</div>
    </article>`).join("");

  $("lista-restaurantes").innerHTML = E.restaurantes.map(r => `
    <article class="restaurante${r.grande ? " destacado" : ""}">
      <img src="${esc(r.foto)}" alt="" width="640" height="430" loading="lazy">
      <div><h3>${esc(r.nombre)}</h3><p>${esc(r.tipo)}</p>
      ${tieneMenu(r) && r.texto ? `<p>${esc(r.texto)}</p>` : ""}
      ${tieneMenu(r) ? botonMenu : `<p class="tenue">Menú en preparación</p>`}</div>
    </article>`).join("");

  $("lista-resenas").innerHTML = E.resenas.map(r => `
    <figure class="resena"><blockquote>${esc(r.texto)}</blockquote>
      <figcaption>${esc(r.autor)}<br><span>Sobre: ${esc(r.sobre)}</span>${r.ejemplo ? `<span class="marca-ejemplo">Ejemplo</span>` : ""}</figcaption></figure>`).join("");
  if (!E.resenas.some(r => r.ejemplo)) { $("aviso-resenas").remove(); $("t-res").textContent = "Lo que dicen de MESA360"; }

  const si = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg><span class="oculto">Incluido</span>`;
  const no = `<span class="no" aria-hidden="true"></span><span class="oculto">No incluido</span>`;
  $("tabla-planes").innerHTML = E.planes.map(([t, ...v]) =>
    `<tr><th scope="row">${esc(t)}</th>${v.map(x => `<td>${x ? si : no}</td>`).join("")}</tr>`).join("");

  const ficha = [["Servicio", E.servicio], ["Ciudad", E.ciudad]];
  E.equipo.forEach(p => ficha.push([p.rol, p.nombre]));
  $("ficha").innerHTML = ficha.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

  /* Contacto */
  const C = E.contacto;
  const wa = C.whatsapp.replace(/\D/g, "");
  const canales = [];
  if (wa) canales.push(`<a href="https://wa.me/${wa}">WhatsApp: +${wa}</a>`);
  if (C.correo) canales.push(`<a href="mailto:${esc(C.correo)}">${esc(C.correo)}</a>`);
  if (C.instagram) canales.push(`<a href="https://www.instagram.com/${encodeURIComponent(C.instagram)}/">Instagram: @${esc(C.instagram)}</a>`);
  $("canales").innerHTML = canales.map(c => `<li>${c}</li>`).join("");

  const form = $("formulario");
  form.addEventListener("submit", e => {
    e.preventDefault();
    let primero = null;
    ["f-rest", "f-nom", "f-mesas"].forEach(id => {
      const c = $(id), mal = !c.value.trim() || !c.checkValidity();
      c.setAttribute("aria-invalid", mal);
      $(id.replace("f-", "e-")).hidden = !mal;
      if (mal && !primero) primero = c;
    });
    const caja = $("resultado");
    caja.innerHTML = "";
    if (primero) { primero.focus(); return; }
    const d = new FormData(form);
    const mensaje = `Hola, MESA360. Soy ${d.get("nombre").trim()}, de ${d.get("restaurante").trim()}. Tenemos ${d.get("mesas")} mesas y quiero una demostración del menú QR.`;
    const q = encodeURIComponent(mensaje);
    let accion = `<p>Los canales de contacto todavía están por confirmar, así que este mensaje no se ha enviado.</p>`;
    if (wa) accion = `<a class="boton" href="https://wa.me/${wa}?text=${q}">Enviar por WhatsApp</a>`;
    else if (C.correo) accion = `<a class="boton" href="mailto:${esc(C.correo)}?subject=${encodeURIComponent("Demostración de MESA360")}&body=${q}">Enviar por correo</a>`;
    caja.innerHTML = `<p class="mensaje">${esc(mensaje)}</p>${accion}`;
  });
})();
