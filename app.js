/* Oso Tees · lógica de la página.
   Normalmente no necesitas tocar este archivo: edita config.js y catalogo.js. */
{
  const T = window.TIENDA || {};
  const C = (window.COLECCIONES || []).filter(Boolean);
  const $ = (s, r = document) => r.querySelector(s);

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => {
    try { return new Intl.NumberFormat(T.idioma || "es-SV", { style: "currency", currency: T.moneda || "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(n); }
    catch { return "$" + n; }
  };
  const sm = (src) => src.replace(/\.jpg$/i, "-sm.jpg");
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
  $("#tiles").innerHTML = C.map((c) => {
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

  // ---------- Modelos de una colección ----------
  let colAbierta = null;
  function abrirColeccion(c, scroll = true) {
    const sec = $("#modelos");
    if (colAbierta !== c) {
      colAbierta = c;
      $("#col-nombre").textContent = c.nombre;
      $("#col-desc").textContent = c.descripcion || "";
      $("#products").innerHTML = (c.modelos || []).map((m) => {
        const [a, b] = m.fotos || [];
        return `<a class="card reveal" href="#${esc(m.id)}">
          <div class="card__media">
            ${a ? `<img src="${esc(sm(a.src))}" alt="${esc(m.nombre)}, ${esc(a.vista)}" loading="lazy">` : ""}
            ${b ? `<img src="${esc(sm(b.src))}" alt="${esc(m.nombre)}, ${esc(b.vista)}" loading="lazy">` : ""}
            ${b ? `<span class="card__flip">Frente / Espalda</span>` : a ? `<span class="card__flip">${esc(a.vista)}</span>` : ""}
          </div>
          <div class="card__info"><span class="card__name">${esc(m.nombre)}</span><span class="card__price">${fmt(m.precio)}</span></div>
          <span class="card__cta">Elegir talla y pedir</span>
        </a>`;
      }).join("");
      observar($("#products"));
    }
    sec.hidden = false;
    if (scroll) sec.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }

  // ---------- Ficha y pedido ----------
  const sheet = $("#sheet");
  const form = $("#form");
  const estado = { m: null, corte: null, color: null, talla: null, cant: 1 };
  const cortes = T.cortes?.length ? T.cortes : [{ id: "camiseta", nombre: "Camiseta", extra: 0 }];
  const tallas = T.tallas?.length ? T.tallas : ["S", "M", "L", "XL"];
  const maxCant = T.cantidadMaxima || 20;

  // Recordar datos del cliente
  const guardados = store.get("osoDatos") || {};
  ["nombre", "telefono", "direccion"].forEach((k) => { if (guardados[k]) form.elements[k].value = guardados[k]; });

  function opciones(cont, lista, sel, onPick) {
    cont.innerHTML = lista.map((o) => `<button type="button" class="opt" aria-pressed="${o.id === sel}" data-id="${esc(o.id)}">${esc(o.nombre)}</button>`).join("");
    cont.onclick = (e) => {
      const b = e.target.closest(".opt");
      if (!b) return;
      cont.querySelectorAll(".opt").forEach((x) => x.setAttribute("aria-pressed", x === b));
      onPick(b.dataset.id);
    };
  }

  const precioUnit = () => estado.m.precio + (cortes.find((c) => c.id === estado.corte)?.extra || 0);

  function resumen() {
    const corte = cortes.find((c) => c.id === estado.corte);
    $("#cant").textContent = estado.cant;
    $("#corte-nota").hidden = ["oversize", "regular", "camiseta"].includes(estado.corte);
    $("#resumen").innerHTML = `
      <div><span>${esc(corte?.nombre || "")} · Talla ${esc(estado.talla || "—")}</span><span>${estado.cant} × ${fmt(precioUnit())}</span></div>
      <div class="total"><span>Total</span><span>${fmt(precioUnit() * estado.cant)}</span></div>`;
    $("#p-precio").textContent = fmt(precioUnit());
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

    opciones($("#o-corte"), cortes, estado.corte, (id) => { estado.corte = id; resumen(); });
    const colores = m.colores || [];
    $("#f-color").hidden = !colores.length;
    opciones($("#o-color"), colores.map((c) => ({ id: c, nombre: c })), null, (id) => { estado.color = id; $("#error").textContent = ""; });
    opciones($("#o-talla"), tallas.map((t) => ({ id: t, nombre: t })), null, (id) => { estado.talla = id; $("#error").textContent = ""; resumen(); });
    resumen();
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
    if (estado.m && location.hash.slice(1) === estado.m.id) history.replaceState(null, "", "#" + estado.m.col.id);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    const datos = { nombre: f.nombre.value.trim(), telefono: f.telefono.value.trim(), direccion: f.direccion.value.trim(), notas: f.notas.value.trim() };
    [f.nombre, f.telefono, f.direccion].forEach((i) => i.classList.toggle("is-bad", !i.value.trim()));
    const faltan = [];
    if (estado.m.colores?.length && !estado.color) faltan.push("el color");
    if (!estado.talla) faltan.push("la talla");
    if (!datos.nombre) faltan.push("tu nombre");
    if (!datos.telefono) faltan.push("tu teléfono");
    if (!datos.direccion) faltan.push("la dirección de entrega");
    if (faltan.length) {
      $("#error").textContent = "Falta " + faltan.join(", ").replace(/, ([^,]*)$/, " y $1") + ".";
      return;
    }
    store.set("osoDatos", { nombre: datos.nombre, telefono: datos.telefono, direccion: datos.direccion });

    const m = estado.m;
    const corte = cortes.find((c) => c.id === estado.corte);
    const foto = new URL(m.fotos?.[0]?.src || "", location.href).href;
    const linkModelo = new URL("#" + m.id, location.href).href;
    // La foto va primero: WhatsApp muestra la vista previa del primer link del mensaje.
    const lineas = [
      foto,
      ``,
      `¡Hola ${T.marca || "Oso Tees"}! Quiero hacer este pedido:`,
      ``,
      `*Modelo:* ${m.nombre}`,
      `*Colección:* ${m.col.nombre}`,
      `*Corte:* ${corte.nombre}`,
      estado.color ? `*Color:* ${estado.color}` : null,
      `*Talla:* ${estado.talla}`,
      `*Cantidad:* ${estado.cant}`,
      `*Total:* ${fmt(precioUnit() * estado.cant)} (sin envío)`,
      ``,
      `*Nombre:* ${datos.nombre}`,
      `*Teléfono:* ${datos.telefono}`,
      `*Dirección de entrega:* ${datos.direccion}`,
      datos.notas ? `*Notas:* ${datos.notas}` : null,
      ``,
      `Ver modelo: ${linkModelo}`,
    ].filter((l) => l !== null);
    const num = String(T.whatsapp || "").replace(/\D/g, "");
    location.href = `https://wa.me/${num}?text=${encodeURIComponent(lineas.join("\n"))}`;
  });

  // ---------- Links directos (#coleccion o #modelo) ----------
  function route() {
    if (!introDone) return;
    const id = decodeURIComponent(location.hash.slice(1));
    if (modelos[id]) {
      abrirColeccion(modelos[id].col, !sheet.open && $("#modelos").hidden);
      abrirModelo(modelos[id]);
    } else if (colPorId[id] && !colPorId[id].proximamente) {
      if (sheet.open) sheet.close();
      abrirColeccion(colPorId[id]);
    } else if (sheet.open) {
      sheet.close();
    }
  }
  addEventListener("hashchange", route);

  // Arranca la intro al final, cuando todo lo anterior ya existe.
  if (reduce || visto) { intro.style.transition = "none"; endIntro(); }
  else { setTimeout(endIntro, 1900); intro.addEventListener("click", endIntro); }
}
