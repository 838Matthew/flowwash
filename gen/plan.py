import json,sys
sys.path.insert(0,'.')
from prompt import build
CATS=[('mp','Madeira people','Fishermen, markets, cafés, festas and daily life','fig','mpeople'),
('fr','People everywhere','Pétanque, Paris, Cherbourg and every era','fig','france'),
('ms','Madeira streets and buildings','Funchal, villages, churches and landmarks','gen','streets'),
('mm','Madeira mountains and sea','Peaks, levadas, forests, cliffs and coast','gen','mountains'),
('mo','Café table and objects','Chairs, cups, glasses, bread and things around you','gen','objects'),
('bt','Boats','Sailboats from every angle, fishing boats and cruise ships','gen','boats'),
('lx','Lisbon','Trams, the bridge, Cristo Rei, A Brasileira and Pessoa','gen','lisbon'),
('an','Madeiran animals','Lizards, swifts, dolphins, whales and the farm','gen','animals'),
('dr','Drills','Shapes, edges, values, hands and faces','gen','drills')]
sheets=[]
for cid,name,desc,kind,f in CATS:
    import os
    rows=[l.strip().split('|') for l in open(f'subj/{f}.txt') if l.strip()]
    if os.path.exists(f'subj/{f}2.txt'): rows+=[l.strip().split('|') for l in open(f'subj/{f}2.txt') if l.strip()]
    for s in range(len(rows)//4):
        rr=rows[s*4:s*4+4];sid=f'{cid}{s+1:02d}'
        sheets.append({'id':sid,'cat':cid,'kind':kind,'rows':[{'id':f'{sid}r{i+1}','t':r[0],'s':r[1],'d':r[2]} for i,r in enumerate(rr)],'prompt':build([r[2] for r in rr],kind)})
json.dump({'cats':[c[:3] for c in CATS],'sheets':sheets},open('plan.json','w'),ensure_ascii=False,indent=0)
print(len(sheets),{c[0]:sum(1 for s in sheets if s['cat']==c[0]) for c in CATS})
