import { nombreArchivo } from '../lib/nombreArchivo.js';
import { generarInforme, PLANTILLA_DEFECTO } from '../lib/informe.js';
import { redimensionar, girar180 } from '../lib/imagenes.js';


export default () => ({
  fotos: [],
  titulo: '',
  subtitulo: '',
  plantilla: PLANTILLA_DEFECTO,
  cargando: '',
  errores: [],
  ampliada: null,
  _pulsado: null,

  init() {
    window.addEventListener('beforeunload', (e) => {
      if (this.fotos.length) e.preventDefault();
    });
  },

  async anadir(evento) {
    const archivos = [...evento.target.files];
    evento.target.value = '';
    if (!archivos.length) return;
    this.errores = [];
    this.cargando = 'Procesando fotos...';
    try {
      // una a una: decodificar muchas fotos grandes a la vez dispara la memoria
      for (const archivo of archivos) {
        try {
          const { blob, ancho, alto } = await redimensionar(archivo);
          this.fotos.push({ id: crypto.randomUUID(), blob, url: URL.createObjectURL(blob), ancho, alto });
        } catch {
          this.errores.push(`No se ha podido leer ${archivo.name}`);
        }
      }
    } finally {
      this.cargando = '';
    }
  },

  async girar(foto) {
    const { blob, ancho, alto } = await girar180(foto.blob);
    URL.revokeObjectURL(foto.url);
    Object.assign(foto, { blob, url: URL.createObjectURL(blob), ancho, alto });
  },

  eliminar(foto) {
    URL.revokeObjectURL(foto.url);
    this.fotos = this.fotos.filter((f) => f.id !== foto.id);
  },

  limpiar() {
    if (this.fotos.length && !confirm('¿Borrar todas las fotos y los textos?')) return;
    this.fotos.forEach((f) => URL.revokeObjectURL(f.url));
    Object.assign(this, { fotos: [], titulo: '', subtitulo: '', errores: [] });
  },

  mover(id, posicion) {
    const desde = this.fotos.findIndex((f) => f.id === id);
    if (desde < 0) return;
    const [foto] = this.fotos.splice(desde, 1);
    this.fotos.splice(posicion, 0, foto);
  },

  // Solo abre el visor si no hubo arrastre (el clic llega también al soltar).
  pulsar(e) {
    this._pulsado = { x: e.clientX, y: e.clientY };
  },
  ampliar(foto, e) {
    const p = this._pulsado;
    if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 5) return;
    this.ampliada = foto.url;
  },

  generar() {
    return generarInforme({
      fotos: this.fotos.map(({ blob, ancho, alto }) => ({ blob, ancho, alto })),
      plantilla: this.plantilla,
      titulo: this.titulo.trim(),
      subtitulo: this.subtitulo.trim(),
    });
  },

  async descargar() {
    this.errores = [];
    if (!this.fotos.length) return this.errores.push('No existen fotos');

    this.cargando = 'Generando informe...';
    try {
      const blob = await this.generar();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = nombreArchivo(this.titulo.trim(), this.subtitulo.trim());
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) {
      this.errores.push(`No se ha podido generar el PDF: ${e.message}`);
    } finally {
      this.cargando = '';
    }
  },
});
