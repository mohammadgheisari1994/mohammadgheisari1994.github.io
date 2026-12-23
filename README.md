# mohammadgheisari1994.github.io

Personal portfolio and CV website for GitHub Pages. Plain HTML, CSS and JavaScript, no dependencies.

## Local preview
From the repository root:
```bash
python3 -m http.server
```
Then open the printed URL in your browser.

## Editing content
All text lives in `data/content.json`. After editing it, rebuild the static page so search engines see the change:
```bash
node tools/build.mjs
```
If you forget, visitors still get the new text: the browser compares the two and re-renders.

The figures in `src/figures.js` repeat a few numbers from `content.json`. Change both together.

## Structure
- `index.html`: page shell plus the pre-rendered content (generated between the `#app` markers)
- `data/content.json`: all text
- `assets/css/site.css`: styles; `assets/fonts`: self-hosted Archivo (OFL)
- `src/render.js`, `src/figures.js`, `src/icons.js`: content to HTML
- `src/eye.js`: the particle eye behind the page and the shape it takes in each section
- `src/main.js`: section rail and start-up
- `tools/build.mjs`: writes the pre-rendered page
