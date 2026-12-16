import sort from '@alpinejs/sort';
import galeria from './galeria.js';

export default (Alpine) => {
  Alpine.plugin(sort);
  Alpine.data('galeria', galeria);
};
