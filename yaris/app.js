/* Vın Vın Yarış: 4-5 yaş için araba ve uçak oyunları. Kişisel bilgi yok; isim ve yıldızlar sadece bu cihazda saklanır. */
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[RI(0,a.length-1)],karis=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=RI(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='vinvin-yaris-v1';let D={ad:'',yildiz:0,renk:'#e5484d',teker:0,cik:'⭐',kanat:false,no:7,kupa:0,son:{}};try{Object.assign(D,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
const kaydet=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
/* ---- Veli Takip kaydı: sadece oyun adları gider, isim ve kişisel bilgi gitmez. İnternet yoksa telefonda bekler. ---- */
const GQ='yr-kuyruk',GCU='https://vinvin.goatcounter.com/count';
const gun=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const gqL=()=>{try{return JSON.parse(localStorage.getItem(GQ)||'[]')}catch(e){return[]}},gqS=q=>{try{localStorage.setItem(GQ,JSON.stringify(q.slice(-200)))}catch(e){}};let gMes=false;
async function gGonder(){if(gMes||!navigator.onLine)return;let q=gqL();if(!q.length)return;gMes=true;try{for(const o of q.slice()){try{await fetch(GCU+'?p='+encodeURIComponent(o.p)+'&t='+encodeURIComponent(o.t||'')+'&e=true&b=0&rnd='+Math.random().toString(36).slice(2,7),{mode:'no-cors',cache:'no-store',keepalive:true});gqS(gqL().filter(x=>x.id!==o.id))}catch(e){break}}}finally{gMes=false}}
const takip=(p,t)=>{const q=gqL();q.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),p:'Yaris | '+p+' | @'+gun(),t});gqS(q);gGonder()};
addEventListener('online',()=>setTimeout(gGonder,1000));setTimeout(gGonder,2000);
/* ---- uygulama olarak yükleme (Android) ---- */
let YUKLE=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();YUKLE=e;const b=document.getElementById('yukb');if(b)b.style.display=''});
const anaEkranda=()=>(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
/* uzun basınca telefonun menüsü / "Google'da ara" açılmasın (gaz, ok tuşları basılı tutuluyor) */
document.addEventListener('contextmenu',e=>{if(!(e.target.closest&&e.target.closest('input')))e.preventDefault()},{capture:true});
document.addEventListener('selectstart',e=>{if(!(e.target.closest&&e.target.closest('input')))e.preventDefault()},{capture:true});
const basiliTut=el=>{el.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false})};
/* ---- ses ---- */
let AC=null;const acx=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC};
function ton(f,d=.15,tip='sine',v=.18,gec=0){const a=acx();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=tip;o.frequency.value=f;const t=a.currentTime+gec;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function kay(f1,f2,d,tip='sawtooth',v=.1,gec=0){const a=acx();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=tip;const t=a.currentTime+gec;o.frequency.setValueAtTime(f1,t);o.frequency.linearRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d+.05);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.1)}catch(e){}}
const SES={korna:()=>{ton(392,.2,'square',.08);ton(330,.25,'square',.08,.22)},dogru:()=>{ton(660,.12);ton(880,.2,'sine',.18,.1)},yanlis:()=>ton(200,.25,'sawtooth',.07),tik:()=>ton(1200,.04,'square',.05),
 pop:()=>{ton(R(500,800),.08,'triangle',.25);ton(R(900,1300),.06,'sine',.1,.03)},zafer:()=>[523,659,784,1047,1319].forEach((f,i)=>ton(f,.3,'triangle',.18,i*.12)),
 vin:()=>kay(120,420,.7,'sawtooth',.07),siren:()=>{for(let i=0;i<3;i++){kay(600,900,.35,'square',.05,i*.7);kay(900,600,.35,'square',.05,i*.7+.35)}},ambulans:()=>{for(let i=0;i<4;i++){ton(960,.25,'square',.05,i*.5);ton(770,.25,'square',.05,i*.5+.25)}},
 tren:()=>{for(let i=0;i<4;i++)ton(140,.12,'sawtooth',.08,i*.25);kay(700,640,.6,'triangle',.08,1.1)},ucak:()=>kay(300,900,1.4,'sawtooth',.04),gemi:()=>ton(110,1.1,'sawtooth',.1),
 motor:()=>{for(let i=0;i<8;i++)ton(90+i*12,.08,'sawtooth',.07,i*.08)},zil:()=>{ton(1800,.08,'sine',.12);ton(1800,.08,'sine',.12,.15)},roket:()=>kay(80,1200,1.2,'sawtooth',.07),
 traktor:()=>{for(let i=0;i<8;i++)ton(70,.08,'square',.08,i*.14)},heli:()=>{for(let i=0;i<10;i++)ton(110,.05,'square',.08,i*.09)},duduk:()=>{ton(2200,.5,'square',.05)},su:()=>{for(let i=0;i<6;i++)ton(R(900,1800),.05,'sine',.05,i*.06)}};
