// Mots en écriture arabe (ou hébraïque) dans un texte français : chaque passage de droite à gauche est isolé
// (<bdi dir="rtl">), pour que les guillemets, virgules et parenthèses qui l'entourent restent à leur place.

const RTL = '\\u0590-\\u08FF\\uFB1D-\\uFDFF\\uFE70-\\uFEFF';
// Un passage : des mots RTL, séparés seulement par des espaces.
const PASSAGE = new RegExp(`[${RTL}]+(?:[ \\u00A0]+[${RTL}]+)*`, 'g');

/** Découpe un texte en morceaux [{ texte, rtl }]. */
export function morceaux(s) {
  const t = String(s ?? '');
  const out = [];
  let k = 0;
  for (const m of t.matchAll(PASSAGE)) {
    if (m.index > k) out.push({ texte: t.slice(k, m.index), rtl: false });
    out.push({ texte: m[0], rtl: true });
    k = m.index + m[0].length;
  }
  if (k < t.length) out.push({ texte: t.slice(k), rtl: false });
  return out;
}
