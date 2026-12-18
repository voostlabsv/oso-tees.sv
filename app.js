/* Oso Tees · lógica de la página.
   Normalmente no necesitas tocar este archivo: edita config.js y catalogo.js. */
{
  const T = window.TIENDA || {};
  const C = (window.COLECCIONES || []).filter(Boolean);
  const $ = (s, r = document) => r.querySelector(s);

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => {
    try { return new Intl.NumberFormat(T.idioma || "es-SV", { style: "currency", currency: T.moneda || "USD", maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2 }).format(n); }
    catch { return "$" + n; }
  };
  const sm = (src) => src.replace(/\.jpg$/i, "-sm.jpg");

  // ---------- Precios por corte y talla (config.js → cortes[].precios) ----------
  const listaCortes = T.cortes?.length ? T.cortes : [{ id: "camiseta", nombre: "Camiseta", extra: 0 }];
  const tablaDe = (corte) => corte?.precios || listaCortes.find((c) => c.id === corte?.comoPrecio)?.precios || null;
  // Sin talla elegida: el precio más bajo de ese corte.
  function precioDe(corteId, talla, m) {
    const corte = listaCortes.find((c) => c.id === corteId) || listaCortes[0];
    const tabla = tablaDe(corte);
    if (!tabla) return (m?.precio || 0) + (corte?.extra || 0);
    if (talla && tabla[talla] != null) return tabla[talla];
    return Math.min(...Object.values(tabla));
  }
  const precioDesde = (m) => Math.min(...listaCortes.map((c) => precioDe(c.id, null, m)));
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  // Índice de modelos por id
  const modelos = {};
  C.forEach((c) => (c.modelos || []).forEach((m) => (modelos[m.id] = { ...m, col: c })));
  const colPorId = Object.fromEntries(C.map((c) => [c.id, c]));

  // ---------- Textos ----------
  document.querySelectorAll("[data-t]").forEach((el) => { if (T[el.dataset.t]) el.textContent = T[el.dataset.t]; });
  $("#anio").textContent = new Date().getFullYear();
  const ig = $("#ig");
  if (T.instagram) ig.href = T.instagram; else ig.replaceWith(document.createTextNode("El Salvador"));

  // ---------- Cinta de promo ----------
  const P = T.promo || {};
  const promoOn = P.activa !== false && (P.mensajes || []).length > 0;
  const minPromo = P.minimo || 2;
  if (promoOn) {
    const grupo = () => P.mensajes.map((t) => `<span>${esc(t)}</span><i aria-hidden="true">✦</i>`).join("");
    const track = $("#promo-track");
    // Se repite hasta llenar pantallas anchas; la segunda mitad es copia para el bucle continuo.
    const mitad = `<div class="promo__grupo">${grupo()}${grupo()}</div>`;
    track.innerHTML = mitad + mitad.replace('class="promo__grupo"', 'class="promo__grupo" aria-hidden="true"');
    document.body.classList.add("has-promo");
  } else {
    $("#promo").remove();
  }

  // ---------- Vista día / noche (día por defecto) ----------
  const btnTema = $("#tema");
  const pintarTema = () => {
    const noche = document.documentElement.dataset.tema === "noche";
    btnTema.setAttribute("aria-label", noche ? "Cambiar a vista de día" : "Cambiar a vista nocturna");
    btnTema.title = noche ? "Vista de día" : "Vista nocturna";
    document.querySelector('meta[name="theme-color"]').content = noche ? "#002B0A" : "#00410F";
  };
  btnTema.onclick = () => {
    const noche = document.documentElement.dataset.tema !== "noche";
    document.documentElement.classList.add("tema-anim");
    if (noche) document.documentElement.dataset.tema = "noche"; else delete document.documentElement.dataset.tema;
    try { localStorage.setItem("osoTema", noche ? "noche" : "dia"); } catch {}
    pintarTema();
    setTimeout(() => document.documentElement.classList.remove("tema-anim"), 600);
  };
  pintarTema();

  // ---------- Patrón de marca animado ----------
  const fila = () => Array.from({ length: 6 }, () => `<span>OSO TEES</span><img src="img/marca/cabeza-mono-crema.png" alt="" width="477" height="477">`).join("");
  $("#pattern").innerHTML = [70, 90, 60, 100, 80, 75]
    .map((d) => `<div class="pattern__row" style="--d:${d}s">${fila()}${fila()}</div>`)
    .join("");

  // ---------- Intro ----------
  const intro = $("#intro");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let introDone = false;
  const endIntro = () => {
    if (introDone) return;
    introDone = true;
    intro.classList.add("is-out");
    document.body.classList.remove("is-intro");
    document.body.classList.add("is-ready");
    setTimeout(() => intro.remove(), 1000);
    try { sessionStorage.setItem("intro", "1"); } catch {}
    route();
  };
  let visto = false;
  try { visto = sessionStorage.getItem("intro") === "1"; } catch {}

  // ---------- Nav sólida al bajar ----------
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > innerHeight * 0.6);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Aparición al deslizar ----------
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealer.unobserve(e.target); } });
  }, { threshold: 0.15 });
  const observar = (root) => root.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 90}ms`; revealer.observe(el); });

  // ---------- Cuadros de colección ----------
  // Orden: primero las de T.coleccionesPrimero (en ese orden), luego las demás al azar,
  // y al final Personalizar / Próximamente.
  const primero = T.coleccionesPrimero || [];
  const azar = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const normales = C.filter((c) => !c.destacada && !c.personalizar && !c.proximamente);
  const colsOrden = [
    ...primero.map((id) => normales.find((c) => c.id === id)).filter(Boolean),
    ...azar(normales.filter((c) => !primero.includes(c.id))),
  ];
  $("#tiles").innerHTML = [...colsOrden, ...C.filter((c) => !c.destacada && (c.personalizar || c.proximamente))].map((c) => {
    if (c.personalizar) {
      return `<a class="tile tile--soon tile--custom reveal" href="#personalizar" id="tile-custom" aria-controls="personalizar" aria-expanded="false">
        <img class="sello" src="img/marca/sello-mono-crema.png" alt="" width="648" height="657">
        <div class="tile__txt"><h3>${esc(c.nombre)}</h3><p style="justify-content:center"><span>${esc(c.descripcion || "")}</span></p><span class="tile__cta">Contanos tu idea <b aria-hidden="true">↓</b></span></div>
      </a>`;
    }
    if (c.proximamente) {
      return `<div class="tile tile--soon reveal">
        <img class="sello" src="img/marca/sello-mono-crema.png" alt="" width="648" height="657">
        <div class="tile__txt"><h3>${esc(c.nombre)}</h3><p style="justify-content:center">${esc(c.descripcion || "")}</p></div>
      </div>`;
    }
    const n = (c.modelos || []).length;
    const portada = c.portada || c.modelos?.[0]?.fotos?.[0]?.src || "";
    return `<a class="tile reveal" href="#${esc(c.id)}">
      <img src="${esc(portada)}" alt="" loading="lazy">
      <div class="tile__txt"><h3>${esc(c.nombre)}</h3><p><span>${n} modelo${n === 1 ? "" : "s"}</span><span>Ver colección →</span></p></div>
    </a>`;
  }).join("");
  observar($("#tiles"));

  // ---------- Promos ----------
  $("#promos-grid").innerHTML = (T.promos || []).map((pr, i) => {
    const link = pr.coleccion ? `#${esc(pr.coleccion)}` : "";
    const tag = link ? "Ver promo →" : "Muy pronto";
    const inner = `<span class="promo-box__num">0${i + 1}</span>
      <img class="promo-box__sello" src="img/marca/cabeza-mono-crema.png" alt="" width="477" height="477" loading="lazy">
      <h3>${esc(pr.titulo)}</h3>
      ${pr.texto ? `<p>${esc(pr.texto)}</p>` : ""}
      <span class="promo-box__tag">${tag}</span>`;
    return link ? `<a class="promo-box reveal" href="${link}">${inner}</a>` : `<div class="promo-box reveal">${inner}</div>`;
  }).join("");
  if (!(T.promos || []).length) $("#promos").remove(); else observar($("#promos-grid"));

  observar($("#como-comprar"));

  // ---------- Mood navideño (colección destacada) ----------
  const mood = C.find((c) => c.destacada && (c.modelos || []).length);
  if (mood) {
    const n = mood.modelos.length;
    const fotos = mood.modelos.slice(0, 4).map((m) => sm(m.diseno || m.fotos?.[0]?.src || ""));
    $("#mood-wrap").innerHTML = `<a class="mood reveal" href="#${esc(mood.id)}">
      <div class="mood__txt">
        <img class="mood__logo" src="img/marca/apilado-mono-crema.png" alt="Oso Tees" loading="lazy">
        <h2>${esc(mood.nombre)}</h2>
        <p>${esc(mood.descripcion || "")}</p>
        <span class="mood__cta">${n} modelo${n === 1 ? "" : "s"} · Ver colección →</span>
      </div>
      <div class="mood__fotos">${fotos.map((s) => `<img src="${esc(s)}" alt="" loading="lazy">`).join("")}</div>
    </a>`;
    observar($("#mood"));
  } else $("#mood").remove();

  // ---------- Colección en ventana ----------
  const coldlg = $("#coldlg");
  let colAbierta = null;
  const bloquearScroll = () => document.documentElement.classList.toggle("no-scroll", !coldlg.hidden);
  function abrirColeccion(c) {
    if (colAbierta !== c) {
      colAbierta = c;
      $("#col-nombre").textContent = c.nombre;
      $("#col-desc").textContent = c.descripcion || "";
      $("#products").innerHTML = (c.modelos || []).map((m) => {
        const [a, b] = m.fotos || [];
        return `<a class="card" href="#${esc(m.id)}">
          <div class="card__media">
            ${a ? `<img src="${esc(sm(a.src))}" alt="${esc(m.nombre)}, ${esc(a.vista)}" loading="lazy">` : ""}
            ${b ? `<img src="${esc(sm(b.src))}" alt="${esc(m.nombre)}, ${esc(b.vista)}" loading="lazy">` : ""}
            ${b ? `<span class="card__flip">Frente / Espalda</span>` : a ? `<span class="card__flip">${esc(a.vista)}</span>` : ""}
          </div>
          <div class="card__info"><span class="card__name">${esc(m.nombre)}</span><span class="card__price">${fmt(precioDesde(m))}</span></div>
          <span class="card__cta">Elegir talla y pedir</span>
        </a>`;
      }).join("");
    }
    pintarPaquetes(c);
    $("#coldlg-body").scrollTop = 0;
    if (coldlg.hidden) {
      coldlg.hidden = false;
      requestAnimationFrame(() => coldlg.classList.add("is-open"));
      bloquearScroll();
      setTimeout(() => $("#coldlg-cerrar").focus({ preventScroll: true }), 50);
    }
  }
  function cerrarColeccion() {
    if (coldlg.hidden) return;
    coldlg.classList.remove("is-open");
    setTimeout(() => { coldlg.hidden = true; bloquearScroll(); }, reduce ? 0 : 320);
    if (colPorId[location.hash.slice(1)]) history.replaceState(null, "", "#colecciones");
  }
  $("#coldlg-cerrar").onclick = cerrarColeccion;
  $("#coldlg-fondo").onclick = cerrarColeccion;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !coldlg.hidden && !$("#sheet").open) cerrarColeccion(); });

  // ---------- Personalizar ----------
  const custom = $("#personalizar");
  const customForm = $("#custom-form");
  const numWa = String(T.whatsapp || "").replace(/\D/g, "");
  function abrirPersonalizar(scroll = true) {
    custom.classList.add("is-open");
    custom.inert = false;
    $("#tile-custom")?.setAttribute("aria-expanded", "true");
    if (scroll) setTimeout(() => custom.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), reduce ? 0 : 120);
    setTimeout(() => customForm.elements.nombre.focus({ preventScroll: true }), reduce ? 0 : 700);
  }
  function cerrarPersonalizar() {
    custom.classList.remove("is-open");
    custom.inert = true;
    $("#tile-custom")?.setAttribute("aria-expanded", "false");
    if (location.hash === "#personalizar") history.replaceState(null, "", "#colecciones");
  }
  $("#tile-custom")?.addEventListener("click", (e) => {
    e.preventDefault();
    if (custom.classList.contains("is-open")) cerrarPersonalizar();
    else { history.replaceState(null, "", "#personalizar"); abrirPersonalizar(); }
  });
  $("#custom-cerrar").onclick = cerrarPersonalizar;
  {
    const g = store.get("osoDatos") || {};
    if (g.nombre) customForm.elements.nombre.value = g.nombre;
    if (g.telefono) customForm.elements.numero.value = g.telefono;
  }
  customForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = customForm.elements;
    const d = { nombre: f.nombre.value.trim(), numero: f.numero.value.trim(), idea: f.idea.value.trim() };
    [f.nombre, f.numero, f.idea].forEach((i) => i.classList.toggle("is-bad", !i.value.trim()));
    const faltan = [];
    if (!d.nombre) faltan.push("tu nombre");
    if (!d.numero) faltan.push("tu número");
    if (!d.idea) faltan.push("tu idea");
    if (faltan.length) {
      $("#custom-error").textContent = "Falta " + faltan.join(", ").replace(/, ([^,]*)$/, " y $1") + ".";
      return;
    }
    $("#custom-error").textContent = "";
    const prev = store.get("osoDatos") || {};
    store.set("osoDatos", { ...prev, nombre: d.nombre, telefono: d.numero });
    const lineas = [
      `¡Hola ${T.marca || "Oso Tees"}! Quiero personalizar una prenda:`,
      ``,
      `*Nombre:* ${d.nombre}`,
      `*Número:* ${d.numero}`,
      `*Mi idea:* ${d.idea}`,
    ];
    location.href = `https://wa.me/${numWa}?text=${encodeURIComponent(lineas.join("\n"))}`;
  });

  // ---------- Paquetes (Mood navideño) ----------
  const packForm = $("#pack-form");
  let packSel = null;
  function pintarPaquetes(c) {
    const ps = c.paquetes || [];
    $("#packs").hidden = !ps.length;
    packForm.hidden = true;
    packSel = null;
    $("#packs").innerHTML = ps.map((p, i) => `<button type="button" class="pack" data-i="${i}">
      <span class="pack__num">${p.precio ? p.cantidad : "+6"}</span>
      <span class="pack__txt"><b>${esc(p.titulo)}</b><small>${esc(p.texto || "")}</small></span>
      <span class="pack__cta">${p.precio ? "Pedir paquete →" : "Cotizar →"}</span>
    </button>`).join("");
    $("#packs").onclick = (e) => {
      const b = e.target.closest(".pack");
      if (!b) return;
      packSel = { ...ps[+b.dataset.i], col: c };
      $("#packs").querySelectorAll(".pack").forEach((x) => x.classList.toggle("is-on", x === b));
      abrirPackForm();
    };
  }
  function abrirPackForm() {
    const p = packSel, especial = !p.precio, f = packForm.elements;
    $("#pack-titulo").textContent = especial ? "Estoy interesado en +6 camisas" : p.titulo;
    $("#pack-sub").textContent = especial
      ? "Para tu familia o negocio. Dejanos tus datos y te mandamos un precio especial por WhatsApp."
      : `Elegí ${p.cantidad} camisas de esta colección. Contanos diseños, tallas y nombres a estampar; lo confirmamos por WhatsApp.`;
    $("#pack-para").hidden = !especial;
    $("#pack-cant-l").hidden = !especial;
    $("#pack-detalle-l").textContent = especial ? "Contanos tu idea (opcional)" : "Diseños, tallas y nombres";
    $("#pack-detalle").placeholder = especial ? "Ej: camisas rojas con el nombre del negocio" : "Ej: 2 Familia verde M y L, 2 Love blanca S, Familia Rivas";
    $("#pack-btn").textContent = especial ? "Pedir precio especial" : "Pedir por WhatsApp";
    $("#pack-error").textContent = "";
    const g = store.get("osoDatos") || {};
    if (!f.nombre.value && g.nombre) f.nombre.value = g.nombre;
    if (!f.telefono.value && g.telefono) f.telefono.value = g.telefono;
    packForm.hidden = false;
    packForm.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }
  $("#pack-para").onclick = (e) => {
    const b = e.target.closest("[data-para]");
    if (b) $("#pack-para").querySelectorAll("[data-para]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  };
  $("#pack-cancelar").onclick = () => { packForm.hidden = true; $("#packs").querySelectorAll(".pack").forEach((x) => x.classList.remove("is-on")); };
  packForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const p = packSel, especial = !p.precio, f = packForm.elements;
    const d = { nombre: f.nombre.value.trim(), telefono: f.telefono.value.trim(), cantidad: f.cantidad.value.trim(), detalle: f.detalle.value.trim() };
    const req = [f.nombre, f.telefono, ...(especial ? [] : [f.detalle])];
    req.forEach((i) => i.classList.toggle("is-bad", !i.value.trim()));
    const faltan = [];
    if (!d.nombre) faltan.push("tu nombre");
    if (!d.telefono) faltan.push("tu teléfono");
    if (!especial && !d.detalle) faltan.push("los diseños y tallas");
    $("#pack-error").textContent = faltan.length ? "Falta " + faltan.join(", ").replace(/, ([^,]*)$/, " y $1") + "." : "";
    if (faltan.length) return;
    const prev = store.get("osoDatos") || {};
    store.set("osoDatos", { ...prev, nombre: d.nombre, telefono: d.telefono });
    const para = $("#pack-para [aria-pressed='true']")?.dataset.para || "";
    const lineas = especial ? [
      `¡Hola ${T.marca || "Oso Tees"}! Estoy interesado en más de 6 camisas de ${p.col.nombre}.`,
      ``,
      `*Es para:* ${para}`,
      d.cantidad ? `*Cantidad aproximada:* ${d.cantidad}` : null,
      d.detalle ? `*Idea:* ${d.detalle}` : null,
      ``,
      `*Nombre:* ${d.nombre}`,
      `*Teléfono:* ${d.telefono}`,
      ``,
      `¿Me pasan el precio especial?`,
    ] : [
      `¡Hola ${T.marca || "Oso Tees"}! Quiero el paquete *${p.titulo}* de ${p.col.nombre}.`,
      ``,
      `*Diseños, tallas y nombres:* ${d.detalle}`,
      `*Total:* ${fmt(p.precio)} (sin envío)`,
      ``,
      `*Nombre:* ${d.nombre}`,
      `*Teléfono:* ${d.telefono}`,
    ];
    location.href = `https://wa.me/${numWa}?text=${encodeURIComponent(lineas.filter((l) => l !== null).join("\n"))}`;
  });

  // ---------- Diseños (vitrina, cinta y todos) ----------
  const disenoDe = (m) => m.diseno || (m.fotos || []).find((f) => /espalda/i.test(f.vista))?.src || m.fotos?.[0]?.src || "";
  const todosDisenos = Object.values(modelos).filter((m) => disenoDe(m));
  // Orden intercalado por colección para que la cinta mezcle estilos.
  const porCol = C.map((c) => todosDisenos.filter((m) => m.col === c)).filter((l) => l.length);
  const mezcla = [];
  for (let i = 0; porCol.some((l) => l[i]); i++) porCol.forEach((l) => l[i] && mezcla.push(l[i]));

  const itemReel = (m, oculto) => `<a class="reel__item" href="#${esc(m.id)}"${oculto ? ' tabindex="-1" aria-hidden="true"' : ""}>
      <img src="${esc(sm(disenoDe(m)))}" alt="${oculto ? "" : esc(m.nombre)}" loading="lazy" width="640" height="640">
      <span>${esc(m.col.nombre)}</span>
    </a>`;
  function llenarReel(el, lista) {
    const base = lista.map((m) => itemReel(m, false)).join("");
    const copia = lista.map((m) => itemReel(m, true)).join("");
    el.innerHTML = `<div class="reel__track" style="--dur:${Math.max(40, lista.length * 4.5)}s">${base}${copia}</div>`;
  }
  llenarReel($("#reel"), mezcla);
  llenarReel($("#reel-col"), [...mezcla].reverse());

  // Todos los diseños, agrupados por colección (mismo orden que los cuadros)
  const grupos = [...C.filter((c) => c.destacada), ...colsOrden]
    .map((c) => ({ c, lista: todosDisenos.filter((m) => m.col === c) }))
    .filter((g) => g.lista.length);
  function pintarTodos() {
    $("#chips").innerHTML = grupos.map(({ c }) =>
      `<a class="chip" href="#g-${esc(c.id)}" data-g="${esc(c.id)}">${esc(c.nombre)}</a>`).join("");
    $("#todos-grid").innerHTML = grupos.map(({ c, lista }) => `<div class="todos__grupo" id="g-${esc(c.id)}">
        <div class="todos__titulo"><h3>${esc(c.nombre)}</h3><span>${lista.length} diseño${lista.length === 1 ? "" : "s"}</span></div>
        <div class="todos__grid">${lista.map((m) => `<a class="mini reveal" href="#${esc(m.id)}">
          <span class="mini__media"><img src="${esc(sm(disenoDe(m)))}" alt="" loading="lazy" width="640" height="640"></span>
          <span class="mini__name">${esc(m.nombre)}</span>
          <span class="mini__col">${fmt(precioDesde(m))}</span>
        </a>`).join("")}</div>
      </div>`).join("");
    observar($("#todos-grid"));
  }
  $("#chips").onclick = (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    e.preventDefault();
    $("#g-" + b.dataset.g)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  $("#ver-todos").onclick = () => {
    const box = $("#todos");
    const abrir = box.hidden;
    box.hidden = !abrir;
    $("#ver-todos").setAttribute("aria-expanded", abrir);
    $("#ver-todos").textContent = abrir ? "Ocultar diseños" : "Ver todos los diseños";
    if (abrir) { pintarTodos(); box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
  };

  // ---------- Ficha, pedido y carrito ----------
  const sheet = $("#sheet");
  const form = $("#form");
  const estado = { m: null, corte: null, color: null, talla: null, cant: 1 };
  const cortes = listaCortes;
  const tallas = T.tallas?.length ? T.tallas : ["S", "M", "L", "XL"];
  const maxCant = T.cantidadMaxima || 20;
  // Escalones de descuento por prendas en todo el pedido, de menor a mayor.
  const escalones = promoOn ? (P.descuentos || (P.descuento ? [{ desde: minPromo, pct: P.descuento }] : [])).slice().sort((a, b) => a.desde - b.desde) : [];
  const escalonDe = (prendas) => escalones.filter((e) => prendas >= e.desde).pop() || null;
  const siguienteDe = (prendas) => escalones.find((e) => prendas < e.desde) || null;
  const pctTxt = (e) => Math.round(e.pct * 100) + "%";
  const r2 = (n) => Math.round(n * 100) / 100;

  // Carrito: [{ mid, corte, color, talla, cant }]
  let carrito = (store.get("osoCarrito") || []).filter((it) => modelos[it.mid]);
  const guardarCarrito = () => store.set("osoCarrito", carrito);

  // Precio de una línea: el pack (ej. crop 2 por $25) va primero; el resto a precio por talla.
  function linea(it) {
    const corte = cortes.find((c) => c.id === it.corte) || cortes[0];
    const unit = precioDe(it.corte, it.talla, modelos[it.mid]);
    const pack = corte.pack;
    if (pack && it.cant >= pack.cantidad) {
      const packs = Math.floor(it.cant / pack.cantidad);
      const sueltas = it.cant % pack.cantidad;
      return { unit, corte, conPack: r2(packs * pack.precio), sueltas: r2(sueltas * unit), packs };
    }
    return { unit, corte, conPack: 0, sueltas: r2(unit * it.cant), packs: 0 };
  }
  // Totales de una lista de líneas: desde N prendas, % de descuento sobre lo que no va en pack.
  function totales(items) {
    const prendas = items.reduce((n, it) => n + it.cant, 0);
    let antes = 0, conPack = 0, sueltas = 0;
    items.forEach((it) => { const l = linea(it); antes += l.unit * it.cant; conPack += l.conPack; sueltas += l.sueltas; });
    const nivel = escalonDe(prendas);
    const aplica = !!nivel;
    const ahorro = aplica ? r2(sueltas * nivel.pct) : 0;
    const total = r2(conPack + sueltas - ahorro);
    return { prendas, antes: r2(antes), total, ahorro, aplica, esc: nivel, hayPack: conPack > 0 };
  }
  // Aviso según cuántas prendas lleva: lo que ya aplica y cuánto falta para el siguiente escalón.
  function avisoPromo(t) {
    // Sin porcentajes: solo se habla de precio especial.
    const marca = T.marca || "Oso Tees";
    const sig = siguienteDe(t.prendas);
    if (!t.esc) return sig ? `Por ${sig.desde} o más prendas, ${marca} te da un precio especial.` : "";
    const ya = "¡Precio especial aplicado a tu pedido!";
    if (!sig) return `¡Tu mejor precio aplicado por llevar ${t.esc.desde} o más prendas!`;
    const faltan = sig.desde - t.prendas;
    return faltan === 1
      ? `${ya} Con la ${sig.desde}.ª prenda, tu precio baja todavía más.`
      : `${ya} Llevando ${sig.desde} o más prendas, tu precio baja todavía más.`;
  }

  // Recordar datos del cliente (ficha y carrito)
  const formsDatos = () => [form, $("#carrito-form")];
  function cargarDatos() {
    const g = store.get("osoDatos") || {};
    formsDatos().forEach((f) => ["nombre", "telefono", "direccion"].forEach((k) => { if (g[k] && !f.elements[k].value) f.elements[k].value = g[k]; }));
  }
  cargarDatos();

  function opciones(cont, lista, sel, onPick) {
    cont.innerHTML = lista.map((o) => `<button type="button" class="opt" aria-pressed="${o.id === sel}" data-id="${esc(o.id)}">${esc(o.nombre)}</button>`).join("");
    cont.onclick = (e) => {
      const b = e.target.closest(".opt");
      if (!b) return;
      cont.querySelectorAll(".opt").forEach((x) => x.setAttribute("aria-pressed", x === b));
      onPick(b.dataset.id);
    };
  }

  const itemActual = () => ({ mid: estado.m.id, corte: estado.corte, color: estado.color, talla: estado.talla, cant: estado.cant, estampa: estado.m.personaliza ? $("#f-estampa-in").value.trim() : "" });
  const precioUnit = () => precioDe(estado.corte, estado.talla, estado.m);
  const corteActual = () => cortes.find((c) => c.id === estado.corte);
  const tallasDe = (corteId) => {
    const tabla = tablaDe(cortes.find((c) => c.id === corteId));
    return tabla ? tallas.filter((t) => tabla[t] != null) : tallas;
  };
  function pintarTallas() {
    const permitidas = tallasDe(estado.corte);
    if (estado.talla && !permitidas.includes(estado.talla)) estado.talla = null;
    opciones($("#o-talla"), permitidas.map((t) => ({ id: t, nombre: t })), estado.talla, (id) => { estado.talla = id; $("#error").textContent = ""; resumen(); });
  }
  const tachado = (antes, ahora) => antes > ahora + 0.001 ? `<s>${fmt(antes)}</s> ${fmt(ahora)}` : fmt(ahora);

  function resumen() {
    const corte = corteActual();
    $("#cant").textContent = estado.cant;
    $("#corte-nota").hidden = ["oversize", "regular", "camiseta"].includes(estado.corte);
    const esta = totales([itemActual()]);
    const todo = totales([...carrito, itemActual()]);
    const l = linea(itemActual());
    // Precio de esta prenda: tachado cuando, con lo que ya lleva, aplica el descuento.
    const unitDesc = todo.aplica && !l.packs ? r2(l.unit * (1 - todo.esc.pct)) : l.unit;
    $("#p-precio").innerHTML = tachado(l.unit, unitDesc);
    $("#p-precio").classList.remove("is-bump"); void $("#p-precio").offsetWidth; $("#p-precio").classList.add("is-bump");
    const enCarrito = carrito.reduce((n, it) => n + it.cant, 0);
    $("#resumen").innerHTML = `
      <div><span>${esc(corte?.nombre || "")} · Talla ${esc(estado.talla || "—")}</span><span>${estado.cant} × ${fmt(l.unit)}</span></div>
      ${corte?.pack ? `<div class="pack"><span>${esc(corte.nombre)}: ${corte.pack.cantidad} por ${fmt(corte.pack.precio)}</span><span>${l.packs ? "aplicado" : ""}</span></div>` : ""}
      ${enCarrito ? `<div class="sub"><span>Ya en tu pedido (${enCarrito} prenda${enCarrito === 1 ? "" : "s"})</span><span>${fmt(totales(carrito).antes)}</span></div>` : ""}
      ${todo.aplica && todo.ahorro ? `<div class="pack"><span>Precio especial</span><span>−${fmt(todo.ahorro)}</span></div>` : ""}
      <div class="total"><span>Total${enCarrito ? " del pedido" : ""}</span><span>${tachado(r2(todo.antes), todo.total)}</span></div>`;
    const hint = $("#promo-hint");
    hint.hidden = !promoOn;
    if (promoOn) {
      hint.classList.toggle("is-on", todo.aplica);
      hint.textContent = avisoPromo(todo);
      hint.hidden = !hint.textContent;
    }
    void esta;
  }

  function abrirModelo(m) {
    estado.m = m;
    estado.corte = cortes[0].id;
    estado.talla = null;
    estado.color = null;
    estado.cant = 1;
    $("#p-col").textContent = `Colección ${m.col.nombre}`;
    $("#p-nombre").textContent = m.nombre;
    $("#p-color").textContent = m.color || "";
    $("#error").textContent = "";

    const fotos = m.fotos || [];
    const track = $("#g-track");
    track.innerHTML = fotos.map((f) => `<img src="${esc(f.src)}" alt="${esc(m.nombre)}, ${esc(f.vista)}">`).join("");
    // Una pestaña por vista (Frente, Espalda, Modelo...). Cada una salta a su primera foto.
    const vistas = [];
    fotos.forEach((f, i) => { if (!vistas.some((v) => v.vista === f.vista)) vistas.push({ vista: f.vista, i }); });
    const tabs = $("#g-tabs");
    tabs.hidden = vistas.length < 2;
    tabs.innerHTML = vistas.map((v, k) => `<button type="button" role="tab" aria-selected="${k === 0}" data-i="${v.i}">${esc(v.vista)}</button>`).join("");
    tabs.onclick = (e) => {
      const b = e.target.closest("button");
      if (b) track.scrollTo({ left: track.clientWidth * +b.dataset.i, behavior: reduce ? "auto" : "smooth" });
    };
    const contador = $("#g-count");
    const marcar = () => {
      const i = Math.min(fotos.length - 1, Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
      const vista = fotos[i]?.vista;
      tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.textContent === vista));
      const grupo = fotos.filter((f) => f.vista === vista);
      contador.hidden = grupo.length < 2;
      contador.textContent = `${grupo.indexOf(fotos[i]) + 1} / ${grupo.length}`;
    };
    track.onscroll = marcar;
    track.scrollLeft = 0;
    marcar();

    opciones($("#o-corte"), cortes, estado.corte, (id) => { estado.corte = id; pintarTallas(); resumen(); });
    const colores = m.colores || [];
    $("#f-color").hidden = !colores.length;
    opciones($("#o-color"), colores.map((c) => ({ id: c, nombre: c })), null, (id) => {
      estado.color = id;
      $("#error").textContent = "";
      // Si hay fotos de ese color, la galería salta a la primera.
      const i = fotos.findIndex((f) => f.color === id);
      if (i >= 0) track.scrollTo({ left: track.clientWidth * i, behavior: reduce ? "auto" : "smooth" });
    });
    $("#f-estampa").hidden = !m.personaliza;
    $("#estampa-txt").textContent = m.personaliza ? `${m.personaliza} (opcional, lo confirmamos por WhatsApp)` : "";
    $("#f-estampa-in").value = "";
    pintarTallas();
    cargarDatos();
    resumen();
    cerrarPanel();
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
  }

  $("#menos").onclick = () => { estado.cant = Math.max(1, estado.cant - 1); resumen(); };
  $("#mas").onclick = () => { estado.cant = Math.min(maxCant, estado.cant + 1); resumen(); };

  // Teclas izquierda/derecha cambian la vista
  sheet.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key) || e.target.matches("input,textarea")) return;
    const t = $("#g-track");
    t.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * t.clientWidth, behavior: "smooth" });
  });

  const cerrar = () => sheet.close();
  $("#cerrar").onclick = cerrar;
  sheet.addEventListener("click", (e) => { if (e.target === sheet) cerrar(); });
  sheet.addEventListener("close", () => {
    if (estado.m && location.hash.slice(1) === estado.m.id) history.replaceState(null, "", !coldlg.hidden && colAbierta ? "#" + colAbierta.id : location.pathname + location.search);
  });

  // Falta corte/color/talla de la prenda abierta
  function faltaPrenda() {
    const faltan = [];
    if (estado.m.colores?.length && !estado.color) faltan.push("el color");
    if (!estado.talla) faltan.push("la talla");
    return faltan;
  }
  function leerDatos(f, errEl) {
    const el = f.elements;
    const datos = { nombre: el.nombre.value.trim(), telefono: el.telefono.value.trim(), direccion: el.direccion.value.trim(), notas: el.notas.value.trim() };
    [el.nombre, el.telefono, el.direccion].forEach((i) => i.classList.toggle("is-bad", !i.value.trim()));
    const faltan = [];
    if (!datos.nombre) faltan.push("tu nombre");
    if (!datos.telefono) faltan.push("tu teléfono");
    if (!datos.direccion) faltan.push("la dirección de entrega");
    return { datos, faltan };
  }
  const decirFalta = (el, faltan) => { el.textContent = faltan.length ? "Falta " + faltan.join(", ").replace(/, ([^,]*)$/, " y $1") + "." : ""; };

  // ----- Pestaña de pedido -----
  const carritoEl = $("#carrito");
  const panel = $("#carrito-panel");
  function abrirPanel() { panel.hidden = false; carritoEl.classList.add("is-open"); $("#carrito-tab").setAttribute("aria-expanded", "true"); cargarDatos(); }
  function cerrarPanel() { panel.hidden = true; carritoEl.classList.remove("is-open"); $("#carrito-tab").setAttribute("aria-expanded", "false"); }
  $("#carrito-tab").onclick = () => (panel.hidden ? abrirPanel() : cerrarPanel());

  function pintarCarrito(bump = false) {
    carritoEl.hidden = !carrito.length;
    document.body.classList.toggle("has-carrito", carrito.length > 0);
    if (!carrito.length) { cerrarPanel(); return; }
    const t = totales(carrito);
    $("#carrito-n").textContent = t.prendas;
    $("#carrito-resumen").innerHTML = `${t.prendas} prenda${t.prendas === 1 ? "" : "s"} · ${tachado(t.antes, t.total)}`;
    $("#carrito-lista").innerHTML = carrito.map((it, i) => {
      const m = modelos[it.mid];
      const l = linea(it);
      return `<li>
        <img src="${esc(sm(m.fotos?.[0]?.src || ""))}" alt="" width="64" height="64">
        <div><b>${esc(m.nombre)}</b><small>${esc(l.corte.nombre)} · Talla ${esc(it.talla)}${it.color ? " · " + esc(it.color) : ""}${it.estampa ? " · “" + esc(it.estampa) + "”" : ""} · ${it.cant} × ${fmt(l.unit)}</small></div>
        <button type="button" data-quitar="${i}" aria-label="Quitar ${esc(m.nombre)}">✕</button>
      </li>`;
    }).join("");
    $("#carrito-totales").innerHTML = `
      ${t.ahorro ? `<div><span>Precio especial</span><span>−${fmt(t.ahorro)}</span></div>` : ""}
      ${avisoPromo(t) ? `<div class="nota"><span>${esc(avisoPromo(t))}</span></div>` : ""}
      <div class="total"><span>Total</span><span>${tachado(t.antes, t.total)}</span></div>`;
    if (bump) { carritoEl.classList.remove("is-bump"); void carritoEl.offsetWidth; carritoEl.classList.add("is-bump"); }
  }
  $("#carrito-lista").onclick = (e) => {
    const b = e.target.closest("[data-quitar]");
    if (!b) return;
    carrito.splice(+b.dataset.quitar, 1);
    guardarCarrito();
    pintarCarrito();
  };

  const toast = (txt) => {
    const t = $("#toast");
    t.textContent = txt;
    t.classList.add("is-on");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove("is-on"), 2200);
  };

  // Seguir comprando: guarda la prenda y vuelve a la página
  $("#btn-seguir").onclick = () => {
    const faltan = faltaPrenda();
    decirFalta($("#error"), faltan);
    if (faltan.length) return;
    carrito.push(itemActual());
    guardarCarrito();
    sheet.close();
    pintarCarrito(true);
    toast(`Agregado a tu pedido: ${estado.m.nombre}`);
  };

  function mensaje(items, datos) {
    const t = totales(items);
    const lineas = [
      `¡Hola ${T.marca || "Oso Tees"}! Quiero hacer este pedido:`,
      ``,
    ];
    items.forEach((it, i) => {
      const m = modelos[it.mid];
      const l = linea(it);
      lineas.push(
        `*${i + 1}. ${m.nombre}* (${m.col.nombre})`,
        `   ${l.corte.nombre} · Talla ${it.talla}${it.color ? " · " + it.color : ""} · ${it.cant} × ${fmt(l.unit)}${l.packs ? ` · ${l.corte.nombre} ${l.corte.pack.cantidad} por ${fmt(l.corte.pack.precio)}` : ""}`,
        it.estampa ? `   Nombre a estampar: ${it.estampa}` : null,
        `   ${new URL("#" + m.id, location.href).href}`,
      );
    });
    lineas.push(
      ``,
      `*Prendas:* ${t.prendas}`,
      t.ahorro ? `*Precio especial:* −${fmt(t.ahorro)}` : null,
      `*Total:* ${fmt(t.total)} (sin envío)`,
      ``,
      `*Nombre:* ${datos.nombre}`,
      `*Teléfono:* ${datos.telefono}`,
      `*Dirección de entrega:* ${datos.direccion}`,
      datos.notas ? `*Notas:* ${datos.notas}` : null,
    );
    return lineas.filter((l) => l !== null).join("\n");
  }
  function enviar(items, datos) {
    store.set("osoDatos", { nombre: datos.nombre, telefono: datos.telefono, direccion: datos.direccion });
    const texto = mensaje(items, datos);
    carrito = [];
    guardarCarrito();
    pintarCarrito();
    location.href = `https://wa.me/${numWa}?text=${encodeURIComponent(texto)}`;
  }

  // Ordenar desde la ficha: esta prenda + lo que ya está en el pedido
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { datos, faltan } = leerDatos(form, $("#error"));
    const todo = [...faltaPrenda(), ...faltan];
    decirFalta($("#error"), todo);
    if (todo.length) return;
    enviar([...carrito, itemActual()], datos);
  });
  // Ordenar desde la pestaña
  $("#carrito-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const { datos, faltan } = leerDatos($("#carrito-form"));
    decirFalta($("#carrito-error"), faltan);
    if (faltan.length || !carrito.length) return;
    enviar(carrito, datos);
  });
  pintarCarrito();

  // ---------- Links directos (#coleccion, #modelo, #personalizar) ----------
  function route() {
    if (!introDone) return;
    const id = decodeURIComponent(location.hash.slice(1));
    if (modelos[id]) {
      abrirModelo(modelos[id]);
    } else if (id === "personalizar") {
      if (sheet.open) sheet.close();
      cerrarColeccion();
      abrirPersonalizar();
    } else if (colPorId[id] && !colPorId[id].proximamente && !colPorId[id].personalizar) {
      if (sheet.open) sheet.close();
      abrirColeccion(colPorId[id]);
    } else {
      if (sheet.open) sheet.close();
    }
  }
  addEventListener("hashchange", route);

  // Arranca la intro al final, cuando todo lo anterior ya existe.
  if (reduce || visto) { intro.style.transition = "none"; endIntro(); }
  else { setTimeout(endIntro, 1900); intro.addEventListener("click", endIntro); }
}
