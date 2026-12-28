/* MESA360 · Cuentas: el pedido pertenece a la cuenta del cliente, no a la mesa.
   Todo lo que pasa se guarda como una lista de sucesos (pedido, mudanza, estado...).
   El menú y el panel calculan la situación actual leyendo esa lista en orden.
   Si datos.js trae la dirección de una base de Firebase, los sucesos viajan entre celulares;
   si no, funcionan solo dentro del mismo navegador. */
window.Cuentas = (function () {
  "use strict";
  const D = window.MESA360;
  const K_SUCESOS = "mesa360-sucesos", K_CUENTA = "mesa360-cuenta", K_PENDIENTES = "mesa360-por-enviar";
  const HORAS_CUENTA = 6;
  const ESTADOS = ["Recibido", "Preparando", "Listo para servir", "Entregado"];
  const base = (D.baseDatos || "").replace(/\/+$/, "");

  const leer = (k, defecto) => { try { return JSON.parse(localStorage.getItem(k)) || defecto; } catch { return defecto; } };
  const guardar = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const nuevoId = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, "0")).join("");
  const dia = () => { const f = new Date(); return [f.getFullYear(), f.getMonth() + 1, f.getDate()].map(n => String(n).padStart(2, "0")).join("-"); };

  // Lo que llega de la red se revisa antes de usarlo: nada fuera de este formato entra a la pantalla.
  const esId = v => typeof v === "string" && /^[a-f0-9]{16}$/.test(v);
  const esMesa = v => typeof v === "string" && /^[0-9A-Za-z]{1,4}$/.test(v);
  const esModo = v => ["estandar", "grande", "facil"].includes(v);
  const REGLAS = {
    pedido: s => esId(s.cuenta) && esMesa(s.mesa) && esModo(s.modo) && /^B-\d{3}$/.test(s.codigo) && Array.isArray(s.items) && s.items.length > 0 &&
      s.items.every(i => i && D.platos.some(p => p.id === i.id) && Number.isInteger(i.q) && i.q > 0 && i.q < 100),
    mudanza: s => esId(s.cuenta) && esMesa(s.de) && esMesa(s.a) && ["cliente", "mesero"].includes(s.por),
    estado: s => esId(s.pedido) && ESTADOS.includes(s.estado),
    visto: s => esId(s.mudanza),
    cobro: s => esId(s.cuenta),
    llamado: s => esId(s.cuenta) && esMesa(s.mesa) && esModo(s.modo),
    atendido: s => esId(s.llamado),
    borrado: s => Array.isArray(s.cuentas) && s.cuentas.every(esId)
  };
  const valido = s => !!s && esId(s.id) && Number.isFinite(s.hora) && Object.hasOwn(REGLAS, s.tipo) && REGLAS[s.tipo](s);

  // De la lista de sucesos a la situación actual
  function calcular(sucesos) {
    const cuentas = new Map(), pedidos = new Map(), mudanzas = new Map(), llamados = new Map();
    const orden = [...sucesos].sort((a, b) => a.hora - b.hora || (a.id < b.id ? -1 : 1));
    const cuenta = (id, mesa) => {
      if (!cuentas.has(id)) cuentas.set(id, { id, mesa, ruta: [mesa], pedidos: [], abierta: true, ultima: 0 });
      return cuentas.get(id);
    };
    for (const s of orden) {
      if (s.tipo === "pedido") {
        const c = cuenta(s.cuenta, s.mesa);
        const items = s.items.map(i => { const p = D.platos.find(x => x.id === i.id); return { q: i.q, nombre: p.nombre, subtotal: p.precio * i.q }; });
        const p = { id: s.id, codigo: s.codigo, hora: s.hora, modo: s.modo, items, total: items.reduce((t, i) => t + i.subtotal, 0), estado: ESTADOS[0], cuenta: c };
        pedidos.set(p.id, p); c.pedidos.push(p);
      } else if (s.tipo === "llamado") {
        llamados.set(s.id, { id: s.id, hora: s.hora, modo: s.modo, cuenta: cuenta(s.cuenta, s.mesa) });
      } else if (s.tipo === "mudanza") {
        const c = cuenta(s.cuenta, s.de);
        if (c.mesa === s.a) continue;
        mudanzas.set(s.id, { id: s.id, hora: s.hora, de: c.mesa, a: s.a, por: s.por, cuenta: c, vista: false });
        c.mesa = s.a; c.ruta.push(s.a);
      } else continue;
      cuenta(s.cuenta).ultima = s.hora;
    }
    // Estos no dependen del reloj de cada celular: un pedido solo avanza, nunca retrocede.
    for (const s of orden) {
      if (s.tipo === "estado" && pedidos.has(s.pedido)) {
        const p = pedidos.get(s.pedido);
        if (ESTADOS.indexOf(s.estado) > ESTADOS.indexOf(p.estado)) p.estado = s.estado;
      }
      if (s.tipo === "visto" && mudanzas.has(s.mudanza)) mudanzas.get(s.mudanza).vista = true;
      if (s.tipo === "atendido") llamados.delete(s.llamado);
      if (s.tipo === "cobro" && cuentas.has(s.cuenta)) cuentas.get(s.cuenta).abierta = false;
      if (s.tipo === "borrado") s.cuentas.forEach(id => cuentas.has(id) && Object.assign(cuentas.get(id), { abierta: false, borrada: true }));
    }
    const viva = x => !x.cuenta.borrada;
    return {
      cuentas: [...cuentas.values()].filter(c => !c.borrada),
      pedidos: [...pedidos.values()].filter(viva),
      mudanzas: [...mudanzas.values()].filter(m => viva(m) && m.cuenta.abierta),
      llamados: [...llamados.values()].filter(l => viva(l) && l.cuenta.abierta)
    };
  }

  const oyentes = [];
  let sucesos = leer(K_SUCESOS, []).filter(valido);
  let actual = calcular(sucesos);
  const avisarCambio = () => { actual = calcular(sucesos); oyentes.forEach(f => f()); };

  function incorporar(lista) {
    const conocidos = new Set(sucesos.map(s => s.id));
    const nuevos = lista.filter(s => valido(s) && !conocidos.has(s.id));
    if (!nuevos.length) return;
    const limite = Date.now() - 24 * 3600e3;
    sucesos = sucesos.concat(nuevos).filter(s => s.hora > limite);
    guardar(K_SUCESOS, sucesos);
    avisarCambio();
  }
  function registrar(tipo, datos) {
    // La hora nunca queda antes del último suceso de esa cuenta, aunque los relojes no coincidan.
    const c = actual.cuentas.find(x => x.id === datos.cuenta);
    const s = { id: nuevoId(), tipo, hora: Math.max(Date.now(), c ? c.ultima + 1 : 0), ...datos };
    if (base) guardar(K_PENDIENTES, leer(K_PENDIENTES, []).concat({ dia: dia(), s }));
    incorporar([s]);
    enviar();
    return s.id;
  }
  // Otra pestaña del mismo navegador guardó algo
  window.addEventListener("storage", e => { if (e.key === K_SUCESOS || e.key === null) { sucesos = leer(K_SUCESOS, []).filter(valido); avisarCambio(); } });

  /* Conexión entre celulares (API REST de Firebase Realtime Database) */
  let conexion = base ? "conectando" : "local", fuente = null, enviando = false;
  const ponerConexion = v => { if (conexion !== v) { conexion = v; oyentes.forEach(f => f()); } };

  async function enviar() {
    if (!base || enviando) return;
    enviando = true;
    try {
      for (let cola = leer(K_PENDIENTES, []); cola.length; cola = leer(K_PENDIENTES, [])) {
        const { dia: d, s } = cola[0];
        const r = await fetch(`${base}/sucesos/${d}/${s.id}.json?print=silent`, { method: "PUT", body: JSON.stringify(s) });
        // 401: las reglas no dejan reescribir, así que un reintento de algo ya guardado también cae aquí.
        if (!r.ok && r.status !== 401) throw new Error("HTTP " + r.status);
        guardar(K_PENDIENTES, leer(K_PENDIENTES, []).filter(x => x.s.id !== s.id));
      }
    } catch { setTimeout(enviar, 5000); }
    enviando = false;
    oyentes.forEach(f => f());
  }
  function escuchar() {
    if (!base || fuente) return;
    const d = dia();
    fuente = new EventSource(`${base}/sucesos/${d}.json`);
    const recibir = e => {
      const { path, data } = JSON.parse(e.data);
      ponerConexion("en-linea");
      if (data) incorporar(path === "/" ? Object.values(data) : [data]);
    };
    fuente.addEventListener("put", recibir);
    fuente.addEventListener("patch", e => { const { data } = JSON.parse(e.data); if (data) incorporar(Object.values(data)); });
    const reabrir = () => { ponerConexion("sin-conexion"); if (fuente) fuente.close(); fuente = null; setTimeout(escuchar, 5000); };
    fuente.onerror = reabrir;
    fuente.addEventListener("cancel", reabrir);
    // Al cambiar el día se abre la lista del día nuevo
    const reloj = setInterval(() => { if (dia() !== d) { clearInterval(reloj); if (fuente) { fuente.close(); fuente = null; escuchar(); } } }, 60000);
  }
  window.addEventListener("online", enviar);
  enviar();

  /* La cuenta de este celular */
  function propia() {
    const g = leer(K_CUENTA, null);
    if (!g || !esId(g.id) || !esMesa(g.mesa)) return null;
    const c = actual.cuentas.find(x => x.id === g.id);
    const cerrada = sucesos.some(s => (s.tipo === "cobro" && s.cuenta === g.id) || (s.tipo === "borrado" && s.cuentas.includes(g.id)));
    if (cerrada || Date.now() - Math.max(g.desde, c ? c.ultima : 0) > HORAS_CUENTA * 3600e3) return null;
    return { id: g.id, mesa: c ? c.mesa : g.mesa, ruta: c ? c.ruta : [g.mesa], pedidos: c ? c.pedidos : [] };
  }
  function abrir(mesa) { guardar(K_CUENTA, { id: nuevoId(), mesa, desde: Date.now() }); return propia(); }

  return {
    ESTADOS, esMesa, propia, abrir, escuchar,
    situacion: () => actual,
    conexion: () => conexion,
    porEnviar: () => leer(K_PENDIENTES, []).length > 0,
    alCambiar: f => oyentes.push(f),
    // Mueve la cuenta con todos sus pedidos, estén en cocina, listos o ya servidos
    mudar(id, a, por) {
      const c = actual.cuentas.find(x => x.id === id);
      if (c && c.mesa !== a) registrar("mudanza", { cuenta: id, de: c.mesa, a, por });
    },
    pedir: (cuenta, mesa, modo, items) => registrar("pedido", { cuenta, mesa, modo, items, codigo: "B-" + Math.floor(100 + Math.random() * 900) }),
    llamar: (cuenta, mesa, modo) => registrar("llamado", { cuenta, mesa, modo }),
    atender: llamado => registrar("atendido", { llamado }),
    avanzar: (pedido, estado) => registrar("estado", { pedido, estado }),
    marcarVista: mudanza => registrar("visto", { mudanza }),
    cobrar: cuenta => registrar("cobro", { cuenta }),
    borrarTodo: () => registrar("borrado", { cuentas: actual.cuentas.map(c => c.id) })
  };
})();
