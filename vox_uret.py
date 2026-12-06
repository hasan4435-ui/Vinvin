import json, os, subprocess, time
import soundfile as sf
from yazgi_tts import YazgiTTS, RATE
items=json.load(open(__import__('sys').argv[1]));tts=YazgiTTS();t0=time.time();n=0

for it in items:
    out=it['f']+'.mp3';os.makedirs(os.path.dirname(out),exist_ok=True)
    if os.path.exists(out): continue
    a=tts.say(it['t'],voice=it['v']);sf.write('/tmp/x.wav',a,RATE)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/x.wav','-af','loudnorm=I=-16:TP=-1.5','-ac','1','-b:a','48k',out],check=True);n+=1
    if n%25==0: print(n,round(time.time()-t0),'s',flush=True)
print('done',n,round(time.time()-t0),'s')
