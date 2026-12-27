/* Asel'in istediği oyunlar: takı, araba, zıt anlam, saç yıkama, saç boyama, oto yıkama, yapboz, ev inşaat, yemek yapma, saç kesme */
'use strict';
let GSTOP=null;const stopGame=()=>{try{GSTOP&&GSTOP()}catch(e){}GSTOP=null};
const XMLNS='xmlns="http://www.w3.org/2000/svg"';
function gshell(title,inner){stopGame();M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>${title}</b></div>${inner}`;$('#bk').onclick=()=>{stopGame();go('play')}}
function gwin(id,name,msg){if(!D.oyun)D.oyun={};let extra='';if(D.oyun[id]!==today()){D.oyun[id]=today();D.stars+=2;extra=' +2 yıldız!'}save();hdr();confetti();snd('alkis');track('Oyun | '+name);toast('Aferin '+PROFIL.ad+'! '+msg+extra);setTimeout(()=>speak(pickR(['Aferin','Bravo','Harikasın','Süpersin'])+' '+PROFIL.ad+'!'),900)}
function gsave(svg,name){GAL.unshift({k:'raw',d:svg,n:name,t:today()});if(GAL.length>30)GAL.length=30;saveGal()}
const OYUNLAR=[['taki','Takı Takma','#ef6fa0'],['araba','Araba Yarışı','#4a90e2'],['zit','Zıt Anlam Kartları','#8e6bbf'],['sacyika','Saç Yıkama','#4fb3a5'],
 ['sacboya','Saç Boyama','#f28c38'],['otoyika','Oto Yıkama','#3f8fd2'],['yapboz','Yapboz','#4fb36b'],['ev','Ev İnşaat','#c27a1f'],['yemek','Yemek Yapma','#f28c38'],['sackes','Saç Kesme','#e5484d'],['bahce','Bahçem','#4fb36b']];
const OICON={taki:'<path d="M20 22Q50 70 80 22" fill="none" stroke="#c9a0dc" stroke-width="3"/>'+[25,35,45,55,65,75].map((x,i)=>`<circle cx="${x}" cy="${22+Math.sin((x-20)/60*Math.PI)*36}" r="6" fill="${['#ef6fa0','#f6c344','#8e6bbf','#4fb3a5','#ef6fa0','#f6c344'][i]}"/>`).join(''),
 araba:'<rect x="15" y="40" width="70" height="26" rx="10" fill="#ef6fa0"/><path d="M28 40l10-14h26l10 14z" fill="#f7a8c8"/><circle cx="32" cy="68" r="8" fill="#333"/><circle cx="70" cy="68" r="8" fill="#333"/>',
 zit:'<rect x="10" y="20" width="36" height="50" rx="6" fill="#8e6bbf"/><rect x="54" y="20" width="36" height="50" rx="6" fill="#c3a9ec"/><text x="28" y="52" font-size="18" fill="#fff" text-anchor="middle" font-weight="900">B</text><text x="72" y="52" font-size="18" fill="#fff" text-anchor="middle" font-weight="900">K</text>',
 sacyika:'<circle cx="50" cy="50" r="24" fill="#f6d2b8"/><path d="M24 48Q26 18 50 18Q74 18 76 48" fill="#5a3825"/>'+[[30,20],[45,12],[62,16],[72,28]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="#9ed0f5"/>`).join(''),
 sacboya:'<circle cx="50" cy="52" r="22" fill="#f6d2b8"/><path d="M26 54Q24 18 50 18Q76 18 74 54L78 86H22Z" fill="url(#og)"/><defs><linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e6bbf"/><stop offset="1" stop-color="#ef6fa0"/></linearGradient></defs><circle cx="50" cy="56" r="18" fill="#f6d2b8"/>',
 otoyika:'<rect x="15" y="42" width="70" height="24" rx="10" fill="#4a90e2"/><path d="M28 42l10-14h26l10 14z" fill="#9ed0f5"/><circle cx="32" cy="68" r="8" fill="#333"/><circle cx="70" cy="68" r="8" fill="#333"/>'+[[25,20],[50,12],[75,22]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#9ed0f5"/>`).join(''),
 yapboz:'<path d="M15 15h30v10a6 6 0 1 0 0 12v8H15z" fill="#4fb36b"/><path d="M55 15h30v30H55V37a6 6 0 1 1 0-12z" fill="#9fd36b"/><path d="M15 55h30v30H15z" fill="#f6c344"/><path d="M55 55h30v30H55z" fill="#ef6fa0"/>',
 yemek:'<path d="M18 46Q20 80 50 80Q80 80 82 46Z" fill="#5b6270"/><rect x="12" y="42" width="76" height="8" rx="4" fill="#3a404c"/><path d="M36 34q-6-10 0-18M50 34q-6-10 0-18M64 34q-6-10 0-18" stroke="#9aa1ab" stroke-width="3" fill="none" stroke-linecap="round"/>',
 sackes:'<circle cx="50" cy="44" r="18" fill="#f6d2b8"/><path d="M30 46Q28 18 50 18Q72 18 70 46L74 70H26Z" fill="#5a3825"/><circle cx="50" cy="48" r="15" fill="#f6d2b8"/><g transform="translate(66 64) rotate(-30)"><circle cx="-6" cy="10" r="6" fill="none" stroke="#e5484d" stroke-width="3"/><circle cx="6" cy="10" r="6" fill="none" stroke="#e5484d" stroke-width="3"/><path d="M-4 5L6-14M4 5L-6-14" stroke="#9aa1ab" stroke-width="3"/></g>',
 bahce:'<rect y="62" width="100" height="30" fill="#8a5a2b"/><path d="M25 62V40" stroke="#2e7d32" stroke-width="3"/><circle cx="25" cy="34" r="9" fill="#e5484d"/><path d="M50 62V30" stroke="#2e7d32" stroke-width="3"/>'+[0,60,120,180,240,300].map(a=>`<circle cx="${50+8*Math.cos(a*Math.PI/180)}" cy="${26+8*Math.sin(a*Math.PI/180)}" r="5" fill="#f6c344"/>`).join('')+'<circle cx="50" cy="26" r="4" fill="#6b3e26"/><path d="M75 62q-8-14 0-20q8 6 0 20z" fill="#4fb36b"/><circle cx="80" cy="56" r="6" fill="#e5484d"/>',
 ev:'<path d="M20 50L50 22L80 50z" fill="#e5484d"/><rect x="26" y="50" width="48" height="34" fill="#f6c344"/><rect x="44" y="64" width="12" height="20" fill="#8a5a2b"/><rect x="30" y="56" width="10" height="10" fill="#9ed0f5"/><rect x="60" y="56" width="10" height="10" fill="#9ed0f5"/>'};
const oyunKart=([id,n,c])=>`<button class="room oy" data-o="${id}" style="--c:${c}"><svg viewBox="0 0 100 90" width="90">${OICON[id]}</svg><b>${n}</b></button>`;
/* kardeş oyun paketi (../oyunpaketi/paket.js) */
const PK_ASEL=['labirent','anahtar','topla','hazine','yol','kup','sifre','kopru','engel','makyaj','tirnak','cim','evcil','oyuncak'];
const PK_OMER=['balon','baloncuk','arabalar','piyano','oyapboz','balik'];
const PKRENK=['#ef6fa0','#8e6bbf','#4a90e2','#4fb36b','#f28c38','#e5484d','#4fb3a5','#c27a1f'];
const pkKart=(id,i)=>window.PAKET&&PAKET.OYUN[id]?`<button class="room oy" data-o="pk_${id}" style="--c:${PKRENK[i%PKRENK.length]}"><div style="font-size:60px;line-height:80px;height:80px">${PAKET.ik(id)}</div><b>${PAKET.ad(id)}</b></button>`:'';
function pkAc(id){const ad=PAKET.ad(id);gshell(ad,'<div id="pkhost" style="max-width:720px;margin:0 auto"></div>');GSTOP=PAKET.ac(id,document.getElementById('pkhost'),{kim:'asel',isim:(window.PROFIL&&PROFIL.ad)||PROFIL.ad,bitti:m=>gwin('pk-'+id,ad,m)})}
function vOyun(id){if(String(id).startsWith('pk_'))return pkAc(id.slice(3));({taki:gTaki,araba:gAraba,zit:gZit,sacyika:()=>gYika('sac'),sacboya:gSacBoya,otoyika:()=>gYika('oto'),yapboz:gYapboz,ev:gEv,yemek:()=>gYemek(),sackes:gSacKes,bahce:gBahce})[id]()}

