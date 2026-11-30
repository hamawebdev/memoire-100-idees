// @ts-check
import { defineConfig } from 'astro/config';

// Site statique, lisible aussi depuis le disque (file://) :
// - pages en dossiers (idees/index.html), liens relatifs explicites vers .../index.html
// - styles intégrés à chaque page, scripts is:inline uniquement
export default defineConfig({
  output: 'static',
  // Préfixe de publication : "/" par défaut (npm start, file://) ; "/memoire-100-idees/" pour GitHub Pages (npm run build:pages).
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always', assets: '_assets' },
  devToolbar: { enabled: false },
});
