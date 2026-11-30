import json,unicodedata,re,sys
d=json.load(open('ideas-93bd322.json'))
def n(s): return re.sub(r'[^a-z0-9]+',' ',unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower())
def flat(o):
  if isinstance(o,dict): return ' '.join(flat(v) for k,v in o.items() if k not in('preuve','url','verifie','slug'))
  if isinstance(o,list): return ' '.join(flat(v) for v in o)
  return str(o)
T={x['num']:' '+n(flat(x))+' ' for x in d}
qs=sys.argv[1:]
for q in qs:
  toks=n(q).split()
  phrase=[k for k,t in T.items() if ' '+' '.join(toks) in t] if toks else []
  andw=[k for k,t in T.items() if all(w in t for w in toks)] if toks else list(T)
  print(json.dumps(q), 'phrase',len(phrase),'and',len(andw))
