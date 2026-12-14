'use strict';
/* Aile Görev Takibi — 4 şifreli oturum (Baba, Anne, Erva, Asel) + Ömer çıkartma tablosu.
   Tüm veriler aile koduyla cihazda şifrelenir (AES-GCM). Şikâyet metinleri ayrıca yalnızca babanın anahtarıyla şifrelenir (RSA-OAEP). */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const APP=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KISI={baba:{ad:'Baba',e:'👨',c:'#2f5d8a'},anne:{ad:'Anne',e:'👩',c:'#c2477a'},erva:{ad:'Erva',e:'👧',c:'#7a4fc9'},asel:{ad:'Asel',e:'👧🏻',c:'#e07b22'},omer:{ad:'Ömer',e:'👦🏻',c:'#2e9e6b'}};
const COCUK=['erva','asel'],HEDEF=['erva','asel','omer'];
const GUNAD=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
function toast(t,ms=2600){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),ms)}
const pad=n=>String(n).padStart(2,'0');
const ymd=(d=new Date())=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
const wd=(d=new Date())=>(d.getDay()+6)%7+1; // 1=Pzt..7=Paz
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const trTarih=d=>d.toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'long'});
const saatStr=ts=>{const d=new Date(ts);return (ymd(d)===ymd()?'':d.toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' ')+pad(d.getHours())+':'+pad(d.getMinutes())};
const rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ---------------- şifreleme ---------------- */
const te=new TextEncoder(),td=new TextDecoder();
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const normKod=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
async function pbk(pass,salt,it,usage=['encrypt','decrypt'],ext=false){const k=await crypto.subtle.importKey('raw',te.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode(salt),iterations:it,hash:'SHA-256'},k,{name:'AES-GCM',length:256},ext,usage)}
async function aesEnc(key,obj){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(obj)));const o=new Uint8Array(12+ct.byteLength);o.set(iv);o.set(new Uint8Array(ct),12);return b64(o)}
async function aesDec(key,s){const b=ub64(s);return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))))}
let KEY=null,FID=null,KOD=null;
async function loadKey(){const r=localStorage.getItem('gv-k'),f=localStorage.getItem('gv-f');if(!r||!f)return false;
 KEY=await crypto.subtle.importKey('raw',ub64(r),'AES-GCM',false,['encrypt','decrypt']);FID=f;return true}
async function setKod(kod){const k=normKod(kod);if(k.length<8)throw new Error('kısa');
 const key=await pbk(k,'aile-gorev-v1',150000,['encrypt','decrypt'],true);const raw=await crypto.subtle.exportKey('raw',key);
 const fid=(await sha('gorev|'+k)).slice(0,32);return {raw:b64(raw),fid}}
const pinHash=(kisi,pin)=>sha(FID+'|'+kisi+'|'+pin);
/* babanın şikâyet anahtarı */
let BABA_PRIV=null;
async function sarmala(pk,sifre){const salt=rid();const w=await pbk(sifre,'bp-'+salt,250000);const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},w,pk);return {salt,iv:b64(iv),ct:b64(ct)}}
async function coz(bp,sifre){const w=await pbk(sifre,'bp-'+bp.salt,250000);return crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(bp.iv)},w,ub64(bp.ct))}
async function babaAnahtarUret(pin){const kp=await crypto.subtle.generateKey({name:'RSA-OAEP',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['encrypt','decrypt']);
 const pub=await crypto.subtle.exportKey('jwk',kp.publicKey);const pk=await crypto.subtle.exportKey('pkcs8',kp.privateKey);
 const salt=rid();const w=await pbk(pin+'|'+FID,'bp-'+salt,250000);const iv=crypto.getRandomValues(new Uint8Array(12));
 const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},w,pk);return {pub,bp:{salt,iv:b64(iv),ct:b64(ct)},bk:await sarmala(pk,KOD+'|baba-kurtarma|'+FID),kk:await sarmala(te.encode(KOD),pin+'|'+FID)}}
async function babaAnahtarAc(pin){try{if(CFG.kk)KOD=td.decode(await coz(CFG.kk,pin+'|'+FID))}catch(e){}const bp=CFG.bp;const w=await pbk(pin+'|'+FID,'bp-'+bp.salt,250000);
 const pk=await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(bp.iv)},w,ub64(bp.ct));BABA_PRIV=await crypto.subtle.importKey('pkcs8',pk,{name:'RSA-OAEP',hash:'SHA-256'},false,['decrypt'])}
async function babayaSifrele(text){const pub=await crypto.subtle.importKey('jwk',CFG.pub,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
 const k=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt']);const raw=await crypto.subtle.exportKey('raw',k);
 const wk=await crypto.subtle.encrypt({name:'RSA-OAEP'},pub,raw);const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,te.encode(text));
 return b64(wk)+'.'+b64(iv)+'.'+b64(ct)}
async function babaCoz(s){const [wk,iv,ct]=s.split('.');const raw=await crypto.subtle.decrypt({name:'RSA-OAEP'},BABA_PRIV,ub64(wk));
 const k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);return td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(iv)},k,ub64(ct)))}

/* ---------------- ortak veri: GoatCounter olayları (Veli Takip'in kullandığı sistem) ----------------
   Her kayıt aile koduyla şifrelenir ve "GV1|kayıtId|parça|toplam|veri" adlı bir olay olarak gönderilir.
   Okumak için Veli Takip anahtarı gerekir; o da aile koduyla şifreli olarak gk.enc dosyasında durur. */
const GCS='https://vinvin.goatcounter.com';
const SK='gv-state',PK='gv-pend';
let ST={recs:{},last:0,part:{}};try{ST=Object.assign(ST,JSON.parse(localStorage.getItem(SK))||{})}catch(e){}
let PEND=[];try{PEND=JSON.parse(localStorage.getItem(PK))||[]}catch(e){}
const saveST=()=>{try{localStorage.setItem(SK,JSON.stringify(ST))}catch(e){ // yer kalmazsa eski günleri at
 const sin='g:'+ymd(addDays(new Date(),-45));for(const k in ST.recs)if(k.startsWith('g:')&&k<sin||k.startsWith('o:')&&ST.recs[k].t<Date.now()-50*864e5)delete ST.recs[k];try{localStorage.setItem(SK,JSON.stringify(ST))}catch(e2){}}};
const savePend=()=>localStorage.setItem(PK,JSON.stringify(PEND));
let GCKEY=null,ONLINE=true,SON_SYNC=0;
const b64u=s=>s.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),ub64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return s};
function uygula(rec){if(!rec||!rec.key)return;const o=ST.recs[rec.key];if(!o||(rec.t||0)>=(o.t||0))ST.recs[rec.key]=rec}
async function gonder(p){const u=GCS+'/count?'+new URLSearchParams({p:p.path,t:'gv',e:'true',s:String(screen.width||0),b:'0',rnd:Math.random().toString(36).slice(2)});
 await fetch(u,{mode:'no-cors',cache:'no-store',keepalive:true})}
async function kayit(key,obj){const rec=Object.assign({},obj,{key,id:rid(),t:Date.now(),w:WHO||'?'});uygula(rec);saveST();
 const enc=b64u(await aesEnc(KEY,rec));const N=Math.ceil(enc.length/900);for(let i=0;i<N;i++)PEND.push({id:rec.id,path:`GV1|${rec.id}|${i}|${N}|${enc.slice(i*900,(i+1)*900)}`,at:0});savePend();gonderKuyruk();return rec}
async function gonderKuyruk(){let degisti=false;for(const p of PEND){if(Date.now()-p.at<180000)continue;try{await gonder(p);p.at=Date.now();degisti=true}catch(e){ONLINE=false;break}}if(degisti)savePend();durum()}
async function gcKeyYukle(){const yerel=localStorage.getItem('gc-key');if(yerel){GCKEY=yerel;return 'yerel'}
 try{const r=await fetch('gk.enc',{cache:'no-cache'});if(r.ok){const t=(await r.text()).trim();if(t){GCKEY=(await aesDec(KEY,t)).k;localStorage.setItem('gv-gk',GCKEY);return 'dosya'}}}catch(e){}
 const c=localStorage.getItem('gv-gk');if(c){GCKEY=c;return 'dosya'}return null}
