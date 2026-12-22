# Catálogo de letras · LR Agency

Para elegir entre los dos qué letras lleva cada web. Son **72 combinaciones** (título + texto + detalle) en 10 estilos y **146 fuentes sueltas** (serif, sans, display, manuscrita y mono), todas de Google Fonts y libres para uso comercial.

## Cómo abrirlo

- **En el teléfono o el ordenador:** **https://tusalon.github.io/catalogo-fuentes/**
- **Sin publicar** (para probar cambios): abre `index.html` (necesita internet para cargar las letras).

## Cómo elegir

1. Escribe arriba el **nombre del negocio**. Se ve al momento en todas.
2. Filtra por estilo: Uñas y belleza, Educadoras, Tiendas, Elegante y minimal, Juvenil, Natural y dulces, Barbería y tatuajes, Comida y café, Bodas y eventos, Foto y creativas. **Nuevas** enseña solo la última tanda.
3. Cambia entre **ES / EN** y entre **claro / oscuro**.
4. Toca el **corazón** en las que te gusten.
5. Abajo, **WhatsApp** (o **Copiar**) para mandar la lista.
6. Quien la recibe abre el enlace y ve marcadas tus elecciones. Cuando marca las suyas, las que están en las dos salen como **«¡Coinciden!»**.

> Desde la web publicada, el mensaje lleva además el enlace para ver las favoritas. Abriendo el archivo en local solo lleva números y nombres.

Cada combinación tiene **número y nombre** («la 7», «Cuaderno») para decirlo por WhatsApp.

Las favoritas se guardan en cada teléfono, no en internet. La etiqueta **«Ya usada en una web nuestra»** sirve para no repetir la misma firma en dos clientas.

## Usar la elegida en una web

En la ficha, **Copiar CSS** y pégalo al principio del CSS de la web. Define `--f-titulo`, `--f-texto` y `--f-detalle`. **Copiar `<link>`** es la otra forma (carga algo más rápido): si la usas, quita la línea `@import` del CSS.

Si la web tiene una CSP que no permite Google Fonts, hay que permitir `fonts.googleapis.com` y `fonts.gstatic.com` o alojar las fuentes en la propia web (la licencia lo permite).

## Cómo añadir más

Todo está en [`data/catalogo.js`](data/catalogo.js).

**Una fuente nueva:** añade una línea en `fuentes`, con el nombre exacto de Google Fonts:

```js
{ n: "Libre Bodoni", t: "serif" },        // t: serif · sans · display · script · mono
{ n: "Yellowtail", t: "script", escala: 1.2 },  // escala: si se ve chica o grande
```

**Una combinación nueva:** añade una línea al final de `combos`, con el siguiente número libre (si es una tanda grande, sube también `nuevasDesde`):

```js
{ id: 73, nombre: "Coral", grupo: "tiendas", paleta: "coral", idea: "Para qué sirve.",
  titulo: { f: "Fraunces", w: 600, em: true },
  texto:  { f: "Karla", w: 400, b: 700 },     // b = peso del botón
  detalle: { f: "Caveat", w: 500 } },         // o null
```

**Los números no se reutilizan ni se cambian**: si quitas la 12, no des el 12 a otra. Las listas ya enviadas apuntan a esos números.

Después, comprueba (hace falta internet):

```bash
node tools/comprobar.mjs
```

Revisa la licencia de cada fuente, que existan los pesos y cursivas pedidos, que las direcciones respondan y el contraste de los colores. Si algo falla lo dice y no cambia nada. Si todo va bien, actualiza `data/licencias.js`. Una fuente sin comprobar aparece en la página como «SIN COMPROBAR, no usar».

Luego guarda el cambio en git (incluye `data/licencias.js`).

## Licencias

No se dan por supuestas: `tools/comprobar.mjs` lee, para cada fuente, `METADATA.pb` y el texto de licencia en el repositorio oficial [google/fonts](https://github.com/google/fonts). Hoy: 141 con **SIL Open Font License 1.1** y 5 con **Apache 2.0**. Las dos permiten usarlas en webs de clientas, logotipos e impresos. Con la OFL, lo que no se puede es vender el archivo de la fuente por sí solo, y si se modifica hay que mantener la licencia. Cada ficha enlaza el texto de su licencia.

Para usar una fuente que no sea de Google Fonts habría que revisar su licencia a mano; el script la rechaza.

### Fontshare: fuera del catálogo

Sus fuentes propias son gratis y bonitas, pero su licencia ([ITF Free Font License 2.0](https://www.fontshare.com/licenses/itf-ffl), leída el 22/12/2026) no permite ofrecerlas a terceros a través de una web o herramienta de diseño como letras que puedan probar, que es justo lo que hace este catálogo una vez publicado. También dice que cada tercero que quiera usar la fuente tiene que conseguirla él en Fontshare. **No añadirlas aquí.** Si algún día queremos una para una web concreta, leer antes esa licencia.

## Publicar

Está en GitHub Pages (repositorio público `tusalon/catalogo-fuentes`, rama `main`). Al subir un cambio se actualiza solo en uno o dos minutos:

```bash
git push
```

Como es público: **no meter nombres, fotos ni datos de clientas.** Los nombres de ejemplo son inventados y la página pide a los buscadores que no la indexen.

## Archivos

| Archivo | Qué es |
|---|---|
| `data/catalogo.js` | Fuentes, combinaciones, colores y textos de ejemplo |
| `data/licencias.js` | Generado por el comprobador |
| `index.html`, `assets/` | La página |
| `tools/comprobar.mjs` | El comprobador |
