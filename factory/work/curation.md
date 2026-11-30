# Curation : des 200 candidats aux 100 idées

Agent `curateur`, 30 novembre 2026. Entrée : les huit fichiers `factory/work/candidates/*.json` et `research/cadre-algerien.md`. Sortie : `src/data/ideas.json` (100 idées, contrôle `node scripts/validate-ideas.mjs --final` passé). Script de construction et sélection : `factory/tmp/curateur/build.py`, `sel.py`, `drops.py`.

## Candidats par fichier

| Fichier | Candidats | dont existants | Retenus | dont existants retenus |
|---|---|---|---|---|
| idees-a | 40 | 5 | 23 | 4 |
| idees-b | 37 | 3 | 16 | 2 |
| rech-dz-est | 25 | 25 | 22 | 22 |
| rech-dz-ouest | 25 | 25 | 16 | 16 |
| rech-france | 23 | 23 | 6 | 6 |
| rech-francophonie | 25 | 25 | 9 | 9 |
| rech-maghreb | 25 | 25 | 8 | 8 |
| **Total** | **200** | **131** | **100** | **67** |

Aucune URL de source n'apparaît dans deux fichiers (contrôle fait sur les 131 sources). Les deux candidats d'idees-a/idees-b qui citent un dépôt de BBA (mèmes Reddit, traduction automatique en informatique) renvoient à des notices différentes de celles de rech-dz-est.

## Règles appliquées

1. **Doublons.** Deux idées sont des doublons quand elles ont le même objet et le même corpus (ou le même terrain), ou quand un jury y verrait le même sujet, même si la méthode change. On garde alors, dans l'ordre : la source de Bordj Bou Arréridj, puis une source de l'Est algérien, puis une autre source algérienne, puis la source étrangère la plus proche du sujet, puis l'idée nouvelle.
2. **Originalité (arrêté 1082, art. 5).** Le dépôt DSpace de BBA (collection des mémoires de master du département, 369 notices, liste complète téléchargée par l'API) a été comparé aux idées qui portent sur BBA. Un candidat a été écarté pour cette raison (alternance codique en classe de français à l'université de BBA, déjà soutenue en 2023), un autre pour recoupement (anglicismes des étudiants, 2025).
3. **Équilibre.** Les cibles du plan (D6, D12) : au moins 5 idées par sous-domaine, didactique ≤ 12, sociolinguistique et analyse du discours ≤ 20. Résultat : de 8 à 17 idées par sous-domaine ; didactique 9, sociolinguistique 17, analyse du discours 14.
4. **Terrain.** Un candidat écarté pour terrain trop lointain (mozabite, Ghardaïa) ; le chaoui n'apparaît que dans des corpus en ligne (pages Facebook), conformément à la section 5 du cadre.
5. **Sources jamais modifiées.** Aucun titre, auteur, établissement, année ou URL de source n'a été changé.

## Vérification des liens par le curateur

Les 69 liens des travaux existants retenus ont été rouverts le 30/11/2026 (`factory/tmp/curateur/checklinks.py`, sortie `factory/tmp/curateur/links/check1.txt`) : page de notice, API DSpace 7 (`/server/api/core/items/<uuid>` ou `/server/api/pid/find`) ou API HAL pour DUMAS/HAL. Pour les 69, le titre et l'auteur annoncés se retrouvent dans la notice. Cas particulier : n° 43 (Biskra, Bourenane 2017) affiche dans la notice « Approche sémio-pragmatique des affiches publicitaires… », alors que la source cite le titre de la page de garde du PDF (« Apport de la sémio-pragmatique dans les affiches publicitaires… ») ; même auteur, même année, même sujet : gardé tel quel, la `preuve` le dit. La vérification indépendante reste celle de `verif-liens`.

## Retouches éditoriales

- n° 94 (syntaxe de l'oral sur TikTok) : la négation retirée du titre, de la question et du résumé (elle est l'objet du n° 95) ; le mémoire porte sur interrogation, dislocation et ellipse.
- n° 85 (accent des étudiants de BBA) : recentré sur le /r/, les voyelles moyennes et le e caduc, pour ne plus recouper le n° 83 (voyelles nasales) et le n° 87 (voyelles arrondies).
- n° 76, n° 78, n° 69 : une seule entrée par type de technologie (règle du validateur) ; les deux rôles fusionnés dans la phrase de détail.
- n° 78 : slug corrigé pour correspondre au titre.
- Langues : le français placé en tête de chaque liste.
- Les titres, questions, résumés et corpus des candidats étaient déjà rédigés au niveau attendu (méthode nommée, corpus chiffré et atteignable, faisabilité en un semestre) ; ils ont été relus et gardés.

