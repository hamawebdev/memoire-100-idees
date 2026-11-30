// Contrats C2–C4 (factory/PLAN.md) : valeurs permises et libellés affichés.
// Partagé par les pages et par scripts/validate-ideas.mjs.

export const SOUS_DOMAINES = {
  'sociolinguistique': 'Sociolinguistique',
  'analyse-du-discours': 'Analyse du discours',
  'pragmatique': 'Pragmatique et interactions',
  'semiotique': 'Sémiotique',
  'lexicologie': 'Lexicologie, terminologie et néologie',
  'linguistique-de-corpus-tal': 'Linguistique de corpus et TAL',
  'didactique': 'Didactique du FLE',
  'phonetique': 'Phonétique et phonologie',
  'syntaxe-semantique': 'Syntaxe et sémantique',
};

export const LANGUES = {
  'francais': 'Français',
  'arabe-standard': 'Arabe standard',
  'arabe-algerien': 'Arabe algérien (darija)',
  'tamazight': 'Tamazight (kabyle, chaoui, mozabite…)',
  'anglais': 'Anglais',
  'autre': 'Autre',
};

export const TECH_TYPES = { 'ia': 'IA', 'application': 'Application', 'site-web': 'Site web' };
export const TECH_ROLES = { 'objet': "objet d'étude", 'outil': "outil d'analyse", 'livrable': 'livrable du mémoire' };

export const STATUTS = { 'existant': 'Travail existant', 'nouveau': 'Idée nouvelle' };

export const SOURCE_TYPES = {
  'memoire-master': 'Mémoire de master',
  'memoire-licence': 'Mémoire de licence',
  'these': 'Thèse de doctorat',
  'memoire-autre': 'Autre mémoire de fin d’études',
};

/** Minuscules, sans accents, pour une recherche insensible à la casse et aux accents. */
export function normaliser(s) {
  return String(s ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, "'")
    .toLowerCase();
}
