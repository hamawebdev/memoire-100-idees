# Décisions prises

Ce travail a été mené sans pouvoir vous poser de questions. Chaque point laissé ouvert a été tranché ici, avec sa raison et ce qui a été écarté. Les décisions sont numérotées dans l'ordre où elles ont été prises.

## D1. Le site est en français, le pilotage du projet en anglais
**Décision :** tout ce que vous lisez (site, titres, problématiques, cette page, le rapport de recherche) est en français. Les fichiers internes de l'équipe (`factory/PLAN.md`, `STATE.md`) restent en anglais.
**Pourquoi :** les titres et problématiques doivent pouvoir être repris tels quels sur une page de garde ; le reste ne vous est pas destiné.
**Écarté :** un site bilingue (inutile pour un seul lecteur).

## D2. Un site statique Astro, sans serveur, sans compte
**Décision :** Astro génère des pages HTML fixes ; la recherche et les filtres fonctionnent dans le navigateur, sur les 100 idées intégrées à la page. Le site s'ouvre avec `npm start`, et aussi en ouvrant directement `dist/index.html` depuis le disque.
**Pourquoi :** un seul lecteur, rien à administrer, aucune connexion : c'est ce que vous avez demandé, et cela fonctionne même hors ligne.
**Écarté :** une base de données ou un CMS (inutiles pour 100 fiches figées) ; un moteur de recherche externe (dépendance et connexion inutiles).

