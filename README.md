# PosterWrap

A print proofing instrument for an original gig poster. The left station changes the lettering. The right station wraps the same master print around a posting column. Compare wide and stacked layouts, drag the headline on the flat sheet, rotate the street view, or view a front-facing shop window.

## Run locally

Requires Node.js 22.12 or later. Run `npm ci`, then `npm run dev`. Run `npm test` for the geometry suite and `npm run build` for a standalone site in `dist/`. The relative Vite base supports subfolder hosting.

With a local server running, run `npm run browser -- http://localhost:5173/` for the desktop and phone interaction checks. By default the script uses installed Edge. Set `BROWSER_CHANNEL=chromium` to use Playwright Chromium after `npx playwright install chromium`.

## OpenUI and provenance

The real `@openuidev/react-lang` Renderer takes a recorded local Qwen2.5 3B OpenUI Lang program. Its root composes separate flat print and street proof stations. [capture.json](capture.json) preserves the actual Ollama request and reply. Open **OpenUI source** to inspect the program. The recorded layout and both proof surfaces work offline once loaded. No visitor API key is required.

To record again, start local Ollama at port 11434 with `qwen2.5:3b` installed and run `npm run capture`. Source recording and the OpenUI integration follow [OpenUI Forge](https://github.com/OthmanAdi/openui-forge). The fictional Static Bloom event, concert poster and illustrated street scene were created for this demo. All art is drawn locally.

## What the percentage measures

The printed sheet covers 260 degrees of the cylinder. Each canvas strip maps to its projected x-coordinate. Only front-facing strips are drawn. The readout intersects each line's measured typographic width with the front-facing angular intervals. A multi-line layout is weighted by line width. The flat window faces the viewer directly, so it displays the entire headline. The percentage measures geometric exposure, independent of legibility, lighting and viewing distance.