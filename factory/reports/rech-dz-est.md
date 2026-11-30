# rech-dz-est — notes

Statut : terminé.

- Candidats : `factory/work/candidates/rech-dz-est.json` contient 25 idées, toutes `existant` avec une source confirmée. Les 25 URL ont été revérifiées en HTTP 200 le 2026-11-30.
- Rapport : `research/rech-dz-est.md`.
- PDF de preuve : `factory/tmp/rech-dz-est/` (pages de garde lues avec pdftotext).
- Commits : caa9905 (8), 8f485f6 (17), 4e2ebeb (25), puis le commit du rapport.

## Décisions
- URL au format `/items/<uuid>` pour les dépôts DSpace 7/8 (BBA, Sétif 2, Batna 2), parce que c'est l'adresse qui a renvoyé 200 et qui est canonique dans DSpace 7+. Une fois, le handle de BBA a renvoyé une erreur 500. Pour Biskra (JSPUI), l'URL est celle du handle.
- Sétif 2 s'affiche uniquement côté navigateur. La preuve repose donc sur l'API REST du même dépôt et sur la page de garde du PDF.
- Les mémoires de magister sont typés `memoire-autre`, faute de valeur « magister » dans l'énumération.
- `startup` est laissé à `null` partout. Deux idées pourraient qualifier ; elles sont signalées dans le rapport, et la décision revient au curateur une fois le cadre connu.
- Écarté : le mémoire de Biskra 123456789/5277 (rap et alternance codique), parce que le PDF n'a pas de page de garde et que le type de la notice est « Other », donc non confirmable.
- La didactique est volontairement limitée à 2 idées, bien qu'elle domine les dépôts, à cause du plafond de 12 fixé dans le plan.

## Non fait
- Béjaïa, Jijel, Constantine 1, Guelma, M'sila, Oum El Bouaghi, Annaba, Skikda, Khenchela et Mila n'ont pas répondu depuis ce poste.
