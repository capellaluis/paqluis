# PAQ'LUIS landing

Static site (HTML + CSS + vanilla JS). No build tool, no Node, no dependencies. GitHub Pages serves the repo root.

## Layout

- `index.html`: markup, static texts (h1, subtitle, closing title), modal markup.
- `css/styles.css`: all styles plus `@font-face`.
- `js/data.js`: the file to edit for products, prices and links (WhatsApp number, products, combos, channels, social).
- `js/app.js`: rendering, WhatsApp links, detail modal. Do not put content here.
- `img/`: product photos. `fonts/`: self-hosted woff2.

## Add a product

1. Copy an existing block in `PRODUCTOS` (or `COMBOS`) in `js/data.js`.
2. Put the photo in `img/`, preferably WebP, at most 150 KB.
3. Set `foto`, `ancho` and `alto` (real pixel size), `nombre`, `detalle`, `opciones`.

## Test

```
python3 -m http.server 8000
```

Open http://localhost:8000 and check the modal, the WhatsApp buttons and a 375 px viewport.

## Conventions

- Site copy stays in Spanish; code and comments in English for new code.
- Branch names and commit messages are in Spanish; only the Conventional Commits prefix (`feat`, `fix`, `refactor`...) stays in English.
- Hero, subtitle and closing texts live in `index.html`; products, combos, links and contact data live in `js/data.js`.
- Conventional commits. No AI attribution or Co-Authored-By lines.
- Do not commit, push or deploy without an explicit request.
