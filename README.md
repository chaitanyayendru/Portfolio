# Chaitanya Yendru, portfolio

Live at **https://chaitanyayendru.github.io/Portfolio/**

A single page built around a two-channel phosphor oscilloscope: the hero is a canvas drawing Lissajous figures, and your pointer retunes the frequency ratio. Every project in the index gets its own figure, derived from its name.

## Stack

React 18 and Vite, plain CSS, no runtime dependencies beyond React. Type is Unbounded and Newsreader from Google Fonts.

## Edit the content

Everything you see is in [`src/data.js`](src/data.js): work at Atlanticus, personal projects (`built`), older repos (`earlier`), the timeline, papers, writing and quotes. A project with a `repo` gets a Source button; one with `live` gets a primary button labelled `liveLabel`. Projects without either show as private.

The resume served by the Resume link is `public/ChaitanyaYendru_Resume.pdf`.

## Run and deploy

```bash
npm install
npm run dev       # http://localhost:5173/Portfolio/
npm run deploy    # builds and publishes dist/ to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch.
