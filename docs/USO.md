# Guía de uso

**Español** · [English](USAGE.md)

La aplicación crea un informe PDF a partir de una galería de fotos. Todo ocurre en el navegador:
las fotos no se suben a ningún servidor y se pierden al recargar o cerrar la página
(el navegador avisa antes de salir si hay fotos).

## 1. Pantalla inicial

![Pantalla inicial](img/01-inicio.png)

- **Título**: aparece centrado en la cabecera de cada página del PDF y en el nombre del archivo.
- **Subtítulo**: aparece a la derecha, bajo la línea azul, y también en el nombre del archivo.
- **Plantilla**: cuántas fotos van en cada página (2 u 8). Por defecto, 2.

Ambos textos son opcionales.

## 2. Añadir fotos

Pulsa **Añadir** y elige una o varias fotos. Mientras se procesan aparece un aviso:

![Procesando fotos](img/03-procesando.png)

Cada foto se reduce a 1024 px en su lado mayor para que el PDF no pese demasiado. Las PNG se
mantienen en PNG y el resto se convierte a JPEG. La orientación de la cámara se respeta.
Si algún archivo no se puede leer, se salta y se muestra un aviso con su nombre.

![Galería con fotos](img/02-galeria.png)

Bajo cada foto hay dos botones:

- **Girar** (flecha): gira la foto 180°.
- **Eliminar** (papelera): la quita de la galería, sin pedir confirmación.

## 3. Ordenar

Arrastra una foto a su nueva posición. En móvil o tableta, mantén pulsada la foto un momento
y después arrástrala. El PDF respeta este orden.

![Ordenar arrastrando](img/04-ordenar.png)

## 4. Ver una foto en grande

Haz clic en una foto para verla a pantalla completa. Se cierra con un clic en cualquier sitio,
con la **X** o con la tecla **Esc**.

![Visor](img/05-visor.png)

## 5. Descargar el PDF

Pulsa **Descargar**. El archivo se llama `TÍTULO - SUBTÍTULO - FOTOS.pdf` (en mayúsculas; si
falta algún texto se omite, y sin ninguno queda `FOTOS.pdf`).

Si no hay fotos, aparece un aviso:

![Error sin fotos](img/06-error-sin-fotos.png)

### Plantillas

Todas usan un A4 vertical con 1,27 cm de margen, la cabecera con título, línea y subtítulo,
y el pie `Página N/T`.

| 2 fotos por página | 8 fotos por página |
|---|---|
| ![PDF con 2 fotos por página](img/08-pdf-2-fotos.png) | ![PDF con 8 fotos por página](img/08-pdf-8-fotos.png) |
| Una columna, 1 cm entre fotos. | Rejilla de 2 × 4, 3 mm entre fotos. |

Las fotos **horizontales** ocupan todo el ancho de su hueco. Si así no caben en alto, se
**recortan** un poco por arriba y por abajo, por igual (en torno a un 10 % del alto con fotos
4:3). Las fotos **verticales** se muestran enteras y centradas, como la número 5 del ejemplo.

## 6. Limpiar

**Limpiar** borra todas las fotos, el título y el subtítulo. Si hay fotos, pide confirmación
antes. La plantilla elegida se mantiene.

## En el móvil

La pantalla se adapta: los campos se apilan y las fotos se muestran en dos columnas.

<img src="img/07-movil.png" alt="Vista en móvil" width="300">