let sonSoz=0;function soyle(t,zorla){const n=Date.now();if(!zorla&&n-sonSoz<700)return;sonSoz=n;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.rate=.92;u.pitch=1.15;const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
const aferin=()=>D.ad&&Math.random()<.6?pick(['Aferin','Süpersin','Bravo','Harikasın','Şampiyon'])+' '+D.ad+'!':pick(['Aferin!','Süpersin!','Bravo!','Harikasın!','Şampiyon!']);
const RENK=[['#e5484d','Kırmızı'],['#4a90e2','Mavi'],['#f6c344','Sarı'],['#4fb36b','Yeşil'],['#f28c38','Turuncu'],['#8e6bbf','Mor'],['#ef6fa0','Pembe'],['#2b2b2b','Siyah']];
const renkAd=h=>(RENK.find(r=>r[0]===h)||[0,'Renkli'])[1];
function konfeti(){const k=$('#kon');for(let i=0;i<60;i++){const e=document.createElement('i');e.style.left=R(0,100)+'%';e.style.background=pick(RENK)[0];e.style.animationDelay=R(0,.6)+'s';k.appendChild(e);setTimeout(()=>e.remove(),2400)}}
const BITAD={yaris:'Araba Yarışı',ucak:'Uçak Uçur',garaj:'Garaj',yika:'Oto Yıkama',trafik:'Trafik Işığı',park:'Park Et',tasit:'Taşıtları Tanı',arabalar:'Renkli Arabalar',oyapboz:'Yapboz',balon:'Balonlar'};
function yildizVer(n,id){if(id&&id!=='garaj')takip('BİTİRDİ | '+(BITAD[id]||id)+(yildizVer.not?' | '+yildizVer.not:''),'Oyunu bitirdi');yildizVer.not='';D.yildiz+=n;if(id)D.son[id]=new Date().toDateString();kaydet();$('#yil').textContent='⭐ '+D.yildiz}
/* ---- ekran yönetimi ---- */
let DUR=null;const temizle=()=>{if(DUR){try{DUR()}catch(e){}DUR=null}try{speechSynthesis.cancel()}catch(e){}};
function ekran(baslik,html,geri=true){temizle();$('#baslik').textContent=baslik;$('#geri').style.visibility=geri?'visible':'hidden';$('#ana').innerHTML=html;scrollTo(0,0);$('#yil').textContent='⭐ '+D.yildiz}
$('#geri').onclick=()=>menu();
function odul(ikon,yazi,tekrar){const a=$('#ana');a.insertAdjacentHTML('beforeend',`<div class="odul"><span class="k">${ikon}</span>${yazi}<div class="sira"><button class="b" id="tek">↻ Tekrar</button><button class="b g" id="men">🏠 Oyunlar</button></div></div>`);
 $('#tek').onclick=tekrar;$('#men').onclick=menu;a.lastElementChild.scrollIntoView({behavior:'smooth',block:'center'});konfeti()}
/* yuvarlak köşe yedeği */if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(a,b,w,h){this.rect(a,b,w,h)};
function dongu(f){let son=performance.now(),id,canli=true;const d=t=>{if(!canli)return;const dt=Math.min(.05,(t-son)/1000);son=t;f(dt,t);id=requestAnimationFrame(d)};id=requestAnimationFrame(d);return()=>{canli=false;cancelAnimationFrame(id)}}
/* ---- araba çizimleri ---- */
function arabaUst(x,cx,cy,renk,s=1,no){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#222';[[-17,-20],[13,-20],[-17,12],[13,12]].forEach(([a,b])=>{x.beginPath();x.roundRect(a,b,6,12,2);x.fill()});
 x.fillStyle=renk;x.beginPath();x.roundRect(-14,-30,28,58,10);x.fill();x.fillStyle='#ffffff55';x.fillRect(-3,-30,6,58);
 x.fillStyle='#bfe6ff';x.beginPath();x.roundRect(-10,-16,20,10,3);x.fill();x.beginPath();x.roundRect(-10,10,20,7,3);x.fill();
 x.fillStyle='#fff7b0';x.fillRect(-12,-31,6,3);x.fillRect(6,-31,6,3);if(no){x.fillStyle='#fff';x.beginPath();x.arc(0,2,6,0,7);x.fill();x.fillStyle='#222';x.font='bold 9px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(no,0,2.5)}x.restore()}
function arabaYan(o){const r=o.renk||D.renk;const tk=['#333','#c0c0c0','#f6c344'][o.teker!=null?o.teker:D.teker];
 return `<svg viewBox="0 0 220 120" width="${o.w||'100%'}"><ellipse cx="110" cy="108" rx="92" ry="7" fill="#0002"/>
 ${(o.kanat!=null?o.kanat:D.kanat)?`<path d="M170 44L198 30L204 36L182 52Z" fill="${r}" stroke="#0003" stroke-width="2"/><rect x="186" y="30" width="20" height="5" rx="2" fill="#333"/>`:''}
 <path d="M14 78Q12 58 40 54L70 52L96 28Q104 22 120 22L150 22Q164 22 172 34L186 52Q206 56 206 76L206 86Q206 92 198 92L22 92Q14 92 14 84Z" fill="${r}"/>
 <path d="M102 32Q108 28 118 28L136 28L136 52L82 52Z" fill="#bfe6ff"/><path d="M142 28L150 28Q160 28 166 36L176 52L142 52Z" fill="#bfe6ff"/>
 <path d="M14 72H206" stroke="#ffffff55" stroke-width="5"/><circle cx="202" cy="68" r="5" fill="#fff7b0"/><rect x="12" y="66" width="8" height="8" rx="2" fill="#e5484d"/>
 <circle cx="110" cy="70" r="13" fill="#fff"/><text x="110" y="71" font-size="${o.cik&&o.cik!=='no'?16:15}" text-anchor="middle" dominant-baseline="middle" font-weight="900" fill="#222">${o.cik==='no'||(!o.cik&&D.cik==='no')?(o.no||D.no):(o.cik||D.cik)}</text>
 ${[56,166].map(cx=>`<g class="tkr"><circle cx="${cx}" cy="92" r="17" fill="#222"/><circle cx="${cx}" cy="92" r="9" fill="${tk}"/><circle cx="${cx}" cy="92" r="3" fill="#555"/></g>`).join('')}
 ${o.kir?o.kir:''}</svg>`}
/* =================== MENÜ =================== */
const OYUNLAR=[['yaris','🏎️','Araba Yarışı','#e5484d'],['ucak','✈️','Uçak Uçur','#4a90e2'],['garaj','🎨','Garaj','#8e6bbf'],['yika','🧽','Oto Yıkama','#4ab3c9'],['trafik','🚦','Trafik Işığı','#4fb36b'],['park','🅿️','Park Et','#f28c38'],['tasit','🚒','Taşıtları Tanı','#ef6fa0'],
 ['pk:arabalar','🚗','Renkli Arabalar','#4fb3a5'],['pk:oyapboz','🧩','Yapboz','#c27a1f'],['pk:balon','🎈','Balonlar','#f6a623']];
function menu(){if(!D.ad)return giris();ekran('Vın Vın Yarış',`<div class="selam">Merhaba ${esc(D.ad)}! 👋 Hangi oyunu oynayalım?</div><div class="kartlar">${OYUNLAR.map(([id,e,n,c])=>`<button class="kart" data-o="${id}" style="--c:${c}"><span class="e">${e}</span>${n}</button>`).join('')}</div>
 ${anaEkranda()?'':`<div class="kutu" style="text-align:center"><button class="b" id="yukb" style="width:100%;${YUKLE?'':'display:none'}">📲 Uygulama olarak yükle</button><div id="yukn" style="font-size:15px;margin-top:6px">${/iphone|ipad/i.test(navigator.userAgent)?'iPhone: alttaki <b>Paylaş</b> tuşuna, sonra <b>Ana Ekrana Ekle</b>\'ye bas.':'Düğme çıkmazsa: sağ üstteki <b>⋮</b> menüsünden <b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>\'yi seç.'}</div></div>`}
 <p style="text-align:center;margin-top:18px"><button class="b g" id="adb" style="font-size:14px;padding:8px 12px">✏️ İsmi değiştir</button></p>`,false);
 const yb=$('#yukb');if(yb)yb.onclick=async()=>{if(!YUKLE)return;YUKLE.prompt();try{const r=await YUKLE.userChoice;if(r.outcome==='accepted'){yb.textContent='✅ Yüklendi!';takip('YÜKLEDİ','Ana ekrana ekledi')}}catch(e){}YUKLE=null};
 $$('[data-o]').forEach(b=>b.onclick=()=>{acx();SES.tik();const id=b.dataset.o;takip('OYUN | '+((OYUNLAR.find(o=>o[0]===id)||[])[2]||id),'Oyun açtı');if(id.startsWith('pk:'))return pkOyun(id.slice(3),b.textContent.trim());({yaris,ucak,garaj,yika,trafik,park,tasit})[id]()});
 $('#adb').onclick=giris}
function giris(){ekran('Vın Vın Yarış',`<div class="kutu" style="text-align:center"><div style="font-size:80px">🏎️✈️</div><b style="font-size:22px">Merhaba! Senin adın ne?</b><input class="ad" id="adi" maxlength="16" value="${esc(D.ad)}" placeholder="Adın"><button class="b" id="tamam" style="width:100%">Başla 🚦</button><p style="font-size:13px;color:#777">İsim sadece bu telefonda saklanır. Hangi oyunların oynandığı (sadece oyun adları) dayısına bildirilir.</p></div>`,false);
 $('#tamam').onclick=()=>{const v=$('#adi').value.trim();if(!v){$('#adi').classList.add('sal');setTimeout(()=>$('#adi').classList.remove('sal'),400);return}D.ad=v.slice(0,16);kaydet();acx();soyle('Merhaba '+D.ad+'! Hadi oynayalım!',1);menu()}}
function pkOyun(id,ad){ekran(ad,'<div id="pkh"></div>');if(!window.PAKET){$('#pkh').textContent='Oyun yüklenemedi';return}DUR=PAKET.ac(id,$('#pkh'),{kim:'asel',isim:D.ad,bitti:()=>{yildizVer(2,id);konfeti()}})}
/* =================== ARABA YARIŞI =================== */
const PISTLER=[{ad:'Şehir',zemin:'#7cc46a',yol:'#555',kenar:['🌳','🏠','🏢','🌳']},{ad:'Orman',zemin:'#3f9b5c',yol:'#5a5a5a',kenar:['🌲','🌲','🍄','🦌']},{ad:'Çöl',zemin:'#f2c879',yol:'#6b5a4a',kenar:['🌵','🌵','🐪','🪨']},{ad:'Kar',zemin:'#eef6ff',yol:'#666',kenar:['⛄','🌲','❄️','🏔️']}];
function yaris(pi){pi=pi==null?RI(0,PISTLER.length-1):pi;const P=PISTLER[pi];
 ekran('Araba Yarışı',`<div class="kutu" style="text-align:center;padding:8px">🏁 <b>${P.ad} pisti</b> · Sıra: <b id="ysr">-</b> · ⭐ <b id="yyl">0</b><div style="height:12px;background:#eee;border-radius:6px;margin-top:6px;overflow:hidden"><div id="yil2" style="height:100%;width:0;background:#4fb36b"></div></div></div>
 <canvas id="cv"></canvas><div class="dev"><button data-k="-1">◀</button><button data-k="1">▶</button></div><p style="text-align:center;margin:6px">Okla şerit değiştir! ⭐ topla, ⚡ hızlandırır, 🚧 dikkat!</p>`);
 const cv=$('#cv'),x=cv.getContext('2d');const W=Math.min(520,$('#ana').clientWidth),H=Math.round(Math.min(innerHeight*.56,W*1.35));cv.width=W*2;cv.height=H*2;cv.style.height=H+'px';x.scale(2,2);
 const yolG=Math.min(W*.74,330),yx=(W-yolG)/2,serit=i=>yx+yolG*(i+.5)/3;const UZ=5200;
 let ben={s:1,x:serit(1),d:0,v:0,boost:0,carp:0,yil:0},rak=[['#4a90e2',2],['#f6c344',3],['#8e6bbf',4]].map(([r,n],i)=>({r,n,s:i===1?0:2,x:serit(i===1?0:2),d:i*-60+40,v:0,hedef:R(215,240),sx:0}));
 let nes=[],kay2=0,bitti=false,basla=3,sayT=0,motorT=0;let sonSerit=0;
 const degis=k=>{if(bitti||basla>0)return;ben.s=Math.max(0,Math.min(2,ben.s+k));SES.tik()};
 $$('.dev button').forEach(b=>{basiliTut(b);const k=+b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('on');degis(k)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>b.classList.remove('on')))});
 cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();degis(e.clientX-r.left<r.width/2?-1:1)});
 const tusD=e=>{if(e.key==='ArrowLeft')degis(-1);if(e.key==='ArrowRight')degis(1)};document.addEventListener('keydown',tusD);
 soyle('Hazır! Üç, iki, bir... Başla!',1);
 const dur=dongu((dt,t)=>{
  if(basla>0){sayT+=dt;if(sayT>=1){sayT=0;basla--;if(basla>0)ton(440,.2,'square',.1);else{ton(880,.4,'square',.1);SES.vin()}}}
  else if(!bitti){const hedefV=(ben.boost>0?330:250)*(ben.carp>0?.45:1);ben.v+=(hedefV-ben.v)*Math.min(1,dt*2.5);ben.d+=ben.v*dt;if(ben.boost>0)ben.boost-=dt;if(ben.carp>0)ben.carp-=dt;
   rak.forEach(r=>{const geri=ben.d-r.d;const hv=r.hedef*(geri>300?1.12:geri<-300?.9:1);r.v+=(hv-r.v)*dt;r.d+=r.v*dt;r.sx-=dt;if(r.sx<=0){r.sx=R(1.5,4);r.s=Math.max(0,Math.min(2,r.s+pick([-1,1])))}});
   kay2-=dt;if(kay2<=0){kay2=R(.55,.95);const s=RI(0,2);const tip=Math.random();nes.push({s,d:ben.d+H+60,t:tip<.45?'⭐':tip<.62?'⚡':tip<.9?'🚧':'🛢️'})}
   nes.forEach(n=>{if(n.al)return;const ny=H-90-(n.d-ben.d);if(Math.abs(ny-(H-90))<34&&n.s===ben.s){n.al=true;if(n.t==='⭐'){ben.yil++;SES.pop();$('#yyl').textContent=ben.yil}else if(n.t==='⚡'){ben.boost=2;SES.vin();soyle('Hızlan!')}else{ben.carp=1.1;SES.yanlis();if(navigator.vibrate)navigator.vibrate(80)}}});
   nes=nes.filter(n=>n.d-ben.d>-120);
   const sira=1+rak.filter(r=>r.d>ben.d).length;$('#ysr').textContent=sira+'.';$('#yil2').style.width=Math.min(100,ben.d/UZ*100)+'%';
   motorT-=dt;if(motorT<=0){motorT=.35;ton(70+ben.v*.25,.3,'sawtooth',.025)}
   if(ben.d>=UZ){bitti=true;const s=1+rak.filter(r=>r.d>ben.d).length;SES.zafer();soyle(s===1?`${aferin()} Birinci oldun ${D.ad}!`:`Bitti! ${s}. oldun!`,1);const yv=ben.yil+(s===1?5:s===2?3:2);yildizVer.not=s+'. oldu';yildizVer(yv,'yaris');if(s===1){D.kupa++;kaydet()}
    odul(s===1?'🏆':s===2?'🥈':'🥉',`${s}. oldun! ${ben.yil} yıldız topladın. ${s===1?'Kupa senin!':'Bir daha dene, birinci olabilirsin!'}`,()=>yaris((pi+1)%PISTLER.length))}}
  ben.x+=(serit(ben.s)-ben.x)*Math.min(1,dt*10);rak.forEach(r=>r.x+=(serit(r.s)-r.x)*Math.min(1,dt*4));
  /* çizim */x.fillStyle=P.zemin;x.fillRect(0,0,W,H);x.fillStyle=P.yol;x.fillRect(yx,0,yolG,H);
  const kaydir=ben.d%80;x.fillStyle='#fff';for(let i=-1;i<H/80+1;i++){const yy=i*80+kaydir;x.fillRect(yx+yolG/3-3,yy,6,40);x.fillRect(yx+yolG*2/3-3,yy,6,40)}
  x.fillStyle='#e5484d';for(let i=-1;i<H/40+1;i++){const yy=i*40+(ben.d%40);x.fillStyle=i%2?'#e5484d':'#fff';x.fillRect(yx-8,yy,8,20);x.fillRect(yx+yolG,yy,8,20)}
  x.font='26px serif';x.textAlign='center';x.textBaseline='middle';for(let i=-1;i<H/110+1;i++){const yy=i*110+(ben.d*.999%110);const k=P.kenar[(i+Math.floor(ben.d/110))&3]||P.kenar[0];if(yx>30){x.fillText(k,yx/2,yy);x.fillText(P.kenar[(i+5+Math.floor(ben.d/110))&3],W-yx/2,yy+50)}}
  const fy=H-90-(UZ-ben.d);if(fy>-40&&fy<H){for(let i=0;i<10;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?'#222':'#fff';x.fillRect(yx+i*yolG/10,fy+j*10,yolG/10,10)}}
  x.font='30px serif';nes.forEach(n=>{if(n.al)return;const ny=H-90-(n.d-ben.d);x.fillText(n.t,serit(n.s),ny)});
  rak.forEach(r=>{const ry=H-90-(r.d-ben.d);if(ry>-60&&ry<H+60)arabaUst(x,r.x,ry,r.r,1.15,r.n)});
  x.save();if(ben.carp>0){x.translate(ben.x,H-90);x.rotate(Math.sin(t/40)*.25);x.translate(-ben.x,-(H-90))}arabaUst(x,ben.x,H-90,D.renk,1.25,D.no);x.restore();
  if(ben.boost>0){x.font='22px serif';x.fillText('🔥',ben.x-8,H-40);x.fillText('🔥',ben.x+8,H-40)}
  if(basla>0){x.fillStyle='#0006';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 90px sans-serif';x.fillText(basla,W/2,H/2)}});
 DUR=()=>{dur();document.removeEventListener('keydown',tusD)}}
/* =================== UÇAK UÇUR =================== */
function ucak(){ekran('Uçak Uçur',`<div class="kutu" style="text-align:center;padding:8px">🎈 <b id="ub">0</b> · ⭐ <b id="uy">0</b><div style="height:12px;background:#eee;border-radius:6px;margin-top:6px;overflow:hidden"><div id="ui" style="height:100%;width:0;background:#4a90e2"></div></div></div><canvas id="cv"></canvas><p style="text-align:center;margin:6px">Parmağını ekranda yukarı aşağı gezdir, uçak seni takip etsin! 🎈 balonları topla, kuşlara çarpma!</p>`);
 const cv=$('#cv'),x=cv.getContext('2d');const W=Math.min(720,$('#ana').clientWidth),H=Math.round(Math.min(innerHeight*.58,520));cv.width=W*2;cv.height=H*2;cv.style.height=H+'px';x.scale(2,2);
 const SURE=45;let t0=0,u={y:H/2,hy:H/2,eg:0,carp:0},nes=[],sp=0,bal=0,yil=0,bitti=false,inis=0,bulut=[...Array(5)].map(()=>({x:R(0,W),y:R(20,H*.6),s:R(.6,1.3)}));
 const hedef=e=>{const r=cv.getBoundingClientRect();u.hy=Math.max(30,Math.min(H-50,(e.clientY-r.top)/r.height*H))};cv.addEventListener('pointerdown',e=>{hedef(e);acx()});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')hedef(e)});
 SES.ucak();soyle('Uçak kalkıyor!',1);
 const ucakCiz=(px,py,a)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='#fff';x.beginPath();x.ellipse(0,0,42,12,0,0,7);x.fill();x.fillStyle=D.renk;x.beginPath();x.moveTo(-6,0);x.lineTo(-22,26);x.lineTo(-10,26);x.lineTo(12,2);x.fill();x.beginPath();x.moveTo(-30,-2);x.lineTo(-44,-24);x.lineTo(-36,-24);x.lineTo(-20,-4);x.fill();
  x.fillStyle='#bfe6ff';for(let i=0;i<4;i++){x.beginPath();x.arc(-14+i*10,-3,3,0,7);x.fill()}x.beginPath();x.ellipse(30,-3,8,5,0,0,7);x.fill();x.fillStyle=D.renk;x.fillRect(-42,2,80,4);x.restore()};
 const dur=dongu((dt,t)=>{t0+=dt;const ilerle=Math.min(1,t0/SURE);$('#ui').style.width=ilerle*100+'%';
  if(!bitti){u.y+=(u.hy-u.y)*Math.min(1,dt*5);u.eg=(u.hy-u.y)*.006;if(u.carp>0)u.carp-=dt;
   sp-=dt;if(sp<=0&&t0<SURE-3){sp=R(.5,.9);const r=Math.random();nes.push({x:W+30,y:R(40,H-70),t:r<.5?'🎈':r<.72?'⭐':'🐦',v:R(150,210),f:R(0,6)})}
   nes.forEach(n=>{n.x-=n.v*dt;if(n.t==='🐦')n.y+=Math.sin(t/300+n.f)*.8;if(!n.al&&Math.abs(n.x-W*.25)<38&&Math.abs(n.y-u.y)<30){n.al=true;if(n.t==='🎈'){bal++;SES.pop();$('#ub').textContent=bal}else if(n.t==='⭐'){yil++;ton(1046,.15);$('#uy').textContent=yil}else{u.carp=1;SES.yanlis();if(navigator.vibrate)navigator.vibrate(60)}}});nes=nes.filter(n=>n.x>-40&&!n.al);
   if(t0>=SURE){bitti=true;inis=0;soyle('İniş yapıyoruz!',1)}}
  else{inis+=dt;u.y+=((H-62)-u.y)*Math.min(1,dt*1.6);u.eg=.05;if(inis>3.2&&inis<3.3){inis=3.4;SES.zafer();const yv=Math.min(10,2+Math.floor(bal/3)+yil);yildizVer(yv,'ucak');soyle(`${aferin()} ${bal} balon topladın!`,1);odul('🛬',`Uçak indi! ${bal} balon, ${yil} yıldız topladın.`,ucak)}}
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5fb8f5');g.addColorStop(1,'#dff3ff');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#ffd54a';x.beginPath();x.arc(W-50,46,26,0,7);x.fill();
  bulut.forEach(b=>{b.x-=40*b.s*dt;if(b.x<-90)b.x=W+60;x.fillStyle='#fff';x.beginPath();x.ellipse(b.x,b.y,44*b.s,16*b.s,0,0,7);x.ellipse(b.x+24*b.s,b.y-10*b.s,28*b.s,14*b.s,0,0,7);x.fill()});
  x.fillStyle='#8bd174';x.fillRect(0,H-30,W,30);if(bitti){x.fillStyle='#555';x.fillRect(W*.05,H-38,W*.9,14);x.fillStyle='#fff';for(let i=0;i<10;i++)x.fillRect(W*.08+i*W*.09,H-32,W*.04,3);x.font='40px serif';x.textAlign='center';x.fillText('🛫',W*.85,H-50)}
  x.font='34px serif';x.textAlign='center';x.textBaseline='middle';nes.forEach(n=>x.fillText(n.t,n.x,n.y));
  x.save();if(u.carp>0)x.globalAlpha=Math.floor(u.carp*10)%2?.4:1;ucakCiz(W*.25,u.y,u.eg+(u.carp>0?Math.sin(t/40)*.2:0));x.restore()});
 DUR=dur}
/* =================== GARAJ =================== */
function garaj(){const ciz=()=>{ekran('Garaj',`<div class="kutu" style="text-align:center">${arabaYan({})}<div class="sira"><button class="b" id="kor">📯 Korna</button><button class="b g" id="vin">🔊 Vın vın!</button></div></div>
 <div class="kutu"><b>🎨 Renk</b><div class="sira">${RENK.map(([h])=>`<button class="renk ${D.renk===h?'on':''}" data-r="${h}" style="background:${h}"></button>`).join('')}</div>
 <b>🛞 Tekerlek</b><div class="sira">${['Siyah','Gümüş','Altın'].map((n,i)=>`<button class="b ${D.teker===i?'':'g'}" data-t="${i}">${n}</button>`).join('')}</div>
 <b>✨ Kapıdaki resim</b><div class="sira">${['⭐','🔥','⚡','❤️','🐯','🦖','no'].map(c=>`<button class="b ${D.cik===c?'':'g'}" data-c="${c}" style="font-size:22px">${c==='no'?'#'+D.no:c}</button>`).join('')}</div>
 <b>🔢 Yarış numarası</b><div class="sira">${[1,3,7,9,11,23].map(n=>`<button class="b ${D.no===n?'':'g'}" data-n="${n}">${n}</button>`).join('')}</div>
 <div class="sira"><button class="b ${D.kanat?'':'g'}" id="kan">🪽 Arka kanat ${D.kanat?'✓':''}</button></div></div><p style="text-align:center">Yarışta bu arabayla yarışacaksın! 🏁</p>`);
  $$('[data-r]').forEach(b=>b.onclick=()=>{D.renk=b.dataset.r;kaydet();SES.pop();soyle(renkAd(D.renk)+' araba!',1);ciz()});$$('[data-t]').forEach(b=>b.onclick=()=>{D.teker=+b.dataset.t;kaydet();SES.tik();ciz()});
  $$('[data-c]').forEach(b=>b.onclick=()=>{D.cik=b.dataset.c;kaydet();SES.tik();ciz()});$$('[data-n]').forEach(b=>b.onclick=()=>{D.no=+b.dataset.n;kaydet();SES.tik();ciz()});
  $('#kan').onclick=()=>{D.kanat=!D.kanat;kaydet();SES.tik();ciz()};$('#kor').onclick=()=>SES.korna();$('#vin').onclick=()=>{SES.vin();const s=$('.kutu svg');s.classList.remove('sal');void s.offsetWidth;s.classList.add('sal')};
  if(D.son.garaj!==new Date().toDateString())yildizVer(1,'garaj')};ciz()}
/* =================== OTO YIKAMA =================== */
function yika(){const lek=[...Array(14)].map(()=>({x:R(30,195),y:R(30,88),r:R(9,16),k:1}));let asama=0;/*0 köpük,1 durula,2 kurula*/const kopuk=[];
 ekran('Oto Yıkama',`<div class="kutu" style="text-align:center"><div id="yk" style="position:relative;touch-action:none"></div><p id="ym" style="font-size:19px;font-weight:900"></p><div class="sira" id="ya"></div></div>`);
 const ARAC=[['🧴 Köpük','Parmağınla çamurları ov! 🧼'],['🚿 Su','Şimdi köpükleri suyla yıka! 💦'],['🧽 Havlu','Havluyla kurula! ✨']];
 const ciz=()=>{const kir=lek.map(l=>l.k>0?`<circle cx="${l.x}" cy="${l.y}" r="${l.r}" fill="#7a5230" opacity="${l.k*.85}"/>`:'').join('')+kopuk.map(k=>`<circle cx="${k[0]}" cy="${k[1]}" r="${k[2]}" fill="#fff" stroke="#bfe6ff" stroke-width="1.5" opacity=".95"/>`).join('')+(asama===2?lek.filter(l=>l.su).map(l=>`<text x="${l.x}" y="${l.y}" font-size="12" text-anchor="middle">💧</text>`).join(''):'')+(asama>=3?'<text x="60" y="30" font-size="22">✨</text><text x="160" y="40" font-size="22">✨</text><text x="110" y="20" font-size="18">✨</text>':'');
  $('#yk').innerHTML=arabaYan({kir});$('#ym').textContent=asama>=3?'Pırıl pırıl oldu! 🎉':ARAC[asama][1];$('#ya').innerHTML=asama<3?`<span class="b">${ARAC[asama][0]}</span>`:''};
 ciz();soyle('Araba çok kirlenmiş! Hadi yıkayalım!',1);
 const svgN=e=>{const s=$('#yk svg');const m=s.getScreenCTM().inverse();const q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m)};let bas=false,ses=0;
 const ov=e=>{if(asama>=3)return;const p=svgN(e);let deg=false;
  if(asama===0){lek.forEach(l=>{if(l.k>0&&Math.hypot(l.x-p.x,l.y-p.y)<l.r+12){l.k=Math.max(0,l.k-.12);deg=true;if(Math.random()<.4)kopuk.push([p.x+R(-8,8),p.y+R(-8,8),R(3,7)])}});if(deg&&Date.now()-ses>150){ses=Date.now();ton(R(600,900),.05,'sine',.06)}if(lek.every(l=>l.k<=0)){asama=1;SES.dogru();soyle('Şimdi suyla durula!',1);ciz();return}}
  else if(asama===1){const n=kopuk.length;for(let i=kopuk.length-1;i>=0;i--)if(Math.hypot(kopuk[i][0]-p.x,kopuk[i][1]-p.y)<20)kopuk.splice(i,1);if(n!==kopuk.length){deg=true;if(Date.now()-ses>200){ses=Date.now();SES.su()}}if(!kopuk.length){asama=2;lek.forEach(l=>l.su=true);SES.dogru();soyle('Havluyla kurula!',1);ciz();return}}
  else if(asama===2){lek.forEach(l=>{if(l.su&&Math.hypot(l.x-p.x,l.y-p.y)<22){l.su=false;deg=true}});if(lek.every(l=>!l.su)){asama=3;SES.zafer();soyle(aferin()+' Araba pırıl pırıl!',1);yildizVer(3,'yika');ciz();odul('✨','Araban pırıl pırıl oldu!',yika);return}}
  if(deg)ciz()};
 const k=$('#yk');k.addEventListener('pointerdown',e=>{bas=true;ov(e)});k.addEventListener('pointermove',e=>{if(bas)ov(e)});['pointerup','pointerleave','pointercancel'].forEach(ev=>k.addEventListener(ev,()=>bas=false))}
