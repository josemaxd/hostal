// Temas festivos automáticos. Los datos y fechas se editan en config.js (temasFestivos).
(function () {
  if (typeof HOSTAL === "undefined" || HOSTAL.festivos === false) return;

  const TEMAS = HOSTAL.temasFestivos || {};
  const params = new URLSearchParams(location.search);
  const root = document.documentElement;
  const reducir = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ¿Qué tema toca hoy? (hora de Lima)
  function temaDeHoy() {
    const f = new Intl.DateTimeFormat("en-CA", { timeZone: HOSTAL.zonaHoraria || "America/Lima",
      month: "numeric", day: "numeric" }).formatToParts(new Date());
    const m = +f.find(x => x.type === "month").value;
    const d = +f.find(x => x.type === "day").value;
    const hoy = m * 100 + d;
    return Object.keys(TEMAS).find(k => {
      const [dm, dd] = TEMAS[k].desde, [hm, hd] = TEMAS[k].hasta;
      const a = dm * 100 + dd, b = hm * 100 + hd;
      return a <= b ? hoy >= a && hoy <= b : hoy >= a || hoy <= b;   // rango que cruza el año (dic-ene)
    }) || null;
  }

  const pieza = (it, cls) => it === "flag"
    ? `<span class="fx-flag ${cls || ""}" aria-hidden="true"></span>`
    : `<span class="${cls || ""}" aria-hidden="true">${it}</span>`;

  function limpiar() {
    root.className = root.className.replace(/\btema-\S+/g, "").trim();
    document.querySelectorAll(".fx-layer, .fest-garland, .fest-badge").forEach(e => e.remove());
    ["--granate", "--granate-oscuro", "--amarillo"].forEach(v => root.style.removeProperty(v));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", "#8A2434");
  }

  function aplicar(nombre) {
    limpiar();
    const t = TEMAS[nombre];
    if (!t) return;
    root.classList.add("tema-" + nombre);
    const c = t.colores || {};
    if (c.granate) root.style.setProperty("--granate", c.granate);
    if (c.oscuro)  root.style.setProperty("--granate-oscuro", c.oscuro);
    if (c.acento)  root.style.setProperty("--amarillo", c.acento);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && c.granate) meta.setAttribute("content", c.granate);

    // Guirnalda y mensaje en el encabezado
    const hero = document.getElementById("hero");
    if (hero) {
      const g = document.createElement("div");
      g.className = "fest-garland";
      const base = t.items.filter((v, i, a) => a.indexOf(v) === i);
      g.innerHTML = Array.from({ length: 24 }, (_, i) => pieza(base[i % base.length])).join("");
      hero.prepend(g);

      const sub = hero.querySelector(".hero-sub");
      if (sub && t.mensaje) {
        const b = document.createElement("p");
        b.className = "fest-badge";
        b.textContent = t.mensaje;
        sub.before(b);
      }
    }

    // Partículas flotantes (no se muestran si el usuario pidió menos movimiento)
    if (reducir) return;
    const capa = document.createElement("div");
    capa.className = "fx-layer";
    capa.setAttribute("aria-hidden", "true");
    const total = innerWidth < 600 ? 6 : 10;
    const colores = ["#D91023", "#FFFFFF", "#F2C94C"];
    const r = (a, b) => a + Math.random() * (b - a);
    for (let i = 0; i < total; i++) {
      const el = document.createElement("span");
      const it = t.items[i % t.items.length];
      el.className = "fx-item " + (t.modo === "subir" ? "sube" : "cae");
      el.style.left = r(0, 100) + "%";
      el.style.fontSize = r(16, 26) + "px";
      el.style.animationDuration = r(16, 28) + "s";
      el.style.animationDelay = "-" + r(0, 28) + "s";
      el.style.setProperty("--sway", r(-60, 60) + "px");
      el.style.setProperty("--rot", r(-40, 40) + "deg");
      if (it === "flag") el.classList.add("fx-flag"); else el.textContent = it;
      capa.appendChild(el);
    }
    if (t.confeti) {
      for (let i = 0; i < total; i++) {
        const el = document.createElement("span");
        el.className = "fx-item fx-confeti cae";
        el.style.left = r(0, 100) + "%";
        el.style.background = colores[i % colores.length];
        el.style.animationDuration = r(12, 20) + "s";
        el.style.animationDelay = "-" + r(0, 20) + "s";
        el.style.setProperty("--sway", r(-80, 80) + "px");
        el.style.setProperty("--rot", r(-360, 360) + "deg");
        capa.appendChild(el);
      }
    }
    document.body.appendChild(capa);
  }

  // Selector de vista previa para el boceto: abrir con ?demo=1
  function selectorDemo() {
    const bar = document.createElement("div");
    bar.className = "fx-demo";
    const botones = [["", "Normal"], ["sanvalentin", "💘"], ["halloween", "🎃"], ["patrias", "🇵🇪"], ["navidad", "🎄"]];
    bar.innerHTML = botones.map(([k, t]) => `<button type="button" data-tema="${k}">${t}</button>`).join("");
    bar.addEventListener("click", e => {
      const b = e.target.closest("[data-tema]");
      if (b) aplicar(b.dataset.tema);
    });
    document.body.appendChild(bar);
  }

  const forzado = params.get("tema") || HOSTAL.temaForzado;
  aplicar(forzado === "ninguno" ? null : (forzado && TEMAS[forzado] ? forzado : temaDeHoy()));
  if (params.has("demo")) selectorDemo();
})();
