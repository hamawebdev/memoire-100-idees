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

// Libellés de langue indexés pour la recherche : sans les exemples entre parenthèses (« kabyle, chaoui, mozabite… »),
// qui feraient trouver toutes les idées tamazight en cherchant « chaoui ». « Autre » n'est pas indexé (mot courant).
export const LANGUES_RECHERCHE = {
  'francais': 'Français',
  'arabe-standard': 'Arabe standard',
  'arabe-algerien': 'Arabe algérien darija',
  'tamazight': 'Tamazight',
  'anglais': 'Anglais',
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
    .toLowerCase()
    .replace(/œ/g, 'oe') // ligatures : « œuvre » = « oeuvre »
    .replace(/æ/g, 'ae');
}

// Sigles courants et leur forme développée : chercher l'un trouve aussi l'autre.
export const SIGLES = {
  'ia': 'intelligence artificielle',
  'tal': 'traitement automatique des langues',
  'fle': 'francais langue etrangere',
  'fos': 'francais sur objectif specifique',
  'fou': 'francais sur objectif universitaire',
  // Noms de marque souvent tapés en deux mots.
  'tiktok': 'tik tok',
  'chatgpt': 'chat gpt',
};

// Formes courtes courantes : un mot de l'idée commençant par la forme longue lui ajoute la forme courte
// (« publicité », « publicitaire » → « pub »).
export const ABREGES = { 'pub': 'publicit' };

/** Découpe un texte en mots normalisés (sans accents, minuscules) ; apostrophes et tirets séparent les mots. */
export function mots(s) {
  return normaliser(s).split(/[^a-z0-9]+/).filter(Boolean);
}

/**
 * Index de recherche d'une idée : ses mots, séparés et entourés d'espaces (« ␣mot1␣mot2␣ »),
 * avec les libellés de technologie, de sous-domaine, de langue (LANGUES_RECHERCHE) et « Projet startup », les sigles ↔ formes développées
 * et les formes courtes (ABREGES).
 * La page catalogue compare chaque mot cherché à cet index (mot entier si court, n'importe où dans un mot sinon).
 */
export function indexRecherche(i) {
  // Tout texte visible sur la fiche : champs rédigés, détails de technologie, projet startup, source (titre, auteur, établissement, pays)
  // et angle resté ouvert ; plus les libellés.
  const champs = [i.titre, i.question, i.resume, i.methode, i.corpus, i.faisabilite, i.angleOuvert,
    ...(i.technologie ?? []).map((t) => t.detail), typeof i.startup === 'string' ? i.startup : null,
    ...(i.motsCles ?? []), i.source?.titre, i.source?.auteur, i.source?.institution, i.source?.pays,
    SOUS_DOMAINES[i.sousDomaine], ...(i.technologie ?? []).map((t) => TECH_TYPES[t.type]),
    i.startup ? 'Projet startup start-up' : null,
    ...(i.langues ?? []).map((l) => LANGUES_RECHERCHE[l]).filter(Boolean)];
  const liste = mots(champs.filter(Boolean).join(' \n '));
  const suite = ` ${liste.join(' ')} `;
  const ens = new Set(liste);
  for (const [sigle, forme] of Object.entries(SIGLES)) {
    if (suite.includes(` ${forme} `)) ens.add(sigle);
    if (ens.has(sigle)) for (const m of forme.split(' ')) ens.add(m);
  }
  for (const [court, debut] of Object.entries(ABREGES)) if (liste.some((m) => m.startsWith(debut))) ens.add(court);
  return ` ${[...ens].join(' ')} `;
}

/** Longueur jusqu'à laquelle un mot cherché doit correspondre à un mot entier (IA, TAL, FLE, app…). */
export const MOT_COURT = 3;

/** Même règle que le script du catalogue : vrai si chaque mot de la requête est trouvé dans l'index. */
export function correspond(index, requete) {
  return mots(requete).every((m) =>
    m.length <= MOT_COURT ? index.includes(` ${m} `) || index.includes(` ${m}s `) : index.includes(m));
}