/* =================== TRAFİK IŞIĞI =================== */
function trafik(){ekran('Trafik Işığı',`<div class="kutu" style="text-align:center;padding:8px">🚦 Geçilen ışık: <b id="tg">0</b>/8 · ⭐ <b id="ty">0</b></div><canvas id="cv"></canvas><div class="dev"><button id="gaz" style="background:#4fb36b;color:#fff">🚗 GAZ (basılı tut)</button></div><p style="text-align:center;margin:6px">Yeşilde git, kırmızıda dur! 🔴🟡🟢</p>`);
 const cv=$('#cv'),x=cv.getContext('2d');const W=Math.min(720,$('#ana').clientWidth),H=300;cv.width=W*2;cv.height=H*2;cv.style.height=H+'px';x.scale(2,2);
 let gaz=false,v=0,d=0,isik='y',isT=R(2,3),isikX=420,gecen=0,yil=0,ceza=0,bitti=false,durdu=false,mesaj='',mT=0;
 const g=$('#gaz');basiliTut(g);g.addEventListener('pointerdown',e=>{e.preventDefault();gaz=true;g.classList.add('on');acx()});['pointerup','pointerleave','pointercancel'].forEach(ev=>g.addEventListener(ev,()=>{gaz=false;g.classList.remove('on')}));
 const tusD=e=>{if(e.key===' '||e.key==='ArrowRight'){gaz=e.type==='keydown';e.preventDefault()}};document.addEventListener('keydown',tusD);document.addEventListener('keyup',tusD);
 window._dbg={d:()=>({isik,ix:isikX-d+W*.3,ax:W*.3+28,gecen,yil,ceza,bitti,v})}; soyle('Yeşilde git, kırmızıda dur!',1);
 const dur=dongu((dt,t)=>{if(!bitti){v+=((gaz?160:0)-v)*Math.min(1,dt*(gaz?2:4));d+=v*dt;
   isT-=dt;if(isT<=0){if(isik==='y'){isik='s';isT=1.2;ton(660,.12)}else if(isik==='s'){isik='k';isT=R(2.5,4);soyle('Kırmızı! Dur!')}else{isik='y';isT=R(2.5,4.5);soyle('Yeşil! Git!');if(durdu){yil++;$('#ty').textContent=yil;SES.dogru();durdu=false}}}
   const ax=W*.3+28,ix=isikX-d+W*.3;
   if(isik==='k'&&ix-ax<70&&ix-ax>0&&v<15)durdu=true;
   if(ix<ax-10&&!durdu&&isik==='k'&&ix>ax-40&&mT<=0){ceza++;SES.duduk();mesaj='🚓 Kırmızıda durmalıyız!';mT=2;soyle('Kırmızıda durmalıyız!',1)}
   if(ix<ax-40){gecen++;$('#tg').textContent=gecen;isikX+=R(380,520);durdu=false;if(isik!=='k'){}if(gecen>=8){bitti=true;SES.zafer();const yv=Math.max(2,yil+3-ceza);yildizVer(yv,'trafik');soyle(`${aferin()} Kurallara uydun!`,1);odul('🚦',`Eve vardın! ${yil} kez kırmızıda güzelce durdun.`,trafik)}}
   if(mT>0)mT-=dt}
  x.fillStyle='#9fdcff';x.fillRect(0,0,W,H);x.fillStyle='#8bd174';x.fillRect(0,H*.55,W,H*.45);x.fillStyle='#555';x.fillRect(0,H*.66,W,H*.24);
  x.fillStyle='#fff';for(let i=-1;i<W/60+1;i++)x.fillRect(i*60-(d%60),H*.78,30,5);
  x.font='34px serif';x.textAlign='center';x.textBaseline='bottom';for(let i=-1;i<W/150+2;i++){const xx=i*150-(d*.5%150);x.fillText(['🏠','🌳','🏪','🌳','🏫'][(i+Math.floor(d*.5/150)+10)%5],xx,H*.6)}
  const ix=isikX-d+W*.3;x.fillStyle='#333';x.fillRect(ix,H*.2,8,H*.46);x.fillStyle='#222';x.beginPath();x.roundRect(ix-14,H*.08,36,92,8);x.fill();
  [['k','#e5484d'],['s','#f6c344'],['y','#4fb36b']].forEach(([k,c],i)=>{x.fillStyle=isik===k?c:'#444';x.beginPath();x.arc(ix+4,H*.08+16+i*30,11,0,7);x.fill();if(isik===k){x.fillStyle=c+'55';x.beginPath();x.arc(ix+4,H*.08+16+i*30,18,0,7);x.fill()}});
  x.fillStyle='#fff';x.fillRect(ix-30,H*.66,6,H*.24);
  x.save();x.translate(W*.3,H*.72);const s=.55;x.scale(s,s);const r=D.renk;x.fillStyle=r;x.beginPath();x.roundRect(0,0,190,40,14);x.fill();x.beginPath();x.moveTo(50,0);x.lineTo(76,-28);x.lineTo(140,-28);x.lineTo(160,0);x.fill();x.fillStyle='#bfe6ff';x.fillRect(80,-22,26,20);x.fillRect(112,-22,26,20);x.fillStyle='#222';const ro=d/18;[40,150].forEach(c=>{x.beginPath();x.arc(c,42,18,0,7);x.fill();x.save();x.translate(c,42);x.rotate(ro);x.fillStyle='#ccc';x.fillRect(-8,-2,16,4);x.restore();x.fillStyle='#222'});x.restore();
  if(mT>0){x.fillStyle='#fff';x.strokeStyle='#e5484d';x.lineWidth=4;x.font='bold 22px sans-serif';x.textBaseline='middle';x.strokeText(mesaj,W/2,30);x.fillText(mesaj,W/2,30)}});
 DUR=()=>{dur();document.removeEventListener('keydown',tusD);document.removeEventListener('keyup',tusD)}}
