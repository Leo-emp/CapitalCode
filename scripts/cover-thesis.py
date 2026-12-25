# print thesis + first facts for packaged videos whose output title is in the args (kind long/short)
import json,glob,os,sys
kind=sys.argv[1]; want=sys.argv[2:]; seen=set()
for j in sorted(glob.glob('temp/jobs/*/job.json')):
    J=json.load(open(j,encoding='utf8')); p=J['steps'].get('package')
    if not p or J.get('kind')!=kind: continue
    t=os.path.basename(p['folder']).rsplit('_20',1)[0]
    if t not in want or t in seen: continue
    seen.add(t); d=os.path.dirname(j)
    try: S=json.load(open(d+'/script.json',encoding='utf8'))
    except Exception: continue
    print('==',t); print(' T:',S.get('thesis'))
    F=json.load(open(d+'/facts.json',encoding='utf8')); F=F.get('facts',F) if isinstance(F,dict) else F
    print(' F:', ' ; '.join(f"{f['value']} {f['unit'][:50]}" for f in F[:8]))
print('MISSING', set(want)-seen)