async function sync(){if(!GCKEY)return false;let after=ST.last||0,yeni=false;
 try{for(let i=0;i<60;i++){const r=await fetch(GCS+'/api/v0/paths?'+new URLSearchParams({limit:'200',after:String(after)}),{headers:{Authorization:'Bearer '+GCKEY},cache:'no-store'});
   if(!r.ok)throw new Error('paths '+r.status);const j=await r.json();
   for(const p of j.paths||[]){after=Math.max(after,p.id);const m=/^GV1\|([a-z0-9]+)\|(\d+)\|(\d+)\|(.+)$/.exec(p.path||'');if(!m)continue;
    const [,id,i2,n,chunk]=m;const P=ST.part[id]||(ST.part[id]={n:+n,c:{}});P.c[i2]=chunk;
    if(Object.keys(P.c).length>=P.n){delete ST.part[id];try{const enc=ub64u([...Array(P.n).keys()].map(k=>P.c[k]).join(''));uygula(await aesDec(KEY,enc));yeni=true}catch(e){}}
    PEND=PEND.filter(x=>!(x.id===id&&x.path===p.path))}
   ST.last=after;if(!j.more)break}
  ONLINE=true;SON_SYNC=Date.now();saveST();savePend();durum();return yeni}catch(e){ONLINE=false;durum();return false}}
function durum(){const e=$('#net');if(!e)return;e.textContent=!ONLINE?'📴 internet yok — kaydedildi, bağlanınca gidecek':PEND.length?'⏳ gönderiliyor':''}
addEventListener('online',()=>{ONLINE=true;PEND.forEach(p=>p.at=0);gonderKuyruk()});
setInterval(()=>{gonderKuyruk()},30000);

/* ---------------- veri modeli ---------------- */
let CFG=null,WHO=null,GK_DOSYA=false;
const VARSAYILAN=()=>({v:1,saat:'20:00',
 kurallar:['Herkes kendi işini kendisi yapar; evin işi hepimizin işidir.','Görevler her gün saat 20:00\'ye kadar biter.','Yediğimizi kaldırır, çıkardığımızı kirli sepetine atarız.','Büyüklerimize saygılı konuşur, "efendim" deriz; kardeşimize şefkatle davranırız.','Yemeğe besmeleyle başlar, "elhamdülillah" diyerek kalkarız.','Anne bağırmaz: yapılmayan görevi programa yazar, akşam babam bakar.','Görevini bitirmeyen o akşam tablet ve telefon kullanmaz.','Şikâyet etmeden önce kardeşinle konuşup çözmeyi dene.'],
 odul:'Haftanın şampiyonu hafta sonu bir aktivite seçer (park, sevdiği yemek, kitap...).',
 surpriz:'Anne ve babadan bir sürpriz hediye!',
 gorev:{
  erva:[['🛏️','Yatağımı topladım',[]],['👕','Kıyafetlerimi kaldırdım, kirlileri sepete attım',[]],['🍽️','Tabağımı kaldırdım, sofrayı toplamaya yardım ettim',[]],['🧹','Odamı 10 dakika topladım',[]],
   ['📚','Ödevimi yaptım, çantamı hazırladım',[1,2,3,4,7]],['🤲','Namazlarımı kıldım',[]],['🦷','Sabah ve akşam dişlerimi fırçaladım',[]],['👦🏻','Ömer\'le 10 dakika oynadım ya da kitap okudum',[2,4,6]],
   ['🍽️','Bulaşık makinesini boşalttım',[1]],['🍴','Sofrayı kurdum',[2]],['👚','Çamaşırları katladım',[3]],['👟','Ayakkabılığı düzenledim',[4]],['📞','Babaanne ve anneanneyi arayıp hâl hatır sordum',[5]],['🥘','Annemle mutfakta yemeğe yardım ettim',[6]],['🗑️','Çöpü çıkardım',[7]]],
  asel:[['🛏️','Yatağımı düzelttim',[]],['🧦','Kirlilerimi sepete attım',[]],['🍽️','Tabağımı mutfağa götürdüm',[]],['🧸','Oyuncaklarımı ve boyalarımı topladım',[]],['👟','Ayakkabılarımı ayakkabılığa koydum',[]],
   ['🦷','Sabah ve akşam dişlerimi fırçaladım',[]],['🤲','Sabah ve yatarken duamı okudum',[]],['📚','Ödevimi yaptım',[1,2,3,4,7]],
   ['🥄','Sofraya kaşık, peçete ve ekmek koydum',[1,3,5]],['🧦','Çorapları eşleştirdim',[2]],['🪴','Çiçekleri suladım',[4]],['☕','Misafire ya da büyüklere su/çay ikram ettim',[6]],['📖','Ömer\'e kitap okudum',[7]]],
  omer:[['🧸','Oyuncakları kutuya attı',[]],['🧦','Çorabını kirli sepetine attı',[]],['🗑️','Çöpü çöpe attı',[]],['🍽️','Yemekten sonra peçetesini götürdü',[]],['👟','Ayakkabısını ayakkabılığa koydu',[]],['🙏','"Lütfen" ve "teşekkür ederim" dedi',[]]]}});
function normCfg(c){c=JSON.parse(JSON.stringify(c));delete c.key;delete c.id;delete c.w;for(const k of HEDEF)c.gorev[k]=c.gorev[k].map(g=>Array.isArray(g)?{id:rid(),e:g[0],ad:g[1],gun:g[2]}:g);return c}
const cfgYukle=()=>{const r=ST.recs.cfg;CFG=r?normCfg(r):null;return CFG};
const bugunGorev=(kisi,d=new Date())=>(CFG.gorev[kisi]||[]).filter(g=>!g.gun.length||g.gun.includes(wd(d)));
function gunDurum(d){const p='g:'+ymd(d)+':',D={};for(const k in ST.recs)if(k.startsWith(p))D[k.slice(p.length)]=ST.recs[k];return D}
function saatGecti(){const [h,m]=(CFG.saat||'20:00').split(':').map(Number);const n=new Date();return n.getHours()*60+n.getMinutes()>=h*60+m}
function sonuc(D,kisi,g,d=new Date()){const c=D[kisi+'_'+g.id+'_c'],a=D[kisi+'_'+g.id+'_a'];
 const gecti=ymd(d)<ymd()||(ymd(d)===ymd()&&saatGecti());
 if(a&&a.a==='y')return{s:'ok',a,c};if(a&&a.a==='n')return{s:'no',a,c};
 if(c&&c.d)return{s:'done',c,a};return{s:gecti?'late':'open',a}}
const tamam=r=>r.s==='ok'||r.s==='done';
const IKON={ok:'✅',done:'☑️',no:'❌',late:'⏰',open:'⬜'};
const olaylar=()=>Object.values(ST.recs).filter(r=>r.key.startsWith('o:')&&r.t>Date.now()-35*864e5).sort((x,y)=>y.t-x.t);
async function olayEkle(o,babaMetni){if(babaMetni)o.c=await babayaSifrele(babaMetni);return kayit('o:'+rid(),o)}
const gunYaz=(d,ad,obj)=>kayit('g:'+ymd(d)+':'+ad,obj);
const yardimlar=()=>Object.values(ST.recs).filter(r=>r.key.startsWith('y:')&&r.t>Date.now()-35*864e5).map(r=>Object.assign({},r,{o:ST.recs['yo:'+r.key.slice(2)]})).sort((x,y)=>y.t-x.t);
const ONAYCI=k=>(k==='omer'||k==='anne')?'anne':k;
/* puanlar: görev +10, "yapmadı" −5, tam gün +20, anne yıldızı ×4, aldığı teşekkür +5 (günde en çok 3) */
function gunPuan(k,d){const D=gunDurum(d),G=bugunGorev(k,d);let p=0,n=0;
 for(const g of G){const r=sonuc(D,k,g,d);if(tamam(r)){p+=10;n++}else if(r.s==='no')p-=5}
 const tam=G.length>0&&n===G.length;if(tam)p+=20;
 const y=ST.recs['p:'+ymd(d)+':'+k];if(y&&y.y)p+=y.y*4;
 const tsk=olaylar().filter(o=>o.tip==='tsk'&&o.kime===k&&ymd(new Date(o.t))===ymd(d)).length;p+=Math.min(3,tsk)*5;
 const yrd=yardimlar().filter(r=>r.kimden===k&&r.o&&r.o.onay==='y'&&ymd(new Date(r.t))===ymd(d)).length;p+=Math.min(3,yrd)*10;
 return {p,n,top:G.length,tam,y:y&&y.y||0,tsk,yrd}}
const pazartesi=(d=new Date())=>{const x=addDays(d,-(wd(d)-1));x.setHours(12,0,0,0);return x};
function hafta(k,pzt=pazartesi()){const gunler=[];let tam=0,puan=0;
 for(let i=0;i<7;i++){const d=addDays(pzt,i);if(ymd(d)>ymd()){gunler.push({ad:GUNAD[i],gelecek:true});continue}
  const g=gunPuan(k,d);if(g.tam)tam++;puan+=g.p;gunler.push(Object.assign({ad:GUNAD[i],d},g))}
 return {tam,puan,gunler}}
