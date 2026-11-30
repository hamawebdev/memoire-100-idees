// @ts-check
import { defineConfig } from 'astro/config';

// Site statique, lisible aussi depuis le disque (file://) :
// - pages en dossiers (idees/index.html), liens relatifs explicites vers .../index.html
// - styles intégrés à chaque page, scripts is:inline uniquement
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always', assets: '_assets' },
  devToolbar: { enabled: false },
});
