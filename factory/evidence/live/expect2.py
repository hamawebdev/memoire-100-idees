import json,unicodedata,re,sys,html
def n(s): return ' '+re.sub(r'[^a-z0-9]+',' ',unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower()).strip()+' '
T={}
for i in range(1,101):
  s=open(f'fiches-html/{i}.html').read()
  m=s[s.find('<main'):s.find('</main>')]
  m=re.sub(r'<nav class="suite".*?</nav>','',m,flags=re.S)
  m=re.sub(r'<span class="url">.*?</span>','',m)
  T[i]=n(html.unescape(re.sub(r'<[^>]+>',' ',m)))
out={}
for q in sys.argv[1:]:
  toks=n(q).split()
  phrase=sorted(k for k,t in T.items() if ' '+' '.join(toks)+' ' in t or ' '+' '.join(toks) in t) if toks else list(T)
  sub=sorted(k for k,t in T.items() if ' '.join(toks) in t) if toks else list(T)
  andw=sorted(k for k,t in T.items() if all(w in t for w in toks)) if toks else list(T)
  out[q]={'prefix':phrase,'substr':sub,'and':andw}
  print(json.dumps(q),'word-prefix',len(phrase),'substr',len(sub),'and-substr',len(andw))
json.dump(out,open('expect-search.json','w'))
