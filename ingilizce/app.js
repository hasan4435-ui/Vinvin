'use strict';
/* Cep İngilizcesi — kısa günlük dersler, aralıklı tekrar, sesli kartlar, telaffuz kontrolü */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const APP=$('#app');
const ALL=[...UNITS,...ARAPCA];
const KEY='cep-ing-v1';
const GUNLUK=12; // günlük hedef: kart sayısı
const ARALIK=[0,1,2,4,8,16,35]; // kutu -> kaç gün sonra tekrar
let S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S.c=S.c||{};S.days=S.days||{};S.streak=S.streak||0;S.last=S.last||'';S.dlg=S.dlg||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNum=s=>Math.floor(new Date(s+'T12:00:00').getTime()/864e5);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
const itemId=(u,i)=>u.id+'_'+i;
const findItem=id=>{const [uid,i]=id.split('_');const u=ALL.find(x=>x.id===uid);return u&&{u,i:+i,it:u.items[+i],id}};
function tick(n=1){const t=today();S.days[t]=(S.days[t]||0)+n;
 if(S.last!==t){S.streak=(S.last&&dayNum(t)-dayNum(S.last)===1)?S.streak+1:1;S.last=t}save()}
const todayCount=()=>S.days[today()]||0;
const learned=()=>Object.values(S.c).filter(c=>c.b>=3).length;
const seen=u=>u.items.filter((_,i)=>S.c[itemId(u,i)]).length;
const due=()=>{const n=dayNum(today());return Object.entries(S.c).filter(([id,c])=>c.d<=n&&findItem(id)).sort((a,b)=>a[1].d-b[1].d).map(x=>x[0])};
function grade(id,ok){const n=dayNum(today());const c=S.c[id]||{b:0,d:n};c.b=ok?Math.min(c.b+1,ARALIK.length-1):Math.max(0,c.b-2);c.d=n+(ok?ARALIK[c.b]:0);S.c[id]=c;save()}
/* ---------- ses ---------- */
let AU=new Audio();
function play(src,rate){return new Promise(res=>{try{AU.pause()}catch(e){}AU=new Audio(src);AU.onended=AU.onerror=()=>res();AU.play().catch(()=>{fallbackTTS(src);res()})})}
const auto=src=>S.sessiz?Promise.resolve():play(src); // sessiz modda kendiliğinden ses çıkmaz
const sesYol=(id,slow)=>'ses/'+id+(slow?'s':'')+'.mp3';
function fallbackTTS(){} // sesler önceden kaydedildi; çevrimdışı ve ilk açılışta da önbellekten çalar
/* ---------- telaffuz kontrolü ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const norm=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' ؀-ۿ]/g,' ').replace(/[ً-ْٰ]/g,'').split(/\s+/).filter(Boolean);
function dinle(lang){return new Promise((res,rej)=>{if(!SR)return rej('yok');const r=new SR();r.lang=lang;r.interimResults=false;r.maxAlternatives=4;
 let done=false;r.onresult=e=>{done=true;res([...e.results[0]].map(a=>a.transcript))};r.onerror=e=>{done=true;rej(e.error)};r.onend=()=>{if(!done)rej('sessiz')};r.start();setTimeout(()=>{try{r.stop()}catch(e){}},7000)})}
function karsilastir(hedef,alts){const H=norm(hedef);let best={p:0,w:[]};
 for(const a of alts){const A=norm(a);const w=H.map(h=>({h,ok:A.includes(h)}));const p=Math.round(w.filter(x=>x.ok).length/H.length*100);if(p>=best.p)best={p,w,a}}return best}
let recMR=null;
async function kaydetCal(btn){ // konuşma tanıma yoksa: kaydet, sonra kendi sesini dinle
 if(recMR){recMR.stop();return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];recMR=new MediaRecorder(st);recMR.ondataavailable=e=>ch.push(e.data);
  recMR.onstop=()=>{st.getTracks().forEach(t=>t.stop());recMR=null;btn.classList.remove('rec');new Audio(URL.createObjectURL(new Blob(ch))).play()};
  recMR.start();btn.classList.add('rec');setTimeout(()=>recMR&&recMR.stop(),6000)}catch(e){toast('Mikrofon izni gerekiyor')}}
async function konus(btn,hedef,lang,out){
 if(!SR)return kaydetCal(btn);
 btn.classList.add('rec');out.innerHTML='Dinliyorum… şimdi söyle';
 try{const alts=await dinle(lang);const b=karsilastir(hedef,alts);btn.classList.remove('rec');
  out.innerHTML=b.w.map(x=>`<span class="w ${x.ok?'g':'x'}">${esc(x.h)}</span>`).join('')+`<div style="margin-top:6px;font-weight:700">${b.p>=85?'Harika! 👏':b.p>=60?'Güzel, biraz daha net söyle 👍':'Tekrar dene — önce yavaş dinle 🐢'} (%${b.p})</div>`;return b.p}
 catch(e){btn.classList.remove('rec');out.innerHTML=e==='not-allowed'?'Mikrofon izni ver, sonra tekrar dene':'Duyamadım, tekrar dene';return 0}}
/* ---------- ekranlar ---------- */
function vHome(){stopAll();scrollTo(0,0);const t=todayCount(),d=due().length;const cur=UNITS.find(u=>seen(u)<u.items.length)||UNITS[0];
 APP.innerHTML=`<div class="top"><h1>Cep İngilizcesi 🇬🇧</h1><button class="back" id="bilgi">Nasıl?</button></div>
 <button class="unit" id="ses" style="justify-content:center;font-weight:600">${S.sessiz?'🔇 Sessiz mod AÇIK — ses sadece 🔊 tuşuna basınca çalar':'🔊 Sesli mod — sessiz moda geçmek için dokun'}</button>
 <div class="stats"><div class="stat"><b>🔥 ${S.streak}</b><span>gün seri</span></div><div class="stat"><b>${learned()}</b><span>öğrenilen cümle</span></div><div class="stat"><b>${d}</b><span>tekrar bekliyor</span></div></div>
 <div class="hero"><h2>${t>=GUNLUK?'Bugünkü hedef tamam ✅':'Bugünkü ders'}</h2><p>${t>=GUNLUK?'İstersen bir tur daha at, ne kadar çok o kadar iyi.':'Yaklaşık 3 dakika · Şu an: '+esc(cur.n)}</p>
 <div class="bar"><i style="width:${Math.min(100,t/GUNLUK*100)}%"></i></div><button class="big" id="basla">${t?'Devam et ▶':'Başla ▶'}</button></div>
 <div class="sec">İngilizce üniteler</div>${UNITS.map((u,k)=>unitRow(u,k+1)).join('')}
 <div class="sec">Bonus: Arapça (umre ve Suriye)</div>${ARAPCA.map((u,k)=>unitRow(u,'ع')).join('')}
 <p class="mini">Uygulama internetsiz de çalışır. İlerlemen bu telefonda saklanır.</p>`;
 $('#ses').onclick=()=>{S.sessiz=!S.sessiz;save();vHome()};$('#basla').onclick=()=>ders();$('#bilgi').onclick=vBilgi;$$('.unit[data-u]').forEach(b=>b.onclick=()=>vUnit(b.dataset.u))}
