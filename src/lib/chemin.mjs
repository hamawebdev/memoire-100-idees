// Liens relatifs explicites (…/index.html) pour que le site marche aussi ouvert depuis le disque (file://).

/** Préfixe menant de la page courante à la racine du site : "./" ou "../../". */
export function racine(pathname) {
  const depth = String(pathname).split('/').filter(Boolean).length;
  return depth === 0 ? './' : '../'.repeat(depth);
}

/** Lien relatif vers une page du site, ex. lien(Astro.url.pathname, 'idees/') → "../idees/index.html". */
export function lien(pathname, cible = '') {
  const c = cible.replace(/^\/+/, '');
  const [chemin, reste = ''] = c.split(/(?=[?#])/);
  const fichier = chemin === '' || chemin.endsWith('/') ? chemin + 'index.html' : chemin;
  return racine(pathname) + fichier + reste;
}
