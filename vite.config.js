import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Nama repository GitHub Pages: https://USERNAME.github.io/Arafahni/
  base: '/CurriculumVitae/',
  plugins: [tailwindcss()],
});
