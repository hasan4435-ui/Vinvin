import json, os, subprocess, sys, time
import soundfile as sf
from yazgi_tts import YazgiTTS, RATE
items=json.load(open('din/anlatim.json'))
tts=YazgiTTS(pronunciations={"Ebvâ":"ebva","Sürâka":"süraka","Hacerü'l-Esved":"haceru'l esved","Suffe":"suffe","Nesâî":"nesai"})
os.makedirs('/tmp/w',exist_ok=True);t0=time.time();n=0
for it in items:
    out=f"din/anlatim/{it['f']}.mp3"
    if os.path.exists(out): continue
    os.makedirs(os.path.dirname(out),exist_ok=True)
    a=tts.say(it['t'],voice=it['v']); w='/tmp/w/x.wav'; sf.write(w,a,RATE)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',w,'-af','loudnorm=I=-18:TP=-2','-ac','1','-b:a','48k',out],check=True); n+=1
    if n%20==0: print(n,round(time.time()-t0),'s',flush=True)
print('done',n,round(time.time()-t0),'s')
