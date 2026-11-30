import json,sys,unicodedata,re
R=json.load(open(sys.argv[1])); D=json.load(open('/mnt/data/ideas 100/factory/tmp/inst-fs2/src/data/ideas.json'))
def norm(s):
  s=s.lower().replace('œ','oe').replace('æ','ae')
  s=''.join(ch for ch in unicodedata.normalize('NFD',s) if unicodedata.category(ch)!='Mn')
  return ' '+re.sub(r'[^a-z0-9]+',' ',s)+' '
TXT={}
for d in D:
  src=d['source'] or {}
  TXT[str(d['num'])]=norm(' '.join([d['titre'],d['question'],d['resume'],d['methode'],d['corpus'],' '.join(d['motsCles']),' '.join({'francais':'Français','arabe-standard':'Arabe standard','arabe-algerien':'Arabe algérien darija','tamazight':'Tamazight','anglais':'Anglais','autre':''}[l] for l in d['langues']),src.get('titre',''),src.get('auteur','')]))
def match(q):
  ws=norm(q).split()
  if not ws: return set(TXT)
  return {n for n,t in TXT.items() if all(((' '+w+' ') in t) if len(w)<=3 else (w in t) for w in ws)}
for q,r in R['search'].items():
  got=set(r['nums']); exp=match(q)
  flag='' if got==exp else f'  DIFF extra={sorted(got-exp,key=int)} missing={sorted(exp-got,key=int)}'
  print(f'{q[:40]!r:44} {r["compte"]:22} vide={r["vide"]}{flag}')