function sampiyon(pzt){const h=COCUK.map(k=>({k,...hafta(k,pzt)}));const mx=Math.max(...h.map(x=>x.puan));return {liste:h,kim:mx>0?h.filter(x=>x.puan===mx).map(x=>x.k):[]}}
function surprizHak(k){const g=hafta(k,addDays(pazartesi(),-7));return g.tam===7}

/* ---------------- ekranlar: kurulum ve giriş ---------------- */
function kabuk(baslik,ic,geri){APP.innerHTML=`<header class="hd"><div>${geri?`<button class="lnk" id="geri">‹ Geri</button>`:''}<h1>${baslik}</h1></div><span id="net" class="net"></span></header>${ic}`;durum();if(geri)$('#geri').onclick=geri}
function vKod(hata){kabuk('Aile Görevleri',`<div class="card"><h2>Aile kodu</h2><p class="mut">Bu cihazda ilk kez açılıyor. Aile kodunu bir kere gir, cihaz hatırlar. (Kodu baba bilir.)</p>
 <input id="kod" class="inp" autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX">${hata?`<p class="err">${esc(hata)}</p>`:''}<button class="btn" id="ok">Devam</button></div>`);
 $('#ok').onclick=async()=>{const v=$('#kod').value;$('#ok').disabled=true;$('#ok').textContent='Kontrol ediliyor…';
  try{const {raw,fid}=await setKod(v);KOD=normKod(v);localStorage.setItem('gv-k',raw);localStorage.setItem('gv-f',fid);await loadKey();await basla()}catch(e){vKod(e.message==='kısa'?'Kod eksik görünüyor.':'Olmadı: '+e.message)}}}
function vAnahtarYok(){kabuk('Aile Görevleri',`<div class="card"><h2>Babanın kurulumu bekleniyor</h2><p>Babanın telefonunda kurulum bitince bu cihaz da kendiliğinden bağlanır. Biraz sonra tekrar aç.</p>
 <details><summary class="mut">Babaysan: Veli Takip anahtarını elle gir</summary><input id="gk" class="inp" placeholder="Veli Takip anahtarı" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn ghost" id="gkk">Kaydet</button></details></div>`);
 $('#gkk').onclick=()=>{const v=$('#gk').value.replace(/\s+/g,'');if(v.length<20)return toast('Anahtar eksik');localStorage.setItem('gc-key',v);basla()}}
async function basla(){if(!await loadKey())return vKod();
 APP.innerHTML='<p class="mut c" style="margin-top:40vh">Bilgiler alınıyor…</p>';
 const kaynak=await gcKeyYukle();if(!kaynak)return vAnahtarYok();
 if(kaynak==='yerel'){try{const r=await fetch('gk.enc',{cache:'no-cache'});GK_DOSYA=r.ok&&(await r.text()).trim().length>20}catch(e){GK_DOSYA=true}}else GK_DOSYA=true;
 await sync();cfgYukle();
 if(!CFG)return vIlkKurulum();
 const w=sessionStorage.getItem('gv-who');if(w&&w!=='baba')return ana(w);vKim()}
function vIlkKurulum(){kabuk('İlk kurulum (Baba)',`<div class="card"><p>Bu ekranı <b>baba</b> doldurur. Şifreleri belirle; herkes sadece kendi şifresini bilsin.</p>
 <label>Babanın şifresi (en az 6 rakam — şikâyetleri bu şifre açar)<input id="p_baba" class="inp" inputmode="numeric" type="password"></label>
 <label>Annenin şifresi (en az 4 rakam)<input id="p_anne" class="inp" inputmode="numeric" type="password"></label>
 <label>Erva'nın şifresi<input id="p_erva" class="inp" inputmode="numeric" type="password"></label>
 <label>Asel'in şifresi<input id="p_asel" class="inp" inputmode="numeric" type="password"></label>
 <p class="mut">Görevler, kurallar ve puanlama hazır geliyor; sonra Ayarlar'dan değiştirebilirsin.</p><button class="btn" id="ok">Kurulumu bitir</button><p class="err" id="er"></p></div>`);
 $('#ok').onclick=async()=>{const P={};for(const k of ['baba','anne','erva','asel'])P[k]=$('#p_'+k).value.trim();
  if(!/^\d{6,}$/.test(P.baba))return $('#er').textContent='Babanın şifresi en az 6 rakam olmalı.';
  for(const k of ['anne','erva','asel'])if(!/^\d{4,}$/.test(P[k]))return $('#er').textContent=KISI[k].ad+' için en az 4 rakam gir.';
  if(new Set(Object.values(P)).size<4)return $('#er').textContent='Herkesin şifresi farklı olsun.';
  if(!KOD){const v=prompt('Güvenlik için aile kodunu bir kez daha yaz:');if(!v||(await sha('gorev|'+normKod(v))).slice(0,32)!==FID)return $('#er').textContent='Aile kodu yanlış.';KOD=normKod(v)}
  $('#ok').disabled=true;$('#ok').textContent='Kuruluyor…';
  const c=normCfg(VARSAYILAN());c.pin={};for(const k in P)c.pin[k]=await pinHash(k,P[k]);Object.assign(c,await babaAnahtarUret(P.baba));
  await kayit('cfg',c);cfgYukle();for(const k in P)await pinYaz(k,P[k],true);toast('Kurulum tamam!');vKim()}}
function vKim(){sessionStorage.removeItem('gv-who');BABA_PRIV=null;WHO=null;
 kabuk('Kim giriyor?',`<svg viewBox="0 0 320 160" style="width:100%;max-width:420px;display:block;margin:6px auto 0"><rect x="0" y="146" width="320" height="14" rx="7" fill="#dfe7d5"/><path d="M40 70L160 12L280 70" fill="none" stroke="#f6c344" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(78 38)"><circle cx="0" cy="0" r="17.92" fill="#f6d2b8"/><path d="M-19.040000000000003 -2.24a19.040000000000003 19.040000000000003 0 0 1 38.080000000000005 0" fill="#3a2a1e"/><path d="M-17.92 22.400000000000002h35.84l0 47.04h-35.84z" fill="#2f5d8a"/><rect x="-13.44" y="69.44" width="8.96" height="33.6" fill="#5b6270"/><rect x="4.48" y="69.44" width="8.96" height="33.6" fill="#5b6270"/></g><g transform="translate(128 50)"><circle cx="0" cy="0" r="16.0" fill="#f6d2b8"/><path d="M-17.0 -2.0a17.0 17.0 0 0 1 34.0 0" fill="#5a3825"/><path d="M-16.0 20.0h32.0l6.0 42.0h-44.0z" fill="#c2477a"/><rect x="-12.0" y="62.0" width="8.0" height="30.0" fill="#5b6270"/><rect x="4.0" y="62.0" width="8.0" height="30.0" fill="#5b6270"/></g><g transform="translate(178 70)"><circle cx="0" cy="0" r="12.8" fill="#f6d2b8"/><path d="M-13.600000000000001 -1.6a13.600000000000001 13.600000000000001 0 0 1 27.200000000000003 0" fill="#5a3825"/><path d="M-12.8 16.0h25.6l4.8 33.6h-35.2z" fill="#7a4fc9"/><rect x="-9.6" y="49.6" width="6.4" height="24.0" fill="#5b6270"/><rect x="3.2" y="49.6" width="6.4" height="24.0" fill="#5b6270"/></g><g transform="translate(220 80)"><circle cx="0" cy="0" r="11.200000000000001" fill="#f6d2b8"/><path d="M-11.9 -1.4000000000000001a11.9 11.9 0 0 1 23.8 0" fill="#8a5a2b"/><path d="M-11.200000000000001 14.0h22.400000000000002l4.2 29.4h-30.8z" fill="#e07b22"/><rect x="-8.4" y="43.4" width="5.6000000000000005" height="21.0" fill="#5b6270"/><rect x="2.8000000000000003" y="43.4" width="5.6000000000000005" height="21.0" fill="#5b6270"/></g><g transform="translate(258 102)"><circle cx="0" cy="0" r="7.68" fill="#f6d2b8"/><path d="M-8.16 -0.96a8.16 8.16 0 0 1 16.32 0" fill="#3a2a1e"/><path d="M-7.68 9.600000000000001h15.36l0 20.16h-15.36z" fill="#2e9e6b"/><rect x="-5.76" y="29.759999999999998" width="3.84" height="14.399999999999999" fill="#5b6270"/><rect x="1.92" y="29.759999999999998" width="3.84" height="14.399999999999999" fill="#5b6270"/></g><path d="M160 34c-6-8-18-2-10 8l10 9l10-9c8-10-4-16-10-8z" fill="#ef6fa0"/></svg><div class="kim">${['erva','asel','anne','baba'].map(k=>`<button class="kb" data-k="${k}" style="--c:${KISI[k].c}"><span>${KISI[k].e}</span>${KISI[k].ad}</button>`).join('')}</div>
 <p class="mut c">Herkes sadece kendi şifresiyle girer.</p>`);$$('.kb').forEach(b=>b.onclick=()=>vPin(b.dataset.k))}