function unitRow(u,no){const s=seen(u),n=u.items.length;return `<button class="unit${s>=n?' done':''}" data-u="${u.id}"><span class="no">${s>=n?'✓':no}</span><span class="t"><b>${esc(u.n)}</b><small>${esc(u.d)}</small></span><span class="p">${s}/${n}</span></button>`}
function vBilgi(){APP.innerHTML=`<div class="top"><button class="back" id="b">‹ Geri</button><h1>Nasıl çalışıyoruz?</h1><span></span></div>
 <div class="tip"><b>Her boş anda 3 dakika.</b> Reels'e girecekken buraya gir. "Başla"ya bas: önce eski cümleleri tekrar edersin, sonra birkaç yeni cümle öğrenirsin, en sonda küçük bir test.</div>
 <div class="tip"><b>Sesi dinle, sonra sen söyle.</b> 🎤 tuşuna basıp cümleyi yüksek sesle söyle; telefon hangi kelimeleri doğru söylediğini yeşil gösterir. 🐢 tuşu cümleyi yavaş okur.</div>
 <div class="tip"><b>Dürüst ol:</b> Biliyorsan "Biliyorum", emin değilsen "Tekrar". Uygulama unutmak üzere olduğun cümleyi tam zamanında yeniden sorar (aralıklı tekrar). Ezber yok, sohbet var.</div>
 <div class="tip"><b>Okunuş</b> satırı Türkçe harflerle yazıldı. "ı:" gibi iki nokta, sesi biraz uzat demek. Asıl doğru ses kayıttaki sestir; okunuşa değil sese güven.</div>
 <div class="tip"><b>Diyaloglar:</b> Her ünitenin sonunda gerçek bir konuşma var. "Rol yap" modunda karşındaki konuşur, sen kendi cümleni söylersin — gerçek hayatın provası.</div>
 <div class="tip"><b>Konuşma pratiği:</b> Haftada bir-iki kez Claude uygulamasında sesli moda geç ve "Benimle otelde resepsiyonist gibi İngilizce konuş, hatalarımı Türkçe düzelt" de.</div>`;
 $('#b').onclick=vHome}
