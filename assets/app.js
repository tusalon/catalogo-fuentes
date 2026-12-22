(function () {
  "use strict";
  var C = window.CATALOGO, L = (window.LICENCIAS || { fuentes: {} }), F = window.FontCSS;
  var $ = function (s) { return document.querySelector(s); };

  var FUENTE = {}, TIPO = {}, GRUPO = {}, COMBO = {};
  C.fuentes.forEach(function (f) { FUENTE[f.n] = f; TIPO[f.n] = f.t; });
  C.grupos.forEach(function (g) { GRUPO[g.id] = g; });
  C.combos.forEach(function (c) { COMBO[c.id] = c; });
  var TIPOS = { serif: "Serif", sans: "Sans", display: "Display", script: "Manuscrita", mono: "Mono" };

  function leer(k, def) { try { var v = localStorage.getItem("cat." + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } }
  function guardar(k, v) { try { localStorage.setItem("cat." + k, JSON.stringify(v)); } catch (e) { /* modo privado */ } }

  var estado = {
    nombre: leer("nombre", ""),
    idioma: leer("idioma", "es"),
    tema: leer("tema", window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro"),
    favs: leer("fav", []).filter(function (id) { return COMBO[id]; }),
    recibidas: [],
    vista: "combos",
    grupo: "todos",
    tipo: "todos"
  };

  /* ---------- Colores de las muestras ---------- */
  (function () {
    var vars = ["--m-bg", "--m-card", "--m-ink", "--m-muted", "--m-acc", "--m-on"];
    var css = "";
    Object.keys(C.paletas).forEach(function (n) {
      ["claro", "oscuro"].forEach(function (modo) {
        css += (modo === "oscuro" ? ':root[data-tema="oscuro"] ' : "") + ".p-" + n + "{" +
          C.paletas[n][modo].map(function (v, i) { return vars[i] + ":" + v; }).join(";") + "}";
      });
    });
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
  })();

  /* ---------- Carga de fuentes solo cuando la ficha se acerca a la pantalla ---------- */
  var pedidas = {};
  function cargar(href) {
    if (pedidas[href]) return;
    pedidas[href] = true;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    l.onload = function () { ajustarPronto(); };
    l.onerror = function () { delete pedidas[href]; avisar("No se pudieron cargar algunas letras. Revisa la conexión."); };
    document.head.appendChild(l);
  }
  var vigia = "IntersectionObserver" in window
    ? new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { cargar(e.target.dataset.fuentes); vigia.unobserve(e.target); }
        });
      }, { rootMargin: "700px 0px" })
    : null;

  /* ---------- Utilidades ---------- */
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }
  function boton(cls, txt, fn) {
    var b = el("button", cls, txt);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  }
  var relojAviso;
  function avisar(t) {
    var a = $("#aviso");
    a.textContent = t;
    a.hidden = false;
    clearTimeout(relojAviso);
    relojAviso = setTimeout(function () { a.hidden = true; }, 2600);
  }
  function copiar(texto, ok) {
    function aLaAntigua() {
      var t = document.createElement("textarea");
      t.value = texto;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      var bien = false;
      try { bien = document.execCommand("copy"); } catch (e) { bien = false; }
      t.remove();
      avisar(bien ? ok : "No se pudo copiar. Mantén pulsado el texto para copiarlo.");
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(function () { avisar(ok); }, aLaAntigua);
    else aLaAntigua();
  }
  /* "*palabra*" -> <em>palabra</em>, sin usar innerHTML */
  function destacar(nodo, texto) {
    nodo.textContent = "";
    texto.split("*").forEach(function (parte, i) {
      if (parte) nodo.appendChild(i % 2 ? el("em", "", parte) : document.createTextNode(parte));
    });
  }
  function nombreDe(grupoId) { return estado.nombre.trim() || GRUPO[grupoId].ejemplo; }

  function licencia(nombres) {
    var p = el("p", "lic");
    p.appendChild(document.createTextNode("Licencia: "));
    nombres.filter(function (n, i) { return nombres.indexOf(n) === i; }).forEach(function (n, i) {
      if (i) p.appendChild(document.createTextNode(" · "));
      var d = L.fuentes[n];
      if (!d) { p.appendChild(el("span", "mal", n + ": SIN COMPROBAR, no usar")); return; }
      var a = el("a", "", n + " (" + (d.licencia.indexOf("Apache") === 0 ? "Apache 2.0" : "OFL 1.1") + ")");
      a.href = d.texto;
      a.target = "_blank";
      a.rel = "noopener";
      p.appendChild(a);
    });
    return p;
  }

  /* ---------- Fichas de combinaciones ---------- */
  function fuenteVars(nodo, pre, spec) {
    var f = FUENTE[spec.f];
    nodo.style.setProperty("--" + pre + "-f", F.stack(spec.f, f.t));
    nodo.style.setProperty("--" + pre + "-w", spec.w);
    nodo.style.setProperty("--" + pre + "-e", f.escala || 1);
  }

  function fichaCombo(c) {
    var g = GRUPO[c.grupo], s = g[estado.idioma];
    var art = el("article", "ficha");
    art.id = "c" + c.id;
    art.dataset.id = c.id;
    art.dataset.fuentes = F.url(F.needs(c));

    var cab = el("header", "ficha-cab");
    cab.appendChild(el("span", "num", c.id));
    var tit = el("div");
    tit.appendChild(el("h2", "", c.nombre));
    tit.appendChild(el("p", "", g.nombre));
    cab.appendChild(tit);
    var cor = boton("btn corazon", "", function () { alternarFav(c.id); });
    cor.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.1 12 20 12 20z"/></svg>';
    cor.setAttribute("aria-label", "Favorita: " + c.id + " " + c.nombre);
    cab.appendChild(cor);
    art.appendChild(cab);
    art.appendChild(el("span", "marca"));

    var m = el("div", "muestra p-" + c.paleta + (c.detalle && c.detalle.precio ? " con-precio-detalle" : ""));
    m.lang = estado.idioma;
    fuenteVars(m, "t", c.titulo);
    fuenteVars(m, "x", c.texto);
    m.style.setProperty("--x-b", c.texto.b);
    m.style.setProperty("--t-may", c.titulo.may ? "uppercase" : "none");
    m.style.setProperty("--t-em", c.titulo.em ? "italic" : "normal");
    if (c.detalle) fuenteVars(m, "d", c.detalle);

    m.appendChild(el("p", "m-ceja", s.ceja));
    var nom = el("p", "m-nombre ajustable", nombreDe(c.grupo));
    nom.dataset.grupo = c.grupo;
    m.appendChild(nom);
    var frase = el("h3", "m-frase");
    destacar(frase, s.frase);
    m.appendChild(frase);
    if (c.detalle && !c.detalle.precio) m.appendChild(el("p", "m-detalle", s.detalle));
    m.appendChild(el("p", "m-texto", s.texto));
    var pr = el("div", "m-precio");
    pr.appendChild(el("span", "", s.servicio));
    pr.appendChild(el("strong", "", s.precio));
    m.appendChild(pr);
    m.appendChild(el("span", "m-boton", s.boton));
    var abc = el("div", "m-abc");
    abc.appendChild(el("p", "t", "Ññ Áá Éé Íí Óó Úú Üü ¿? ¡!"));
    abc.appendChild(el("p", "x", "El pingüino añoró la canción: 0123456789 $ €"));
    m.appendChild(abc);
    art.appendChild(m);

    var pie = el("div", "ficha-pie");
    pie.appendChild(el("p", "idea", c.idea));
    if (c.usada) pie.appendChild(el("span", "usada", "Ya usada en una web nuestra"));
    var dl = el("dl", "datos");
    var fila = function (k, v) { dl.appendChild(el("dt", "", k)); dl.appendChild(el("dd", "", v)); };
    fila("Título", c.titulo.f + " " + c.titulo.w + (c.titulo.em ? " + cursiva" : "") + (c.titulo.may ? " en mayúsculas" : ""));
    fila("Texto", c.texto.f + " " + c.texto.w + (c.texto.b !== c.texto.w ? " (botón " + c.texto.b + ")" : ""));
    if (c.detalle) fila(c.detalle.precio ? "Precios" : "Detalle", c.detalle.f + " " + c.detalle.w);
    pie.appendChild(dl);
    pie.appendChild(licencia([c.titulo.f, c.texto.f].concat(c.detalle ? [c.detalle.f] : [])));

    var css = F.css(c, TIPO);
    var acc = el("div", "fila");
    acc.appendChild(boton("btn lleno", "Copiar CSS", function () { copiar(css, "CSS de " + c.id + " " + c.nombre + " copiado"); }));
    acc.appendChild(boton("btn", "Copiar <link>", function () { copiar(F.link(c), "<link> copiado"); }));
    pie.appendChild(acc);
    var det = el("details", "ver-css");
    det.appendChild(el("summary", "", "Ver el CSS"));
    det.appendChild(el("pre", "", css));
    pie.appendChild(det);
    art.appendChild(pie);

    marcar(art);
    return art;
  }

  function marcar(art) {
    var id = Number(art.dataset.id);
    var mia = estado.favs.indexOf(id) >= 0, suya = estado.recibidas.indexOf(id) >= 0;
    art.querySelector(".corazon").setAttribute("aria-pressed", mia);
    var marca = art.querySelector(".marca");
    marca.hidden = !suya;
    marca.textContent = mia ? "¡Coinciden! Está en las dos listas" : "Te la enviaron como favorita";
  }

  /* ---------- Fichas de letras sueltas ---------- */
  function fichaLetra(f) {
    var art = el("article", "ficha letra");
    art.dataset.fuentes = "https://fonts.googleapis.com/css2?" + F.familyParam(f.n, [400], []) + "&display=swap";
    art.style.setProperty("--f", F.stack(f.n, f.t));
    art.style.setProperty("--e", f.escala || 1);
    var d = L.fuentes[f.n];
    var cab = el("header", "letra-cab");
    cab.appendChild(el("h2", "", f.n));
    var pesos = d ? (d.rango ? "pesos " + d.rango[0] + "–" + d.rango[1] : "pesos " + d.pesos.join(", ")) + (d.cursivas.length ? " · con cursiva" : "") : "";
    cab.appendChild(el("p", "", TIPOS[f.t] + (pesos ? " · " + pesos : "")));
    art.appendChild(cab);
    art.appendChild(el("p", "l-nombre ajustable", estado.nombre.trim() || "Peña & Muñoz"));
    art.appendChild(el("p", "l-abc", "Aa Bb Cc Ññ áéíóú ü ¿? ¡! 0123456789 $ €"));
    art.appendChild(el("p", "l-abc", estado.idioma === "es" ? "Mañana habrá una canción para cada corazón." : "Bring your idea and we’ll make it real."));
    art.appendChild(licencia([f.n]));
    var usos = C.combos.filter(function (c) {
      return c.titulo.f === f.n || c.texto.f === f.n || (c.detalle && c.detalle.f === f.n);
    });
    if (usos.length) {
      var fila = el("div", "fila");
      usos.forEach(function (c) { fila.appendChild(boton("btn", c.id + " " + c.nombre, function () { irA(c.id); })); });
      art.appendChild(fila);
    }
    return art;
  }

  /* ---------- Pintar ---------- */
  function visibles() {
    if (estado.vista === "letras") return C.fuentes.filter(function (f) { return estado.tipo === "todos" || f.t === estado.tipo; });
    return C.combos.filter(function (c) {
      if (estado.grupo === "todos") return true;
      if (estado.grupo === "nuevas") return c.id >= C.nuevasDesde;
      if (estado.grupo === "favs") return estado.favs.indexOf(c.id) >= 0;
      if (estado.grupo === "recibidas") return estado.recibidas.indexOf(c.id) >= 0;
      return c.grupo === estado.grupo;
    });
  }

  function pintar() {
    var lista = $("#lista");
    if (vigia) vigia.disconnect();
    lista.textContent = "";
    var items = visibles();
    items.forEach(function (it) {
      var art = estado.vista === "letras" ? fichaLetra(it) : fichaCombo(it);
      lista.appendChild(art);
      if (vigia) vigia.observe(art); else cargar(art.dataset.fuentes);
    });
    var v = $("#vacio");
    v.hidden = items.length > 0;
    v.textContent = "Todavía no hay favoritas. Toca el corazón de las que te gusten.";
    ajustarPronto();
  }

  function pintarChips() {
    var caja = $("#chips");
    caja.textContent = "";
    var enLetras = estado.vista === "letras";
    var lista = enLetras
      ? [["todos", "Todas"]].concat(Object.keys(TIPOS).map(function (k) { return [k, TIPOS[k]]; }))
      : [["todos", "Todas"], ["nuevas", "Nuevas"]].concat(C.grupos.map(function (g) { return [g.id, g.nombre]; }), [["favs", "Mis favoritas"]]);
    if (!enLetras && estado.recibidas.length) lista.push(["recibidas", "Las que me enviaron"]);
    lista.forEach(function (par) {
      var b = boton("", par[1], function () { if (enLetras) estado.tipo = par[0]; else estado.grupo = par[0]; refrescar(); });
      b.setAttribute("aria-pressed", (enLetras ? estado.tipo : estado.grupo) === par[0]);
      caja.appendChild(b);
    });
    var activo = caja.querySelector('[aria-pressed="true"]');
    if (activo) caja.scrollLeft = activo.offsetLeft - caja.offsetLeft - 16;
  }

  function refrescar() {
    document.querySelectorAll(".pestanas button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.vista === estado.vista);
    });
    pintarChips();
    pintar();
    pintarFavbar();
  }

  function irA(id) {
    estado.vista = "combos";
    estado.grupo = "todos";
    refrescar();
    var art = document.getElementById("c" + id);
    cargar(art.dataset.fuentes);
    art.scrollIntoView();
  }

  /* El nombre del negocio se encoge si una palabra no cabe. */
  function ajustar() {
    document.querySelectorAll(".ajustable").forEach(function (n) {
      var a = 1;
      n.style.setProperty("--ajuste", a);
      n.style.overflowWrap = "normal";
      while (n.scrollWidth > n.clientWidth + 1 && a > 0.55) {
        a -= 0.05;
        n.style.setProperty("--ajuste", a.toFixed(2));
      }
      n.style.overflowWrap = "";
    });
  }
  var relojAjuste;
  function ajustarPronto() { clearTimeout(relojAjuste); relojAjuste = setTimeout(ajustar, 60); }

  /* ---------- Favoritas y compartir ---------- */
  function alternarFav(id) {
    var i = estado.favs.indexOf(id);
    if (i >= 0) estado.favs.splice(i, 1); else estado.favs.push(id);
    estado.favs.sort(function (a, b) { return a - b; });
    guardar("fav", estado.favs);
    if (estado.grupo === "favs") pintar();
    else marcar(document.getElementById("c" + id));
    pintarFavbar();
  }

  function mensaje() {
    var n = estado.nombre.trim();
    var t = "Mis letras favoritas" + (n ? " para «" + n + "»" : "") + ":\n" +
      estado.favs.map(function (id) { return "• " + id + " " + COMBO[id].nombre; }).join("\n");
    /* Los datos van detrás de # y no llegan a ningún servidor. */
    if (/^https:$/.test(location.protocol)) {
      var h = "#fav=" + estado.favs.join(",") + (n ? "&n=" + encodeURIComponent(n) : "");
      t += "\n\nVerlas: " + location.origin + location.pathname + h;
    }
    return t;
  }

  function pintarFavbar() {
    var n = estado.favs.length;
    $("#favbar").hidden = n === 0;
    if (!n) return;
    var v = $("#ver-favs");
    var activo = estado.vista === "combos" && estado.grupo === "favs";
    v.textContent = activo ? "Ver todas" : "♥ Ver mis " + n;
    v.setAttribute("aria-pressed", activo);
    $("#enviar-wa").href = "https://wa.me/?text=" + encodeURIComponent(mensaje());
  }

  function leerEnlace() {
    var p = new URLSearchParams(location.hash.slice(1));
    var ids = (p.get("fav") || "").split(",").map(Number).filter(function (id, i, a) { return COMBO[id] && a.indexOf(id) === i; });
    if (!ids.length) return;
    estado.recibidas = ids;
    var n = (p.get("n") || "").slice(0, 60);
    if (n) { estado.nombre = n; $("#nombre").value = n; }
    $("#recibidas-texto").textContent = "Te enviaron " + ids.length + (ids.length === 1 ? " favorita" : " favoritas") +
      (n ? " para «" + n + "»" : "") + ": " + ids.map(function (id) { return id + " " + COMBO[id].nombre; }).join(", ") +
      ". Marca con el corazón las tuyas y devuelve tu lista.";
    $("#recibidas").hidden = false;
  }

  /* ---------- Arranque ---------- */
  function ponerTema() { document.documentElement.dataset.tema = estado.tema; }
  function ponerIdioma() { $("#idioma").textContent = estado.idioma.toUpperCase(); }

  $("#nombre").value = estado.nombre;
  $("#nombre").addEventListener("input", function (e) {
    estado.nombre = e.target.value;
    guardar("nombre", estado.nombre);
    document.querySelectorAll(".m-nombre").forEach(function (n) { n.textContent = nombreDe(n.dataset.grupo); });
    document.querySelectorAll(".l-nombre").forEach(function (n) { n.textContent = estado.nombre.trim() || "Peña & Muñoz"; });
    ajustarPronto();
    pintarFavbar();
  });
  $("#nombre").addEventListener("keydown", function (e) { if (e.key === "Enter") e.target.blur(); });
  $("#idioma").addEventListener("click", function () {
    /* Repinta sin perder el sitio por el que ibas. */
    var y = window.scrollY;
    estado.idioma = estado.idioma === "es" ? "en" : "es";
    guardar("idioma", estado.idioma);
    ponerIdioma();
    pintar();
    window.scrollTo(0, y);
  });
  $("#tema").addEventListener("click", function () {
    estado.tema = estado.tema === "claro" ? "oscuro" : "claro";
    guardar("tema", estado.tema);
    ponerTema();
  });
  document.querySelectorAll(".pestanas button").forEach(function (b) {
    b.addEventListener("click", function () { estado.vista = b.dataset.vista; refrescar(); });
  });
  $("#ver-favs").addEventListener("click", function () {
    var activo = estado.vista === "combos" && estado.grupo === "favs";
    estado.vista = "combos";
    estado.grupo = activo ? "todos" : "favs";
    refrescar();
    window.scrollTo(0, 0);
  });
  $("#copiar-favs").addEventListener("click", function () { copiar(mensaje(), "Lista copiada"); });
  $("#ver-recibidas").addEventListener("click", function () { estado.vista = "combos"; estado.grupo = "recibidas"; refrescar(); });
  $("#cerrar-recibidas").addEventListener("click", function () { $("#recibidas").hidden = true; });
  window.addEventListener("hashchange", function () { leerEnlace(); refrescar(); });
  window.addEventListener("resize", ajustarPronto);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", ajustarPronto);

  if (L.comprobado) $("#comprobado").textContent = "Licencias comprobadas el " + L.comprobado.split("-").reverse().join("/") + " en el repositorio oficial google/fonts.";
  ponerTema();
  ponerIdioma();
  leerEnlace();
  refrescar();
})();