function vPin(k,hata){let v='';kabuk(KISI[k].e+' '+KISI[k].ad,`<div class="card c"><p>Şifreni gir</p><div class="dots" id="dots"></div>${hata?`<p class="err">${hata}</p>`:''}
 <div class="pad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(x=>`<button data-x="${x}">${x}</button>`).join('')}</div>${k==='baba'?'<button class="lnk" id="unut" style="margin-top:14px">Şifremi unuttum</button>':''}</div>`,vKim);
 if(k==='baba')$('#unut').onclick=vBabaKurtar;
 const dots=()=>$('#dots').textContent='●'.repeat(v.length)||' ';dots();let mesgul=false;
 const dene=async(sessiz)=>{if(mesgul)return;const ok=await pinHash(k,v)===guncelPin(k);if(!ok){if(sessiz)return;const n=(+sessionStorage.getItem('gv-hata')||0)+1;sessionStorage.setItem('gv-hata',n);return vPin(k,n>=5?'Çok deneme yaptın, biraz bekle.':'Şifre yanlış.')}
  mesgul=true;sessionStorage.removeItem('gv-hata');if(k==='baba'){APP.innerHTML='<p class="mut c" style="margin-top:40vh">Kilit açılıyor…</p>';try{await babaAnahtarAc(v)}catch(e){toast('Şikâyet anahtarı açılamadı')}}
  if(!(ST.recs['pin:'+k]||{}).d){try{await pinYaz(k,v,true)}catch(e){}}
  sessionStorage.setItem('gv-who',k);ana(k)};
 $$('.pad button').forEach(b=>b.onclick=()=>{const x=b.dataset.x;if(x==='⌫')v=v.slice(0,-1);else if(x==='✓')return dene(false);else if(v.length<10)v+=x;dots();if(v.length>=(k==='baba'?6:4))dene(true)})}
function vBabaKurtar(){kabuk('Baba şifresi yenile',`<div class="card"><p>Aile kodunu yaz ve yeni şifreni belirle. Şikâyetlerin de yeni şifreyle açılır.</p>
 <input id="rk" class="inp" placeholder="Aile kodu" autocomplete="off" autocapitalize="characters"><input id="rp" class="inp" inputmode="numeric" type="password" placeholder="Yeni şifre (en az 6 rakam)">
 <button class="btn" id="rok">Şifreyi yenile</button><p class="err" id="rer"></p></div>`,vKim);
 $('#rok').onclick=async()=>{const kod=normKod($('#rk').value),pin=$('#rp').value.trim();if((await sha('gorev|'+kod)).slice(0,32)!==FID)return $('#rer').textContent='Aile kodu yanlış.';
  if(!/^\d{6,}$/.test(pin))return $('#rer').textContent='En az 6 rakam.';$('#rok').disabled=true;$('#rok').textContent='Yenileniyor…';
  try{KOD=kod;if(CFG.bk){const pk=await coz(CFG.bk,kod+'|baba-kurtarma|'+FID);CFG.bp=await sarmala(pk,pin+'|'+FID);CFG.kk=await sarmala(te.encode(kod),pin+'|'+FID)}else{Object.assign(CFG,await babaAnahtarUret(pin));toast('Eski şikâyetler açılamayacak, yenileri açılır.')}
   CFG.pin.baba=await pinHash('baba',pin);await cfgKaydet('Yeni şifren kaydedildi');await pinYaz('baba',pin,true);vPin('baba')}catch(e){$('#rok').disabled=false;$('#rok').textContent='Şifreyi yenile';$('#rer').textContent='Olmadı: '+e.message}}}
const guncelPin=k=>(ST.recs['pin:'+k]||{}).h||CFG.pin[k];
async function pinYaz(k,pin,sessiz){await kayit('pin:'+k,{h:await pinHash(k,pin),d:await babayaSifrele(pin)});if(!sessiz)toast(KISI[k].ad+' şifresi değişti ✓')}
function vSifrem(){const k=WHO;const m=document.createElement('div');m.className='modal';const L=k==='baba'?6:4;
 m.innerHTML=`<div class="sheet"><h3>🔑 Şifremi değiştir</h3><input id="s0" class="inp" inputmode="numeric" type="password" placeholder="Şu anki şifren"><input id="s1" class="inp" inputmode="numeric" type="password" placeholder="Yeni şifre (en az ${L} rakam)"><input id="s2" class="inp" inputmode="numeric" type="password" placeholder="Yeni şifre tekrar">
 <p class="err" id="se"></p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="sk2">Değiştir</button></div></div>`;
 document.body.appendChild(m);$('#vz').onclick=()=>m.remove();
 $('#sk2').onclick=async()=>{const a=$('#s0').value.trim(),b=$('#s1').value.trim(),c=$('#s2').value.trim();
  if(await pinHash(k,a)!==guncelPin(k))return $('#se').textContent='Şu anki şifre yanlış.';
  if(!new RegExp('^\\d{'+L+',}$').test(b))return $('#se').textContent=`En az ${L} rakam olmalı.`;if(b!==c)return $('#se').textContent='Yeni şifreler aynı değil.';
  $('#sk2').disabled=true;$('#sk2').textContent='Kaydediliyor…';
  try{if(k==='baba'){const pk=await coz(CFG.bp,a+'|'+FID);CFG.bp=await sarmala(pk,b+'|'+FID);if(KOD)CFG.kk=await sarmala(te.encode(KOD),b+'|'+FID);CFG.pin.baba=await pinHash('baba',b);await kayit('cfg',CFG);cfgYukle()}
   await pinYaz(k,b);m.remove()}catch(e){$('#se').textContent='Olmadı: '+e.message;$('#sk2').disabled=false;$('#sk2').textContent='Değiştir'}}}
let TIMER=null,yenile=()=>{};
const mesgulMu=()=>!!document.querySelector('input:focus,textarea:focus,.modal');
function ana(k){WHO=k;clearInterval(TIMER);TIMER=setInterval(async()=>{if(document.visibilityState!=='visible')return;const y=await sync();if(y){cfgYukle();if(!mesgulMu())yenile()}},20000);
 ({erva:vCocuk,asel:vCocuk,anne:vAnne,baba:vBaba})[k]()}
const cikis=`<button class="lnk" id="sifrem">🔑 Şifremi değiştir</button> · <button class="lnk" id="cik">Çıkış</button>`;
function cikisBagla(){const f=$('#sifrem');if(f)f.onclick=vSifrem;const e=$('#cik');if(e)e.onclick=()=>{clearInterval(TIMER);vKim()}}
const feedSatir=o=>o.tip==='s'?`📣 <b>${KISI[o.kimden].ad}</b> → <b>${KISI[o.kime].ad}</b> şikâyet etti`
 :o.tip==='tsk'?`💐 <b>${KISI[o.kimden].ad}</b> → <b>${KISI[o.kime].ad}</b>: teşekkürler!${o.n?` “${esc(o.n)}”`:''}`
 :`💬 Anne → <b>${KISI[o.kime].ad}</b>: ${esc(o.gorev)} — ${esc(o.n||'yapmadı')}`;
function sampiyonKart(){const s=sampiyon(pazartesi()),g=sampiyon(addDays(pazartesi(),-7));
 return `<div class="card champ"><h3>🏆 Haftanın şampiyonu</h3><div class="lb">${s.liste.sort((a,b)=>b.puan-a.puan).map(x=>`<div class="lbr${s.kim.includes(x.k)?' lead':''}"><span>${s.kim.includes(x.k)?'👑':''} ${KISI[x.k].ad}</span><b>${x.puan} puan</b><small>${x.tam}/7 tam gün</small></div>`).join('')}</div>
 ${g.kim.length?`<p class="mut">Geçen haftanın şampiyonu: <b>${g.kim.map(k=>KISI[k].ad).join(' ve ')}</b> 👑</p>`:''}<p class="mut">${esc(CFG.odul)}</p></div>`}
function puanBilgi(){return `<details class="card"><summary><b>Puan nasıl kazanılır?</b></summary><p>✅ Her görev: +10 · ❌ Anne "yapmadı" derse: −5 · 🌟 Bütün görevler tamam: +20 · ⭐ Annenin yıldızı: her yıldız +4 · 💐 Kardeşinden teşekkür: +5 (günde en çok 3) · 🤝 Onaylanan yardım: +10 (günde en çok 3)</p><p>🎁 Haftanın 7 gününü eksiksiz yapan ebeveynlerinden <b>sürpriz</b> kazanır!</p></details>`}