function vUnit(uid){stopAll();scrollTo(0,0);const u=ALL.find(x=>x.id===uid);const ar=!!u.ar;
 APP.innerHTML=`<div class="top"><button class="back" id="b">‹ Geri</button><h1>${esc(u.n)}</h1><span></span></div>
 <div class="hero"><p style="margin-bottom:12px">${esc(u.d)} · ${u.items.length} cümle</p><button class="big" id="og">Bu üniteyi çalış ▶</button></div>
 ${u.dlg?`<div class="ans" style="margin-top:0"><button class="btn ghost" id="dd">🎧 Diyaloğu dinle</button><button class="btn" id="dr">🎭 Rol yap</button></div>`:''}
 <div class="sec">Cümleler (dokun, dinle)</div>
 ${u.items.map((it,i)=>`<button class="unit" data-i="${i}"><span class="t"><b class="${ar?'ar':''}" style="${ar?'font-size:22px':''}">${esc(it[0])}</b><small>${esc(it[1])} · <i>${esc(it[2])}</i></small></span><span class="p">${S.c[itemId(u,i)]?'★'.repeat(Math.min(3,S.c[itemId(u,i)].b))||'·':''}</span></button>`).join('')}`;
 $('#b').onclick=vHome;$('#og').onclick=()=>ders(u);
 if(u.dlg){$('#dd').onclick=()=>vDlg(u,false);$('#dr').onclick=()=>vDlg(u,true)}
 $$('.unit[data-i]').forEach(b=>b.onclick=()=>play(sesYol(itemId(u,+b.dataset.i))))}
/* ---------- ders oturumu ---------- */
let Q=[],qi=0,stopFlag=false;
function stopAll(){stopFlag=true;try{AU.pause()}catch(e){}}
function ders(onlyUnit){stopFlag=false;Q=[];const tekrar=due().filter(id=>!onlyUnit||id.startsWith(onlyUnit.id+'_')).slice(0,onlyUnit?4:8);
 const yeni=[];const pool=onlyUnit?[onlyUnit]:UNITS;
 for(const u of pool){u.items.forEach((_,i)=>{const id=itemId(u,i);if(!S.c[id]&&yeni.length<(onlyUnit?6:5))yeni.push(id)});if(yeni.length>=(onlyUnit?6:5))break}
 tekrar.forEach(id=>Q.push({t:Math.random()<.45?'mc':(Math.random()<.5?'build':'card'),id,rev:true}));
 yeni.forEach(id=>Q.push({t:'card',id}));
 const test=shuffle(yeni).slice(0,3).map((id,k)=>({t:k%2||findItem(id).u.ar?'mc':'build',id}));Q.push(...test);
 if(!Q.length){toast('Bu ünitede tekrar edecek bir şey kalmadı 👏');return}
 qi=0;show()}
function header(){return `<div class="top"><button class="back" id="x">✕ Bitir</button><button class="back" id="sm">${S.sessiz?'🔇':'🔊'}</button><span class="mini" style="margin:0">${qi+1} / ${Q.length}</span></div><div class="prog">${Q.map((_,k)=>`<i class="${k<=qi?'on':''}"></i>`).join('')}</div>`}
function show(){scrollTo(0,0);if(qi>=Q.length)return bitti();const q=Q[qi];({card:vCard,mc:vMC,build:vBuild})[q.t](q);$('#x').onclick=vHome;$('#sm').onclick=()=>{S.sessiz=!S.sessiz;save();if(S.sessiz)try{AU.pause()}catch(e){};toast(S.sessiz?'Sessiz mod: ses sadece 🔊 tuşuna basınca çalar':'Sesli mod açık');$('#sm').textContent=S.sessiz?'🔇':'🔊'}}
const nxt=()=>{qi++;show()};
function vCard(q){const {u,it,id}=findItem(q.id);const ar=!!u.ar,lang=ar?'ar-SA':'en-US';
 APP.innerHTML=header()+`<div class="card"><div class="kind">${q.rev?'Tekrar':'Yeni cümle'} · ${esc(u.n)}</div>
 <div class="${ar?'ar':'en'}">${esc(it[0])}</div><div id="gz" class="${q.rev?'hide':''}"><div class="ok">🗣 ${esc(it[2])}</div><div class="tr">${esc(it[1])}</div>${it[3]?`<div class="note">💡 ${esc(it[3])}</div>`:''}</div>
 ${q.rev?'<button class="reveal" id="rv">Anlamını göster</button>':''}
 <div class="tools"><button class="tool" id="p1"><i>🔊</i>Dinle</button><button class="tool" id="p2"><i>🐢</i>Yavaş</button><button class="tool" id="mic"><i>🎤</i>Sen söyle</button></div><div class="res" id="res"></div></div>
 <div class="ans"><button class="no" id="no">Tekrar</button><button class="yes" id="ok">${q.rev?'Biliyorum':'Anladım'}</button></div>`;
 const p1=()=>play(sesYol(id)),p2=()=>play(sesYol(id,1));
 $('#p1').onclick=p1;$('#p2').onclick=p2;$('#mic').onclick=e=>konus(e.currentTarget,it[0],lang,$('#res'));
 if($('#rv'))$('#rv').onclick=()=>{$('#gz').classList.remove('hide');$('#rv').remove()};
 $('#no').onclick=()=>{grade(id,false);tick();if(!q.again)Q.splice(Math.min(Q.length,qi+4),0,{t:'card',id,again:1});nxt()};
 $('#ok').onclick=()=>{grade(id,true);tick();nxt()};
 if(!S.sessiz)p1().then(()=>{if(!stopFlag&&!q.rev&&!S.sessiz&&APP.contains($('#p2')))setTimeout(()=>{if(!stopFlag&&!S.sessiz)p2()},500)})}
