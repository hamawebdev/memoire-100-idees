import json,unicodedata,re,sys
d=json.load(open(sys.argv[1]))
SD={'sociolinguistique':'Sociolinguistique','analyse-du-discours':'Analyse du discours','pragmatique':'Pragmatique et interactions','semiotique':'Sémiotique','lexicologie':'Lexicologie, terminologie et néologie','linguistique-de-corpus-tal':'Linguistique de corpus et TAL','didactique':'Didactique du FLE','phonetique':'Phonétique et phonologie','syntaxe-semantique':'Syntaxe et sémantique'}
TT={'ia':'IA intelligence artificielle','application':'Application','site-web':'Site web'}
n=lambda s: unicodedata.normalize('NFD',s or '').encode('ascii','ignore').decode().lower()
def text(r):
  s=r.get('source') or {}
  return n(' '.join([r['titre'],r['question'],r['resume'],r['methode'],r['corpus'],' '.join(r['motsCles']),s.get('titre',''),s.get('auteur',''),SD[r['sousDomaine']]]+[TT[t['type']] for t in r['technologie']]))
def match(r,q):
  t=text(r); words=set(re.findall(r'[a-z0-9]+',t))
  for m in re.findall(r'[a-z0-9]+',n(q)):
    if len(m)<=3:
      if m not in words and m+'s' not in words: return False
    elif m not in t: return False
  return True
qs=json.load(open(sys.argv[2]))
print(json.dumps([[q, ','.join(str(r['num']) for r in d if match(r,q))] for q in qs],ensure_ascii=False))