/* ---------------- çocuk ekranı ---------------- */
function vCocuk(){const k=WHO;yenile=vCocuk;const d=new Date();const D=gunDurum(d);const G=bugunGorev(k);
 const R=G.map(g=>({g,r:sonuc(D,k,g)}));const n=R.filter(x=>tamam(x.r)).length;const h=hafta(k),bp=gunPuan(k,d);const O=olaylar();
 const benim=O.filter(o=>o.tip==='not'&&o.kime===k).slice(0,4),feed=O.filter(o=>o.tip==='s'||o.tip==='tsk').slice(0,12);
 const sur=surprizHak(k);
 kabuk(`${KISI[k].e} Merhaba ${KISI[k].ad}`,`<p class="mut">${trTarih(d)} · görevler saat <b>${esc(CFG.saat)}</b>'e kadar</p>
 ${sur?`<div class="card sur">🎁 <b>Geçen hafta 7 günün hepsini eksiksiz yaptın!</b><br>Sürprizin: ${esc(CFG.surpriz)}<br><small>Annene ve babana göster 🤩</small></div>`:''}
 <div class="card prog"><div class="ring" style="--p:${G.length?n/G.length*100:0}"><b>${n}/${G.length}</b></div><div><b>${n===G.length&&G.length?'Bugün hepsi tamam! 🌟':'Bugünkü görevlerin'}</b><p class="mut">Bugün <b>${bp.p}</b> puan · bu hafta <b>${h.puan}</b> puan${bp.y?` · annenden ${'⭐'.repeat(bp.y)}`:''}</p></div></div>
 <div class="list">${R.map(({g,r})=>`<button class="gv ${r.s}" data-g="${g.id}"><span class="em">${g.e}</span><span class="t">${esc(g.ad)}${r.a&&r.a.n?`<small class="not">Anne: “${esc(r.a.n)}”</small>`:''}</span><span class="st">${IKON[r.s]}</span></button>`).join('')}</div>
 <p class="mut c">Yaptığın göreve dokun. Anne onaylayınca ✅ olur.</p>
 <div class="row"><button class="btn" id="tk">💐 Teşekkür et</button><button class="btn ghost" id="sk">📣 Şikâyet et</button></div>
 ${yardimKart(k)}
 ${sampiyonKart()}
 <div class="card"><h3>Bu haftam</h3><div class="week">${h.gunler.map(x=>`<span class="${x.tam?'y':(x.gelecek||ymd(x.d)===ymd())?'':'n'}">${x.ad}<br><small>${x.gelecek?'':x.p}</small></span>`).join('')}</div><p class="mut">7 günün hepsi yeşil olursa 🎁 sürpriz!</p></div>
 ${benim.length?`<div class="card"><h3>💬 Annenin notları</h3>${benim.map(o=>`<p class="feed">${saatStr(o.t)} · <b>${esc(o.gorev)}</b>: ${esc(o.n||'yapmadı')}</p>`).join('')}</div>`:''}
 <div class="card"><h3>📣 Teşekkürler ve şikâyetler</h3><p class="mut">Kim kime teşekkür etti, kim kimi şikâyet etti herkes görür. Şikâyetin içeriğini sadece babam okur.</p>${feed.length?feed.map(o=>`<p class="feed">${saatStr(o.t)} · ${feedSatir(o)}</p>`).join(''):'<p class="mut">Henüz yok.</p>'}</div>
 <div class="card"><h3>📜 Kurallarımız</h3><ol>${CFG.kurallar.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>${puanBilgi()}<div class="c">${cikis}</div>`);
 cikisBagla();yardimBagla();$('#sk').onclick=vSikayet;$('#tk').onclick=vTesekkur;
 $$('.gv').forEach(b=>b.onclick=async()=>{const g=G.find(x=>x.id===b.dataset.g),r=sonuc(gunDurum(d),k,g);if(r.s==='ok')return toast('Anne onayladı, aferin! 🌟');
  const yeni=!(r.c&&r.c.d);if(r.s==='no'&&yeni)toast('Yaptıysan annene söyle, o tekrar baksın.');
  await gunYaz(d,k+'_'+g.id+'_c',{d:yeni});if(yeni)toast('Aferin! +10 puan, anneye haber gitti 👍');vCocuk()})}
function yardimSatir(r,ben){const o=r.o;const dur=o?(o.onay==='y'?`✅ ${KISI[ONAYCI(r.kime)].ad} onayladı`:`❌ ${KISI[ONAYCI(r.kime)].ad}: yapmadı`):'⏳ onay bekliyor';
 return `<div class="yr"><p><b>${KISI[r.kimden].ad}</b> → <b>${KISI[r.kime].ad}</b>: ${esc(r.gorev)} <span class="mut">${saatStr(r.t)}</span></p>${r.n?`<p class="mut">📝 ${esc(r.n)}</p>`:''}${o&&o.n?`<p class="mut">💬 ${KISI[ONAYCI(r.kime)].ad}: ${esc(o.n)}</p>`:''}
 <p class="ydur">${dur}</p>${ben&&!o?`<div class="ab"><button class="nt" data-yn="${r.key.slice(2)}">📝</button><button class="y" data-yo="${r.key.slice(2)}" data-v="y">✓</button><button class="n" data-yo="${r.key.slice(2)}" data-v="n">✗</button></div>`:''}</div>`}
function yardimKart(k){const Y=yardimlar().filter(r=>Date.now()-r.t<3*864e5);const bekleyen=Y.filter(r=>!r.o&&(ONAYCI(r.kime)===k||k==='anne'));const benim=Y.filter(r=>r.kimden===k).slice(0,6);
 const diger=k==='anne'?Y.filter(r=>!bekleyen.includes(r)).slice(0,8):[];
 return `<div class="card"><h3>🤝 Yardımlaşma</h3>${k!=='anne'?'<button class="btn" id="yet">🤝 Kardeşime / anneme yardım ettim</button>':''}
 ${bekleyen.length?`<p style="margin-top:12px"><b>${k==='anne'?'Onay bekleyen yardımlar':'Sana yardım edildi, onayla:'}</b></p>${bekleyen.map(r=>yardimSatir(r,true)).join('')}`:''}
 ${benim.length?`<p style="margin-top:12px"><b>Yaptığım yardımlar</b></p>${benim.map(r=>yardimSatir(r,false)).join('')}`:''}
 ${diger.length?`<p style="margin-top:12px"><b>Son yardımlar</b></p>${diger.map(r=>yardimSatir(r,false)).join('')}`:''}
 ${!bekleyen.length&&!benim.length&&!diger.length?'<p class="mut">Henüz yok. Yardım eden +10 puan kazanır (yardım edilen onaylayınca).</p>':''}</div>`}
function yardimBagla(){const k=WHO;const e=$('#yet');if(e)e.onclick=vYardimEttim;
 $$('[data-yo]').forEach(b=>b.onclick=async()=>{const id=b.dataset.yo,v=b.dataset.v;if(v==='n'){const r=ST.recs['y:'+id];return notIste({e:'🤝',ad:r.gorev},async n=>{await kayit('yo:'+id,{onay:'n',n});toast('Kaydedildi');yenile()})}
  await kayit('yo:'+id,{onay:'y'});toast('Onaylandı, +10 puan ona 👏');yenile()});
 $$('[data-yn]').forEach(b=>b.onclick=()=>{const id=b.dataset.yn,r=ST.recs['y:'+id];notIste({e:'🤝',ad:r.gorev},async n=>{await kayit('yo:'+id,{onay:'y',n});toast('Onaylandı ve not eklendi');yenile()},'',WHO==='anne'?true:'kardes')})}
