import { expect, test } from 'vitest';
import { generarInforme } from '../src/lib/informe.js';

// PNG real de 1x1; ancho/alto se fingen porque el informe maqueta con esos valores.
const PNG = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='), (c) => c.charCodeAt(0));
const fotos = (n, ancho = 1024, alto = 768) => Array.from({ length: n }, () => ({ blob: new Blob([PNG], { type: 'image/png' }), ancho, alto }));

async function paginas(blob) {
  const texto = new TextDecoder('latin1').decode(await blob.arrayBuffer());
  return texto.match(/\/Type \/Page\b/g).length;
}

test.each([
  [2, 4, 2],
  [2, 5, 3],
  [8, 8, 1],
  [8, 17, 3],
])('%i fotos por página, %i fotos → %i páginas', async (plantilla, n, esperadas) => {
  const blob = await generarInforme({ fotos: fotos(n), plantilla, titulo: 'T', subtitulo: 'S' });
  expect(blob).toBeInstanceOf(Blob);
  expect(await paginas(blob)).toBe(esperadas);
});

test('plantilla desconocida usa 2 por página', async () => {
  expect(await paginas(await generarInforme({ fotos: fotos(3, 768, 1024), plantilla: 99 }))).toBe(2);
});

const pt = (mm) => (mm * 72) / 25.4;
const imagenes = async (blob) => {
  const texto = new TextDecoder('latin1').decode(await blob.arrayBuffer());
  // matriz "w 0 0 h x y cm" de cada imagen, en puntos con origen abajo
  return [...texto.matchAll(/([\d.]+) 0 0 ([\d.]+) ([\d.]+) ([\d.]+) cm/g)].map((m) => m.slice(1).map(Number));
};

test('2 por página: las horizontales ocupan todo el ancho útil y se recortan', async () => {
  const blob = await generarInforme({ fotos: fotos(2), plantilla: 2 });
  const [[w, , x]] = await imagenes(blob);
  expect(w).toBeCloseTo(pt(210 - 2 * 12.7), 1);
  expect(x).toBeCloseTo(pt(12.7), 1);
  expect(new TextDecoder('latin1').decode(await blob.arrayBuffer())).toMatch(/re\s+W\s+n/); // recorte
});

test('las verticales se encajan enteras, sin recorte', async () => {
  const blob = await generarInforme({ fotos: fotos(1, 768, 1024), plantilla: 2 });
  const [[w, h]] = await imagenes(blob);
  expect(w / h).toBeCloseTo(0.75);
  expect(new TextDecoder('latin1').decode(await blob.arrayBuffer())).not.toMatch(/W\s+n/);
});

test('8 por página: 4 filas de 3 mm de separación que acaban en el margen inferior', async () => {
  const ims = await imagenes(await generarInforme({ fotos: fotos(8), plantilla: 8 }));
  const altoCelda = (297 - 12.7 - 29.2 - 3 * 3) / 4;
  expect(ims[0][0]).toBeCloseTo(pt((210 - 2 * 12.7 - 3) / 2), 1); // ancho de columna
  expect(ims[2][2]).toBeCloseTo(ims[0][2], 1); // misma columna, misma x
  // la fila 4 empieza 3 filas (alto de celda + 3 mm) por debajo de la 1; los "cm" de imágenes recortadas sobresalen igual
  expect((ims[0][3] - ims[6][3]) * 25.4 / 72).toBeCloseTo(3 * (altoCelda + 3), 1);
});
