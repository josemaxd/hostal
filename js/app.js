document.addEventListener("DOMContentLoaded", async () => {
  // Cargar precios y fotos actualizados desde data/hostal.json (si existe en el hosting)
  try {
    const res = await fetch(`data/hostal.json?v=${Date.now()}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.habitaciones) && data.habitaciones.length) {
        HOSTAL.habitaciones = data.habitaciones;
      }
      if (typeof data.wifiRed === "string" && data.wifiRed.trim()) {
        HOSTAL.wifiRed = data.wifiRed.trim();
      }
      if (typeof data.wifiClave === "string") {
        HOSTAL.wifiClave = data.wifiClave;
      }
      if (typeof data.wifiQrFoto === "string" && data.wifiQrFoto.trim()) {
        HOSTAL.wifiQrFoto = data.wifiQrFoto.trim();
      }
      if (data.anuncio && typeof data.anuncio === "object") {
        HOSTAL.anuncio = data.anuncio;
      }
      if (data.reglasReserva && typeof data.reglasReserva === "object") {
        HOSTAL.reglasReserva = data.reglasReserva;
      }
      if (Array.isArray(data.serviciosAdicionales) && data.serviciosAdicionales.length) {
        HOSTAL.serviciosAdicionales = data.serviciosAdicionales;
      }
    }
  } catch { /* En apertura local sin servidor usa config.js */ }

  // ---------- 1. Textos desde config.js ----------
  document.querySelectorAll("[data-text]").forEach(el => {
    el.textContent = HOSTAL[el.dataset.text] || "";
  });
  if (!document.title.includes("Catálogo")) {
    document.title = `${HOSTAL.nombre} | Guía de bienvenida`;
  }

  const pad = n => String(n).padStart(2, "0");
  const horaTxt = h => `${pad(h)}:00`;
  const textoRecepEl = document.getElementById("textoRecepcion");
  if (textoRecepEl) {
    textoRecepEl.textContent = HOSTAL.recepcion24h
      ? "24 horas"
      : `${horaTxt(HOSTAL.recepcionInicio)} a ${horaTxt(HOSTAL.recepcionFin)}`;
  }
  const subRecep = document.getElementById("subRecepcion");
  if (subRecep && !HOSTAL.recepcion24h) subRecep.textContent = "Fuera de este horario, escríbenos por WhatsApp";

  // ---------- 2. Enlaces ----------
  const msgHola = encodeURIComponent(`Hola, me comunico desde la guía digital de ${HOSTAL.nombre}.`);
  const linkWa = `https://wa.me/${HOSTAL.whatsapp}?text=${msgHola}`;
  const setHref = (id, url) => { const el = document.getElementById(id); if (el) el.href = url; };
  setHref("btnFlotante", linkWa);
  setHref("btnMapa", HOSTAL.mapsUrl);
  setHref("btnQuickMapa", HOSTAL.mapsUrl);

  const telHref = HOSTAL.telefono ? `tel:${HOSTAL.telefono.replace(/[^\d+]/g, "")}` : "";
  const colLlamar = document.getElementById("colLlamar");
  const btnQuickLlamar = document.getElementById("btnQuickLlamar");
  if (colLlamar) {
    if (telHref) setHref("btnLlamar", telHref);
    else colLlamar.remove();
  }
  const btnQuienesLlamar = document.getElementById("btnQuienesLlamar");
  if (btnQuienesLlamar) {
    if (telHref) btnQuienesLlamar.href = telHref;
    else btnQuienesLlamar.remove();
  }
  const btnFooterTel = document.getElementById("btnFooterTel");
  if (btnFooterTel && telHref) {
    btnFooterTel.href = telHref;
  }

  const colEmail = document.getElementById("colEmail");
  if (colEmail) {
    if (HOSTAL.email) setHref("btnEmail", `mailto:${HOSTAL.email}`);
    else colEmail.remove();
  }

  // ---------- 3. Saludo y estado de recepción (hora de Lima) ----------
  function horaLocalHostal() {
    const partes = new Intl.DateTimeFormat("es-PE", {
      timeZone: HOSTAL.zonaHoraria, hour: "numeric", minute: "numeric", hour12: false
    }).formatToParts(new Date());
    const h = parseInt(partes.find(p => p.type === "hour").value, 10) % 24;
    const m = parseInt(partes.find(p => p.type === "minute").value, 10);
    return h + m / 60;
  }

  function actualizarEstado() {
    const saludoEl = document.getElementById("saludo");
    const pill = document.getElementById("estadoRecepcion");
    if (!saludoEl && !pill) return;

    const ahora = horaLocalHostal();
    if (saludoEl) {
      const saludo = ahora < 12 ? "Buenos días" : ahora < 19 ? "Buenas tardes" : "Buenas noches";
      saludoEl.textContent = `${saludo}, bienvenido`;
    }

    if (pill) {
      const abierto = HOSTAL.recepcion24h || (HOSTAL.recepcionInicio <= HOSTAL.recepcionFin
        ? ahora >= HOSTAL.recepcionInicio && ahora < HOSTAL.recepcionFin
        : ahora >= HOSTAL.recepcionInicio || ahora < HOSTAL.recepcionFin);
      pill.classList.toggle("abierto", abierto);
      pill.classList.toggle("cerrado", !abierto);
      document.getElementById("estadoTexto").textContent = HOSTAL.recepcion24h
        ? "Recepción 24 horas"
        : abierto ? "Recepción abierta ahora" : "Recepción cerrada ahora";
    }
  }
  actualizarEstado();
  setInterval(actualizarEstado, 60000);

  // ---------- 4. Botones "Copiar" ----------
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const texto = HOSTAL[btn.dataset.copy];
      const original = btn.innerHTML;
      try {
        await navigator.clipboard.writeText(texto);
        btn.innerHTML = '<i class="bi bi-check2"></i> Copiado';
      } catch {
        btn.innerHTML = "No se pudo copiar";
      }
      setTimeout(() => (btn.innerHTML = original), 1800);
    });
  });

  // ---------- 5. Catálogo y vista demostrativa de habitaciones ----------
  const select = document.getElementById("rHabitacion");
  const lista = document.getElementById("listaHabitaciones");
  const preview = document.getElementById("previewHabitaciones");
  const filtroWrap = document.getElementById("filtroHabitaciones");

  HOSTAL.habitaciones.forEach(h => select.add(new Option(h.nombre, h.nombre)));

  const fotosDe = h => (Array.isArray(h.fotos) && h.fotos.length ? h.fotos : (h.foto ? [h.foto] : []));

  // Vista demostrativa en página principal (index.html)
  if (preview) {
    HOSTAL.habitaciones.forEach(h => {
      const fotos = fotosDe(h);
      const media = fotos.length
        ? `<img src="${fotos[0]}" alt="Habitación ${h.nombre}" loading="lazy">`
        : `<div class="room-ph"><i class="bi ${h.icono || "bi-door-open"}"></i></div>`;

      const col = document.createElement("div");
      col.className = "col-12 col-md-6";
      col.innerHTML = `
        <article class="room">
          <div class="room-media">${media}</div>
          <div class="room-body">
            <h3>${h.nombre}</h3>
            <div class="room-meta">
              <span><i class="bi bi-person"></i> Hasta ${h.capacidad} ${h.capacidad > 1 ? "personas" : "persona"}</span>
              ${h.cama ? `<span>· ${h.cama}</span>` : ""}
            </div>
            <p>${h.descripcion}</p>
            <div class="room-demo-foot">
              <button type="button" class="btn btn-light-card btn-sm" data-detail="${h.nombre}">
                Ver detalle
              </button>
              <a href="catalogo.html" class="btn btn-granate btn-sm">
                Ir al catálogo <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </article>`;
      preview.appendChild(col);
    });
  }

  function renderHabitaciones(filtro = "all") {
    if (!lista) return;
    const items = HOSTAL.habitaciones.filter(h => {
      if (filtro === "all") return true;
      if (filtro === "3+") return h.capacidad >= 3;
      return h.capacidad === Number(filtro);
    });

    lista.innerHTML = "";
    if (!items.length) {
      lista.innerHTML = '<div class="col-12"><p class="muted text-center py-3">No hay habitaciones para esta capacidad.</p></div>';
      return;
    }

    items.forEach(h => {
      const fotos = fotosDe(h);
      const precioNoche = h.precio ? `S/ ${h.precio} <small>/ noche</small>` : "Consultar precio";
      const precioHora = h.precioHora ? `<div class="small text-muted">S/ ${h.precioHora} / hora</div>` : "";
      const media = fotos.length
        ? `<img src="${fotos[0]}" alt="Habitación ${h.nombre}" loading="lazy">`
        : `<div class="room-ph"><i class="bi ${h.icono || "bi-door-open"}"></i></div>`;

      const amenidades = (h.amenidades || [])
        .map(a => `<span class="amenity-tag">${a}</span>`).join("");

      const col = document.createElement("div");
      col.className = "col-12 col-md-6";
      col.innerHTML = `
        <article class="room">
          <div class="room-media">${media}</div>
          <div class="room-body">
            <h3>${h.nombre}</h3>
            <div class="room-meta">
              <span><i class="bi bi-person"></i> Hasta ${h.capacidad} ${h.capacidad > 1 ? "personas" : "persona"}</span>
              ${h.cama ? `<span>· ${h.cama}</span>` : ""}
            </div>
            <p>${h.descripcion}</p>
            ${amenidades ? `<div class="room-amenities">${amenidades}</div>` : ""}
            <div class="room-foot">
              <div>
                <span class="room-price">${precioNoche}</span>
                ${precioHora}
              </div>
              <div class="room-actions">
                <button type="button" class="btn btn-light-card btn-sm" data-detail="${h.nombre}">
                  Ver detalle
                </button>
                <button type="button" class="btn btn-granate btn-sm" data-bs-toggle="modal" data-bs-target="#modalReserva" data-room="${h.nombre}">
                  Reservar
                </button>
              </div>
            </div>
          </div>
        </article>`;
      lista.appendChild(col);
    });
  }

  renderHabitaciones("all");

  if (filtroWrap) {
    filtroWrap.addEventListener("click", e => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      filtroWrap.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderHabitaciones(btn.dataset.filter);
    });
  }

  // Detalle y reserva desde vista demostrativa o catálogo
  const modalDetEl = document.getElementById("modalHabitacion");
  const modalDet = modalDetEl ? new bootstrap.Modal(modalDetEl) : null;
  let habDetalleActual = null;

  function abrirDetalle(nombre) {
    if (!modalDet) return;
    const h = HOSTAL.habitaciones.find(x => x.nombre === nombre);
    if (!h) return;
    habDetalleActual = h.nombre;

    document.getElementById("detNombre").textContent = `Habitación ${h.nombre}`;
    document.getElementById("detSubtitulo").textContent =
      `Hasta ${h.capacidad} ${h.capacidad > 1 ? "personas" : "persona"}${h.cama ? ` · ${h.cama}` : ""}`;
    document.getElementById("detDescripcion").textContent = h.descripcion;
    const detPrecioTxt = h.precio
      ? `S/ ${h.precio} / noche${h.precioHora ? ` · S/ ${h.precioHora} / hora` : ""}`
      : "Consultar precio";
    document.getElementById("detPrecio").textContent = detPrecioTxt;

    document.getElementById("detAmenidades").innerHTML = (h.amenidades || [])
      .map(a => `<span class="amenity-tag"><i class="bi bi-check2"></i> ${a}</span>`).join("");

    const fotos = fotosDe(h);
    const detMedia = document.getElementById("detMedia");
    if (fotos.length > 1) {
      const slides = fotos.map((src, i) => `
        <div class="carousel-item ${i === 0 ? "active" : ""}">
          <img src="${src}" alt="Habitación ${h.nombre} ${i + 1}">
        </div>`).join("");
      detMedia.innerHTML = `
        <div id="carouselHab" class="carousel slide" data-bs-ride="false">
          <div class="carousel-inner">${slides}</div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carouselHab" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Anterior</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carouselHab" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Siguiente</span>
          </button>
        </div>`;
    } else if (fotos.length === 1) {
      detMedia.innerHTML = `<img src="${fotos[0]}" alt="Habitación ${h.nombre}">`;
    } else {
      detMedia.innerHTML = `<div class="room-ph"><i class="bi ${h.icono || "bi-door-open"}"></i></div>`;
    }

    modalDet.show();
  }

  [lista, preview].filter(Boolean).forEach(cont => {
    cont.addEventListener("click", e => {
      const btnRoom = e.target.closest("[data-room]");
      if (btnRoom) { select.value = btnRoom.dataset.room; actualizarResumen(); return; }

      const btnDet = e.target.closest("[data-detail]");
      if (btnDet) abrirDetalle(btnDet.dataset.detail);
    });
  });

  const detBtnReservar = document.getElementById("detBtnReservar");
  if (detBtnReservar && modalDet) {
    detBtnReservar.addEventListener("click", () => {
      if (habDetalleActual) {
        select.value = habDetalleActual;
        actualizarResumen();
      }
      modalDet.hide();
      bootstrap.Modal.getOrCreateInstance(document.getElementById("modalReserva")).show();
    });
  }

  // ---------- 5b. Redes sociales en botón flotante ----------
  const fabStack = document.getElementById("fabStack");
  const fabRedes = document.getElementById("fabRedes");
  const btnFlotante = document.getElementById("btnFlotante");
  const redesActivas = (HOSTAL.redes || []).filter(r => r.url);
  if (fabRedes && redesActivas.length) {
    fabRedes.innerHTML = redesActivas.map(r => `
      <a class="fab-item ${r.clase || ""}" href="${r.url}" target="_blank" rel="noopener" aria-label="${r.nombre}">
        <span class="fab-label">${r.nombre}</span>
        <span class="fab-bubble"><i class="bi ${r.icono}"></i></span>
      </a>`).join("");
  }
  if (fabStack && btnFlotante && redesActivas.length) {
    btnFlotante.addEventListener("click", e => {
      if (!fabStack.classList.contains("open")) {
        e.preventDefault();
        fabStack.classList.add("open");
      } else {
        fabStack.classList.remove("open");
      }
    });
    document.addEventListener("click", e => {
      if (!fabStack.contains(e.target)) {
        fabStack.classList.remove("open");
      }
    });
  }

  // ---------- 5e. Servicios y reglamento ----------
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const quitarSiVacio = (idSeccion, arr) => {
    const sec = document.getElementById(idSeccion);
    if (sec && !(arr && arr.length)) sec.remove();
    return sec && arr && arr.length;
  };

  const listaServicios = document.getElementById("listaServicios");
  if (listaServicios) {
    listaServicios.innerHTML = (HOSTAL.servicios || []).map(x =>
      `<div class="service-item"><i class="bi ${esc(x.icono || "bi-check2")}"></i><span>${esc(x.nombre)}</span></div>`).join("");
  }

  const listaReg = document.getElementById("listaReglamento");
  if (listaReg) listaReg.innerHTML = (HOSTAL.reglamento || []).map(r => `<li>${esc(r)}</li>`).join("");

  // ---------- 5f. Lugares recomendados y pedir artículos a habitación ----------
  const listaLugares = document.getElementById("listaLugares");
  if (listaLugares) {
    const lugares = HOSTAL.lugaresRecomendados || [];
    listaLugares.innerHTML = lugares.length
      ? lugares.map(l => `
          <div class="place-card">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <div>
                <strong>${esc(l.nombre)}</strong>
                <div class="small text-muted">${esc(l.categoria)}</div>
              </div>
              ${l.mapa ? `<a href="${esc(l.mapa)}" target="_blank" rel="noopener" class="btn btn-light-card btn-sm flex-shrink-0"><i class="bi bi-geo-alt"></i> Mapa</a>` : ""}
            </div>
            ${l.descripcion ? `<p class="small mb-0 mt-1">${esc(l.descripcion)}</p>` : ""}
          </div>`).join("")
      : '<p class="muted mb-0">No hay lugares configurados.</p>';
  }

  const listaArticulos = document.getElementById("listaArticulos");
  const formArticulos = document.getElementById("formArticulos");
  if (listaArticulos && formArticulos) {
    listaArticulos.innerHTML = (HOSTAL.articulosHabitacion || []).map((item, i) => `
      <div class="col-6">
        <label class="item-check" for="artItem${i}">
          <input type="checkbox" id="artItem${i}" value="${esc(item)}">
          <span>${esc(item)}</span>
        </label>
      </div>`).join("");

    formArticulos.addEventListener("submit", e => {
      e.preventDefault();
      const artError = document.getElementById("artError");
      if (!formArticulos.checkValidity()) {
        formArticulos.classList.add("was-validated");
        return;
      }
      const elegidos = Array.from(listaArticulos.querySelectorAll("input:checked")).map(el => el.value);
      const notas = document.getElementById("artNotas").value.trim();
      if (!elegidos.length && !notas) {
        artError.classList.remove("d-none");
        return;
      }
      artError.classList.add("d-none");

      const hab = document.getElementById("artHab").value.trim();
      const nombre = document.getElementById("artNombre").value.trim();
      const mensaje =
        `Hola recepción de ${HOSTAL.nombre}, solicito artículos para mi habitación:

*Habitación:* ${hab}
*Huésped:* ${nombre}${elegidos.length ? `\n*Artículos:*\n- ${elegidos.join("\n- ")}` : ""}${notas ? `\n*Detalle adicional:* ${notas}` : ""}

Muchas gracias.`;

      const waArticulos = HOSTAL.whatsappArticulos || HOSTAL.whatsapp;
      window.open(`https://wa.me/${waArticulos}?text=${encodeURIComponent(mensaje)}`, "_blank");
    });
  }

  // ---------- 5f-bis. Servicios adicionales (Cafetería / Varios / Otros) ----------
  const listaAdicionales = document.getElementById("listaAdicionales");
  const formAdicionales = document.getElementById("formAdicionales");
  if (listaAdicionales && formAdicionales) {
    const adiFiltros = document.getElementById("adiFiltros");
    const adiResumen = document.getElementById("adiResumen");
    const adiError = document.getElementById("adiError");
    const catalogoAdi = HOSTAL.serviciosAdicionales || [];
    const cantidadesAdi = {};
    let catActiva = "Todas";

    const categorias = ["Todas", ...new Set(catalogoAdi.map(x => x.categoria))];
    if (adiFiltros) {
      adiFiltros.innerHTML = categorias.map(c =>
        `<button type="button" class="filter-btn ${c === "Todas" ? "active" : ""}" data-adi-cat="${esc(c)}">${esc(c)}</button>`
      ).join("");
      adiFiltros.addEventListener("click", e => {
        const btn = e.target.closest("[data-adi-cat]");
        if (!btn) return;
        catActiva = btn.dataset.adiCat;
        adiFiltros.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderAdicionales();
      });
    }

    function actualizarResumenAdi() {
      let total = 0;
      let count = 0;
      catalogoAdi.forEach((item, idx) => {
        const qty = cantidadesAdi[idx] || 0;
        if (qty > 0) {
          count += qty;
          total += qty * Number(item.precio || 0);
        }
      });
      if (count > 0) {
        adiResumen.innerHTML = `<i class="bi bi-bag-check"></i> ${count} producto${count > 1 ? "s" : ""} · Total estimado: <strong>S/ ${total.toFixed(2)}</strong>`;
        adiResumen.classList.remove("d-none");
        if (adiError) adiError.classList.add("d-none");
      } else {
        adiResumen.classList.add("d-none");
      }
    }

    function renderAdicionales() {
      const filtrados = catalogoAdi
        .map((item, idx) => ({ ...item, idx }))
        .filter(item => catActiva === "Todas" || item.categoria === catActiva);

      listaAdicionales.innerHTML = filtrados.map(item => {
        const qty = cantidadesAdi[item.idx] || 0;
        const thumb = item.imagen
          ? `<img src="${esc(item.imagen)}" alt="${esc(item.nombre)}" class="rounded-3 flex-shrink-0" style="width:46px;height:46px;object-fit:cover;">`
          : `<div class="rounded-3 flex-shrink-0 d-grid place-items-center bg-light text-muted border" style="width:46px;height:46px;display:grid;place-items:center;"><i class="bi bi-bag"></i></div>`;
        return `
          <div class="d-flex justify-content-between align-items-center gap-2 p-2 rounded-3 bg-white border">
            <div class="d-flex align-items-center gap-2 min-w-0">
              ${thumb}
              <div class="min-w-0">
                <div class="fw-semibold small text-truncate">${esc(item.nombre)}</div>
                <div class="text-muted" style="font-size:.76rem">${esc(item.categoria)} · <strong class="text-granate">S/ ${Number(item.precio).toFixed(2)}</strong></div>
              </div>
            </div>
            <div class="d-flex align-items-center gap-1 flex-shrink-0">
              <button type="button" class="btn btn-light-card btn-sm px-2 py-1" data-adi-dec="${item.idx}" aria-label="Quitar">−</button>
              <span class="px-2 fw-semibold small" id="adiQty${item.idx}">${qty}</span>
              <button type="button" class="btn btn-granate btn-sm px-2 py-1" data-adi-inc="${item.idx}" aria-label="Agregar">+</button>
            </div>
          </div>`;
      }).join("");
    }
    renderAdicionales();

    listaAdicionales.addEventListener("click", e => {
      const inc = e.target.closest("[data-adi-inc]");
      const dec = e.target.closest("[data-adi-dec]");
      if (inc) {
        const idx = Number(inc.dataset.adiInc);
        cantidadesAdi[idx] = (cantidadesAdi[idx] || 0) + 1;
        const qtyEl = document.getElementById(`adiQty${idx}`);
        if (qtyEl) qtyEl.textContent = cantidadesAdi[idx];
        actualizarResumenAdi();
      } else if (dec) {
        const idx = Number(dec.dataset.adiDec);
        if ((cantidadesAdi[idx] || 0) > 0) {
          cantidadesAdi[idx] -= 1;
          const qtyEl = document.getElementById(`adiQty${idx}`);
          if (qtyEl) qtyEl.textContent = cantidadesAdi[idx];
          actualizarResumenAdi();
        }
      }
    });

    formAdicionales.addEventListener("submit", e => {
      e.preventDefault();
      if (!formAdicionales.checkValidity()) {
        formAdicionales.classList.add("was-validated");
        return;
      }
      const lineas = [];
      let total = 0;
      catalogoAdi.forEach((item, idx) => {
        const qty = cantidadesAdi[idx] || 0;
        if (qty > 0) {
          const sub = qty * Number(item.precio || 0);
          total += sub;
          lineas.push(`- ${qty}x ${item.nombre} (S/ ${sub.toFixed(2)})`);
        }
      });
      if (!lineas.length) {
        if (adiError) adiError.classList.remove("d-none");
        return;
      }
      if (adiError) adiError.classList.add("d-none");

      const hab = document.getElementById("adiHab").value.trim();
      const nombre = document.getElementById("adiNombre").value.trim();
      const notas = document.getElementById("adiNotas").value.trim();
      const waTarget = HOSTAL.whatsappArticulos || HOSTAL.whatsapp;
      const mensaje =
`Hola ${HOSTAL.nombre}, solicito servicios adicionales:

*Habitación:* ${hab}
*Huésped:* ${nombre}
*Pedido:*
${lineas.join("\n")}
*Total estimado:* S/ ${total.toFixed(2)}${notas ? `\n*Indicaciones:* ${notas}` : ""}

Muchas gracias.`;

      window.open(`https://wa.me/${waTarget}?text=${encodeURIComponent(mensaje)}`, "_blank");
    });
  }

  // ---------- 5c. Código QR para WiFi ----------
  const wifiQrEl = document.getElementById("wifiQrCode");
  const modalWifiEl = document.getElementById("modalWifiQr");
  if (wifiQrEl && modalWifiEl) {
    const escQr = v => String(v || "").replace(/([\\;,:"])/g, "\\$1");
    let qrGenerado = false;
    modalWifiEl.addEventListener("show.bs.modal", () => {
      if (qrGenerado) return;
      const red = HOSTAL.wifiRed || "";
      const clave = HOSTAL.wifiClave || "";
      wifiQrEl.innerHTML = "";

      if (HOSTAL.wifiQrFoto) {
        wifiQrEl.innerHTML = `<img src="${esc(HOSTAL.wifiQrFoto)}" alt="Código QR WiFi" style="width:180px;height:180px;object-fit:contain;border-radius:8px;">`;
        qrGenerado = true;
      } else if (typeof QRCode !== "undefined") {
        const payload = `WIFI:T:WPA;S:${escQr(red)};P:${escQr(clave)};;`;
        new QRCode(wifiQrEl, {
          text: payload,
          width: 180,
          height: 180,
          colorDark: "#2B1E1E",
          colorLight: "#FFFFFF",
          correctLevel: QRCode.CorrectLevel.M
        });
        qrGenerado = true;
      }

      const aviso = document.getElementById("wifiQrAviso");
      if (aviso && (!red || /por confirmar/i.test(red) || !clave || /por confirmar/i.test(clave))) {
        aviso.classList.remove("d-none");
      }
    });
  }

  // ---------- 5g. Quiénes somos, Valoración y Membresía ----------
  const quienesEl = document.getElementById("textoQuienesSomos");
  if (quienesEl && HOSTAL.quienesSomos) {
    const q = HOSTAL.quienesSomos;
    if (typeof q === "string") {
      quienesEl.textContent = q;
    } else {
      const objetivosHtml = (q.objetivos || []).map(o => `<li>${esc(o)}</li>`).join("");
      quienesEl.innerHTML = `
        <div class="text-center mb-3">
          <strong class="d-block">${esc(q.razonSocial)}</strong>
          <strong class="d-block text-granate">${esc(q.marca)}</strong>
        </div>
        <div class="mb-3">
          <h3 class="h6 text-center fw-bold mb-1">VISIÓN</h3>
          <p class="small mb-0">${esc(q.vision)}</p>
        </div>
        <div class="mb-3">
          <h3 class="h6 text-center fw-bold mb-1">MISIÓN</h3>
          <p class="small mb-0">${esc(q.mision)}</p>
        </div>
        <div class="mb-3 text-center">
          <h3 class="h6 fw-bold mb-1">VALORES</h3>
          <p class="small fw-semibold mb-0">${esc(q.valores)}</p>
        </div>
        <div>
          <h3 class="h6 text-center fw-bold mb-2">OBJETIVOS</h3>
          <ul class="rules-list small mb-0">${objetivosHtml}</ul>
        </div>`;
    }
  }

  const listaMembresia = document.getElementById("listaMembresia");
  if (listaMembresia) {
    listaMembresia.innerHTML = (HOSTAL.membresiaBeneficios || []).map(b => `<li>${esc(b)}</li>`).join("");
  }

  const formValoracion = document.getElementById("formValoracion");
  if (formValoracion) {
    formValoracion.addEventListener("submit", e => {
      e.preventDefault();
      const valError = document.getElementById("valError");
      const valDe = name => formValoracion.querySelector(`input[name="${name}"]:checked`)?.value || "";
      const seguridad = valDe("valSeguridad");
      const limpieza = valDe("valLimpieza");
      const recepcion = valDe("valRecepcion");
      const turno = document.getElementById("valTurno").value;
      const desayuno = valDe("valDesayuno");
      const internet = valDe("valInternet");

      if (!seguridad || !limpieza || !recepcion || !turno || !desayuno || !internet) {
        if (valError) valError.classList.remove("d-none");
        formValoracion.classList.add("was-validated");
        return;
      }
      if (valError) valError.classList.add("d-none");

      const comentario = document.getElementById("valComentario").value.trim();

      const mensaje =
`Hola ${HOSTAL.nombre}, envío mi encuesta de satisfacción:

*Seguridad:* ${seguridad}
*Limpieza:* ${limpieza}
*Recepción:* ${recepcion} (${turno})
*Desayuno:* ${desayuno}
*Red internet:* ${internet}${comentario ? `\n*Otros comentarios:* ${comentario}` : ""}

¡Gracias!`;

      window.open(`https://wa.me/${HOSTAL.whatsapp}?text=${encodeURIComponent(mensaje)}`, "_blank");
    });
  }

  const formMembresia = document.getElementById("formMembresia");
  if (formMembresia) {
    const memNombreEl = document.getElementById("memNombre");
    const memDniEl = document.getElementById("memDni");
    const cardMemNombre = document.getElementById("cardMemNombre");
    const cardMemDni = document.getElementById("cardMemDni");

    const actualizarTarjetaMem = () => {
      memDniEl.value = memDniEl.value.replace(/\D/g, "").slice(0, 8);
      if (cardMemNombre) cardMemNombre.textContent = memNombreEl.value.trim() || "Huésped frecuente";
      if (cardMemDni) cardMemDni.textContent = memDniEl.value || "--------";
    };
    memNombreEl.addEventListener("input", actualizarTarjetaMem);
    memDniEl.addEventListener("input", actualizarTarjetaMem);

    formMembresia.addEventListener("submit", e => {
      e.preventDefault();
      if (!formMembresia.checkValidity()) {
        formMembresia.classList.add("was-validated");
        return;
      }
      const nombre = memNombreEl.value.trim();
      const dni = memDniEl.value.trim();
      const mensaje =
`Hola ${HOSTAL.nombre}, quisiera solicitar mi tarjeta de fidelización:

*Nombre:* ${nombre}
*DNI:* ${dni}

Gracias.`;

      window.open(`https://wa.me/${HOSTAL.whatsapp}?text=${encodeURIComponent(mensaje)}`, "_blank");
    });
  }

  // ---------- 5h. Anuncio / Notificación emergente (solo en Inicio) ----------
  if (document.getElementById("panelAccesos") && HOSTAL.anuncio && HOSTAL.anuncio.activo) {
    const { titulo, descripcion, imagen, hasta } = HOSTAL.anuncio;
    const vigente = !hasta || new Date(hasta) > new Date();
    const tieneContenido = Boolean(titulo || descripcion || imagen);
    const claveVisto = `hp_anuncio_${titulo || ""}_${hasta || ""}_${imagen || ""}`;
    if (vigente && tieneContenido) {
      const modalWrap = document.createElement("div");
      modalWrap.className = "modal fade";
      modalWrap.id = "modalAnuncio";
      modalWrap.tabIndex = -1;
      modalWrap.setAttribute("aria-hidden", "true");
      modalWrap.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h2 class="modal-title mb-0">${esc(titulo || "Aviso")}</h2>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
            </div>
            <div class="modal-body pt-0">
              ${imagen ? `<img src="${esc(imagen)}" alt="${esc(titulo || "Anuncio")}" class="w-100 rounded-4 mb-3" style="max-height:260px;object-fit:cover;">` : ""}
              ${descripcion ? `<p class="mb-0">${esc(descripcion)}</p>` : ""}
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-granate w-100" data-bs-dismiss="modal">Entendido</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(modalWrap);
      modalWrap.addEventListener("hidden.bs.modal", () => {
        modalWrap.remove();
      });
      new bootstrap.Modal(modalWrap).show();
    }
  }

  // ---------- 5d. Reseñas de huéspedes ----------
  const seccionResenas = document.getElementById("seccionResenas");
  const listaResenas = document.getElementById("listaResenas");
  if (listaResenas) {
    const resenas = HOSTAL.resenas || [];
    if (!resenas.length) {
      if (seccionResenas) seccionResenas.remove();
    } else {
      const ratingVal = document.getElementById("ratingValor");
      const ratingTot = document.getElementById("ratingTotal");
      if (ratingVal) ratingVal.textContent = HOSTAL.calificacion || "5.0";
      if (ratingTot) ratingTot.textContent = HOSTAL.totalResenas ? `(${HOSTAL.totalResenas})` : "";

      const btnRes = document.getElementById("btnResenas");
      if (btnRes) {
        if (HOSTAL.resenasUrl) btnRes.href = HOSTAL.resenasUrl;
        else btnRes.remove();
      }

      const estrellasHtml = n => {
        const llenas = Math.max(0, Math.min(5, Number(n) || 5));
        return '<i class="bi bi-star-fill"></i>'.repeat(llenas) +
          '<i class="bi bi-star"></i>'.repeat(5 - llenas);
      };

      listaResenas.innerHTML = resenas.map(r => `
        <article class="review-card">
          <div class="review-top">
            <span class="review-stars" aria-label="${r.estrellas} de 5 estrellas">${estrellasHtml(r.estrellas)}</span>
            <span class="review-date">${r.fecha || ""}</span>
          </div>
          <p class="review-text">“${r.comentario}”</p>
          <span class="review-author">${r.autor}</span>
        </article>`).join("");
    }
  }

  // ---------- 6. Formulario de reserva (por noche y por horas) ----------
  const llegada = document.getElementById("rLlegada");
  const salida = document.getElementById("rSalida");
  const fechaHoras = document.getElementById("rFechaHoras");
  const earlyCheckin = document.getElementById("rEarlyCheckin");
  const lateCheckout = document.getElementById("rLateCheckout");
  const grupoNoche = document.getElementById("grupoNoche");
  const grupoHoras = document.getElementById("grupoHoras");
  const modoNoche = document.getElementById("rModoNoche");
  const modoHoras = document.getElementById("rModoHoras");
  const resumen = document.getElementById("resumenReserva");
  const btnEnviar = document.getElementById("btnEnviarReserva");
  const telReservaEl = document.getElementById("rTelefono");
  if (telReservaEl) {
    telReservaEl.addEventListener("input", () => {
      telReservaEl.value = telReservaEl.value.replace(/\D/g, "").slice(0, 9);
    });
  }

  const _d = new Date();
  const hoy = `${_d.getFullYear()}-${pad(_d.getMonth() + 1)}-${pad(_d.getDate())}`;  // fecha local, no UTC
  llegada.min = hoy;
  salida.min = hoy;
  if (fechaHoras) {
    fechaHoras.min = hoy;
    fechaHoras.value = hoy;
  }

  const formatoFecha = f => f.split("-").reverse().join("/");
  const modoActual = () => (modoHoras && modoHoras.checked ? "horas" : "noche");

  function noches() {
    if (!llegada.value || !salida.value) return 0;
    return Math.round((new Date(salida.value) - new Date(llegada.value)) / 86400000);
  }

  function calcularRangoReserva() {
    const modo = modoActual();
    if (modo === "horas") {
      if (!fechaHoras || !fechaHoras.value) return null;
      return {
        modo,
        fecha: fechaHoras.value,
        early: Boolean(earlyCheckin && earlyCheckin.checked),
        late: Boolean(lateCheckout && lateCheckout.checked)
      };
    }
    const n = noches();
    if (n <= 0) return null;
    return {
      modo,
      inicio: llegada.value,
      fin: salida.value,
      unidades: n
    };
  }

  function alternarModo() {
    const esHoras = modoActual() === "horas";
    grupoNoche.classList.toggle("d-none", esHoras);
    grupoHoras.classList.toggle("d-none", !esHoras);
    llegada.required = !esHoras;
    salida.required = !esHoras;
    if (fechaHoras) fechaHoras.required = esHoras;
    actualizarResumen();
  }

  const grupoPersonaExtra = document.getElementById("grupoPersonaExtra");
  const personaExtraEl = document.getElementById("rPersonaExtra");
  const adultosEl = document.getElementById("rAdultos");
  const ninosEl = document.getElementById("rNinos");
  const grupoEdadesNinos = document.getElementById("grupoEdadesNinos");
  const edadesNinosEl = document.getElementById("rEdadesNinos");
  const reglas = HOSTAL.reglasReserva || {};
  const earlyPct = reglas.earlyCheckinPct != null ? Number(reglas.earlyCheckinPct) : 50;
  const latePct = reglas.lateCheckoutPct != null ? Number(reglas.lateCheckoutPct) : 50;
  const extraPct = reglas.personaExtraPct != null ? Number(reglas.personaExtraPct) : 50;

  const lblEarly = document.getElementById("labelEarlyPct");
  const lblLate = document.getElementById("labelLatePct");
  const lblExtra = document.getElementById("labelExtraPct");
  if (lblEarly) lblEarly.textContent = `(${earlyPct}% adicional)`;
  if (lblLate) lblLate.textContent = `(${latePct}% adicional)`;
  if (lblExtra) lblExtra.textContent = `(+${extraPct}% del monto)`;

  function esIndividual(hab) {
    return Boolean(hab && (hab.capacidad === 1 || /individual/i.test(hab.nombre)));
  }

  function actualizarOpcionesTipo() {
    const hab = HOSTAL.habitaciones.find(h => h.nombre === select.value);
    const mostrarExtra = esIndividual(hab);
    if (grupoPersonaExtra) grupoPersonaExtra.classList.toggle("d-none", !mostrarExtra);
    if (!mostrarExtra && personaExtraEl) personaExtraEl.checked = false;
    if (adultosEl && mostrarExtra) {
      const ninos = Number(ninosEl ? ninosEl.value : 0) || 0;
      if (ninos === 0) {
        adultosEl.value = personaExtraEl && personaExtraEl.checked ? "2" : "1";
      }
    }
  }
  actualizarOpcionesTipo();

  function actualizarEdadesNinos() {
    const ninos = Number(ninosEl ? ninosEl.value : 0) || 0;
    const hayNinos = ninos > 0;
    if (grupoEdadesNinos) grupoEdadesNinos.classList.toggle("d-none", !hayNinos);
    if (edadesNinosEl) {
      edadesNinosEl.required = hayNinos;
      if (!hayNinos) edadesNinosEl.value = "";
    }
  }
  actualizarEdadesNinos();
  if (ninosEl) ninosEl.addEventListener("input", actualizarEdadesNinos);

  const btnAgregarHab = document.getElementById("btnAgregarHabitacion");
  const carritoWrap = document.getElementById("carritoHabitacionesWrap");
  const listaCarritoHabs = document.getElementById("listaCarritoHabs");
  const carritoHabitaciones = [];

  function calcularSubtotalHab(nombreHab, extraPersona, rango) {
    const hab = HOSTAL.habitaciones.find(h => h.nombre === nombreHab);
    if (!hab || !hab.precio) return null;
    const factorExtra = extraPersona ? (1 + extraPct / 100) : 1;
    if (!rango) return hab.precio * factorExtra;
    if (rango.modo === "horas") {
      let base = hab.precio;
      if (rango.early) base += hab.precio * (earlyPct / 100);
      if (rango.late) base += hab.precio * (latePct / 100);
      return base * factorExtra;
    }
    return hab.precio * rango.unidades * factorExtra;
  }

  function renderCarrito() {
    if (!carritoWrap || !listaCarritoHabs) return;
    carritoWrap.classList.toggle("d-none", !carritoHabitaciones.length);
    const rango = calcularRangoReserva();
    listaCarritoHabs.innerHTML = carritoHabitaciones.map((item, i) => {
      const sub = calcularSubtotalHab(item.nombre, item.extraPersona, rango);
      const precioTxt = sub !== null ? `S/ ${sub}` : "Por confirmar";
      return `
        <div class="d-flex justify-content-between align-items-center p-2 rounded-3 bg-white border small">
          <div>
            <strong>${i + 1}. ${esc(item.nombre)}</strong>${item.extraPersona ? ` <span class="text-granate">(+1 persona, +${extraPct}%)</span>` : ""}
            <span class="text-muted ms-1">· ${precioTxt}</span>
          </div>
          <button type="button" class="btn btn-sm btn-outline-danger py-0 px-2" data-quitar-hab="${i}" aria-label="Quitar habitación">&times;</button>
        </div>`;
    }).join("");
  }

  if (btnAgregarHab) {
    btnAgregarHab.addEventListener("click", () => {
      const hab = HOSTAL.habitaciones.find(h => h.nombre === select.value);
      const conExtra = Boolean(esIndividual(hab) && personaExtraEl && personaExtraEl.checked);
      carritoHabitaciones.push({ nombre: select.value, extraPersona: conExtra });
      if (personaExtraEl) personaExtraEl.checked = false;
      renderCarrito();
      actualizarResumen();
    });
  }

  if (listaCarritoHabs) {
    listaCarritoHabs.addEventListener("click", e => {
      const btn = e.target.closest("[data-quitar-hab]");
      if (!btn) return;
      carritoHabitaciones.splice(Number(btn.dataset.quitarHab), 1);
      renderCarrito();
      actualizarResumen();
    });
  }

  function actualizarResumen() {
    actualizarOpcionesTipo();
    renderCarrito();
    const rango = calcularRangoReserva();
    const hab = HOSTAL.habitaciones.find(h => h.nombre === select.value);
    const conPersonaExtra = Boolean(esIndividual(hab) && personaExtraEl && personaExtraEl.checked);
    const modo = modoActual();

    if (!rango && modo === "horas") {
      resumen.classList.add("d-none");
      if (btnEnviar) btnEnviar.disabled = false;
      return;
    }

    const todasHabs = [...carritoHabitaciones, { nombre: select.value, extraPersona: conPersonaExtra }];
    let totalGlobal = 0;
    let todosConPrecio = true;
    todasHabs.forEach(item => {
      const sub = calcularSubtotalHab(item.nombre, item.extraPersona, rango);
      if (sub === null) todosConPrecio = false;
      else totalGlobal += sub;
    });

    let texto = "";
    if (modo === "horas") {
      texto = `<i class="bi bi-clock"></i> ${formatoFecha(rango.fecha)} · Ingreso 12:00 m. · Salida 11:00 p. m.`;
      texto += todosConPrecio ? ` · Total estimado: <strong>S/ ${totalGlobal}</strong>` : " · Precio por confirmar";
      if (rango.early) texto += `<div class="small mt-1">+ Ingreso anticipado (${earlyPct}% adicional)</div>`;
      if (rango.late) texto += `<div class="small">+ Late check-out (${latePct}% adicional)</div>`;
    } else if (rango) {
      texto = `<i class="bi bi-moon-stars"></i> ${formatoFecha(rango.inicio)} → ${formatoFecha(rango.fin)} (${rango.unidades} ${rango.unidades > 1 ? "noches" : "noche"}) · Ingreso 12:00 m. · Salida 11:00 p. m.`;
      texto += todosConPrecio ? ` · Total estimado: <strong>S/ ${totalGlobal}</strong>` : " · Precio por confirmar";
    } else {
      texto = `<i class="bi bi-moon-stars"></i> Ingreso 12:00 m. · Salida 11:00 p. m.`;
      texto += todosConPrecio ? ` · Tarifa: <strong>S/ ${totalGlobal}</strong> / noche` : " · Precio por confirmar";
    }
    if (todasHabs.length > 1) {
      texto += `<div class="small mt-1 fw-semibold">${todasHabs.length} habitaciones en esta reserva (${carritoHabitaciones.length} agregadas + selección actual)</div>`;
    }
    if (conPersonaExtra) {
      texto += `<div class="small mt-1">+ 1 persona adicional (+${extraPct}% del monto)</div>`;
    }

    resumen.innerHTML = texto;
    resumen.classList.remove("d-none");
    if (btnEnviar) btnEnviar.disabled = false;
  }
  actualizarResumen();

  llegada.addEventListener("change", () => {
    salida.min = llegada.value || hoy;
    if (salida.value && salida.value <= llegada.value) salida.value = "";
    actualizarResumen();
  });
  salida.addEventListener("change", actualizarResumen);
  select.addEventListener("change", actualizarResumen);
  if (personaExtraEl) personaExtraEl.addEventListener("change", actualizarResumen);
  if (modoNoche) modoNoche.addEventListener("change", alternarModo);
  if (modoHoras) modoHoras.addEventListener("change", alternarModo);
  if (fechaHoras) fechaHoras.addEventListener("change", actualizarResumen);
  if (earlyCheckin) earlyCheckin.addEventListener("change", actualizarResumen);
  if (lateCheckout) lateCheckout.addEventListener("change", actualizarResumen);

  document.getElementById("formReserva").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target;
    const rango = calcularRangoReserva();

    if (modoActual() === "noche") {
      salida.setCustomValidity(noches() <= 0 ? "La salida debe ser posterior a la llegada" : "");
    } else {
      salida.setCustomValidity("");
    }

    const reservaError = document.getElementById("reservaError");
    if (!form.checkValidity() || !rango) {
      form.classList.add("was-validated");
      if (reservaError) reservaError.classList.remove("d-none");
      return;
    }
    if (reservaError) reservaError.classList.add("d-none");

    const hab = HOSTAL.habitaciones.find(h => h.nombre === select.value);
    const conPersonaExtra = Boolean(esIndividual(hab) && personaExtraEl && personaExtraEl.checked);
    const todasHabs = [...carritoHabitaciones, { nombre: select.value, extraPersona: conPersonaExtra }];

    let total = 0;
    let todosConPrecio = true;
    const lineasHabs = todasHabs.map((item, idx) => {
      const sub = calcularSubtotalHab(item.nombre, item.extraPersona, rango);
      if (sub === null) todosConPrecio = false;
      else total += sub;
      const extraTxt = item.extraPersona ? ` (+1 persona adicional, +${extraPct}%)` : "";
      const subTxt = sub !== null ? ` - S/ ${sub}` : "";
      return todasHabs.length > 1 ? `\n  ${idx + 1}. ${item.nombre}${extraTxt}${subTxt}` : `${item.nombre}${extraTxt}`;
    });

    const nombre = document.getElementById("rNombre").value.trim();
    const telefono = document.getElementById("rTelefono").value.trim();
    const adultos = adultosEl ? adultosEl.value : "1";
    const ninos = Number(ninosEl ? ninosEl.value : 0) || 0;
    const edadesNinos = edadesNinosEl ? edadesNinosEl.value.trim() : "";
    const horaLlegadaTacnaEl = document.getElementById("rHoraLlegadaTacna");
    const horaLlegadaTacna = horaLlegadaTacnaEl ? horaLlegadaTacnaEl.value : "";
    const notas = document.getElementById("rNotas").value.trim();

    const detalleTiempo = rango.modo === "horas"
      ? `*Modalidad:* Por horas\n*Fecha:* ${formatoFecha(rango.fecha)}\n*Horario:* Ingreso 12:00 m. · Salida 11:00 p. m.${rango.early ? `\n*Ingreso anticipado:* Sí (${earlyPct}% adicional)` : ""}${rango.late ? `\n*Late check-out:* Sí (${latePct}% adicional)` : ""}`
      : `*Modalidad:* Por noche (${rango.unidades} ${rango.unidades > 1 ? "noches" : "noche"})\n*Llegada:* ${formatoFecha(llegada.value)}\n*Salida:* ${formatoFecha(salida.value)}`;

    const detalleMenores = ninos > 0
      ? `\n*Menores de 18 años:* ${ninos} (Edades: ${edadesNinos})`
      : "\n*Menores de 18 años:* Ninguno";

    const etiquetaHabs = todasHabs.length > 1
      ? `*Habitaciones (${todasHabs.length}):*${lineasHabs.join("")}`
      : `*Habitación:* ${lineasHabs[0]}`;

    const mensaje =
      `Hola, quisiera solicitar una reserva en ${HOSTAL.nombre}:

*Nombre:* ${nombre}
*Celular:* ${telefono}
${etiquetaHabs}
${detalleTiempo}${horaLlegadaTacna ? `\n*Hora aprox. llegada a Tacna:* ${horaLlegadaTacna}` : ""}
*Adultos:* ${adultos}${detalleMenores}${todosConPrecio && total ? `\n*Total estimado:* S/ ${total}` : ""}${notas ? `\n*Comentarios:* ${notas}` : ""}

¿Tienen disponibilidad? Gracias.`;

    const waUrl = `https://wa.me/${HOSTAL.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    form.classList.remove("was-validated");
    window.open(waUrl, "_blank");
  });

  // ---------- 7. Animaciones de entrada ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i, 3) * 70}ms`;
      obs.observe(el);
    });
  } else {
    reveals.forEach(el => el.classList.add("visible"));
  }
});