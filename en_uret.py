import json, os, subprocess, time
import soundfile as sf, numpy as np
from kokoro import KPipeline
items=json.load(open('en_liste.json'));os.makedirs('din/en',exist_ok=True)
pipe=KPipeline(lang_code='a');t0=time.time();n=0
for it in items:
    out=f"din/en/{it['f']}.mp3"
    if os.path.exists(out): continue
    txt=it['t'].replace('PE (physical education)','P.E., physical education')
    chunks=[a for _,_,a in pipe(txt,voice='af_heart',speed=0.85)]
    a=np.concatenate([np.asarray(c) for c in chunks]); sf.write('/tmp/e.wav',a,24000)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/e.wav','-af','silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-16:TP=-1.5','-ac','1','-b:a','48k',out],check=True);n+=1
print('done',n,round(time.time()-t0),'s')
