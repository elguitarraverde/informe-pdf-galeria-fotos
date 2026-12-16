export function nombreArchivo(titulo, subtitulo) {
  return [titulo, subtitulo, 'FOTOS'].filter(Boolean).join(' - ').toUpperCase() + '.pdf';
}