/* =================== PARK ET =================== */
function park(){let tur=0;const yeni=()=>{const n=tur<3?3:4;const R2=karis(RENK.slice(0,7)).slice(0,n);const h=pick(R2);
  ekran('Park Et',`<div class="kutu" style="text-align:center;padding:8px">🅿️ Tur ${tur+1}/8 · <b>${renkAd(h[0])} arabayı ${renkAd(h[0]).toLocaleLowerCase('tr')} park yerine götür!</b></div><svg id="pk" viewBox="0 0 320 380" style="width:100%;touch-action:none;background:#666;border-radius:20px">
   ${R2.map((r,i)=>{const w=320/n;return `<g><rect x="${i*w+6}" y="10" width="${w-12}" height="120" fill="${r[0]}55" stroke="${r[0]}" stroke-width="5" stroke-dasharray="10 6" rx="8"/><text x="${i*w+w/2}" y="40" font-size="26" text-anchor="middle" fill="#fff" font-weight="900">P</text></g>`}).join('')}
   <path d="M0 200H320" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"/><g id="ar" style="cursor:grab"></g></svg><p style="text-align:center">Arabayı parmağınla sürükle! 👆</p>`);
  window._dbg={i:R2.indexOf(h),n};  soyle(`${renkAd(h[0])} arabayı ${renkAd(h[0]).toLocaleLowerCase('tr')} yere park et!`,1);
  const svg=$('#pk'),g=$('#ar');let px=160,py=310,tut=false;const yer=()=>{g.setAttribute('transform',`translate(${px} ${py})`);g.innerHTML=`<g transform="rotate(0)"><rect x="-22" y="-38" width="44" height="76" rx="12" fill="${h[0]}"/><rect x="-16" y="-24" width="32" height="14" rx="4" fill="#bfe6ff"/><rect x="-16" y="14" width="32" height="10" rx="4" fill="#bfe6ff"/><rect x="-27" y="-30" width="7" height="16" rx="2" fill="#222"/><rect x="20" y="-30" width="7" height="16" rx="2" fill="#222"/><rect x="-27" y="14" width="7" height="16" rx="2" fill="#222"/><rect x="20" y="14" width="7" height="16" rx="2" fill="#222"/></g>`};yer();
  const nok=e=>{const m=svg.getScreenCTM().inverse();const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m)};
  g.addEventListener('pointerdown',e=>{e.preventDefault();tut=true;g.setPointerCapture&&g.setPointerCapture(e.pointerId);SES.vin()});
  svg.addEventListener('pointermove',e=>{if(!tut)return;const p=nok(e);px=Math.max(24,Math.min(296,p.x));py=Math.max(40,Math.min(340,p.y));yer()});
  const birak=()=>{if(!tut)return;tut=false;const w=320/n;const i=Math.floor(px/w);if(py<150){if(R2[i]===h){px=i*w+w/2;py=74;yer();SES.korna();SES.dogru();soyle(aferin(),1);tur++;setTimeout(()=>{if(tur>=8){yildizVer(4,'park');SES.zafer();odul('🅿️','Bütün arabaları park ettin! Usta şoför!',()=>{tur=0;yeni()})}else yeni()},1300)}else{SES.yanlis();soyle(`Bu ${renkAd(R2[i][0]).toLocaleLowerCase('tr')} yer. ${renkAd(h[0])} yeri bul!`,1);py=310;px=160;yer()}}};
  svg.addEventListener('pointerup',birak);svg.addEventListener('pointercancel',birak)};yeni()}
