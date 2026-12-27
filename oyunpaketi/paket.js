/* Kardeş oyun paketi: Erva, Asel ve Ömer için mini oyunlar (bulmaca, kaçış, Ömer oyunları, Asel'in oyunları) */
'use strict';
window.PAKET=(()=>{
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[RI(0,a.length-1)];
const karis=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=RI(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---- ses ---- */
let AC=null;const acx=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC};
function ton(f,d=.15,tip='sine',v=.18,gec=0){const a=acx();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=tip;o.frequency.value=f;const t=a.currentTime+gec;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
const S={pop:()=>{ton(R(500,800),.08,'triangle',.25);ton(R(900,1300),.06,'sine',.1,.03)},dogru:()=>{ton(660,.12);ton(880,.2,'sine',.18,.1)},yanlis:()=>ton(200,.25,'sawtooth',.07),
 adim:()=>ton(R(300,360),.04,'square',.04),zafer:()=>[523,659,784,1047].forEach((f,i)=>ton(f,.28,'triangle',.18,i*.12)),tik:()=>ton(1200,.03,'square',.05),
 korna:()=>{ton(392,.18,'square',.09);ton(330,.22,'square',.09,.2)},boing:()=>{const a=acx();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(180,a.currentTime);o.frequency.exponentialRampToValueAtTime(520,a.currentTime+.18);g.gain.setValueAtTime(.2,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.3);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.32)}catch(e){}},
 su:()=>{for(let i=0;i<6;i++)ton(R(900,1800),.05,'sine',.05,i*.06)}};
let sonSoz=0;function soyle(t,zorla){const n=Date.now();if(!zorla&&n-sonSoz<650)return;sonSoz=n;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.rate=.92;u.pitch=1.2;const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
/* ---- stil ---- */
if(!document.getElementById('pk-css')){const st=document.createElement('style');st.id='pk-css';st.textContent=`
.pk{font-family:inherit;color:#2b2540;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.pk input{user-select:text;-webkit-user-select:text}.pk *{box-sizing:border-box}
.pkbar{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0 8px;font-weight:800}
.pkbar .pkc{background:#fff;border-radius:999px;padding:4px 12px;box-shadow:0 2px 6px #0001}
.pkb{border:0;border-radius:14px;padding:10px 16px;font:inherit;font-weight:800;background:#6c5ce7;color:#fff;cursor:pointer;box-shadow:0 3px 0 #0002}.pkb.g{background:#fff;color:#4a3f75;border:2px solid #d8d0f5}.pkb:active{transform:translateY(2px)}
.pkm{background:#fff;border-radius:16px;padding:10px 12px;margin:8px 0;box-shadow:0 2px 8px #0001;font-size:15px;line-height:1.35}
.pkrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0}
.pkpad{display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(3,56px);gap:6px;justify-content:center;margin:10px auto}
.pkpad button{border:0;border-radius:14px;background:#efeaff;font-size:26px;font-weight:900;color:#4a3f75;touch-action:manipulation}.pkpad button:active{background:#d9cffc}
.pksvg{width:100%;display:block;touch-action:none;background:#fff;border-radius:16px;box-shadow:0 3px 10px #0002}
.pkalan{position:relative;width:100%;overflow:hidden;border-radius:18px;touch-action:none}
.pkzip{animation:pkzip .5s}@keyframes pkzip{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px) scale(1.12)}}
.pksal{animation:pksal .4s}@keyframes pksal{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.pkdon{animation:pkdon 1s}@keyframes pkdon{to{transform:rotate(360deg)}}
.pkkaz{text-align:center;padding:14px;background:linear-gradient(#fff8d6,#ffe9a8);border-radius:18px;margin:10px 0;font-weight:800;font-size:18px}
.pkkaz .b{font-size:52px;display:block}
.pkgrid{display:grid;gap:10px;justify-content:center}
.pkkart{border:0;background:#fff;border-radius:20px;box-shadow:0 3px 10px #0002;font-size:64px;line-height:1;padding:14px;touch-action:manipulation;transition:transform .15s}
.pkkart:active{transform:scale(.94)}.pkkart svg{max-width:100%;height:auto}.pkgrid>.pkkart{min-width:0;padding:8px}
.pkover{position:absolute;inset:0;background:#0007;display:flex;align-items:center;justify-content:center;z-index:5;border-radius:18px}
.pkover>div{background:#fff;border-radius:18px;padding:14px;max-width:92%;text-align:center}
.pktab{display:flex;gap:6px;overflow-x:auto;margin:6px 0;padding-bottom:2px}.pktab button{flex:0 0 auto;border:2px solid #e2dbfb;background:#fff;border-radius:999px;padding:7px 12px;font:inherit;font-weight:800;color:#4a3f75}.pktab button.on{background:#6c5ce7;color:#fff;border-color:#6c5ce7}
.pkrenk{width:40px;height:40px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #ccc;flex:0 0 auto}.pkrenk.on{box-shadow:0 0 0 3px #6c5ce7}
`;document.head.appendChild(st)}
/* ---- ortak ---- */
function bag(host,kim,bitti){const T=[];let canli=true;const c={kim,host,canli:()=>canli,
 zaman:(f,ms)=>{const id=setTimeout(()=>{if(canli)f()},ms);T.push(()=>clearTimeout(id));return id},
 aralik:(f,ms)=>{const id=setInterval(()=>{if(canli)f()},ms);T.push(()=>clearInterval(id));return id},
 dongu:f=>{let son=performance.now(),id;const d=t=>{if(!canli)return;const dt=Math.min(50,t-son);son=t;f(dt/1000,t);id=requestAnimationFrame(d)};id=requestAnimationFrame(d);T.push(()=>cancelAnimationFrame(id))},
 dinle:(el,ev,f,o)=>{el.addEventListener(ev,f,o);T.push(()=>el.removeEventListener(ev,f,o))},
 bitti:m=>{try{if(ISIM)setTimeout(()=>soyle(pick(['Aferin','Tebrikler','Bravo','Harikasın'])+' '+ISIM+'!',1),1300);bitti&&bitti(m)}catch(e){}},dur:()=>{canli=false;T.forEach(f=>{try{f()}catch(e){}});try{speechSynthesis.cancel()}catch(e){}}};return c}
const $=(r,s)=>r.querySelector(s),$$=(r,s)=>[...r.querySelectorAll(s)];
function kazanEkran(el,ikon,yazi,dugmeler){el.insertAdjacentHTML('beforeend',`<div class="pkkaz"><span class="b">${ikon}</span>${yazi}<div class="pkrow">${dugmeler||''}</div></div>`);el.lastElementChild.scrollIntoView({behavior:'smooth',block:'center'})}

/* =================== LABİRENT MOTORU =================== */
function labUret(W,H,dongu){const C=[...Array(H)].map(()=>[...Array(W)].map(()=>[1,1,1,1]));const D=[[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]];
 const vis=new Set(['0,0']),st=[[0,0]];while(st.length){const[x,y]=st[st.length-1];const n=karis(D).filter(([dx,dy])=>{const a=x+dx,b=y+dy;return a>=0&&b>=0&&a<W&&b<H&&!vis.has(a+','+b)});if(!n.length){st.pop();continue}const[dx,dy,w1,w2]=n[0];C[y][x][w1]=0;C[y+dy][x+dx][w2]=0;vis.add((x+dx)+','+(y+dy));st.push([x+dx,y+dy])}
 for(let i=0;i<(dongu||0);i++){const x=RI(1,W-2),y=RI(1,H-2),d=RI(0,3),[dx,dy,w1,w2]=D[d];C[y][x][w1]=0;C[y+dy][x+dx][w2]=0}return C}
function labMesafe(C,sx,sy){const H=C.length,W=C[0].length,M=[...Array(H)].map(()=>Array(W).fill(-1));const D=[[0,-1],[1,0],[0,1],[-1,0]];M[sy][sx]=0;const q=[[sx,sy]];
 while(q.length){const[x,y]=q.shift();for(let d=0;d<4;d++)if(!C[y][x][d]){const a=x+D[d][0],b=y+D[d][1];if(M[b][a]<0){M[b][a]=M[y][x]+1;q.push([a,b])}}}return M}
function labYol(C,sx,sy,tx,ty){const M=labMesafe(C,tx,ty);const D=[[0,-1],[1,0],[0,1],[-1,0]];const yol=[[sx,sy]];let x=sx,y=sy;while(x!==tx||y!==ty){for(let d=0;d<4;d++)if(!C[y][x][d]){const a=x+D[d][0],b=y+D[d][1];if(M[b][a]===M[y][x]-1){x=a;y=b;break}}yol.push([x,y]);if(yol.length>5000)break}return yol}
const LAB_MOD={
 labirent:{ad:'Labirentten Kaçış',ikon:'🏃',hedef:'Çıkışa 🏁 ulaş!'},
 anahtar:{ad:'Kayıp Anahtarı Bul',ikon:'🔑',hedef:'Önce anahtarı 🔑 bul, sonra kapıyı 🚪 aç!'},
 topla:{ad:'Anahtarları Topla',ikon:'🗝️',hedef:'Bütün anahtarları 🗝️ topla, sonra kapıdan 🚪 çık!'},
 hazine:{ad:'Gizemli Hazine',ikon:'💎',hedef:'Karanlıkta gizli hazineyi 🧰 bul! Yolda altınları ⭐ topla.'},
 yol:{ad:'Kayıp Yolu Bul',ikon:'🏠',hedef:'Yolu iyi izle, sonra karanlıkta evine 🏠 dön!'}};
function gLabirent(c,mod){const kim=c.kim;const BOY=kim==='erva'?[[8,10],[11,14],[14,18]]:[[6,8],[8,11],[10,13]];let sev=0;
 const M=LAB_MOD[mod];
 function seviye(){const[W,H]=BOY[sev];const C=labUret(W,H,mod==='labirent'?0:Math.floor(W*H/18));const cs=10;let px=0,py=0,mesgul=false;const it={};let anah=0,topAnah=0,yildiz=0;
  const uz=labMesafe(C,0,0);let en=[0,0],env=0;uz.forEach((r,y)=>r.forEach((v,x)=>{if(v>env){env=v;en=[x,y]}}));
  const bos=()=>{for(let k=0;k<200;k++){const x=RI(0,W-1),y=RI(0,H-1),k2=x+','+y;if((x||y)&&!it[k2]&&uz[y][x]>3)return k2}return null};
  let cikis=en[0]+','+en[1];
  if(mod==='labirent')it[cikis]='🏁';
  if(mod==='anahtar'){it[cikis]='🚪';let ak=null,iyi=-1;uz.forEach((r,y)=>r.forEach((v,x)=>{const k2=x+','+y;if(k2!==cikis&&v>W&&v<env-3){const s=v+R(0,6);if(s>iyi){iyi=s;ak=k2}}}));it[ak||bos()]='🔑';topAnah=1}
  if(mod==='topla'){it[cikis]='🚪';topAnah=kim==='erva'?4:3;for(let i=0;i<topAnah;i++){const k2=bos();if(k2)it[k2]='🗝️'}}
  if(mod==='hazine'){it[cikis]='🧰';for(let i=0;i<5;i++){const k2=bos();if(k2)it[k2]='⭐'}}
  if(mod==='yol'){cikis=(W-1)+','+(H-1);it[cikis]='🏠'}
  const sis=mod==='hazine'||mod==='yol';const gor=new Set(['0,0']);
  let duvar='';for(let y=0;y<H;y++)for(let x=0;x<W;x++){const w=C[y][x],X=x*cs,Y=y*cs;if(w[0])duvar+=`M${X} ${Y}h${cs}`;if(w[3])duvar+=`M${X} ${Y}v${cs}`;if(x===W-1&&w[1])duvar+=`M${X+cs} ${Y}v${cs}`;if(y===H-1&&w[2])duvar+=`M${X} ${Y+cs}h${cs}`}
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">${M.ikon} Seviye ${sev+1}/3</span><span class="pkc" id="pkd"></span></div><div class="pkm">${M.hedef} <small>Ekranı kaydır ya da okları kullan.</small></div>
  <svg class="pksvg" id="pks" viewBox="-2 -2 ${W*cs+4} ${H*cs+4}" style="background:#fdfbf3"><defs><mask id="pkmask"><rect x="-2" y="-2" width="${W*cs+4}" height="${H*cs+4}" fill="#fff"/><g id="pkgor" fill="#fff"></g><circle id="pkisik" r="${cs*1.6}" fill="#fff"/></mask></defs>
  <g mask="url(#pkmask)"><rect x="0" y="0" width="${W*cs}" height="${H*cs}" fill="#fdfbf3"/><g id="pkiz"></g><g id="pkit" font-size="${cs*.7}" text-anchor="middle" dominant-baseline="central"></g><path d="${duvar}" stroke="#5b4a8b" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>
  ${sis?`<rect x="-2" y="-2" width="${W*cs+4}" height="${H*cs+4}" fill="#1e1838" mask="url(#pkters)" opacity=".92"/><defs><mask id="pkters"><rect x="-2" y="-2" width="${W*cs+4}" height="${H*cs+4}" fill="#fff"/></mask></defs>`:''}
  <g id="pkyol"></g><text id="pkoy" font-size="${cs*.78}" text-anchor="middle" dominant-baseline="central">${kim==='erva'?'🧒':'👧'}</text></svg>
  <div class="pkpad"><span></span><button data-d="0">▲</button><span></span><button data-d="3">◀</button><span></span><button data-d="1">▶</button><span></span><button data-d="2">▼</button><span></span></div></div>`;
  const svg=$(c.host,'#pks'),oy=$(c.host,'#pkoy'),isik=$(c.host,'#pkisik'),gorG=$(c.host,'#pkgor');
  if(sis){/* karanlık katman: görülen yerler + ışık delik */const ters=$(c.host,'#pkters');ters.insertAdjacentHTML('beforeend',`<g fill="#000" id="pkgor2b"></g><circle id="pkisik2" r="${cs*1.6}" fill="#000"/>`);}
  const ciz=()=>{$(c.host,'#pkit').innerHTML=Object.entries(it).map(([k2,e])=>{const[x,y]=k2.split(',').map(Number);return `<text x="${x*cs+cs/2}" y="${y*cs+cs/2}">${e}</text>`}).join('');
   oy.setAttribute('x',px*cs+cs/2);oy.setAttribute('y',py*cs+cs/2);isik.setAttribute('cx',px*cs+cs/2);isik.setAttribute('cy',py*cs+cs/2);
   if(sis){const i2=$(c.host,'#pkisik2');i2.setAttribute('cx',px*cs+cs/2);i2.setAttribute('cy',py*cs+cs/2);$(c.host,'#pkgor2b').innerHTML=[...gor].map(k2=>{const[x,y]=k2.split(',').map(Number);return `<rect x="${x*cs-1}" y="${y*cs-1}" width="${cs+2}" height="${cs+2}"/>`}).join('')}
   $(c.host,'#pkiz').innerHTML=[...gor].map(k2=>{const[x,y]=k2.split(',').map(Number);return `<rect x="${x*cs}" y="${y*cs}" width="${cs}" height="${cs}" fill="#efe7ff"/>`}).join('');
   $(c.host,'#pkd').textContent=mod==='anahtar'||mod==='topla'?`🔑 ${anah}/${topAnah}`:mod==='hazine'?`⭐ ${yildiz}`:mod==='yol'?'🏠 Eve dön':'🏁 Çıkışı bul'};
  const kapiAcik=()=>anah>=topAnah;
  const hucre=()=>{const k2=px+','+py;gor.add(k2);const e=it[k2];if(!e)return false;
   if(e==='🔑'||e==='🗝️'){delete it[k2];anah++;S.dogru();if(kapiAcik())soyle(topAnah>1?'Bütün anahtarlar tamam! Şimdi kapıya!':'Anahtarı buldun! Şimdi kapıya git!',1);return true}
   if(e==='⭐'){delete it[k2];yildiz++;S.tik();return false}
   if(e==='🚪'&&!kapiAcik()){S.yanlis();soyle(topAnah>1?'Önce bütün anahtarları topla':'Kapı kilitli, önce anahtarı bul',1);return true}
   if(e==='🏁'||e==='🚪'||e==='🧰'||e==='🏠'){bitir();return true}return false};
  const DD=[[0,-1],[1,0],[0,1],[-1,0]];
  const git=d=>{if(mesgul)return;if(C[py][px][d]){S.yanlis();svg.classList.remove('pksal');void svg.offsetWidth;svg.classList.add('pksal');return}mesgul=true;let dir=d,adim=0;
   const step=()=>{if(!c.canli())return;px+=DD[dir][0];py+=DD[dir][1];adim++;S.adim();const dur=hucre();ciz();if(dur||!mesgul){mesgul=false;return}
    const ac=[0,1,2,3].filter(k=>!C[py][px][k]&&k!==(dir+2)%4);if(ac.length===1&&adim<60){dir=ac[0];c.zaman(step,55)}else mesgul=false};step()};
  const bitir=()=>{mesgul=false;S.zafer();sev++;const son=sev>=3;kazanEkran(c.host.firstElementChild,mod==='hazine'?'💎':'🎉',son?`Harika! ${M.ad} oyununun bütün seviyelerini bitirdin!`:`Seviye ${sev} tamam!`,son?`<button class="pkb" id="pkyeni">Yeniden oyna</button>`:`<button class="pkb" id="pkson">Sonraki seviye ›</button>`);
   if(son){c.bitti(M.ad+' bitti!');$(c.host,'#pkyeni').onclick=()=>{sev=0;seviye()}}else $(c.host,'#pkson').onclick=seviye;mesgul=true};
  $$(c.host,'.pkpad button').forEach(b=>b.onclick=()=>git(+b.dataset.d));
  let t0=null;c.dinle(svg,'pointerdown',e=>{t0=[e.clientX,e.clientY]});c.dinle(svg,'pointerup',e=>{if(!t0)return;const dx=e.clientX-t0[0],dy=e.clientY-t0[1];t0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;git(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))});
  c.dinle(document,'keydown',e=>{const k={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(k!=null){e.preventDefault();git(k)}});
  ciz();
  if(mod==='yol'){/* yolu göster, sonra karanlık */const yol=labYol(C,0,0,W-1,H-1);mesgul=true;const g=$(c.host,'#pkyol');const sure=kim==='erva'?Math.max(2500,yol.length*70):Math.max(3500,yol.length*110);
   g.innerHTML=`<path d="M${yol.map(([x,y])=>(x*cs+cs/2)+' '+(y*cs+cs/2)).join('L')}" stroke="#ff9f43" stroke-width="3" stroke-dasharray="1 4" stroke-linecap="round" fill="none" opacity=".9"/>`;
   $(c.host,'.pkm').innerHTML='👀 Yolu ezberle! Birazdan karanlık çökecek...';c.zaman(()=>{g.innerHTML='';mesgul=false;$(c.host,'.pkm').textContent='Şimdi evine 🏠 dön! Gittiğin yerler aydınlanır.'},sure)}}
 seviye()}

/* =================== KAÇIŞ ODASI MOTORU =================== */
function kacisOda(c,cfg){let env=[],sec=null;const notlar={};let bitti=false;
 c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">${cfg.ikon} ${cfg.ad}</span><button class="pkb g" id="pkyeni">↻ Yeni oda</button></div>
  <div class="pkalan" id="pkoda" style="height:${cfg.h||420}px;background:${cfg.bg}"></div>
  <div class="pkm" id="pkmsg">${cfg.giris}</div><div class="pkm"><b>🎒 Çanta:</b> <span id="pkenv">boş</span><br><b>📝 Notlar:</b> <span id="pknot">-</span></div></div>`;
 $(c.host,'#pkyeni').onclick=()=>cfg.yeniden();
 const oda=$(c.host,'#pkoda');
 const yaz=t=>{$(c.host,'#pkmsg').innerHTML=t};
 const envCiz=()=>{$(c.host,'#pkenv').innerHTML=env.length?env.map(e=>`<button class="pkb ${sec===e.id?'':'g'}" data-env="${e.id}" style="padding:6px 10px;margin:2px">${e.e} ${esc(e.ad)}</button>`).join(''):'boş';
  $(c.host,'#pknot').innerHTML=Object.keys(notlar).length?Object.keys(notlar).sort().map(k=>`<b>${esc(notlar[k])}</b>`).join(' · '):'-';
  $$(c.host,'[data-env]').forEach(b=>b.onclick=()=>{sec=sec===b.dataset.env?null:b.dataset.env;envCiz();if(sec)yaz(`${env.find(e=>e.id===sec).e} seçildi. Şimdi kullanmak istediğin yere dokun.`)})};
 const api={yaz,ekle:(id,e,ad)=>{env.push({id,e,ad});S.dogru();envCiz()},sil:id=>{env=env.filter(x=>x.id!==id);if(sec===id)sec=null;envCiz()},var:id=>env.some(x=>x.id===id),secili:()=>sec,not:(k,t)=>{notlar[k]=t;S.dogru();envCiz()},
  kod:(n,dogruKod,ok)=>{const ov=document.createElement('div');ov.className='pkover';let g=Array(n).fill(0);
   const ciz=()=>{ov.innerHTML=`<div><b>🔒 ${n} haneli şifre</b><div class="pkrow">${g.map((v,i)=>`<div style="display:flex;flex-direction:column;gap:4px"><button class="pkb g" data-u="${i}">▲</button><div style="font-size:34px;font-weight:900;background:#f3efff;border-radius:10px;padding:4px 10px">${v}</div><button class="pkb g" data-a="${i}">▼</button></div>`).join('')}</div><div class="pkrow"><button class="pkb g" id="pkk">Kapat</button><button class="pkb" id="pkd2">Aç</button></div></div>`;
    $$(ov,'[data-u]').forEach(b=>b.onclick=()=>{g[+b.dataset.u]=(g[+b.dataset.u]+1)%10;S.tik();ciz()});$$(ov,'[data-a]').forEach(b=>b.onclick=()=>{g[+b.dataset.a]=(g[+b.dataset.a]+9)%10;S.tik();ciz()});
    $(ov,'#pkk').onclick=()=>ov.remove();$(ov,'#pkd2').onclick=()=>{if(g.join('')===dogruKod.join('')){ov.remove();ok()}else{S.yanlis();ov.firstElementChild.classList.remove('pksal');void ov.offsetWidth;ov.firstElementChild.classList.add('pksal')}}};ciz();oda.appendChild(ov)},
  kac:(t)=>{if(bitti)return;bitti=true;S.zafer();yaz(t);kazanEkran(c.host.firstElementChild,'🎉',t,`<button class="pkb" id="pky2">Yeni oda</button>`);$(c.host,'#pky2').onclick=()=>cfg.yeniden();c.bitti(cfg.ad+': kaçtın!')}};
 oda.innerHTML=cfg.sahne||'';
 cfg.nesneler.forEach(o=>{const b=document.createElement('button');b.style.cssText=`position:absolute;left:${o.x}%;top:${o.y}%;transform:translate(-50%,-50%);background:none;border:0;font-size:${o.s||44}px;line-height:1;cursor:pointer;filter:drop-shadow(0 3px 2px #0004);touch-action:manipulation`;b.innerHTML=o.e+(o.ad?`<small style="display:block;font-size:11px;font-weight:800;color:#fff;text-shadow:0 1px 2px #000">${esc(o.ad)}</small>`:'');
  b.onclick=()=>{b.classList.remove('pkzip');void b.offsetWidth;b.classList.add('pkzip');S.tik();o.f(api,b)};oda.appendChild(b);o.el=b});envCiz();return api}
function gEv(c){const n=c.kim==='erva'?4:3;const kod=[...Array(n)].map(()=>RI(0,9));const tut=karis(['tablo','saat','saksi','kitap','ayi','lamba']).slice(0,n-1);const sira={};tut.forEach((k,i)=>sira[k]=i);
 const sonH=n-1;let mind=false,sandik=false,cek=false;
 const notVer=(api,k)=>{const i=sira[k];api.not(i,`${i+1}. rakam: ${kod[i]}`);api.yaz(`📝 Bir not buldun: <b>${i+1}. rakam = ${kod[i]}</b>`)};
 const lez={tablo:'Güzel bir manzara resmi.',saat:'Tik tak... Saat hiç durmuyor.',saksi:'Yemyeşil bir bitki.',kitap:'Eski, tozlu kitaplar.',ayi:'Sevimli bir oyuncak ayı.',lamba:'Lamba yanıp sönüyor.'};
 const yer={tablo:'Tablonun arkasında',saat:'Saatin altında',saksi:'Toprağın içinde',kitap:'Bir kitabın arasında',ayi:'Ayıcığın cebinde',lamba:'Lambanın altında'};
 const nes=k=>(api)=>{if(k in sira){api.yaz(yer[k]+'...');notVer(api,k)}else api.yaz(lez[k])};
 kacisOda(c,{ad:'Gizemli Ev',ikon:'🏚️',yeniden:()=>gEv(c),bg:'linear-gradient(#5d4a7a 0 62%,#8a6a4a 62%)',h:430,
  sahne:`<div style="position:absolute;left:4%;top:8%;width:30%;height:30%;background:#2e2550;border:6px solid #7a5a3a;border-radius:6px"><div style="position:absolute;right:10%;top:12%;font-size:28px">🌙</div></div><div style="position:absolute;left:30%;right:30%;bottom:4%;height:14%;background:repeating-linear-gradient(90deg,#b03a48 0 14px,#d4596a 14px 28px);border-radius:50%;opacity:.85"></div>`,
  giris:`Gizemli bir evde mahsur kaldın! Kapının anahtarı şifreli çekmecede. ${n} haneli şifreyi bulmak için odadaki eşyalara dokun. 🔦`,
  nesneler:[{e:'🖼️',x:52,y:18,ad:'Tablo',f:nes('tablo')},{e:'🕰️',x:70,y:30,ad:'Saat',f:nes('saat')},{e:'🪴',x:10,y:72,ad:'Saksı',f:nes('saksi')},{e:'📚',x:68,y:44,ad:'Kitaplık',f:nes('kitap')},{e:'🧸',x:40,y:86,ad:'Ayıcık',f:nes('ayi')},{e:'💡',x:30,y:44,ad:'Lamba',s:36,f:nes('lamba')},
   {e:'🛋️',x:56,y:66,s:58,ad:'Koltuk',f:api=>{if(!mind){mind=true;api.ekle('kanah','🗝️','Küçük anahtar');api.yaz('Minderlerin arasında küçük bir anahtar buldun! 🗝️')}else api.yaz('Koltukta başka bir şey yok.')}},
   {e:'🧳',x:84,y:84,ad:'Sandık',f:api=>{if(sandik)return api.yaz('Sandık boş.');if(api.secili()==='kanah'){sandik=true;api.sil('kanah');api.ekle('fener','🔦','El feneri');api.yaz('Sandık açıldı! İçinde bir el feneri var. 🔦')}else api.yaz('Sandık kilitli. Küçük bir anahtar lazım.')}},
   {e:'⬛',x:92,y:46,s:40,ad:'Karanlık köşe',f:api=>{if(api.secili()==='fener'){api.yaz('Feneri tuttun... Duvarda bir yazı var!');api.not(sonH,`${sonH+1}. rakam: ${kod[sonH]}`)}else api.yaz('Çok karanlık, hiçbir şey göremiyorsun. Işık lazım.')}},
   {e:'🗄️',x:24,y:62,ad:'Şifreli çekmece',f:api=>{if(cek)return api.yaz('Çekmece boş.');api.kod(n,kod,()=>{cek=true;api.ekle('anah','🔑','Kapı anahtarı');api.yaz('Şifre doğru! Çekmecede kapının anahtarı var! 🔑')})}},
   {e:'🚪',x:90,y:22,s:60,ad:'Çıkış kapısı',f:api=>{if(api.secili()==='anah')api.kac('Kapıyı açtın ve gizemli evden kaçtın! 🎉');else api.yaz('Kapı kilitli. Anahtarı seçip kapıya dokun.')}}]})}
function gKutu(c){/* sihirli kutu: 4 yüz, her yüzde bir bulmaca */const kim=c.kim;let yuz='on';const D={simon:false,sira:false,denk:false,kod:false,anah:false};
 const RENK=[['#e5484d','Kırmızı'],['#f6c344','Sarı'],['#4fb36b','Yeşil'],['#4a90e2','Mavi']];const sim=[...Array(kim==='erva'?5:4)].map(()=>RI(0,3));let simGir=[];
 let tas=karis([1,2,3,4]);while(tas.join('')==='1234')tas=karis(tas);const a=RI(1,4),b=RI(2,6);const kod=[RI(1,9),a,b];/* 1: sayı yapbozundan, 2: üçgen, 3: daire */
 const ciz=()=>{const sek=[['on','Ön'],['sag','Sağ'],['arka','Arka'],['sol','Sol'],['ust','Üst']];
  let ic='';
  if(yuz==='on')ic=D.simon?'<p>✅ Renk düğmeleri çözüldü. Sağ yüzde bir kapak açıldı!</p>':`<p>Renk düğmeleri yanacak. <b>Aynı sırayla</b> bas!</p><div class="pkrow">${RENK.map(([h,n],i)=>`<button data-r="${i}" style="width:66px;height:66px;border-radius:50%;border:4px solid #0003;background:${h};opacity:.75"></button>`).join('')}</div><div class="pkrow"><button class="pkb" id="pkoyn">▶ Sırayı göster</button></div><p class="pksay">${simGir.length}/${sim.length}</p>`;
  if(yuz==='sag')ic=!D.simon?'<p>🔒 Kapak kapalı. Önce ön yüzü çöz.</p>':D.sira?`<p>✅ Sayılar dizildi! Kapağın içinde yazıyor: <b style="font-size:28px">${kod[0]}</b> (şifrenin 1. rakamı)</p>`:`<p>Taşları <b>1-2-3-4</b> diye sırala. İki taşa dokunarak yerlerini değiştir.</p><div class="pkrow">${tas.map((v,i)=>`<button data-t="${i}" class="pkb ${D._t===i?'':'g'}" style="font-size:28px;width:62px;height:62px">${v}</button>`).join('')}</div>`;
  if(yuz==='arka')ic=`<p>Kutunun arkasında gizemli işaretler:</p><div class="pkm" style="font-size:22px;text-align:center">🔺 + 🔺 = ${a*2}<br>🔺 + ⚪ = ${a+b}</div><p class="mut">Şifrenin 2. rakamı 🔺, 3. rakamı ⚪</p>`;
  if(yuz==='sol')ic=D.kod?'<p>✅ Gizli çekmece açık. İçinden bir anahtar aldın 🔑</p>':`<p>Gizli çekmecede 3 haneli şifre var: <b>Sağ yüzdeki sayı, 🔺, ⚪</b></p><div class="pkrow"><button class="pkb" id="pkkod">🔒 Şifreyi gir</button></div>`;
  if(yuz==='ust')ic=D.anah?'<p>🎉 Kutu açıldı!</p>':`<p>Üstte bir anahtar deliği var 🕳️</p><div class="pkrow"><button class="pkb" id="pkac" ${D.kod?'':'disabled style="opacity:.5"'}>🔑 Anahtarı tak</button></div>`;
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">📦 Kutu Kaçışı</span><span class="pkc">${['simon','sira','kod','anah'].filter(k=>D[k]).length}/4 kilit</span></div>
   <div class="pkm">Sihirli bir kutunun içinde hazine var! Kutuyu çevirip her yüzündeki bulmacayı çöz.</div>
   <div class="pktab">${sek.map(([k,n])=>`<button class="${yuz===k?'on':''}" data-y="${k}">${n} yüz</button>`).join('')}</div>
   <div class="pkalan" style="background:linear-gradient(135deg,#c98b4b,#8a5a2b);padding:14px;color:#fff;min-height:240px;border:6px solid #5c3a1a"><div style="background:#fff;color:#2b2540;border-radius:14px;padding:12px">${ic}</div></div></div>`;
  $$(c.host,'[data-y]').forEach(b=>b.onclick=()=>{yuz=b.dataset.y;S.tik();ciz()});
  if(yuz==='on'&&!D.simon){const goster=()=>{simGir=[];const bt=$$(c.host,'[data-r]');sim.forEach((r,i)=>c.zaman(()=>{bt[r].style.opacity=1;bt[r].style.transform='scale(1.15)';ton([330,392,494,587][r],.3);c.zaman(()=>{bt[r].style.opacity=.75;bt[r].style.transform=''},380)},i*650))};
   $(c.host,'#pkoyn').onclick=goster;$$(c.host,'[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r;ton([330,392,494,587][r],.25);b.style.opacity=1;c.zaman(()=>b.style.opacity=.75,200);
    if(sim[simGir.length]===r){simGir.push(r);$(c.host,'.pksay').textContent=simGir.length+'/'+sim.length;if(simGir.length===sim.length){D.simon=true;S.dogru();c.zaman(ciz,400)}}else{S.yanlis();simGir=[];$(c.host,'.pksay').textContent='Yanlış! Tekrar izle.'}})}
  if(yuz==='sag'&&D.simon&&!D.sira)$$(c.host,'[data-t]').forEach(b=>b.onclick=()=>{const i=+b.dataset.t;if(D._t==null){D._t=i;S.tik()}else{[tas[D._t],tas[i]]=[tas[i],tas[D._t]];D._t=null;S.tik();if(tas.join('')==='1234'){D.sira=true;S.dogru()}}ciz()});
  if(yuz==='sol'&&!D.kod)$(c.host,'#pkkod').onclick=()=>{const ov=document.createElement('div');ov.className='pkover';let g=[0,0,0];const cz=()=>{ov.innerHTML=`<div><b>🔒 Şifre</b><div class="pkrow">${g.map((v,i)=>`<div style="display:flex;flex-direction:column;gap:4px"><button class="pkb g" data-u="${i}">▲</button><div style="font-size:34px;font-weight:900">${v}</div><button class="pkb g" data-a="${i}">▼</button></div>`).join('')}</div><div class="pkrow"><button class="pkb g" id="k1">Kapat</button><button class="pkb" id="k2">Aç</button></div></div>`;
    $$(ov,'[data-u]').forEach(b=>b.onclick=()=>{g[+b.dataset.u]=(g[+b.dataset.u]+1)%10;S.tik();cz()});$$(ov,'[data-a]').forEach(b=>b.onclick=()=>{g[+b.dataset.a]=(g[+b.dataset.a]+9)%10;S.tik();cz()});$(ov,'#k1').onclick=()=>ov.remove();
    $(ov,'#k2').onclick=()=>{if(g.join('')===kod.join('')){ov.remove();D.kod=true;S.dogru();ciz()}else{S.yanlis();ov.firstElementChild.classList.remove('pksal');void ov.offsetWidth;ov.firstElementChild.classList.add('pksal')}}};cz();$(c.host,'.pkalan').appendChild(ov)};
  if(yuz==='ust'&&!D.anah&&D.kod)$(c.host,'#pkac').onclick=()=>{D.anah=true;S.zafer();ciz();kazanEkran(c.host.firstElementChild,'💎','Kutuyu açtın! İçinden parıl parıl bir hazine çıktı!',`<button class="pkb" id="pky">Yeni kutu</button>`);$(c.host,'#pky').onclick=()=>gKutu(c);c.bitti('Kutu Kaçışı bitti!')}};
 ciz()}

/* =================== DOĞRU KAPIYI BUL =================== */
function gKapi(c){const RENK=[['#e5484d','kırmızı'],['#4a90e2','mavi'],['#4fb36b','yeşil'],['#f6c344','sarı'],['#8e6bbf','mor']];let tur=0,can=3;const TOP=5;
 function el(){const n=c.kim==='erva'&&tur>=2?4:3;const K=karis(RENK).slice(0,n);const t=RI(0,n-1);const ad=i=>K[i][1];
  const havuz=[];K.forEach((k,i)=>{if(i!==t)havuz.push({y:`Hazine <b>${k[1]}</b> kapının arkasında değil.`,ok:j=>j!==i})});
  if(t!==0)havuz.push({y:'Hazine en soldaki kapıda değil.',ok:j=>j!==0});if(t!==n-1)havuz.push({y:'Hazine en sağdaki kapıda değil.',ok:j=>j!==n-1});
  K.forEach((k,i)=>{if(i<t)havuz.push({y:`Hazine, <b>${k[1]}</b> kapının sağ tarafında.`,ok:j=>j>i});if(i>t)havuz.push({y:`Hazine, <b>${k[1]}</b> kapının sol tarafında.`,ok:j=>j<i})});
  if(n===4&&(t===1||t===2))havuz.push({y:'Hazine ortadaki iki kapıdan birinde.',ok:j=>j===1||j===2});if(n===4&&(t===0||t===3))havuz.push({y:'Hazine kenardaki kapılardan birinde.',ok:j=>j===0||j===3});
  let aday=[...Array(n).keys()];const ip=[];for(const h of karis(havuz)){const y=aday.filter(h.ok);if(y.length<aday.length){ip.push(h);aday=y}if(aday.length===1)break}
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🚪 Tur ${tur+1}/${TOP}</span><span class="pkc">${'❤️'.repeat(can)}</span></div><div class="pkm"><b>🧙 Bilge baykuşun ipuçları:</b><br>${ip.map(h=>'🦉 '+h.y).join('<br>')}</div>
   <div class="pkrow" style="gap:10px;margin-top:18px">${K.map((k,i)=>`<button data-k="${i}" style="width:${n===4?70:88}px;height:140px;border:0;border-radius:40px 40px 6px 6px;background:${k[0]};box-shadow:inset 0 0 0 6px #0002,0 4px 0 #0003;position:relative;font-size:16px;color:#fff;font-weight:800;transition:transform .4s"><span style="position:absolute;right:12px;top:72px;width:10px;height:10px;border-radius:50%;background:#ffe9a8"></span><span style="position:absolute;bottom:8px;left:0;right:0">${k[1]}</span></button>`).join('')}</div><p class="pkm" id="pkk" style="text-align:center">Hazine hangi kapının arkasında? 🤔</p></div>`;
  $$(c.host,'[data-k]').forEach(b=>b.onclick=()=>{const i=+b.dataset.k;$$(c.host,'[data-k]').forEach(x=>x.disabled=true);b.style.transform='perspective(400px) rotateY(-70deg)';
   if(i===t){S.dogru();$(c.host,'#pkk').innerHTML='💰 Hazineyi buldun! Aferin!';tur++;c.zaman(()=>{if(tur>=TOP){S.zafer();kazanEkran(c.host.firstElementChild,'🏆','Bütün hazineleri buldun! Gerçek bir dedektifsin!',`<button class="pkb" id="pky">Yeniden oyna</button>`);$(c.host,'#pky').onclick=()=>{tur=0;can=3;el()};c.bitti('Doğru Kapı bitti!')}else el()},1400)}
   else{S.yanlis();can--;$(c.host,'#pkk').innerHTML=`👻 Bu kapının arkasında hayalet çıktı! Hazine <b>${ad(t)}</b> kapıdaydı. İpuçlarını dikkatle oku.`;c.zaman(()=>{if(can<=0){can=3;tur=0}el()},2400)}})}
 el()}

/* =================== ŞİFREYİ ÇÖZ =================== */
function gSifre(c){const n=c.kim==='erva'?4:3,ust=c.kim==='erva'?6:5,hak=c.kim==='erva'?9:8;let tur=0;
 function el(){const kod=karis([...Array(ust).keys()].map(x=>x+1)).slice(0,n);const ge=[];let g=[];
  const ciz=()=>{c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🔐 Şifre ${tur+1}/3</span><span class="pkc">Kalan hak: ${hak-ge.length}</span></div>
   <div class="pkm">Kasanın ${n} haneli şifresini bul! Rakamlar 1-${ust} arası ve <b>hepsi farklı</b>.<br>🟩 doğru yerde · 🟨 şifrede var ama yeri yanlış · ⬜ şifrede yok</div>
   <div style="display:flex;flex-direction:column;gap:5px;align-items:center">${ge.map(r=>`<div style="display:flex;gap:5px">${r.map(([v,k])=>`<div style="width:46px;height:46px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;background:${k===2?'#4fb36b':k===1?'#f6c344':'#d5d2de'};color:${k?'#fff':'#555'}">${v}</div>`).join('')}</div>`).join('')}
   <div style="display:flex;gap:5px">${[...Array(n)].map((_,i)=>`<div style="width:46px;height:46px;border-radius:10px;border:3px dashed #b9aef0;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;background:#fff">${g[i]||''}</div>`).join('')}</div></div>
   <div class="pkrow">${[...Array(ust)].map((_,i)=>`<button class="pkb ${g.includes(i+1)?'g':''}" data-n="${i+1}" style="width:52px;font-size:22px">${i+1}</button>`).join('')}</div>
   <div class="pkrow"><button class="pkb g" id="pksil">⌫ Sil</button><button class="pkb" id="pkdene" ${g.length<n?'disabled style="opacity:.5"':''}>Dene ✔</button></div></div>`;
   $$(c.host,'[data-n]').forEach(b=>b.onclick=()=>{const v=+b.dataset.n;if(g.length<n&&!g.includes(v)){g.push(v);S.tik();ciz()}});
   $(c.host,'#pksil').onclick=()=>{g.pop();ciz()};
   $(c.host,'#pkdene').onclick=()=>{if(g.length<n)return;const r=g.map((v,i)=>[v,kod[i]===v?2:kod.includes(v)?1:0]);ge.push(r);g=[];
    if(r.every(x=>x[1]===2)){S.zafer();tur++;ciz();kazanEkran(c.host.firstElementChild,'🔓',tur>=3?'Üç kasayı da açtın! Şifre ustasısın!':`Kasa açıldı! ${ge.length} denemede buldun.`,tur>=3?`<button class="pkb" id="pky">Yeniden</button>`:`<button class="pkb" id="pky">Sonraki kasa ›</button>`);$(c.host,'#pky').onclick=()=>{if(tur>=3)tur=0;el()};if(tur>=3)c.bitti('Şifre Çözme bitti!');return}
    if(ge.length>=hak){S.yanlis();ciz();kazanEkran(c.host.firstElementChild,'😅',`Haklar bitti! Şifre ${kod.join('')} idi.`,`<button class="pkb" id="pky">Tekrar dene</button>`);$(c.host,'#pky').onclick=el;return}S.tik();ciz()}};ciz()}
 el()}

/* =================== GİZLİ NESNELER =================== */
const TEMA={oda:{ad:'Oyuncak odası',bg:'linear-gradient(#ffe9d6,#ffd3b0)',e:['🧸','⚽','🎈','📚','✏️','🎨','🪀','🧩','🎲','🪁','🚗','🦖','👟','🧦','🎧','📷','⏰','🔦','🖍️','🎁','🧢','🍪','🥤','🕶️','🔑','🪥','🧃','🎀','🪄','🛼']},
 bahce:{ad:'Bahçe',bg:'linear-gradient(#bfe6ff 0 30%,#a6dc8b 30%)',e:['🌻','🌷','🍄','🐞','🐝','🦋','🐌','🐦','🐿️','🌳','🍎','🍐','🥕','🪺','🪱','🐸','🌼','🍓','🪨','🦔','🐛','🌵','🍁','🌰','🐇','🐢','🪴','🦆','🐈','🏡']},
 deniz:{ad:'Deniz dibi',bg:'linear-gradient(#7fd3f0,#1d6fa5)',e:['🐠','🐟','🐡','🦀','🐙','🦑','🐚','⭐','🐬','🐳','🦈','🪸','🐢','🦞','🦐','🪼','🧜‍♀️','⚓','💎','🏺','🔱','🧭','🪙','🦭','🐋','🫧','🌊','🧰','🗝️','🐊']}};
function gGizli(c){let sira=0;const ad=Object.keys(TEMA);
 function el(){const T=TEMA[ad[sira%3]];const nh=c.kim==='erva'?6:5;const hedef=karis(T.e).slice(0,nh);const diger=T.e.filter(e=>!hedef.includes(e));
  const cols=c.kim==='erva'?7:6,rows=c.kim==='erva'?9:8;const yer=karis([...Array(cols*rows).keys()]);const hy=new Set(yer.slice(0,nh));let bul=0,ipucu=2;
  const it=yer.map((p,i)=>{const x=(p%cols+.5)/cols*100+R(-4,4),y=(Math.floor(p/cols)+.5)/rows*100+R(-3,3);const h=i<nh?hedef[i]:pick(diger);return {x,y,e:h,hedef:i<nh,r:R(-35,35),s:R(24,c.kim==='erva'?34:40)}});
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🔍 ${T.ad} ${sira%3+1}/3</span><button class="pkb g" id="pkip">💡 İpucu (${ipucu})</button></div>
   <div class="pkm">Bunları bul: <span id="pkh" style="font-size:26px">${hedef.map(e=>`<span data-h="${e}">${e}</span>`).join(' ')}</span></div>
   <div class="pkalan" id="pkg" style="height:${c.kim==='erva'?460:430}px;background:${T.bg}">${it.map((o,i)=>`<span data-i="${i}" style="position:absolute;left:${o.x}%;top:${o.y}%;transform:translate(-50%,-50%) rotate(${o.r}deg);font-size:${o.s}px;cursor:pointer">${o.e}</span>`).join('')}</div></div>`;
  $$(c.host,'[data-i]').forEach(s=>s.onclick=()=>{const o=it[+s.dataset.i];if(o.bulundu)return;
   if(o.hedef){o.bulundu=true;bul++;S.dogru();s.style.outline='4px solid #4fb36b';s.style.borderRadius='50%';s.style.background='#fffa';const h=$(c.host,`[data-h="${o.e}"]`);if(h){h.style.opacity=.25;h.style.textDecoration='line-through'}
    if(bul===nh){S.zafer();sira++;kazanEkran(c.host.firstElementChild,'🔍',sira%3===0?'Üç sahnedeki bütün gizli nesneleri buldun! Keskin gözlüsün!':'Hepsini buldun!',`<button class="pkb" id="pky">${sira%3===0?'Yeniden oyna':'Sonraki sahne ›'}</button>`);$(c.host,'#pky').onclick=el;if(sira%3===0)c.bitti('Gizli Nesneler bitti!')}}
   else{S.yanlis();s.classList.remove('pksal');void s.offsetWidth;s.classList.add('pksal')}});
  $(c.host,'#pkip').onclick=()=>{if(ipucu<=0)return;const i=it.findIndex(o=>o.hedef&&!o.bulundu);if(i<0)return;ipucu--;$(c.host,'#pkip').textContent=`💡 İpucu (${ipucu})`;const s=$(c.host,`[data-i="${i}"]`);s.style.transition='transform .3s';s.style.transform+=' scale(1.8)';c.zaman(()=>{s.style.transform=s.style.transform.replace(' scale(1.8)','')},900)}}
 el()}

/* =================== ZEKA KÜPÜ =================== */
function gKup(c){const RK=['#e5484d','#f6c344','#4a90e2'];let sev=0;const KAR=c.kim==='erva'?[5,8,12]:[3,5,7];
 function el(){let g=[0,0,0,1,1,1,2,2,2];let ham=0;
  const sat=(r,d)=>{const s=g.slice(r*3,r*3+3);const n=d>0?[s[2],s[0],s[1]]:[s[1],s[2],s[0]];g.splice(r*3,3,...n)},sut=(k,d)=>{const s=[g[k],g[k+3],g[k+6]];const n=d>0?[s[2],s[0],s[1]]:[s[1],s[2],s[0]];[g[k],g[k+3],g[k+6]]=n};
  const tamam=()=>[0,1,2].every(r=>g[r*3]===g[r*3+1]&&g[r*3]===g[r*3+2]);
  do{for(let i=0;i<KAR[sev];i++){const t=RI(0,3);t<2?sat(RI(0,2),t?1:-1):sut(RI(0,2),t===2?1:-1)}}while(tamam());
  const ciz=()=>{const ok=(icon,a)=>`<button data-a="${a}" style="border:0;background:#efeaff;border-radius:10px;font-size:20px;color:#4a3f75;font-weight:900">${icon}</button>`;
   c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🧊 Zeka Küpü ${sev+1}/3</span><span class="pkc">Hamle: ${ham}</span></div><div class="pkm">Her <b>satır</b> tek renk olsun! Okları kullanarak satırları ve sütunları kaydır.</div>
    <div style="display:grid;grid-template-columns:44px repeat(3,74px) 44px;grid-template-rows:40px repeat(3,74px) 40px;gap:6px;justify-content:center">
    <span></span>${[0,1,2].map(k=>ok('▲','u'+k)).join('')}<span></span>
    ${[0,1,2].map(r=>ok('◀','l'+r)+[0,1,2].map(k=>`<div style="background:${RK[g[r*3+k]]};border-radius:14px;box-shadow:inset 0 -6px 0 #0002,0 2px 4px #0003"></div>`).join('')+ok('▶','r'+r)).join('')}
    <span></span>${[0,1,2].map(k=>ok('▼','d'+k)).join('')}<span></span></div></div>`;
   $$(c.host,'[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,i=+a[1];({l:()=>sat(i,-1),r:()=>sat(i,1),u:()=>sut(i,-1),d:()=>sut(i,1)})[a[0]]();ham++;S.tik();ciz();
    if(tamam()){S.zafer();sev++;const son=sev>=3;kazanEkran(c.host.firstElementChild,'🧊',son?'Zeka küpünün bütün seviyelerini çözdün! Dâhisin!':`Çözdün! ${ham} hamle.`,`<button class="pkb" id="pky">${son?'Yeniden':'Sonraki seviye ›'}</button>`);$$(c.host,'[data-a]').forEach(x=>x.disabled=true);$(c.host,'#pky').onclick=()=>{if(son)sev=0;el()};if(son)c.bitti('Zeka Küpü bitti!')}})};ciz()}
 el()}

/* =================== KÖPRÜDEN GEÇ =================== */
function gKopru(c){let sev=0;const SAT=[5,7,9],GEN=[2,2,3];
 function el(){const n=SAT[sev],w=GEN[sev];const yol=[...Array(n)].map(()=>RI(0,w-1));let cur=-1,kilit=true;
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🌉 Köprü ${sev+1}/3</span><span class="pkc" id="pkd">Yolu izle!</span></div><div class="pkm" id="pkm">Sağlam tahtalar parlayacak. Sırayı aklında tut, sonra aşağıdan yukarı doğru o tahtalara bas!</div>
   <div class="pkalan" style="background:linear-gradient(#7fd3f0,#2b86c5);padding:10px 0"><div style="text-align:center;font-size:30px">🏝️ Karşı kıyı</div>
   <div id="pkk" style="display:flex;flex-direction:column-reverse;gap:8px;align-items:center;padding:8px 0">${yol.map((_,r)=>`<div style="display:flex;gap:10px">${[...Array(w)].map((_,k)=>`<button data-r="${r}" data-k="${k}" style="width:${w===3?82:104}px;height:44px;border:0;border-radius:8px;background:repeating-linear-gradient(90deg,#b07a45 0 20px,#9a6636 20px 22px);box-shadow:0 4px 0 #6b4423;transition:all .2s;font-size:26px"></button>`).join('')}</div>`).join('')}</div>
   <div style="text-align:center;font-size:34px" id="pkbas">🧍‍♀️<br><small style="font-size:14px;color:#fff">Başlangıç</small></div></div></div>`;
  const tah=(r,k)=>$(c.host,`[data-r="${r}"][data-k="${k}"]`);
  const goster=hiz=>{kilit=true;$(c.host,'#pkd').textContent='👀 İzle!';yol.forEach((k,r)=>c.zaman(()=>{const t=tah(r,k);t.style.background='#ffe066';t.style.boxShadow='0 0 18px #fff58a';ton(400+r*60,.15);c.zaman(()=>{t.style.background='';t.style.boxShadow=''},hiz*.9)},r*hiz));c.zaman(()=>{kilit=false;$(c.host,'#pkd').textContent='Şimdi sen!'},n*hiz+200)};
  const kisi=()=>{$$(c.host,'[data-r]').forEach(b=>{if(b.textContent==='🧍‍♀️')b.textContent=''});$(c.host,'#pkbas').firstChild.textContent=cur<0?'🧍‍♀️':'';if(cur>=0)tah(cur,yol[cur]).textContent='🧍‍♀️'};
  $$(c.host,'[data-r]').forEach(b=>b.onclick=()=>{if(kilit)return;const r=+b.dataset.r,k=+b.dataset.k;if(r!==cur+1)return;
   if(yol[r]===k){cur=r;S.adim();ton(500+r*50,.1);kisi();if(cur===n-1){kilit=true;S.zafer();sev++;const son=sev>=3;kazanEkran(c.host.firstElementChild,'🏝️',son?'Bütün köprüleri geçtin! Hafızan süper!':'Karşıya geçtin!',`<button class="pkb" id="pky">${son?'Yeniden':'Sonraki köprü ›'}</button>`);$(c.host,'#pky').onclick=()=>{if(son)sev=0;el()};if(son)c.bitti('Köprüden Geç bitti!')}}
   else{kilit=true;S.yanlis();b.style.background='transparent';b.style.boxShadow='none';b.textContent='💦';$(c.host,'#pkm').textContent='Şıp! Kırık tahta! Suya düştün. Yolu bir daha izle.';c.zaman(()=>{b.textContent='';b.style.background='';b.style.boxShadow='';cur=-1;kisi();goster(650)},1300)}});
  c.zaman(()=>goster(sev===0?900:750),600)}
 el()}

/* =================== ENGELLERDEN KAÇ =================== */
function gEngel(c){const W=Math.min(640,c.host.clientWidth||360),H=280;
 c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc" id="pks">⭐ 0</span><span class="pkc" id="pkc">❤️❤️❤️</span><span class="pkc" id="pkg">Hedef: 25 engel</span></div><canvas id="pkcv" width="${W*2}" height="${H*2}" style="width:100%;border-radius:18px;touch-action:none;background:#bfe6ff"></canvas><div class="pkm">Ekrana dokun: zıpla! İki kere dokun: çift zıpla! Yıldızları ⭐ topla.</div><div class="pkrow"><button class="pkb" id="pkb">▶ Başla</button></div></div>`;
 const cv=$(c.host,'#pkcv'),x=cv.getContext('2d');x.scale(2,2);const ZM=H-50;let ol={},oyn=false;
 const yeni=()=>{ol={y:ZM,vy:0,zip:0,engel:[],yild:[],hiz:200,sayac:0,gecen:0,can:3,puan:0,t:0,bulut:[[60,40],[260,70],[480,30]],dok:0}};yeni();
 const zipla=()=>{if(!oyn)return;if(ol.zip<2){ol.vy=-520;ol.zip++;S.boing()}};
 c.dinle(cv,'pointerdown',e=>{e.preventDefault();zipla()});c.dinle(document,'keydown',e=>{if(e.code==='Space'||e.key==='ArrowUp'){e.preventDefault();zipla()}});
 $(c.host,'#pkb').onclick=()=>{yeni();oyn=true;$(c.host,'#pkb').style.display='none'};
 const ENG=['🌵','🪨','📦','🦔','🍄'];
 c.dongu(dt=>{x.clearRect(0,0,W,H);x.fillStyle='#bfe6ff';x.fillRect(0,0,W,H);x.font='34px serif';ol.bulut.forEach(b=>{b[0]-=dt*20;if(b[0]<-60)b[0]=W+20;x.fillText('☁️',b[0],b[1])});
  x.fillStyle='#7cc46a';x.fillRect(0,ZM,W,H-ZM);x.fillStyle='#5aa04b';for(let i=0;i<W;i+=24)x.fillRect((i-(ol.t*ol.hiz)%24+24)%W,ZM,12,4);
  if(oyn){ol.t+=dt;ol.hiz=200+ol.gecen*7;ol.vy+=1500*dt;ol.y+=ol.vy*dt;if(ol.y>=ZM){ol.y=ZM;ol.vy=0;ol.zip=0}
   ol.sayac-=dt;if(ol.sayac<=0){ol.engel.push({x:W+20,e:pick(ENG),gec:false});ol.sayac=R(1.1,2)*220/ol.hiz*1.3;if(Math.random()<.5)ol.yild.push({x:W+20+R(40,120),y:ZM-R(80,150)})}
   ol.engel.forEach(o=>{o.x-=ol.hiz*dt;if(!o.gec&&o.x<40){o.gec=true;ol.gecen++;$(c.host,'#pkg').textContent=`Engel: ${ol.gecen}/25`}if(!o.vur&&Math.abs(o.x-60)<24&&ol.y>ZM-30){o.vur=true;ol.can--;S.yanlis();$(c.host,'#pkc').textContent='❤️'.repeat(Math.max(0,ol.can))+'🖤'.repeat(3-Math.max(0,ol.can));if(navigator.vibrate)navigator.vibrate(80)}});
   ol.yild.forEach(s=>{s.x-=ol.hiz*dt;if(!s.al&&Math.abs(s.x-60)<26&&Math.abs(s.y-(ol.y-20))<30){s.al=true;ol.puan++;S.tik();$(c.host,'#pks').textContent='⭐ '+ol.puan}});
   ol.engel=ol.engel.filter(o=>o.x>-40);ol.yild=ol.yild.filter(s=>s.x>-40&&!s.al);
   if(ol.can<=0){oyn=false;kazanEkran(c.host.firstElementChild,'😵',`Canların bitti! ${ol.gecen} engel geçtin.`,'');const b=$(c.host,'#pkb');b.style.display='';b.textContent='↻ Tekrar oyna'}
   if(ol.gecen>=25){oyn=false;S.zafer();kazanEkran(c.host.firstElementChild,'🏆',`Harika! 25 engeli geçtin ve ${ol.puan} yıldız topladın!`,'');const b=$(c.host,'#pkb');b.style.display='';b.textContent='↻ Tekrar oyna';c.bitti('Engellerden Kaç bitti!')}}
  x.font='34px serif';x.textAlign='center';x.textBaseline='bottom';ol.engel.forEach(o=>x.fillText(o.e,o.x,ZM+4));x.font='28px serif';ol.yild.forEach(s=>x.fillText('⭐',s.x,s.y));
  x.save();x.translate(60,ol.y+4);x.scale(-1,1);x.font='42px serif';x.fillText(ol.zip?'🧚‍♀️':'🏃‍♀️',0,0);x.restore();
  if(!oyn&&!ol.t){x.fillStyle='#fff';x.font='bold 22px sans-serif';x.fillText('Başla tuşuna bas!',W/2,H/2)}})}

/* =================== ÖMER'İN OYUNLARI =================== */
const RENKLER=[['#e5484d','Kırmızı'],['#4a90e2','Mavi'],['#f6c344','Sarı'],['#4fb36b','Yeşil'],['#f28c38','Turuncu'],['#8e6bbf','Mor'],['#ef6fa0','Pembe']];
let ISIM='';const aferin=()=>ISIM&&Math.random()<.65?pick(['Aferin','Süpersin','Bravo','Harikasın','Çok güzel'])+' '+ISIM+'!':pick(['Aferin!','Süpersin!','Bravo!','Harikasın!','Çok güzel!']);
/* balon ve baloncuk: uçan şeyleri patlat */
function gUcan(c,tur){const H=Math.round(Math.min(560,innerHeight*.66));let pat=0,odul=false;const alan=document.createElement('div');
 c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">${tur==='balon'?'🎈 Renkli Balonlar':'🫧 Baloncuk Patlatma'}</span><span class="pkc" id="pks">💥 0</span></div><div class="pkalan" id="pka" style="height:${H}px;background:${tur==='balon'?'linear-gradient(#8fd3ff,#e3f6ff)':'linear-gradient(#a8e6ff,#6cc4f0)'}"></div></div>`;
 const A=$(c.host,'#pka');const W=()=>A.clientWidth;const L=[];
 const ekle=()=>{const[h,n]=pick(RENKLER);const r=tur==='balon'?R(34,46):R(26,52);const el=document.createElement('div');const ic=tur==='baloncuk'&&Math.random()<.35?pick(['🐟','⭐','🦆','🐞','🌸','🍓']):'';
  el.innerHTML=tur==='balon'?`<svg width="${r*2}" height="${r*2.9}" viewBox="0 0 40 58"><path d="M20 2C9 2 2 11 2 21c0 12 10 21 18 23c8-2 18-11 18-23C38 11 31 2 20 2z" fill="${h}"/><ellipse cx="13" cy="14" rx="4" ry="7" fill="#fff" opacity=".45"/><path d="M18 44l2 3l2-3z" fill="${h}"/><path d="M20 47q-4 5 0 10" stroke="#888" fill="none"/></svg>`
   :`<div style="width:${r*2}px;height:${r*2}px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fffc,${h}55 45%,${h}22 70%,#fff6);border:2px solid #fff9;display:flex;align-items:center;justify-content:center;font-size:${r*.9}px">${ic}</div>`;
  el.style.cssText=`position:absolute;left:0;top:0;will-change:transform;cursor:pointer;touch-action:none`;const o={el,x:R(0,W()-r*2),y:H+10,v:R(45,85),f:R(0,6),r,h,n,ic};
  el.addEventListener('pointerdown',e=>{e.preventDefault();patla(o)});A.appendChild(el);L.push(o)};
 const patla=o=>{if(o.p)return;o.p=true;S.pop();pat++;$(c.host,'#pks').textContent='💥 '+pat;if(tur==='balon'||Math.random()<.5)soyle(o.n);
  const b=document.createElement('div');b.textContent=o.ic||(tur==='balon'?'💥':'✨');b.style.cssText=`position:absolute;left:${o.x+o.r-20}px;top:${o.y+o.r-20}px;font-size:40px;transition:all .6s;pointer-events:none`;A.appendChild(b);requestAnimationFrame(()=>{b.style.opacity=0;b.style.transform=o.ic?'translateY(120px)':'scale(1.8)'});c.zaman(()=>b.remove(),700);o.el.remove();
  if(pat>=15&&!odul){odul=true;S.zafer();soyle(aferin(),1);c.bitti(tur==='balon'?'Balonları patlattın!':'Baloncukları patlattın!')}};
 c.aralik(()=>{if(L.filter(o=>!o.p).length<(tur==='balon'?7:10))ekle()},tur==='balon'?700:450);
 c.dongu((dt,t)=>{for(const o of L){if(o.p)continue;o.y-=o.v*dt;const dx=Math.sin(t/700+o.f)*(tur==='balon'?10:18);o.el.style.transform=`translate(${o.x+dx}px,${o.y}px)`;if(o.y<-o.r*3){o.p=true;o.el.remove()}}for(let i=L.length-1;i>=0;i--)if(L[i].p)L.splice(i,1)})}
/* çiçek sulama */
function gCicek(c){const CI=['🌷','🌻','🌹','🌼','🌸','🌺'];let P=[...Array(5)].map(()=>({s:0,c:pick(CI)}));let kilit=false,bitti=false;
 const ciz=()=>{c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">💧 Çiçekleri Sula</span><span class="pkc">${P.filter(p=>p.s>=3).length}/5 🌼</span></div><div class="pkalan" id="pka" style="height:380px;background:linear-gradient(#9fdcff 0 58%,#8bd174 58%)">
  <div style="position:absolute;right:16px;top:10px;font-size:56px;${P.every(p=>p.s>=3)?'animation:pkdon 3s linear infinite':''}">${P.every(p=>p.s>=3)?'🌞':'⛅'}</div>
  <div style="position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:space-around;align-items:flex-end">${P.map((p,i)=>`<button data-i="${i}" style="background:none;border:0;display:flex;flex-direction:column;align-items:center;touch-action:manipulation"><span style="font-size:${[0,30,42,64][p.s]}px;height:72px;display:flex;align-items:flex-end;transition:font-size .4s">${['','🌱','🌿',p.c][p.s]}</span><span style="font-size:46px;margin-top:-6px">🪴</span></button>`).join('')}</div>
  ${P.every(p=>p.s>=3)?'<div style="position:absolute;left:20%;top:30%;font-size:34px" class="pkzip">🦋</div><div style="position:absolute;left:62%;top:22%;font-size:30px" class="pkzip">🐝</div>':''}</div>
  <div class="pkm" style="text-align:center">Saksıya dokun, sula! 💧 ${P.every(p=>p.s>=3)?'<br><button class="pkb" id="pky">Yeniden ek 🌱</button>':''}</div></div>`;
  $$(c.host,'[data-i]').forEach(b=>b.onclick=()=>{if(kilit)return;const p=P[+b.dataset.i];if(p.s>=3){S.boing();soyle(pick(['Ne güzel çiçek!','Mis gibi kokuyor!']));b.firstElementChild.classList.remove('pkzip');void b.offsetWidth;b.firstElementChild.classList.add('pkzip');return}kilit=true;
   const r=b.getBoundingClientRect(),a=$(c.host,'#pka').getBoundingClientRect();const k=document.createElement('div');k.style.cssText=`position:absolute;left:${r.left-a.left-6}px;top:${r.top-a.top-34}px;font-size:46px;transform:rotate(-30deg);pointer-events:none`;k.innerHTML='🚿';$(c.host,'#pka').appendChild(k);S.su();
   for(let i=0;i<6;i++){const d=document.createElement('div');d.textContent='💧';d.style.cssText=`position:absolute;left:${r.left-a.left+R(4,40)}px;top:${r.top-a.top}px;font-size:16px;transition:transform .6s ease-in,opacity .6s;pointer-events:none`;$(c.host,'#pka').appendChild(d);c.zaman(()=>{d.style.transform='translateY(50px)';d.style.opacity=0},i*80)}
   c.zaman(()=>{p.s++;kilit=false;if(p.s===3){S.dogru();soyle(aferin()+' Çiçek açtı!',1)}if(P.every(q=>q.s>=3)&&!bitti){bitti=true;S.zafer();c.bitti('Bütün çiçekler açtı!')}ciz()},800)});
  const y=$(c.host,'#pky');if(y)y.onclick=()=>{P=[...Array(5)].map(()=>({s:0,c:pick(CI)}));bitti=false;ciz()}};ciz()}
/* hayvan sesleri */
const HAYVAN=[['🐶','Köpek','Hav hav'],['🐱','Kedi','Miyav'],['🐮','İnek','Möööö'],['🐑','Koyun','Meeee'],['🦆','Ördek','Vak vak'],['🐔','Tavuk','Gıt gıt gıdak'],['🐴','At','İhihihi'],['🦁','Aslan','Grrrr'],['🐸','Kurbağa','Vırak vırak'],['🐝','Arı','Vızzzz'],['🐷','Domuz','Oink oink'],['🐓','Horoz','Ü ürü üüü']];
function gHayvan(c){let dog=0;function el(){const sec=karis(HAYVAN).slice(0,3);const h=pick(sec);let bitt=false;
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🐾 Hayvan Sesleri</span><span class="pkc">⭐ ${dog}/8</span></div><div class="pkm" style="text-align:center;font-size:20px"><b>"${h[2]}!"</b> diyen hangisi? <button class="pkb g" id="pkt">🔊</button></div><div class="pkgrid" style="grid-template-columns:repeat(3,1fr)">${sec.map((a,i)=>`<button class="pkkart" data-i="${i}" style="font-size:72px">${a[0]}</button>`).join('')}</div></div>`;
  const sor=()=>soyle(`${h[2]}! ${h[1]} nerede?`,1);sor();$(c.host,'#pkt').onclick=sor;
  $$(c.host,'[data-i]').forEach(b=>b.onclick=()=>{if(bitt)return;const a=sec[+b.dataset.i];b.classList.remove('pkzip','pksal');void b.offsetWidth;
   if(a===h){bitt=true;b.classList.add('pkzip');S.dogru();soyle(`${aferin()} ${a[1]} ${a[2]} der!`,1);dog++;c.zaman(()=>{if(dog>=8){S.zafer();kazanEkran(c.host.firstElementChild,'🏆','Bütün hayvanları buldun!',`<button class="pkb" id="pky">Yeniden</button>`);$(c.host,'#pky').onclick=()=>{dog=0;el()};c.bitti('Hayvan seslerini buldun!')}else el()},2200)}
   else{b.classList.add('pksal');soyle(`Bu ${a[1]}, ${a[2]} der.`,1)}})}el()}
/* renkler ve şekiller */
const SEKIL={Daire:'<circle cx="50" cy="50" r="40"/>',Kare:'<rect x="12" y="12" width="76" height="76" rx="6"/>',Üçgen:'<path d="M50 8L94 88H6Z"/>',Yıldız:'<path d="M50 6L62 38L96 38L68 58L78 92L50 72L22 92L32 58L4 38L38 38Z"/>',Kalp:'<path d="M50 88C10 60 4 34 22 20C36 10 48 20 50 30C52 20 64 10 78 20C96 34 90 60 50 88Z"/>',Dikdörtgen:'<rect x="6" y="26" width="88" height="48" rx="6"/>'};
function gSec(c,tur){let dog=0;function el(){let sec,hedef,soru,cizim;
  if(tur==='renk'){sec=karis(RENKLER).slice(0,3);hedef=pick(sec);soru=`${hedef[1]}ı bul!`.replace('Sarıı','Sarıyı').replace('Morı','Moru').replace('Pembeı','Pembeyi').replace('Turuncuı','Turuncuyu').replace('Yeşilı','Yeşili').replace('Kırmızıı','Kırmızıyı').replace('Maviı','Maviyi');
   const nes=pick(['⬤','balon','araba']);cizim=r=>nes==='balon'?`<svg viewBox="0 0 40 58" width="90"><path d="M20 2C9 2 2 11 2 21c0 12 10 21 18 23c8-2 18-11 18-23C38 11 31 2 20 2z" fill="${r[0]}"/><ellipse cx="13" cy="14" rx="4" ry="7" fill="#fff" opacity=".45"/></svg>`:nes==='araba'?`<svg viewBox="0 0 100 60" width="110"><rect x="5" y="24" width="90" height="24" rx="10" fill="${r[0]}"/><path d="M24 24l10-16h30l10 16z" fill="${r[0]}"/><path d="M30 24l7-11h11v11zM52 24v-11h10l7 11z" fill="#cdeeff"/><circle cx="26" cy="50" r="9" fill="#333"/><circle cx="74" cy="50" r="9" fill="#333"/></svg>`:`<svg viewBox="0 0 100 100" width="96"><circle cx="50" cy="50" r="44" fill="${r[0]}"/><circle cx="36" cy="42" r="6" fill="#fff"/><circle cx="64" cy="42" r="6" fill="#fff"/><circle cx="36" cy="43" r="3"/><circle cx="64" cy="43" r="3"/><path d="M34 62q16 14 32 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`}
  else{const ad=karis(Object.keys(SEKIL)).slice(0,3);sec=ad.map(a=>[a,pick(RENKLER)[0]]);hedef=pick(sec);soru={Daire:'Daireyi',Kare:'Kareyi',Üçgen:'Üçgeni',Yıldız:'Yıldızı',Kalp:'Kalbi',Dikdörtgen:'Dikdörtgeni'}[hedef[0]]+' bul!';cizim=r=>`<svg viewBox="0 0 100 100" width="96"><g fill="${r[1]}" stroke="#0002" stroke-width="3">${SEKIL[r[0]]}</g></svg>`}
  let bitt=false;c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">${tur==='renk'?'🎨 Renkleri Öğren':'🔷 Şekilleri Tanı'}</span><span class="pkc">⭐ ${dog}/8</span></div><div class="pkm" style="text-align:center;font-size:22px"><b>${soru}</b> <button class="pkb g" id="pkt">🔊</button></div><div class="pkgrid" style="grid-template-columns:repeat(3,1fr)">${sec.map((r,i)=>`<button class="pkkart" data-i="${i}">${cizim(r)}</button>`).join('')}</div></div>`;
  soyle(soru,1);$(c.host,'#pkt').onclick=()=>soyle(soru,1);
  $$(c.host,'[data-i]').forEach(b=>b.onclick=()=>{if(bitt)return;const r=sec[+b.dataset.i];b.classList.remove('pkzip','pksal');void b.offsetWidth;
   if(r===hedef){bitt=true;b.classList.add('pkzip');S.dogru();soyle(`${aferin()} ${tur==='renk'?r[1]:r[0]}!`,1);dog++;c.zaman(()=>{if(dog>=8){S.zafer();kazanEkran(c.host.firstElementChild,'🏆',tur==='renk'?'Renkleri öğrendin!':'Şekilleri öğrendin!',`<button class="pkb" id="pky">Yeniden</button>`);$(c.host,'#pky').onclick=()=>{dog=0;el()};c.bitti(tur==='renk'?'Renkleri öğrendin!':'Şekilleri öğrendin!')}else el()},1800)}
   else{b.classList.add('pksal');soyle(`Bu ${tur==='renk'?r[1].toLocaleLowerCase('tr'):r[0].toLocaleLowerCase('tr')}.`,1)}})}el()}
/* bebek piyanosu */
function gPiyano(c){const N=[[262,'Do','#e5484d','🐶'],[294,'Re','#f28c38','🐱'],[330,'Mi','#f6c344','🐥'],[349,'Fa','#4fb36b','🐸'],[392,'Sol','#4ab3c9','🐳'],[440,'La','#4a90e2','🐘'],[494,'Si','#8e6bbf','🦄'],[523,'Do','#ef6fa0','🐷']];let say=0,odul=false,calan=false;
 const SARKI=[0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0];
 c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🎹 Bebek Piyanosu</span><button class="pkb" id="pks">🎵 Şarkı çal</button></div><div id="pkh" style="display:flex;justify-content:space-around;font-size:34px;height:56px;align-items:flex-end">${N.map((n,i)=>`<span data-h="${i}">${n[3]}</span>`).join('')}</div>
  <div style="display:flex;gap:4px;height:${Math.min(320,innerHeight*.45)}px">${N.map((n,i)=>`<button data-n="${i}" style="flex:1;border:0;border-radius:0 0 16px 16px;background:${n[2]};box-shadow:inset 0 -14px 0 #0002;color:#fff;font-weight:900;font-size:16px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:18px;touch-action:none;transition:transform .08s">${n[1]}</button>`).join('')}</div></div>`;
 const cal=i=>{const n=N[i];ton(n[0],.6,'triangle',.25);ton(n[0]*2,.4,'sine',.06);const b=$(c.host,`[data-n="${i}"]`),h=$(c.host,`[data-h="${i}"]`);b.style.transform='scaleY(.96) translateY(4px)';c.zaman(()=>b.style.transform='',140);h.classList.remove('pkzip');void h.offsetWidth;h.classList.add('pkzip')};
 $$(c.host,'[data-n]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();cal(+b.dataset.n);say++;if(say>=25&&!odul){odul=true;c.bitti('Piyanist Ömer!')}}));
 $(c.host,'#pks').onclick=()=>{if(calan)return;calan=true;SARKI.forEach((n,i)=>c.zaman(()=>{if(n>=0)cal(n);if(i===SARKI.length-1)calan=false},i*420))}}
/* Ömer'in yapbozu */
const RESIM=[['🚗','#9ed0f5','Araba'],['🦁','#ffe08a','Aslan'],['🏠','#bde8a6','Ev'],['🐟','#7fd3f0','Balık'],['🦒','#ffd9b0','Zürafa'],['🚂','#e0d4ff','Tren']];
function gOYapboz(c){let sira=0;const resim=karis(RESIM);
 function el(){const r=resim[sira%resim.length];let yerl=0;const P=[[0,0],[100,0],[0,100],[100,100]].map((h,i)=>({i,h,x:0,y:0,s:.5,ok:false}));const tep=karis([0,1,2,3]);P.forEach((p,k)=>{const j=tep.indexOf(p.i);p.x=8+j*52;p.y=232});
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🧩 Yapboz ${sira%4+1}/4</span><span class="pkc">${r[2]}</span></div><svg class="pksvg" id="pkv" viewBox="0 0 220 300" style="background:#fff8ee"><defs>${P.map(p=>`<clipPath id="pkc${p.i}"><rect x="${p.h[0]}" y="${p.h[1]}" width="100" height="100"/></clipPath>`).join('')}<g id="pkres"><rect width="200" height="200" fill="${r[1]}"/><text x="100" y="112" font-size="150" text-anchor="middle" dominant-baseline="middle">${r[0]}</text></g></defs>
   <g transform="translate(10 10)"><use href="#pkres" opacity=".18"/><path d="M100 0V200M0 100H200" stroke="#0003" stroke-dasharray="4 4"/><rect width="200" height="200" fill="none" stroke="#0004" stroke-width="2" rx="4"/></g>
   ${P.map(p=>`<g data-p="${p.i}" style="cursor:grab"><g clip-path="url(#pkc${p.i})" transform="translate(${-p.h[0]} ${-p.h[1]})"><use href="#pkres"/></g><rect x="0" y="0" width="100" height="100" fill="none" stroke="#fff" stroke-width="3"/></g>`).join('')}</svg><div class="pkm" style="text-align:center">Parçaları sürükleyip resmi tamamla!</div></div>`;
  const svg=$(c.host,'#pkv');const g=i=>$(c.host,`[data-p="${i}"]`);const yer=p=>g(p.i).setAttribute('transform',`translate(${p.x} ${p.y}) scale(${p.s})`);P.forEach(yer);
  const nokta=e=>{const m=svg.getScreenCTM().inverse();const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m)};let tut=null;
  P.forEach(p=>g(p.i).addEventListener('pointerdown',e=>{if(p.ok)return;e.preventDefault();const q=nokta(e);p.s=1;tut={p,dx:q.x-p.x-0,dy:q.y-p.y};tut.dx=50;tut.dy=50;p.x=q.x-50;p.y=q.y-50;yer(p);svg.appendChild(g(p.i));S.tik()}));
  c.dinle(svg,'pointermove',e=>{if(!tut)return;e.preventDefault();const q=nokta(e);tut.p.x=q.x-tut.dx;tut.p.y=q.y-tut.dy;yer(tut.p)});
  const birak=()=>{if(!tut)return;const p=tut.p;tut=null;const hx=10+p.h[0],hy=10+p.h[1];if(Math.hypot(p.x-hx,p.y-hy)<38){p.x=hx;p.y=hy;p.ok=true;yer(p);S.dogru();yerl++;if(yerl===4){S.zafer();soyle(aferin()+' '+r[2]+'!',1);sira++;c.zaman(()=>{kazanEkran(c.host.firstElementChild,r[0],sira%4===0?'Dört yapbozu da bitirdin!':'Tamamladın!',`<button class="pkb" id="pky">${sira%4===0?'Yeniden':'Sonraki ›'}</button>`);$(c.host,'#pky').onclick=el;if(sira%4===0)c.bitti('Yapbozları bitirdin!')},500)}}else{p.s=.5;const j=tep.indexOf(p.i);p.x=8+j*52;p.y=232;yer(p)}};
  c.dinle(svg,'pointerup',birak);c.dinle(svg,'pointercancel',birak)}
 el()}
/* renkli arabalar */
function gArabalar(c){const H=360;let say=0,odul=false;
 c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🚗 Renkli Arabalar</span><span class="pkc" id="pks">📯 0</span></div><div class="pkalan" id="pka" style="height:${H}px;background:linear-gradient(#9fdcff 0 30%,#8bd174 30% 38%,#666 38% 92%,#8bd174 92%)"><div style="position:absolute;left:0;right:0;top:64%;border-top:6px dashed #fff8"></div><div style="position:absolute;left:8%;top:8%;font-size:34px">🌳</div><div style="position:absolute;left:58%;top:6%;font-size:36px">🏡</div></div><div class="pkm" style="text-align:center">Arabaya dokun, korna çalsın! 📯</div></div>`;
 const A=$(c.host,'#pka');const L=[];
 const ekle=()=>{const[h,n]=pick(RENKLER);const serit=Math.random()<.5?0:1;const el=document.createElement('div');const tip=Math.random();
  el.innerHTML=tip<.7?`<svg width="120" height="70" viewBox="0 0 100 60"><rect x="5" y="24" width="90" height="24" rx="10" fill="${h}"/><path d="M24 24l10-16h30l10 16z" fill="${h}"/><path d="M30 24l7-11h11v11zM52 24v-11h10l7 11z" fill="#cdeeff"/><circle cx="26" cy="50" r="9" fill="#333"/><circle cx="74" cy="50" r="9" fill="#333"/><circle cx="26" cy="50" r="4" fill="#ccc"/><circle cx="74" cy="50" r="4" fill="#ccc"/><circle cx="92" cy="34" r="3" fill="#ffe9a8"/></svg>`:`<svg width="150" height="80" viewBox="0 0 120 64"><rect x="4" y="8" width="100" height="40" rx="8" fill="${h}"/><rect x="80" y="14" width="18" height="14" rx="3" fill="#cdeeff"/><rect x="12" y="14" width="60" height="14" rx="3" fill="#fff6"/><circle cx="24" cy="52" r="10" fill="#333"/><circle cx="84" cy="52" r="10" fill="#333"/></svg>`;
  el.style.cssText='position:absolute;left:0;top:0;cursor:pointer;touch-action:none;will-change:transform';const yon=serit?1:-1;const o={el,x:yon>0?-160:A.clientWidth+20,y:serit?H*.66:H*.42,v:R(60,110)*yon,n,yon};if(yon<0)el.firstElementChild.style.transform='scaleX(-1)';
  el.addEventListener('pointerdown',e=>{e.preventDefault();S.korna();soyle(n+' araba!',1);o.v*=2.4;say++;$(c.host,'#pks').textContent='📯 '+say;if(say>=12&&!odul){odul=true;S.zafer();c.bitti('Arabalarla oynadın!')}});A.appendChild(el);L.push(o)};
 c.aralik(()=>{if(L.length<5)ekle()},1300);ekle();
 c.dongu(dt=>{for(let i=L.length-1;i>=0;i--){const o=L[i];o.x+=o.v*dt;o.el.style.transform=`translate(${o.x}px,${o.y-40}px)`;if(o.x<-200||o.x>A.clientWidth+200){o.el.remove();L.splice(i,1)}}})}
/* balıkları eşleştir */
function balikSvg(h,des){return `<svg viewBox="0 0 100 64" width="96"><path d="M8 32Q30 4 64 10Q86 16 92 32Q86 48 64 54Q30 60 8 32Z" fill="${h}"/><path d="M8 32L-2 16L2 32L-2 48Z" fill="${h}" transform="translate(6 0)"/>${des===1?'<path d="M40 14V50M54 12V52M68 14V50" stroke="#fff8" stroke-width="5"/>':des===2?'<circle cx="44" cy="26" r="5" fill="#fff9"/><circle cx="58" cy="40" r="5" fill="#fff9"/><circle cx="46" cy="44" r="4" fill="#fff9"/>':''}<circle cx="76" cy="26" r="6" fill="#fff"/><circle cx="78" cy="26" r="3"/><path d="M84 38q-4 4-8 2" stroke="#333" stroke-width="2" fill="none"/></svg>`}
function gBalik(c){let sev=0;function el(){const n=sev===0?3:sev===1?4:6;const tipler=karis(RENKLER.flatMap(r=>[0,1,2].map(d=>[r,d]))).slice(0,n);const F=karis([...tipler,...tipler].map((t,i)=>({t,id:i})));let sec=null,kal=n;
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🐠 Balıkları Eşleştir ${sev+1}/3</span><span class="pkc" id="pkk">Kalan: ${n}</span></div><div class="pkalan" style="background:linear-gradient(#7fd3f0,#2b86c5);padding:14px 6px"><div class="pkgrid" style="grid-template-columns:repeat(${n>4?4:3},1fr)">${F.map((f,i)=>`<button data-i="${i}" style="background:none;border:0;animation:pkyuz ${R(2,3.4).toFixed(1)}s ease-in-out infinite;touch-action:manipulation;transition:transform .5s,opacity .5s">${balikSvg(f.t[0][0],f.t[1])}</button>`).join('')}</div><div style="text-align:center;font-size:24px">🪸 🫧 🪸</div></div><div class="pkm" style="text-align:center">Aynı iki balığı bul! 🐟🐟</div></div>
   <style>@keyframes pkyuz{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}</style>`;
  $$(c.host,'[data-i]').forEach(b=>b.onclick=()=>{const f=F[+b.dataset.i];if(f.ok)return;S.tik();
   if(sec==null){sec=+b.dataset.i;b.style.filter='drop-shadow(0 0 10px #fff) drop-shadow(0 0 6px #ffe066)';return}
   const a=$(c.host,`[data-i="${sec}"]`),fa=F[sec];if(sec===+b.dataset.i)return;
   if(fa.t===f.t){f.ok=fa.ok=true;S.dogru();[a,b].forEach(x=>{x.style.animation='none';x.style.transform='translateX(260px) scale(.6)';x.style.opacity=0});kal--;$(c.host,'#pkk').textContent='Kalan: '+kal;soyle(aferin());
    if(!kal){c.zaman(()=>{S.zafer();sev++;const son=sev>=3;kazanEkran(c.host.firstElementChild,'🐠',son?'Bütün balıkları eşleştirdin!':'Hepsini buldun!',`<button class="pkb" id="pky">${son?'Yeniden':'Sonraki ›'}</button>`);$(c.host,'#pky').onclick=()=>{if(son)sev=0;el()};if(son)c.bitti('Balıkları eşleştirdin!')},500)}}
   else{S.yanlis();[a,b].forEach(x=>{x.classList.remove('pksal');void x.offsetWidth;x.classList.add('pksal')});a.style.filter=''}sec=null})}el()}

/* =================== ASEL'İN OYUNLARI =================== */
/* makyaj */
function gMakyaj(c){const Y={ruj:'#e8a0a8',far:null,allik:null,rimel:false,sac:'#5a3825',sim:[],cik:[],aks:{}};let arac='ruj',kaz=false;
 const PAL={ruj:['#e5484d','#c2185b','#ef6fa0','#f28c8c','#a0522d','#8e44ad','#ff7f50','#e8a0a8'],far:['#c3a9ec','#8e6bbf','#9ed0f5','#4a90e2','#f6c344','#ef6fa0','#4fb36b','#c9a27e'],allik:['#ff9aa2','#ffb3c6','#f7a072','#e5989b'],sac:['#5a3825','#2b1d16','#c9933e','#a5482a','#e889b5','#9b7bd0','#4ab3c9']};
 const TAB=[['ruj','💄 Ruj'],['far','🎨 Far'],['allik','🌸 Allık'],['rimel','👁️ Rimel'],['sac','💇 Saç'],['sim','✨ Sim'],['cik','⭐ Çıkartma'],['aks','👑 Aksesuar'],['sil','🧽 Temizle']];
 const yuz=()=>`<svg id="pkf" viewBox="0 0 300 340" class="pksvg" style="background:linear-gradient(#ffe7f1,#fff6fb)">
  <path d="M60 170Q40 40 150 34Q260 40 240 170L256 320H44Z" fill="${Y.sac}"/>
  <ellipse cx="150" cy="176" rx="92" ry="112" fill="#f6d2b8"/><path d="M62 140Q80 60 150 62Q220 60 238 140Q200 90 150 96Q100 90 62 140Z" fill="${Y.sac}"/>
  ${Y.far?`<path d="M88 160Q112 136 136 160Q112 150 88 160ZM164 160Q188 136 212 160Q188 150 164 160Z" fill="${Y.far}" opacity=".9"/>`:''}
  <path d="M94 142Q112 132 130 140M170 140Q188 132 206 142" stroke="#5a3825" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="112" cy="168" rx="16" ry="11" fill="#fff"/><ellipse cx="188" cy="168" rx="16" ry="11" fill="#fff"/><circle cx="112" cy="169" r="8" fill="#5b3a29"/><circle cx="188" cy="169" r="8" fill="#5b3a29"/><circle cx="115" cy="166" r="3" fill="#fff"/><circle cx="191" cy="166" r="3" fill="#fff"/>
  <path d="M95 162Q112 150 129 162M171 162Q188 150 205 162" stroke="#2b1d16" stroke-width="${Y.rimel?4.5:2}" fill="none"/>
  ${Y.rimel?'<path d="M98 158l-6-7M106 155l-3-8M116 154l0-8M124 156l4-7M176 156l-4-7M184 154l0-8M194 155l3-8M202 158l6-7" stroke="#2b1d16" stroke-width="3" stroke-linecap="round"/>':''}
  ${Y.allik?`<ellipse cx="94" cy="206" rx="22" ry="13" fill="${Y.allik}" opacity=".55"/><ellipse cx="206" cy="206" rx="22" ry="13" fill="${Y.allik}" opacity=".55"/>`:''}
  <path d="M146 182Q150 200 142 206Q150 210 158 206" stroke="#d9a57c" stroke-width="3" fill="none"/>
  <path d="M118 232Q134 222 150 228Q166 222 182 232Q166 254 150 254Q134 254 118 232Z" fill="${Y.ruj}"/><path d="M120 233Q150 240 180 233" stroke="#0002" stroke-width="2" fill="none"/>
  ${Y.aks.tac?'<g transform="translate(150 40)"><path d="M-50 10L-40-26L-20 0L0-34L20 0L40-26L50 10Z" fill="#f6c344" stroke="#c9933e" stroke-width="3"/><circle cy="-6" r="7" fill="#ef6fa0"/><circle cx="-30" cy="0" r="5" fill="#4a90e2"/><circle cx="30" cy="0" r="5" fill="#4fb36b"/></g>':''}
  ${Y.aks.fiyonk?'<g transform="translate(228 92)"><path d="M0 0L-30-20L-30 20ZM0 0L30-20L30 20Z" fill="#ef6fa0"/><circle r="8" fill="#c2185b"/></g>':''}
  ${Y.aks.gozluk?'<g fill="#9ed0f533" stroke="#8e6bbf" stroke-width="5"><circle cx="112" cy="168" r="24"/><circle cx="188" cy="168" r="24"/><path d="M136 166h28"/></g>':''}
  ${Y.aks.kupe?'<g fill="#f6c344"><circle cx="58" cy="200" r="7"/><circle cx="242" cy="200" r="7"/><path d="M58 207l-6 14h12zM242 207l-6 14h12z" fill="#ef6fa0"/></g>':''}
  ${Y.aks.kolye?'<path d="M100 300Q150 330 200 300" stroke="#f6c344" stroke-width="4" fill="none"/><circle cx="150" cy="318" r="9" fill="#4ab3c9" stroke="#f6c344" stroke-width="3"/>':''}
  ${Y.sim.map(([x,y])=>`<text x="${x}" y="${y}" font-size="16" text-anchor="middle">✨</text>`).join('')}${Y.cik.map(([x,y,e])=>`<text x="${x}" y="${y}" font-size="22" text-anchor="middle" dominant-baseline="middle">${e}</text>`).join('')}</svg>`;
 const ciz=()=>{let alt='';
  if(PAL[arac])alt=`<div class="pkrow">${PAL[arac].map(h=>`<button class="pkrenk ${Y[arac]===h?'on':''}" data-r="${h}" style="background:${h}"></button>`).join('')}</div>`;
  if(arac==='rimel')alt=`<div class="pkrow"><button class="pkb" id="pkrm">${Y.rimel?'Rimeli sil':'Rimel sür'}</button></div>`;
  if(arac==='sim')alt='<p class="pkm" style="text-align:center">Yüzde parlamasını istediğin yere dokun ✨</p>';
  if(arac==='cik')alt=`<div class="pkrow">${['⭐','💖','🦋','🌸','🌈','💎'].map(e=>`<button class="pkb g" data-c="${e}" style="font-size:22px;${Y._ce===e?'border-color:#6c5ce7':''}">${e}</button>`).join('')}</div><p style="text-align:center;margin:0">Seç, sonra yüze dokun</p>`;
  if(arac==='aks')alt=`<div class="pkrow">${[['tac','👑 Taç'],['fiyonk','🎀 Fiyonk'],['gozluk','👓 Gözlük'],['kupe','💛 Küpe'],['kolye','📿 Kolye']].map(([k,n])=>`<button class="pkb ${Y.aks[k]?'':'g'}" data-a="${k}">${n}</button>`).join('')}</div>`;
  if(arac==='sil')alt='<div class="pkrow"><button class="pkb" id="pksl">Her şeyi temizle 🧽</button></div>';
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">💄 Makyaj Salonu</span><button class="pkb" id="pkbt">📸 Bitti!</button></div>${yuz()}<div class="pktab">${TAB.map(([k,n])=>`<button class="${arac===k?'on':''}" data-t="${k}">${n}</button>`).join('')}</div>${alt}</div>`;
  $$(c.host,'[data-t]').forEach(b=>b.onclick=()=>{arac=b.dataset.t;S.tik();ciz()});
  $$(c.host,'[data-r]').forEach(b=>b.onclick=()=>{Y[arac]=b.dataset.r;S.pop();ciz()});
  const rm=$(c.host,'#pkrm');if(rm)rm.onclick=()=>{Y.rimel=!Y.rimel;S.pop();ciz()};
  $$(c.host,'[data-c]').forEach(b=>b.onclick=()=>{Y._ce=b.dataset.c;ciz()});
  $$(c.host,'[data-a]').forEach(b=>b.onclick=()=>{Y.aks[b.dataset.a]=!Y.aks[b.dataset.a];S.pop();ciz()});
  const sl=$(c.host,'#pksl');if(sl)sl.onclick=()=>{Object.assign(Y,{ruj:'#e8a0a8',far:null,allik:null,rimel:false,sim:[],cik:[],aks:{}});S.su();ciz()};
  const f=$(c.host,'#pkf');f.onclick=e=>{if(arac!=='sim'&&arac!=='cik')return;const m=f.getScreenCTM().inverse();const q=f.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const p=q.matrixTransform(m);if(arac==='sim')Y.sim.push([p.x,p.y]);else Y.cik.push([p.x,p.y,Y._ce||'⭐']);S.tik();ciz()};
  $(c.host,'#pkbt').onclick=()=>{S.zafer();f.style.boxShadow='0 0 0 8px #fff,0 0 40px #ffd6ec';soyle('Çok güzel oldun!',1);if(!kaz){kaz=true;c.bitti('Makyaj harika oldu!')}}};ciz()}
/* tırnak */
function gTirnak(c){const T=[...Array(5)].map(()=>({r:null,d:'duz'}));let renk='#ef6fa0',desen='duz',hep=false,kaz=false,kuru=false;
 const RN=['#e5484d','#c2185b','#ef6fa0','#f7a8c8','#8e6bbf','#c3a9ec','#4a90e2','#9ed0f5','#4fb36b','#f6c344','#f28c38','#2b2b2b','#ffffff','#c9a27e'];
 const DES=[['duz','Düz'],['nokta','Puantiye'],['cizgi','Çizgili'],['kalp','Kalpli'],['yildiz','Yıldızlı'],['sim','Simli'],['ombre','Ombre']];
 const P=[[58,132,-14,74],[98,70,-5,86],[142,56,0,90],[186,70,6,84],[226,112,14,72]];/* x,y,açı,boy */
 const tir=(t,i)=>{const[x,y,a]=P[i];const id='pkn'+i;const r=t.r||'#f3cdbb';const kar=t.r==='#ffffff'||t.r==='#f6c344'||t.r==='#f7a8c8'||t.r==='#9ed0f5'?'#c2185b':'#fff';
  const ov=t.d==='nokta'?`<g fill="${kar}">${[[-6,-10],[5,-4],[-4,4],[6,10],[-2,-20]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.6"/>`).join('')}</g>`:t.d==='cizgi'?`<path d="M-14-14L14-2M-14-2L14 10M-14 10L14 22" stroke="${kar}" stroke-width="3"/>`:t.d==='kalp'?`<path d="M0 6C-10 0-10-8-4-10C-1-11 0-8 0-7C0-8 1-11 4-10C10-8 10 0 0 6Z" fill="${kar}"/>`:t.d==='yildiz'?`<text y="6" font-size="14" text-anchor="middle" fill="${kar}">★</text>`:t.d==='sim'?`<g fill="#fff">${[...Array(9)].map(()=>`<circle cx="${R(-10,10)}" cy="${R(-20,16)}" r="${R(.6,1.6)}"/>`).join('')}</g>`:t.d==='ombre'?`<rect x="-14" y="-6" width="28" height="30" fill="url(#pkom)"/>`:'';
  return `<g transform="translate(${x} ${y}) rotate(${a})" data-n="${i}" style="cursor:pointer"><clipPath id="${id}"><path d="M-12 18L-12-14Q-12-26 0-26Q12-26 12-14L12 18Z"/></clipPath><path d="M-12 18L-12-14Q-12-26 0-26Q12-26 12-14L12 18Z" fill="${r}" stroke="#0002" stroke-width="1.5"/><g clip-path="url(#${id})">${t.r?ov:''}</g>${t.r?'<path d="M-6-18Q-4-22 0-22" stroke="#fff8" stroke-width="3" fill="none" stroke-linecap="round"/>':''}</g>`};
 const ciz=()=>{c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">💅 Tırnak Salonu</span><button class="pkb" id="pkk">💨 Kurut</button></div>
  <svg class="pksvg" viewBox="0 0 290 330" style="background:linear-gradient(#fff0f6,#ffe1ee)"><defs><linearGradient id="pkom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
  <g fill="#f6d2b8" stroke="#d9a57c" stroke-width="2"><rect x="38" y="140" width="40" height="110" rx="20" transform="rotate(-14 58 140)"/><rect x="78" y="78" width="40" height="160" rx="20" transform="rotate(-5 98 78)"/><rect x="122" y="64" width="40" height="170" rx="20"/><rect x="166" y="78" width="40" height="160" rx="20" transform="rotate(6 186 78)"/><rect x="206" y="120" width="40" height="120" rx="20" transform="rotate(14 226 120)"/><path d="M40 220Q40 330 150 330Q262 330 262 220Z"/></g>
  ${T.map(tir).join('')}${kuru?'<text x="145" y="40" font-size="30" text-anchor="middle">✨💖✨</text>':''}</svg>
  <div class="pkrow">${RN.map(h=>`<button class="pkrenk ${renk===h?'on':''}" data-r="${h}" style="background:${h}"></button>`).join('')}</div>
  <div class="pktab">${DES.map(([k,n])=>`<button class="${desen===k?'on':''}" data-d="${k}">${n}</button>`).join('')}</div>
  <div class="pkrow"><label style="font-weight:800"><input type="checkbox" id="pkh" ${hep?'checked':''}> Hepsine birden sür</label></div><div class="pkm" style="text-align:center">Renk ve desen seç, sonra tırnağa dokun 💅</div></div>`;
  $$(c.host,'[data-r]').forEach(b=>b.onclick=()=>{renk=b.dataset.r;S.tik();ciz()});$$(c.host,'[data-d]').forEach(b=>b.onclick=()=>{desen=b.dataset.d;S.tik();ciz()});$(c.host,'#pkh').onchange=e=>{hep=e.target.checked};
  $$(c.host,'[data-n]').forEach(g=>g.onclick=()=>{const L=hep?T:[T[+g.dataset.n]];L.forEach(t=>{t.r=renk;t.d=desen});kuru=false;S.pop();ciz()});
  $(c.host,'#pkk').onclick=()=>{if(!T.every(t=>t.r)){soyle('Önce bütün tırnakları boya',1);return}S.su();const b=$(c.host,'#pkk');b.textContent='💨💨💨';c.zaman(()=>{kuru=true;S.zafer();soyle('Tırnakların çok güzel oldu!',1);if(!kaz){kaz=true;c.bitti('Tırnaklar harika!')}ciz()},1200)}};ciz()}
/* çim adam */
function gCim(c){let a=0;/*0 boş,1 toprak,2 tohum,3 sulandı1,4 sulandı2,5 büyüyor,6 hazır*/let boy=0,B=[],su=0,kaz=false,arac=null,susler=[];
 const yeniB=()=>{B=[...Array(34)].map((_,i)=>({x:72+i*4.6+R(-1.5,1.5),h:0,max:R(70,100),e:R(-.25,.25)}))};yeniB();
 const ciz=()=>{const ad=['Toprak koy 🟫','Tohum ek 🌾','Sula 💧','Bir daha sula 💧','Güneşe koy ☀️','',''][a];
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🌱 Çim Adam</span><span class="pkc">${a>=6?'Saç kesme zamanı!':'Adım '+(a+1)+'/5'}</span></div>
  <svg class="pksvg" id="pkc" viewBox="0 0 300 320" style="background:linear-gradient(${a>=5?'#ffe9a8':'#d8f0ff'},#fff)">
   ${a>=5?'<circle cx="260" cy="40" r="26" fill="#ffd54a"/>':''}
   <g id="pkbl" stroke="#3faa3f" stroke-width="3.2" stroke-linecap="round">${B.map(b=>`<path d="M${b.x} 150Q${b.x+b.e*20} ${150-b.h/2} ${b.x+b.e*30} ${150-b.h}"/>`).join('')}</g>
   ${a>=2&&boy<5?[...Array(16)].map((_,i)=>`<ellipse cx="${80+i*9}" cy="${146+(i%2)*3}" rx="2.4" ry="1.6" fill="#a87a3a"/>`).join(''):''}
   ${a>=1?'<path d="M62 150Q150 138 238 150L236 160H64Z" fill="#6b4423"/>':''}
   <path d="M60 156H240L222 300Q150 312 78 300Z" fill="#e07a5f"/><path d="M56 150H244V170H56Z" fill="#c4613f" rx="6"/>
   <circle cx="122" cy="214" r="15" fill="#fff"/><circle cx="178" cy="214" r="15" fill="#fff"/><circle cx="125" cy="216" r="7"/><circle cx="181" cy="216" r="7"/><path d="M128 250Q150 270 172 250" stroke="#5a2a1a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="108" cy="244" rx="12" ry="7" fill="#ff9aa2" opacity=".6"/><ellipse cx="192" cy="244" rx="12" ry="7" fill="#ff9aa2" opacity=".6"/>
   ${susler.map(([x,y,e])=>`<text x="${x}" y="${y}" font-size="22" text-anchor="middle" dominant-baseline="middle">${e}</text>`).join('')}
   ${su>0?[...Array(8)].map((_,i)=>`<text x="${90+i*16}" y="${100+(i%3)*14}" font-size="14">💧</text>`).join(''):''}</svg>
  ${a<5?`<div class="pkrow"><button class="pkb" id="pka">${ad}</button></div>`:a===5?'<p class="pkm" style="text-align:center">Çimler büyüyor... 🌱</p>':`<div class="pkrow"><button class="pkb ${arac==='makas'?'':'g'}" id="pkm">✂️ Makas</button><button class="pkb ${arac==='sus'?'':'g'}" id="pks">🌼 Süsle</button><button class="pkb g" id="pky">↻ Yeniden ek</button></div><p class="pkm" style="text-align:center">${arac==='makas'?'Çimlerin üstünde parmağını gezdir, kes! ✂️':arac==='sus'?'Süs eklemek için dokun 🌼':'Bir araç seç'}</p>`}</div>`;
  const b=$(c.host,'#pka');if(b)b.onclick=()=>{if(a===2||a===3){su=1;S.su();c.zaman(()=>{su=0;ciz()},700)}else S.pop();a++;if(a===5){ciz();let t=0;const id=c.aralik(()=>{t++;B.forEach(b=>b.h=Math.min(b.max,b.h+b.max/24));boy=t;const g=$(c.host,'#pkbl');if(g)g.innerHTML=B.map(b=>`<path d="M${b.x} 150Q${b.x+b.e*20} ${150-b.h/2} ${b.x+b.e*30} ${150-b.h}"/>`).join('');if(t>=24){clearInterval(id);a=6;S.zafer();soyle('Çim adamın saçları çıktı!',1);ciz()}},120);return}ciz()};
  if(a>=6){$(c.host,'#pkm').onclick=()=>{arac='makas';ciz()};$(c.host,'#pks').onclick=()=>{arac='sus';ciz()};$(c.host,'#pky').onclick=()=>{a=0;boy=0;susler=[];arac=null;yeniB();ciz()};
   const sv=$(c.host,'#pkc');const nok=e=>{const m=sv.getScreenCTM().inverse();const q=sv.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m)};let bas=false;
   const kes=e=>{const p=nok(e);let k=false;B.forEach(b=>{if(Math.abs(b.x+b.e*15-p.x)<10&&150-b.h<p.y&&p.y<150){b.h=Math.max(4,150-p.y);k=true}});if(k){if(Math.random()<.3)S.tik();const g=$(c.host,'#pkbl');g.innerHTML=B.map(b=>`<path d="M${b.x} 150Q${b.x+b.e*20} ${150-b.h/2} ${b.x+b.e*30} ${150-b.h}"/>`).join('');if(!kaz){kaz=true;c.bitti('Çim adamın saçını kestin!')}}};
   sv.style.touchAction='none';sv.onpointerdown=e=>{if(arac==='makas'){bas=true;kes(e)}else if(arac==='sus'){const p=nok(e);susler.push([p.x,p.y,pick(['🌼','🌸','🐞','🦋','🍓','⭐'])]);S.pop();ciz()}};sv.onpointermove=e=>{if(bas)kes(e)};sv.onpointerup=sv.onpointerleave=()=>bas=false}};ciz()}
/* evcil hayvan */
function gEvcil(c){const KEY='pk-evcil-'+c.kim;let E;try{E=JSON.parse(localStorage.getItem(KEY))}catch(e){}const kay=()=>{try{localStorage.setItem(KEY,JSON.stringify(E))}catch(e){}};
 const TUR={kedi:['🐱','Kedi','🐟'],kopek:['🐶','Köpek','🦴'],tavsan:['🐰','Tavşan','🥕'],hamster:['🐹','Hamster','🌻']};
 if(!E){c.host.innerHTML=`<div class="pk"><div class="pkm" style="text-align:center;font-size:18px"><b>Bir evcil hayvan sahiplen! 🏠</b></div><div class="pkgrid" style="grid-template-columns:repeat(2,1fr)">${Object.entries(TUR).map(([k,t])=>`<button class="pkkart" data-t="${k}">${t[0]}<div style="font-size:16px;font-weight:800">${t[1]}</div></button>`).join('')}</div></div>`;
  $$(c.host,'[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;const v={kedi:'Pamuk',kopek:'Karabaş',tavsan:'Zıpzıp',hamster:'Fındık'}[t];
   c.host.innerHTML=`<div class="pk"><div class="pkm" style="text-align:center"><div style="font-size:96px">${TUR[t][0]}</div><b>Ona bir isim koy:</b><br><input id="pki" value="${v}" maxlength="14" style="font:inherit;font-size:22px;padding:8px 12px;border-radius:12px;border:2px solid #d8d0f5;margin:8px 0;width:80%;text-align:center"><div class="pkrow"><button class="pkb" id="pkok">🏠 Sahiplen</button></div></div></div>`;
   $(c.host,'#pkok').onclick=()=>{const ad=($(c.host,'#pki').value.trim()||v).slice(0,14);E={t,ad,a:70,m:70,te:70,en:70,z:Date.now()};kay();S.zafer();gEvcil(c)}});return}
 const sn=(Date.now()-E.z)/36e5;if(sn>0){['a','m','te','en'].forEach(k=>E[k]=Math.max(5,E[k]-sn*4));E.z=Date.now();kay()}
 const T=TUR[E.t];let uyku=false,kaz=false;
 const ciz=(anim)=>{const bar=(k,n,ik,h)=>`<div style="display:flex;align-items:center;gap:6px;margin:3px 0"><span style="width:96px">${ik} ${n}</span><div style="flex:1;height:14px;background:#eee;border-radius:7px;overflow:hidden"><div style="width:${E[k]}%;height:100%;background:${E[k]>60?'#4fb36b':E[k]>30?'#f6c344':'#e5484d'};transition:width .4s"></div></div></div>`;
  const ruh=Math.min(E.a,E.m,E.te,E.en);const yuz=uyku?'😴':ruh>70?'😄':ruh>40?'🙂':'😢';
  c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">${T[0]} ${esc(E.ad)}</span><span class="pkc">${yuz}</span></div>
  <div class="pkalan" id="pka" style="height:260px;background:${uyku?'linear-gradient(#1e1838,#3a2f6b)':'linear-gradient(#fff3d6 0 70%,#e7c08b 70%)'}"><div id="pkp" style="position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);font-size:110px;cursor:pointer;transition:all .4s">${T[0]}</div>${uyku?'<div style="position:absolute;left:60%;top:16%;font-size:30px;color:#fff">💤</div><div style="position:absolute;right:12%;top:10%;font-size:30px">🌙</div>':''}${anim||''}</div>
  <div class="pkm">${bar('a','Tokluk','🍽️')}${bar('m','Mutluluk','💖')}${bar('te','Temizlik','🛁')}${bar('en','Enerji','⚡')}</div>
  <div class="pkrow"><button class="pkb" data-y="a">${T[2]} Mama ver</button><button class="pkb" data-y="m">🎾 Oyna</button><button class="pkb" data-y="te">🫧 Yıka</button><button class="pkb" data-y="en">${uyku?'☀️ Uyandır':'🌙 Uyut'}</button></div><p style="text-align:center;margin:0" class="mut">${esc(E.ad)}'ı sevmek için ona dokun 💕</p></div>`;
  $(c.host,'#pkp').onclick=()=>{if(uyku)return;E.m=Math.min(100,E.m+5);kay();S.boing();ciz('<div class="pkzip" style="position:absolute;left:45%;top:10%;font-size:40px">💕</div>')};
  $$(c.host,'[data-y]').forEach(b=>b.onclick=()=>{const k=b.dataset.y;
   if(k==='en'){uyku=!uyku;if(!uyku){E.en=Math.min(100,E.en+40);soyle('Günaydın '+E.ad,1)}else soyle('İyi uykular '+E.ad,1);kay();ciz();return}if(uyku){soyle(E.ad+' uyuyor, şşş!',1);return}
   E[k]=Math.min(100,E[k]+25);if(k==='m')E.en=Math.max(0,E.en-8);if(k==='a')E.te=Math.max(0,E.te-5);kay();
   const anim={a:`<div class="pkzip" style="position:absolute;left:30%;top:62%;font-size:48px">${T[2]}</div><div style="position:absolute;left:58%;top:18%;font-size:30px">😋</div>`,m:'<div class="pkzip" style="position:absolute;left:68%;top:20%;font-size:44px">🎾</div><div style="position:absolute;left:30%;top:14%;font-size:30px">🎉</div>',te:'<div style="position:absolute;inset:0;font-size:34px;display:flex;flex-wrap:wrap;gap:20px;padding:20px;opacity:.85">🫧🫧🫧🫧🫧🫧🫧🫧</div>'}[k];
   ({a:()=>{ton(300,.1);ton(340,.1,'sine',.15,.15)},m:S.boing,te:S.su})[k]();ciz(anim);c.zaman(()=>{const p=$(c.host,'#pkp');if(p)p.classList.add('pkzip')},50);
   if(['a','m','te','en'].every(q=>E[q]>=80)&&!kaz){kaz=true;S.zafer();soyle(E.ad+' çok mutlu!',1);c.bitti(E.ad+' çok mutlu!')}})};ciz()}
/* mini eğlence: oyuncaklar */
function gOyuncak(c){const OY=[['⚽','Top','zip'],['🧸','Ayıcık','dans'],['🤖','Robot','yuru'],['🚂','Tren','yuru'],['🪁','Uçurtma','uc'],['🪀','Yoyo','yoyo'],['🥁','Davul','davul'],['🦖','Dinozor','kukre'],['🎈','Balon','uc'],['🪅','Pinyata','don'],['🎁','Sürpriz','surpriz'],['🎶','Müzik kutusu','muzik']];const dene=new Set();let kaz=false;
 c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc">🧸 Oyuncak Odası</span><span class="pkc" id="pks">0/6</span></div><div class="pkalan" id="pka" style="height:360px;background:linear-gradient(#ffe9d6 0 72%,#e8b27a 72%)"><div style="position:absolute;left:6%;top:8%;font-size:34px">🖼️</div><div style="position:absolute;right:8%;top:10%;font-size:34px">🪟</div></div>
  <div class="pkm" style="text-align:center">Oyuncak kutusundan seç, odaya çıksın! Oyuncaklara dokun, sürükle 🎉</div><div class="pkrow">${OY.map((o,i)=>`<button class="pkb g" data-o="${i}" style="font-size:26px;padding:6px 10px">${o[0]}</button>`).join('')}</div></div>`;
 const A=$(c.host,'#pka');
 const oyna=(el,o)=>{const t=o[2];const s=el.firstElementChild;s.style.transition='';s.className='';void s.offsetWidth;
  if(t==='zip'){s.classList.add('pkzip');S.boing()}if(t==='dans'){s.classList.add('pksal');[523,659,784,659].forEach((f,i)=>ton(f,.15,'triangle',.15,i*.15))}
  if(t==='yuru'){const x=parseFloat(el.style.left);const h=x>50?-35:35;el.style.transition='left 1.4s linear';el.style.left=(x+h)+'%';[0,1,2,3].forEach(i=>ton(o[0]==='🚂'?220:600+(i%2)*200,.08,'square',.06,i*.3));if(o[0]==='🚂')soyle('Çuf çuf!',1)}
  if(t==='uc'){el.style.transition='top 1s ease-in-out';const y=parseFloat(el.style.top);el.style.top=Math.max(8,y-30)+'%';c.zaman(()=>{el.style.top=y+'%'},1100);ton(700,.5,'sine',.1)}
  if(t==='yoyo'){s.style.transition='transform .3s';s.style.transform='translateY(60px)';c.zaman(()=>s.style.transform='',320);ton(500,.15)}
  if(t==='davul'){s.classList.add('pksal');[0,.15,.3,.6].forEach(g=>ton(90,.12,'sine',.4,g))}
  if(t==='kukre'){s.style.transition='transform .3s';s.style.transform='scale(1.5)';c.zaman(()=>s.style.transform='',500);ton(110,.6,'sawtooth',.12);soyle('Groaaar!',1)}
  if(t==='don'){s.classList.add('pkdon');S.pop();for(let i=0;i<8;i++){const k=document.createElement('div');k.textContent=pick(['🍬','🍭','🎊','⭐']);k.style.cssText=`position:absolute;left:${el.style.left};top:${el.style.top};font-size:22px;transition:all .8s;pointer-events:none`;A.appendChild(k);requestAnimationFrame(()=>{k.style.left=`calc(${el.style.left} + ${R(-90,90)}px)`;k.style.top=`calc(${el.style.top} + ${R(20,110)}px)`;k.style.opacity=0});c.zaman(()=>k.remove(),900)}}
  if(t==='surpriz'){S.zafer();const y=pick(OY.filter(x=>x[2]!=='surpriz'));s.textContent=y[0];el._o=y;s.classList.add('pkzip');soyle('Sürpriz! '+y[1],1)}
  if(t==='muzik'){[523,523,784,784,880,880,784].forEach((f,i)=>ton(f,.3,'triangle',.14,i*.32));s.classList.add('pkdon')}};
 const koy=o=>{const el=document.createElement('div');el.style.cssText=`position:absolute;left:${R(12,80)}%;top:${R(30,74)}%;transform:translate(-50%,-50%);touch-action:none;cursor:grab`;el.innerHTML=`<div style="font-size:58px;line-height:1">${o[0]}</div>`;el._o=o;A.appendChild(el);
  let tut=null,oynadi=false;el.addEventListener('pointerdown',e=>{e.preventDefault();tut={x:e.clientX,y:e.clientY,l:parseFloat(el.style.left),t:parseFloat(el.style.top),m:false};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!tut)return;const dx=e.clientX-tut.x,dy=e.clientY-tut.y;if(Math.hypot(dx,dy)>8)tut.m=true;if(tut.m){el.style.transition='';el.style.left=(tut.l+dx/A.clientWidth*100)+'%';el.style.top=(tut.t+dy/A.clientHeight*100)+'%'}});
  el.addEventListener('pointerup',()=>{if(tut&&!tut.m){oyna(el,el._o);dene.add(el._o[1]);$(c.host,'#pks').textContent=Math.min(6,dene.size)+'/6';if(dene.size>=6&&!kaz){kaz=true;S.zafer();c.bitti('Oyuncaklarla oynadın!')}}tut=null});oyna(el,o)};
 $$(c.host,'[data-o]').forEach(b=>b.onclick=()=>{koy(OY[+b.dataset.o]);S.pop()})}


/* =================== AYICIK MACERASI (platform oyunu, özgün karakter: Bal Ayıcık) =================== */
const AYI_BOL=[
 {ad:'Çiçekli Çayır',gok:['#8fd3ff','#e3f6ff'],w:104,bos:[[28,3],[58,3],[74,3]],plat:[[34,4,4],[49,4,5],[66,3,4],[86,4,4]],kutu:[[20,3],[22,3],[45,3]],
  bal:[[9,5],[11,5],[13,5],[34,3],[35,3],[36,3],[49,3],[51,3],[53,3],[67,2],[68,2],[87,3],[88,3],[60,5],[61,4],[62,5]],
  dusman:[['b',40],['b',64],['B',50,4],['b',92]],diken:[[46,6]],kontrol:[64],P:[3,6],H:[100,6]},
 {ad:'Gizemli Orman',gok:['#6fbf9a','#d6f5e3'],w:124,bos:[[18,2],[34,4],[55,3],[80,4],[100,3]],plat:[[10,4,5],[27,4,3],[35,5,3],[46,4,5],[61,3,3],[70,4,4],[81,5,2],[88,4,3],[93,4,3],[110,3,4]],kutu:[[25,3],[64,3],[91,3]],
  bal:[[11,3],[12,3],[13,3],[27,3],[28,3],[36,4],[47,3],[49,3],[61,2],[62,2],[71,3],[81,4],[82,4],[89,3],[93,3],[94,3],[111,2],[112,2]],
  dusman:[['b',24],['B',40,3],['b',50],['b',67],['B',75,2],['b',90],['B',106,3],['b',116]],diken:[[29,6],[44,6],[68,6],[96,6]],kontrol:[62],P:[2,6],H:[120,6]},
 {ad:'Bal Dağı',gok:['#ffb36b','#ffe7c2'],w:140,bos:[[14,3],[26,4],[44,4],[62,3],[78,4],[98,4],[118,4]],plat:[[8,4,3],[20,4,2],[28,5,2],[36,4,3],[45,5,2],[55,4,3],[70,3,2],[79,5,2],[87,4,2],[91,4,2],[99,5,2],[110,4,5],[119,5,2],[125,4,3]],kutu:[[33,3],[52,3],[88,2],[131,3]],
  bal:[[8,3],[9,3],[20,3],[29,4],[37,3],[45,4],[46,4],[56,3],[57,3],[70,2],[80,4],[87,3],[91,3],[99,4],[111,3],[113,3],[119,4],[125,3],[132,5],[134,5]],
  dusman:[['B',30,3],['b',36],['B',50,2],['b',57],['b',70],['B',86,3],['b',93],['B',104,2],['b',108],['b',128],['B',128,3]],diken:[[21,6],[39,6],[52,6],[67,6],[90,6],[106,6],[126,6]],kontrol:[56,104],P:[2,6],H:[136,6]}];
function gAyi(c){const T=32,SAT=10;let bol=0,toplamBal=0;
 c.host.innerHTML=`<div class="pk"><div class="pkbar"><span class="pkc" id="ayb">🐻 Bölüm 1/3</span><span class="pkc" id="ayh">❤️❤️❤️</span><span class="pkc" id="ayl">🍯 0</span></div>
  <canvas id="aycv" style="width:100%;border-radius:18px;touch-action:none;display:block;background:#8fd3ff"></canvas>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:10px;user-select:none">
   <div style="display:flex;gap:10px"><button class="ayk" data-k="sol">◀</button><button class="ayk" data-k="sag">▶</button></div><button class="ayk ayz" data-k="zip">⤴</button></div>
  <div class="pkm" id="aym" style="text-align:center">Bal Ayıcık'ı yuvasına 🏠 götür! Balları 🍯 topla, böceklerin üstüne zıplayarak onları uzaklaştır. Dikenlere dikkat!</div>
  <style>.ayk{width:78px;height:68px;border:0;border-radius:20px;background:#fff;box-shadow:0 4px 0 #0002;font-size:30px;font-weight:900;color:#6b4423;touch-action:none}.ayk:active,.ayk.on{background:#ffe08a;transform:translateY(2px)}.ayz{width:110px;background:#ffcf5a}</style></div>`;
 if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(a,b,w,h){this.rect(a,b,w,h)};
 const cv=$(c.host,'#aycv'),x=cv.getContext('2d');const VW=Math.min(720,c.host.clientWidth||360),VH=Math.round(SAT*T*(VW<420?.95:1));const olc=VH/(SAT*T);cv.width=VW*2;cv.height=VH*2;cv.style.height=VH+'px';
 const tus={sol:false,sag:false,zip:false};let zipBas=false;
 $$(c.host,'.ayk').forEach(b=>{const k=b.dataset.k;const on=v=>e=>{e.preventDefault();if(k==='zip'&&v&&!tus.zip)zipBas=true;tus[k]=v;b.classList.toggle('on',v)};b.addEventListener('pointerdown',on(true));b.addEventListener('pointerup',on(false));b.addEventListener('pointerleave',on(false));b.addEventListener('pointercancel',on(false))});
 c.dinle(document,'keydown',e=>{if(e.key==='ArrowLeft')tus.sol=true;if(e.key==='ArrowRight')tus.sag=true;if(e.key===' '||e.key==='ArrowUp'){if(!tus.zip)zipBas=true;tus.zip=true;e.preventDefault()}});
 c.dinle(document,'keyup',e=>{if(e.key==='ArrowLeft')tus.sol=false;if(e.key==='ArrowRight')tus.sag=false;if(e.key===' '||e.key==='ArrowUp')tus.zip=false});
 const ayi={x:0,y:0,w:22,h:28,vx:0,vy:0,yer:false,yon:1,koy:0,inv:0,adim:0};
 let L,G,O,D,K,kam=0,can=3,bal=0,bitti=false,kontrolX,mesaj='',mesajT=0;
 const hud=()=>{$(c.host,'#ayh').textContent='❤️'.repeat(Math.max(0,can))+'🤍'.repeat(3-Math.max(0,can));$(c.host,'#ayl').textContent='🍯 '+bal};
 const kur=()=>{L=AYI_BOL[bol];G=[];for(let y=0;y<SAT;y++)G.push(Array(L.w).fill(' '));
  for(let xx=0;xx<L.w;xx++)for(let y=7;y<SAT;y++)G[y][xx]='#';L.bos.forEach(([s,n])=>{for(let xx=s;xx<s+n;xx++)for(let y=7;y<SAT;y++)G[y][xx]=y>=8?'~':' '});
  L.plat.forEach(([s,y,n])=>{for(let xx=s;xx<s+n;xx++)G[y][xx]='='});L.kutu.forEach(([xx,y])=>G[y][xx]='?');L.diken.forEach(([xx,y])=>G[y][xx]='^');
  O=L.bal.map(([xx,y])=>({x:xx*T+T/2,y:y*T+T/2,al:false}));
  D=L.dusman.map(d=>d[0]==='b'?{t:'b',x:d[1]*T,y:6*T,vx:-40,ol:false}:{t:'B',x0:d[1]*T,x:d[1]*T,y:d[2]*T,yy:d[2]*T,f:Math.random()*6,ol:false});
  K=(L.kontrol||[]).map(xx=>({x:xx*T,ac:false}));kontrolX=L.P[0]*T;kam=0;
  ayi.x=L.P[0]*T;ayi.y=L.P[1]*T;ayi.vx=0;ayi.vy=0;ayi.inv=0;can=3;bal=0;bitti=false;mesaj=L.ad;mesajT=2.2;
  $(c.host,'#ayb').textContent=`🐻 Bölüm ${bol+1}/3`;hud()};
 const kat=(px,py)=>{const tx=Math.floor(px/T),ty=Math.floor(py/T);if(tx<0||tx>=L.w)return '#';if(ty<0||ty>=SAT)return ' ';return G[ty][tx]};
 const katiMi=ch=>ch==='#'||ch==='='||ch==='?'||ch==='X';
 const vur=neden=>{if(neden!=='su'&&ayi.inv>0)return;can--;S.yanlis();if(navigator.vibrate)navigator.vibrate(90);ayi.inv=1.4;ayi.vy=-420;
  if(can<=0||neden==='su'){if(can<=0){can=3;mesaj='Tekrar dene! 💪'}else mesaj='Şıp! Suya düştün';mesajT=1.5;ayi.x=kontrolX;ayi.y=5*T;ayi.vx=0;ayi.vy=0}hud()};
 const adim=dt=>{if(bitti)return;const hiz=210,ivme=1600;
  if(tus.sol){ayi.vx=Math.max(-hiz,ayi.vx-ivme*dt);ayi.yon=-1}else if(tus.sag){ayi.vx=Math.min(hiz,ayi.vx+ivme*dt);ayi.yon=1}else ayi.vx*=Math.pow(.0005,dt);
  if(ayi.yer)ayi.koy=.12;else ayi.koy-=dt;
  if(zipBas&&ayi.koy>0){ayi.vy=-650;ayi.koy=0;S.boing()}zipBas=false;if(!tus.zip&&ayi.vy<-250)ayi.vy=-250;
  ayi.vy=Math.min(900,ayi.vy+1800*dt);
  ayi.x+=ayi.vx*dt;if(ayi.x<0)ayi.x=0;
  for(const yy of [ayi.y+2,ayi.y+ayi.h-2]){if(ayi.vx>0&&katiMi(kat(ayi.x+ayi.w,yy))){ayi.x=Math.floor((ayi.x+ayi.w)/T)*T-ayi.w-.01;ayi.vx=0}if(ayi.vx<0&&katiMi(kat(ayi.x,yy))){ayi.x=Math.floor(ayi.x/T)*T+T+.01;ayi.vx=0}}
  ayi.y+=ayi.vy*dt;ayi.yer=false;
  for(const xx of [ayi.x+3,ayi.x+ayi.w-3]){if(ayi.vy>0&&katiMi(kat(xx,ayi.y+ayi.h))){ayi.y=Math.floor((ayi.y+ayi.h)/T)*T-ayi.h;ayi.vy=0;ayi.yer=true}
   if(ayi.vy<0&&katiMi(kat(xx,ayi.y))){const tx=Math.floor(xx/T),ty=Math.floor(ayi.y/T);if(G[ty]&&G[ty][tx]==='?'){G[ty][tx]='X';O.push({x:tx*T+T/2,y:ty*T-T/2,al:false});S.tik();ton(880,.1)}ayi.y=ty*T+T;ayi.vy=0}}
  if(kat(ayi.x+ayi.w/2,ayi.y+ayi.h-4)==='^')vur('diken');if(ayi.y>SAT*T)vur('su');
  if(ayi.inv>0)ayi.inv-=dt;if(Math.abs(ayi.vx)>20&&ayi.yer)ayi.adim+=dt*12;
  O.forEach(o=>{if(o.al)return;if(Math.abs(o.x-(ayi.x+ayi.w/2))<20&&Math.abs(o.y-(ayi.y+ayi.h/2))<24){o.al=true;bal++;toplamBal++;S.tik();hud()}});
  D.forEach(d=>{if(d.ol){d.oly=(d.oly||0)+dt*300;return}
   if(d.t==='b'){d.x+=d.vx*dt;const on=d.vx<0?d.x:d.x+26;if(katiMi(kat(on,d.y+10))||!katiMi(kat(on,d.y+T+4))||kat(on,d.y+16)==='^')d.vx*=-1}else{d.f+=dt;d.x=d.x0+Math.sin(d.f*.9)*70;d.yy=d.y+Math.sin(d.f*3)*10}
   const dy=d.t==='b'?d.y+6:d.yy;const alt=ayi.y+ayi.h;if(ayi.x+ayi.w>d.x+2&&ayi.x<d.x+26&&alt>dy&&ayi.y<dy+24){if(ayi.vy>60&&alt-dy<18){d.ol=true;ayi.vy=-430;S.pop()}else vur('dusman')}});
  K.forEach(k=>{if(!k.ac&&ayi.x>k.x){k.ac=true;kontrolX=k.x;S.dogru();mesaj='🚩 Kontrol noktası!';mesajT=1.4}});
  if(ayi.x>L.H[0]*T-10){bitti=true;S.zafer();const son=bol>=2;mesajT=0;
   kazanEkran(c.host.firstElementChild,son?'🏆':'🍯',son?`Bal Ayıcık bütün bölümleri bitirdi! Toplam ${toplamBal} bal topladın!`:`${L.ad} tamam! ${bal} bal topladın.`,`<button class="pkb" id="ays">${son?'Baştan oyna':'Sonraki bölüm ›'}</button>`);
   $(c.host,'#ays').onclick=()=>{const k=$(c.host,'.pkkaz');if(k)k.remove();bol=son?0:bol+1;if(son)toplamBal=0;kur();cv.scrollIntoView({block:'center'})};if(son)c.bitti('Ayıcık Macerası bitti!')}
  kam+=((ayi.x-VW/olc*.38)-kam)*Math.min(1,dt*6);kam=Math.max(0,Math.min(L.w*T-VW/olc,kam));if(mesajT>0)mesajT-=dt};
 const ayiCiz=(px,py)=>{x.save();x.translate(px+ayi.w/2,py+ayi.h);x.scale(ayi.yon,1);const zp=!ayi.yer;const b=Math.sin(ayi.adim)*2;
  if(ayi.inv>0&&Math.floor(ayi.inv*10)%2)x.globalAlpha=.45;
  x.fillStyle='#8a5a2b';x.fillRect(-9,-8+(zp?-3:0),6,8+(zp?0:b));x.fillRect(3,-8+(zp?-3:0),6,8-(zp?0:b));
  x.fillStyle='#3a6fd8';x.beginPath();x.roundRect(-15,-24,9,14,4);x.fill();
  x.fillStyle='#a8692f';x.beginPath();x.ellipse(0,-14,11,11,0,0,7);x.fill();x.fillStyle='#f3d3a1';x.beginPath();x.ellipse(2,-12,6,7,0,0,7);x.fill();
  x.fillStyle='#a8692f';x.beginPath();x.arc(1,-30,10,0,7);x.fill();x.beginPath();x.arc(-6,-38,4,0,7);x.arc(7,-39,4,0,7);x.fill();
  x.fillStyle='#f3d3a1';x.beginPath();x.ellipse(6,-27,5,4,0,0,7);x.fill();x.fillStyle='#2b1d16';x.beginPath();x.arc(9,-28,1.8,0,7);x.fill();x.beginPath();x.arc(4,-33,1.7,0,7);x.fill();
  x.fillStyle='#4fb36b';x.beginPath();x.ellipse(-1,-41,8,3.5,-.3,0,7);x.fill();x.strokeStyle='#2e7d46';x.lineWidth=1.2;x.beginPath();x.moveTo(-8,-39);x.lineTo(6,-43);x.stroke();
  x.fillStyle='#a8692f';x.beginPath();x.ellipse(9,-16+(zp?-5:0),3.5,5,.5,0,7);x.fill();x.restore()};
 c.dongu((dt,t)=>{if(!L)return;adim(dt);x.setTransform(2*olc,0,0,2*olc,0,0);const vw=VW/olc,vh=SAT*T;
  const g=x.createLinearGradient(0,0,0,vh);g.addColorStop(0,L.gok[0]);g.addColorStop(1,L.gok[1]);x.fillStyle=g;x.fillRect(0,0,vw,vh);
  x.fillStyle='#ffffff99';for(let i=0;i<6;i++){const bx=((i*260-kam*.2)%(vw+300)+vw+300)%(vw+300)-150;x.beginPath();x.ellipse(bx,40+(i%3)*24,40,14,0,0,7);x.ellipse(bx+26,34+(i%3)*24,26,12,0,0,7);x.fill()}
  x.fillStyle=bol===2?'#e8a15a':bol===1?'#4f9e6e':'#7cc46a';for(let i=0;i<8;i++){const hx=((i*220-kam*.45)%(vw+440)+vw+440)%(vw+440)-220;x.beginPath();x.ellipse(hx,vh-80,140,70,0,Math.PI,0);x.fill()}
  x.save();x.translate(-Math.round(kam),0);const t0=Math.max(0,Math.floor(kam/T)),t1=Math.min(L.w,t0+Math.ceil(vw/T)+2);
  for(let ty=0;ty<SAT;ty++)for(let tx=t0;tx<t1;tx++){const ch=G[ty][tx],X=tx*T,Y=ty*T;
   if(ch==='#'){x.fillStyle=bol===2?'#b97a45':'#9b6b3a';x.fillRect(X,Y,T,T);if(ty===0||G[ty-1][tx]!=='#'){x.fillStyle=bol===1?'#3f9b5c':'#5cc15a';x.fillRect(X,Y,T,9);x.fillStyle='#ffffff30';x.fillRect(X,Y,T,3)}else{x.fillStyle='#0000000d';x.fillRect(X+4,Y+6,6,4);x.fillRect(X+18,Y+18,7,4)}}
   if(ch==='='){x.fillStyle='#c98b4b';x.fillRect(X,Y,T,14);x.fillStyle='#8a5a2b';x.fillRect(X,Y+12,T,3);x.fillRect(X+T-2,Y,2,14)}
   if(ch==='?'||ch==='X'){x.fillStyle=ch==='?'?'#ffc83d':'#c9a27e';x.fillRect(X+1,Y+1,T-2,T-2);x.strokeStyle='#8a5a2b';x.lineWidth=2;x.strokeRect(X+2,Y+2,T-4,T-4);if(ch==='?'){x.fillStyle='#8a5a2b';x.font='bold 20px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('?',X+T/2,Y+T/2+1)}}
   if(ch==='~'){x.fillStyle='#3a9ad9';x.fillRect(X,Y+(ty===8?6:0),T,T);if(ty===8){x.fillStyle='#8fd3ff';x.fillRect(X,Y+6+Math.sin(t/300+tx)*2,T,3)}}
   if(ch==='^'){x.fillStyle='#6b8f3a';for(let i=0;i<3;i++){x.beginPath();x.moveTo(X+i*11,Y+T);x.lineTo(X+i*11+5,Y+8);x.lineTo(X+i*11+10,Y+T);x.fill()}x.fillStyle='#c25ba0';x.beginPath();x.arc(X+16,Y+8,4,0,7);x.fill()}}
  K.forEach(k=>{x.fillStyle='#666';x.fillRect(k.x,6*T-28,3,60);x.fillStyle=k.ac?'#4fb36b':'#e5484d';x.beginPath();x.moveTo(k.x+3,6*T-28);x.lineTo(k.x+24,6*T-20);x.lineTo(k.x+3,6*T-12);x.fill()});
  const hx=L.H[0]*T;x.fillStyle='#8a5a2b';x.fillRect(hx+8,6*T-6,30,38);x.fillStyle='#e5484d';x.beginPath();x.moveTo(hx,6*T-6);x.lineTo(hx+23,6*T-32);x.lineTo(hx+46,6*T-6);x.fill();x.fillStyle='#2b1d16';x.fillRect(hx+18,6*T+10,10,22);
  x.font='20px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🍯',hx+40,6*T-24);O.forEach(o=>{if(!o.al)x.fillText('🍯',o.x,o.y+Math.sin(t/250+o.x)*2)});
  x.font='24px serif';D.forEach(d=>{if((d.oly||0)>200)return;x.save();const dy=d.t==='b'?d.y+16:d.yy+12;x.translate(d.x+13,dy+(d.oly||0));if(d.ol)x.rotate(Math.PI);if(d.t==='b'&&d.vx>0)x.scale(-1,1);x.fillText(d.t==='b'?'🪲':'🐝',0,0);x.restore()});
  ayiCiz(ayi.x,ayi.y);x.restore();
  if(mesajT>0){x.globalAlpha=Math.min(1,mesajT*2);x.fillStyle='#fff';x.strokeStyle='#6b4423';x.lineWidth=4;x.font='bold 22px sans-serif';x.textAlign='center';x.strokeText(mesaj,vw/2,60);x.fillText(mesaj,vw/2,60);x.globalAlpha=1}});
 c.host._dbg=()=>({ayi,L,G,D,tus,zip:()=>{zipBas=true}});
 kur()}
/* =================== KAYIT =================== */
const OYUN={
 ayi:{ad:'Ayıcık Macerası',ik:'🐻',f:gAyi},
 labirent:{ad:'Labirentten Kaçış',ik:'🏃‍♀️',f:c=>gLabirent(c,'labirent')},anahtar:{ad:'Kayıp Anahtarı Bul',ik:'🔑',f:c=>gLabirent(c,'anahtar')},topla:{ad:'Anahtarları Topla',ik:'🗝️',f:c=>gLabirent(c,'topla')},
 hazine:{ad:'Gizemli Hazine',ik:'💎',f:c=>gLabirent(c,'hazine')},yol:{ad:'Kayıp Yolu Bul',ik:'🏠',f:c=>gLabirent(c,'yol')},
 kapi:{ad:'Doğru Kapıyı Bul',ik:'🚪',f:gKapi},sifre:{ad:'Şifreyi Çöz',ik:'🔐',f:gSifre},ev:{ad:'Gizemli Ev',ik:'🏚️',f:gEv},gizli:{ad:'Gizli Nesneleri Bul',ik:'🔍',f:gGizli},kup:{ad:'Zeka Küpü',ik:'🧊',f:gKup},kutu:{ad:'Kutu Kaçışı',ik:'📦',f:gKutu},
 kopru:{ad:'Köprüden Geç',ik:'🌉',f:gKopru},engel:{ad:'Engellerden Kaç',ik:'🏃',f:gEngel},
 balon:{ad:'Renkli Balonlar',ik:'🎈',f:c=>gUcan(c,'balon')},baloncuk:{ad:'Baloncuk Patlatma',ik:'🫧',f:c=>gUcan(c,'baloncuk')},cicek:{ad:'Çiçekleri Sula',ik:'🌷',f:gCicek},hayvan:{ad:'Hayvan Sesleri',ik:'🐮',f:gHayvan},
 renk:{ad:'Renkleri Öğren',ik:'🎨',f:c=>gSec(c,'renk')},sekil:{ad:'Şekilleri Tanı',ik:'🔷',f:c=>gSec(c,'sekil')},piyano:{ad:'Bebek Piyanosu',ik:'🎹',f:gPiyano},oyapboz:{ad:'Yapboz',ik:'🧩',f:gOYapboz},arabalar:{ad:'Renkli Arabalar',ik:'🚗',f:gArabalar},balik:{ad:'Balıkları Eşleştir',ik:'🐠',f:gBalik},
 makyaj:{ad:'Makyaj Yapma',ik:'💄',f:gMakyaj},tirnak:{ad:'Tırnak Yapma',ik:'💅',f:gTirnak},cim:{ad:'Çim Ekme',ik:'🌱',f:gCim},evcil:{ad:'Evcil Hayvan Bakma',ik:'🐶',f:gEvcil},oyuncak:{ad:'Mini Eğlence: Oyuncaklar',ik:'🧸',f:gOyuncak}};
function ac(id,host,o){o=o||{};const g=OYUN[id];if(!g){host.textContent='Oyun bulunamadı';return()=>{}}ISIM=o.isim||'';const c=bag(host,o.kim||'asel',o.bitti);c.dinle(host,'contextmenu',e=>{if(!(e.target.closest&&e.target.closest('input')))e.preventDefault()});c.dinle(host,'touchstart',e=>{if(e.target.closest&&e.target.closest('.ayk')&&e.cancelable)e.preventDefault()},{passive:false});acx();try{g.f(c)}catch(e){host.innerHTML='<p>Oyun açılamadı: '+esc(e.message)+'</p>';console.error(e)}return c.dur}
return {OYUN,ac,ad:id=>OYUN[id]&&OYUN[id].ad,ik:id=>OYUN[id]&&OYUN[id].ik};
})();
