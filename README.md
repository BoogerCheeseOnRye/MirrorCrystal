# Mirror Crystal — IT³ 172-state atlas

A single-page WebGL atlas built on the IT³ data set. It shows 172 crystal states across five plates on a warm paper "technical atlas" layout.

**Live page:** https://boogercheeseonrye.github.io/MirrorCrystal/

## Plates

1. **I · Mirror** — folded strata wall of 172 mineral gems. Click or tap a gem to read its state card.
2. **II · 43-FCC** — the 43 FCC lattice plates and their rail links.
3. **III · Rails** — folded chevron rows with twin rust links.
4. **IV · 0xE100** — the 0xE100 read-only memory image as a paper infographic.
5. **V · T(103,3)** — the T(103,3) flow lattice.

## Files

- `index.html` — the whole page: layout, styles, shaders and interaction.
- `it3.data.js` — the 172 states.
- `serve.js` — a small local static server with gzip. No npm install is needed.

Three.js r160 loads from jsDelivr:
`https://cdn.jsdelivr.net/npm/three@0.160.0/`

## Run locally

```sh
node serve.js
```

Then open `http://localhost:3000/`. Set a different port with `PORT=8080 node serve.js`.

## Publish

GitHub Pages serves this repository from the root of the `main` branch.
