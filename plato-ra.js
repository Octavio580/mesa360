/* MESA360 · Plato en 3D y realidad aumentada. Los datos salen del campo "ra" de cada plato en datos.js */
(function () {
  "use strict";
  const D = window.MESA360, app = document.getElementById("app"), raiz = document.documentElement;
  const params = new URLSearchParams(location.search);
  const mesa = (params.get("mesa") || "04").replace(/[^0-9A-Za-z]/g, "").slice(0, 4) || "04";
  const conRA = [...D.platos, ...D.ejemplosRA].filter(x => x.ra);
  const p = conRA.find(x => x.id === params.get("plato")) || conRA[0];

  // Mismas preferencias de lectura que eligió en el menú
  let pref = {};
  try { pref = JSON.parse(localStorage.getItem("mesa360-preferencias") || "{}"); } catch (e) { /* sin preferencias guardadas */ }
  raiz.dataset.lectura = !pref.modo || pref.modo === "estandar" ? "estandar" : "grande";
  raiz.dataset.tema = pref.contraste ? "contraste" : "estandar";

  const icono = d => `<svg class="icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ATRAS = '<path d="M15 5l-7 7 7 7"/>';
  const RA = '<path d="M12 7l5 2.8v5.4L12 18l-5-2.8V9.8z"/><path d="M7 9.8l5 2.7 5-2.7M12 12.5V18"/><path d="M3 7V4a1 1 0 0 1 1-1h3M17 3h3a1 1 0 0 1 1 1v3M21 17v3a1 1 0 0 1-1 1h-3M7 21H4a1 1 0 0 1-1-1v-3"/>';
  const alergeno = x => x.alergeno ? `Alérgeno: ${x.alergeno}` : "";

  app.innerHTML = `
    <div class="pantalla">
      <header class="barra-superior">
        <div class="titulo"><span class="nota">${D.platos.includes(p) ? D.restaurante : "Ejemplo, no es de la carta"} · Mesa ${mesa}</span><h1 style="font-size:var(--texto-h3)">${p.nombre}</h1></div>
        <a class="boton secundario" href="index.html?mesa=${mesa}#menu">${icono(ATRAS)}Menú</a>
      </header>
      <model-viewer src="${p.ra.modelo}" poster="${p.foto}" alt="Modelo 3D de ${p.nombre}. ${p.descripcion}"
        ar ar-modes="webxr scene-viewer quick-look" ar-scale="fixed" ar-placement="floor" xr-environment
        camera-controls touch-action="pan-y" camera-orbit="15deg 48deg auto" max-camera-orbit="auto 88deg auto"
        environment-image="neutral" tone-mapping="commerce" shadow-intensity="1" interaction-prompt="none">
        ${p.ra.partes.map((x, i) => `<button class="punto" slot="hotspot-${i + 1}" data-parte="${i}" data-position="${x.punto.map(n => n + "m").join(" ")}" data-normal="0m 1m 0m" data-visibility-attribute="visible" aria-pressed="false" aria-label="${x.nombre}">${i + 1}</button>`).join("")}
        <button class="boton boton-ra" slot="ar-button">${icono(RA)}Ver en mi mesa</button>
        <p class="guia-ra" role="status"></p>
      </model-viewer>
      <main id="principal" class="contenido">
        <p id="ayuda" class="secundario" role="status">Gira el plato con el dedo y toca un número para saber qué es.</p>
        <h2 id="ingredientes" tabindex="-1">Qué trae</h2>
        <ol class="partes">
          ${p.ra.partes.map((x, i) => `<li><button class="parte" data-parte="${i}" aria-pressed="false"><span class="num">${i + 1}</span><span class="detalle"><strong>${x.nombre}</strong><span>${x.texto}</span>${x.alergeno ? `<span class="alergeno">${alergeno(x)}</span>` : ""}</span></button></li>`).join("")}
        </ol>
        <p class="nota">${p.ra.medida} Es un modelo 3D referencial, así que el plato real puede variar. Si tienes una alergia, confírmala con el mesero.</p>
      </main>
    </div>`;

  const visor = app.querySelector("model-viewer"), guia = app.querySelector(".guia-ra"), ayuda = document.getElementById("ayuda");

  function hablar(texto) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto), voces = speechSynthesis.getVoices();
    u.voice = voces.find(v => v.lang === "es-EC") || voces.find(v => v.lang === "es-US") || voces.find(v => v.lang.startsWith("es")) || null;
    u.lang = (u.voice && u.voice.lang) || "es-ES";
    u.rate = raiz.dataset.lectura === "estandar" ? 1 : 0.85;
    speechSynthesis.speak(u);
  }

  app.addEventListener("click", e => {
    const b = e.target.closest("[data-parte]"); if (!b) return;
    const x = p.ra.partes[b.dataset.parte], texto = [x.nombre, x.texto.replace(/\.$/, ""), alergeno(x)].filter(Boolean).join(". ") + ".";
    app.querySelectorAll("[data-parte]").forEach(o => o.setAttribute("aria-pressed", o.dataset.parte === b.dataset.parte));
    guia.textContent = texto;
    hablar(texto);
  });
  // Tocar un número dentro de la RA no debe mover el plato
  visor.addEventListener("beforexrselect", e => { if (e.target.closest(".punto, .guia-ra")) e.preventDefault(); });

  visor.addEventListener("load", () => {
    if (!visor.canActivateAR) ayuda.textContent = "Este equipo no permite ponerlo sobre la mesa, pero puedes girar el plato y tocar un número para saber qué es.";
  });
  visor.addEventListener("error", () => { ayuda.textContent = "No se pudo cargar el plato en 3D. Revisa tu conexión y vuelve a intentar."; });
  visor.addEventListener("ar-status", e => {
    const s = e.detail.status;
    if (s === "session-started") guia.textContent = "Apunta a la mesa y mueve el celular despacio hasta que aparezca el plato.";
    if (s === "object-placed") guia.textContent = "Muévete alrededor del plato. Toca un número para saber qué es.";
    if (s === "failed") ayuda.textContent = "No se pudo abrir la cámara. Revisa el permiso de cámara del navegador y vuelve a intentar.";
  });
  window.addEventListener("pagehide", () => "speechSynthesis" in window && speechSynthesis.cancel());
  document.title = `MESA360 · ${p.nombre} en mi mesa`;
})();
