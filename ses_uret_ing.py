import json, os, subprocess, time
import soundfile as sf, numpy as np
items=json.load(open('ingilizce/ses_liste.json'));t0=time.time();n=0
from kokoro import KPipeline
pipe=KPipeline(lang_code='a')
def mp3(w,out):subprocess.run(['ffmpeg','-loglevel','error','-y','-i',w,'-af','silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-16:TP=-1.5','-ac','1','-b:a','48k',out],check=True)
for it in items:
    out=it['f']+'.mp3'
    if os.path.exists(out): continue
    os.makedirs(os.path.dirname(out),exist_ok=True)
    if it['e']=='kokoro':
        a=np.concatenate([np.asarray(c) for _,_,c in pipe(it['t'],voice=it['v'],speed=it['sp'])]);sf.write('/tmp/x.wav',a,24000)
    else:
        subprocess.run(['piper','-m','/tmp/ar.onnx','--length_scale',str(it['ls']),'--output_file','/tmp/x.wav'],input=it['t'].encode(),check=True,capture_output=True)
    mp3('/tmp/x.wav',out);n+=1
    if n%50==0:print(n,round(time.time()-t0),'s',flush=True)
print('done',n,round(time.time()-t0),'s')
