# Recherche : universités de l'Est algérien et des Hauts-Plateaux (rech-dz-est)

Date de la recherche : 30 novembre 2026. Tous les liens retenus ont été ouverts depuis ce poste le jour même.

## Dépôts interrogés

| Université | Dépôt | Logiciel | Résultat |
|---|---|---|---|
| Bordj Bou Arréridj (Mohamed El Bachir El Ibrahimi) | https://dspace.univ-bba.dz | DSpace 8 (API REST `/server/api`) | Accessible. Collection « قسم الادب واللغات الاجنبية مذكرات الماستر » (mémoires de master, français et anglais) parcourue en entier, soit environ 270 notices. |
| Sétif 2 (Mohamed Lamine Debaghine) | https://dspace.univ-setif2.dz | DSpace 7+ (page affichée côté navigateur, API REST `/server/api`) | Accessible. Collections « Mémoires magister » et « Thèses doctorat » du département de langue et littérature françaises parcourues (51 notices), plus des recherches par mots-clés. |
| Biskra (Mohamed Khider) | https://archives.univ-biskra.dz | DSpace 6.4 JSPUI | Accessible. Collection « Département de français » (magister et doctorat) parcourue par date (114 notices) et recherches par mots-clés dans les mémoires de master (environ 75 résultats pour « réseaux sociaux français »). |
| Batna 2 (Mostefa Ben Boulaïd) | https://dspace.univ-batna2.dz | DSpace 8.1 | Accessible au second essai. Sept recherches par mots-clés (alternance codique, sociolinguistique, discours, sémiotique, réseaux sociaux, IA, chaoui), soit environ 80 notices en français. |
| Béjaïa | https://univ-bejaia.dz/dspace | — | Ne répond pas (délai dépassé à deux reprises). |
| Jijel | http://dspace.univ-jijel.dz:8080/xmlui | — | Ne répond pas. |
| Constantine 1 | https://bu.umc.edu.dz | — | Ne répond pas. |
| Guelma | https://dspace.univ-guelma.dz | DSpace 6.4 | Page d'accueil chargée une fois, puis plus de réponse : non exploité. |
| M'sila | http://dspace.univ-msila.dz:8080/xmlui et https://dspace.univ-msila.dz | — | Ne répond pas. |
| Oum El Bouaghi, Annaba, Skikda, Khenchela, Mila | dspace.univ-oeb.dz, dspace.univ-annaba.dz, dspace.univ-skikda.dz, dspace.univ-khenchela.dz, dspace.centre-univ-mila.dz | — | Ne répondent pas depuis ce poste. |

Le corpus de Sétif 2 et de Batna 2 comprend aussi des travaux soutenus par des étudiants d'autres universités de l'Est, notamment M'sila et Constantine : les dépôts des écoles doctorales couvrent toute la région.

**Environ 560 notices vues** au total, dont environ 300 en français ou en sciences du langage. **25 travaux retenus et confirmés** : 4 de BBA, 7 de Sétif 2, 6 de Biskra et 8 de Batna 2. On compte 6 mémoires de master, 14 thèses de doctorat et 5 mémoires de magister.

## Méthode de confirmation

Pour chaque travail retenu :
1. Ouverture de la page de notice (HTTP 200).
2. Relevé du titre, de l'auteur, de l'année et de l'institution, à partir des balises `citation_*` ou `DC.*` de la page ou de l'API REST du même dépôt.
3. Dans la plupart des cas, téléchargement du PDF et lecture de la page de garde (université, diplôme, option, auteur, directeur).

Ce qui a été vu est consigné dans le champ `source.preuve` de `factory/work/candidates/rech-dz-est.json`. Les PDF téléchargés sont conservés dans `factory/tmp/rech-dz-est/`.

Remarque pour la vérification : les pages de notice de **Sétif 2** sont construites dans le navigateur par JavaScript. Un `curl` n'y voit que le titre « DSpace », alors qu'un navigateur affiche la notice complète. Leurs métadonnées sont lisibles à l'adresse `https://dspace.univ-setif2.dz/server/api/core/items/<uuid>`.

## Ce que les étudiants y traitent : tendances

