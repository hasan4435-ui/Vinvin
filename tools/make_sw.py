"""Her uygulama için çevrimdışı çalışma (service worker) dosyası üretir.
Kullanım: python3 tools/make_sw.py  (her yayından önce çalıştırılır)"""
import glob, hashlib, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
APPS={
 '.':{'files':['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'],'globs':['sounds/*.mp3','img/*.jpg','img/v/*','img/c/*','vox/*.mp3']},
 'erva':{'files':['erva/index.html','erva/app.js','erva/oyun.js','oyunpaketi/paket.js','erva/content.js','erva/art.js','erva/manifest.webmanifest','erva/icon-192.png','erva/icon-512.png','erva/apple-touch-icon.png','erva/yuz.enc',
   'din/din.js','din/din.css','din/sozluk.js','din/AmiriQuran.woff2','sounds/basari.mp3','sounds/alkis.mp3','sounds/balon.mp3'],
   'globs':['din/ses/*.mp3','din/anlatim/male-01/*.mp3','din/en/*.mp3','din/soz/male-01/*.mp3','din/konu/erva/*.mp3']},
 'asel':{'files':['asel/index.html','asel/app.js','asel/content.js','asel/fun.js','asel/oyunlar.js','oyunpaketi/paket.js','asel/manifest.webmanifest','asel/icon-192.png','asel/icon-512.png','asel/apple-touch-icon.png','asel/yuz.enc','erva/art.js',
   'din/din.js','din/din.css','din/sozluk.js','din/AmiriQuran.woff2','sounds/basari.mp3','sounds/alkis.mp3'],
   'globs':['din/ses/*.mp3','din/anlatim/female-04/*.mp3','din/en/*.mp3','din/tr/*.mp3','din/soz/female-04/*.mp3','din/konu/asel/*.mp3']},
 'menajer':{'files':['menajer/index.html','menajer/veri.js','menajer/motor.js','menajer/arayuz.js','menajer/manifest.webmanifest','menajer/icon-192.png','menajer/icon-512.png','menajer/apple-touch-icon.png'],'globs':[]},
 'gorev':{'files':['gorev/index.html','gorev/app.js','gorev/manifest.webmanifest','gorev/icon-192.png','gorev/icon-512.png','gorev/apple-touch-icon.png','gorev/ikon-192.png','gorev/ikon-512.png','gorev/ikon-m-192.png','gorev/ikon-m-512.png'],'globs':[]},
 'yaris':{'files':['yaris/index.html','yaris/app.js','yaris/manifest.webmanifest','yaris/icon-192.png','yaris/icon-512.png','yaris/icon-m-192.png','yaris/icon-m-512.png','yaris/apple-touch-icon.png','oyunpaketi/paket.js'],'globs':[]},
 'ingilizce':{'files':['ingilizce/index.html','ingilizce/app.js','ingilizce/icerik.js','ingilizce/manifest.webmanifest','ingilizce/icon-192.png','ingilizce/icon-512.png','ingilizce/apple-touch-icon.png'],'globs':['ingilizce/ses/*.mp3']}}

# ---- Aysima'nın Dünyası: Asel'in uygulamasından HER YAYINDA otomatik üretilir (Asel'e gelen her güncelleme Aysima'ya da geçer) ----
PROFILLER={'aysima':{'ad':'Aysima','kod':'Aysima','aile':False,'mesajBaslik':'Mesaj gönder','mesajKime':'uygulamayı hazırlayana',
  'kime':['Annem','Babam','İbrahim Kardeşim','Öğretmenim','Arkadaşım','Babaannem','Anneannem','Teyzem'],'isimler':['Aysima','İbrahim','Elif','Can','Zeynep','Ali','Defne']}}
def kopya_uret(klasor,P):
    import re as _re
    os.makedirs(klasor,exist_ok=True)
    h=open('asel/index.html',encoding='utf8').read()
    ad=P['ad'];ek="'nın" if ad[-1] in 'aıou' else "'nin" if ad[-1] in 'ei' else "'nun" if ad[-1] in 'ou' else "'ın"
    baslik=ad+ek+' Dünyası'
    h=h.replace("Asel'in Dünyası",baslik)
    # Asel klasöründeki dosyaları ../asel/ üzerinden kullan
    h=_re.sub(r'(src|href)="(?!https?:|//|\.\./|#|manifest\.webmanifest|sw\.js)([^"]+)"',lambda m:f'{m.group(1)}="../asel/{m.group(2)}"',h)
    h=h.replace('<script src="../asel/content.js"></script>','<script>window.PROFIL='+json.dumps(P,ensure_ascii=False)+';(function(){var P="'+klasor+':",S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;S.getItem=function(k){return g.call(this,P+k)};S.setItem=function(k,v){return s.call(this,P+k,v)};S.removeItem=function(k){return r.call(this,P+k)}})();</script>\n<script src="../asel/content.js"></script>',1)
    open(klasor+'/index.html','w',encoding='utf8').write(h)
    m=json.load(open('asel/manifest.webmanifest',encoding='utf8'))
    m.update({'name':baslik,'short_name':ad,'id':'./?app='+klasor})
    for ic in m.get('icons',[]):ic['src']='../asel/'+ic['src']
    open(klasor+'/manifest.webmanifest','w',encoding='utf8').write(json.dumps(m,ensure_ascii=False,indent=1))
for _k,_P in PROFILLER.items():
    kopya_uret(_k,_P)
    _a=APPS['asel'];APPS[_k]={'files':[_k+'/index.html',_k+'/manifest.webmanifest']+[x for x in _a['files'] if x not in('asel/index.html','asel/manifest.webmanifest','asel/yuz.enc')],'globs':list(_a['globs'])}
TPL=open('tools/sw_template.js').read()
for app,cfg in APPS.items():
    fs=[f for f in cfg['files'] if os.path.exists(f)]
    for g in cfg['globs']: fs+=sorted(glob.glob(g))
    h=hashlib.sha1()
    for f in fs: h.update(f.encode()); h.update(open(f,'rb').read())
    base='' if app=='.' else '../'
    urls=[(f if app=='.' else ('../'+f if not f.startswith(app+'/') else f[len(app)+1:])) for f in fs]
    urls=['./' if u in('index.html',) else u for u in urls]
    name='vinvin' if app=='.' else app
    js=TPL.replace('__NAME__',name).replace('__VER__',h.hexdigest()[:12]).replace('__FILES__',json.dumps(urls,ensure_ascii=False))
    out='sw.js' if app=='.' else app+'/sw.js'
    open(out,'w').write(js)
    print(out,len(urls),'dosya',round(sum(os.path.getsize(f) for f in fs)/1e6,1),'MB',h.hexdigest()[:12])
