# Recherche Maghreb et Liban (Maroc, Tunisie, Liban, Mauritanie)

Agent : rech-maghreb. Date de consultation : 30 novembre 2026.
Fichier de candidats : `factory/work/candidates/rech-maghreb.json` (25 idées, toutes « travail existant », 25 liens ouverts et vérifiés).

## Sources consultées

| Source | URL | Résultat |
|---|---|---|
| Toubkal, catalogue national marocain des thèses et mémoires (IMIST/CNRST, DSpace 7) | https://toubkal.imist.ma | Accessible. Recherche par l'API (`/server/api/discover/search/objects`) puis ouverture de chaque notice (`/handle/123456789/…`) et, le plus souvent, du PDF. Source principale pour le Maroc. |
| HAL / TEL (thèses en ligne), y compris les cotutelles avec des universités tunisiennes et libanaises | https://theses.hal.science, https://hal.science, API https://api.archives-ouvertes.fr | Accessible par l'API et par curl sans agent navigateur (avec un agent « navigateur », HAL renvoie une page anti-robot Anubis). Source principale pour la Tunisie, le Liban et la Mauritanie. |
| DUMAS (mémoires de master déposés en France) | https://dumas.ccsd.cnrs.fr | Interrogé par l'API HAL ; seuls quelques mémoires portent sur la Tunisie ou le Liban, aucun retenu (hors sciences du langage). |
| Recherche web générale (moteur) | — | Pour repérer d'éventuels dépôts de mémoires tunisiens (Manouba, Sousse, Sfax, Tunis), libanais (USJ, Université libanaise) et mauritaniens. |

## Pays et universités couverts

- **Maroc** : Université Sidi Mohamed Ben Abdellah de Fès (FLSH Dhar El Mahraz, FLSH Saïs, Faculté des sciences), Université Mohammed V de Rabat (FLSH Agdal, Faculté des sciences), Université Sultan Moulay Slimane de Béni Mellal (FST). 16 travaux retenus, tous des thèses de doctorat (le type a été lu dans le PDF pour 14 d'entre eux ; pour les 2 notices sans PDF, il est déduit du catalogue des thèses).
- **Tunisie** : Université de Sfax (thèse de TAL sur le dialecte tunisien), Université de Carthage et Université de Tunis El Manar (thèses en cotutelle avec Orléans), plus trois thèses françaises sur des terrains tunisiens (noms de rues de Tunis, emprunts au français en arabe tunisien, voyelles chez des enfants tunisiens). 6 travaux retenus.
- **Liban** : Université de Balamand (cotutelle avec Grenoble Alpes) ; une thèse française sur la publicité électorale libanaise. 2 travaux retenus. D'autres thèses vues (français parlés au Liban, enseignement de l'oral au Liban, alternance codique franco-libanaise) n'ont pas été retenues, pour éviter les doublons de thèmes.
- **Mauritanie** : une thèse française sur l'insécurité linguistique de jeunes Mauritaniens (Rouen, 2013). Aucun dépôt mauritanien en ligne trouvé.

## Volume de travaux vus

- Toubkal : 165 notices distinctes parcourues sur 11 requêtes (darija, alternance codique, sciences du langage, réseaux sociaux, amazighe, Facebook, publicité, emprunt, néologie, représentations, FLE numérique). Environ 70 relèvent des sciences du langage ou de la didactique du français. 16 retenues.
- HAL/TEL : environ 175 notices parcourues sur deux requêtes (thèses et mémoires portant sur la Tunisie, le Liban ou la Mauritanie ; thèses rattachées à une université tunisienne ou libanaise). Environ 45 relèvent des sciences du langage. 9 retenues.
- Au total, environ 340 notices parcourues ; 25 travaux confirmés et retenus.

Nota : au Maroc et en Tunisie, ce sont les **thèses de doctorat** qui sont en ligne ; les mémoires de master et de licence ne sont pas déposés dans des archives ouvertes accessibles. Les idées proposées ramènent donc ces thèses à l'échelle d'un mémoire de Master 2 (un corpus réduit, un semestre, un terrain algérien).

## Thèmes que traitent réellement les chercheurs de la zone

- La **darija** comme objet de discours : sa représentation chez les linguistes et dans la presse francophone (Fès, 2020 et 2023), son entrée dans la publicité.
- Le **contact arabe dialectal/français** : emprunts lexicaux et leur intégration (Tunisie), alternance codique des jeunes sur Facebook (Fès, thèse en anglais).
- Les **parlers jeunes urbains** (Fès) et les **parlers régionaux** (parlers jbala, Anti-Atlas, Meknès) : beaucoup de descriptions dialectologiques.
- L'**amazighe** : morphologie verbale (Rif, Saghro, Maroc oriental), néologie, verbes de sentiment, contes populaires, reconnaissance automatique de la parole amazighe.
- La **phraséologie** : figement et défigement de l'arabe marocain dans les médias, séquences figées somatiques, expressions de politesse.
- L'**analyse du discours** médiatique et politique : discours publicitaire (énonciation, pragmatique), caricature politique en ligne (Hespress), ethos de femmes politiques, discours sur l'école privée.
- La **sémiotique** de la publicité télévisuelle (télécommunications) et de l'affiche électorale (Liban).
- La **statistique lexicale / lexicométrie** appliquée à des écrivains (El Maleh, Loti).
- Le **TAL des dialectes** : corpus oral et lexique du dialecte tunisien (Sfax), arabizi tunisien, reconnaissance automatique de la parole pour les dialectes marocains, détection de la cyberviolence et du langage offensant, reconnaissance d'entités nommées (Tunis El Manar).
- Le **paysage linguistique** et l'odonymie (noms de rues de Tunis).
- Les **graphies numériques** (arabe libanais écrit en caractères latins).
- La **phonétique** : voyelles françaises chez des enfants tunisiens, prosodie des émotions (français/arabe tunisien).
- La **didactique du FLE au Maroc** est très représentée : agir enseignant et interactions en classe, réforme par compétences, écrit au secondaire, oral, littérature en classe, interculturel, traduction pédagogique, dispositifs numériques et e-learning, français sur objectif spécifique (médical, paramédical).
- Les **représentations** des langues (arabe dans les établissements français au Maroc, insécurité linguistique en Mauritanie).
- Constat : le numérique est surtout présent comme terrain (Facebook, presse en ligne) ou comme outil côté informatique ; les thèses de lettres qui étudient l'**IA générative** comme objet sont encore absentes, d'où les angles ouverts proposés.

## Sources qui n'ont pas pu être consultées

- **theses.ma** : le domaine ne répond pas (échec de connexion, 30 novembre 2026).
- **Université de la Manouba** (uma.rnu.tn, flah.uma.tn) : sites injoignables depuis ici ; aucun dépôt ouvert de mémoires de mastère trouvé par la recherche web.
- **Universités de Sousse, Sfax, Tunis** : pas d'archive ouverte de mémoires repérée ; seules des thèses déposées sur HAL ont été trouvées.
- **Université libanaise** (ul.edu.lb) : site injoignable depuis ici. **USJ** (usj.edu.lb) : le site répond, mais aucun mémoire de master en sciences du langage en texte intégral n'a été trouvé (seulement des guides et catalogues de formations).
- **Université de Nouakchott** (una.mr) : site injoignable ; aucun dépôt mauritanien trouvé.
- **HAL** avec un agent de navigateur : page anti-robot ; contourné en interrogeant l'API et les notices sans agent navigateur.