- **La didactique du FLE domine très largement les mémoires de master**, surtout à BBA, où plus de 80 % des mémoires du département portent sur l'enseignement au primaire, au moyen et au secondaire : production écrite, oral, erreurs, manuels, activités ludiques, chanson, conte, comptine.
- Le terrain type est un établissement de la wilaya (CEM, lycée, école primaire) ou la promotion de licence de l'étudiant. Les corpus restent petits : une classe, 30 à 70 copies, un questionnaire.
- **Le numérique éducatif est en forte hausse depuis 2020** : TICE, enseignement à distance pendant la COVID-19, classe inversée, plateformes. En 2025 apparaissent les premiers mémoires de BBA sur l'**IA générative** (« L'impact du recours à l'intelligence artificielle sur la compétence rédactionnelle ») et sur les **applications** (Duolingo, Babbel), ainsi qu'une conception de plateforme d'apprentissage du FLE.
- **Les réseaux sociaux comme terrain sociolinguistique** sont un thème récurrent à Biskra : langage du clavardage sur Facebook, insécurité linguistique sur Messenger, caricatures sur Facebook, Twitter pour l'écrit. À Batna 2, des thèses portent sur le tchat, les smileys, les blogs et les forums.
- **L'alternance codique français/arabe algérien** est le sujet sociolinguistique le plus fréquent, étudié en classe, à l'université, à la télévision (« Ness Nessma », Canal Algérie, « Algérie 3 »), dans le rap et dans la presse (chroniques du Quotidien d'Oran et du Soir d'Algérie).
- La concurrence entre le **français et l'anglais** est un thème émergent depuis 2022 : anglais langue médiatrice en classe de FLE, contact français/anglais au primaire, enseignement simultané des deux langues.
- **Représentations et insécurité linguistique** : représentations du français chez les élèves et les étudiants, discours épilinguistiques, statut du français face à l'anglais.
- **Parlers locaux et dialectologie** à Sétif 2 : parler des jeunes sétifiens (2023), parler de Jijel et contact arabe/berbère (2026), proverbes des Aurès (2025), emprunts au français dans l'arabe des Ziban (Biskra, 2019).
- **Lexicologie et néologie** : néologismes de la presse algérienne (El Watan, presse francophone), dictionnaires du français en Algérie, particularités lexicales panmaghrébines (Batna 2, 2023), néologie dans le Petit Larousse (Sétif).
- **Sémiotique de l'image et de la publicité** : affiches des opérateurs mobiles, image publicitaire, caricatures de presse (Dilem, Le Soir d'Algérie), paratexte journalistique.
- **Analyse du discours** : débat télévisé, discours politique, violence verbale, interdiscours polémique, subjectivité dans le discours scientifique.
- **Pragmatique** : implicite dans les séries télévisées (« Nass Mlah City »), politesse en milieu hospitalier, consultation médicale, formes d'adresse à l'université.
- **Phonétique** : production des voyelles du français par des étudiants de M'sila, voyelles oralo-nasales, perception de l'assimilation, intonation. Ces travaux sont surtout de niveau magister ou doctorat.
- Le **tamazight est peu présent** dans les dépôts de l'Est accessibles : un mémoire de magister sur le kabyle face au français (Batna, terrain Tizi Ouzou), la thèse sur Jijel (contact arabe/berbère) et une recherche « chaoui » sans résultat spécifique en français. Les dépôts de Béjaïa, qui en auraient le plus, n'ont pas répondu.
- On ne trouve **presque aucun travail de linguistique de corpus outillée ou de TAL** dans les départements de français. Ces outils restent cantonnés à l'informatique et à l'électronique : reconnaissance de la parole arabe, systèmes intelligents. C'est le principal angle ouvert que reprennent nos candidats : évaluation d'outils d'IA, concordanciers, transcription automatique.
- Les thèses de doctorat de Sétif 2 et de Batna 2 relèvent souvent de l'école doctorale algéro-française et portent sur des terrains de toute la région : M'sila, Constantine, Batna, Sétif, Jijel.

## Candidats produits

25 idées au format C1 (`statut: existant`), chacune avec une source confirmée et un angle ouvert. Répartition :
- sociolinguistique : 6 ;
- pragmatique, sémiotique, lexicologie, phonétique, analyse du discours : 3 chacune ;
- didactique : 2 ;
- linguistique de corpus et TAL : 1 ;
- syntaxe et sémantique : 1.

Les 25 idées impliquent toutes une IA, une application ou un site web. Le tamazight intervient dans 5 idées, l'arabe algérien dans la plupart.

Deux idées pourraient relever du dispositif « startup », si `research/cadre-algerien.md` le confirme : l'atlas sonore en ligne des parlers de BBA (`atlas-sonore-parlers-bba-arabe-berbere`) et le glossaire en ligne des algérianismes (`algerianismes-modeles-de-langage-glossaire-en-ligne`). Le champ `startup` est laissé à `null` ; la décision revient au curateur.
