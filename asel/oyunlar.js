/* Asel'in istediği oyunlar: takı, araba, zıt anlam, saç yıkama, saç boyama, oto yıkama, yapboz, ev inşaat */
'use strict';
let GSTOP=null;const stopGame=()=>{try{GSTOP&&GSTOP()}catch(e){}GSTOP=null};
const XMLNS='xmlns="http://www.w3.org/2000/svg"';
function gshell(title,inner){stopGame();M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>${title}</b></div>${inner}`;$('#bk').onclick=()=>{stopGame();go('play')}}
function gwin(id,name,msg){if(!D.oyun)D.oyun={};let extra='';if(D.oyun[id]!==today()){D.oyun[id]=today();D.stars+=2;extra=' +2 yıldız!'}save();hdr();confetti();snd('alkis');track('Oyun | '+name);toast(msg+extra)}
function gsave(svg,name){GAL.unshift({k:'raw',d:svg,n:name,t:today()});if(GAL.length>30)GAL.length=30;saveGal()}
const OYUNLAR=[['taki','Takı Takma','#ef6fa0'],['araba','Araba Yarışı','#4a90e2'],['zit','Zıt Anlam Kartları','#8e6bbf'],['sacyika','Saç Yıkama','#4fb3a5'],
 ['sacboya','Saç Boyama','#f28c38'],['otoyika','Oto Yıkama','#3f8fd2'],['yapboz','Yapboz','#4fb36b'],['ev','Ev İnşaat','#c27a1f']];
const OICON={taki:'<path d="M20 22Q50 70 80 22" fill="none" stroke="#c9a0dc" stroke-width="3"/>'+[25,35,45,55,65,75].map((x,i)=>`<circle cx="${x}" cy="${22+Math.sin((x-20)/60*Math.PI)*36}" r="6" fill="${['#ef6fa0','#f6c344','#8e6bbf','#4fb3a5','#ef6fa0','#f6c344'][i]}"/>`).join(''),
 araba:'<rect x="15" y="40" width="70" height="26" rx="10" fill="#ef6fa0"/><path d="M28 40l10-14h26l10 14z" fill="#f7a8c8"/><circle cx="32" cy="68" r="8" fill="#333"/><circle cx="70" cy="68" r="8" fill="#333"/>',
 zit:'<rect x="10" y="20" width="36" height="50" rx="6" fill="#8e6bbf"/><rect x="54" y="20" width="36" height="50" rx="6" fill="#c3a9ec"/><text x="28" y="52" font-size="18" fill="#fff" text-anchor="middle" font-weight="900">B</text><text x="72" y="52" font-size="18" fill="#fff" text-anchor="middle" font-weight="900">K</text>',
 sacyika:'<circle cx="50" cy="50" r="24" fill="#f6d2b8"/><path d="M24 48Q26 18 50 18Q74 18 76 48" fill="#5a3825"/>'+[[30,20],[45,12],[62,16],[72,28]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="#9ed0f5"/>`).join(''),
 sacboya:'<circle cx="50" cy="52" r="22" fill="#f6d2b8"/><path d="M26 54Q24 18 50 18Q76 18 74 54L78 86H22Z" fill="url(#og)"/><defs><linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e6bbf"/><stop offset="1" stop-color="#ef6fa0"/></linearGradient></defs><circle cx="50" cy="56" r="18" fill="#f6d2b8"/>',
 otoyika:'<rect x="15" y="42" width="70" height="24" rx="10" fill="#4a90e2"/><path d="M28 42l10-14h26l10 14z" fill="#9ed0f5"/><circle cx="32" cy="68" r="8" fill="#333"/><circle cx="70" cy="68" r="8" fill="#333"/>'+[[25,20],[50,12],[75,22]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#9ed0f5"/>`).join(''),
 yapboz:'<path d="M15 15h30v10a6 6 0 1 0 0 12v8H15z" fill="#4fb36b"/><path d="M55 15h30v30H55V37a6 6 0 1 1 0-12z" fill="#9fd36b"/><path d="M15 55h30v30H15z" fill="#f6c344"/><path d="M55 55h30v30H55z" fill="#ef6fa0"/>',
 ev:'<path d="M20 50L50 22L80 50z" fill="#e5484d"/><rect x="26" y="50" width="48" height="34" fill="#f6c344"/><rect x="44" y="64" width="12" height="20" fill="#8a5a2b"/><rect x="30" y="56" width="10" height="10" fill="#9ed0f5"/><rect x="60" y="56" width="10" height="10" fill="#9ed0f5"/>'};
const oyunKart=([id,n,c])=>`<button class="room oy" data-o="${id}" style="--c:${c}"><svg viewBox="0 0 100 90" width="90">${OICON[id]}</svg><b>${n}</b></button>`;
function vOyun(id){({taki:gTaki,araba:gAraba,zit:gZit,sacyika:()=>gYika('sac'),sacboya:gSacBoya,otoyika:()=>gYika('oto'),yapboz:gYapboz,ev:gEv})[id]()}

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
 const pt=e=>{const r=svg.getBoundingClientRect();return[vb.x+(e.clientX-r.left)/r.width*vb.width,vb.y+(e.clientY-r.top)/r.height*vb.height]};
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
