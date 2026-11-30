// Rend un fichier Markdown du dépôt au moment de la construction (pages Méthode et Décisions).
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { marked } from 'marked';

/** HTML du fichier (chemin relatif à la racine du projet), ou null s'il n'existe pas encore. */
export function rendreMarkdown(chemin: string): string | null {
  const f = resolve(process.cwd(), chemin);
  if (!existsSync(f)) return null;
  const html = marked.parse(readFileSync(f, 'utf8'), { async: false, gfm: true, breaks: true }) as string;
  // Les liens externes s'ouvrent dans un nouvel onglet.
  return html.replace(/<a href="(https?:\/\/[^"]*)"/g, '<a href="$1" target="_blank" rel="noopener"');
}
