# Recherche France : mémoires et thèses en sciences du langage soutenus en France

Zone : France (agent `rech-france`). Date de la recherche : 30 novembre 2026.
Résultat : **23 idées candidates**, toutes de statut « travail existant », chacune adossée à un travail réel dont le lien a été vérifié (19 mémoires de master déposés sur DUMAS, 4 thèses de doctorat signalées sur theses.fr).

## Sources interrogées

| Source | Adresse | Ce qu'on y trouve | Accès depuis la machine de recherche |
|---|---|---|---|
| DUMAS (Dépôt universitaire de mémoires après soutenance) | https://dumas.ccsd.cnrs.fr | Mémoires de master déposés par les universités françaises (Grenoble Alpes, Paris 3 Sorbonne Nouvelle, Rennes 2, Aix-Marseille, Lyon 3, Paris Nanterre, Sorbonne Université, Strasbourg, Brest, etc.) | Pages de notice et PDF protégés par un contrôle anti-robot (« Making sure you're not a bot! », puis « Access Denied » avec un navigateur sans interface). Interrogé par **l'API officielle de HAL**, qui indexe DUMAS. |
| API de recherche HAL | https://api.archives-ouvertes.fr/search/ | Titre, auteur, établissement, année, directeur, mots-clés et résumé de chaque notice HAL / DUMAS | Fonctionne. |
| theses.fr (et son API) | https://theses.fr, https://theses.fr/api/v1/theses/recherche/ | Thèses de doctorat soutenues ou en préparation en France | Fonctionne : les pages de notice se chargent et affichent titre et auteur. |

Les dépôts propres des universités citées (Grenoble Alpes, Lyon 2, Paris 3, Rennes 2, Montpellier 3, Aix-Marseille) n'ont pas été interrogés séparément : leurs mémoires de master en sciences du langage sont déposés sur DUMAS, interrogé en entier par l'API.

## Comment les liens ont été vérifiés

- **Thèses (theses.fr)** : la page de notice a été téléchargée (HTTP 200) et contient le titre et le nom de l'auteur ; l'API de theses.fr donne en plus l'établissement, la date de soutenance et la discipline.
- **Mémoires (DUMAS)** : la page elle-même ne se laisse pas lire par un programme (contrôle anti-robot), mais un navigateur ordinaire l'ouvre. La notice a été lue dans l'API officielle de HAL, dont le champ `uri_s` est exactement l'URL donnée sur le site ; titre, auteur, établissement et année y figurent. Chaque `preuve` le dit explicitement.
- Une seconde vérification indépendante, sur le fichier final et avec des requêtes neuves, a comparé titre, auteur et année de chaque source : 23 sur 23 concordent.

## Recherches menées et volume vu

Requêtes en texte intégral sur les mémoires (type MEM) de 2014 à 2026, en sciences humaines et sociales : Algérie, Maghreb, darija, kabyle, berbère ; alternance codique ; ChatGPT, IA, grands modèles de langage ; traduction automatique ; TikTok, Instagram, YouTube, Facebook ; néologie et emprunt ; TAL, reconnaissance de la parole, normalisation ; politesse et interactions numériques ; emoji et mèmes ; prosodie et phonétique des apprenants ; écriture inclusive ; paysage linguistique. Sur theses.fr : « français Algérie sociolinguistique » (28 thèses).
Environ **450 notices** listées, dont environ **150** relevant des sciences du langage ou de la didactique du FLE triées sur leur titre ; 27 lues sur notice complète (résumé, mots-clés, établissement, directeur) et vérifiées ; 23 transformées en idées.

## Ce que traitent les étudiants en France (tendances observées)

- Les mémoires de master en sciences du langage sur l'Algérie sont **rares** sur DUMAS (une dizaine seulement : alternance codique dans la publicité des opérateurs mobiles, politiques linguistiques après le Hirak, évaluation du FLE au primaire, cours de kabyle à Paris) ; le français d'Algérie est surtout étudié **en thèse** (néologie, particularités du français de Mostaganem, chanson algérienne, discours épilinguistiques en Kabylie, représentations des langues chez les jeunes, plurilinguisme des lycées de Béjaïa).
- **L'IA générative en didactique du FLE** est le thème qui monte le plus vite depuis 2023 : qualité des analyses pré-pédagogiques produites par ChatGPT, pratiques des enseignants face à l'IA (Brésil), IA générative et corpus oral pour la compétence orale, rétroactions automatiques en production écrite.
- **Le TAL appliqué** est très présent, surtout à Grenoble : normalisation des SMS et tweets, variation graphique des langues non standardisées, détection de néologismes, annotation par grands modèles de langue, biais de genre en reconnaissance de la parole, évaluation de la traduction automatique par la post-édition.
- **L'analyse du discours numérique** domine en sciences du langage et en information-communication : commentaires Facebook et contre-discours, YouTube, TikTok de vulgarisation linguistique, Reddit et la détection de l'IA, désinformation sur YouTube.
- **La sémiotique du numérique** : emoji, mèmes internet politiques, images d'influenceurs.
- **La linguistique populaire et le purisme en ligne** (groupes Facebook qui épinglent les fautes) apparaissent comme un thème sociolinguistique récent.
- **La phonétique corrective** pour des publics précis (sinophones, hispanophones, japonophones, arabophones) est un classique des masters FLE de Grenoble et Paris 3, de plus en plus outillée (métriques automatiques, alignement, applications).
- **Le paysage linguistique** des villes et la place des langues régionales et étrangères dans l'espace public.
- **Le genre dans la langue** : écriture inclusive, féminisation, représentations chez les enseignants de FLE.
- **L'apprentissage informel sur les réseaux sociaux** (Instagram, YouTube, WeChat) par des apprenants de FLE.
- Les publics étudiés sont presque toujours en France ou en Asie et en Amérique latine ; **le Maghreb et l'Algérie sont peu présents**, ce qui laisse ouverts beaucoup d'angles pour un étudiant algérien : transposer une méthode éprouvée en France à un terrain, une langue en contact ou un outil algérien.

## Ce qui n'a pas pu être fait

- Lecture directe des pages et des PDF de DUMAS : bloquée par le contrôle anti-robot du site depuis la machine de recherche ; la vérification passe par l'API officielle (voir plus haut). Un lecteur humain ouvre ces pages normalement dans son navigateur.
- Les résumés lus sont ceux des notices ; le texte intégral des mémoires n'a pas été lu, donc les « angles restés ouverts » s'appuient sur le titre, le résumé et les mots-clés de chaque travail.
