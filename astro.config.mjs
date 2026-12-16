import { defineConfig } from 'astro/config';
import alpinejs from '@astrojs/alpinejs';

export default defineConfig({
  output: 'static',
  integrations: [alpinejs({ entrypoint: '/src/alpine/entrypoint.js' })],
});
