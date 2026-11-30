#!/usr/bin/env node
// Vérifie src/data/ideas.json (ou le fichier donné) contre les contrats C1–C4 de factory/PLAN.md.
//   node scripts/validate-ideas.mjs [fichier.json] [--final]
// --final : exige aussi exactement 100 idées numérotées 1..100 et aucune fiche d'exemple.
// Sortie : liste des erreurs (code 1) ou « OK » suivi d'un résumé (code 0).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SOUS_DOMAINES, LANGUES, TECH_TYPES, TECH_ROLES, STATUTS, SOURCE_TYPES } from '../src/lib/labels.mjs';

const args = process.argv.slice(2);
const final = args.includes('--final');
const file = args.find((a) => !a.startsWith('--')) ?? fileURLToPath(new URL('../src/data/ideas.json', import.meta.url));

const KEYS = ['num', 'slug', 'titre', 'question', 'sousDomaine', 'resume', 'methode', 'corpus', 'faisabilite',
  'langues', 'technologie', 'statut', 'source', 'angleOuvert', 'startup', 'motsCles'];
const SOURCE_KEYS = ['titre', 'auteur', 'institution', 'pays', 'annee', 'type', 'url', 'verifie', 'preuve'];

const errors = [];
let data;
try {
  data = JSON.parse(readFileSync(file, 'utf8'));
} catch (e) {
  console.error(`ERREUR ${file} : JSON illisible — ${e.message}`);
  process.exit(1);
}
if (!Array.isArray(data)) {
  console.error('ERREUR : le fichier doit contenir un tableau JSON.');
  process.exit(1);
}

const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;

