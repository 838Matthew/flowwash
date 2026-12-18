import json,sys
P=json.load(open('plan.json'));S={s['id']:s for s in P['sheets']}
n=sys.argv[1];ids=sys.argv[2].split(',');q=sys.argv[3] if len(sys.argv)>3 else 'high'
req=[];m={}
for i,sid in enumerate(ids):
    qq=q;key=sid
    if sid.endswith('@med'): sid=sid[:-4];qq='medium'
    req.append({'index':i,'params':{'model':'gpt_image_2_6','quality':qq,'resolution':'2k','aspect_ratio':'4:3','use_case':'illustration','prompt':S[sid]['prompt']}});m[i]=key
json.dump({'requests':req},open(f'/home/user/flowwash/gen/w{n}.json','w'))
json.dump(m,open(f'w{n}.map.json','w'));print(m)
