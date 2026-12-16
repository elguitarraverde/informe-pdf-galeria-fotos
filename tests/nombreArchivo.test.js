import { expect, test } from 'vitest';
import { nombreArchivo } from '../src/lib/nombreArchivo.js';

test('con título y subtítulo, en mayúsculas', () => {
  expect(nombreArchivo('viaje a roma', 'día 1')).toBe('VIAJE A ROMA - DÍA 1 - FOTOS.pdf');
});

test('sin subtítulo o vacío', () => {
  expect(nombreArchivo('viaje a roma', '')).toBe('VIAJE A ROMA - FOTOS.pdf');
  expect(nombreArchivo('', '')).toBe('FOTOS.pdf');
});