data.forEach((r, i) => {
  const at = `idée[${i}]${r && r.num != null ? ` (n° ${r.num})` : ''}`;
  const err = (m) => errors.push(`${at} : ${m}`);
  if (!r || typeof r !== 'object' || Array.isArray(r)) return err('doit être un objet');

  for (const k of Object.keys(r)) if (!KEYS.includes(k)) err(`champ inconnu « ${k} »`);
  for (const k of KEYS) if (!(k in r)) err(`champ manquant « ${k} »`);

  if (!Number.isInteger(r.num) || r.num < 1) err('num doit être un entier ≥ 1');
  if (!isStr(r.slug) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.slug) || r.slug.length > 70)
    err('slug doit être en ascii-kebab-case, 70 caractères au plus');
  for (const k of ['titre', 'question', 'resume', 'methode', 'corpus', 'faisabilite'])
    if (!isStr(r[k])) err(`${k} doit être un texte non vide`);
  if (isStr(r.question) && !r.question.trim().endsWith('?')) err('question doit se terminer par « ? »');
  if (isStr(r.resume)) {
    const n = words(r.resume);
    if (n < 60 || n > 150) err(`resume doit faire 60 à 150 mots (${n})`);
  }
  if (!(r.sousDomaine in SOUS_DOMAINES)) err(`sousDomaine inconnu « ${r.sousDomaine} »`);

  if (!Array.isArray(r.langues) || r.langues.length === 0) err('langues doit être un tableau non vide');
  else {
    for (const l of r.langues) if (!(l in LANGUES)) err(`langue inconnue « ${l} »`);
    if (new Set(r.langues).size !== r.langues.length) err('langues contient un doublon');
  }

  if (!Array.isArray(r.technologie)) err('technologie doit être un tableau (éventuellement vide)');
  else {
    r.technologie.forEach((t, j) => {
      if (!t || typeof t !== 'object') return err(`technologie[${j}] doit être un objet`);
      for (const k of Object.keys(t)) if (!['type', 'role', 'detail'].includes(k)) err(`technologie[${j}] : champ inconnu « ${k} »`);
      if (!(t.type in TECH_TYPES)) err(`technologie[${j}].type inconnu « ${t.type} »`);
      if (!(t.role in TECH_ROLES)) err(`technologie[${j}].role inconnu « ${t.role} »`);
      if (!isStr(t.detail)) err(`technologie[${j}].detail doit être un texte non vide`);
    });
    const types = r.technologie.map((t) => t && t.type);
    if (new Set(types).size !== types.length) err('technologie : une seule entrée par type (ia, application, site-web)');
  }

  if (!(r.statut in STATUTS)) err(`statut inconnu « ${r.statut} »`);
  if (r.statut === 'existant') {
    const s = r.source;
    if (!s || typeof s !== 'object') err('statut existant ⇒ source obligatoire');
    else {
      for (const k of Object.keys(s)) if (!SOURCE_KEYS.includes(k)) err(`source : champ inconnu « ${k} »`);
      for (const k of ['titre', 'auteur', 'institution', 'pays', 'url', 'verifie', 'preuve'])
        if (!isStr(s[k])) err(`source.${k} doit être un texte non vide`);
      if (!Number.isInteger(s.annee) || s.annee < 1950 || s.annee > 2026) err('source.annee doit être une année (entier)');
      if (!(s.type in SOURCE_TYPES)) err(`source.type inconnu « ${s.type} »`);
      if (isStr(s.url) && !/^https?:\/\/\S+$/.test(s.url)) err('source.url doit commencer par http(s)://');
      if (isStr(s.verifie) && !/^\d{4}-\d{2}-\d{2}$/.test(s.verifie)) err('source.verifie doit être une date AAAA-MM-JJ');
      if (final && isStr(s.url) && /example\.(org|com)/.test(s.url)) err('source.url est une adresse d’exemple');
    }
    if (!isStr(r.angleOuvert)) err('statut existant ⇒ angleOuvert obligatoire');
  } else if (r.statut === 'nouveau') {
    if (r.source !== null) err('statut nouveau ⇒ source doit être null');
    if (r.angleOuvert !== null) err('statut nouveau ⇒ angleOuvert doit être null');
  }

  if (r.startup !== null && !isStr(r.startup)) err('startup doit être null ou un texte non vide');

  if (!Array.isArray(r.motsCles) || r.motsCles.length < 3 || r.motsCles.length > 6 || !r.motsCles.every(isStr))
    err('motsCles doit contenir 3 à 6 textes');

  if (final && isStr(r.titre) && r.titre.includes('[EXEMPLE]')) err('fiche d’exemple encore présente');
});

// Unicité et numérotation
const nums = data.map((r) => r && r.num);
const slugs = data.map((r) => r && r.slug);
const dup = (arr) => [...new Set(arr.filter((v, i) => arr.indexOf(v) !== i))];
for (const n of dup(nums)) errors.push(`num ${n} en double`);
for (const s of dup(slugs)) errors.push(`slug « ${s} » en double`);
const sorted = [...nums].sort((a, b) => a - b);
if (sorted.some((n, i) => n !== i + 1)) errors.push(`les num doivent aller de 1 à ${data.length} sans trou`);
if (nums.some((n, i) => i > 0 && n < nums[i - 1])) errors.push('le tableau doit être trié par num');
if (final && data.length !== 100) errors.push(`--final : il faut exactement 100 idées (il y en a ${data.length})`);

if (errors.length) {
  console.error(`ERREURS (${errors.length}) dans ${file} :`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}

// Résumé, utile pour la curation
const count = (f) => data.reduce((m, r) => { for (const k of [].concat(f(r))) m[k] = (m[k] ?? 0) + 1; return m; }, {});
const tech = data.filter((r) => r.technologie.length > 0).length;
console.log(`OK : ${data.length} idées valides${final ? ' (contrôle final)' : ''}.`);
console.log('statut      ', count((r) => r.statut));
console.log('sousDomaine ', count((r) => r.sousDomaine));
console.log('technologie ', count((r) => r.technologie.map((t) => t.type)), `— avec technologie : ${tech}`);
console.log('langues     ', count((r) => r.langues));
console.log('startup     ', data.filter((r) => r.startup).length);
