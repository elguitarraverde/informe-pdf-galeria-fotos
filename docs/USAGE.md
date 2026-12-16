# User guide

[Español](USO.md) · **English**

The app builds a PDF report from a photo gallery. Everything happens in the browser: photos are
never uploaded to a server and are lost when the page is reloaded or closed (the browser warns
before leaving if there are photos).

The interface is in Spanish; the button and field names are given below with their translation.

## 1. Start screen

![Start screen](img/01-inicio.png)

- **Título** (title): shown centred in the header of every PDF page and in the file name.
- **Subtítulo** (subtitle): shown on the right, below the blue line, and also in the file name.
- **Plantilla** (template): how many photos go on each page (2 or 8). Default: 2.

Both texts are optional.

## 2. Adding photos

Press **Añadir** (add) and pick one or more photos. A notice is shown while they are processed
(*Procesando fotos...*):

![Processing photos](img/03-procesando.png)

Each photo is scaled down to 1024 px on its longest side so the PDF doesn't get too heavy. PNG
files stay PNG and everything else is converted to JPEG. The camera orientation is respected.
If a file can't be read, it is skipped and an error with its name is shown.

![Gallery with photos](img/02-galeria.png)

Below each photo there are two buttons:

- **Rotate** (arrow): rotates the photo 180°.
- **Delete** (bin): removes it from the gallery, without asking for confirmation.

## 3. Reordering

Drag a photo to its new position. On a phone or tablet, press and hold the photo for a moment,
then drag it. The PDF follows this order.

![Reorder by dragging](img/04-ordenar.png)

## 4. Viewing a photo enlarged

Click a photo to see it full screen. Close it with a click anywhere, the **X** or the **Esc** key.

![Viewer](img/05-visor.png)

## 5. Downloading the PDF

Press **Descargar** (download). The file is named `TITLE - SUBTITLE - FOTOS.pdf` (upper case; a
missing text is left out, and with no texts it is `FOTOS.pdf`).

If there are no photos, an error is shown (*No existen fotos*, "there are no photos"):

![No photos error](img/06-error-sin-fotos.png)

### Templates

All of them use A4 portrait with 1.27 cm margins, the header with title, line and subtitle, and
the footer `Página N/T` (page N of T).

| 2 photos per page | 8 photos per page |
|---|---|
| ![PDF with 2 photos per page](img/08-pdf-2-fotos.png) | ![PDF with 8 photos per page](img/08-pdf-8-fotos.png) |
| One column, 1 cm between photos. | 2 × 4 grid, 3 mm between photos. |

**Landscape** photos fill the width of their cell. If they don't fit in height that way, they
are **cropped** slightly at the top and bottom, equally (about 10 % of the height with 4:3
photos). **Portrait** photos are shown whole and centred, like photo number 5 in the example.

## 6. Clearing

**Limpiar** (clear) removes all photos, the title and the subtitle. If there are photos, it asks
for confirmation first. The selected template is kept.

## On mobile

The screen adapts: fields stack vertically and photos are shown in two columns.

<img src="img/07-movil.png" alt="Mobile view" width="300">
