// Liens relatifs explicites (…/index.html) pour que le site marche aussi ouvert depuis le disque (file://).

// Préfixe de publication (astro.config.mjs `base`, ex. "/memoire-100-idees/" sur GitHub Pages ; "/" par défaut).
const BASE = (() => {
  const b = import.meta.env?.BASE_URL ?? '/';
  return b.endsWith('/') ? b : b + '/';
})();

/** Chemin de la page sans le préfixe de publication : "/memoire-100-idees/idees/" → "/idees/". */
function sansBase(pathname) {
  const p = String(pathname);
  return BASE !== '/' && (p + '/').startsWith(BASE) ? p.slice(BASE.length - 1) || '/' : p;
}

/** Préfixe menant de la page courante à la racine du site : "./" ou "../../". */
export function racine(pathname) {
  const depth = sansBase(pathname).split('/').filter(Boolean).length;
  return depth === 0 ? './' : '../'.repeat(depth);
}

/** Lien relatif vers une page du site, ex. lien(Astro.url.pathname, 'idees/') → "../idees/index.html". */
export function lien(pathname, cible = '') {
  const c = cible.replace(/^\/+/, '');
  const [chemin, reste = ''] = c.split(/(?=[?#])/);
  const fichier = chemin === '' || chemin.endsWith('/') ? chemin + 'index.html' : chemin;
  return racine(pathname) + fichier + reste;
}

/** Lien absolu depuis la racine de publication (page 404, servie à n'importe quelle adresse) : "/memoire-100-idees/idees/". */
export function lienAbsolu(cible = '') {
  return BASE + cible.replace(/^\/+/, '');
}