function vMC(q){const {u,it,id}=findItem(q.id);const ar=!!u.ar;
 const others=shuffle(ALL.filter(x=>!!x.ar===ar).flatMap(x=>x.items).filter(x=>x[1]!==it[1])).slice(0,3);const opts=shuffle([it,...others]);
 APP.innerHTML=header()+`<div class="card"><div class="kind">${S.sessiz?'Oku':'Dinle'} · anlamını seç</div><div class="tools" style="margin:0 0 6px"><button class="tool" id="p1"><i>🔊</i>Dinle</button><button class="tool" id="p2"><i>🐢</i>Yavaş</button></div>
 <div class="${ar?'ar':'en'}${S.sessiz?'':' hide'}" id="sh" style="font-size:22px">${esc(it[0])}</div><div class="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o[1])}</button>`).join('')}</div></div><div id="ft"></div>`;
 $('#p1').onclick=()=>play(sesYol(id));$('#p2').onclick=()=>play(sesYol(id,1));auto(sesYol(id));
 $$('.opt').forEach(b=>b.onclick=()=>{if($('.opt.good'))return;const ok=opts[+b.dataset.k]===it;$$('.opt').forEach(x=>{if(opts[+x.dataset.k]===it)x.classList.add('good')});if(!ok)b.classList.add('bad');
  $('#sh').classList.remove('hide');grade(id,ok);tick();if(!ok&&!q.again)Q.push({t:'card',id,rev:true,again:1});
  $('#ft').innerHTML=`<button class="btn next" id="n">${ok?'Doğru! Devam ▶':'Devam ▶'}</button>`;$('#n').onclick=nxt})}
function vBuild(q){const {u,it,id}=findItem(q.id);const words=it[0].split(/\s+/);if(words.length<3||words.length>9)return vMC(q);
 const pool=shuffle(words.map((w,k)=>({w,k})));const picked=[];
 APP.innerHTML=header()+`<div class="card"><div class="kind">Cümleyi kur</div><div class="tr" style="color:var(--ink);font-weight:600">${esc(it[1])}</div>
 <div class="slots" id="sl"></div><div class="tiles" id="tl"></div><div class="res" id="res"></div></div><div id="ft"><button class="btn ghost next" id="ip">🔊 İpucu: dinle</button></div>`;
 const draw=()=>{$('#sl').innerHTML=picked.map((p,k)=>`<button class="tile" data-s="${k}">${esc(p.w)}</button>`).join('');
  $('#tl').innerHTML=pool.map((p,k)=>`<button class="tile${picked.includes(p)?' used':''}" data-t="${k}">${esc(p.w)}</button>`).join('');
  $$('#sl .tile').forEach(b=>b.onclick=()=>{picked.splice(+b.dataset.s,1);draw()});
  $$('#tl .tile').forEach(b=>b.onclick=()=>{const p=pool[+b.dataset.t];if(picked.includes(p))return;picked.push(p);draw();if(picked.length===words.length)check()})};
 const check=()=>{const ok=picked.map(p=>p.w).join(' ')===it[0];grade(id,ok);tick();
  $('#res').innerHTML=ok?'<b style="color:var(--ok)">Doğru! 👏</b>':`<b style="color:var(--bad)">Doğrusu:</b> ${esc(it[0])}`;$$('.tile').forEach(b=>b.onclick=null);
  if(!ok&&!q.again)Q.push({t:'card',id,rev:true,again:1});auto(sesYol(id));$('#ft').innerHTML=`<button class="btn next" id="n">Devam ▶</button>`;$('#n').onclick=nxt};
 $('#ip').onclick=()=>play(sesYol(id,1));draw()}
function bitti(){const t=todayCount();
 APP.innerHTML=`<div class="done"><div class="e">${t>=GUNLUK?'🏆':'👏'}</div><h2>Bravo!</h2><p>Bugün ${t} kart çalıştın. Seri: 🔥 ${S.streak} gün.</p><p class="mini">${t>=GUNLUK?'Günlük hedef tamam. Bir tur daha atarsan daha da iyi.':'Hedefe '+(GUNLUK-t)+' kart kaldı. Bir sonraki boş anında 3 dakika daha!'}</p>
 <div class="ans"><button class="btn ghost" id="h">Ana sayfa</button><button class="btn" id="a">Bir tur daha</button></div></div>`;
 $('#h').onclick=vHome;$('#a').onclick=()=>ders()}
/* ---------- diyalog ---------- */
async function vDlg(u,rol){stopFlag=false;
 APP.innerHTML=`<div class="top"><button class="back" id="b">‹ Geri</button><h1>${rol?'🎭 Rol yap':'🎧 Diyalog'}</h1><span></span></div>
 ${rol?'<div class="tip">Mavi balonlar senin. Sıra sana gelince Türkçesine bak, İngilizcesini 🎤 ile söyle. Takılırsan "Göster"e bas. Konuşamayacağın bir ortamdaysan içinden söyle, "Göster" ile kontrol et, "Geç" ile ilerle.</div>':''}
 <div class="dl">${u.dlg.map((d,k)=>`<div class="msg ${d[0]}${rol&&d[0]==='A'?' you':''}" id="m${k}"><div class="who">${d[0]==='A'?'Sen':'Karşındaki'}</div><b>${esc(d[1])}</b><small>${esc(d[2])}</small></div>`).join('')}</div>
 <div id="ctl" style="margin-top:14px"></div>`;
 $('#b').onclick=()=>{stopAll();vUnit(u.id)};
 for(let k=0;k<u.dlg.length;k++){if(stopFlag)return;const d=u.dlg[k],m=$('#m'+k);if(!m)return;$$('.msg').forEach(x=>x.classList.remove('cur'));m.classList.add('cur');m.scrollIntoView({block:'center',behavior:'smooth'});
  if(rol&&d[0]==='A'){await new Promise(res=>{$('#ctl').innerHTML=`<div class="res" id="res" style="text-align:center"></div><div class="tools"><button class="tool" id="mic"><i>🎤</i>Söyle</button><button class="tool" id="gs"><i>👁</i>Göster</button><button class="tool" id="go"><i>⏭</i>Geç</button></div>`;
    $('#mic').onclick=async e=>{const p=await konus(e.currentTarget,d[1],'en-US',$('#res'));if(p>=60){m.classList.remove('you');await play(sesYol(u.id+'_d'+k));res()}};
    $('#gs').onclick=()=>{m.classList.remove('you');auto(sesYol(u.id+'_d'+k))};$('#go').onclick=()=>{m.classList.remove('you');res()}});$('#ctl').innerHTML=''}
  else if(S.sessiz){await new Promise(res=>{$('#ctl').innerHTML=`<div class="tools"><button class="tool" id="dn"><i>🔊</i>Dinle</button><button class="tool" id="go"><i>⏭</i>Sonraki</button></div>`;$('#dn').onclick=()=>play(sesYol(u.id+'_d'+k));$('#go').onclick=()=>res()});$('#ctl').innerHTML=''}
  else{await play(sesYol(u.id+'_d'+k));await new Promise(r=>setTimeout(r,450))}}
 if(stopFlag)return;$$('.msg').forEach(x=>x.classList.remove('cur'));S.dlg[u.id]=(S.dlg[u.id]||0)+1;tick(2);
 $('#ctl').innerHTML=`<div class="ans"><button class="btn ghost" id="t1">Tekrar dinle</button><button class="btn" id="t2">${rol?'Tekrar oyna':'Şimdi rol yap 🎭'}</button></div>`;
 $('#t1').onclick=()=>vDlg(u,false);$('#t2').onclick=()=>vDlg(u,true)}
vHome();
