/* Direcciones de Google Fonts y CSS para copiar. Lo usan la página y tools/comprobar.mjs. */
(function (root) {
  var FALLBACK = {
    serif: "Georgia, serif",
    sans: "system-ui, sans-serif",
    display: "system-ui, sans-serif",
    script: "cursive",
    mono: "ui-monospace, monospace"
  };

  function familyParam(name, weights, italicWeights) {
    var uniq = function (a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }).sort(function (x, y) { return x - y; }); };
    var w = uniq(weights), it = uniq(italicWeights);
    var base = "family=" + name.replace(/ /g, "+");
    if (it.length) {
      return base + ":ital,wght@" +
        w.map(function (v) { return "0," + v; }).concat(it.map(function (v) { return "1," + v; })).join(";");
    }
    if (w.length === 1 && w[0] === 400) return base;
    return base + ":wght@" + w.join(";");
  }

  /* Junta los pesos que una combinación pide a cada familia. */
  function needs(combo) {
    var map = {};
    var add = function (f, w, italic) {
      if (!map[f]) map[f] = { w: [], i: [] };
      (italic ? map[f].i : map[f].w).push(w);
    };
    add(combo.titulo.f, combo.titulo.w);
    if (combo.titulo.em) add(combo.titulo.f, combo.titulo.w, true);
    add(combo.texto.f, combo.texto.w);
    add(combo.texto.f, combo.texto.b);
    if (combo.detalle) add(combo.detalle.f, combo.detalle.w);
    return map;
  }

  function url(map) {
    return "https://fonts.googleapis.com/css2?" +
      Object.keys(map).map(function (f) { return familyParam(f, map[f].w, map[f].i); }).join("&") +
      "&display=swap";
  }

  function stack(name, tipo) { return '"' + name + '", ' + FALLBACK[tipo]; }

  function css(combo, tipos) {
    var t = combo.titulo, x = combo.texto, d = combo.detalle;
    var out = [
      "/* Combinación " + combo.id + " · " + combo.nombre + " */",
      '@import url("' + url(needs(combo)) + '");',
      "",
      ":root {",
      "  --f-titulo: " + stack(t.f, tipos[t.f]) + ";",
      "  --f-texto: " + stack(x.f, tipos[x.f]) + ";"
    ];
    if (d) out.push("  --f-detalle: " + stack(d.f, tipos[d.f]) + ";");
    out.push(
      "}",
      "",
      "body { font-family: var(--f-texto); font-weight: " + x.w + "; line-height: 1.65; }",
      "h1, h2, h3 { font-family: var(--f-titulo); font-weight: " + t.w + "; line-height: 1.1;" + (t.may ? " text-transform: uppercase;" : "") + " }"
    );
    if (t.em) out.push("h1 em, h2 em { font-style: italic; }");
    out.push("button, .boton { font-family: var(--f-texto); font-weight: " + x.b + "; }");
    if (d) out.push((d.precio ? ".detalle, .precio" : ".detalle") + " { font-family: var(--f-detalle); font-weight: " + d.w + "; }");
    return out.join("\n") + "\n";
  }

  function link(combo) {
    return '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
      '<link rel="stylesheet" href="' + url(needs(combo)).replace(/&/g, "&amp;") + '">\n';
  }

  root.FontCSS = { familyParam: familyParam, needs: needs, url: url, stack: stack, css: css, link: link };
})(typeof window !== "undefined" ? window : globalThis);