function vYardimEttim(){const k=WHO;let kime=null,gorev=null;const kimler=['erva','asel','omer','anne'].filter(x=>x!==k);
 const ANNEYE=['Sofrayı kurmaya yardım ettim','Bulaşıkta yardım ettim','Çamaşırları katlamaya yardım ettim','Alışveriş poşetlerini taşıdım','Ömer\'e baktım'];
 const m=document.createElement('div');m.className='modal';
 const ciz=()=>{const L=kime?(kime==='anne'?ANNEYE:bugunGorev(kime).map(g=>g.ad)):[];
  m.innerHTML=`<div class="sheet"><h3>🤝 Yardım ettim</h3><p class="mut">Kime yardım ettin?</p><div class="chips">${kimler.map(x=>`<button class="chip${x===kime?' on':''}" data-k="${x}">${KISI[x].e} ${KISI[x].ad}</button>`).join('')}</div>
  ${kime?`<p class="mut">Hangi işte?</p><div class="chips">${L.map((x,i)=>`<button class="chip${x===gorev?' on':''}" data-i="${i}">${esc(x)}</button>`).join('')}</div>`:''}
  <textarea id="yn" class="inp" rows="2" placeholder="Not (isteğe bağlı): ne yaptın?"></textarea><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="yg">Gönder</button></div></div>`;
  m.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{kime=b.dataset.k;gorev=null;const n=$('#yn').value;ciz();$('#yn').value=n});
  m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{gorev=L[+b.dataset.i];const n=$('#yn').value;ciz();$('#yn').value=n});
  $('#vz').onclick=()=>m.remove();$('#yg').onclick=async()=>{if(!kime)return toast('Kime yardım ettin?');const n=$('#yn').value.trim();if(!gorev&&!n)return toast('Hangi işte yardım ettiğini seç ya da yaz');
   $('#yg').disabled=true;await kayit('y:'+rid(),{kimden:k,kime,gorev:gorev?(kime==='anne'?gorev:`“${gorev}” görevinde`):'Yardım',n});m.remove();toast(`Gönderildi! ${KISI[ONAYCI(kime)].ad} onaylayınca +10 puan 🤝`);yenile()}};
 document.body.appendChild(m);ciz()}
function secimModal(baslik,aciklama,kimler,yer,btn,zorunlu,cb){let kime=null;const m=document.createElement('div');m.className='modal';
 m.innerHTML=`<div class="sheet"><h3>${baslik}</h3><p class="mut">${aciklama}</p><div class="chips">${kimler.map(x=>`<button class="chip" data-k="${x}">${KISI[x].e} ${KISI[x].ad}</button>`).join('')}</div>
 <textarea id="sm" class="inp" rows="3" placeholder="${yer}"></textarea><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="gn">${btn}</button></div></div>`;
 document.body.appendChild(m);m.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{kime=b.dataset.k;m.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b))});
 $('#vz').onclick=()=>m.remove();$('#gn').onclick=async()=>{const t=$('#sm').value.trim();if(!kime)return toast('Kimi seçmedin');if(zorunlu&&t.length<5)return toast('Ne olduğunu yaz.');$('#gn').disabled=true;await cb(kime,t);m.remove();yenile()}}
function vSikayet(){const k=WHO;secimModal('📣 Şikâyet et','Önce konuşup çözmeyi denedin mi? Kimi şikâyet ettiğin herkese görünür; yazdığını sadece babam okur.',['erva','asel','omer','anne'].filter(x=>x!==k),'Ne oldu? Kısaca ve doğru yaz.','Babama gönder',true,
 async(kime,t)=>{await olayEkle({tip:'s',kimden:k,kime},t);try{fetch('https://ntfy.sh/',{method:'POST',body:JSON.stringify({topic:'vinvin-2aad9d03ee4a56f9',title:'Yeni şikâyet',message:KISI[k].ad+' bir şikâyet gönderdi. Görevler uygulamasında Baba Paneli\'ne bak.',tags:['loudspeaker']})}).catch(()=>{})}catch(e){}toast('Babana gönderildi.')})}
function vTesekkur(){const k=WHO;const bugun=olaylar().filter(o=>o.tip==='tsk'&&o.kimden===k&&ymd(new Date(o.t))===ymd()).length;
 if(bugun>=5)return toast('Bugün çok teşekkür ettin, yarın yine 🙂');
 secimModal('💐 Teşekkür et','Sana yardım eden birine teşekkür et. Herkes görür; kardeşin +5 puan kazanır.',['erva','asel','omer','anne','baba'].filter(x=>x!==k),'Ne için? (ör. odamı toplamama yardım etti)','Teşekkür et',false,
 async(kime,t)=>{await olayEkle({tip:'tsk',kimden:k,kime,n:t});toast('Teşekkürün gönderildi 💐')})}

/* ---------------- anne ekranı ---------------- */
let ANNE_SEKME='erva';
function vAnne(){yenile=vAnne;const d=new Date();const D=gunDurum(d);const k=ANNE_SEKME;const G=bugunGorev(k);
 const feed=olaylar().filter(o=>o.tip==='s'||o.tip==='tsk').slice(0,10);const y=(ST.recs['p:'+ymd(d)+':'+k]||{}).y||0;
 kabuk('👩 Anne',`<p class="mut">${trTarih(d)}</p><div class="tabs">${HEDEF.map(x=>{const g=bugunGorev(x);const n=g.filter(q=>tamam(sonuc(D,x,q))).length;return `<button class="tab${x===k?' on':''}" data-k="${x}" style="--c:${KISI[x].c}">${KISI[x].ad} <small>${n}/${g.length}</small></button>`}).join('')}</div>
 ${k==='omer'?`<div class="card"><p class="mut">Ömer'in çıkartma tablosu. Yaptıkça yıldıza dokun, onu çok öv! ⭐</p><div class="stk">${G.map(g=>{const r=sonuc(D,'omer',g);return `<button class="sti${tamam(r)?' on':''}" data-g="${g.id}"><span>${g.e}</span>${esc(g.ad)}<b>${tamam(r)?'⭐':'☆'}</b></button>`}).join('')}</div></div>`
 :`<div class="list">${G.map(g=>{const r=sonuc(D,k,g);return `<div class="gv ${r.s}"><span class="em">${g.e}</span><span class="t">${esc(g.ad)}<small>${r.c&&r.c.d?'☑️ "yaptım" dedi':'— işaretlemedi'}${r.a&&r.a.n?` · not: “${esc(r.a.n)}”`:''}</small></span>
  <span class="ab"><button class="nt" data-g="${g.id}" title="Not yaz">📝</button><button class="y${r.a&&r.a.a==='y'?' on':''}" data-g="${g.id}" data-a="y">✓</button><button class="n${r.a&&r.a.a==='n'?' on':''}" data-g="${g.id}" data-a="n">✗</button></span></div>`}).join('')}</div>
 <div class="card c"><h3>Bugün ${KISI[k].ad}'e anne puanı</h3><div class="stars">${[1,2,3,4,5].map(i=>`<button data-y="${i}">${i<=y?'⭐':'☆'}</button>`).join('')}</div><p class="mut">Tavrı, yardımseverliği, sözünü dinlemesi… Her yıldız +4 puan.</p></div>
 <p class="mut c">✓ yaptı · ✗ yapmadı (kısa not yaz). Bağırmak yok, gerisini program halleder. 🤍</p>`}
 <div class="row"><button class="btn" id="tk">💐 Teşekkür et</button><button class="btn ghost" id="sk">📣 Şikâyet et</button></div>
 <button class="btn wa" id="wa">📲 Akşam raporunu babaya WhatsApp'tan gönder</button>
 ${yardimKart('anne')}
 ${sampiyonKart()}
 <div class="card"><h3>📣 Teşekkürler ve şikâyetler</h3>${feed.length?feed.map(o=>`<p class="feed">${saatStr(o.t)} · ${feedSatir(o)}</p>`).join(''):'<p class="mut">Henüz yok.</p>'}</div>
 <div class="card"><h3>📜 Kurallar</h3><ol>${CFG.kurallar.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>${puanBilgi()}<div class="c">${cikis}</div>`);
 cikisBagla();yardimBagla();$('#sk').onclick=vSikayet;$('#tk').onclick=vTesekkur;$('#wa').onclick=()=>open('https://wa.me/?text='+encodeURIComponent(aksamRaporu()),'_blank');$$('.tab').forEach(b=>b.onclick=()=>{ANNE_SEKME=b.dataset.k;vAnne()});
 $$('.stars button').forEach(b=>b.onclick=async()=>{const v=+b.dataset.y;await kayit('p:'+ymd(d)+':'+k,{y:v===y?0:v});vAnne()});
 $$('.sti').forEach(b=>b.onclick=async()=>{const g=G.find(x=>x.id===b.dataset.g);const on=!b.classList.contains('on');await gunYaz(d,'omer_'+g.id+'_a',{a:on?'y':null});if(on)toast('Aferin Ömer! ⭐');vAnne()});
 $$('.ab .nt').forEach(b=>b.onclick=()=>{const g=G.find(x=>x.id===b.dataset.g),ad=k+'_'+g.id+'_a';const r=sonuc(gunDurum(d),k,g);
  notIste(g,async n=>{await gunYaz(d,ad,{a:r.a?r.a.a:null,n});if(n)await olayEkle({tip:'not',kimden:'anne',kime:k,gorev:g.ad,n});toast('Not kaydedildi. '+KISI[k].ad+' ve baba görecek.');vAnne()},r.a&&r.a.n,true)});
 $$('.ab button[data-a]').forEach(b=>b.onclick=async()=>{const g=G.find(x=>x.id===b.dataset.g),a=b.dataset.a,ad=k+'_'+g.id+'_a';const r=sonuc(gunDurum(d),k,g);const eskiNot=r.a&&r.a.n||'';
  if(r.a&&r.a.a===a){await gunYaz(d,ad,{a:null,n:eskiNot});return vAnne()}
  if(a==='y'){await gunYaz(d,ad,{a:'y',n:eskiNot});toast(KISI[k].ad+' için onaylandı ✓');return vAnne()}
  notIste(g,async n=>{await gunYaz(d,ad,{a:'n',n});await olayEkle({tip:'not',kimden:'anne',kime:k,gorev:g.ad,n});toast('Kaydedildi. '+KISI[k].ad+' ve baba görecek.');vAnne()})})}
function aksamRaporu(){const d=new Date(),D=gunDurum(d);let t=`📋 Görev raporu – ${trTarih(d)}\n`;
 for(const k of HEDEF){const G=bugunGorev(k);const R=G.map(g=>({g,r:sonuc(D,k,g)}));const n=R.filter(x=>tamam(x.r)).length;
  t+=`\n${KISI[k].e} ${KISI[k].ad}: ${n}/${G.length}`+(k!=='omer'?` · ${gunPuan(k,d).p} puan`:'');const L=R.filter(x=>!tamam(x.r));
  if(!L.length)t+=' – hepsi tamam ✅';else for(const {g,r} of L)t+=`\n  ${r.s==='open'?'⬜':'❌'} ${g.ad}${r.a&&r.a.n?' – '+r.a.n:''}`}
 return t+'\n\nAyrıntılar Görev uygulamasında.'}
function notIste(g,cb,eski,serbest){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="sheet"><h3>${g.e} ${esc(g.ad)}</h3><p class="mut">${serbest?'Bu görev için not yaz. Çocuk ve baba görecek.':'Yapmadı. Kısa bir açıklama yaz (isteğe bağlı). Çocuk ve baba görecek.'}</p>
 <div class="chips">${(serbest==='kardes'?['Teşekkür ederim 💐','Çok yardımı oldu','Birlikte yaptık']:serbest?['Aferin, çok güzel yapmış 👏','Biraz daha özenli olmalı','Hatırlattım, sonra yaptı','Yardımla yaptı']:['Hiç yapmadı','Yarım bıraktı','Söyledim, yapmadı','Yaptım dedi ama yapmamış']).map(x=>`<button class="chip">${x}</button>`).join('')}</div>
 <textarea id="nt" class="inp" rows="3" placeholder="Not">${esc(eski||'')}</textarea><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ky">Kaydet</button></div></div>`;
 document.body.appendChild(m);m.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{$('#nt').value=b.textContent});$('#vz').onclick=()=>m.remove();$('#ky').onclick=()=>{const n=$('#nt').value.trim();m.remove();cb(n)}}

