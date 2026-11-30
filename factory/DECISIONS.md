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
**Décision :** pour ces dépôts, la correspondance entre le lien et le travail (titre, auteur, établissement, année) est confirmée par l'API publique de HAL (`api.archives-ouvertes.fr`), qui renvoie la notice exacte de l'adresse citée. La méthode employée est indiquée pour chaque lien.
**Écarté :** retirer tous les mémoires français de DUMAS (on perdrait la principale archive de mémoires de master en France) ; considérer ces liens comme confirmés sans aucune vérification.