/* =================== TAŞITLARI TANI =================== */
const TASIT=[['🚒','İtfaiye','siren'],['🚑','Ambulans','ambulans'],['🚓','Polis arabası','siren'],['🚜','Traktör','traktor'],['🚌','Otobüs','korna'],['🚁','Helikopter','heli'],['✈️','Uçak','ucak'],['🚀','Roket','roket'],['🚂','Tren','tren'],['🚢','Gemi','gemi'],['🏍️','Motosiklet','motor'],['🚲','Bisiklet','zil'],['🚛','Kamyon','korna'],['🏎️','Yarış arabası','vin']];
function tasit(){let dog=0;const yeni=()=>{const sec=karis(TASIT).slice(0,3);const h=pick(sec);let bitt=false;
  ekran('Taşıtları Tanı',`<div class="kutu" style="text-align:center;font-size:22px"><b>${h[1]} nerede?</b> <button class="b g" id="tt" style="padding:6px 12px">🔊</button><div style="font-size:15px;margin-top:4px">⭐ ${dog}/8</div></div><div class="kartlar" style="grid-template-columns:repeat(3,1fr)">${sec.map((s,i)=>`<button class="kart" data-i="${i}" style="--c:#fff;color:#333"><span class="e" style="font-size:70px">${s[0]}</span></button>`).join('')}</div>`);
  window._dbg={h:sec.indexOf(h)};  const sor=()=>soyle(h[1]+' nerede?',1);sor();$('#tt').onclick=sor;
  $$('[data-i]').forEach(b=>b.onclick=()=>{if(bitt)return;const s=sec[+b.dataset.i];b.classList.remove('zip','sal');void b.offsetWidth;
   if(s===h){bitt=true;b.classList.add('zip');SES[s[2]]();setTimeout(()=>soyle(`${aferin()} ${s[1]}!`,1),900);dog++;setTimeout(()=>{if(dog>=8){yildizVer(4,'tasit');SES.zafer();odul('🏆','Bütün taşıtları tanıdın!',()=>{dog=0;yeni()})}else yeni()},2600)}
   else{b.classList.add('sal');SES[s[2]]();soyle('Bu '+s[1].toLocaleLowerCase('tr'),1)}})};yeni()}
/* başla */
takip(anaEkranda()?'AÇILIŞ | ana ekran':'AÇILIŞ | tarayıcı','Uygulamayı açtı');
menu();
