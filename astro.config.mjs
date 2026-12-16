import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isProdTarget = process.argv.includes('build') || process.argv.includes('preview');

export default defineConfig({
  site: 'https://kanada9832-droid.github.io',
  base: isProdTarget ? '/lumen-co' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
