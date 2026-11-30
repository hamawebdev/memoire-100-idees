# 100 idées de mémoire — Master 2, sciences du langage (français)

Site statique (Astro) qui présente 100 idées de mémoire de fin d’études, avec pour chacune son sous-domaine, son statut (« Travail existant », avec le lien du travail soutenu, ou « Idée nouvelle ») et son lien éventuel avec l’IA, une application ou un site web.

## Ouvrir le site

Il faut Node.js (version 22 ou plus récente). Dans le dossier du projet :

```
npm install
npm start
```

puis ouvrez l’adresse affichée (en général http://localhost:4321/).

Le serveur peut continuer à tourner en arrière-plan après la fin de la commande (Astro affiche alors « Stop: astro preview stop »). Pour l’arrêter, tapez dans le même dossier :

```
npx astro preview stop
```

(`npx astro preview status` indique s’il tourne encore. S’il est resté au premier plan dans le terminal, Ctrl+C suffit.)

**Sans serveur, depuis le disque :** le dossier `dist/` n’est pas livré avec le projet ; il se fabrique une fois avec

```
npm install
npm run build
```

Ensuite, ouvrez le fichier `dist/index.html` dans votre navigateur (double-clic). Tout fonctionne sans connexion ni serveur : filtres, recherche, fiches. (`npm start` fabrique aussi ce dossier : après un premier `npm start`, `dist/index.html` existe déjà.)

## Ce que contient le site

- **Accueil** : les chiffres clés, une recherche, des entrées par statut, par technologie et par sous-domaine.
- **Les 100 idées** : le catalogue, avec des filtres (sous-domaine, statut, technologie, projet startup) et une recherche insensible aux accents et aux majuscules. L’adresse de la page garde les filtres choisis : vous pouvez la mettre en favori.
- **Fiche d’une idée** : titre et problématique tels qu’ils figureraient sur la page de garde, résumé, méthode, corpus, faisabilité, langues, technologie, et pour un travail existant, la référence complète, son lien et l’angle resté ouvert.
- **Sous-domaines**, **Méthode** (le rapport de recherche) et **Décisions** (les choix faits et leurs raisons).

## Pour modifier les idées

Les idées sont dans `src/data/ideas.json`. Après une modification :

```
npm run check:data:final   # vérifie le fichier (100 idées, champs complets)
npm run build              # régénère dist/
npm test                   # vérifie le site construit (Chrome requis)
```