/* ---------------- baba paneli ---------------- */
let BABA_SEKME='bugun';
async function vBaba(){yenile=vBaba;const s=BABA_SEKME;
 const ust=`${!GK_DOSYA?`<div class="card sur" id="gkkart"><b>Son bir adım (bir kerelik)</b><p>Annenin ve kızların cihazı da bilgileri görebilsin diye aşağıdaki şifreli yazıyı kopyalayıp Claude'a gönder. Aile kodu olmadan kimse açamaz.</p><textarea class="inp" rows="3" id="gkt" readonly>hazırlanıyor…</textarea><button class="btn" id="gkc">📋 Kopyala</button></div>`:''}
 <div class="tabs">${[['bugun','Bugün'],['sikayet','Şikâyetler'],['hafta','Hafta'],['ayar','Ayarlar']].map(([id,n])=>`<button class="tab${id===s?' on':''}" data-s="${id}" style="--c:#2f5d8a">${n}</button>`).join('')}</div>`;
 let ic='';
 if(s==='bugun'){const d=new Date();const D=gunDurum(d);const O=olaylar().filter(o=>ymd(new Date(o.t))===ymd(d));
  const hak=COCUK.filter(surprizHak);
  const sor=HEDEF.filter(k=>k!=='omer').map(k=>({k,L:bugunGorev(k).map(g=>({g,r:sonuc(D,k,g)})).filter(x=>x.r.s==='late'||x.r.s==='no')})).filter(x=>x.L.length);
  ic=(sor.length&&saatGecti()?`<div class="card warn"><h3>⚠️ Akşam soracakların</h3>${sor.map(x=>`<p><b>${KISI[x.k].ad}</b> neden yapmadı?</p><ul>${x.L.map(({g,r})=>`<li>${g.e} ${esc(g.ad)}${r.a&&r.a.n?` — Anne: “${esc(r.a.n)}”`:''}</li>`).join('')}</ul>`).join('')}</div>`:'')+(hak.length?`<div class="card sur">🎁 <b>${hak.map(k=>KISI[k].ad).join(' ve ')}</b> geçen hafta 7/7 eksiksiz! Sürpriz zamanı: ${esc(CFG.surpriz)}</div>`:'')+
   HEDEF.map(k=>{const G=bugunGorev(k);const R=G.map(g=>({g,r:sonuc(D,k,g)}));const n=R.filter(x=>tamam(x.r)).length;const p=k!=='omer'?gunPuan(k,d):null;
   return `<div class="card"><h3 style="color:${KISI[k].c}">${KISI[k].e} ${KISI[k].ad} <small class="mut">${n}/${G.length}${p?` · ${p.p} puan${p.y?' · '+'⭐'.repeat(p.y):''}`:''}</small></h3>${R.map(({g,r})=>`<p class="row2 ${r.s}"><span>${g.e} ${esc(g.ad)}${r.a&&r.a.n?`<small class="not"> — Anne: “${esc(r.a.n)}”</small>`:''}</span><b>${IKON[r.s]}</b></p>`).join('')}</div>`}).join('')
   +`<p class="mut c">✅ anne onayladı · ☑️ çocuk "yaptım" dedi · ❌ anne "yapmadı" dedi · ⏰ süre doldu</p>`+sampiyonKart()
   +(yardimlar().filter(r=>ymd(new Date(r.t))===ymd()).length?`<div class="card"><h3>🤝 Bugünkü yardımlar</h3>${yardimlar().filter(r=>ymd(new Date(r.t))===ymd()).map(r=>yardimSatir(r,false)).join('')}</div>`:'')
   +(O.length?`<div class="card"><h3>Bugün olanlar</h3>${O.map(o=>`<p class="feed">${saatStr(o.t)} · ${feedSatir(o)}</p>`).join('')}</div>`:'')}
 if(s==='sikayet'){const O=olaylar().filter(o=>o.tip==='s');const metin={};for(const o of O){try{metin[o.id]=BABA_PRIV&&o.c?await babaCoz(o.c):'(açılamadı)'}catch(e){metin[o.id]='(açılamadı)'}}
  ic=`<div class="card"><p class="mut">Şikâyetlerin içeriğini sadece sen görürsün. Diğerleri sadece kimin kimi şikâyet ettiğini görür.</p></div>`+(O.length?O.map(o=>`<div class="card sik"><p><b>${KISI[o.kimden].e} ${KISI[o.kimden].ad}</b> → <b>${KISI[o.kime].e} ${KISI[o.kime].ad}</b> <span class="mut">${saatStr(o.t)}</span></p><p>${esc(metin[o.id])}</p></div>`).join(''):'<p class="mut c">Son 5 haftada şikâyet yok.</p>')}
 if(s==='hafta'){const pzt=pazartesi();const O=olaylar().filter(o=>o.t>=new Date(pzt).setHours(0,0,0,0));
  ic=sampiyonKart()+HEDEF.map(k=>{const h=hafta(k,pzt),g=hafta(k,addDays(pzt,-7));return `<div class="card"><h3 style="color:${KISI[k].c}">${KISI[k].e} ${KISI[k].ad}: ${h.tam}/7 tam gün${k!=='omer'?` · ${h.puan} puan`:''} <small class="mut">(geçen hafta ${g.tam}/7${k!=='omer'?', '+g.puan+' puan':''})</small></h3><div class="week">${h.gunler.map(x=>`<span class="${x.tam?'y':(x.gelecek||ymd(x.d)===ymd())?'':'n'}">${x.ad}<br><small>${x.gelecek?'':x.n+'/'+x.top}</small></span>`).join('')}</div>
   ${k!=='omer'?`<p class="mut">Teşekkür aldı: ${O.filter(o=>o.tip==='tsk'&&o.kime===k).length} · Şikâyet etti: ${O.filter(o=>o.tip==='s'&&o.kimden===k).length} · Şikâyet edildi: ${O.filter(o=>o.tip==='s'&&o.kime===k).length} · Annenin "yapmadı" notu: ${O.filter(o=>o.tip==='not'&&o.kime===k).length}</p>`:''}</div>`}).join('')
   +`<div class="card"><h3>🗓️ Cuma aile toplantısı</h3><p>10 dakika yeter: önce iyi giden şeyleri söyle, teşekkürleri oku, şampiyonu ilan et, ödülü ver, kuralları hatırlat. Konuşan sen ol, anne dinlesin.</p></div>`}
 if(s==='ayar')ic=ayarHTML();
 kabuk('👨 Baba Paneli',ust+ic+`<a class="btn ghost c" href="../veli/" style="text-decoration:none">📊 Ders takibi (Veli Takip)</a><div class="c">${cikis}</div>`);cikisBagla();$$('.tab[data-s]').forEach(b=>b.onclick=()=>{BABA_SEKME=b.dataset.s;vBaba()});if(s==='ayar')ayarBagla();
 if(!GK_DOSYA&&GCKEY){const blob=await aesEnc(KEY,{k:GCKEY});const t=$('#gkt');if(t){t.value='GOREV-KURULUM:'+blob;$('#gkc').onclick=async()=>{try{await navigator.clipboard.writeText(t.value);toast('Kopyalandı! Şimdi Claude\'a yapıştır.')}catch(e){t.select();toast('Seçildi: basılı tutup Kopyala de')}}}}}
let AYAR_K='erva';
function ayarHTML(){const k=AYAR_K;return `<div class="card"><h3>Görevler</h3><div class="tabs">${HEDEF.map(x=>`<button class="tab ak${x===k?' on':''}" data-k="${x}" style="--c:${KISI[x].c}">${KISI[x].ad}</button>`).join('')}</div>
 ${CFG.gorev[k].map(g=>`<div class="ed"><span>${g.e} ${esc(g.ad)}<small class="mut"> · ${g.gun.length?g.gun.map(x=>GUNAD[x-1]).join(', '):'her gün'}</small></span><span style="display:flex;gap:4px;flex:none"><button class="lnk duz" data-id="${g.id}">Düzelt</button><button class="lnk del" data-id="${g.id}">Sil</button></span></div>`).join('')}
 <div class="add"><input id="ge" class="inp" style="width:64px" value="✅" maxlength="4"><input id="ga" class="inp" placeholder="Yeni görev (ör. Odamı süpürdüm)"></div>
 <div class="chips" id="gg">${GUNAD.map((x,i)=>`<button class="chip" data-d="${i+1}">${x}</button>`).join('')}</div><p class="mut">Gün seçmezsen her gün olur.</p><button class="btn" id="gekle">Görev ekle</button></div>
 <div class="card"><h3>Saat sınırı</h3><input id="saat" type="time" class="inp" value="${esc(CFG.saat)}"></div>
 <div class="card"><h3>Kurallar (her satır bir kural)</h3><textarea id="kr" class="inp" rows="7">${esc(CFG.kurallar.join('\n'))}</textarea></div>
 <div class="card"><h3>Haftalık şampiyonun ödülü</h3><textarea id="od" class="inp" rows="2">${esc(CFG.odul)}</textarea></div>
 <div class="card"><h3>🎁 Sürpriz (7/7 eksiksiz hafta)</h3><p class="mut">Çocuk bunu sadece kazanınca görür.</p><textarea id="sp" class="inp" rows="2">${esc(CFG.surpriz)}</textarea></div>
 <div class="card"><h3>🔑 Herkesin şifresi</h3><p class="mut">Sadece senin panelinde görünür. Herkes kendi şifresini değiştirebilir; yenisi burada görünür.</p><div id="pinler">${['anne','erva','asel','baba'].map(x=>`<p class="row2"><span>${KISI[x].e} ${KISI[x].ad}</span><b data-pk="${x}">••••</b></p>`).join('')}</div><button class="btn ghost" id="pg">Göster</button>
 <p class="mut" style="margin-top:12px">Birinin şifresini sen değiştir:</p><div class="row"><select id="pk" class="inp">${['anne','erva','asel'].map(x=>`<option value="${x}">${KISI[x].ad}</option>`).join('')}</select><input id="pv" class="inp" inputmode="numeric" type="password" placeholder="Yeni şifre"></div><button class="btn ghost" id="pd">Şifreyi değiştir</button></div>
 <div class="card"><h3>🔑 Aile kodu</h3><p class="mut">Yeni bir cihaz eklerken ya da kodu unutursan buradan bakarsın. Sadece senin panelinde görünür.</p><p id="kodg" style="font-size:22px;font-weight:800;letter-spacing:2px">••••-••••-••••</p><button class="btn ghost" id="kodb">Göster</button></div>
 <button class="btn" id="kaydet">Ayarları kaydet</button><p class="mut c">Ayarlar herkesin cihazına kendiliğinden gider.</p>`}
function onayla(soru,btn,cb){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="sheet"><h3>${esc(soru)}</h3><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev" style="background:var(--bad)">${btn}</button></div></div>`;
 document.body.appendChild(m);$('#vz').onclick=()=>m.remove();$('#ev').onclick=()=>{m.remove();cb()}}
