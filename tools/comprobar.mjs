#!/usr/bin/env node
/* Comprueba el catálogo y regenera data/licencias.js.
   - La licencia de cada fuente se lee del repositorio oficial google/fonts (METADATA.pb + texto de licencia).
   - Cada peso y cursiva que pide una combinación tiene que existir.
   - Cada fuente tiene que cubrir el alfabeto latino (ñ, acentos).
   - Cada dirección de Google Fonts tiene que responder.
   - Los colores tienen que dar contraste >= 4.5:1.
   Uso: node tools/comprobar.mjs */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data/catalogo.js", "assets/fontcss.js"]) {
  vm.runInContext(readFileSync(join(raiz, f), "utf8"), ctx, { filename: f });
}
const { CATALOGO, FontCSS } = ctx.window;

const REPO = "https://raw.githubusercontent.com/google/fonts/main";
const LICENCIAS = {
  OFL: { dir: "ofl", archivo: "OFL.txt", nombre: "SIL Open Font License 1.1", prueba: /SIL OPEN FONT LICENSE\s+Version 1\.1/i },
  APACHE2: { dir: "apache", archivo: "LICENSE.txt", nombre: "Apache License 2.0", prueba: /Apache License\s+Version 2\.0/i },
};
const errores = [];

async function leer(url) {
  const r = await fetch(url);
  return r.ok ? r.text() : null;
}

async function revisarFuente({ n }) {
  const slug = n.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const [clave, lic] of Object.entries(LICENCIAS)) {
    const base = `${REPO}/${lic.dir}/${slug}`;
    const meta = await leer(`${base}/METADATA.pb`);
    if (!meta) continue;
    if (!new RegExp(`^license:\\s*"${clave}"`, "m").test(meta)) {
      errores.push(`${n}: METADATA.pb no declara ${clave}`);
      return null;
    }
    const texto = await leer(`${base}/${lic.archivo}`);
    if (!texto || !lic.prueba.test(texto)) {
      errores.push(`${n}: falta ${lic.archivo} o no es ${lic.nombre}`);
      return null;
    }
    const estaticas = [...meta.matchAll(/fonts\s*\{[^}]*?style:\s*"(\w+)"[^}]*?weight:\s*(\d+)/g)];
    const eje = meta.match(/axes\s*\{\s*tag:\s*"wght"\s*min_value:\s*([\d.]+)\s*max_value:\s*([\d.]+)/);
    const pesos = (estilo) => [...new Set(estaticas.filter((m) => m[1] === estilo).map((m) => Number(m[2])))].sort((a, b) => a - b);
    const subsets = [...meta.matchAll(/^subsets:\s*"([\w-]+)"/gm)].map((m) => m[1]);
    if (!subsets.includes("latin")) errores.push(`${n}: sin alfabeto latino`);
    return {
      licencia: lic.nombre,
      fuente: `https://github.com/google/fonts/tree/main/${lic.dir}/${slug}`,
      texto: `https://github.com/google/fonts/blob/main/${lic.dir}/${slug}/${lic.archivo}`,
      autor: (meta.match(/^designer:\s*"(.*)"/m) || [])[1] || "",
      rango: eje ? [Number(eje[1]), Number(eje[2])] : null,
      pesos: pesos("normal"),
      cursivas: pesos("italic"),
    };
  }
  errores.push(`${n}: no está en google/fonts como OFL ni Apache`);
  return null;
}

const existe = (d, w, italic) => {
  const lista = italic ? d.cursivas : d.pesos;
  if (!lista.length) return false;
  return d.rango ? w >= d.rango[0] && w <= d.rango[1] : lista.includes(w);
};

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contraste = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// --- Fuentes y licencias ---
const datos = {};
const cola = [...CATALOGO.fuentes];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let f; (f = cola.shift()); ) {
    const d = await revisarFuente(f);
    if (d) datos[f.n] = d;
  }
}));

// --- Combinaciones ---
const ids = new Set(), nombres = new Set(), usadas = new Set();
const grupos = new Set(CATALOGO.grupos.map((g) => g.id));
for (const c of CATALOGO.combos) {
  const quien = `Combinación ${c.id} ${c.nombre}`;
  if (ids.has(c.id)) errores.push(`${quien}: número repetido`);
  if (nombres.has(c.nombre)) errores.push(`${quien}: nombre repetido`);
  ids.add(c.id); nombres.add(c.nombre);
  if (!grupos.has(c.grupo)) errores.push(`${quien}: grupo desconocido "${c.grupo}"`);
  if (!CATALOGO.paletas[c.paleta]) errores.push(`${quien}: paleta desconocida "${c.paleta}"`);
  for (const [f, need] of Object.entries(FontCSS.needs(c))) {
    usadas.add(f);
    if (!CATALOGO.fuentes.some((x) => x.n === f)) { errores.push(`${quien}: "${f}" no está en la lista de fuentes`); continue; }
    if (!datos[f]) continue;
    for (const w of need.w) if (!existe(datos[f], w, false)) errores.push(`${quien}: ${f} no tiene el peso ${w}`);
    for (const w of need.i) if (!existe(datos[f], w, true)) errores.push(`${quien}: ${f} no tiene cursiva ${w}`);
  }
}

// --- Direcciones de Google Fonts ---
const urls = [
  ...CATALOGO.combos.map((c) => [`Combinación ${c.id}`, FontCSS.url(FontCSS.needs(c))]),
  ...CATALOGO.fuentes.map((f) => [f.n, `https://fonts.googleapis.com/css2?${FontCSS.familyParam(f.n, [400], [])}&display=swap`]),
];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let u; (u = urls.shift()); ) {
    const r = await fetch(u[1]);
    if (!r.ok) errores.push(`${u[0]}: Google Fonts responde ${r.status}`);
  }
}));

// --- Contraste ---
for (const [nombre, p] of Object.entries(CATALOGO.paletas)) {
  for (const [modo, [bg, card, ink, muted, accent, onAccent]] of Object.entries(p)) {
    const pares = { "texto/fondo": [ink, bg], "apagado/fondo": [muted, bg], "apagado/tarjeta": [muted, card], "acento/fondo": [accent, bg], "acento/tarjeta": [accent, card], "botón": [onAccent, accent] };
    for (const [par, [a, b]] of Object.entries(pares)) {
      const r = contraste(a, b);
      if (r < 4.5) errores.push(`Paleta ${nombre} (${modo}) ${par}: contraste ${r.toFixed(2)}`);
    }
  }
}

if (errores.length) {
  console.error("Hay problemas:\n- " + errores.join("\n- "));
  process.exit(1);
}

const orden = Object.fromEntries(CATALOGO.fuentes.map((f) => [f.n, datos[f.n]]));
const hoy = new Date().toLocaleDateString("sv-SE");
writeFileSync(join(raiz, "data/licencias.js"),
  `/* GENERADO por tools/comprobar.mjs — no editar a mano. */\nwindow.LICENCIAS = ${JSON.stringify({ comprobado: hoy, fuentes: orden }, null, 1)};\n`);

const porLicencia = Object.values(datos).reduce((a, d) => ((a[d.licencia] = (a[d.licencia] || 0) + 1), a), {});
const sueltas = CATALOGO.fuentes.filter((f) => !usadas.has(f.n)).map((f) => f.n);
console.log(`Todo bien: ${CATALOGO.fuentes.length} fuentes, ${CATALOGO.combos.length} combinaciones.`);
console.log("Licencias:", porLicencia);
if (sueltas.length) console.log("En «Letras sueltas» pero sin combinación:", sueltas.join(", "));
