import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isBuild = process.argv.includes('build');

export default defineConfig({
  site: 'https://kanada9832-droid.github.io',
  base: isBuild ? '/lumen-co' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