## D3. Pour une idée « travail existant », le titre est celui du nouveau mémoire
**Décision :** la fiche donne le titre et la problématique du mémoire **que vous pourriez écrire**, en reprenant l'angle laissé ouvert ; le travail déjà soutenu apparaît à part, avec son titre, son auteur, son établissement, son année et son lien.
**Pourquoi :** reprendre un sujet déjà soutenu tel quel ne serait pas accepté (règles d'originalité) ; le travail existant sert de point d'appui et de référence.
**Écarté :** recopier le titre du travail existant comme titre de l'idée.

## D4. Seuls des travaux de fin d'études servent de « travail existant »
**Décision :** une source est un mémoire (master, licence, ou équivalent) ou une thèse, dans un dépôt institutionnel ou une archive ouverte. Les articles de revue ne comptent pas comme « travail existant ».
**Pourquoi :** vous avez demandé des idées tirées de ce que les étudiants font réellement en fin d'études.
**Écarté :** les articles de revues (ASJP, etc.), utiles comme bibliographie mais pas comme mémoires.

## D5. Une référence non confirmée devient une idée nouvelle
**Décision :** un lien n'est retenu que si un agent l'a ouvert et y a trouvé le titre, l'auteur, l'établissement et l'année annoncés. Un second agent, qui n'a pas fait la recherche, ouvre à nouveau chaque lien. Toute source non confirmée est retirée et l'idée est présentée comme « idée nouvelle ».
**Pourquoi :** vous protéger d'une référence inventée.

## D6. Les sous-domaines retenus
**Décision :** neuf sous-domaines : sociolinguistique ; analyse du discours ; pragmatique et interactions ; sémiotique ; lexicologie, terminologie et néologie ; linguistique de corpus et TAL ; didactique du FLE ; phonétique et phonologie ; syntaxe et sémantique. Chacun compte au moins 5 idées. La didactique est plafonnée à 12, puisque votre spécialité est la linguistique.
**Pourquoi :** cela couvre la liste recommandée, plus trois domaines classiques des sciences du langage qu'un département de français accepte.
**Écarté :** la traductologie et la littérature, qui relèvent d'autres spécialités.

## D7. « Clairement majoritaire » pour l'IA, l'application ou le site web = au moins 70 sur 100
**Décision :** au moins 70 idées mobilisent l'IA, une application ou un site web. Chaque fiche indique lequel, et son rôle : objet d'étude, outil d'analyse ou livrable remis avec le mémoire.
**Pourquoi :** 51 serait une majorité de justesse ; 70 laisse la place à une trentaine de sujets classiques mais solides, pour le cas où vous préféreriez un mémoire sans technologie.

## D8. Organisation du travail
**Décision :** cinq agents de recherche par zone géographique, un agent pour le cadre réglementaire algérien, deux rédacteurs d'idées nouvelles, puis un curateur qui retient les 100 idées. Un vérificateur de liens et des testeurs indépendants passent ensuite.
**Pourquoi :** les zones sont indépendantes et peuvent être explorées en parallèle. Le curateur garantit l'absence de doublons et l'équilibre entre domaines et langues.
**Écarté :** un intégrateur de code séparé. Seules deux parties écrivent du code, sur des fichiers distincts.

## D9. Liens DUMAS / HAL confirmés par l'API officielle de HAL
**Constat :** les pages DUMAS et hal.science opposent désormais une vérification anti-robot aux programmes : un navigateur ordinaire, comme le vôtre, les ouvre normalement, mais nos agents automatiques sont refusés.
**Décision :** pour ces dépôts, la correspondance entre le lien et le travail (titre, auteur, établissement, année) est confirmée par l'API publique de HAL (`api.archives-ouvertes.fr`), qui renvoie la notice exacte de l'adresse citée. Chaque fiche porte la date à laquelle son lien a été ouvert et vérifié. La méthode utilisée pour chaque lien est consignée dans les fichiers de vérification du projet (dossier `factory/evidence/R3c/`).
**Écarté :** retirer tous les mémoires français de DUMAS (on perdrait la principale archive de mémoires de master en France) ; considérer ces liens comme confirmés sans aucune vérification.

## D10. Les idées « startup » sont signalées
**Constat :** l'arrêté ministériel n° 1275 du 27 septembre 2022, modifié par l'arrêté n° 008 du 23 février 2025, permet de soutenir un mémoire de fin d'études sous la forme d'un projet d'entreprise. Il ne réserve ce dispositif à aucune filière, et des facultés de lettres l'appliquent déjà. Le département de français de Bordj Bou Arréridj a même accueilli en 2024-2025 un mémoire de didactique soutenu devant un jury comprenant une représentante de l'incubateur. Le détail et les liens figurent dans la page Méthode.
**Décision :** une idée porte le badge « Startup » lorsque son livrable est un produit utilisable (application, site, outil d'IA) qui a de vrais utilisateurs. Le mémoire reste alors un travail de linguistique, complété par un volet appliqué (modèle d'affaires).
**Écarté :** signaler toutes les idées comportant une technologie. Une simple analyse de tweets, par exemple, n'est pas un projet d'entreprise.

## D11. Les règles d'originalité appliquées sont celles de l'arrêté 1082 (2020)
**Constat :** l'arrêté 933 de 2016 a été abrogé par l'arrêté n° 1082 du 27 décembre 2020. Celui-ci prévoit que tout sujet de mémoire soit vérifié par rapport aux titres déjà soutenus (art. 5), et que le plagiat puisse entraîner l'annulation de la soutenance (art. 27).
**Décision :** chaque idée tirée d'un travail existant précise l'angle qui reste ouvert (nouveau corpus, nouvelle langue en contact, dimension numérique, autre terrain), afin de ne pas reprendre un sujet déjà soutenu.

## D12. La didactique reste minoritaire
**Constat :** le département de français de Bordj Bou Arréridj propose deux masters distincts : « linguistique » et « didactique des langues étrangères ».
**Décision :** au plus 12 idées sur 100 relèvent de la didactique, et toujours avec un angle linguistique (erreurs, interlangue, discours de classe). Les autres relèvent des sciences du langage.

## D13. 67 travaux existants et 33 idées nouvelles
**Décision :** toute idée appuyée sur un travail réel et confirmé, et adaptée à votre mémoire, a été retenue de préférence à une idée sans source. On arrive ainsi à 67 travaux existants, au-delà de la fourchette de 35 à 55 prévue au départ. Au départ, 69 avaient été retenus ; deux ont été remplacés par des idées nouvelles lors de la vérification, parce qu'ils doublonnaient une autre idée.
**Pourquoi :** vous avez demandé des idées tirées de ce que les étudiants font réellement. Une idée adossée à un mémoire soutenu vous donne aussi une première référence bibliographique et un angle à défendre devant le jury. Les 33 idées nouvelles couvrent ce que les dépôts ne couvrent pas.
**Écarté :** plafonner les travaux existants à 55 et remplacer les autres par des idées sans source.

## D14. Ordre de préférence entre deux sujets proches
**Décision :** quand deux candidats traitaient le même sujet, on a gardé en priorité celui de Bordj Bou Arréridj, puis celui de l'Est algérien, puis celui du reste de l'Algérie, puis la source étrangère la plus proche, et en dernier une idée nouvelle. La liste complète des 369 titres de master de Bordj Bou Arréridj a aussi été consultée. Un sujet déjà soutenu localement en 2023 (l'alternance codique en classe de français) a été écarté pour cette raison.
**Pourquoi :** une source proche de vous est plus facile à consulter et plus parlante pour votre jury. L'écart d'un sujet déjà soutenu sur place respecte les règles d'originalité (D11).

## D15. 6 idées « startup » seulement
**Décision :** le badge Startup n'est attribué qu'aux 6 idées dont le livrable est un produit qui a de vrais utilisateurs (n° 54, 55, 58, 80, 81, 88). La carte ou l'archive en ligne d'un corpus (n° 1, 53, 92) n'en fait pas partie : c'est un livrable de recherche, pas un produit à commercialiser.
**Écarté :** gonfler ce nombre. Voir D10.

## D16. Terrain accessible depuis Bordj Bou Arréridj
**Décision :** les idées qui exigeaient un terrain trop éloigné de Bordj Bou Arréridj ont été écartées ; c'est le cas d'une enquête auprès de locuteurs mozabites du M'zab. Les sources étrangères sont toujours transposées sur un terrain algérien : la région, les réseaux sociaux ou la presse algérienne, les écoles de la wilaya.
**Pourquoi :** les données doivent pouvoir être recueillies en un semestre.

## D17. Une règle unique pour classer les plateformes : « application » ou « site web »
**Décision :**
- **« Application »** désigne un logiciel ou une application mobile : TikTok, Instagram, WhatsApp, Snapchat, Telegram, Duolingo, Praat, AntConc, TXM, IRaMuTeQ, une application que l'étudiant développe.
- **« Site web »** désigne ce que l'on consulte dans un navigateur : pages et groupes Facebook, YouTube, journaux en ligne, forums, Ouedkniss, Wikipédia, dépôts universitaires, un site que l'étudiant met en ligne.
- **« IA »** désigne un modèle d'intelligence artificielle : ChatGPT et les autres modèles de langue, la traduction automatique, la reconnaissance de la parole (Whisper).
- Le rôle précise la place de la technologie dans le mémoire : objet étudié, outil d'analyse ou livrable remis avec le mémoire.

**Corpus tiré d'une plateforme :** quand le corpus est recueilli sur une plateforme (publications Facebook, vidéos YouTube, commentaires TikTok…), l'idée porte aussi la marque de cette plateforme, avec le rôle « objet d'étude ». C'est le cas même si l'analyse porte surtout sur une IA.
**Pourquoi :** une même plateforme doit recevoir la même étiquette partout, sinon les filtres du site trompent.

## D18. Publication sur GitHub Pages
**Décision :** comme vous l'avez demandé, le site est publié avec GitHub CLI dans un dépôt public `hamawebdev/memoire-100-idees`, et servi par GitHub Pages à l'adresse https://hamawebdev.github.io/memoire-100-idees/. La version publiée est le site construit et testé, déposé sur la branche `gh-pages`.
**Pourquoi :** GitHub Pages est gratuit pour un dépôt public. Publier le site déjà construit garantit que la version en ligne est exactement celle qui a été testée, sans dépendre d'une compilation sur les serveurs de GitHub.
**Écarté :** un dépôt privé (Pages n'y est pas gratuit) ; une compilation par GitHub Actions (une étape de plus qui pourrait échouer sans que personne ne la surveille).
**À savoir :** le dépôt public contient aussi les fichiers de travail de l'équipe (`factory/`, `research/`), dont votre demande initiale (université et spécialité). Aucune adresse e-mail n'y figure : les commits utilisent l'adresse anonyme de GitHub.

## D19. La recherche « kabyle », « chaoui », « mozabite » ne trouve que les idées qui les nomment
**Constat :** sur chaque fiche concernée, la langue s'affiche « Tamazight (kabyle, chaoui, mozabite…) ». Les variétés entre parenthèses ne sont que des exemples de ce que recouvre le tamazight.
**Décision :** rechercher « tamazight » trouve toutes les idées qui touchent cette langue. En revanche, rechercher « chaoui » (ou « kabyle », « mozabite ») ne trouve que les idées qui parlent vraiment de cette variété : 3 pour le chaoui, 17 pour le kabyle.
**Écarté :** faire remonter les 29 idées amazighes pour chaque variété. La recherche « chaoui » afficherait alors surtout des sujets sur le kabyle, ce qui vous induirait en erreur.
