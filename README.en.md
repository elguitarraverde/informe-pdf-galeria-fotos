<div align="center">

# 📸 Photo gallery to PDF

**Turn your photos into a clean, well laid-out PDF report in seconds, without leaving the browser.**

[Español](README.md) · **English**

![Astro](https://img.shields.io/badge/Astro-static-BC52EE?logo=astro&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-3-8BC0D0?logo=alpinedotjs&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![jsPDF](https://img.shields.io/badge/PDF-jsPDF-E34F26)
![Vitest](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)
![Serverless](https://img.shields.io/badge/100%25-in%20the%20browser-0d6efd)

![Photo gallery to PDF: from the app to the report](docs/img/portada.png)

</div>

> The app interface is in Spanish only.

## ✨ What it does

- 🖼️ **Add many photos at once.** They are automatically scaled down to 1024 px so the PDF stays light, respecting the camera orientation.
- 🖱️ **Reorder them by dragging**, with the mouse or with your finger on mobile. The PDF follows that order.
- 🔄 **Rotate or delete** any photo with one click, and **enlarge** it to see it full screen.
- 📄 **Download an A4 PDF** with title, subtitle and page numbers, ready to send or print.
- 🧩 **Two templates:** 2 photos per page to see them large, or 8 per page in a grid for compact reports.
- 🔒 **Private by design:** no server, no database. Your photos never leave the browser.

## 🧾 Templates

<table>
  <tr>
    <th>2 photos per page</th>
    <th>8 photos per page</th>
  </tr>
  <tr>
    <td><img src="docs/img/08-pdf-2-fotos.png" alt="PDF with 2 photos per page" width="380"></td>
    <td><img src="docs/img/08-pdf-8-fotos.png" alt="PDF with 8 photos per page" width="380"></td>
  </tr>
  <tr>
    <td>One column, 1 cm between photos.</td>
    <td>2 × 4 grid, 3 mm between photos.</td>
  </tr>
</table>

A4 portrait with 1.27 cm margins. Landscape photos fill the full width and, if they don't fit in
height, are cropped slightly and equally at top and bottom. Portrait photos are shown whole and centred.

## 🚀 Getting started

```sh
npm install
npm run dev      # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Builds the static site into `dist/` (serve it with `npx serve dist`) |
| `npm test` | Unit tests for the pure logic with Vitest |

As a static site, `dist/` can be published on any hosting: GitHub Pages, Netlify, your own server…

## 📖 How to use it

1. Type the **Título** (title) and **Subtítulo** (subtitle) and choose the **Plantilla** (template).
2. Press **Añadir** (add) and select your photos.
3. Reorder, rotate or delete them as needed.
4. Press **Descargar** (download) to get `TITLE - SUBTITLE - FOTOS.pdf`.
5. **Limpiar** (clear) gets everything ready for the next report.

👉 Full step-by-step guide with screenshots: **[docs/USAGE.md](docs/USAGE.md)**

> [!NOTE]
> Photos live in memory only: they are lost when you reload or close the tab. The browser warns before leaving if there are photos.

## 🛠️ Tech

Astro (static output, no SSR), Alpine.js with `@alpinejs/sort`, Bootstrap 5.3, Font Awesome 7 and jsPDF.

```
src/pages/index.astro     single page
src/alpine/galeria.js     Alpine component (state and actions)
src/alpine/entrypoint.js  registers the sort plugin and the component
src/lib/informe.js        PDF generation (templates and layout)
src/lib/imagenes.js       resize and rotate with canvas
src/lib/nombreArchivo.js  PDF file name
tests/                    tests for informe.js and nombreArchivo.js
docs/                     user guide and screenshots
```
