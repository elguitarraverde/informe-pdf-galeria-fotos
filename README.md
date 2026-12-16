<div align="center">

# 📸 Galería de fotos a PDF

**Convierte tus fotos en un informe PDF limpio y maquetado, en segundos y sin salir del navegador.**

**Español** · [English](README.en.md)

![Astro](https://img.shields.io/badge/Astro-static-BC52EE?logo=astro&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-3-8BC0D0?logo=alpinedotjs&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![jsPDF](https://img.shields.io/badge/PDF-jsPDF-E34F26)
![Vitest](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)
![Sin servidor](https://img.shields.io/badge/100%25-en%20el%20navegador-0d6efd)

![Galería de fotos a PDF: de la app al informe](docs/img/portada.png)

</div>

## ✨ Qué hace

- 🖼️ **Añade muchas fotos a la vez.** Se reducen automáticamente a 1024 px para que el PDF pese poco, respetando la orientación de la cámara.
- 🖱️ **Ordénalas arrastrando**, con ratón o con el dedo en el móvil. El PDF sale en ese orden.
- 🔄 **Gira o elimina** cualquier foto con un clic, y **amplíala** para verla a pantalla completa.
- 📄 **Descarga un PDF A4** con título, subtítulo y numeración de páginas, listo para enviar o imprimir.
- 🧩 **Dos plantillas:** 2 fotos por página para verlas en grande u 8 por página, en rejilla, para informes compactos.
- 🔒 **Privado por diseño:** no hay servidor ni base de datos. Tus fotos nunca salen del navegador.

## 🧾 Plantillas

<table>
  <tr>
    <th>2 fotos por página</th>
    <th>8 fotos por página</th>
  </tr>
  <tr>
    <td><img src="docs/img/08-pdf-2-fotos.png" alt="PDF con 2 fotos por página" width="380"></td>
    <td><img src="docs/img/08-pdf-8-fotos.png" alt="PDF con 8 fotos por página" width="380"></td>
  </tr>
  <tr>
    <td>Una columna, 1 cm entre fotos.</td>
    <td>Rejilla de 2 × 4, 3 mm entre fotos.</td>
  </tr>
</table>

A4 vertical con márgenes de 1,27 cm. Las fotos horizontales ocupan todo el ancho y, si no caben en
alto, se recortan un poco arriba y abajo por igual. Las verticales se muestran enteras y centradas.

## 🚀 Empezar

```sh
npm install
npm run dev      # http://localhost:4321
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera la web estática en `dist/` (sírvela con `npx serve dist`) |
| `npm test` | Tests de la lógica pura con Vitest |

Al ser una web estática, `dist/` se puede publicar en cualquier hosting: GitHub Pages, Netlify, un servidor propio…

## 📖 Cómo se usa

1. Escribe el **título** y el **subtítulo** y elige la **plantilla**.
2. Pulsa **Añadir** y selecciona las fotos.
3. Ordénalas, gíralas o elimina las que sobren.
4. Pulsa **Descargar**: obtendrás `TÍTULO - SUBTÍTULO - FOTOS.pdf`.
5. **Limpiar** deja todo listo para el siguiente informe.

👉 Guía completa paso a paso, con capturas: **[docs/USO.md](docs/USO.md)**

> [!NOTE]
> Las fotos viven solo en memoria: se pierden al recargar o cerrar la pestaña. El navegador avisa antes de salir si hay fotos.

## 🛠️ Tecnología

Astro (salida estática, sin SSR), Alpine.js con `@alpinejs/sort`, Bootstrap 5.3, Font Awesome 7 y jsPDF.

```
src/pages/index.astro     página única
src/alpine/galeria.js     componente Alpine (estado y acciones)
src/alpine/entrypoint.js  registra el plugin de ordenación y el componente
src/lib/informe.js        generación del PDF (plantillas y maquetación)
src/lib/imagenes.js       redimensionar y girar con canvas
src/lib/nombreArchivo.js  nombre del PDF
tests/                    tests de informe.js y nombreArchivo.js
docs/                     guía de uso y capturas
```