/* ================= 1. TAKI TAKMA ================= */
const BEADC=['#ef6fa0','#f7a8c8','#e5484d','#f28c38','#f6c344','#4fb36b','#4fb3a5','#4a90e2','#8e6bbf','#c3a9ec','#ffffff','#2b2b2b'];
const BEADS={daire:(c,x,y,s)=>`<circle cx="${x}" cy="${y}" r="${11*s}" fill="${c}" stroke="#3a2a4a" stroke-width="1.5"/><circle cx="${x-3*s}" cy="${y-4*s}" r="${3*s}" fill="#fff" opacity=".6"/>`,
 inci:(c,x,y,s)=>`<circle cx="${x}" cy="${y}" r="${10*s}" fill="#fffaf0" stroke="#d9cbb3" stroke-width="1.5"/><circle cx="${x-3*s}" cy="${y-3*s}" r="${3.5*s}" fill="#fff"/>`,
 kalp:(c,x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s*.36})" d="${'M0 36C-48 6-44-36-20-36C-8-36 0-26 0-18C0-26 8-36 20-36C44-36 48 6 0 36Z'}" fill="${c}" stroke="#3a2a4a" stroke-width="4"/>`,
 yildiz:(c,x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="${star(13,6)}" fill="${c}" stroke="#3a2a4a" stroke-width="1.5"/>`,
 cicek:(c,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<circle cx="${7*Math.cos(a*Math.PI/180)}" cy="${7*Math.sin(a*Math.PI/180)}" r="6" fill="${c}" stroke="#3a2a4a" stroke-width="1"/>`).join('')}<circle r="4" fill="#f6c344"/></g>`,
 kup:(c,x,y,s)=>`<rect x="${x-9*s}" y="${y-9*s}" width="${18*s}" height="${18*s}" rx="${4*s}" fill="${c}" stroke="#3a2a4a" stroke-width="1.5" transform="rotate(45 ${x} ${y})"/>`};
function gTaki(){let tip='kolye',shape='daire',col=0;const L=[];const MAX=()=>tip==='kolye'?15:14;
 const pos=i=>{if(tip==='kolye'){const off=Math.floor((MAX()-L.length)/2),t=(i+off+.5)/MAX(),x0=50,x1=350,cx=200,cy=330;const x=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*x1,y=(1-t)*(1-t)*40+2*(1-t)*t*cy+t*t*40;return[x,y]}const a=i/Math.max(L.length,1)*2*Math.PI-Math.PI/2;return[200+105*Math.cos(a),165+105*Math.sin(a)]};
 const svg=()=>`<svg ${XMLNS} viewBox="0 0 400 320" class="takisvg"><rect width="400" height="320" rx="18" fill="#fff6fb"/>${tip==='kolye'?`<path d="M50 40Q200 330 350 40" fill="none" stroke="#c9a0dc" stroke-width="3"/><circle cx="50" cy="40" r="6" fill="#d9a520"/><circle cx="350" cy="40" r="6" fill="#d9a520"/>`:`<circle cx="200" cy="165" r="105" fill="none" stroke="#c9a0dc" stroke-width="3"/>`}${L.map((b,i)=>{const [x,y]=pos(i);return BEADS[b.s](BEADC[b.c],x,y,1.25)}).join('')}</svg>`;
 const draw=()=>{$('#tk').innerHTML=svg();$('#tn').textContent=`${L.length}/${MAX()} boncuk`};
 gshell('Takı Takma',`<div class="dress"><div class="stage"><div id="tk"></div><p class="muted center" id="tn"></p></div><div class="wpanel">
  <div class="gopt"><span>Ne yapalım?</span><div><button class="pill on" data-tip="kolye">Kolye</button><button class="pill" data-tip="bileklik">Bileklik</button></div></div>
  <div class="gopt"><span>Boncuk rengi</span><div class="cols">${BEADC.map((c,i)=>`<button class="sw${i===0?' on':''}" style="background:${c}" data-c="${i}"></button>`).join('')}</div></div>
  <div class="gopt"><span>Boncuğa dokun, ipe eklensin</span><div class="tray" id="tray"></div></div>
  <div class="acts"><button class="btn ghost" id="un">Geri al</button><button class="btn ghost" id="dz">Desen yap</button><button class="btn ghost" id="cl">Temizle</button><button class="btn" id="sv">Kaydet</button></div></div></div>`);
 const tray=()=>{$('#tray').innerHTML=Object.keys(BEADS).map(s=>`<button class="bead" data-s="${s}"><svg viewBox="0 0 40 40" width="44">${BEADS[s](BEADC[col],20,20,1.3)}</svg></button>`).join('');$$('.bead').forEach(b=>b.onclick=()=>{if(L.length>=MAX())return toast('İp doldu! Kaydetmeye ne dersin?');L.push({s:b.dataset.s,c:col});snd('balon');draw()})};
 $$('[data-tip]').forEach(b=>b.onclick=()=>{tip=b.dataset.tip;$$('[data-tip]').forEach(x=>x.classList.toggle('on',x===b));L.length=Math.min(L.length,MAX());draw()});
 $$('.wpanel .sw').forEach(b=>b.onclick=()=>{col=+b.dataset.c;$$('.wpanel .sw').forEach(x=>x.classList.toggle('on',x===b));tray()});
 $('#un').onclick=()=>{L.pop();draw()};$('#cl').onclick=()=>{L.length=0;draw()};
 $('#dz').onclick=()=>{const a={s:pickR(Object.keys(BEADS)),c:R(0,11)},b={s:pickR(Object.keys(BEADS)),c:R(0,11)},c={s:'inci',c:10};L.length=0;for(let i=0;i<MAX();i++)L.push([a,c,b,c][i%4]);draw()};
 $('#sv').onclick=()=>{if(L.length<3)return toast('Biraz daha boncuk ekle!');gsave(svg(),tip==='kolye'?'Kolyem':'Bilekliğim');gwin('taki','Takı Takma',(tip==='kolye'?'Kolyen':'Bilekliğin')+' galeriye kaydedildi!')};
 tray();draw()}

/* ================= 2. ARABA YARIŞI ================= */
function gAraba(){gshell('Araba Yarışı',`<div class="race"><div class="rhud"><span id="rs">★ 0</span><span id="rl">♥♥♥</span><span id="rb">En iyi: ${D.arabaBest||0}</span></div><canvas id="rc" width="360" height="560"></canvas>
 <div class="rctl"><button class="btn" id="rlft">◀ Sol</button><button class="btn" id="rgo">Başla</button><button class="btn" id="rrgt">Sağ ▶</button></div><p class="muted center">Yıldızları topla, konilere çarpma! Sağa sola kaydırarak ya da düğmelerle sür.</p></div>`);
 const cv=$('#rc'),cx=cv.getContext('2d'),W=360,H=560,LX=[70,180,290];let lane=1,px=180,obs=[],score=0,lives=3,spd=4,t=0,run=false,raf=0,inv=0;
 const car=(x,y,c,c2)=>{cx.fillStyle=c;rr(x-26,y-44,52,88,14);cx.fill();cx.fillStyle=c2;rr(x-20,y-28,40,30,8);cx.fill();cx.fillStyle='#333';[[-28,-26],[22,-26],[-28,18],[22,18]].forEach(([a,b])=>{cx.fillRect(x+a,y+b,6,18)});cx.fillStyle='#fff6c4';cx.fillRect(x-18,y-46,10,5);cx.fillRect(x+8,y-46,10,5)};
 const rr=(x,y,w,h,r)=>{cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()};
 const cone=(x,y)=>{cx.fillStyle='#f28c38';cx.beginPath();cx.moveTo(x,y-26);cx.lineTo(x+20,y+20);cx.lineTo(x-20,y+20);cx.closePath();cx.fill();cx.fillStyle='#fff';cx.fillRect(x-12,y-2,24,6)};
 const starD=(x,y)=>{cx.save();cx.translate(x,y);cx.fillStyle='#f6c344';cx.strokeStyle='#b07d10';cx.lineWidth=2;cx.fill(new Path2D(star(18,8)));cx.stroke(new Path2D(star(18,8)));cx.restore()};
 const frame=()=>{t++;cx.fillStyle='#7cc36e';cx.fillRect(0,0,W,H);cx.fillStyle='#5b5f6b';cx.fillRect(20,0,320,H);cx.fillStyle='#fff';for(let i=-1;i<12;i++){const y=(i*60+(t*spd)%60);cx.fillRect(123,y,6,34);cx.fillRect(233,y,6,34)}
  cx.fillStyle='#e8e8e8';cx.fillRect(20,0,6,H);cx.fillRect(334,0,6,H);
  if(run){if(t%Math.max(24,Math.round(70-spd*4))===0){const l=R(0,2),k=Math.random()<.4?'s':'o';obs.push({l,y:-40,k});if(Math.random()<.25)obs.push({l:(l+R(1,2))%3,y:-40,k:'s'})}
   spd=Math.min(11,4+score*.12);px+=(LX[lane]-px)*.3;
   for(const o of obs){o.y+=spd;const hit=Math.abs(o.y-(H-90))<50&&o.l===lane;if(hit&&!o.d){o.d=1;if(o.k==='s'){score++;snd('basari')}else if(!inv){lives--;inv=60;snd('korna');navigator.vibrate&&navigator.vibrate(120)}}}
   obs=obs.filter(o=>o.y<H+50&&!(o.d&&o.k==='s'));if(inv)inv--;
   $('#rs').textContent='★ '+score;$('#rl').textContent='♥'.repeat(Math.max(0,lives))+'♡'.repeat(3-Math.max(0,lives));if(lives<=0)return end()}
  for(const o of obs)o.k==='s'?starD(LX[o.l],o.y):cone(LX[o.l],o.y);if(!(inv&&t%8<4))car(px,H-90,'#ef6fa0','#f7a8c8');raf=requestAnimationFrame(frame)};
 const end=()=>{run=false;cancelAnimationFrame(raf);if(score>(D.arabaBest||0)){D.arabaBest=score;save()}$('#rb').textContent='En iyi: '+(D.arabaBest||0);
  cx.fillStyle='rgba(0,0,0,.55)';cx.fillRect(0,0,W,H);cx.fillStyle='#fff';cx.font='900 34px Nunito,sans-serif';cx.textAlign='center';cx.fillText('Bitti!',W/2,H/2-30);cx.font='800 24px Nunito,sans-serif';cx.fillText(score+' yıldız topladın',W/2,H/2+10);
  $('#rgo').textContent='Tekrar oyna';if(score>=5)gwin('araba','Araba Yarışı','Süper sürücü!');else toast('Bir daha dene, 5 yıldız toplarsan ödül var!')};
 const start=()=>{lane=1;px=180;obs=[];score=0;lives=3;spd=4;t=0;inv=0;run=true;$('#rgo').textContent='Durdur';cancelAnimationFrame(raf);frame()};
 const mv=d=>{lane=Math.max(0,Math.min(2,lane+d))};
 $('#rgo').onclick=()=>{if(run){run=false;$('#rgo').textContent='Devam';}else if(lives>0&&t>0&&$('#rgo').textContent==='Devam'){run=true;$('#rgo').textContent='Durdur'}else start()};
 $('#rlft').onclick=()=>mv(-1);$('#rrgt').onclick=()=>mv(1);
 let sx=null;cv.onpointerdown=e=>{sx=e.clientX};cv.onpointerup=e=>{if(sx===null)return;const dx=e.clientX-sx;if(Math.abs(dx)>25)mv(dx>0?1:-1);else{const r=cv.getBoundingClientRect();mv(e.clientX-r.left<r.width/2?-1:1)}sx=null};
 const kd=e=>{if(e.key==='ArrowLeft')mv(-1);if(e.key==='ArrowRight')mv(1)};addEventListener('keydown',kd);
 GSTOP=()=>{run=false;cancelAnimationFrame(raf);removeEventListener('keydown',kd)};frame()}

/* ================= 3. ZIT ANLAM KARTLARI ================= */
const ZIT=[['büyük','küçük'],['sıcak','soğuk'],['uzun','kısa'],['hızlı','yavaş'],['açık','kapalı'],['gece','gündüz'],['mutlu','üzgün'],['yaşlı','genç'],['ağır','hafif'],['dolu','boş'],['ileri','geri'],['yukarı','aşağı'],['temiz','kirli'],['kalın','ince'],['erken','geç'],['sessiz','gürültülü'],['iç','dış'],['az','çok'],['şişman','zayıf'],['ıslak','kuru'],['sert','yumuşak'],['zengin','fakir'],['güzel','çirkin'],['eski','yeni']];
function gZit(n){if(!n){gshell('Zıt Anlam Kartları',`<div class="empty"><p class="bubble big">Kartları çevir, <b>zıt anlamlı</b> iki kelimeyi eşleştir! Örneğin <b>büyük</b> ile <b>küçük</b>.</p><div class="acts center"><button class="btn" data-n="4">Kolay (4 çift)</button><button class="btn" data-n="6">Orta (6 çift)</button><button class="btn" data-n="8">Zor (8 çift)</button></div></div>`);$$('[data-n]').forEach(b=>b.onclick=()=>gZit(+b.dataset.n));return}
 const P=shuf(ZIT).slice(0,n),cards=shuf(P.flatMap((p,i)=>[{w:p[0],i},{w:p[1],i}]));let open=[],done=0,moves=0,lock=false;
 gshell('Zıt Anlam Kartları',`<p class="muted center">Hamle: <b id="zm">0</b> · Bulunan: <b id="zd">0</b>/${n}</p><div class="zgrid" style="--n:${n>6?4:n>4?4:4}">${cards.map((c,j)=>`<button class="zc" data-j="${j}"><span>${esc(c.w)}</span></button>`).join('')}</div><div id="zok"></div>`);
 $$('.zc').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,c=cards[j];if(lock||b.classList.contains('up')||b.classList.contains('ok'))return;b.classList.add('up');open.push([b,c]);
  if(open.length===2){moves++;$('#zm').textContent=moves;const [[b1,c1],[b2,c2]]=open;open=[];
   if(c1.i===c2.i){b1.classList.add('ok');b2.classList.add('ok');done++;$('#zd').textContent=done;snd('basari');$('#zok').innerHTML=`<p class="zpair">${esc(c1.w)} ↔ ${esc(c2.w)}</p>`;
    if(done===n){setTimeout(()=>{gwin('zit','Zıt Anlam',`Hepsini ${moves} hamlede buldun!`);$('#zok').innerHTML=`<div class="acts center"><button class="btn" id="zag">Tekrar oyna</button></div>`;$('#zag').onclick=()=>gZit(n)},400)}}
   else{lock=true;setTimeout(()=>{b1.classList.remove('up');b2.classList.remove('up');lock=false},950)}}})}

/* ================= 4 & 6. SAÇ YIKAMA / OTO YIKAMA ================= */
const TOOLS={su:['Su','#4a90e2','💧'],sampuan:['Şampuan','#ef6fa0','🧴'],kopuk:['Köpük','#c3a9ec','🫧'],firca:['Fırça','#f28c38','🧽'],havlu:['Havlu','#f6c344','🧺'],fon:['Fön','#8e6bbf','💨'],tarak:['Tarak','#4fb3a5','🪮'],parlat:['Parlat','#f6c344','✨']};
function gYika(tur){const sac=tur==='sac';
 const steps=sac?[['su','Önce saçını ıslatalım. Su ile saçları ovala.'],['sampuan','Şampuanı sür ve köpürt!'],['su','Şimdi köpükleri durulayalım.'],['havlu','Havluyla güzelce kurula.'],['fon','Fönle kurut.'],['tarak','Son olarak saçlarını tara.']]
  :[['su','Arabayı ıslatalım, su sık!'],['kopuk','Köpük sür.'],['firca','Fırçayla çamurları temizle.'],['su','Köpükleri durula.'],['havlu','Havluyla kurula.'],['parlat','Parlat! Pırıl pırıl olsun.']];
 let si=0,prog=0;const look=Object.assign({},D.look,{aks:'yok',fon:'oda'});
 const target=sac?`<svg ${XMLNS} viewBox="40 10 160 210" class="ytarget" id="ysv"><g>${dollSvg(look,look.face&&FACE,240).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g><g id="dirt"></g><g id="fx"></g></svg>`
  :`<svg ${XMLNS} viewBox="0 0 400 260" class="ytarget" id="ysv"><rect width="400" height="260" fill="#dff1ff"/><rect y="200" width="400" height="60" fill="#c9ccd3"/><g><rect x="40" y="110" width="320" height="80" rx="30" fill="#ef6fa0" stroke="#3a2a4a" stroke-width="3"/><path d="M100 110l40-50h120l40 50z" fill="#f7a8c8" stroke="#3a2a4a" stroke-width="3"/><path d="M150 66h48v40h-62zM210 66h48l26 40h-74z" fill="#bfe3f7"/><circle cx="110" cy="192" r="28" fill="#333"/><circle cx="110" cy="192" r="12" fill="#aaa"/><circle cx="290" cy="192" r="28" fill="#333"/><circle cx="290" cy="192" r="12" fill="#aaa"/><rect x="340" y="130" width="16" height="12" rx="3" fill="#fff3a0"/></g><g id="dirt"></g><g id="fx"></g></svg>`;
 gshell(sac?'Saç Yıkama':'Oto Yıkama',`<div class="yika"><div class="ystep"><b id="yt"></b><span class="bar"><i id="yp"></i></span></div><div class="ystage">${target}</div><div class="ytools" id="ytl"></div></div>`);
 const svg=$('#ysv'),fx=$('#fx'),dirt=$('#dirt'),vb=svg.viewBox.baseVal;const box=sac?[55,25,185,245]:[40,60,360,220];
 const dots=sac?[[85,70],[150,60],[120,40],[95,150],[160,170],[110,210],[150,110]]:[[80,140],[150,160],[220,130],[300,150],[180,95],[260,175],[120,120],[330,120]];
 dirt.innerHTML=dots.map(([x,y],i)=>sac?`<g class="d" data-x="${x}" data-y="${y}"><path d="M${x-6} ${y}q6-12 12 0q-6 8-12 0z" fill="#6b8e23"/><circle cx="${x+5}" cy="${y+6}" r="2.5" fill="#8a5a2b"/></g>`:`<ellipse class="d" data-x="${x}" data-y="${y}" cx="${x}" cy="${y}" rx="${R(14,24)}" ry="${R(9,14)}" fill="#8a5a2b" opacity=".85"/>`).join('');
 const show=()=>{const [k,txt]=steps[si];$('#yt').textContent=`${si+1}/${steps.length} · ${txt}`;$('#yp').style.width=prog+'%';
  $('#ytl').innerHTML=Object.entries(TOOLS).filter(([id])=>steps.some(s=>s[0]===id)).map(([id,[n,c,e]])=>`<button class="tool${id===k?' want':''}" data-t="${id}" style="--c:${c}"><span>${e}</span>${n}</button>`).join('');
  $$('.tool').forEach(b=>b.onclick=()=>{cur=b.dataset.t;$$('.tool').forEach(x=>x.classList.toggle('on',x===b))})};
 let cur=null,down=false,last=null;
 const pt=e=>{const m=svg.getScreenCTM();if(m){const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return[q.x,q.y]}const r=svg.getBoundingClientRect();return[vb.x+(e.clientX-r.left)/r.width*vb.width,vb.y+(e.clientY-r.top)/r.height*vb.height]};
 const add=(h)=>{fx.insertAdjacentHTML('beforeend',h);if(fx.children.length>160)fx.firstElementChild.remove()};
 const fxClear=sel=>{$$('#fx '+sel).forEach(e=>e.remove())};
 svg.onpointerdown=e=>{e.preventDefault();down=true;last=pt(e);svg.setPointerCapture&&svg.setPointerCapture(e.pointerId);if(!cur){toast('Önce aşağıdan bir araç seç!')}};
 svg.onpointerup=svg.onpointercancel=()=>{down=false};
 svg.onpointermove=e=>{if(!down||!cur)return;const p=pt(e);if(p[0]<box[0]||p[0]>box[2]||p[1]<box[1]||p[1]>box[3])return;const d=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;if(d<2)return;
  const [want]=steps[si];
  if(cur==='su')add(`<circle class="w" cx="${p[0]+R(-8,8)}" cy="${p[1]+R(-8,8)}" r="${R(2,4)}" fill="#4a90e2" opacity=".7"/>`);
  if(cur==='sampuan'||cur==='kopuk')add(`<circle class="f" cx="${p[0]+R(-10,10)}" cy="${p[1]+R(-10,10)}" r="${R(5,11)}" fill="#fff" stroke="#c3d9ee" stroke-width="1.5"/>`);
  if(cur==='fon'||cur==='parlat')add(`<path class="s" transform="translate(${p[0]+R(-12,12)} ${p[1]+R(-12,12)})" d="${star(6,2.5)}" fill="#fff3a0"/>`);
  if(cur!==want)return;
  if(cur==='firca'||(sac&&cur==='su'&&si===2))$$('#dirt .d').forEach(g=>{if(Math.hypot(+g.dataset.x-p[0],+g.dataset.y-p[1])<28){const o=(+g.getAttribute('opacity')||1)-.12;o<=.05?g.remove():g.setAttribute('opacity',o)}});
  if(sac&&si===2||!sac&&si===3)$$('#fx .f').forEach(f=>{if(Math.hypot(f.cx.baseVal.value-p[0],f.cy.baseVal.value-p[1])<26)f.remove()});
  if(cur==='havlu')$$('#fx .w').forEach(f=>{if(Math.hypot(f.cx.baseVal.value-p[0],f.cy.baseVal.value-p[1])<30)f.remove()});
  prog=Math.min(100,prog+d*.35);$('#yp').style.width=prog+'%';
  if(prog>=100){const extra=(sac&&si===2)||(!sac&&si===2);if(extra&&$$('#dirt .d').length){$$('#dirt .d').forEach(g=>g.remove())}
   if((!sac&&si===3)||(sac&&si===2))fxClear('.f');if(cur==='havlu')fxClear('.w');
   snd('basari');si++;prog=0;cur=null;down=false;
   if(si>=steps.length){fxClear('*');for(let i=0;i<14;i++)add(`<path transform="translate(${R(box[0],box[2])} ${R(box[1],box[3])})" d="${star(9,4)}" fill="#fff3a0" stroke="#f6c344"/>`);
    $('#yt').textContent=sac?'Saçların pırıl pırıl oldu!':'Araba tertemiz oldu!';$('#ytl').innerHTML=`<div class="acts center"><button class="btn" id="yag">Tekrar oyna</button></div>`;$('#yag').onclick=()=>gYika(tur);gwin(sac?'sacyika':'otoyika',sac?'Saç Yıkama':'Oto Yıkama',sac?'Harika bir kuaförsün!':'Usta yıkamacı!');return}
   toast('Aferin! Sıradaki adım');show()}};
 show()}

/* ================= 5. SAÇ BOYAMA ================= */
const HAIRP='M200 60C120 60 88 118 92 190C70 260 74 340 96 420C140 432 170 410 176 380C180 330 170 260 160 210C170 160 230 160 240 210C230 260 220 330 224 380C230 410 260 432 304 420C326 340 330 260 308 190C312 118 280 60 200 60Z';
const DYE=['#2b1d16','#5a3825','#c9933e','#f2d16b','#e5484d','#f28c38','#ef6fa0','#f7a8c8','#8e6bbf','#c3a9ec','#4a90e2','#9ed0f5','#4fb36b','#4fb3a5','#ffffff','#9aa1ab'];
function gSacBoya(){const BACK=`<rect width="400" height="460" fill="#fff6fb"/><path d="${HAIRP}" fill="#e9dcc9"/>`,FRONT=`<path d="M160 300Q200 330 240 300L250 460H150Z" fill="#c3a9ec"/><rect x="186" y="230" width="28" height="80" fill="#f6d2b8"/><ellipse cx="200" cy="170" rx="62" ry="74" fill="#f6d2b8" stroke="#3a2a4a" stroke-width="2"/><g fill="#3a2a4a"><ellipse cx="178" cy="172" rx="6" ry="8"/><ellipse cx="222" cy="172" rx="6" ry="8"/></g><path d="M186 200Q200 212 214 200" stroke="#3a2a4a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#f49ab8" opacity=".6"><ellipse cx="166" cy="192" rx="9" ry="5"/><ellipse cx="234" cy="192" rx="9" ry="5"/></g>`;
 gshell('Saç Boyama',`<div class="sbody"><div class="hairwrap"><svg ${XMLNS} viewBox="0 0 400 460">${BACK}</svg><canvas id="hc" width="800" height="920"></canvas><svg ${XMLNS} viewBox="0 0 400 460" class="hfront">${FRONT}</svg></div>
 <div class="tools"><div class="pal">${DYE.map((c,i)=>`<button class="sw${i===6?' on':''}" style="background:${c}" data-c="${c}"></button>`).join('')}</div>
 <div class="tbtns"><button class="tb sz" data-s="18">İnce</button><button class="tb sz on" data-s="40">Orta</button><button class="tb sz" data-s="80">Kalın</button><button class="tb" id="omb">Ombre</button><button class="tb" id="sim">Simli</button><button class="tb" id="yk">Yıka (sil)</button><button class="tb save" id="sv">Kaydet</button></div></div></div><p class="muted center">Saçın üzerine parmağınla boya. Ombre iki rengi birleştirir!</p>`);
 const cv=$('#hc'),cx=cv.getContext('2d'),S=2;let col='#ef6fa0',size=40,last=null,ombA=null;const clip=new Path2D(HAIRP);
 const withClip=f=>{cx.save();cx.scale(S,S);cx.clip(clip);f();cx.restore()};
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*400,(e.clientY-r.top)/r.height*460]};
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);last=pt(e);withClip(()=>{cx.fillStyle=col;cx.beginPath();cx.arc(last[0],last[1],size/2,0,7);cx.fill()})};
 cv.onpointermove=e=>{if(!last)return;const p=pt(e);withClip(()=>{cx.strokeStyle=col;cx.lineWidth=size;cx.lineCap='round';cx.beginPath();cx.moveTo(last[0],last[1]);cx.lineTo(p[0],p[1]);cx.stroke()});last=p};
 cv.onpointerup=cv.onpointercancel=()=>{last=null};
 $$('.pal .sw').forEach(b=>b.onclick=()=>{col=b.dataset.c;$$('.pal .sw').forEach(x=>x.classList.toggle('on',x===b))});
 $$('.sz').forEach(b=>b.onclick=()=>{size=+b.dataset.s;$$('.sz').forEach(x=>x.classList.toggle('on',x===b))});
 $('#omb').onclick=()=>{if(!ombA){ombA=col;toast('Şimdi ikinci rengi seç ve tekrar Ombre\'ye bas');return}withClip(()=>{const g=cx.createLinearGradient(0,60,0,430);g.addColorStop(0,ombA);g.addColorStop(1,col);cx.fillStyle=g;cx.fillRect(0,0,400,460)});ombA=null;snd('basari')};
 $('#sim').onclick=()=>{withClip(()=>{for(let i=0;i<140;i++){cx.fillStyle=pickR(['#fff','#fff3a0','#ffd6ec']);cx.globalAlpha=.85;cx.beginPath();cx.arc(R(90,310),R(60,430),R(1,3),0,7);cx.fill()}cx.globalAlpha=1})};
 $('#yk').onclick=()=>{cx.clearRect(0,0,800,920)};
 $('#sv').onclick=()=>{const d=cv.toDataURL('image/png');const s=`<svg ${XMLNS} viewBox="0 0 400 460">${BACK}<image href="${d}" x="0" y="0" width="400" height="460"/>${FRONT}</svg>`;gsave(s,'Saç modelim');gwin('sacboya','Saç Boyama','Yeni saç modelin galeriye kaydedildi!')}}

/* ================= 7. YAPBOZ ================= */
function svgToPng(svg,w,h){return new Promise((ok,no)=>{const s=svg.includes('xmlns=')?svg:svg.replace('<svg ','<svg '+XMLNS+' ');const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);
 const r=Math.max(w/im.width,h/im.height),iw=im.width*r,ih=im.height*r;x.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih);ok(c.toDataURL('image/jpeg',.88))};im.onerror=no;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)})}
function gYapboz(){const pics=[['Ben',()=>dollSvg(Object.assign({},D.look,{fon:'park'}),null,240)],['Kâbe',()=>scene('kabe')],['Kuş yuvası',()=>scene('kus')],['Hurmalık',()=>scene('hurma')],['Taif bağları',()=>scene('taif')],['Hediye',()=>giftSvg({shape:'kare',paper:2,pat:'kalp',rib:7,bow:'fiyonk',to:''},240)]];
 const mine=GAL.filter(g=>g.k==='img'||g.k==='raw').slice(0,6);
 gshell('Yapboz',`<p class="bubble big">Bir resim seç, sonra parçaları doğru yerlerine sürükle!</p><div class="gopt"><span>Zorluk</span><div><button class="pill on" data-n="3">Kolay (9 parça)</button><button class="pill" data-n="4">Orta (16)</button><button class="pill" data-n="5">Zor (25)</button></div></div>
 <div class="arts">${pics.map((p,i)=>`<button class="art yp" data-i="b${i}"><div class="ypth" id="th${i}"></div><b>${p[0]}</b></button>`).join('')}${mine.map((g,i)=>`<button class="art yp" data-i="g${i}"><div class="ypth">${g.k==='img'?`<img src="${g.d}" alt="">`:g.d}</div><b>${esc(g.n)}</b></button>`).join('')}</div>`);
 pics.forEach((p,i)=>{$('#th'+i).innerHTML=p[1]()});let n=3;
 $$('.pill[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;$$('.pill[data-n]').forEach(x=>x.classList.toggle('on',x===b))});
 $$('.yp').forEach(b=>b.onclick=async()=>{const id=b.dataset.i;let url;try{if(id[0]==='b')url=await svgToPng(pics[+id.slice(1)][1](),600,600);else{const g=mine[+id.slice(1)];url=g.k==='img'?await new Promise(ok=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');const r=Math.max(600/im.width,600/im.height);x.drawImage(im,(600-im.width*r)/2,(600-im.height*r)/2,im.width*r,im.height*r);ok(c.toDataURL('image/jpeg',.88))};im.src=g.d}):await svgToPng(g.d,600,600)}}catch(e){return toast('Bu resim açılamadı, başka birini seç')}yapbozOyna(url,n)})}
function yapbozOyna(url,n){const pieces=shuf([...Array(n*n).keys()]);let placed=0;
 gshell('Yapboz',`<div class="ypgame"><div class="ypboard" id="ypb" style="--n:${n}">${[...Array(n*n)].map((_,i)=>`<div class="ypcell" data-i="${i}"></div>`).join('')}</div><div class="yptray" id="ypt">${pieces.map(i=>`<div class="yppc" data-i="${i}" style="--n:${n};background-image:url(${url});background-position:${(i%n)/(n-1)*100}% ${Math.floor(i/n)/(n-1)*100}%"></div>`).join('')}</div>
 <div class="acts center"><button class="btn ghost" id="ypi">Resme bak</button><button class="btn ghost" id="ypn">Başka resim</button></div></div>`);
 $('#ypn').onclick=gYapboz;$('#ypi').onclick=()=>{modal(`<img class="big" src="${url}" alt=""><div class="acts"><button class="btn" id="mc">Tamam</button></div>`);$('#mc').onclick=closeModal};
 $$('.yppc').forEach(pc=>{let drag=null;
  pc.onpointerdown=e=>{if(pc.classList.contains('done'))return;e.preventDefault();const r=pc.getBoundingClientRect(),cell=$('.ypcell').getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top,w:cell.width,h:cell.height,id:e.pointerId};
   pc.classList.add('drag');pc.style.width=cell.width+'px';pc.style.height=cell.height+'px';pc.style.left=(e.clientX-cell.width/2)+'px';pc.style.top=(e.clientY-cell.height/2)+'px';pc.setPointerCapture(e.pointerId)};
  pc.onpointermove=e=>{if(!drag)return;pc.style.left=(e.clientX-drag.w/2)+'px';pc.style.top=(e.clientY-drag.h/2)+'px'};
  pc.onpointerup=pc.onpointercancel=e=>{if(!drag)return;drag=null;pc.classList.remove('drag');pc.style.left=pc.style.top=pc.style.width=pc.style.height='';
   const want=$(`.ypcell[data-i="${pc.dataset.i}"]`),r=want.getBoundingClientRect();
   if(e.clientX>r.left-10&&e.clientX<r.right+10&&e.clientY>r.top-10&&e.clientY<r.bottom+10){want.appendChild(pc);pc.classList.add('done');placed++;snd('basari');
    if(placed===n*n){$('#ypb').classList.add('full');gwin('yapboz','Yapboz','Yapbozu tamamladın!')}}else if(e.type==='pointerup'){const over=document.elementFromPoint(e.clientX,e.clientY);if(over&&over.closest&&over.closest('.ypcell'))toast('Burası değil, başka yere dene')}}})}

/* ================= 8. EV İNŞAAT ================= */
const EVC=['#f6c344','#f7a8c8','#9ed0f5','#c3a9ec','#9fd36b','#ffffff','#f28c38','#e5484d','#e8cfa6','#8e6bbf'];
const STK={agac:['Ağaç','<rect x="-6" y="0" width="12" height="40" fill="#8a5a2b"/><circle cy="-10" r="30" fill="#4fb36b"/><circle cx="-14" cy="0" r="18" fill="#5cc27a"/>'],cicek:['Çiçek','<path d="M0 0v26" stroke="#4fb36b" stroke-width="3"/>'+[0,72,144,216,288].map(a=>`<circle cx="${8*Math.cos(a*Math.PI/180)}" cy="${8*Math.sin(a*Math.PI/180)}" r="6" fill="#ef6fa0"/>`).join('')+'<circle r="4" fill="#f6c344"/>'],
 cit:['Çit',[0,14,28,42,56].map(x=>`<path d="M${x-28} 20V-6l6-8 6 8V20z" fill="#fff" stroke="#c9b79a"/>`).join('')+'<rect x="-30" y="0" width="70" height="5" fill="#e8dcc8"/>'],kedi:['Kedi','<ellipse cy="10" rx="18" ry="14" fill="#f28c38"/><circle cy="-10" r="12" fill="#f28c38"/><path d="M-10-16l2-12 8 8zM10-16l-2-12-8 8z" fill="#f28c38"/><circle cx="-4" cy="-11" r="2"/><circle cx="4" cy="-11" r="2"/><path d="M18 14q14-4 8-18" stroke="#f28c38" stroke-width="5" fill="none"/>'],
 kopek:['Köpek','<ellipse cy="10" rx="20" ry="13" fill="#c9933e"/><circle cx="-16" cy="-6" r="12" fill="#c9933e"/><ellipse cx="-24" cy="-4" rx="5" ry="10" fill="#8a5a2b"/><circle cx="-18" cy="-9" r="2"/>'],salincak:['Salıncak','<path d="M-34 30L-24-30H24L34 30" stroke="#8a5a2b" stroke-width="5" fill="none"/><path d="M-10-30V12M10-30V12" stroke="#666" stroke-width="2"/><rect x="-14" y="12" width="28" height="6" fill="#e5484d"/>'],
 havuz:['Havuz','<ellipse rx="44" ry="16" fill="#9ed0f5" stroke="#4a90e2" stroke-width="3"/><path d="M-20 0q5-4 10 0t10 0" stroke="#fff" stroke-width="2" fill="none"/>'],gunes:['Güneş','<circle r="20" fill="#f6c344"/>'+[...Array(8)].map((_,i)=>`<path d="M0-26v-10" stroke="#f6c344" stroke-width="4" transform="rotate(${i*45})"/>`).join('')],bulut:['Bulut','<path d="M-30 6q-10-18 10-20q8-16 26-6q20-4 20 14q10 12-6 14h-44q-14 0-6-2z" fill="#fff"/>'],kus:['Kuş','<path d="M-12 0q6-8 12 0q6-8 12 0" stroke="#3a2a4a" stroke-width="3" fill="none"/>']};
function gEv(){const E=D.ev||{kat:1,duvar:0,desen:'duz',cati:'ucgen',catiC:7,kapi:'yuvarlak',kapiC:9,pen:'kare',sticker:[]};D.ev=E;let tab='kat';
 const draw=()=>{const k=E.kat,fh=90,base=360,top=base-k*fh,w=200,x0=100,dc=EVC[E.duvar];
  const pat=E.desen==='tugla'?`<pattern id="tug" width="30" height="16" patternUnits="userSpaceOnUse"><rect width="30" height="16" fill="${dc}"/><path d="M0 8h30M15 0v8M0 8v8M30 8v8" stroke="#00000022" stroke-width="2"/></pattern>`:E.desen==='ahsap'?`<pattern id="tug" width="200" height="14" patternUnits="userSpaceOnUse"><rect width="200" height="14" fill="${dc}"/><path d="M0 13h200" stroke="#00000022" stroke-width="2"/></pattern>`:'';
  const wall=E.desen==='duz'?dc:'url(#tug)';
  const roof={ucgen:`<path d="M${x0-20} ${top}L${x0+w/2} ${top-80}L${x0+w+20} ${top}Z" fill="${EVC[E.catiC]}" stroke="#3a2a4a" stroke-width="3"/>`,duz:`<rect x="${x0-14}" y="${top-18}" width="${w+28}" height="20" fill="${EVC[E.catiC]}" stroke="#3a2a4a" stroke-width="3"/>`,kubbe:`<path d="M${x0} ${top}Q${x0+w/2} ${top-110} ${x0+w} ${top}Z" fill="${EVC[E.catiC]}" stroke="#3a2a4a" stroke-width="3"/>`,kule:`<path d="M${x0-20} ${top}L${x0+w/2} ${top-80}L${x0+w+20} ${top}Z" fill="${EVC[E.catiC]}" stroke="#3a2a4a" stroke-width="3"/><rect x="${x0+w-40}" y="${top-90}" width="22" height="50" fill="#c9b79a" stroke="#3a2a4a" stroke-width="2"/>`}[E.cati];
  const win=(x,y)=>({kare:`<rect x="${x}" y="${y}" width="36" height="34" fill="#bfe3f7" stroke="#fff" stroke-width="4"/><path d="M${x+18} ${y}v34M${x} ${y+17}h36" stroke="#fff" stroke-width="3"/>`,yuvarlak:`<circle cx="${x+18}" cy="${y+17}" r="18" fill="#bfe3f7" stroke="#fff" stroke-width="4"/>`,kemer:`<path d="M${x} ${y+34}V${y+16}a18 18 0 0 1 36 0V${y+34}Z" fill="#bfe3f7" stroke="#fff" stroke-width="4"/>`}[E.pen]+`<rect x="${x-2}" y="${y+34}" width="40" height="7" fill="#8a5a2b"/>`+[x+6,x+18,x+30].map(c=>`<circle cx="${c}" cy="${y+33}" r="4" fill="#ef6fa0"/>`).join(''));
  let wins='';for(let f=0;f<k;f++){const y=base-(f+1)*fh+22;wins+=f===0?win(x0+18,y)+win(x0+w-54,y):win(x0+18,y)+win(x0+82,y)+win(x0+w-54,y)}
  const door={yuvarlak:`<path d="M${x0+82} ${base}V${base-46}a18 18 0 0 1 36 0V${base}Z" fill="${EVC[E.kapiC]}" stroke="#3a2a4a" stroke-width="2"/>`,kare:`<rect x="${x0+82}" y="${base-62}" width="36" height="62" fill="${EVC[E.kapiC]}" stroke="#3a2a4a" stroke-width="2"/>`,cift:`<rect x="${x0+76}" y="${base-62}" width="48" height="62" fill="${EVC[E.kapiC]}" stroke="#3a2a4a" stroke-width="2"/><path d="M${x0+100} ${base-62}V${base}" stroke="#3a2a4a" stroke-width="2"/>`}[E.kapi]+`<circle cx="${x0+110}" cy="${base-30}" r="3" fill="#f6c344"/>`;
  return `<svg ${XMLNS} viewBox="0 0 400 420" id="evsv"><defs>${pat}</defs><rect width="400" height="420" fill="#cdeeff"/><rect y="360" width="400" height="60" fill="#8fd17a"/><path d="M180 420L190 360H210L220 420Z" fill="#e0c79a"/>${roof}<rect x="${x0}" y="${top}" width="${w}" height="${k*fh}" fill="${wall}" stroke="#3a2a4a" stroke-width="3"/>${[...Array(k-1)].map((_,i)=>`<path d="M${x0} ${base-(i+1)*fh}h${w}" stroke="#3a2a4a33" stroke-width="3"/>`).join('')}${wins}${door}
   <g id="stk">${E.sticker.map((s,i)=>`<g class="st" data-i="${i}" transform="translate(${s.x} ${s.y}) scale(${s.s||1})">${STK[s.k][1]}</g>`).join('')}</g></svg>`};
 const opts={kat:()=>`<div class="gopt"><span>Kaç katlı olsun?</span><div>${[1,2,3].map(k=>`<button class="pill${E.kat===k?' on':''}" data-set="kat" data-v="${k}">${k} katlı</button>`).join('')}</div></div>`,
  duvar:()=>`<div class="gopt"><span>Duvar rengi</span><div class="cols">${EVC.map((c,i)=>`<button class="sw${E.duvar===i?' on':''}" style="background:${c}" data-set="duvar" data-v="${i}"></button>`).join('')}</div></div><div class="gopt"><span>Duvar</span><div>${[['duz','Boya'],['tugla','Tuğla'],['ahsap','Ahşap']].map(([v,n])=>`<button class="pill${E.desen===v?' on':''}" data-set="desen" data-v="${v}">${n}</button>`).join('')}</div></div>`,
  cati:()=>`<div class="gopt"><span>Çatı</span><div>${[['ucgen','Üçgen'],['duz','Düz'],['kubbe','Kubbe'],['kule','Bacalı']].map(([v,n])=>`<button class="pill${E.cati===v?' on':''}" data-set="cati" data-v="${v}">${n}</button>`).join('')}</div></div><div class="gopt"><span>Çatı rengi</span><div class="cols">${EVC.map((c,i)=>`<button class="sw${E.catiC===i?' on':''}" style="background:${c}" data-set="catiC" data-v="${i}"></button>`).join('')}</div></div>`,
  kapi:()=>`<div class="gopt"><span>Kapı</span><div>${[['yuvarlak','Kemerli'],['kare','Düz'],['cift','Çift kanat']].map(([v,n])=>`<button class="pill${E.kapi===v?' on':''}" data-set="kapi" data-v="${v}">${n}</button>`).join('')}</div></div><div class="gopt"><span>Kapı rengi</span><div class="cols">${EVC.map((c,i)=>`<button class="sw${E.kapiC===i?' on':''}" style="background:${c}" data-set="kapiC" data-v="${i}"></button>`).join('')}</div></div><div class="gopt"><span>Pencereler</span><div>${[['kare','Kare'],['yuvarlak','Yuvarlak'],['kemer','Kemerli']].map(([v,n])=>`<button class="pill${E.pen===v?' on':''}" data-set="pen" data-v="${v}">${n}</button>`).join('')}</div></div>`,
  bahce:()=>`<div class="gopt"><span>Bahçeye ekle (sonra sürükleyip yerleştir)</span><div class="stks">${Object.entries(STK).map(([k,[n,g]])=>`<button class="stb" data-k="${k}"><svg viewBox="-45 -45 90 90" width="48">${g}</svg><small>${n}</small></button>`).join('')}</div></div><div class="acts"><button class="btn ghost sm" id="stdel">Son ekleneni sil</button></div>`};
 const render=()=>{$('#evw').innerHTML=draw();$('#evo').innerHTML=opts[tab]();
  $$('#evo [data-set]').forEach(b=>b.onclick=()=>{const k=b.dataset.set,v=b.dataset.v;E[k]=/^\d+$/.test(v)?+v:v;save();snd('kazma');render()});
  $$('.stb').forEach(b=>b.onclick=()=>{E.sticker.push({k:b.dataset.k,x:R(60,340),y:b.dataset.k==='gunes'||b.dataset.k==='bulut'||b.dataset.k==='kus'?R(40,90):R(370,400)});if(E.sticker.length>30)E.sticker.shift();save();snd('balon');render()});
  if($('#stdel'))$('#stdel').onclick=()=>{E.sticker.pop();save();render()};
  const sv=$('#evsv');$$('#stk .st').forEach(g=>{g.onpointerdown=e=>{e.preventDefault();const i=+g.dataset.i,r=sv.getBoundingClientRect();g.setPointerCapture(e.pointerId);
   g.onpointermove=ev=>{E.sticker[i].x=(ev.clientX-r.left)/r.width*400;E.sticker[i].y=(ev.clientY-r.top)/r.height*420;g.setAttribute('transform',`translate(${E.sticker[i].x} ${E.sticker[i].y})`)};
   g.onpointerup=()=>{g.onpointermove=null;save()}}})};
 gshell('Ev İnşaat',`<div class="dress"><div class="stage" id="evw"></div><div class="wpanel"><div class="tabs">${[['kat','Kat'],['duvar','Duvar'],['cati','Çatı'],['kapi','Kapı & Pencere'],['bahce','Bahçe']].map(([k,n])=>`<button class="tab${k===tab?' on':''}" data-tab="${k}">${n}</button>`).join('')}</div><div id="evo"></div>
 <div class="acts"><button class="btn ghost" id="evr">Yeni ev</button><button class="btn" id="evs">Kaydet</button></div></div></div>`);
 $$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;$$('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));render()});
 $('#evr').onclick=()=>{D.ev=null;gEv()};$('#evs').onclick=()=>{gsave(draw(),'Evim');gwin('ev','Ev İnşaat','Evin galeriye kaydedildi!')};render()}

/* ================= 9. SAÇ KESME (KUAFÖR) ================= */
const ISTEK=[['Omuz hizasında küt kesim istiyorum','omuz',300],['Kısacık saç olsun, kulak hizasında','kisa',225],['Kakülümü kaşlarımın üstünden kes, saçım uzun kalsın','kakul',142],['Uzun ve dalgalı saç istiyorum','dalga',0],['Hayal gücünü kullan, istediğin gibi olsun!','serbest',0]];
const HCOL=['#2b1d16','#5a3825','#8a5a2b','#c9933e','#f2d16b','#e5484d','#ef6fa0','#8e6bbf','#4a90e2'];
const TOKA={fiyonk:c=>`<path d="M-16-9L0 0L-16 9ZM16-9L0 0L16 9Z" fill="${c}" stroke="#3a2a4a" stroke-width="1.5"/><circle r="4" fill="${c}" stroke="#3a2a4a"/>`,yildiz:c=>`<path d="${star(12,5)}" fill="#f6c344" stroke="#b07d10" stroke-width="1.5"/>`,cicek:c=>[0,72,144,216,288].map(a=>`<circle cx="${8*Math.cos(a*Math.PI/180)}" cy="${8*Math.sin(a*Math.PI/180)}" r="6" fill="${c}" stroke="#3a2a4a" stroke-width="1"/>`).join('')+'<circle r="4" fill="#f6c344"/>'};
function gSacKes(){let hc=pickR(HCOL.slice(0,5)),tool=null,down=false,last=null,tokaTip='fiyonk',cutSnd=0,bitti=false;const ist=pickR(ISTEK);
 const B=[];for(let i=0;i<34;i++){const left=i<17,k=(left?i:i-17)/16,a=(left?180+k*66:360-k*66)*Math.PI/180;const s={x:200+80*Math.cos(a),y:150+84*Math.sin(a),d:left?-1:1,curl:0,ph:i*1.7};s.len=432-s.y+R(-6,6);s.max=445-s.y;B.push(s)}
 const F=[];for(let i=0;i<10;i++)F.push({x:146+i*12,y:90+Math.abs(i-4.5)*3,len:60+R(-3,3),max:105,curl:0,ph:i,front:1});
 const clips=[];
 const pts=s=>{const P=[];for(let t=0;t<=s.len;t+=6){const y=s.y+t;let x=s.front?s.x+(s.x-200)*.12*t/60:s.x+s.d*(14*Math.min(1,t/50)+t*.07);x+=s.curl*9*Math.sin(t/13+s.ph);P.push([x,y])}return P};
 const pth=P=>'M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
 const inFace=(x,y)=>((x-200)/60)**2+((y-170)/72)**2<1;
 const strand=(s,w)=>{const d=pth(pts(s));return `<path d="${d}" stroke="${hc}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#000" stroke-opacity=".18" stroke-width="1.6" fill="none"/>`};
 const guide=()=>{if(!ist[2]||bitti)return'';const y=ist[2];return `<line x1="40" x2="360" y1="${y}" y2="${y}" stroke="#ef6fa0" stroke-width="2.5" stroke-dasharray="8 7"/><text x="356" y="${y-6}" text-anchor="end" font-size="13" font-weight="800" fill="#ef6fa0">${ist[1]==='kakul'?'kakül buraya kadar':'buraya kadar'}</text>`};
 const scene=(g=true)=>`<rect width="400" height="460" fill="#fff6fb"/><rect y="0" width="400" height="40" fill="#f3e9fb"/><path d="M150 296Q200 326 250 296L268 460H132Z" fill="#c3a9ec"/>
  <ellipse cx="200" cy="150" rx="84" ry="88" fill="${hc}"/>${B.map(s=>strand(s,12)).join('')}
  <rect x="186" y="230" width="28" height="74" fill="#f6d2b8"/><ellipse cx="200" cy="170" rx="62" ry="74" fill="#f6d2b8" stroke="#3a2a4a" stroke-width="2"/>
  <g fill="#3a2a4a"><ellipse cx="178" cy="174" rx="6" ry="8"/><ellipse cx="222" cy="174" rx="6" ry="8"/></g><path d="M170 158q8-5 16 0M214 158q8-5 16 0" stroke="#3a2a4a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M186 204Q200 216 214 204" stroke="#3a2a4a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#f49ab8" opacity=".6"><ellipse cx="166" cy="194" rx="9" ry="5"/><ellipse cx="234" cy="194" rx="9" ry="5"/></g>
  ${F.map(s=>strand(s,11)).join('')}${clips.map(c=>`<g transform="translate(${c.x} ${c.y}) rotate(${c.r})">${TOKA[c.t](c.c)}</g>`).join('')}${g?guide():''}`;
 const tools=[['makas','Makas','#e5484d','✂️'],['uzat','Uzat','#4fb36b','🌱'],['masa','Maşa','#f28c38','〰️'],['tarak','Düzleştir','#4a90e2','🪮'],['toka','Toka','#ef6fa0','🎀'],['boya','Renk','#8e6bbf','🎨']];
 gshell('Saç Kesme',`<div class="yika"><div class="ystep"><b id="yt">👩 Müşteri: “${ist[0]}”</b></div><div class="ystage"><svg ${XMLNS} viewBox="0 0 400 460" class="ytarget" id="ksv"></svg></div>
  <div class="ytools" id="ktl">${tools.map(([id,n,c,e])=>`<button class="tool" data-t="${id}" style="--c:${c}"><span>${e}</span>${n}</button>`).join('')}</div><div id="kex"></div>
  <div class="acts center"><button class="btn ghost" id="kyeni">Yeni müşteri</button><button class="btn" id="kbit">Bitti! Müşteriye göster</button></div></div>`);
 const svg=$('#ksv'),vb=svg.viewBox.baseVal;let raf=0;const draw=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;svg.innerHTML=scene()})};draw();
 const extra=()=>{$('#kex').innerHTML=tool==='toka'?`<div class="acts center">${Object.keys(TOKA).map(t=>`<button class="pill${t===tokaTip?' on':''}" data-tk="${t}">${{fiyonk:'Fiyonk',yildiz:'Yıldız',cicek:'Çiçek'}[t]}</button>`).join('')}</div><p class="muted center">Saçın üstüne dokun, toka takılsın.</p>`
  :tool==='boya'?`<div class="pal" style="margin-bottom:8px">${HCOL.map(c=>`<button class="sw${c===hc?' on':''}" style="background:${c}" data-hc="${c}"></button>`).join('')}</div>`
  :tool?`<p class="muted center">${{makas:'Parmağını saçın üzerinde gezdir, dokunduğun yerden kesilir.',uzat:'Saçın üzerinde gezdir, saç uzasın.',masa:'Saçın üzerinde gezdir, dalgalı olsun.',tarak:'Saçın üzerinde gezdir, düz olsun.'}[tool]}</p>`:'';
  $$('[data-tk]').forEach(b=>b.onclick=()=>{tokaTip=b.dataset.tk;extra()});$$('[data-hc]').forEach(b=>b.onclick=()=>{hc=b.dataset.hc;draw();extra()})};
 $$('#ktl .tool').forEach(b=>b.onclick=()=>{tool=b.dataset.t;$$('#ktl .tool').forEach(x=>x.classList.toggle('on',x===b));extra()});
 const pt=e=>{const m=svg.getScreenCTM();if(m){const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return[q.x,q.y]}const r=svg.getBoundingClientRect();return[vb.x+(e.clientX-r.left)/r.width*vb.width,vb.y+(e.clientY-r.top)/r.height*vb.height]};
 const near=(s,p,rad)=>pts(s).findIndex(([x,y],j)=>j>=2&&Math.hypot(x-p[0],y-p[1])<rad&&(s.front||!inFace(x,y)));
 const fall=(P)=>{if(P.length<2)return;const g=document.createElementNS('http://www.w3.org/2000/svg','path');g.setAttribute('d',pth(P));g.setAttribute('stroke',hc);g.setAttribute('stroke-width','10');g.setAttribute('fill','none');g.setAttribute('stroke-linecap','round');g.setAttribute('class','fallp');svg.appendChild(g);setTimeout(()=>g.remove(),1000)};
 const act=p=>{const all=[...B,...F];
  if(tool==='makas'){for(const s of all){const j=near(s,p,10);if(j>0){const P=pts(s);s.len=Math.max(12,j*6);fall(P.slice(j));if(Date.now()-cutSnd>250){cutSnd=Date.now();snd('balon')}}}}
  else if(tool==='uzat'){for(const s of all)if(near(s,p,24)>=0||Math.hypot(pts(s).slice(-1)[0][0]-p[0],pts(s).slice(-1)[0][1]-p[1])<26)s.len=Math.min(s.max,s.len+5)}
  else if(tool==='masa'||tool==='tarak'){for(const s of all)if(near(s,p,24)>=0)s.curl=Math.max(0,Math.min(1,s.curl+(tool==='masa'?.12:-.12)))}
  draw()};
 svg.onpointerdown=e=>{e.preventDefault();if(bitti)return;const p=pt(e);if(!tool)return toast('Önce aşağıdan bir araç seç!');
  if(tool==='toka'){if(clips.length>=8)return toast('Bu kadar toka yeter 🙂');clips.push({t:tokaTip,x:p[0],y:p[1],r:R(-20,20),c:pickR(['#ef6fa0','#8e6bbf','#4fb3a5','#f28c38','#ffffff'])});snd('balon');draw();return}
  if(tool==='boya')return;down=true;last=p;svg.setPointerCapture&&svg.setPointerCapture(e.pointerId);act(p)};
 svg.onpointermove=e=>{if(!down)return;const p=pt(e);if(Math.hypot(p[0]-last[0],p[1]-last[1])<3)return;
  const n=Math.ceil(Math.hypot(p[0]-last[0],p[1]-last[1])/8);for(let k=1;k<=n;k++)act([last[0]+(p[0]-last[0])*k/n,last[1]+(p[1]-last[1])*k/n]);last=p};
 svg.onpointerup=svg.onpointercancel=()=>{down=false};
 GSTOP=()=>{cancelAnimationFrame(raf)};
 $('#kyeni').onclick=gSacKes;
 $('#kbit').onclick=()=>{const ends=B.map(s=>s.y+s.len),fr=f=>B.filter(f).length/B.length,avg=ends.reduce((a,b)=>a+b,0)/ends.length;let ok=true,ipucu='';
  if(ist[1]==='omuz'){ok=fr(s=>{const e=s.y+s.len;return e>=265&&e<=335})>=.75;ipucu='Saçın ucları çizginin hizasında olmalı. Uzun kalan yerleri kes, çok kısalan yerleri 🌱 ile uzat.'}
  if(ist[1]==='kisa'){ok=fr(s=>s.y+s.len<=245)>=.8;ipucu='Saçlar çizgiye kadar kısalmalı. Makasla biraz daha kes.'}
  if(ist[1]==='kakul'){ok=F.filter(s=>s.y+s.len<=150).length>=8&&avg>=350;ipucu=avg<350?'Uzun saçlar fazla kısaldı, 🌱 ile uzat.':'Kakülü çizginin hizasından kes.'}
  if(ist[1]==='dalga'){ok=fr(s=>s.curl>=.5)>=.7&&avg>=340;ipucu=avg<340?'Saç uzun olmalı, 🌱 ile uzat.':'Maşa ile bütün saçı dalgalı yap.'}
  if(!ok){toast('Müşteri: “Hmm, tam istediğim gibi değil.” '+ipucu);return}
  bitti=true;draw();gsave(`<svg ${XMLNS} viewBox="0 0 400 460">${scene(false)}</svg>`,'Kuaför: '+ist[0].slice(0,24));
  $('#yt').textContent='😍 Müşteri: “Çok beğendim, teşekkürler!” Fotoğraf galeriye kaydedildi.';gwin('sackes','Saç Kesme','Süper kuaförsün!')}}

/* ================= 10. YEMEK YAPMA ================= */
const MALZ={un:['Un','🌾','#f5efe0'],su:['Su','💧','#9ed0f5'],maya:['Maya','🫙','#e8d6a8'],tuz:['Tuz','🧂','#ffffff'],yumurta:['Yumurta','🥚','#f6c344'],seker:['Şeker','🍬','#fdfdfd'],sut:['Süt','🥛','#fffaf0'],kakao:['Kakao','🍫','#6b3e26'],tereyag:['Tereyağı','🧈','#f9e07f'],ketcap:['Ketçap','🍅','#e5484d'],sogan:['Soğan','🧅','#e9d3f0'],biber:['Pul biber','🌶️','#c0392b']};
const TOP={peynir:['Peynir',(x,y,r)=>`<rect x="${x-9}" y="${y-5}" width="18" height="10" rx="3" fill="#f9d65c" stroke="#d9a520" transform="rotate(${r} ${x} ${y})"/>`],
 domates:['Domates',(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="#e5484d" stroke="#a52a24"/><circle cx="${x}" cy="${y}" r="6" fill="#f2807a"/>`],
 mantar:['Mantar',(x,y)=>`<path d="M${x-11} ${y}a11 9 0 0 1 22 0z" fill="#c9a27a" stroke="#7a5a3a"/><rect x="${x-4}" y="${y}" width="8" height="9" rx="2" fill="#f1e3c8" stroke="#7a5a3a"/>`],
 zeytin:['Zeytin',(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#2b2b2b" stroke-width="5"/>`],
 biber:['Biber',(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#4fb36b" stroke-width="4"/>`],
 misir:['Mısır',(x,y)=>`<g fill="#f6c344" stroke="#c99a10"><circle cx="${x}" cy="${y}" r="4"/><circle cx="${x+7}" cy="${y+3}" r="4"/><circle cx="${x-5}" cy="${y+5}" r="4"/></g>`],
 sucuk:['Sucuk',(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="#a8322d" stroke="#6e1c18"/><g fill="#f3c6a8"><circle cx="${x-3}" cy="${y-3}" r="1.6"/><circle cx="${x+4}" cy="${y+1}" r="1.6"/><circle cx="${x-1}" cy="${y+5}" r="1.6"/></g>`],
 cilek:['Çilek',(x,y)=>`<path d="M${x} ${y+12}C${x-14} ${y+2} ${x-12} ${y-8} ${x} ${y-6}C${x+12} ${y-8} ${x+14} ${y+2} ${x} ${y+12}Z" fill="#e5484d"/><path d="M${x-6} ${y-7}l6 4l6-4l-6-3z" fill="#4fb36b"/>`],
 mum:['Mum',(x,y)=>`<rect x="${x-4}" y="${y-26}" width="8" height="26" rx="2" fill="#9ed0f5" stroke="#4a90e2"/><path d="M${x} ${y-38}q6 7 0 11q-6-4 0-11z" fill="#f6c344" stroke="#f28c38"/>`],
 serpme:['Renkli şeker',(x,y)=>[...Array(6)].map((_,i)=>`<rect x="${x+R(-12,12)}" y="${y+R(-9,9)}" width="7" height="3" rx="1.5" fill="${pickR(['#ef6fa0','#4a90e2','#f6c344','#4fb36b','#8e6bbf'])}" transform="rotate(${R(0,180)} ${x} ${y})"/>`).join('')],
 kiraz:['Kiraz',(x,y)=>`<path d="M${x} ${y-6}q4-12 10-14" stroke="#4fb36b" stroke-width="2" fill="none"/><circle cx="${x}" cy="${y}" r="7" fill="#c0392b"/><circle cx="${x-2}" cy="${y-2}" r="2" fill="#fff" opacity=".6"/>`],
 damla:['Damla çikolata',(x,y)=>`<g fill="#5a3825"><path d="M${x} ${y-6}l5 8h-10z"/><path d="M${x+10} ${y}l5 8h-10z"/><path d="M${x-8} ${y+3}l5 8h-10z"/></g>`],
 yildizs:['Yıldız',(x,y)=>`<path transform="translate(${x} ${y})" d="${star(10,4.5)}" fill="#f6c344" stroke="#b07d10"/>`],
 kremak:['Krema kalp',(x,y)=>`<path transform="translate(${x} ${y}) scale(.3)" d="M0 36C-48 6-44-36-20-36C-8-36 0-26 0-18C0-26 8-36 20-36C44-36 48 6 0 36Z" fill="#f7a8c8" stroke="#ef6fa0" stroke-width="4"/>`],
 yogurt:['Yoğurt',(x,y)=>`<path d="M${x-14} ${y}q2-12 14-10q12-2 14 10q-4 8-14 6q-10 2-14-6z" fill="#ffffff" stroke="#dfe6ee"/>`],
 bal:['Bal',(x,y)=>`<path d="M${x-12} ${y}q12-8 24 0q-3 9-6 4q-3 8-6 0q-4 7-6 0q-3 5-6-4z" fill="#f2b632" opacity=".9"/>`],
 nane:['Nane',(x,y,r)=>`<path transform="rotate(${r} ${x} ${y})" d="M${x-10} ${y}q10-12 20 0q-10 12-20 0z" fill="#4fb36b" stroke="#2e7d32"/>`]};
const KALIP={kalp:(x,y,c,s)=>`<path transform="translate(${x} ${y}) scale(.55)" d="M0 36C-48 6-44-36-20-36C-8-36 0-26 0-18C0-26 8-36 20-36C44-36 48 6 0 36Z" fill="${c}" stroke="${s}" stroke-width="5"/>`,
 yildiz:(x,y,c,s)=>`<path transform="translate(${x} ${y})" d="${star(24,11)}" fill="${c}" stroke="${s}" stroke-width="3"/>`,daire:(x,y,c,s)=>`<circle cx="${x}" cy="${y}" r="20" fill="${c}" stroke="${s}" stroke-width="3"/>`,
 cicek:(x,y,c,s)=>`<g transform="translate(${x} ${y})">${[0,60,120,180,240,300].map(a=>`<circle cx="${12*Math.cos(a*Math.PI/180)}" cy="${12*Math.sin(a*Math.PI/180)}" r="10" fill="${c}" stroke="${s}" stroke-width="2.5"/>`).join('')}<circle r="12" fill="${c}"/></g>`};
const MEYVE={elma:['Elma','#e5484d','#fff3d6',(x,y)=>`<circle cx="${x}" cy="${y}" r="34" fill="#e5484d" stroke="#a52a24" stroke-width="2"/><path d="M${x} ${y-32}q2-12 10-14" stroke="#6b3e26" stroke-width="4" fill="none"/><path d="M${x+4} ${y-38}q12-10 20 0q-10 8-20 0z" fill="#4fb36b"/>`],
 muz:['Muz','#f6d84c','#fff6c8',(x,y)=>`<path d="M${x-40} ${y-14}Q${x} ${y+40} ${x+40} ${y-14}Q${x} ${y+18} ${x-40} ${y-14}Z" fill="#f6d84c" stroke="#b8961a" stroke-width="2"/>`],
 cilek:['Çilek','#e5484d','#f7a8a8',(x,y)=>`<path d="M${x} ${y+34}C${x-40} ${y+6} ${x-34} ${y-24} ${x} ${y-18}C${x+34} ${y-24} ${x+40} ${y+6} ${x} ${y+34}Z" fill="#e5484d" stroke="#a52a24" stroke-width="2"/><path d="M${x-16} ${y-20}l16 8l16-8l-16-8z" fill="#4fb36b"/>`],
 portakal:['Portakal','#f28c38','#f8b26a',(x,y)=>`<circle cx="${x}" cy="${y}" r="34" fill="#f28c38" stroke="#c0661a" stroke-width="2"/><circle cx="${x+8}" cy="${y-10}" r="3" fill="#f8b26a"/><path d="M${x} ${y-34}l4-6" stroke="#4fb36b" stroke-width="4"/>`],
 kivi:['Kivi','#7cc242','#a8db6e',(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="36" ry="28" fill="#8a6a3e" stroke="#5a4020" stroke-width="2"/>`],
 uzum:['Üzüm','#8e6bbf','#b79be0',(x,y)=>[[0,-20],[-12,-8],[12,-8],[-6,6],[6,6],[0,20],[-18,8],[18,8]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="10" fill="#8e6bbf" stroke="#5e3f8f"/>`).join('')]};
const TARIF={
 pizza:{n:'Pizza',renk:'#f1e3c2',steps:[{t:'ekle',need:['un','su','maya','tuz'],yanlis:['kakao','seker'],msg:'Hamur için gereken malzemeleri kaseye ekle. Dikkat, iki tanesi pizzaya olmaz!'},
  {t:'ovala',k:'karistir',msg:'Parmağını kasede gezdirerek hamuru yoğur'},{t:'ovala',k:'ac',msg:'Hamuru oklavayla aç: hamurun üstünde parmağını gezdir'},
  {t:'ovala',k:'sos',msg:'Domates sosunu hamurun üstüne sür'},{t:'yerles',k:'pizza',items:['peynir','domates','mantar','zeytin','biber','misir','sucuk'],msg:'Bir malzeme seç, pizzaya dokunarak koy',min:10},
  {t:'firin',msg:'Pizzayı fırına koy!'},{t:'kes',n:4,msg:'Pizzayı dilimle: pizzanın bir ucundan öbür ucuna çizgi çek (4 kez)'}]},
 kek:{n:'Kek',renk:'#8a5a3c',steps:[{t:'ekle',need:['yumurta','seker','un','sut','kakao'],yanlis:['tuz','sogan'],msg:'Kakaolu kek için malzemeleri kaseye ekle. Dikkat, iki tanesi keke olmaz!'},
  {t:'ovala',k:'karistir',msg:'Çırpma teliyle karıştır: parmağını kasede gezdir'},{t:'dokun',k:'dok',msg:'Kek harcını kalıba dök',btn:'🫗 Kalıba dök'},
  {t:'firin',msg:'Fırına koy, kek kabarsın!'},{t:'ovala',k:'krema',msg:'Krema rengini seç ve kekin üstüne sür'},
  {t:'yerles',k:'kek',items:['cilek','kiraz','serpme','yildizs','damla','mum'],msg:'Kekini süsle!',min:6}]},
 kurabiye:{n:'Kurabiye',renk:'#f0d9a8',steps:[{t:'ekle',need:['un','tereyag','seker','yumurta'],yanlis:['ketcap','biber'],msg:'Kurabiye malzemelerini ekle. Dikkat, iki tanesi kurabiyeye olmaz!'},
  {t:'ovala',k:'karistir',msg:'Hamuru yoğur: parmağını kasede gezdir'},{t:'ovala',k:'ac',msg:'Hamuru oklavayla aç'},
  {t:'yerles',k:'kalip',items:['kalp','yildiz','daire','cicek'],msg:'Bir kalıp seç, hamura dokunarak kurabiye kes',min:6},
  {t:'firin',msg:'Kurabiyeleri fırına koy'},{t:'yerles',k:'kurabiye',items:['serpme','damla','kremak','yildizs'],msg:'Kurabiyelerin üstünü süsle',min:6}]},
 salata:{n:'Meyve Salatası',renk:'#fff',steps:[{t:'meyve',n:4,msg:'Bir meyve seç, üstünde çizgi çekerek doğra (4 farklı meyve)'},
  {t:'yerles',k:'salata',items:['yogurt','bal','nane','cilek'],msg:'Yoğurt, bal ve nane ile süsle',min:4}]}};
const TICON={pizza:'<circle cx="50" cy="48" r="34" fill="#e3a85c"/><circle cx="50" cy="48" r="27" fill="#d93b2b"/><circle cx="40" cy="40" r="6" fill="#f9d65c"/><circle cx="60" cy="52" r="6" fill="#f9d65c"/><circle cx="48" cy="60" r="5" fill="#2b2b2b"/><circle cx="58" cy="36" r="5" fill="#4fb36b"/>',
 kek:'<rect x="22" y="40" width="56" height="34" rx="4" fill="#8a5a3c"/><ellipse cx="50" cy="40" rx="28" ry="8" fill="#f7a8c8"/><rect x="47" y="18" width="6" height="18" fill="#9ed0f5"/><path d="M50 8q5 6 0 9q-5-3 0-9z" fill="#f6c344"/>',
 kurabiye:'<circle cx="38" cy="50" r="20" fill="#d9a35a"/><path transform="translate(64 44)" d="'+'M0 -20L5 -6L20 -6L8 3L12 18L0 9L-12 18L-8 3L-20 -6L-5 -6Z'+'" fill="#d9a35a"/><circle cx="34" cy="46" r="3" fill="#5a3825"/><circle cx="42" cy="56" r="3" fill="#5a3825"/>',
 salata:'<path d="M18 46Q20 82 50 82Q80 82 82 46Z" fill="#9ed0f5"/><circle cx="36" cy="42" r="9" fill="#e5484d"/><circle cx="52" cy="38" r="9" fill="#f28c38"/><circle cx="66" cy="44" r="8" fill="#7cc242"/><circle cx="46" cy="48" r="7" fill="#8e6bbf"/>'};
function gYemek(r){if(!r){gshell('Yemek Yapma',`<div class="empty"><p class="bubble big">Bugün ne pişirelim, şef ${(window.PROFIL&&PROFIL.ad)||'Asel'}? 👩‍🍳</p><div class="rooms oyunlar">${Object.entries(TARIF).map(([id,t])=>`<button class="room oy" data-r="${id}" style="--c:#f28c38"><svg viewBox="0 0 100 90" width="90">${TICON[id]}</svg><b>${t.n}</b></button>`).join('')}</div></div>`);$$('[data-r]').forEach(b=>b.onclick=()=>gYemek(b.dataset.r));return}
 const T=TARIF[r],SK=T.steps;let si=0,firin=false,secili=null;
 const st={added:[],mix:0,roll:0,sos:[],krema:[],kremaC:'#f7a8c8',tops:[],cookies:[],baked:0,cuts:[],meyve:[],cur:null,curCuts:[],par:[]};
 const past=k=>{const i=SK.findIndex(s=>s.k===k||s.t===k);return i>=0&&si>i};
 const pr=()=>55+75*Math.min(1,st.roll);
 const bowl=()=>`<ellipse cx="200" cy="150" rx="135" ry="42" fill="#7fb8dd"/><ellipse cx="200" cy="152" rx="122" ry="34" fill="#e3f1fb"/>${st.mix>0?`<ellipse cx="200" cy="156" rx="112" ry="27" fill="${T.renk}" opacity="${Math.min(1,st.mix*1.3)}"/>`:''}
  ${st.added.map(a=>`<ellipse cx="${a.x}" cy="${a.y}" rx="${a.rx}" ry="${a.rx*.5}" fill="${MALZ[a.id][2]}" stroke="#0002" opacity="${Math.max(0,1-st.mix*1.4)}"/>`).join('')}
  ${st.mix>0&&st.mix<1?[0,1,2].map(k=>`<path d="M${150+k*20} 156q${30-k*10} ${-14+28*Math.sin(st.mix*25+k)} ${60-k*20} 0" fill="none" stroke="#0003" stroke-width="3"/>`).join(''):''}
  <path d="M65 152Q75 270 200 272Q325 270 335 152Q300 190 200 192Q100 190 65 152Z" fill="#9ed0f5" stroke="#3a2a4a" stroke-width="3"/>`;
 const food=()=>{let s='';
  if(r==='pizza'){if(!past('karistir'))return bowl();const R0=pr();s+=`<defs><clipPath id="pzc"><circle cx="200" cy="150" r="${R0-9}"/></clipPath><clipPath id="pzo"><circle cx="200" cy="150" r="${R0}"/></clipPath></defs><circle cx="200" cy="150" r="${R0}" fill="${st.baked>.5?'#e3a85c':'#f3dfb5'}" stroke="${st.baked>.5?'#b87a35':'#d9b57a'}" stroke-width="5"/>
   <g clip-path="url(#pzc)">${st.sos.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="${st.baked>.5?'#c0392b':'#d93b2b'}"/>`).join('')}</g>${st.tops.map(t=>TOP[t.id][1](t.x,t.y,t.r)).join('')}
   <g clip-path="url(#pzo)">${st.cuts.map(c=>`<line x1="${c[0]}" y1="${c[1]}" x2="${c[2]}" y2="${c[3]}" stroke="#7a4a1a" stroke-width="3" stroke-dasharray="1 0"/>`).join('')}</g>`}
  if(r==='kek'){if(!past('dok'))return bowl();
   if(!past('firin')){const h=35+55*st.baked;return s+`<rect x="100" y="${210-h}" width="200" height="${h}" rx="8" fill="${st.baked>.5?'#7a4a2c':'#8a5a3c'}"/><path d="M90 120V215Q90 230 105 230H295Q310 230 310 215V120" fill="none" stroke="#9aa1ab" stroke-width="8"/>`}
   s+=`<defs><clipPath id="kkc"><ellipse cx="200" cy="112" rx="95" ry="26"/><rect x="105" y="112" width="190" height="22"/></clipPath></defs><ellipse cx="200" cy="232" rx="140" ry="20" fill="#e3f1fb" stroke="#9ed0f5" stroke-width="3"/><rect x="105" y="112" width="190" height="110" fill="#7a4a2c"/><ellipse cx="200" cy="222" rx="95" ry="14" fill="#6b3e26"/><ellipse cx="200" cy="112" rx="95" ry="26" fill="#8a5a3c"/>
   <g clip-path="url(#kkc)">${st.krema.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="${st.kremaC}"/>`).join('')}</g>${st.tops.map(t=>TOP[t.id][1](t.x,t.y,t.r)).join('')}`;return s}
  if(r==='kurabiye'){if(!past('karistir'))return bowl();const w=120+170*Math.min(1,st.roll),h=80+90*Math.min(1,st.roll);
   if(!past('firin'))return s+`<rect x="${200-w/2}" y="${150-h/2}" width="${w}" height="${h}" rx="26" fill="#f0d9a8" stroke="#d9b57a" stroke-width="3"/>${st.cookies.map(c=>KALIP[c.t](c.x,c.y,st.baked>.5?'#d9a35a':'#f3dfb5','#b8864a')).join('')}`;
   return s+`<rect x="40" y="50" width="320" height="200" rx="14" fill="#b9bec7" stroke="#8a919b" stroke-width="4"/>${st.cookies.map(c=>KALIP[c.t](c.x,c.y,'#d9a35a','#a8743a')).join('')}${st.tops.map(t=>TOP[t.id][1](t.x,t.y,t.r)).join('')}`}
  if(r==='salata'){const ses=si===0;s+=(ses?`<rect x="18" y="100" width="170" height="130" rx="14" fill="#d9a66b" stroke="#a8743a" stroke-width="3"/>`:'')+
   `<g transform="${ses?'translate(285 150) scale(.62)':'translate(200 120) scale(1)'}"><ellipse cx="0" cy="0" rx="135" ry="42" fill="#7fb8dd"/><ellipse cx="0" cy="2" rx="122" ry="34" fill="#e3f1fb"/>${st.par.map(p=>`<rect x="${p.x-8}" y="${p.y-6}" width="16" height="12" rx="4" fill="${p.c}" stroke="${p.k}" stroke-width="2" transform="rotate(${p.r} ${p.x} ${p.y})"/>`).join('')}${ses?'':st.tops.map(t=>TOP[t.id][1](t.x-200,t.y-120,t.r)).join('')}<path d="M-135 2Q-125 120 0 122Q125 120 135 2Q100 40 0 42Q-100 40-135 2Z" fill="#9ed0f5" stroke="#3a2a4a" stroke-width="3"/></g>`;
   if(ses&&st.cur)s+=MEYVE[st.cur][3](103,165)+st.curCuts.map(c=>`<line x1="${c[0]}" y1="${c[1]}" x2="${c[2]}" y2="${c[3]}" stroke="${MEYVE[st.cur][2]}" stroke-width="5" stroke-linecap="round"/>`).join('');
   if(ses&&!st.cur)s+=`<text x="103" y="170" text-anchor="middle" font-size="15" font-weight="800" fill="#7a4a1a">Meyve seç</text>`;return s}
  return s};
 const oven=()=>`<rect x="70" y="30" width="260" height="235" rx="18" fill="#5b6270"/><rect x="85" y="45" width="230" height="22" rx="6" fill="#3a404c"/>${[110,150,190].map(x=>`<circle cx="${x}" cy="56" r="7" fill="#c9ced6"/>`).join('')}<rect x="270" y="50" width="36" height="12" rx="3" fill="#111"/><text x="288" y="60" font-size="10" fill="#7CFC00" text-anchor="middle" font-family="monospace">${Math.ceil(3-st.baked*3)}:00</text>
  <rect x="95" y="80" width="210" height="165" rx="12" fill="#2b2f38"/><g transform="translate(200 175) scale(.5) translate(-200 -150)">${food()}</g><rect x="95" y="80" width="210" height="165" rx="12" fill="#ffb347" opacity="${.15+.35*st.baked}"/><rect x="110" y="232" width="180" height="6" rx="3" fill="#e5484d"/>`;
 const scene=()=>`<rect width="400" height="300" fill="#fff1e3"/><rect y="236" width="400" height="64" fill="#e8b98a"/><path d="M0 236h400" stroke="#c98d4a" stroke-width="3"/>${firin?oven():food()}`;
 gshell(T.n,`<div class="yika"><div class="ystep"><b id="yt"></b><span class="bar"><i id="yp"></i></span></div><div class="ystage"><svg ${XMLNS} viewBox="0 0 400 300" class="ytarget" id="fsv"></svg></div><div class="ytools" id="ftl"></div><div id="fex"></div></div>`);
 const svg=$('#fsv'),vb=svg.viewBox.baseVal;let raf=0,prog=0;const draw=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;svg.innerHTML=scene()})};
 const setP=p=>{prog=Math.min(100,p);$('#yp').style.width=prog+'%'};
 const next=()=>{si++;prog=0;secili=null;snd('basari');if(si>=SK.length)return finish();toast('Aferin şef! Sıradaki adım');show()};
 const finish=()=>{draw();$('#yt').textContent=`${T.n} hazır! Afiyet olsun! 😋`;$('#yp').style.width='100%';
  setTimeout(()=>gsave(`<svg ${XMLNS} viewBox="0 0 400 300">${scene()}</svg>`,'Yemeğim: '+T.n),60);
  $('#ftl').innerHTML=`<div class="acts center"><button class="btn ghost" id="fy">Başka tarif</button><button class="btn" id="fa">Tekrar yap</button></div>`;$('#fex').innerHTML='<p class="muted center">Yemeğinin resmi galeriye kaydedildi.</p>';
  $('#fy').onclick=()=>gYemek();$('#fa').onclick=()=>gYemek(r);gwin('yemek','Yemek Yapma','Harika bir şefsin!')};
 const show=()=>{const s=SK[si];$('#yt').textContent=`${si+1}/${SK.length} · ${s.msg}`;setP(prog);$('#fex').innerHTML='';let h='';
  if(s.t==='ekle')h=shuf([...s.need,...s.yanlis]).map(id=>`<button class="tool${st.added.some(a=>a.id===id)?' on':''}" data-i="${id}" style="--c:#f28c38"><span>${MALZ[id][1]}</span>${MALZ[id][0]}</button>`).join('');
  if(s.t==='yerles'){const src=s.k==='kalip'?KALIP:TOP;h=s.items.map(id=>`<button class="tool" data-y="${id}" style="--c:#ef6fa0"><span><svg viewBox="-26 -26 52 52" width="34">${s.k==='kalip'?KALIP[id](0,0,'#f3dfb5','#b8864a'):TOP[id][1](0,0,0)}</svg></span>${s.k==='kalip'?{kalp:'Kalp',yildiz:'Yıldız',daire:'Daire',cicek:'Çiçek'}[id]:TOP[id][0]}</button>`).join('');
   $('#fex').innerHTML=`<div class="acts center"><button class="btn ghost" id="fgeri">Geri al</button><button class="btn" id="fok" disabled>Bitti ✓</button></div>`}
  if(s.t==='dokun'||s.t==='firin')h=`<button class="btn" id="fgo" style="font-size:1.1rem;padding:14px 22px">${s.btn||'🔥 Fırına koy'}</button>`;
  if(s.k==='krema')h=`<div class="pal">${['#f7a8c8','#ffffff','#c3a9ec','#9ed0f5','#f9e07f','#6b3e26'].map(c=>`<button class="sw${c===st.kremaC?' on':''}" style="background:${c}" data-kc="${c}"></button>`).join('')}</div>`;
  if(s.t==='meyve')h=Object.entries(MEYVE).map(([id,m])=>`<button class="tool${st.meyve.includes(id)?' on':''}" data-m="${id}" style="--c:${m[1]}"><span><svg viewBox="-42 -42 84 84" width="34">${m[3](0,0)}</svg></span>${m[0]}</button>`).join('');
  $('#ftl').innerHTML=h;
  $$('[data-i]').forEach(b=>b.onclick=()=>{const id=b.dataset.i;if(s.yanlis.includes(id))return toast(`Hmm, ${MALZ[id][0].toLowerCase()} ${T.n.toLowerCase()} tarifine olmaz 🙂 Başka bir şey seç.`);if(st.added.some(a=>a.id===id))return;
   st.added.push({id,x:200+R(-80,80),y:155+R(-12,12),rx:R(18,28)});b.classList.add('on');snd('balon');draw();setP(st.added.length/s.need.length*100);if(st.added.length>=s.need.length)setTimeout(next,500)});
  $$('[data-y]').forEach(b=>b.onclick=()=>{secili=b.dataset.y;$$('[data-y]').forEach(x=>x.classList.toggle('on',x===b))});
  $$('[data-kc]').forEach(b=>b.onclick=()=>{st.kremaC=b.dataset.kc;$$('[data-kc]').forEach(x=>x.classList.toggle('on',x===b));draw()});
  $$('[data-m]').forEach(b=>b.onclick=()=>{if(st.meyve.includes(b.dataset.m))return toast('Bu meyveyi doğradın, başka birini seç!');st.cur=b.dataset.m;st.curCuts=[];draw()});
  if($('#fgeri')){$('#fgeri').onclick=()=>{(s.k==='kalip'?st.cookies:st.tops).pop();upd()};$('#fok').onclick=()=>next()}
  if($('#fgo'))$('#fgo').onclick=()=>{if(s.t==='dokun'){snd('balon');next();draw();return}firin=true;$('#fgo').disabled=true;const t0=performance.now();
   const tk=()=>{st.baked=Math.min(1,(performance.now()-t0)/3000);setP(st.baked*100);svg.innerHTML=scene();if(st.baked<1)raf2=requestAnimationFrame(tk);else setTimeout(()=>{firin=false;next();draw()},400)};let raf2=requestAnimationFrame(tk);GSTOP=()=>cancelAnimationFrame(raf2)};
  draw()};
 const upd=()=>{const s=SK[si];const n=(s.k==='kalip'?st.cookies:st.tops).length;setP(n/s.min*100);if($('#fok')){$('#fok').disabled=n<s.min;$('#fok').textContent=n<s.min?`Bitti ✓ (${n}/${s.min})`:'Bitti ✓'}draw()};
 const pt=e=>{const m=svg.getScreenCTM();if(m){const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return[q.x,q.y]}const r=svg.getBoundingClientRect();return[vb.x+(e.clientX-r.left)/r.width*vb.width,vb.y+(e.clientY-r.top)/r.height*vb.height]};
 const inBowl=([x,y])=>((x-200)/125)**2+((y-160)/60)**2<1.3;
 const inside=([x,y],k)=>{if(k==='pizza')return Math.hypot(x-200,y-150)<pr()-10;if(k==='kek')return((x-200)/90)**2+((y-112)/24)**2<1;
  if(k==='kalip'){const w=120+170*Math.min(1,st.roll),h=80+90*Math.min(1,st.roll);return Math.abs(x-200)<w/2-18&&Math.abs(y-150)<h/2-16&&st.cookies.every(c=>Math.hypot(c.x-x,c.y-y)>44)}
  if(k==='kurabiye')return st.cookies.some(c=>Math.hypot(c.x-x,c.y-y)<24);if(k==='salata')return((x-200)/115)**2+((y-120)/32)**2<1;return false};
 let down=false,last=null,start=null;
 svg.onpointerdown=e=>{e.preventDefault();if(firin||si>=SK.length)return;const p=pt(e),s=SK[si];down=true;last=start=p;svg.setPointerCapture&&svg.setPointerCapture(e.pointerId);
  if(s.t==='yerles'){if(!secili)return toast('Önce aşağıdan bir şey seç!');if(!inside(p,s.k))return toast(s.k==='kurabiye'?'Bir kurabiyenin üstüne koy!':s.k==='kalip'?'Hamurun boş bir yerine dokun!':'Yemeğin üstüne koy!');
   if(s.k==='kalip'){if(st.cookies.length>=10)return toast('Hamur bitti!');st.cookies.push({t:secili,x:p[0],y:p[1]})}else{if(st.tops.length>=40)return toast('Bu kadar yeter 🙂');st.tops.push({id:secili,x:p[0],y:p[1],r:R(0,180)})}snd('balon');upd()}
  if(s.t==='ovala')move(p)};
 const move=p=>{const s=SK[si],d=Math.hypot(p[0]-last[0],p[1]-last[1]);
  if(s.k==='karistir'&&inBowl(p)){st.mix=Math.min(1,st.mix+d/700);setP(st.mix*100);draw();if(st.mix>=1){down=false;next()}}
  if(s.k==='ac'){st.roll=Math.min(1,st.roll+d/550);setP(st.roll*100);draw();if(st.roll>=1){down=false;next()}}
  if(s.k==='sos'&&Math.hypot(p[0]-200,p[1]-150)<pr()&&(!st.sos.length||Math.hypot(...[0,1].map(i=>p[i]-st.sos[st.sos.length-1][i]))>9)){st.sos.push([p[0],p[1]]);setP(st.sos.length/55*100);draw();if(st.sos.length>=55){down=false;next()}}
  if(s.k==='krema'&&((p[0]-200)/95)**2+((p[1]-118)/34)**2<1&&(!st.krema.length||Math.hypot(...[0,1].map(i=>p[i]-st.krema[st.krema.length-1][i]))>9)){st.krema.push([p[0],p[1]]);setP(st.krema.length/40*100);draw();if(st.krema.length>=40){down=false;next()}}};
 svg.onpointermove=e=>{if(!down)return;const p=pt(e),s=SK[si];if(!s)return;if(s.t==='ovala'){move(p);last=p}};
 svg.onpointerup=svg.onpointercancel=e=>{if(!down)return;down=false;const s=SK[si];if(!s||!start)return;const p=pt(e),L=Math.hypot(p[0]-start[0],p[1]-start[1]);
  if(s.t==='kes'){if(L<90)return toast('Daha uzun bir çizgi çek, pizzanın bir ucundan öbür ucuna!');st.cuts.push([start[0]-(p[0]-start[0]),start[1]-(p[1]-start[1]),p[0]+(p[0]-start[0]),p[1]+(p[1]-start[1])]);snd('balon');setP(st.cuts.length/s.n*100);draw();if(st.cuts.length>=s.n)setTimeout(next,400)}
  if(s.t==='meyve'){if(!st.cur)return toast('Önce aşağıdan bir meyve seç!');if(L<45||Math.max(start[0],p[0])>200)return toast('Tahtadaki meyvenin üstünde çizgi çek!');
   st.curCuts.push([start[0],start[1],p[0],p[1]]);snd('balon');draw();
   if(st.curCuts.length>=3){const m=MEYVE[st.cur];for(let i=0;i<6;i++)st.par.push({x:R(-95,95),y:R(-16,16),r:R(0,90),c:i%2?m[2]:m[1],k:m[1]});st.meyve.push(st.cur);st.cur=null;st.curCuts=[];setP(st.meyve.length/s.n*100);draw();show();
    if(st.meyve.length>=s.n)setTimeout(next,500);else toast('Kaseye attın! Başka bir meyve seç.')}}};
 GSTOP=()=>cancelAnimationFrame(raf);show()}

/* ================= 11. BAHÇE: ÇİÇEK, SEBZE, MEYVE EKME ================= */
const BITKI={lale:['Lale','cicek','#e5484d'],gul:['Gül','cicek','#d6336c'],aycicegi:['Ayçiçeği','cicek','#f6c344'],papatya:['Papatya','cicek','#ffffff'],
 domates:['Domates','sebze','#e5484d'],havuc:['Havuç','sebze','#f28c38'],salatalik:['Salatalık','sebze','#4fb36b'],biber:['Biber','sebze','#3f9c4a'],
 cilek:['Çilek','meyve','#e5484d'],karpuz:['Karpuz','meyve','#2e8b3a']};
const BTUR={cicek:'Çiçek',sebze:'Sebze',meyve:'Meyve'};
function bitkiSvg(id,st,x,y,c){const L='#4fb36b',D2='#2e7d32';
 if(st===0)return `<g><ellipse cx="${x}" cy="${y-2}" rx="16" ry="6" fill="#7a4a24"/><circle cx="${x-5}" cy="${y-5}" r="2.2" fill="#f3d9a4"/><circle cx="${x+4}" cy="${y-4}" r="2.2" fill="#f3d9a4"/></g>`;
 if(st===1)return `<g><path d="M${x} ${y}V${y-16}" stroke="${L}" stroke-width="3"/><path d="M${x} ${y-14}q-12-8-14 2q10 4 14-2zM${x} ${y-14}q12-8 14 2q-10 4-14-2z" fill="${L}"/></g>`;
 const sap=(h)=>`<path d="M${x} ${y}V${y-h}" stroke="${D2}" stroke-width="4"/><path d="M${x} ${y-h*.35}q-18-12-22 2q14 6 22-2zM${x} ${y-h*.55}q18-12 22 2q-14 6-22-2z" fill="${L}"/>`;
 if(st===2)return `<g>${sap(id==='aycicegi'?60:id==='karpuz'||id==='cilek'||id==='havuc'?24:42)}</g>`;
 const t={
  lale:()=>sap(70)+`<path d="M${x-13} ${y-82}q0 20 13 20q13 0 13-20l-6 6l-7-10l-7 10z" fill="${c}" stroke="#7a1f2b" stroke-width="1.5"/>`,
  gul:()=>sap(66)+`<circle cx="${x}" cy="${y-74}" r="15" fill="${c}"/><circle cx="${x}" cy="${y-74}" r="10" fill="none" stroke="#8a1c3c" stroke-width="2"/><path d="M${x-4} ${y-76}q4-6 8 0" stroke="#8a1c3c" stroke-width="2" fill="none"/>`,
  aycicegi:()=>sap(96)+[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;return `<ellipse cx="${x+18*Math.cos(a)}" cy="${y-104+18*Math.sin(a)}" rx="9" ry="5" fill="#f6c344" transform="rotate(${i*30} ${x+18*Math.cos(a)} ${y-104+18*Math.sin(a)})"/>`}).join('')+`<circle cx="${x}" cy="${y-104}" r="12" fill="#6b3e26"/>`,
  papatya:()=>sap(58)+[...Array(10)].map((_,i)=>{const a=i*36*Math.PI/180;return `<ellipse cx="${x+11*Math.cos(a)}" cy="${y-66+11*Math.sin(a)}" rx="7" ry="3.5" fill="#fff" stroke="#ddd" transform="rotate(${i*36} ${x+11*Math.cos(a)} ${y-66+11*Math.sin(a)})"/>`}).join('')+`<circle cx="${x}" cy="${y-66}" r="6" fill="#f6c344"/>`,
  domates:()=>`<ellipse cx="${x}" cy="${y-30}" rx="26" ry="30" fill="${L}"/>`+[[-12,-36],[10,-26],[-4,-16]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="8" fill="#e5484d"/>`).join(''),
  havuc:()=>`<path d="M${x-9} ${y}L${x} ${y+18}L${x+9} ${y}Z" fill="#f28c38"/><path d="M${x} ${y}q-14-26-6-34M${x} ${y}q0-28 2-34M${x} ${y}q14-26 8-32" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  salatalik:()=>`<path d="M${x-26} ${y}q8-40 26-34q18 6 26 34" stroke="${L}" stroke-width="4" fill="none"/><ellipse cx="${x-14}" cy="${y-12}" rx="5" ry="13" fill="#3f9c4a" transform="rotate(-20 ${x-14} ${y-12})"/><ellipse cx="${x+14}" cy="${y-14}" rx="5" ry="13" fill="#3f9c4a" transform="rotate(20 ${x+14} ${y-14})"/><path d="M${x-8} ${y-34}q-10-10-16 0q8 6 16 0zM${x+8} ${y-30}q10-10 16 0q-8 6-16 0z" fill="${L}"/>`,
  biber:()=>`<ellipse cx="${x}" cy="${y-28}" rx="24" ry="28" fill="${L}"/>`+[[-10,-30,'#e5484d'],[10,-22,'#3f9c4a'],[0,-12,'#f6c344']].map(([a,b,k])=>`<path d="M${x+a} ${y+b-8}q7 4 3 18q-6 2-6-18z" fill="${k}" stroke="#2e2e2e" stroke-width=".8"/>`).join(''),
  cilek:()=>`<path d="M${x-22} ${y-4}q8-22 22-14q14-8 22 14z" fill="${L}"/>`+[[-12,-4],[10,-2]].map(([a,b])=>`<path d="M${x+a} ${y+b+8}c-8-6-7-14 0-13c7-1 8 7 0 13z" fill="#e5484d"/>`).join(''),
  karpuz:()=>`<path d="M${x-40} ${y}q20-14 40-4" stroke="${L}" stroke-width="3" fill="none"/><ellipse cx="${x+6}" cy="${y-12}" rx="30" ry="18" fill="#2e8b3a"/>${[-14,-2,10,22].map(a=>`<path d="M${x+a} ${y-28}q-4 16 0 32" stroke="#a5d98f" stroke-width="3" fill="none"/>`).join('')}`};
 return `<g>${t[id]()}</g>`}
function gBahce(){if(!D.bahce||!D.bahce.s)D.bahce={s:[...Array(8)].map(()=>({b:null})),sepet:{},n:0};const B=D.bahce;let arac='tohum',tohum='lale',kilit=false;
 const POS=B.s.map((_,i)=>[60+(i%4)*94,i<4?178:286]);
 const sahne=()=>`<defs><linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8ff"/><stop offset="1" stop-color="#e9f8ff"/></linearGradient></defs><rect width="400" height="320" fill="url(#gk)"/><circle cx="350" cy="40" r="24" fill="#ffd54a"/>
  <rect y="120" width="400" height="200" fill="#9ed36b"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${i*42}" y="96" width="10" height="40" rx="3" fill="#e8c89a"/>`).join('')}<rect y="106" width="400" height="6" fill="#e8c89a"/><rect y="122" width="400" height="6" fill="#e8c89a"/>
  ${[178,286].map(y=>`<rect x="14" y="${y-8}" width="372" height="22" rx="11" fill="#8a5a2b"/>`).join('')}
  ${B.s.map((s,i)=>{const [x,y]=POS[i];return `<g data-i="${i}" class="slot"><rect x="${x-44}" y="${y-120}" width="88" height="140" fill="transparent"/>${s.b?bitkiSvg(s.b,s.st,x,y,s.c):`<ellipse cx="${x}" cy="${y}" rx="18" ry="5" fill="#6b4220"/>`}${s.bocek?`<g><ellipse cx="${x+16}" cy="${y-24}" rx="9" ry="6" fill="#4a3a8a"/><circle cx="${x+24}" cy="${y-26}" r="4" fill="#2b2b2b"/><path d="M${x+10} ${y-18}l-4 4M${x+16} ${y-18}v5M${x+22} ${y-18}l4 4" stroke="#2b2b2b" stroke-width="1.5"/></g>`:''}${s.ot?`<path d="M${x-22} ${y}q-4-18 2-22M${x-18} ${y}q2-16 8-18M${x-26} ${y}q-8-12-4-16" stroke="#6b8e23" stroke-width="3" fill="none"/>`:''}${s.b&&s.st<3&&!s.bocek&&!s.ot?`<text x="${x}" y="${y+14}" font-size="11" text-anchor="middle" fill="#fff" font-weight="800">${'💧'.repeat(s.st)}${'·'.repeat(3-s.st)}</text>`:''}</g>`}).join('')}<g id="bfx"></g>`;
 const sepetHTML=()=>{const e=Object.entries(B.sepet).filter(([,n])=>n>0);return e.length?e.map(([id,n])=>`<span class="pill">${BITKI[id][0]} × ${n}</span>`).join(''):'<span class="muted">Sepetin boş. Ekip büyüt, sonra topla!</span>'};
 const araclar=[['tohum','Tohum ek','#8a5a2b','🌱'],['su','Sula','#4a90e2','💧'],['temizle','Böcek / ot temizle','#8e6bbf','🐞'],['topla','Topla','#f28c38','🧺']];
 gshell('Bahçem',`<div class="yika"><div class="ystep"><b id="bt"></b></div><div class="ystage"><svg ${XMLNS} viewBox="0 0 400 320" class="ytarget" id="bsv"></svg></div>
  <div class="ytools" id="btl">${araclar.map(([id,n,c,e])=>`<button class="tool${id===arac?' on':''}" data-a="${id}" style="--c:${c}"><span>${e}</span>${n}</button>`).join('')}</div>
  <div id="bex"></div><div class="ystep"><b>🧺 Sepetim</b><div id="bsp" style="display:flex;flex-wrap:wrap;gap:6px"></div></div><div class="acts center"><button class="btn ghost" id="bkay">Bahçemin resmini kaydet</button></div></div>`);
 const svg=$('#bsv');const mesaj=t=>{$('#bt').textContent=t};
 const ciz=()=>{svg.innerHTML=sahne();$('#bsp').innerHTML=sepetHTML();save()};
 const ex=()=>{$('#bex').innerHTML=arac==='tohum'?`<div class="gopt"><span>Hangi tohumu ekelim?</span><div>${Object.entries(BITKI).map(([id,[n,t]])=>`<button class="pill${id===tohum?' on':''}" data-t="${id}">${n} <small>(${BTUR[t]})</small></button>`).join('')}</div></div>`:'';
  $$('[data-t]').forEach(b=>b.onclick=()=>{tohum=b.dataset.t;ex();mesaj(`${BITKI[tohum][0]} tohumu seçildi. Boş bir toprağa dokun.`)})};
 const ipucu={tohum:'Bir tohum seç, sonra boş toprağa dokun.',su:'Bitkiye dokun, sula! Her sulamada büyür.',temizle:'Böcek ya da yabani ot varsa üstüne dokun, temizle.',topla:'Büyüyen bitkiye dokun, topla!'};
 $$('#btl .tool').forEach(b=>b.onclick=()=>{arac=b.dataset.a;$$('#btl .tool').forEach(x=>x.classList.toggle('on',x===b));mesaj(ipucu[arac]);ex()});
 const damla=(x,y)=>{const g=$('#bfx');if(!g)return;for(let i=0;i<7;i++)g.insertAdjacentHTML('beforeend',`<circle class="drop" cx="${x+R(-20,20)}" cy="${y-70+R(-10,10)}" r="3" fill="#4a90e2"/>`)};
 svg.onclick=e=>{if(kilit)return;const g=e.target.closest('.slot');if(!g)return;const i=+g.dataset.i,s=B.s[i],[x,y]=POS[i];
  if(arac==='tohum'){if(s.b)return toast('Burası dolu. Boş bir toprak seç.');const k=BITKI[tohum];s.b=tohum;s.st=0;s.c=tohum==='lale'?pickR(['#e5484d','#ef6fa0','#f6c344','#8e6bbf']):tohum==='gul'?pickR(['#d6336c','#e5484d','#f7a8c8','#fff']):k[2];snd('balon');mesaj(`${k[0]} ektin! Şimdi 💧 ile sula.`);return ciz()}
  if(!s.b)return toast('Burada bitki yok. Önce tohum ek!');
  if(arac==='temizle'){if(!s.bocek&&!s.ot)return toast('Burada böcek ya da ot yok 👍');s.bocek=false;s.ot=false;snd('balon');mesaj('Tertemiz! Şimdi sulayabilirsin.');return ciz()}
  if(arac==='su'){if(s.st>=3)return toast('Bu bitki büyüdü! 🧺 ile topla.');if(s.bocek||s.ot)return toast('Önce 🐞 ile böceği ya da otu temizle!');
   kilit=true;damla(x,y);setTimeout(()=>{kilit=false;s.st++;if(s.st<3&&Math.random()<.3){Math.random()<.5?s.bocek=true:s.ot=true;mesaj(`Eyvah, ${BITKI[s.b][0].toLowerCase()} bitkisine ${s.bocek?'bir böcek geldi':'yabani ot çıktı'}! 🐞 ile temizle.`)}else mesaj(s.st>=3?`${BITKI[s.b][0]} büyüdü! 🧺 ile toplayabilirsin.`:'Büyüyor! Bir kez daha sula.');snd('balon');ciz()},700);return}
  if(arac==='topla'){if(s.st<3)return toast('Henüz büyümedi. Biraz daha sula!');const id=s.b;
   modal(`<h2>${BITKI[id][0]} topladın! 🧺</h2><p>Sence ${BITKI[id][0].toLowerCase()} ne?</p><div class="acts center">${Object.entries(BTUR).map(([k,n])=>`<button class="btn ghost" data-tr="${k}">${n}</button>`).join('')}</div><p class="muted" id="trm"></p>`);
   $$('[data-tr]').forEach(b=>b.onclick=()=>{const ok=b.dataset.tr===BITKI[id][1];if(!ok){$('#trm').textContent='Hmm, bir daha düşün 🙂';snd('balon');return}
    closeModal();B.sepet[id]=(B.sepet[id]||0)+1;B.n=(B.n||0)+1;s.b=null;s.st=0;s.bocek=s.ot=false;snd('basari');mesaj(`Doğru! ${BITKI[id][0]} bir ${BTUR[BITKI[id][1]].toLowerCase()}. Sepetine koydun.`);ciz();
    if(B.n%5===0)gwin('bahce','Bahçe','Harika bir bahçıvansın!')});return}};
 $('#bkay').onclick=()=>{gsave(`<svg ${XMLNS} viewBox="0 0 400 320">${sahne()}</svg>`,'Bahçem');toast('Bahçenin resmi galeriye kaydedildi 🌷')};
 mesaj(ipucu.tohum);ex();ciz()}