function gorevDuzelt(g){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="sheet"><h3>Görevi düzelt</h3><div class="add"><input id="de" class="inp" style="width:64px" value="${esc(g.e)}" maxlength="4"><input id="da" class="inp" value="${esc(g.ad)}"></div>
 <div class="chips" id="dg">${GUNAD.map((x,i)=>`<button class="chip${g.gun.includes(i+1)?' on':''}" data-d="${i+1}">${x}</button>`).join('')}</div><p class="mut">Gün seçmezsen her gün olur.</p>
 <div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="dk">Kaydet</button></div></div>`;
 document.body.appendChild(m);m.querySelectorAll('#dg .chip').forEach(b=>b.onclick=()=>b.classList.toggle('on'));$('#vz').onclick=()=>m.remove();
 $('#dk').onclick=async()=>{const ad=$('#da').value.trim();if(ad.length<3)return toast('Görevi yaz');const x=CFG.gorev[AYAR_K].find(y=>y.id===g.id);x.ad=ad;x.e=$('#de').value.trim()||'✅';x.gun=[...m.querySelectorAll('#dg .chip.on')].map(c=>+c.dataset.d);m.remove();await cfgKaydet('Düzeltildi');vBaba()}}
async function cfgKaydet(msg){await kayit('cfg',CFG);cfgYukle();toast(msg||'Kaydedildi ✓')}
function ayarBagla(){$('#kodb').onclick=()=>{$('#kodg').textContent=KOD?KOD.replace(/(.{4})(?=.)/g,'$1-'):'Bulunamadı';};$$('.ak').forEach(b=>b.onclick=()=>{AYAR_K=b.dataset.k;vBaba()});
 $$('.del').forEach(b=>b.onclick=()=>{const g=CFG.gorev[AYAR_K].find(x=>x.id===b.dataset.id);onayla(`"${g.ad}" silinsin mi?`,'Sil',async()=>{CFG.gorev[AYAR_K]=CFG.gorev[AYAR_K].filter(x=>x.id!==g.id);await cfgKaydet('Silindi');vBaba()})});
 $$('.duz').forEach(b=>b.onclick=()=>gorevDuzelt(CFG.gorev[AYAR_K].find(x=>x.id===b.dataset.id)));
 $$('#gg .chip').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $('#gekle').onclick=async()=>{const ad=$('#ga').value.trim();if(ad.length<3)return toast('Görevi yaz');CFG.gorev[AYAR_K].push({id:rid(),e:$('#ge').value.trim()||'✅',ad,gun:$$('#gg .chip.on').map(x=>+x.dataset.d)});await cfgKaydet('Görev eklendi');vBaba()};
 $('#kaydet').onclick=async()=>{CFG.saat=$('#saat').value||'20:00';CFG.kurallar=$('#kr').value.split('\n').map(x=>x.trim()).filter(Boolean);CFG.odul=$('#od').value.trim();CFG.surpriz=$('#sp').value.trim();await cfgKaydet()};
 $('#pd').onclick=async()=>{const k=$('#pk').value,v=$('#pv').value.trim();if(!/^\d{4,}$/.test(v))return toast('En az 4 rakam');await pinYaz(k,v);$('#pv').value=''};
 $('#pg').onclick=async()=>{for(const e of $$('[data-pk]')){const r=ST.recs['pin:'+e.dataset.pk];try{e.textContent=r&&r.d&&BABA_PRIV?await babaCoz(r.d):'(henüz girmedi)'}catch(x){e.textContent='(açılamadı)'}}}}

/* ---------------- başlat ---------------- */
document.addEventListener('visibilitychange',async()=>{if(document.visibilityState==='visible'&&CFG&&WHO){gonderKuyruk();if(await sync()){cfgYukle();if(!mesgulMu())yenile()}}});
basla();
