import { jsPDF } from 'jspdf';

const ALTO_PAGINA = 297;
const MARGEN = 12.7; // 1,27 cm en los cuatro lados
const ANCHO_UTIL = 210 - 2 * MARGEN;
const LIMITE = ALTO_PAGINA - MARGEN;
const SEPARACION_LINEA = 2.5; // misma distancia del título y del subtítulo a la línea
const LINEA = MARGEN + 3.5 + SEPARACION_LINEA; // 3,5 mm ≈ altura de las mayúsculas del título (15 pt)
const INICIO_FOTOS = LINEA + SEPARACION_LINEA + 3 + 5; // subtítulo (8 pt ≈ 3 mm) + 5 mm de aire

// fotos por página → rejilla y separación (mm) entre filas y columnas
export const PLANTILLAS = {
  2: { columnas: 1, filas: 2, separacion: 10 },
  8: { columnas: 2, filas: 4, separacion: 3 },
};
export const PLANTILLA_DEFECTO = 2;

function cabecera(doc, titulo, subtitulo) {
  doc.setFont('times', 'bold').setFontSize(15);
  if (titulo) doc.text(titulo, MARGEN + ANCHO_UTIL / 2, LINEA - SEPARACION_LINEA, { align: 'center', baseline: 'alphabetic' });
  doc.setDrawColor(0, 0, 139).setLineWidth(0.2).line(61, LINEA, 151, LINEA);
  doc.setFont('times', 'italic').setFontSize(8);
  if (subtitulo) doc.text(subtitulo, 10 + 140, LINEA + SEPARACION_LINEA, { align: 'right', baseline: 'top' });
}

/**
 * fotos: [{ blob, ancho, alto }] en el orden de salida. plantilla: fotos por página.
 * Rejilla tipo hoja de etiquetas, pegada arriba, que ocupa todo el ancho útil. Las fotos
 * horizontales llenan su celda (si son más altas, se recortan arriba y abajo por igual);
 * las verticales se encajan enteras, centradas, porque recortarlas perdería media foto.
 */
export async function generarInforme({ fotos, plantilla, titulo = '', subtitulo = '' }) {
  const { columnas, filas, separacion } = PLANTILLAS[plantilla] ?? PLANTILLAS[PLANTILLA_DEFECTO];
  const porPagina = columnas * filas;
  const altoCelda = (LIMITE - INICIO_FOTOS - (filas - 1) * separacion) / filas;
  const anchoCelda = (ANCHO_UTIL - (columnas - 1) * separacion) / columnas;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  cabecera(doc, titulo, subtitulo);
  let y = INICIO_FOTOS;
  let altoFila = 0;

  for (const [i, foto] of fotos.entries()) {
    const hueco = i % porPagina;
    if (i > 0 && hueco === 0) {
      doc.addPage();
      cabecera(doc, titulo, subtitulo);
      y = INICIO_FOTOS;
      altoFila = 0;
    } else if (hueco > 0 && hueco % columnas === 0) {
      y += altoFila + separacion;
      altoFila = 0;
    }
    let w = anchoCelda;
    let h = (w * foto.alto) / foto.ancho;
    const recortar = h > altoCelda && foto.ancho >= foto.alto;
    if (h > altoCelda && !recortar) {
      h = altoCelda;
      w = (h * foto.ancho) / foto.alto;
    }
    const alto = Math.min(h, altoCelda); // alto visible en la página
    const x = MARGEN + (hueco % columnas) * (anchoCelda + separacion) + (anchoCelda - w) / 2;
    altoFila = Math.max(altoFila, alto);
    const datos = new Uint8Array(await foto.blob.arrayBuffer());
    const formato = foto.blob.type === 'image/png' ? 'PNG' : 'JPEG';
    if (recortar) {
      doc.saveGraphicsState();
      doc.rect(x, y, w, alto, null).clip().discardPath();
      doc.addImage(datos, formato, x, y - (h - alto) / 2, w, h, undefined, 'FAST');
      doc.restoreGraphicsState();
    } else {
      doc.addImage(datos, formato, x, y, w, h, undefined, 'FAST');
    }
  }

  const total = doc.getNumberOfPages();
  doc.setFont('helvetica', 'normal').setFontSize(8);
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    doc.text(`Página ${p}/${total}`, 105, ALTO_PAGINA - 5, { align: 'center' });
  }
  return doc.output('blob');
}
