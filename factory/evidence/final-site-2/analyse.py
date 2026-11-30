import json,sys,unicodedata,re
R=json.load(open(sys.argv[1]))
D=json.load(open('/mnt/data/ideas 100/factory/tmp/inst-fs2/src/data/ideas.json'))
SD={'Sociolinguistique','Analyse du discours','Pragmatique et interactions','Sémiotique','Lexicologie, terminologie et néologie','Linguistique de corpus et TAL','Didactique du FLE','Phonétique et phonologie','Syntaxe et sémantique'}
c=R['cards']; print('cards',len(c),'compte',R['compteAll'],'problems',R['problems'])
nums=[x['num'] for x in c]; print('distinct nums',len(set(nums)), sorted(map(int,nums))==list(range(1,101)))
print('distinct titles',len(set(x['titre'] for x in c)))
bad=[x['num'] for x in c if sum(b in SD for b in x['badges'])!=1 or sum(b in('Travail existant','Idée nouvelle') for b in x['badges'])!=1]; print('cards lacking exactly one sd and one statut badge',bad)
F=R['fiches']; print('fiches',len(F))
# fiche-derived oracle
fo={}
for f in F:
  n=re.sub(r'\D','',f['numtxt']); assert n==f['card'],(n,f['card'])
  sd=f['fields'].get('Sous-domaine'); st='existant' if 'Travail existant' in f['badges'] else ('nouveau' if 'Idée nouvelle' in f['badges'] else None)
  fo[n]=dict(sd=sd,st=st,techs=f['techs'],startup=any('startup' in b.lower() for b in f['badges']),src=f['source'],angle=f['hasAngle'],h1=f['h1'],title=f['title'])
  card=[x for x in c if x['num']==n][0]
  if card['titre']!=f['h1']: print('title mismatch',n)
  if f['overflow']: print('overflow fiche',n)
print('fiche sd missing',[n for n,v in fo.items() if v['sd'] not in SD])
print('existant without link/angle',[n for n,v in fo.items() if v['st']=='existant' and (not v['src'] or not v['angle'] or v['src']['target']!='_blank')])
print('nouveau with link',[n for n,v in fo.items() if v['st']=='nouveau' and v['src']])
print('statut None',[n for n,v in fo.items() if v['st'] is None])
from collections import Counter
print('sd counts',Counter(v['sd'] for v in fo.values()),sum(Counter(v['sd'] for v in fo.values()).values()))
print('statut',Counter(v['st'] for v in fo.values()))
tc=Counter(t for v in fo.values() for t in set(v['techs'])); print('tech',tc,'sans',sum(1 for v in fo.values() if not v['techs']),'startup',sum(v['startup'] for v in fo.values()))
# compare to json
for d in D:
  v=fo[str(d['num'])]
  if v['st']!=d['statut']: print('statut diff json',d['num'])
  if (v['src'] or {}).get('href')!=(d['source'] or {}).get('url'): print('url diff',d['num'])
  if v['startup']!=bool(d['startup']): print('startup diff',d['num'])
# filters vs fiches
lab={'ia':'IA','application':'Application','site-web':'Site web'}
sdl={}
for d in D: sdl[d['sousDomaine']]=fo[str(d['num'])]['sd']
for k,r in R['filters'].items():
  got=set(r['nums']); cn=int(re.match(r'(\d+)',r['compte']).group(1))
  name,_,val=k.partition('=')
  if name=='sd': exp={n for n,v in fo.items() if v['sd']==sdl[val]}
  elif name=='statut': exp={n for n,v in fo.items() if v['st']==val}
  elif name=='tech': exp={n for n,v in fo.items() if (not v['techs'] if val=='aucune' else lab[val] in v['techs'])}
  elif name=='startup': exp={n for n,v in fo.items() if v['startup']}
  else: exp={n for n,v in fo.items() if v['sd']=='Sociolinguistique' and v['st']=='nouveau' and 'IA' in v['techs']}
  lc=re.search(r'\((\d+)\)',r.get('label') or '')
  ok= got==exp and cn==len(got) and (not lc or int(lc.group(1))==len(got))
  print('FILTER',k,'label',r.get('label'),'compte',r['compte'],'shown',len(got),'fiches',len(exp),'OK' if ok else 'MISMATCH','url',r['url'].split('/')[-1])
print('enter',R['enter']);print('reload',R['reload']);print('back',R['back']);print('homeSearch',R['homeSearch'])
for k,v in R['homeLinks'].items(): print('HOMELINK',k,'->',v['url'].split('100/')[-1] if 'file' in v['url'] else v['url'],v['compte'],v['title'])
