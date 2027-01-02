/* MESA360 · Menú QR accesible (prototipo académico). */
(function () {
  "use strict";
  const D = window.MESA360, C = window.Cuentas;
  const app = document.getElementById("app");
  const raiz = document.documentElement;

  // Pictogramas (los mismos trazos que los componentes de Figma).
  const SVG = {
    atras: '<path d="M15 5l-7 7 7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    escuchar: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>',
    detener: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    facil: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    gluten: '<path d="M12 21V8"/><path d="M12 8c-2-1-3-3-3-5 2 1 3 3 3 5zM12 8c2-1 3-3 3-5-2 1-3 3-3 5z"/><path d="M12 13c-2-1-4-2-4-4 2 0 4 2 4 4zM12 13c2-1 4-2 4-4-2 0-4 2-4 4z"/><path d="M12 18c-2-1-4-2-4-4 2 0 4 2 4 4zM12 18c2-1 4-2 4-4-2 0-4 2-4 4z"/>',
    lacteos: '<path d="M9 3h6"/><path d="M9.5 3v3L7 10v10a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V10l-2.5-4V3"/><path d="M7 13h10"/>',
    letra: '<path d="M3 19l5-14 5 14"/><path d="M5 14h6"/><path d="M15 19v-5a3 3 0 0 1 6 0v5"/><path d="M21 16h-6"/>',
    mariscos: '<path d="M3 12c3-4 7-5 11-4 2 .5 3.5 2 4.5 4-1 2-2.5 3.5-4.5 4-4 1-8 0-11-4z"/><path d="M18.5 12l2.5-3v6z"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
    mesero: '<path d="M4 17h16"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M12 10V8"/><path d="M10 7h4"/><path d="M3 20h18"/>',
    pedido: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    picante: '<path d="M15 7c-4 1-6 5-7 9-.5 2-2 3-4 3 6 1 12-2 13-8 .4-2-.4-3.4-2-4z"/><path d="M15 7c0-2 1-3 3-4"/>',
    vegetariano: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l8-8"/>',
    cambio: '<path d="M4 8h15"/><path d="M15 4l4 4-4 4"/><path d="M20 16H5"/><path d="M9 12l-4 4 4 4"/>',
    flecha: '<path d="M4 12h16"/><path d="M14 6l6 6-6 6"/>',
    ra: '<path d="M12 7l5 2.8v5.4L12 18l-5-2.8V9.8z"/><path d="M7 9.8l5 2.7 5-2.7M12 12.5V18"/><path d="M3 7V4a1 1 0 0 1 1-1h3M17 3h3a1 1 0 0 1 1 1v3M21 17v3a1 1 0 0 1-1 1h-3M7 21H4a1 1 0 0 1-1-1v-3"/>',
    contraste: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>'
  };
  const ic = n => `<svg class="icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[n]}</svg>`;

  // Estado
  const params = new URLSearchParams(location.search);
  const mesaQR = (params.get("mesa") || "04").replace(/[^0-9A-Za-z]/g, "").slice(0, 4) || "04";
  // La cuenta acompaña al cliente: si ya pidió y escanea otra mesa, se le pregunta si se cambió.
  let cuenta = C.propia() || C.abrir(mesaQR);
  let mesaNueva = cuenta.pedidos.length && cuenta.mesa !== mesaQR ? mesaQR : null;
  let mesa = cuenta.pedidos.length ? cuenta.mesa : mesaQR;
  const guardado = JSON.parse(localStorage.getItem("mesa360-preferencias") || "{}");
  const estado = {
    modo: guardado.modo || "estandar",
    contraste: !!guardado.contraste,
    filtros: new Set(),
    pedido: JSON.parse(localStorage.getItem("mesa360-carrito-" + cuenta.id) || "{}"),
    hablando: null,
    mudado: false,
    conOtros: false
  };

  const dinero = n => new Intl.NumberFormat("es-EC", { style: "currency", currency: "USD" }).format(n);
  const dineroVoz = n => { const d = Math.floor(n), c = Math.round((n - d) * 100); return `${d} dólares` + (c ? ` con ${c} centavos` : ""); };
  const plato = id => D.platos.find(p => p.id === id);
  const items = () => Object.entries(estado.pedido).filter(([id, q]) => q > 0 && plato(id));
  const total = () => items().reduce((s, [id, q]) => s + plato(id).precio * q, 0);
  const cantidad = () => items().reduce((s, [, q]) => s + q, 0);

  function guardarPreferencias() {
    localStorage.setItem("mesa360-preferencias", JSON.stringify({ modo: estado.modo, contraste: estado.contraste }));
  }
  function guardarPedido() { localStorage.setItem("mesa360-carrito-" + cuenta.id, JSON.stringify(estado.pedido)); }
  function aplicarModo() {
    raiz.dataset.lectura = estado.modo === "estandar" ? "estandar" : "grande";
    raiz.dataset.tema = estado.contraste ? "contraste" : "estandar";
  }

  // Avisos breves
  let tAviso;
  function avisar(texto) {
    const a = document.getElementById("aviso");
    a.textContent = texto; a.classList.add("visible");
    clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("visible"), 2200);
  }

  // Lectura en voz alta (Web Speech API del navegador)
  function hablar(texto, id) {
    if (!("speechSynthesis" in window)) { avisar("Tu navegador no permite leer en voz alta."); return; }
    speechSynthesis.cancel();
    if (estado.hablando === id) { estado.hablando = null; pintar(); return; }
    const u = new SpeechSynthesisUtterance(texto);
    const voces = speechSynthesis.getVoices();
    u.voice = voces.find(v => v.lang === "es-EC") || voces.find(v => v.lang === "es-US") || voces.find(v => v.lang.startsWith("es")) || null;
    u.lang = (u.voice && u.voice.lang) || "es-ES";
    u.rate = estado.modo === "estandar" ? 1 : 0.85;
    u.onend = u.onerror = () => { estado.hablando = null; pintar(); };
    estado.hablando = id;
    speechSynthesis.speak(u);
    pintar();
  }
  const textoPlato = p => `${p.nombre}. ${estado.modo === "facil" ? p.facil : p.descripcion} ` +
    (p.etiquetas.length ? "Contiene o es: " + p.etiquetas.map(e => D.etiquetas[e].texto).join(", ") + ". " : "") +
    `Precio: ${dineroVoz(p.precio)}.` + (D.alergenosConfirmados ? "" : " Si tienes alergias, consulta al mesero.");

  // Navegación por hash, para que funcione el botón Atrás del teléfono
  const vista = () => mesaNueva ? "cambio" : (location.hash.replace("#", "") || "bienvenida");
  function ir(v) { if (vista() === v) pintar(); else location.hash = v; }
  window.addEventListener("hashchange", () => { speechSynthesis && speechSynthesis.cancel(); estado.hablando = null; pintar(); window.scrollTo(0, 0); });

  // Componentes
  const selector = () => `
    <div class="selector" role="radiogroup" aria-label="Modo de lectura">
      ${[["estandar", "Estándar", "letra"], ["grande", "Letra grande", "letra"], ["facil", "Lectura fácil", "facil"]].map(([id, t, i]) =>
        `<button role="radio" aria-checked="${estado.modo === id}" data-modo="${id}">${estado.modo === id ? ic("check") : ic(i)}<span>${t}</span></button>`).join("")}
    </div>`;
  const botonContraste = () => `<button class="boton secundario" data-accion="contraste" aria-pressed="${estado.contraste}">${ic("contraste")}Alto contraste</button>`;
  const barraSuperior = () => `
    <header class="barra-superior">
      <div class="titulo"><span class="marca">MESA360</span><h3>${D.restaurante}</h3><span class="nota">Mesa ${mesa}</span></div>
      <button class="boton alerta" data-accion="mesero" aria-label="Llamar al mesero a la mesa ${mesa}">${ic("mesero")}Mesero</button>
    </header>`;
  const etiquetas = p => `<div class="etiquetas">${p.etiquetas.map(e => `<span class="etiqueta">${ic(D.etiquetas[e].icono)}${D.etiquetas[e].texto}</span>`).join("")}</div>`;
  const control = p => {
    const q = estado.pedido[p.id] || 0;
    if (!q) return `<button class="boton ${estado.modo === "facil" ? "ancho" : ""}" data-agregar="${p.id}">${ic("pedido")}Agregar</button>`;
    return `<span class="cantidad" aria-label="${q} en tu pedido">
      <button class="boton secundario icono-solo" data-quitar="${p.id}" aria-label="Quitar uno de ${p.nombre}">${ic("menos")}</button>
      <strong aria-live="polite">${q}</strong>
      <button class="boton icono-solo" data-agregar="${p.id}" aria-label="Agregar otro ${p.nombre}">${ic("mas")}</button></span>`;
  };
  const tarjeta = p => {
    const facil = estado.modo === "facil";
    const hablandoEste = estado.hablando === p.id;
    const escuchar = `<button class="boton secundario ${facil ? "ancho" : ""}" data-escuchar="${p.id}" aria-pressed="${hablandoEste}">${ic(hablandoEste ? "detener" : "escuchar")}${hablandoEste ? "Detener" : "Escuchar"}</button>`;
    return `<article class="tarjeta ${facil ? "facil" : ""}" aria-label="${p.nombre}, ${dinero(p.precio)}">
      <div class="foto" aria-hidden="true">${p.foto ? `<img src="${p.foto}" alt="" loading="lazy">` : p.emoji}</div>
      <div class="cuerpo">
        ${facil ? `<h2>${p.nombre}</h2><p>${p.facil}</p>` : `<h3>${p.nombre}</h3><p class="secundario">${p.descripcion}</p>`}
        ${etiquetas(p)}
        ${p.ra ? `<a class="boton secundario ancho" href="plato-ra.html?plato=${p.id}&mesa=${mesa}">${ic("ra")}Ver en mi mesa</a>` : ""}
        <div class="pie"><span class="precio">${dinero(p.precio)}</span>${escuchar}${control(p)}</div>
      </div></article>`;
  };
  const avisoAlergias = () => `<p class="caja"><strong>¿Tienes alergias o una dieta especial?</strong> Esta carta todavía no indica alérgenos. Consulta al mesero antes de pedir.</p>`;
  const guarniciones = () => `<section class="caja" aria-label="Guarniciones"><h3>Escoge tu guarnición</h3>
    <ul style="margin:0;padding-left:1.2em">${D.guarniciones.map(g => `<li>${g}</li>`).join("")}</ul>
    <p class="nota">Dile al mesero cuál prefieres, o señálala en esta lista.</p></section>`;
  const ejemploRA = () => D.ejemplosRA.map(p => `<section class="caja" aria-label="Ejemplo de realidad aumentada"><h3>Prueba la realidad aumentada</h3>
    <p class="secundario">Ejemplo con ${p.nombre.toLowerCase()}. No es parte de la carta de ${D.restaurante}.</p>
    <a class="boton secundario ancho" href="plato-ra.html?plato=${p.id}&mesa=${mesa}">${ic("ra")}Ver en mi mesa</a></section>`).join("");
  const barraPedido = () => cantidad() ? `
    <footer class="barra-pedido">
      <div><span class="nota">${cantidad()} ${cantidad() === 1 ? "plato" : "platos"}</span><h2>${dinero(total())}</h2></div>
      <a class="boton" href="#pedido">${ic("pedido")}Ver pedido</a>
    </footer>` : "";

  // Cambio de mesa
  const otrosEnMesa = () => C.situacion().cuentas.filter(c => c.abierta && c.id !== cuenta.id && c.mesa === mesa && c.pedidos.length);
  const textoRuta = () => cuenta.ruta.length > 1 ? `Antes: Mesa ${cuenta.ruta[cuenta.ruta.length - 2]}` : "";
  const franjaPedido = () => {
    if (!cuenta.pedidos.length) return "";
    const p = cuenta.pedidos[cuenta.pedidos.length - 1];
    return `<div class="caja"><div class="fila"><div><strong>Pedido ${p.codigo}</strong><p class="nota">${p.estado} · Mesa ${mesa}</p></div>
      <a class="boton secundario" href="#confirmado">Ver</a></div></div>`;
  };
  function ponerMesa(m) {
    mesa = m;
    const u = new URL(location.href); u.searchParams.set("mesa", m);
    history.replaceState(null, "", u);   // al recargar no se vuelve a preguntar
  }
  function mudarse(a) {
    const otros = estado.conOtros ? otrosEnMesa() : [];
    mesaNueva = null; estado.conOtros = false; estado.mudado = true;
    ponerMesa(a);
    [cuenta, ...otros].forEach(c => C.mudar(c.id, a, "cliente"));
    ir("confirmado"); window.scrollTo(0, 0);
  }

  // Vistas
  const vistas = {
    bienvenida: () => `
      <main id="principal" class="pantalla"><div class="contenido centrado">
        <div class="marca-grande">MESA360</div>
        <p class="acento">Menús digitales inteligentes.</p>
        <div class="caja" style="text-align:left"><h3>Bienvenido a ${D.restaurante}</h3><p class="secundario">Estás en la Mesa ${mesa}</p></div>
        <h1>¿Cómo prefieres ver el menú?</h1>
        ${selector()}
        <div class="opciones-extra" style="justify-content:center">${botonContraste()}</div>
        <p class="nota">Puedes cambiarlo cuando quieras desde la parte superior del menú.</p>
        <a class="boton ancho" href="#menu">${ic("check")}Ver el menú</a>
        <button class="boton secundario ancho" data-escuchar="intro" aria-pressed="${estado.hablando === "intro"}">${ic(estado.hablando === "intro" ? "detener" : "escuchar")}Escuchar instrucciones</button>
      </div><p class="pie-legal">Prototipo académico · Precios tomados de una foto de la carta, por confirmar</p></main>`,

    menu: () => {
      const visibles = D.platos.filter(p => [...estado.filtros].every(f => D.filtros.find(x => x.id === f).prueba(p)));
      return `<div class="pantalla">${barraSuperior()}
        <main id="principal" class="contenido">
          ${selector()}
          <div class="opciones-extra">${botonContraste()}</div>
          ${franjaPedido()}
          ${D.alergenosConfirmados ? "" : avisoAlergias()}
          ${D.alergenosConfirmados && estado.modo !== "facil" ? `<div class="filtros" role="group" aria-label="Filtrar por dieta">
            ${D.filtros.map(f => `<button class="chip" data-filtro="${f.id}" aria-pressed="${estado.filtros.has(f.id)}">${ic(f.icono)}${f.texto}</button>`).join("")}
          </div>` : ""}
          ${D.categorias.map(c => { const ps = visibles.filter(p => p.cat === c.id); return ps.length ? `<section aria-label="${c.nombre}" style="display:flex;flex-direction:column;gap:var(--espacio-md)"><h2>${c.nombre}</h2>${ps.map(tarjeta).join("")}</section>` : ""; }).join("")}
          ${guarniciones()}
          ${ejemploRA()}
          ${visibles.length ? "" : `<p class="caja">No hay platos con esos filtros. Quita alguno para ver más opciones.</p>`}
        </main>${barraPedido()}</div>`;
    },

    pedido: () => `<div class="pantalla">${barraSuperior()}
      <main id="principal" class="contenido">
        <a class="boton secundario" href="#menu">${ic("atras")}Seguir viendo el menú</a>
        <h1>Tu pedido</h1>
        ${items().length ? `<div class="caja">
          ${items().map(([id, q]) => { const p = plato(id); return `<div class="fila"><div><strong>${p.nombre}</strong><p class="nota">${dinero(p.precio)} cada uno</p></div>${control(p)}</div>`; }).join("")}
          <div class="fila"><h3>Total</h3><h3>${dinero(total())}</h3></div>
        </div>
        <button class="boton secundario ancho" data-escuchar="resumen" aria-pressed="${estado.hablando === "resumen"}">${ic("escuchar")}Escuchar mi pedido</button>
        <button class="boton ancho" data-accion="confirmar">${ic("check")}Enviar a la cocina</button>
        <p class="nota">El pago se hace en caja al final. Este prototipo no cobra.</p>`
        : `<p class="caja">Tu pedido está vacío.</p>`}
      </main></div>`,

    confirmado: () => {
      const ps = [...cuenta.pedidos].reverse();
      if (!ps.length) return vistas.pedido();
      const servido = ps.every(p => p.estado === "Entregado");
      return `<div class="pantalla">${barraSuperior()}
      <main id="principal" class="contenido centrado">
        <div class="exito">${ic(estado.mudado ? "cambio" : "check")}</div>
        <h1>${estado.mudado ? `¡Listo! Ahora estás en la Mesa ${mesa}` : servido ? "Tu cuenta" : "¡Pedido enviado a la cocina!"}</h1>
        <p class="secundario">${servido ? `Tu cuenta está en la Mesa ${mesa}.` : estado.mudado ? "Tu pedido y tu cuenta se vinieron contigo. No tienes que volver a pedir." : `Te lo llevamos a la Mesa ${mesa} en unos 20 minutos.`}</p>
        ${C.porEnviar() ? `<p class="caja" role="status"><strong>Avisando a la cocina…</strong> Si no tienes internet, dile al mesero.</p>` : ""}
        ${textoRuta() ? `<p class="nota">${textoRuta()}</p>` : ""}
        ${ps.map(p => `<div class="caja" style="text-align:left"><div class="fila"><h3>Pedido ${p.codigo}</h3><strong class="acento">${p.estado}</strong></div>
          ${p.items.map(i => `<div class="fila"><span>${i.q} × ${i.nombre}</span><span>${dinero(i.subtotal)}</span></div>`).join("")}</div>`).join("")}
        <div class="caja"><div class="fila"><h3>Total de tu cuenta</h3><h3>${dinero(ps.reduce((t, p) => t + p.total, 0))}</h3></div></div>
        <a class="boton secundario ancho" href="#mesas">${ic("cambio")}Me cambié de mesa</a>
        <a class="boton ancho" href="#menu">${ic("atras")}Volver al menú</a>
      </main></div>`;
    },

    // Escaneó el QR de otra mesa con un pedido abierto
    cambio: () => {
      const otros = otrosEnMesa().length, facil = estado.modo === "facil";
      return `<main id="principal" class="pantalla"><div class="contenido centrado">
        <h1>¿Te cambiaste de mesa?</h1>
        <div class="ruta" role="img" aria-label="De la Mesa ${mesa} a la Mesa ${mesaNueva}"><span>${mesa}</span>${ic("flecha")}<span class="nueva">${mesaNueva}</span></div>
        <p>${facil ? `Tu comida irá a la Mesa ${mesaNueva}.` : `Tu pedido está en la Mesa ${mesa} y acabas de escanear la Mesa ${mesaNueva}. Si te cambiaste, tu pedido y tu cuenta se van contigo.`}</p>
        ${otros ? `<button class="boton secundario ancho" data-accion="con-otros" role="checkbox" aria-checked="${estado.conOtros}">${ic(estado.conOtros ? "check" : "mas")}${otros === 1 ? "Mover también el otro pedido" : `Mover también los otros ${otros} pedidos`} de la Mesa ${mesa}</button>` : ""}
        <button class="boton ancho" data-mudar="${mesaNueva}">${ic("check")}Sí, me cambié a la Mesa ${mesaNueva}</button>
        <button class="boton secundario ancho" data-accion="quedarse">No, sigo en la Mesa ${mesa}</button>
        <button class="boton secundario ancho" data-escuchar="cambio" aria-pressed="${estado.hablando === "cambio"}">${ic(estado.hablando === "cambio" ? "detener" : "escuchar")}Escuchar</button>
        <button class="enlace" data-accion="cuenta-nueva">Es otra visita: empezar una cuenta nueva</button>
      </div></main>`;
    },

    // Lo mismo sin escanear, para quien no puede usar la cámara
    mesas: () => `<div class="pantalla">${barraSuperior()}
      <main id="principal" class="contenido">
        <h1>¿A qué mesa te cambiaste?</h1>
        <p class="secundario">Mira el número de tu mesa nueva y tócalo aquí. También puedes escanear su QR.</p>
        <div class="mesas">${D.mesas.filter(m => m !== mesa).map(m => `<button class="boton secundario" data-elegir="${m}">Mesa ${m}</button>`).join("")}</div>
        <a class="boton ancho" href="#confirmado">${ic("atras")}Sigo en la Mesa ${mesa}</a>
      </main></div>`,

    mesero: () => `<main id="principal" class="pantalla pantalla-alerta"><div class="contenido centrado" style="gap:var(--espacio-lg)">
        ${ic("mesero")}
        <h1>El mesero viene a tu mesa</h1>
        <div class="grande">MESA ${mesa}</div>
        <p>Muestra esta pantalla al personal. No necesitas hablar.</p>
        <button class="boton secundario ancho" data-accion="cancelar-mesero">Cancelar llamado</button>
        <a class="boton ancho" href="#menu" style="background:var(--color-bg-superficie);color:var(--color-texto-principal)">${ic("atras")}Volver al menú</a>
      </div></main>`
  };

  function pintar() {
    aplicarModo();
    const v = vistas[vista()] ? vista() : "bienvenida";
    app.innerHTML = vistas[v]();
    document.title = "MESA360 · " + ({ bienvenida: "Bienvenida", menu: "Menú", pedido: "Tu pedido", confirmado: "Tu cuenta", cambio: "Cambio de mesa", mesas: "Cambio de mesa", mesero: "Mesero en camino" }[v]);
  }

  app.addEventListener("click", e => {
    const b = e.target.closest("button, a"); if (!b) return;
    const d = b.dataset;
    if (d.modo) { estado.modo = d.modo; guardarPreferencias(); pintar(); avisar("Modo " + b.textContent.trim()); return; }
    if (d.filtro) { estado.filtros.has(d.filtro) ? estado.filtros.delete(d.filtro) : estado.filtros.add(d.filtro); pintar(); return; }
    if (d.agregar) { estado.pedido[d.agregar] = (estado.pedido[d.agregar] || 0) + 1; guardarPedido(); pintar(); avisar(plato(d.agregar).nombre + " agregado"); return; }
    if (d.quitar) { estado.pedido[d.quitar] = Math.max(0, (estado.pedido[d.quitar] || 0) - 1); guardarPedido(); pintar(); return; }
    if (d.escuchar) {
      let t;
      if (d.escuchar === "intro") t = `Bienvenido a ${D.restaurante}. Estás en la mesa ${mesa}. Elige cómo ver el menú: Estándar, Letra grande o Lectura fácil. En cada plato hay un botón Escuchar. Con el botón Mesero puedes llamar al personal sin hablar.`;
      else if (d.escuchar === "cambio") t = `¿Te cambiaste de mesa? Tu pedido está en la mesa ${mesa} y escaneaste la mesa ${mesaNueva}. Si te cambiaste, toca el botón Sí. Tu comida irá a la mesa ${mesaNueva} y no tienes que volver a pedir.`;
      else if (d.escuchar === "resumen") t = "Tu pedido: " + items().map(([id, q]) => `${q} ${plato(id).nombre}`).join(", ") + `. Total: ${dineroVoz(total())}.`;
      else t = textoPlato(plato(d.escuchar));
      hablar(t, d.escuchar); return;
    }
    if (d.accion === "contraste") { estado.contraste = !estado.contraste; guardarPreferencias(); pintar(); return; }
    if (d.mudar) { mudarse(d.mudar); return; }
    if (d.elegir) { mesaNueva = d.elegir; pintar(); window.scrollTo(0, 0); return; }
    if (d.accion === "con-otros") { estado.conOtros = !estado.conOtros; pintar(); return; }
    if (d.accion === "quedarse") { mesaNueva = null; estado.conOtros = false; ponerMesa(mesa); ir("menu"); avisar("Sigues en la Mesa " + mesa); return; }
    if (d.accion === "cuenta-nueva") { const m = mesaNueva; mesaNueva = null; cuenta = C.abrir(m); estado.pedido = {}; estado.mudado = false; ponerMesa(m); ir("bienvenida"); return; }
    if (d.accion === "mesero") { C.llamar(cuenta.id, mesa, estado.modo); ir("mesero"); return; }
    if (d.accion === "cancelar-mesero") { C.situacion().llamados.filter(l => l.cuenta.id === cuenta.id).forEach(l => C.atender(l.id)); ir("menu"); avisar("Llamado cancelado"); return; }
    if (d.accion === "confirmar") {
      if (!C.propia()) cuenta = C.abrir(mesa);   // la cuenta anterior ya se cobró
      C.pedir(cuenta.id, mesa, estado.modo, items().map(([id, q]) => ({ id, q })));
      C.escuchar();
      estado.pedido = {}; estado.mudado = false; guardarPedido(); ir("confirmado");
    }
  });

  // Cambió algo en la cocina, en otro celular o en otra pestaña
  const resumen = c => c.mesa + c.pedidos.map(p => p.codigo + p.estado).join();
  C.alCambiar(() => {
    const antes = cuenta, c = C.propia();
    if (!c || c.id !== cuenta.id) {
      if (cuenta.pedidos.length) { cuenta = C.abrir(mesa); mesaNueva = null; estado.mudado = false; guardarPedido(); avisar("Tu cuenta se cerró. ¡Gracias por venir!"); if (["confirmado", "mesas"].includes(vista())) ir("menu"); else pintar(); }
      return;
    }
    cuenta = c;
    if (c.pedidos.length && c.mesa !== mesa) {
      if (mesaNueva === c.mesa) mesaNueva = null;
      ponerMesa(c.mesa); avisar("Tu pedido ahora va a la Mesa " + c.mesa);
    }
    if (resumen(antes) !== resumen(c) || vista() === "confirmado") pintar();
  });
  if (cuenta.pedidos.length) C.escuchar();

  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => {};
  pintar();
})();