## Start-up

`research/cadre-algerien.md` conclut « CONFIRMÉ » (arrêté 008 du 23/02/2025 modifiant l'arrêté 1275). Sont marquées les 6 idées dont le livrable est un produit destiné à de vrais utilisateurs : application d'homophones, module de français médical en ligne, glossaire LMD en ligne, exercices audio de discrimination des voyelles, glossaire des algérianismes, observatoire des néologismes (l'archive des contes des Bibans, marquée d'abord, ne l'est plus : voir « Corrections après les tests »). Non marquées, faute d'utilisateurs ou de modèle économique : la carte du paysage linguistique, l'atlas sonore, l'archive des contes, les corpus annotés ou transcrits mis en ligne (ressources de recherche). Le plan évoquait 8 à 20 : nous n'avons pas ajouté de livrable artificiel pour atteindre 8.

## Écarts au plan

- **67 travaux existants au lieu de 35 à 55** (69 à la curation, 67 après les corrections de doublons). Les recherches et les rédacteurs ont confirmé 131 travaux ; la règle première du plan est de garder « every confirmed one that is a good fit ». Après dédoublonnage, chaque existant retenu a une source proche du sujet et un angle ouvert réel. 45 des 67 sources sont algériennes. Les 33 idées nouvelles couvrent les objets qu'aucun travail trouvé ne traite.

## Corrections après les tests (fixer contenu, 30/11/2026)

Constats : `factory/findings/contenu-a-1.md`, `contenu-b-1.md`, `liens-a-1.md`. Contrôle de non-régression : `factory/tmp/fix-contenu/check.py` (échoue sur les données d'avant correction) ; modifications appliquées par `factory/tmp/fix-contenu/apply.py`.

- **Doublons (R1).** n° 5 (publicités des opérateurs, source Aix-Marseille 2019) faisait double emploi avec n° 43 (mêmes publicités des mêmes opérateurs, source Biskra 2017) ; n° 39 (humour de sketchs Instagram et IA, source Tlemcen 2026) avec n° 38 (implicite et humour de web-séries YouTube, source Batna 2 2017). Selon D14, on garde la source de l'Est algérien (n° 43, n° 38). Remplacements, dans le même sous-domaine, par des candidats écartés seulement pour l'équilibre : n° 5 ← idees-a#8 (langues des petites annonces d'Ouedkniss, sociolinguistique) ; n° 39 ← idees-a#29 (excuses publiques d'influenceurs, pragmatique). Les autres idées tirées du commerce en ligne ou des messageries ont été écartées pour ne pas créer de nouveau doublon (rech-maghreb#3 recoupait n° 34, rech-france#6 recoupait n° 79, idees-a#6 recoupait n° 7). Bilan : 67 travaux existants, 33 idées nouvelles.

- **Typage des plateformes (R5, règle D17), appliqué aux 100 idées.** « Application » : TikTok, Instagram, WhatsApp, Messenger, Discord, logiciels (Praat, AntConc, ELAN, TXM…) ; « site web » : pages et groupes Facebook, YouTube, presse en ligne, Ouedkniss, Wikipédia ; « IA » : modèles de langue, traduction automatique, transcription automatique. Une idée qui étudie deux plateformes de types différents porte les deux marques (une entrée par type). Corrigés : n° 3 (TikTok), 6 (groupes Facebook + Discord), 15 (Facebook + TikTok), 30, 62, 69 (Facebook), 42 (Instagram/TikTok + YouTube), 43, 48, 50, 51 (Facebook + Instagram), 56 (Facebook + TikTok), 96 (YouTube + Instagram/TikTok). Ajoutés : n° 29 (commentaires Facebook étudiés), n° 38 et n° 79 (transcription automatique, comme n° 26, 36, 95), n° 73 (ELAN, comme Praat ailleurs). Retirés, parce que la plateforme n'est pas étudiée : n° 7 (TikTok et YouTube seulement déclarés par les élèves ; le corpus est un questionnaire), n° 18 (les sites ne font qu'héberger les communiqués), n° 91 (le « web » n'est que le domaine des emprunts ; le corpus est oral), n° 72 (un tableur). n° 94 : l'étiqueteur morphosyntaxique est un logiciel, typé « application » comme TreeTagger/TXM au n° 67. Non marqués à dessein : n° 25, 64, 66, où Facebook, Instagram ou YouTube fournissent seulement les phrases ou publicités d'entrée, l'objet étant la production de l'IA. Bilan : 93 idées sur 100 avec une technologie.

- **Didactique sans angle linguistique (contenu-b-1, R1b ; D12).** n° 75 recentré sur l'analyse linguistique des points de langue générés par ChatGPT pour le cycle moyen (exactitude des règles, métalangage comparé au manuel, exemples) ; n° 76 recentré sur la langue de la rétroaction corrective (types de rétroaction, métalangage, modalisation, erreurs relevées ou manquées) de l'IA et des enseignants, la comparaison des notes devenant secondaire. Mêmes sources, angle ouvert ajusté. n° 80 : l'analyse linguistique des supports de cours (termes de formation savante, nominalisations, passif, connecteurs) est nommée dans la question et la méthode.
- **n° 88 (terrain).** Le français est enseigné à partir de la 4e année primaire depuis la rentrée 2026-2027 (`research/cadre-algerien.md` §5) : la population passe de la 3e à la 4e année primaire.
- **Retouches.** n° 13 : la question nomme la place du français ; n° 22 : « la darija » ; n° 40 : phrase ambiguë sur les langues des proverbes retirée ; n° 94 : l'angle ouvert ne promet plus la négation (objet du n° 95) ; n° 61 : résumé et angle alignés sur le corpus (kabyle, pas de terrain chaoui).
- **Start-up (D10).** Le badge exige un produit qui a de vrais utilisateurs. L'archive des contes (n° 53) est, comme la carte du n° 1 et l'atlas sonore du n° 92, une ressource de recherche et de patrimoine ; sa justification reposait sur un produit futur (application, livres audio). Le badge du n° 53 est retiré pour que les trois soient traités de la même façon : 6 idées « start-up » (n° 54, 55, 58, 80, 81, 88).

- **D17 étendue (décision du chef, 2e tour ; contenu-a-2, contenu-b-2).** Une plateforme d'où le corpus est tiré porte sa marque, rôle « objet d'étude », même quand l'analyse porte sur une IA. Ajoutés : n° 8 (chaînes YouTube, site web), n° 25 (Facebook, site web ; Instagram, application), n° 64 et n° 66 (commentaires Facebook/YouTube, site web). n° 65 : l'entrée « site web » passe au rôle « objet » (commentaires Facebook et YouTube) et nomme la mise en ligne du corpus comme livrable dans sa phrase. n° 56 et n° 94 : une seule entrée « application » (règle d'une entrée par type) ; le rôle principal reste « objet » et l'outil (AntConc, étiqueteur) est nommé « outil d'analyse » dans la phrase. Non marqués : n° 7 (plateformes seulement déclarées par les élèves) et n° 90 (YouTube est le corpus de la source, pas celui du mémoire).

- **n° 76 et l'originalité à BBA (contenu-b-2, R4).** Le sujet recentré (rétroaction corrective) recoupait un mémoire de master de BBA de 2025 (Ben Herira, Adjil, Benkhrefallah, « La rétroaction corrective à l'écrit … 3e année secondaire »). La notice a été ouverte (API DSpace et page rendue dans Chrome) et la page de garde du PDF lue. Selon D14, ce mémoire de BBA devient la source du n° 76 à la place du mémoire de Grenoble (2014). L'idée met désormais au centre la rétroaction produite par l'IA ; l'angle ouvert est écrit par rapport au mémoire de BBA. Le nombre de travaux existants ne change pas (67) : Algérie 45 (dont BBA 7), France 6.

## Correspondance n° → candidat


| n° | candidat | statut |
|---|---|---|
| 1 | rech-dz-est#21 | existant |
| 2 | rech-dz-est#2 | existant |
| 3 | rech-dz-est#4 | existant |
| 4 | rech-dz-ouest#12 | existant |
| 5 | idees-a#8 | nouveau |
| 6 | rech-maghreb#16 | existant |
| 7 | rech-dz-est#3 | existant |
| 8 | rech-dz-ouest#11 | existant |
| 9 | rech-dz-ouest#17 | existant |
| 10 | idees-a#7 | nouveau |
| 11 | idees-a#4 | nouveau |
| 12 | rech-dz-est#23 | existant |
| 13 | idees-a#5 | nouveau |
| 14 | rech-dz-est#15 | existant |
| 15 | rech-france#8 | existant |
| 16 | rech-dz-ouest#18 | existant |
| 17 | rech-maghreb#1 | existant |
| 18 | idees-a#14 | existant |
| 19 | rech-maghreb#0 | existant |
| 20 | idees-a#11 | nouveau |
| 21 | idees-a#12 | nouveau |
| 22 | rech-dz-ouest#24 | existant |
| 23 | idees-a#13 | nouveau |
| 24 | idees-a#16 | nouveau |
| 25 | rech-dz-ouest#10 | existant |
| 26 | idees-a#18 | nouveau |
| 27 | rech-francophonie#14 | existant |
| 28 | rech-dz-ouest#0 | existant |
| 29 | idees-a#17 | nouveau |
| 30 | rech-france#14 | existant |
| 31 | rech-dz-est#16 | existant |
| 32 | rech-dz-est#10 | existant |
| 33 | idees-a#21 | nouveau |
| 34 | idees-a#28 | nouveau |
| 35 | idees-a#26 | nouveau |
| 36 | rech-dz-ouest#5 | existant |
| 37 | rech-dz-ouest#9 | existant |
| 38 | rech-dz-est#17 | existant |
| 39 | idees-a#29 | nouveau |
| 40 | rech-dz-est#5 | existant |
| 41 | idees-a#22 | nouveau |
| 42 | idees-a#30 | existant |
| 43 | rech-dz-est#13 | existant |
| 44 | idees-a#33 | nouveau |
| 45 | idees-a#34 | nouveau |
| 46 | idees-a#31 | existant |
| 47 | rech-dz-est#14 | existant |
| 48 | rech-dz-ouest#20 | existant |
| 49 | rech-dz-est#19 | existant |
| 50 | idees-a#36 | existant |
| 51 | idees-a#39 | nouveau |
| 52 | idees-a#38 | nouveau |
| 53 | rech-maghreb#10 | existant |
| 54 | rech-dz-est#11 | existant |
| 55 | rech-dz-est#24 | existant |
| 56 | rech-francophonie#2 | existant |
| 57 | idees-b#5 | nouveau |
| 58 | idees-b#1 | nouveau |
| 59 | idees-b#7 | nouveau |
| 60 | rech-dz-ouest#21 | existant |
| 61 | rech-maghreb#9 | existant |
| 62 | rech-maghreb#4 | existant |
| 63 | rech-dz-est#9 | existant |
| 64 | idees-b#9 | existant |
| 65 | rech-dz-ouest#23 | existant |
| 66 | rech-francophonie#17 | existant |
| 67 | idees-b#15 | nouveau |
| 68 | idees-b#11 | nouveau |
| 69 | rech-france#15 | existant |
| 70 | rech-dz-ouest#3 | existant |
| 71 | rech-francophonie#9 | existant |
| 72 | rech-dz-est#8 | existant |
| 73 | idees-b#13 | nouveau |
| 74 | rech-dz-est#0 | existant |
| 75 | rech-francophonie#6 | existant |
| 76 | rech-france#17 (source remplacée au 2e tour par un mémoire de BBA, voir « Corrections après les tests ») | existant |
| 77 | rech-francophonie#12 | existant |
| 78 | rech-dz-est#1 | existant |
| 79 | idees-b#20 | nouveau |
| 80 | rech-maghreb#15 | existant |
| 81 | idees-b#17 | nouveau |
| 82 | idees-b#19 | nouveau |
| 83 | idees-b#23 | nouveau |
| 84 | idees-b#28 | nouveau |
| 85 | rech-dz-ouest#14 | existant |
| 86 | rech-france#12 | existant |
| 87 | rech-france#11 | existant |
| 88 | rech-maghreb#22 | existant |
| 89 | rech-dz-ouest#4 | existant |
| 90 | rech-francophonie#10 | existant |
| 91 | rech-dz-est#12 | existant |
| 92 | rech-dz-est#6 | existant |
| 93 | idees-b#36 | nouveau |
| 94 | rech-dz-ouest#13 | existant |
| 95 | rech-francophonie#15 | existant |
| 96 | rech-francophonie#24 | existant |
| 97 | idees-b#35 | nouveau |
| 98 | idees-b#32 | existant |
| 99 | idees-b#34 | nouveau |
| 100 | rech-dz-est#7 | existant |

## Candidats écartés (100) et raison

| candidat | titre | raison |
|---|---|---|
| idees-a#0 | L'alternance codique français / arabe algérien dans les commentaires TikTok de créateurs a… | doublon : alternance codique sur TikTok et identification automatique des langues, couverts par n° 4 et n° 65 |
| idees-a#1 | Le paysage linguistique commercial de Bordj Bou Arréridj : des enseignes de rue aux fiches… | doublon : paysage linguistique de BBA, gardé avec une source algérienne (n° 1) |
| idees-a#2 | Français, anglais ou arabe pour s'adresser à l'intelligence artificielle ? Choix de langue… | doublon : langue des requêtes adressées à l'IA, gardé comme travail existant (n° 16) |
| idees-a#3 | Écrire la darija en lettres latines et en chiffres : normes graphiques spontanées de l'ara… | proche : l'arabizi dans WhatsApp est couvert par n° 2 et n° 66 |
| idees-a#6 | Arabe, français ou anglais ? La langue d'interface que les jeunes de Bordj Bou Arréridj ch… | équilibre : sociolinguistique déjà à 17 idées |
| idees-a#9 | Dessins animés en ligne et langues de l'enfant : représentations de parents de Bordj Bou A… | doublon : représentations des parents (français/anglais), gardé comme travail existant (n° 8) |
| idees-a#10 | Ce que l'intelligence artificielle dit de l'Algérie : représentations discursives de l'his… | recoupe n° 17 (discours des IA sur les langues d'Algérie) |
| idees-a#15 | Évaluer en ligne : subjectivité et axiologie dans les avis Google Maps sur les restaurants… | équilibre : analyse du discours déjà à 14 idées |
| idees-a#19 | Nommer la catastrophe : les incendies de forêt de 2021 à 2023 dans la presse algérienne d'… | équilibre : analyse du discours ; technologie faible |
| idees-a#20 | Les émojis comme adoucisseurs : valeur pragmatique des émojis dans les messages de requête… | même corpus (messages des étudiants à leurs enseignants) que n° 32, source de l'Est préférée |
| idees-a#23 | Ouvrir et clore un message vocal : l'organisation des messages vocaux WhatsApp entre étudi… | équilibre : pragmatique |
| idees-a#24 | Interagir en direct : adresse, requêtes et remerciements dans les lives TikTok de créateur… | équilibre : pragmatique |
| idees-a#25 | Prendre la parole à l'antenne : tours de parole et alternance des langues dans une émissio… | équilibre : pragmatique ; terrain proche de n° 36 |
| idees-a#27 | Refuser en français : stratégies de refus d'étudiants algériens de français comparées à ce… | recoupe n° 33 (requêtes et politesse adressées à ChatGPT) |
| idees-a#32 | La publicité générée par l'IA : stéréotypes visuels et ancrage local dans les images publi… | recoupe n° 47 (images satiriques générées par IA) et n° 25 (publicités générées par IA) |
| idees-a#35 | Les stickers WhatsApp algériens : image détournée, texte en darija et fonctions dans la co… | doublon : stickers WhatsApp, couverts par n° 49 |
| idees-a#37 | Faire peur ou faire sourire ? Sémiotique des affiches de prévention routière en Algérie… | équilibre : sémiotique |
| idees-b#0 | La néologie du domaine de l'intelligence artificielle dans la presse algérienne d'expressi… | recoupe n° 20 (l'IA dans la presse) et n° 54 (néologismes de la presse) |
| idees-b#2 | Les emprunts au français dans les annonces de vente d'électroménager sur Ouedkniss : intég… | recoupe n° 91 (intégration des emprunts au français dans la darija) |
| idees-b#3 | Créativité verbale numérique en arabe algérien : les verbes formés sur des bases française… | recoupe n° 56 (hybridation français-darija) et n° 91 (« partagi ») |
| idees-b#4 | Les algérianismes dans le Dictionnaire des francophones en ligne : inventaire, traitement … | doublon : algérianismes et dictionnaires en ligne, gardé comme travail existant (n° 55) |
| idees-b#6 | Les néologismes kabyles du domaine informatique dans Wikipédia en kabyle : formation et ré… | doublon : néologie kabyle sur Wikipédia, gardé comme travail existant (n° 61) |
| idees-b#8 | Identifier automatiquement les langues d'un commentaire algérien : évaluation d'outils de … | doublon : identification automatique des langues, n° 65 |
| idees-b#10 | La transcription automatique de la parole radiophonique algérienne par Whisper : erreurs a… | doublon : Whisper face à la parole plurilingue, n° 89 |
| idees-b#12 | Écriture étudiante et écriture générée : étude textométrique comparée d'introductions de m… | recoupe n° 31 (mémoires et textes générés) et n° 71 (détecteurs d'IA) |
| idees-b#14 | Les correcteurs automatiques face aux erreurs d'interférence des étudiants algériens : éva… | doublon : correcteurs automatiques et interférences, gardé comme travail existant (n° 72) |
| idees-b#16 | ChatGPT comme source de rétroaction et non comme rédacteur : analyse des révisions de text… | doublon : ChatGPT et révision des écrits, gardé avec une source de BBA (n° 74) |
| idees-b#18 | Le cours de français de Duolingo pour arabophones face au programme du cycle moyen algérie… | doublon : Duolingo, gardé avec une source de BBA (n° 78) |
| idees-b#21 | La plateforme Moodle de l'université de Bordj Bou Arréridj dans l'enseignement du français… | didactique plafonnée ; angle linguistique faible |
| idees-b#22 | La reconnaissance vocale comme rétroaction pour corriger la prononciation des voyelles ant… | doublon : correction des voyelles arrondies, n° 87 |
| idees-b#24 | Le /r/ du français parlé à Bordj Bou Arréridj : réalisations roulée, battue et uvulaire se… | le /r/ est traité dans n° 85 |
| idees-b#25 | L'intonation des énoncés mixtes arabe algérien-français dans les vlogs YouTube algériens :… | équilibre : phonétique |
| idees-b#26 | Comment les voix de synthèse prononcent-elles l'Algérie ? Les toponymes algériens lus en f… | équilibre : phonétique ; synthèse vocale déjà dans n° 90 |
| idees-b#27 | L'adaptation phonologique des emprunts au français dans l'arabe algérien de Bordj Bou Arré… | doublon : adaptation des emprunts au français, gardé comme travail existant (n° 91) |
| idees-b#29 | La voix des opérateurs : débit, pauses et intonation des messages vocaux automatiques de D… | équilibre : phonétique |
| idees-b#30 | L'omission du « ne » de négation dans le français écrit des internautes algériens sur Face… | doublon : omission du « ne », gardé comme travail existant (n° 95) |
| idees-b#31 | La polysémie verbale à l'épreuve de la traduction automatique : les verbes « prendre », « … | déjà quatre sujets sur la traduction automatique |
| idees-b#33 | ChatGPT juge-t-il la grammaire comme un enseignant ? Jugements de grammaticalité sur des p… | même corpus (calques de l'arabe dans les copies d'étudiants de BBA) que n° 72 |
| rech-dz-est#18 | Du plateau télévisé au podcast : stratégies discursives et gestion de la polémique dans le… | même corpus (podcasts algériens sur YouTube) que n° 36 |
| rech-dz-est#20 | Violence verbale dans les commentaires Facebook sur le football algérien : formes linguist… | même objet et même méthode (violence verbale + détection automatique) que n° 28 |
| rech-dz-est#22 | La reconnaissance vocale comprend-elle l'accent algérien ? Voyelles du français produites … | recoupe n° 89 (erreurs de la reconnaissance vocale) et n° 85 (accent des étudiants de BBA) |
| rech-dz-ouest#1 | Les créations lexicales du parler jeune algérien sur TikTok et Instagram : description lex… | recoupe n° 3 (parler jeune sur TikTok) et n° 56 (hybridation lexicale) |
| rech-dz-ouest#2 | Les pseudonymes des joueurs algériens de jeux en ligne (Free Fire, PUBG Mobile, eFootball)… | équilibre : lexicologie |
| rech-dz-ouest#6 | De la vitrine à la page Instagram : analyse socio-sémiotique comparée des enseignes physiq… | même terrain (enseignes de BBA) que n° 1 : un jury y verrait le même sujet |
| rech-dz-ouest#7 | Caricatures faites main et caricatures générées par l'IA : étude sémiotique de leur récept… | doublon : caricatures et IA, n° 47 |
| rech-dz-ouest#8 | Les néologismes de la presse algérienne d'expression française en ligne : repérage semi-au… | doublon : néologismes de la presse, gardé avec une source de l'Est (n° 54) |
| rech-dz-ouest#16 | ChatGPT comme correcteur de productions écrites en FLE : effets de la rétroaction automati… | doublon : ChatGPT et révision des écrits, n° 74 |
| rech-dz-ouest#19 | Ce que les correcteurs ne voient pas : typologie des erreurs syntaxiques d'étudiants algér… | doublon : correcteurs et erreurs d'étudiants, n° 72 |
| rech-dz-ouest#22 | Le mozabite à l'ère du numérique : pratiques en ligne et rôle des messages vocaux, vidéos … | terrain mozabite (Ghardaïa) éloigné de BBA (cadre-algerien.md, section 5) |
| rech-france#1 | Le français ou l'anglais ? Le discours de la presse algérienne en ligne sur l'introduction… | doublon : discours de presse sur l'anglais, n° 18 |
| rech-france#2 | ChatGPT comme assistant de préparation des cours de FLE au secondaire algérien : évaluatio… | doublon : ChatGPT et préparation des cours, n° 75 |
| rech-france#3 | La reconnaissance automatique de la parole face au français parlé en Algérie : évaluation … | doublon : reconnaissance vocale et parole algérienne, n° 89 |
| rech-france#4 | Normaliser l'écrit numérique algérien : typologie et normalisation automatique des message… | doublon : normalisation de l'écrit numérique, n° 66 |
| rech-france#5 | La variation graphique du kabyle écrit sur les réseaux sociaux : entre habitudes orthograp… | graphie du kabyle couverte par n° 13 et n° 12 ; source (dialectes alsaciens) lointaine |
| rech-france#6 | Enseigner le français sur TikTok depuis l'Algérie : marqueurs discursifs et stratégies pol… | équilibre : pragmatique ; source lointaine |
| rech-france#7 | Discours et contre-discours dans les commentaires Facebook sur les violences faites aux fe… | même corpus (violences faites aux femmes, commentaires Facebook) que n° 28 |
| rech-france#9 | L'emoji dans les conversations WhatsApp et Messenger d'étudiants algériens plurilingues : … | doublon : émojis dans WhatsApp, n° 49 |
| rech-france#10 | Les mèmes internet algériens : rapports texte-image, alternance français-darija et irrupti… | doublon : mèmes algériens, n° 46 |
| rech-france#13 | La féminisation des noms de métiers et de fonctions dans la presse algérienne francophone … | recoupe n° 100 (féminisation et traduction automatique) |
| rech-france#16 | Traduire les documents administratifs algériens de l'arabe vers le français avec DeepL, Go… | déjà quatre sujets sur la traduction automatique |
| rech-france#18 | « Quand les murs parlent » à Bordj Bou Arréridj : le paysage linguistique de la ville et s… | doublon : paysage linguistique de BBA, gardé avec une source algérienne (n° 1) |
| rech-france#19 | Les néologismes du français dans la presse algérienne en ligne (2020-2026) : repérage semi… | doublon : néologismes de la presse, n° 54 |
| rech-france#20 | Particularités morphosyntaxiques du français parlé par de jeunes Algériens dans les vlogs … | recoupe n° 94, n° 95 et n° 96 (français des jeunes Algériens en ligne) |
| rech-france#21 | Le choix des langues dans le rap algérien diffusé sur YouTube et Spotify (2020-2026) : alt… | recoupe n° 70 (alternance codique dans le rap) |
| rech-france#22 | Le kabyle à l'ère numérique : discours épilinguistiques d'étudiants kabylophones de Bordj … | doublon : le kabyle chez les étudiants kabylophones de BBA, gardé avec une source algérienne (n° 12) |
| rech-francophonie#0 | Les emprunts au français dans la darija des jeunes de Bordj Bou Arréridj : usages en ligne… | recoupe n° 91 (emprunts au français dans la darija de BBA) |
| rech-francophonie#1 | Insécurité linguistique et recours à l'IA générative chez les étudiants de français de l'U… | doublon : insécurité linguistique et IA, gardé avec une source de Biskra (n° 14) |
| rech-francophonie#3 | Traduire l'humour algérien par la machine : Google Traduction, DeepL et ChatGPT face aux p… | doublon de l'ancien n° 39 (l'IA et l'humour algérien), lui-même écarté après test ; l'humour des sketchs en ligne reste traité par n° 38 |
| rech-francophonie#4 | La prononciation des voyelles antérieures arrondies du français par des étudiants arabopho… | doublon : voyelles antérieures arrondies, n° 87 |
| rech-francophonie#5 | Le purisme linguistique en ligne : discours normatifs dans les commentaires des pages algé… | doublon : purisme en ligne, n° 15 |
| rech-francophonie#7 | Les algérianismes dans les dictionnaires en ligne : traitement lexicographique comparé dan… | doublon : algérianismes et dictionnaires en ligne, n° 55 |
| rech-francophonie#8 | Les mèmes algériens sur la langue française : sémiotique texte-image et représentations du… | trois sujets sur les mèmes déjà retenus |
| rech-francophonie#11 | L'alternance codique dans les interactions de classe au département de français de l'Unive… | le dépôt de BBA contient déjà « Le code switching en classe de FLE … étudiants de 3e année français, université de BBA » (2023) : sujet trop proche (arrêté 1082, art. 5) |
| rech-francophonie#13 | Les anglicismes dans les messages WhatsApp et Messenger des jeunes Algériens francophones … | le dépôt de BBA contient un mémoire de 2025 sur les néologismes et anglicismes à l'oral des étudiants ; recoupe n° 6 |
| rech-francophonie#16 | Enseigner le vocabulaire des émotions avec des émojis en FLE à l'école primaire algérienne… | didactique plafonnée ; le primaire est déjà très étudié à BBA |
| rech-francophonie#18 | Correcteurs orthographiques et grammaticaux automatiques face aux erreurs d'apprenants alg… | doublon : correcteurs automatiques, n° 72 |
| rech-francophonie#19 | Insultes et attaques verbales dans les commentaires des pages Facebook du football algérie… | source lointaine (discours haineux d'extrême droite) ; violence verbale déjà dans n° 28 |
| rech-francophonie#20 | La dynamique des langues dans les publicités des opérateurs de téléphonie en Algérie (Djez… | même corpus (publicités des opérateurs) que n° 43 (et que l'ancien n° 5, écarté après test) |
| rech-francophonie#21 | Le parler des gamers algériens : étude lexico-sémantique du vocabulaire du jeu vidéo en li… | équilibre : lexicologie |
| rech-francophonie#22 | Concurrence des langues dans le paysage linguistique de Bordj Bou Arréridj : enseignes, af… | doublon : paysage linguistique de BBA, n° 1 |
| rech-francophonie#23 | La métaphore dans les titres de la presse algérienne francophone en ligne : fonctionnement… | recoupe n° 98 (titres de presse) et n° 99 (métaphores dans la presse) |
| rech-maghreb#2 | Les parlers jeunes de Bordj Bou Arréridj sur TikTok : procédés lexicaux et alternance fran… | doublon : parler jeune sur TikTok, gardé avec une source de Sétif 2 (n° 3) |
| rech-maghreb#3 | Formules de politesse et actes de langage dans les échanges commerciaux en ligne : le cas … | équilibre : pragmatique ; source marocaine |
| rech-maghreb#5 | Les expressions figées somatiques de la darija algérienne et du français à l'épreuve de la… | doublon : expressions figées et traduction automatique, gardé avec une source de Sétif (n° 63) |
| rech-maghreb#6 | Énonciation et stratégies persuasives dans la publicité numérique des opérateurs de téléph… | même corpus (publicités des opérateurs) que n° 43 (et que l'ancien n° 5, écarté après test) |
| rech-maghreb#7 | Discours et stéréotypes dans la caricature de presse algérienne en ligne : analyse sémio-l… | recoupe n° 47 (caricatures et IA) |
| rech-maghreb#8 | Alternance codique français/darija/anglais dans les commentaires Instagram d'étudiants alg… | recoupe n° 4 et n° 65 |
| rech-maghreb#11 | La reconnaissance automatique de la parole face au français parlé en Algérie : évaluation … | doublon : reconnaissance vocale et parole algérienne, n° 89 |
| rech-maghreb#12 | La violence verbale dans les commentaires en ligne algériens en français et en arabizi : a… | doublon : violence verbale et détection automatique, n° 28 |
| rech-maghreb#13 | Le vocabulaire de l'intelligence artificielle dans la presse algérienne francophone en lig… | source lointaine (lexicométrie d'un écrivain) ; l'IA dans la presse est déjà dans n° 20 |
| rech-maghreb#14 | Le pronom « on » et l'effacement énonciatif dans la vulgarisation scientifique : textes gé… | équilibre ; source lointaine |
| rech-maghreb#17 | Constituer un corpus oral transcrit et annoté de la darija de Bordj Bou Arréridj : convent… | recoupe n° 92 (atlas sonore) et n° 73 (corpus oral) ; corpus sans français |
| rech-maghreb#18 | La prosodie des émotions dans la lecture expressive en français : voix d'étudiants algérie… | recoupe n° 90 (voix de synthèse) |
| rech-maghreb#19 | Écrire la darija en caractères latins : variation graphique dans les messages d'étudiants … | recoupe n° 66 (normalisation) et n° 2 (translittération dans WhatsApp) |
| rech-maghreb#20 | Noms de rues et enseignes de Bordj Bou Arréridj : paysage linguistique, odonymie et cartog… | doublon : noms de rues et enseignes de BBA, n° 60 et n° 1 |
| rech-maghreb#21 | L'intégration des emprunts au français dans la darija des commerçants en électronique et t… | même objet (intégration des emprunts au français dans la darija de BBA) que n° 91 |
| rech-maghreb#23 | Insécurité linguistique et recours aux outils d'IA chez les étudiants de français de l'uni… | doublon : insécurité linguistique et IA, n° 14 |
| rech-maghreb#24 | Connotation, dénotation et stéréotypes dans les campagnes de sensibilisation publique algé… | équilibre : sémiotique ; source libanaise lointaine |
| rech-france#0 | L'alternance codique dans la publicité numérique des opérateurs de téléphonie mobile en Al… | écarté après test (contenu-a-1 et contenu-b-1, R1) : même sujet que n° 43 (publicités des trois opérateurs sur les réseaux sociaux, choix des langues et persuasion) ; la source de l'Est algérien (n° 43, Biskra) est préférée (D14) |
| rech-dz-ouest#15 | L'IA comprend-elle l'humour algérien ? Explication et traduction de sketchs d'humoristes a… | écarté après test (contenu-a-1, R1) : même noyau que n° 38 (implicite et humour de sketchs algériens en ligne, alternance darija/français) ; la source de l'Est algérien (n° 38, Batna 2) est préférée (D14) |
