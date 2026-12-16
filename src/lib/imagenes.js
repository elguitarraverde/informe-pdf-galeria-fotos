function aBlob(lienzo, tipo, calidad) {
  return new Promise((r) => lienzo.toBlob(r, tipo, calidad));
}

// Devuelve { blob, ancho, alto }. createImageBitmap ya aplica la orientación EXIF.
export async function redimensionar(archivo, ladoMaximo = 1024, calidad = 0.8) {
  const imagen = await createImageBitmap(archivo);
  const escala = Math.min(1, ladoMaximo / Math.max(imagen.width, imagen.height));
  const ancho = Math.round(imagen.width * escala);
  const alto = Math.round(imagen.height * escala);
  if (escala === 1 && ['image/jpeg', 'image/png'].includes(archivo.type)) {
    imagen.close();
    return { blob: archivo, ancho, alto };
  }
  const lienzo = document.createElement('canvas');
  lienzo.width = ancho;
  lienzo.height = alto;
  lienzo.getContext('2d').drawImage(imagen, 0, 0, ancho, alto);
  imagen.close();
  const tipo = archivo.type === 'image/png' ? 'image/png' : 'image/jpeg';
  return { blob: await aBlob(lienzo, tipo, calidad), ancho, alto };
}

export async function girar180(blob, calidad = 0.8) {
  const imagen = await createImageBitmap(blob);
  const lienzo = document.createElement('canvas');
  lienzo.width = imagen.width;
  lienzo.height = imagen.height;
  const ctx = lienzo.getContext('2d');
  ctx.translate(lienzo.width, lienzo.height);
  ctx.rotate(Math.PI);
  ctx.drawImage(imagen, 0, 0);
  imagen.close();
  const tipo = blob.type === 'image/png' ? 'image/png' : 'image/jpeg';
  return { blob: await aBlob(lienzo, tipo, calidad), ancho: lienzo.width, alto: lienzo.height };
}
