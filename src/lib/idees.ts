// Accès aux 100 idées (contrat C1), lues au moment de la construction.
import brut from '../data/ideas.json';

export type Tech = { type: 'ia' | 'application' | 'site-web'; role: 'objet' | 'outil' | 'livrable'; detail: string };
export type Source = {
  titre: string; auteur: string; institution: string; pays: string; annee: number;
  type: 'memoire-master' | 'memoire-licence' | 'these' | 'memoire-autre';
  url: string; verifie: string; preuve: string;
};
export type Idee = {
  num: number; slug: string; titre: string; question: string; sousDomaine: string;
  resume: string; methode: string; corpus: string; faisabilite: string;
  langues: string[]; technologie: Tech[]; statut: 'existant' | 'nouveau';
  source: Source | null; angleOuvert: string | null; startup: string | null; motsCles: string[];
};

export const idees: Idee[] = [...(brut as Idee[])].sort((a, b) => a.num - b.num);

export const totaux = {
  total: idees.length,
  existants: idees.filter((i) => i.statut === 'existant').length,
  nouveaux: idees.filter((i) => i.statut === 'nouveau').length,
  ia: idees.filter((i) => i.technologie.some((t) => t.type === 'ia')).length,
  application: idees.filter((i) => i.technologie.some((t) => t.type === 'application')).length,
  siteWeb: idees.filter((i) => i.technologie.some((t) => t.type === 'site-web')).length,
  avecTech: idees.filter((i) => i.technologie.length > 0).length,
  sansTech: idees.filter((i) => i.technologie.length === 0).length,
  startup: idees.filter((i) => i.startup).length,
};
