'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=h=>String(h).replace(/<span class="fr"><b>(\d+)<\/b><i>(\d+)<\/i><\/span>/g,'$1/$2').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const KEY='erva-akademi-v1',GKEY='erva-galeri-v1';
const DEF={xp:0,stars:0,streak:0,lastDone:null,plan:null,stats:{},mist:[],days:{},totC:0,totN:0,fixed:0,
 rewards:[{id:1,n:'Dışarıda yemek',c:150},{id:2,n:'Gezmeye gitmek',c:250},{id:3,n:'Hediye',c:400}],reqs:[],pin:'1234',artDone:[],unlock:null};
let D;try{D=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){D=Object.assign({},DEF)}
let FACE=null;try{const f=localStorage.getItem('erva-face');if(f)FACE=f==='none'?null:f}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
let GAL=[];try{GAL=JSON.parse(localStorage.getItem(GKEY)||'[]')}catch(e){}
const saveGal=()=>{try{localStorage.setItem(GKEY,JSON.stringify(GAL))}catch(e){toast('Galeri dolu, eski bir resmi sil.')}};
const TITLES=['Çaylak','Meraklı','Kâşif','Çalışkan','Usta','Uzman','Bilge','Dahi','Efsane'];
const lvl=()=>Math.floor(Math.sqrt(D.xp/60))+1,lvlXp=l=>(l-1)*(l-1)*60;
const mast=id=>{const s=D.stats[id];return s?(s.c+1)/(s.n+2):.5};
const topicOf=(s,id)=>SUBJ[s].topics.find(t=>t.id===id);

/* ---------- ses ---------- */
let trV=null,enV=null;
const pickV=()=>{try{const vs=speechSynthesis.getVoices(),tr=vs.filter(v=>/^tr/i.test(v.lang));trV=tr.find(v=>/yelda|emel|female|kad/i.test(v.name))||tr[0]||null;enV=vs.find(v=>/^en/i.test(v.lang)&&/female|samantha|karen|google us/i.test(v.name))||vs.find(v=>/^en-(US|GB)/i.test(v.lang))||null}catch(e){}};
if('speechSynthesis' in window){pickV();speechSynthesis.onvoiceschanged=pickV}
/* İngilizce kelimeler: önceden seslendirilmiş (Kokoro-82M), yoksa cihaz sesi */
const ENW={"red": "red", "blue": "blue", "yellow": "yellow", "green": "green", "pink": "pink", "purple": "purple", "orange": "orange", "black": "black", "white": "white", "one": "one", "two": "two", "three": "three", "four": "four", "five": "five", "six": "six", "seven": "seven", "eight": "eight", "nine": "nine", "ten": "ten", "cat": "cat", "dog": "dog", "bird": "bird", "fish": "fish", "rabbit": "rabbit", "horse": "horse", "cow": "cow", "duck": "duck", "apple": "apple", "banana": "banana", "strawberry": "strawberry", "grapes": "grapes", "lemon": "lemon", "Hello": "hello", "Good morning": "good-morning", "Goodbye": "goodbye", "Thank you": "thank-you", "I'm fine": "i-m-fine", "maths": "maths", "science": "science", "English": "english", "Turkish": "turkish", "music": "music", "art": "art", "PE (physical education)": "pe-physical-education", "social studies": "social-studies", "pencil": "pencil", "pen": "pen", "eraser": "eraser", "ruler": "ruler", "notebook": "notebook", "scissors": "scissors", "schoolbag": "schoolbag", "desk": "desk", "board": "board", "book": "book", "Monday": "monday", "Tuesday": "tuesday", "Wednesday": "wednesday", "Thursday": "thursday", "Friday": "friday", "Saturday": "saturday", "Sunday": "sunday", "weekend": "weekend", "head": "head", "eye": "eye", "ear": "ear", "nose": "nose", "mouth": "mouth", "hand": "hand", "foot": "foot", "hair": "hair", "T-shirt": "t-shirt", "trousers": "trousers", "skirt": "skirt", "dress": "dress", "shoes": "shoes", "hat": "hat", "jacket": "jacket", "socks": "socks", "wake up": "wake-up", "brush my teeth": "brush-my-teeth", "have breakfast": "have-breakfast", "get dressed": "get-dressed", "go to school": "go-to-school", "do homework": "do-homework", "go to bed": "go-to-bed", "wash my face": "wash-my-face", "mother": "mother", "father": "father", "sister": "sister", "brother": "brother", "grandmother": "grandmother", "grandfather": "grandfather", "cousin": "cousin", "aunt": "aunt", "uncle": "uncle", "bread": "bread", "cheese": "cheese", "milk": "milk", "egg": "egg", "soup": "soup", "water": "water", "juice": "juice", "pasta": "pasta", "chicken": "chicken", "lion": "lion", "elephant": "elephant", "monkey": "monkey", "giraffe": "giraffe", "tiger": "tiger", "bear": "bear", "snake": "snake", "eagle": "eagle", "dolphin": "dolphin", "frog": "frog", "Germany": "germany", "Japan": "japan", "England": "england", "France": "france", "Italy": "italy", "Spain": "spain", "Egypt": "egypt", "Brazil": "brazil", "It's three o'clock.": "it-s-three-o-clock", "It's half past five.": "it-s-half-past-five", "It's quarter past eight.": "it-s-quarter-past-eight", "It's quarter to eleven.": "it-s-quarter-to-eleven", "It's seven o'clock.": "it-s-seven-o-clock", "It's half past two.": "it-s-half-past-two", "It's quarter past nine.": "it-s-quarter-past-nine", "It's quarter to one.": "it-s-quarter-to-one", "It's half past six.": "it-s-half-past-six", "It's quarter past four.": "it-s-quarter-past-four"};let ENA=null;
document.addEventListener('pointerdown',function u(){try{if(!ENA){ENA=new Audio('../din/en/red.mp3');ENA.muted=true;const p=ENA.play();if(p&&p.then)p.then(()=>{ENA.pause();ENA.muted=false}).catch(()=>{ENA.muted=false})}}catch(e){}document.removeEventListener('pointerdown',u)},{once:true});
function playEn(t,then){const f=ENW[String(t).trim()];if(!f)return false;try{speechSynthesis.cancel()}catch(e){}if(!ENA)ENA=new Audio();ENA.onended=then||null;ENA.muted=false;ENA.src='../din/en/'+f+'.mp3';const p=ENA.play();if(p&&p.catch)p.catch(()=>{});return true}
let KA=null;function konuCal(id,fb){try{speechSynthesis.cancel()}catch(e){}if(!KA)KA=new Audio();KA.onerror=()=>{KA.onerror=null;fb()};KA.src='../din/konu/erva/'+id+'.mp3';const p=KA.play();if(p&&p.catch)p.catch(()=>{})}
const konuDur=()=>{try{KA&&KA.pause()}catch(e){}};
function selamla(hi){try{if(localStorage.getItem('selam-gun')===new Date().toDateString())return}catch(e){}const f=()=>{document.removeEventListener('pointerdown',f,true);try{localStorage.setItem('selam-gun',new Date().toDateString())}catch(e){}setTimeout(()=>speak(hi+' Erva! Bugün neler öğreneceğiz bakalım?'),250)};document.addEventListener('pointerdown',f,true)}
function speak(t,en){if(en&&playEn(t))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(strip(t));u.lang=en?'en-US':'tr-TR';const v=en?enV:trV;if(v)u.voice=v;u.rate=en?.85:.95;speechSynthesis.speak(u)}catch(e){}}
const snd=n=>{try{const a=new Audio('../sounds/'+n+'.mp3');a.volume=.7;a.play().catch(()=>{})}catch(e){}};

/* ---------- günlük plan ---------- */
function weakTopic(s){return SUBJ[s].topics.map(t=>({t,v:mast(t.id)+Math.random()*.3})).sort((a,b)=>a.v-b.v)[0].t.id}
function makePlan(){let pool=['ing','din','tur','fen'];const two=[];while(two.length<2){const tot=pool.reduce((a,k)=>a+SUBJ[k].w,0);let r=Math.random()*tot;for(const k of pool){r-=SUBJ[k].w;if(r<=0){two.push(k);pool=pool.filter(x=>x!==k);break}}}
 return{day:today(),items:[{s:'mat',t:weakTopic('mat'),n:8},...two.map(s=>({s,t:weakTopic(s),n:6}))].map(x=>({...x,done:false,score:null})),bonus:false}}
function ensureDay(){const t=today();if(!D.plan||D.plan.day!==t){D.plan=makePlan();save()}if(D.lastDone&&dayDiff(D.lastDone,t)>1&&D.streak){D.streak=0;save()}}
const planDone=()=>D.plan.items.every(i=>i.done);
const artOpen=()=>planDone()||D.unlock===today();

/* ---------- görünüm iskeleti ---------- */
const ICON={play:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15.5 15H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.4"/><circle cx="10" cy="7" r="1.4"/><circle cx="15" cy="7.5" r="1.4"/>',moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/><path d="M17 3l.7 1.6L19.3 5l-1.6.7L17 7.3l-.7-1.6L14.7 5l1.6-.4z"/>',home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"/>',redo:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',art:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15.5 15H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.4"/><circle cx="10" cy="7" r="1.4"/><circle cx="15" cy="7.5" r="1.4"/>',gift:'<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C9 9 7 4 10 4s2 5 2 5c0 0 0-5 2-5s1 5-2 5"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'};
const ico=(k,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const NAV=[['home','Bugün','home'],['dersler','Dersler','book'],['din',"Kur'an Kursu",'moon'],['hata','Hata Defteri','redo'],['atolye','Atölye','art'],['oyun','Oyun Köşesi','play'],['odul','Ödüller','gift'],['veli','Veli','lock']];
let view='home';
function go(v,arg){if(window.stopOyun)stopOyun();view=v;document.body.classList.toggle('nofab',v==='oyun');try{speechSynthesis.cancel()}catch(e){}konuDur();$$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
 ({home:vHome,dersler:vDersler,hata:vHata,din:vDin,atolye:vAtolye,oyun:()=>vOyunKosesi(),odul:vOdul,veli:vVeli,ders:vLesson})[v](arg);window.scrollTo(0,0);hdr()}
function hdr(){const l=lvl(),a=lvlXp(l),b=lvlXp(l+1);$('#hstats').innerHTML=`<span class="chip lv" title="Seviye">Sv ${l} · ${TITLES[Math.min(l-1,TITLES.length-1)]}<i style="--p:${Math.round((D.xp-a)/(b-a)*100)}%"></i></span><span class="chip st">★ ${D.stars}</span><span class="chip fl">${D.streak} gün seri</span>`}
const M=()=>$('#main');
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove('on'),2600)}
function confetti(){const p=$('#party'),cols=['#2b6f77','#e8664f','#f2b632','#7b5ea7','#3f8f4f'];let h='';for(let i=0;i<70;i++)h+=`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${(Math.random()*.5).toFixed(2)}s;--x:${Math.round(Math.random()*160-80)}px;--r:${Math.round(Math.random()*720-360)}deg"></i>`;p.innerHTML=h;setTimeout(()=>p.innerHTML='',2600)}
function modal(html){$('#modal').innerHTML=`<div class="mbox">${html}</div>`;$('#modal').classList.add('on')}
const closeModal=()=>$('#modal').classList.remove('on');
const TEACH=`<svg viewBox="0 0 120 120" class="teach"><circle cx="60" cy="60" r="58" fill="#e3f0ef"/><path d="M28 120c2-26 14-38 32-38s30 12 32 38z" fill="#2b6f77"/><circle cx="60" cy="52" r="24" fill="#f0c9a6"/><path d="M34 52c-2-22 12-32 26-32s28 10 26 32c-4-10-14-16-26-16s-22 6-26 16z" fill="#4a2f1e"/><circle cx="60" cy="22" r="10" fill="#4a2f1e"/><circle cx="51" cy="53" r="6" fill="none" stroke="#1f2a33" stroke-width="2"/><circle cx="69" cy="53" r="6" fill="none" stroke="#1f2a33" stroke-width="2"/><path d="M57 53h6M53 64q7 5 14 0" stroke="#1f2a33" stroke-width="2" fill="none"/></svg>`;
const PAINT=`<svg viewBox="0 0 120 120" class="teach"><circle cx="60" cy="60" r="58" fill="#fbe3dc"/><path d="M28 120c2-26 14-38 32-38s30 12 32 38z" fill="#e8664f"/><circle cx="60" cy="54" r="24" fill="#e7b98f"/><path d="M30 46q2-24 30-24t30 24q-30-8-60 0z" fill="#7b5ea7"/><circle cx="74" cy="22" r="5" fill="#7b5ea7"/><circle cx="51" cy="55" r="2.5"/><circle cx="69" cy="55" r="2.5"/><path d="M52 66q8 6 16 0" stroke="#1f2a33" stroke-width="2" fill="none"/><path d="M92 70l18-30" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M110 40l4-8" stroke="#f2b632" stroke-width="7" stroke-linecap="round"/></svg>`;

/* ---------- ANA SAYFA ---------- */
const MOT=['Bugün de bir adım ileri! Küçük adımlar büyük başarılar getirir.','Matematik bir kas gibidir: çalıştıkça güçlenir.','Hata yapmak öğrenmenin bir parçası. Hata Defteri tam bunun için var!','Bugünkü dersleri bitir, atölye seni bekliyor.','Her doğru cevap seni ödüle biraz daha yaklaştırıyor.'];
function vHome(){ensureDay();const P=D.plan,doneN=P.items.filter(i=>i.done).length,h=new Date().getHours();
 const hi=h<12?'Günaydın':h<18?'Merhaba':'İyi akşamlar';selamla(hi);
 const badges=BADGES.filter(b=>b.ok()).map(b=>`<span class="badge" title="${esc(b.d)}">${b.n}</span>`).join('')||'<span class="muted">İlk dersini bitir, ilk rozetini kazan!</span>';
 M().innerHTML=`<section class="hero"><div class="hello"><button class="face" id="face" aria-label="Fotoğraf">${FACE?`<img src="${FACE}" alt="Erva">`:'<span>Fotoğrafını<br>ekle</span>'}</button><div><h1>${hi} Erva!</h1><p class="bubble">${pickR(MOT)}</p></div></div>
  <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="#e6dccb" stroke-width="14"/><circle cx="60" cy="60" r="50" fill="none" stroke="#2b6f77" stroke-width="14" stroke-linecap="round" stroke-dasharray="${314*doneN/3} 314" transform="rotate(-90 60 60)"/></svg><b>${doneN}/3</b><span>bugünkü ders</span></div></section>
 <h2>Bugünkü özel dersin</h2><div class="plan">${P.items.map((it,i)=>{const S=SUBJ[it.s],T=topicOf(it.s,it.t);return `<button class="pcard${it.done?' done':''}" data-i="${i}" style="--c:${S.c}"><span class="sub">${S.n}</span><b>${esc(T.n)}</b><span class="meta">${it.n} soru · ${it.done?'Tamamlandı · '+it.score+'/'+it.n:'Başla'}</span></button>`}).join('')}</div>
 <div class="row2"><button class="acard ${artOpen()?'open':''}" id="toArt">${PAINT}<div><b>Resim Atölyesi</b><span>${artOpen()?'Açık! Ressam öğretmen seni bekliyor.':'Bugünkü 3 dersi bitirince açılır.'}</span></div></button>
 <button class="acard" id="toMist"><div class="bigN">${D.mist.length}</div><div><b>Hata Defteri</b><span>${D.mist.length?'Yanlışlarını tekrar et, puan kazan.':'Hiç yanlışın yok, harika!'}</span></div></button></div>
 <button class="msgbtn" id="gb">💬 Babama mesaj gönder (öneri / hata)</button>
 <h2>Rozetlerin</h2><div class="badges">${badges}</div>`;
 $$('.pcard').forEach(b=>b.onclick=()=>{const it=P.items[b.dataset.i];startLesson(it.s,it.t,it.n,+b.dataset.i)});
 $('#face').onclick=faceMenu;$('#toArt').onclick=()=>go('atolye');$('#gb').onclick=geriBildirim;$('#toMist').onclick=()=>go('hata')}

/* ---------- DERSLER ---------- */
function vDersler(){M().innerHTML=`<h1>Dersler</h1><p class="muted">Bir konuya dokunarak ekstra çalışabilirsin. Çubuklar o konudaki başarını gösterir.</p>${Object.entries(SUBJ).map(([k,S])=>`<section class="subj" style="--c:${S.c}"><h2>${S.n}</h2><div class="topics">${S.topics.map(t=>{const s=D.stats[t.id],p=s?Math.round(s.c/s.n*100):null;return `<button class="topic" data-s="${k}" data-t="${t.id}"><b>${esc(t.n)}</b><span class="th">${esc(t.th)}</span><span class="bar"><i style="width:${p??0}%"></i></span><span class="pc">${p===null?'Henüz çalışılmadı':'%'+p+' başarı · '+s.n+' soru'}</span></button>`}).join('')}${OPEN[k]?`<button class="topic open" data-s="${k}" data-o="1"><b>Yazılı Provası</b><span class="th">Açık uçlu sorular</span><span class="pc">Cevabını yaz, örnek cevapla karşılaştır</span></button>`:''}</div></section>`).join('')}`;
 $$('.topic').forEach(b=>b.onclick=()=>b.dataset.o?startOpen(b.dataset.s):startLesson(b.dataset.s,b.dataset.t,8,null))}

/* ---------- DERS AKIŞI ---------- */
let L=null;
const OPENOK=['m_top','m_carp','m_onc','m_ort','m_kc','m_cev','m_kto','m_yuv','m_graf','m_oku'];
const isNumAns=x=>/^[\d.]+( cm)?$/.test(x)||/^\d+\/\d+$/.test(x);
function makeQs(t,n){const out=[],seen=new Set();let g=0;
 if(t.gen){while(out.length<n&&g++<80){const q=t.gen();const k=strip(q.q)+'|'+q.ch[q.a];if(!seen.has(k)){seen.add(k);out.push(q)}}}
 else{out.push(...shuf(t.qs).slice(0,n))}
 /* matematikte yarısı açık uçlu (cevabı yaz) */
 return out.map((q,i)=>{const ans=strip(q.ch[q.a]);return(OPENOK.includes(t.id)&&i%2===1&&isNumAns(ans))?{...q,open:true,ans}:q})}
function startLesson(s,tid,n,pi){const t=topicOf(s,tid);L={s,t,qs:makeQs(t,n),i:0,ok:0,pi,phase:'learn',review:false};go('ders')}
function startReview(){if(!D.mist.length)return;const qs=shuf(D.mist).slice(0,8).map(m=>({...m.q,_m:m.key,_s:m.s,_t:m.t}));L={s:qs[0]._s,t:{n:'Hata Defteri',id:'review'},qs,i:0,ok:0,pi:null,phase:'q',review:true};go('ders')}
function startOpen(s){const qs=shuf(OPEN[s]).slice(0,3).map(x=>({wr:true,q:x[0],model:x[1]}));L={s,t:{n:'Yazılı Provası',id:'open_'+s},qs,i:0,ok:0,pi:null,phase:'q',review:false,open:true};go('ders')}
function vLesson(){if(!L)return go('home');const S=SUBJ[L.s];
 if(L.phase==='learn'){const t=L.t;M().innerHTML=`<div class="lesson" style="--c:${S.c}"><div class="lhead"><button class="back" id="bk">‹ Geri</button><span class="sub">${S.n} · ${esc(t.th||'')}</span></div>
  <div class="teacher">${TEACH}<div class="bubble big"><b>Bugün: ${esc(t.n)}</b><br>Önce kısaca konuyu hatırlayalım, sonra sorulara geçeceğiz.</div></div>
  <div class="learn">${t.learn.map(x=>`<div class="lc">${x}</div>`).join('')}${t.voc?`<div class="voc">${t.voc.map(w=>`<button class="vw" data-en="${esc(w[1])}"><b>${esc(w[1])}</b><span>${esc(w[0])}</span></button>`).join('')}</div>`:''}</div>
  <div class="acts"><button class="btn ghost" id="lis">Sesli dinle</button><button class="btn" id="goQ">Sorulara geç →</button></div></div>`;
  $('#bk').onclick=()=>go(L.pi!==null?'home':'dersler');$('#lis').onclick=()=>konuCal(t.id,()=>speak(t.learn.join('. ')));$('#goQ').onclick=()=>{L.phase='q';vLesson()};
  $$('.vw').forEach(b=>b.onclick=()=>speak(b.dataset.en,true));return}
 if(L.phase==='end')return vEnd();
 const q=L.qs[L.i],N=L.qs.length;
 M().innerHTML=`<div class="lesson" style="--c:${S.c}"><div class="lhead"><button class="back" id="bk">‹ Çık</button><span class="sub">${esc(L.t.n)}</span><span class="dots">${L.qs.map((_,j)=>`<i class="${j<L.i?'d':j===L.i?'c':''}"></i>`).join('')}</span></div>
  <div class="qcard"><div class="qn">Soru ${L.i+1}/${N}${q.open?' · <em>Cevabını yaz</em>':q.wr?' · <em>Yazılı provası</em>':''}${q.say?` <button class="say" id="say">Dinle</button>`:''}</div><div class="qt">${q.q}</div>
  ${q.wr?`<textarea id="wa" rows="5" placeholder="Cevabını buraya yaz..."></textarea><div class="acts"><button class="btn" id="show">Örnek cevabı göster</button></div><div id="fb"></div>`
   :q.open?`<div class="openA"><input id="oa" inputmode="${/\//.test(q.ans)?'text':'numeric'}" autocomplete="off" placeholder="${/\//.test(q.ans)?'örnek: 3/7':'cevap'}"><span class="unit">${/ cm$/.test(q.ans)?'cm':''}</span><button class="btn" id="chk">Kontrol et</button></div>${/\//.test(q.ans)?'<p class="muted">Kesri pay/payda şeklinde yaz. Örnek: 3/7</p>':''}<div id="fb"></div>`
   :`<div class="choices">${q.ch.map((c,j)=>`<button class="ch" data-j="${j}"><span class="lt">${'ABCD'[j]}</span><span>${c}</span></button>`).join('')}</div><div id="fb"></div>`}</div></div>`;
 $('#bk').onclick=()=>{if(confirm2())go(L.pi!==null?'home':'dersler')};if(q.say)$('#say').onclick=()=>speak(q.say,true);
 if(q.wr){$('#show').onclick=()=>{$('#show').remove();$('#fb').innerHTML=`<div class="fb info"><b>Örnek cevap</b><p>${esc(q.model)}</p><p class="muted">Kendi cevabını karşılaştır. Önemli noktaların hepsini yazdın mı?</p><div class="acts"><button class="btn ghost" id="wn">Eksik yazdım</button><button class="btn" id="wy">Tam yazdım</button></div></div>`;
   const fin=ok=>{record(q,ok,true);next()};$('#wy').onclick=()=>fin(true);$('#wn').onclick=()=>fin(false)};return}
 if(q.open){const inp=$('#oa');inp.focus();const chk=()=>{const v=inp.value.trim().replace(/\s/g,'').replace(/cm$/,'');if(!v)return;const norm=x=>x.replace(/\./g,'').replace(/,/g,'').replace(/cm$/,'').replace(/\s/g,'');
   const ok=norm(v)===norm(q.ans);inp.disabled=true;$('#chk').remove();feedback(q,ok,`Doğru cevap: <b>${esc(q.ans)}</b>`)};$('#chk').onclick=chk;inp.onkeydown=e=>{if(e.key==='Enter')chk()};return}
 $$('.ch').forEach(b=>b.onclick=()=>{if(L.lock)return;L.lock=true;const j=+b.dataset.j,ok=j===q.a;b.classList.add(ok?'ok':'no');if(!ok)$$('.ch')[q.a].classList.add('ok');$$('.ch').forEach(x=>x.disabled=true);feedback(q,ok,'')})}
const confirm2=()=>L.i===0||window.__c2||(window.__c2=1,toast('Çıkmak için tekrar dokun. İlerlemen kaydedilmez.'),setTimeout(()=>window.__c2=0,2500),false);
function record(q,ok,written){const tid=q._t||L.t.id;if(!written&&tid!=='review'){const s=D.stats[tid]||(D.stats[tid]={c:0,n:0});s.n++;if(ok)s.c++}
 const d=D.days[today()]||(D.days[today()]={q:0,c:0});d.q++;if(ok){d.c++;D.totC++;L.ok++}D.totN++;
 D.xp+=ok?10:2;if(ok)D.stars+=written?2:1;
 if(!written){const key=strip(q.q).slice(0,120);if(L.review){if(ok){D.mist=D.mist.filter(m=>m.key!==q._m);D.fixed++}}
  else if(!ok&&!D.mist.some(m=>m.key===key)){const {_m,_s,_t,...qq}=q;D.mist.push({key,s:L.s,t:L.t.id,q:qq,d:today()});if(D.mist.length>80)D.mist.shift()}}
 save();hdr()}
function feedback(q,ok,extra){record(q,ok,false);if(ok){snd('basari');setTimeout(()=>{if(/Erva/.test(window._ovgu||''))speak(window._ovgu)},60)}
 $('#fb').innerHTML=`<div class="fb ${ok?'good':'bad'}"><b>${ok?(window._ovgu=pickR(['Doğru!','Harika Erva!','Süper!','Aferin Erva!','Bravo Erva!','Harika!'])):'Olmadı, ama sorun değil.'}</b>${extra?`<p>${extra}</p>`:''}<p>${q.ex}</p><div class="acts"><button class="btn" id="nx">${L.i+1<L.qs.length?'Sonraki soru →':'Dersi bitir'}</button></div></div>`;
 $('#nx').onclick=next;$('#nx').scrollIntoView({behavior:'smooth',block:'nearest'})}
function next(){L.lock=false;L.i++;if(L.i>=L.qs.length){L.phase='end'}vLesson()}
function vEnd(){const N=L.qs.length,S=SUBJ[L.s];let extra='';
 if(L.pi!==null){const it=D.plan.items[L.pi];it.done=true;it.score=L.ok;
  if(planDone()&&!D.plan.bonus){D.plan.bonus=true;D.stars+=20;const t=today();if(D.lastDone!==t){D.streak=(D.lastDone&&dayDiff(D.lastDone,t)===1)?D.streak+1:1;D.lastDone=t}extra=`<div class="fb good"><b>Bugünkü özel dersini tamamladın!</b><p>+20 bonus yıldız · Seri: ${D.streak} gün · Resim Atölyesi açıldı!</p></div>`;snd('alkis')}}
 track(`${S.n} | ${L.t.n} | ${L.ok}/${N} doğru`);if(L.pi!==null&&D.plan.bonus&&D.plan.items.every(i=>i.done)&&!D.plan.tr){D.plan.tr=1;track('GÜNÜN DERSLERİNİ BİTİRDİ | seri '+D.streak+' gün')}save();hdr();confetti();
 const pct=Math.round(L.ok/N*100),msg=pct===100?'Mükemmel! Hepsi doğru!':pct>=75?'Çok iyi gidiyorsun!':pct>=50?'Güzel! Biraz daha pratikle tam olacak.':'Bu konu biraz zorlamış. Hata Defteri\'nden tekrar edelim, öğretmenine de sorabilirsin.';
 M().innerHTML=`<div class="lesson end" style="--c:${S.c}">${TEACH}<h1>${L.ok}/${N} doğru</h1><p class="bubble big">${msg}</p>${extra}
  <div class="acts"><button class="btn ghost" id="again">Bu konuyu tekrar çalış</button><button class="btn" id="home">${planDone()?'Atölyeye git':'Ana sayfaya dön'}</button></div></div>`;
 $('#again').onclick=()=>L.open?startOpen(L.s):L.review?startReview():startLesson(L.s,L.t.id,8,null);$('#home').onclick=()=>go(planDone()?'atolye':'home')}

/* ---------- HATA DEFTERİ ---------- */
function vHata(){M().innerHTML=`<h1>Hata Defteri</h1><p class="muted">Yanlış yaptığın sorular burada birikir. Tekrar çözüp doğru yaptığında defterden silinir.</p>
 ${D.mist.length?`<div class="acts"><button class="btn" id="rv">${Math.min(8,D.mist.length)} soruyu tekrar et</button></div><div class="mlist">${D.mist.slice().reverse().map(m=>`<div class="mi" style="--c:${SUBJ[m.s].c}"><span class="sub">${SUBJ[m.s].n}</span><p>${esc(strip(m.q.q)).slice(0,140)}</p></div>`).join('')}</div>`:`<div class="empty">${TEACH}<p>Defterin bomboş. Harika gidiyorsun!</p></div>`}<p class="muted">Şimdiye kadar düzelttiğin hata: <b>${D.fixed}</b></p>`;
 if(D.mist.length)$('#rv').onclick=startReview}

/* ---------- ÖDÜLLER ---------- */
function vOdul(){M().innerHTML=`<h1>Ödüller</h1><div class="wallet"><b>★ ${D.stars}</b><span>yıldızın var</span></div><p class="muted">Her doğru cevap 1 yıldız, günü tamamlamak 20 yıldız, her resim dersi 10 yıldız kazandırır.</p>
 <div class="rewards">${D.rewards.map(r=>{const p=Math.min(100,Math.round(D.stars/r.c*100));return `<div class="rw"><b>${esc(r.n)}</b><span>★ ${r.c}</span><span class="bar"><i style="width:${p}%"></i></span><button class="btn${D.stars>=r.c?'':' ghost'}" data-id="${r.id}" ${D.stars>=r.c?'':'disabled'}>${D.stars>=r.c?'Ödülü iste':(r.c-D.stars)+' yıldız kaldı'}</button></div>`}).join('')}</div>
 ${D.reqs.length?`<h2>İsteklerin</h2><div class="reqs">${D.reqs.slice().reverse().map(q=>`<div class="rq ${q.st}"><b>${esc(q.n)}</b><span>${q.d}</span><em>${{bekliyor:'Veli onayı bekliyor',onay:'Onaylandı!',red:'Bu sefer olmadı (yıldızlar iade edildi)'}[q.st]}</em></div>`).join('')}</div>`:''}`;
 $$('.rw .btn').forEach(b=>b.onclick=()=>{const r=D.rewards.find(x=>x.id==b.dataset.id);if(!r||D.stars<r.c)return;D.stars-=r.c;D.reqs.push({id:Date.now(),n:r.n,c:r.c,d:today(),st:'bekliyor'});track('ÖDÜL İSTEDİ | '+r.n);save();hdr();confetti();toast('İsteğin gönderildi! Annene veya babana göster.');vOdul()})}

/* ---------- VELİ PANELİ ---------- */
let veliOk=false;
function vVeli(){if(!veliOk){M().innerHTML=`<div class="pin"><h1>Veli Paneli</h1><p class="muted">Bu bölüm veliler içindir. Şifreyi gir (ilk şifre: 1234, panelden değiştirilebilir).</p><input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off"><button class="btn" id="pk">Gir</button></div>`;
  const tr=()=>{if($('#pin').value===D.pin){veliOk=true;vVeli()}else toast('Şifre yanlış')};$('#pk').onclick=tr;$('#pin').onkeydown=e=>{if(e.key==='Enter')tr()};return}
 const subj=Object.entries(SUBJ).map(([k,S])=>{let c=0,n=0;S.topics.forEach(t=>{const s=D.stats[t.id];if(s){c+=s.c;n+=s.n}});return{k,S,c,n,p:n?Math.round(c/n*100):null}});
 const weak=Object.entries(D.stats).filter(([,s])=>s.n>=3).map(([id,s])=>{const k=Object.keys(SUBJ).find(k=>SUBJ[k].topics.some(t=>t.id===id));return{id,k,p:Math.round(s.c/s.n*100),n:s.n,t:topicOf(k,id)}}).sort((a,b)=>a.p-b.p).slice(0,5);
 const last=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return{k,l:['Pz','Pt','Sa','Ça','Pe','Cu','Ct'][d.getDay()],v:(D.days[k]||{q:0}).q}});const mx=Math.max(10,...last.map(x=>x.v));
 M().innerHTML=`<h1>Veli Paneli</h1>
 <section class="card"><h2>Bugün</h2><p>${D.plan.items.map(it=>`${SUBJ[it.s].n}: ${it.done?`<b>${it.score}/${it.n}</b>`:'yapılmadı'}`).join(' · ')}</p><p>Seri: <b>${D.streak} gün</b> · Toplam soru: <b>${D.totN}</b> · Doğru oranı: <b>${D.totN?Math.round(D.totC/D.totN*100):0}%</b> · Düzeltilen hata: <b>${D.fixed}</b></p></section>
 <section class="card"><h2>Son 7 gün (çözülen soru)</h2><div class="week">${last.map(x=>`<div><i style="height:${x.v/mx*100}%"></i><b>${x.v}</b><span>${x.l}</span></div>`).join('')}</div></section>
 <section class="card"><h2>Derslere göre başarı</h2>${subj.map(x=>`<div class="srow" style="--c:${x.S.c}"><b>${x.S.n}</b><span class="bar"><i style="width:${x.p??0}%"></i></span><span>${x.p===null?'—':'%'+x.p+' ('+x.n+' soru)'}</span></div>`).join('')}</section>
 <section class="card"><h2>Desteğe ihtiyaç duyduğu konular</h2>${weak.length?weak.map(w=>`<p><b>${SUBJ[w.k].n}</b> · ${esc(w.t.n)}: %${w.p} (${w.n} soru)</p>`).join(''):'<p class="muted">Yeterli veri oluşunca burada görünecek (konu başına en az 3 soru).</p>'}</section>
 <section class="card"><h2>Ödül istekleri</h2>${D.reqs.filter(q=>q.st==='bekliyor').map(q=>`<div class="rq"><b>${esc(q.n)}</b> <span>${q.d}</span> <button class="btn sm" data-a="${q.id}">Onayla</button> <button class="btn sm ghost" data-r="${q.id}">Reddet</button></div>`).join('')||'<p class="muted">Bekleyen istek yok.</p>'}</section>
 <section class="card"><h2>Ödülleri düzenle</h2><div id="rwe">${D.rewards.map(r=>`<div class="rwe"><input value="${esc(r.n)}" data-n="${r.id}"><input type="number" min="10" value="${r.c}" data-c="${r.id}"><button class="btn sm ghost" data-del="${r.id}">Sil</button></div>`).join('')}</div><div class="acts"><button class="btn sm ghost" id="addR">+ Ödül ekle</button><button class="btn sm" id="saveR">Kaydet</button></div></section>
 <section class="card"><h2>Ayarlar</h2><div class="acts"><button class="btn sm ghost" id="unl">Atölyeyi bugün için aç</button><button class="btn sm ghost" id="np">Şifreyi değiştir</button><button class="btn sm ghost" id="fc">Erva'nın fotoğrafını değiştir</button>${FACE?'<button class="btn sm ghost" id="fx">Fotoğrafı kaldır</button>':''}<button class="btn sm" id="rep">WhatsApp'la rapor gönder</button><button class="btn sm ghost" id="gcnow">Veli Takip'e şimdi gönder</button><button class="btn sm ghost" id="out">Panelden çık</button></div><p class="muted">Veli Takip: ${gcLoad().length?`<b>${gcLoad().length} kayıt gönderilmeyi bekliyor</b>`:"bekleyen kayıt yok ✓"}${(()=>{const t=+localStorage.getItem("gc-son")||0;return t?" · son gönderim "+new Date(t).toLocaleString("tr-TR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):""})()}</p><p class="muted">Veriler bu cihazda saklanır. Uygulama telefonun diğer uygulamalarını kısıtlayamaz; ekran süresini iPhone/iPad'de "Ekran Süresi", Android'de "Family Link" ile ayarlayabilirsiniz.</p></section>`;
 $$('[data-a]').forEach(b=>b.onclick=()=>{const q=D.reqs.find(x=>x.id==b.dataset.a);q.st='onay';save();toast('Onaylandı');vVeli()});
 $$('[data-r]').forEach(b=>b.onclick=()=>{const q=D.reqs.find(x=>x.id==b.dataset.r);q.st='red';D.stars+=q.c;save();hdr();vVeli()});
 $$('[data-del]').forEach(b=>b.onclick=()=>{D.rewards=D.rewards.filter(r=>r.id!=b.dataset.del);save();vVeli()});
 $('#addR').onclick=()=>{D.rewards.push({id:Date.now(),n:'Yeni ödül',c:200});save();vVeli()};
 $('#saveR').onclick=()=>{D.rewards.forEach(r=>{const n=$(`[data-n="${r.id}"]`),c=$(`[data-c="${r.id}"]`);if(n)r.n=n.value.trim()||r.n;if(c)r.c=Math.max(10,parseInt(c.value)||r.c)});save();toast('Ödüller kaydedildi')};
 $('#unl').onclick=()=>{D.unlock=today();save();toast('Atölye bugün için açıldı')};
 $('#np').onclick=()=>{modal(`<h2>Yeni şifre</h2><input id="np1" type="password" inputmode="numeric" maxlength="8"><div class="acts"><button class="btn ghost" id="mc">Vazgeç</button><button class="btn" id="ms">Kaydet</button></div>`);$('#mc').onclick=closeModal;$('#ms').onclick=()=>{const v=$('#np1').value.trim();if(v.length<4)return toast('En az 4 hane');D.pin=v;save();closeModal();toast('Şifre değişti')}};
 $('#fc').onclick=faceMenu;if($('#fx'))$('#fx').onclick=()=>{FACE=null;try{localStorage.setItem('erva-face','none')}catch(e){}vVeli()};
 $('#rep').onclick=report;
 $('#gcnow').onclick=async()=>{const n=gcLoad().length;if(!navigator.onLine)return toast('İnternet yok, bağlanınca kendiliğinden gönderilecek');await gcFlush();const k=gcLoad().length;toast(k?k+' kayıt gönderilemedi. İnternet bağlantısını kontrol edin.':(n?n+' kayıt gönderildi ✓':'Bekleyen kayıt yok, hepsi gönderilmiş ✓'));vVeli()};
 $('#out').onclick=()=>{veliOk=false;go('home')}}

/* ---------- ATÖLYE ---------- */
function vAtolye(sub){if(!artOpen()){const n=D.plan.items.filter(i=>i.done).length;M().innerHTML=`<div class="empty">${PAINT}<h1>Resim Atölyesi</h1><p class="bubble big">Atölye, bugünkü 3 dersini bitirince açılır. ${n}/3 tamamladın, az kaldı!</p><button class="btn" id="hm">Derslere dön</button></div>`;$('#hm').onclick=()=>go('home');return}
 const di=Math.floor(new Date(today()).getTime()/864e5)%DAILY.length;
 M().innerHTML=`<h1>Resim Atölyesi</h1><div class="teacher">${PAINT}<div class="bubble big"><b>Ressam Öğretmen:</b> Hoş geldin! Bugünün çizim görevi: <b>${DAILY[di]}</b></div></div>
 <div class="acts"><button class="btn" id="free">Serbest çizim</button><button class="btn ghost" id="gal">Galerim (${GAL.length})</button></div>
 <h2>Ressam Öğretmen'den dersler</h2><div class="arts">${ART.map(a=>`<button class="art${D.artDone.includes(a.id)?' done':''}" data-id="${a.id}"><svg viewBox="0 0 1200 900"><rect width="1200" height="900" fill="#fff"/><g fill="none" stroke="#2b6f77" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">${a.steps.map(s=>s[1]).join('')}</g></svg><b>${a.n}</b><span>${a.lvl}${D.artDone.includes(a.id)?' · Tamamlandı':' · +10 yıldız'}</span></button>`).join('')}</div>`;
 $('#free').onclick=()=>board(null);$('#gal').onclick=gallery;$$('.art').forEach(b=>b.onclick=()=>board(ART.find(a=>a.id===b.dataset.id)))}
const PALC=['#1f2a33','#ffffff','#e8392f','#ff8a1f','#f2b632','#ffe680','#3f8f4f','#9fd36b','#2f7de8','#7fd0ff','#7b5ea7','#ff7aa2','#8a5a2b','#e7b98f','#9aa1ab'];
function board(lesson){let color='#1f2a33',size=8,er=false,step=0,guide=true;const strokes=[];
 M().innerHTML=`<div class="studio"><div class="shead"><button class="back" id="bk">‹ Atölye</button><b>${lesson?esc(lesson.n):'Serbest çizim'}</b></div>
 ${lesson?`<div class="steach">${PAINT}<div class="bubble"><b id="stn"></b><span id="stx"></span><div class="acts"><button class="btn sm ghost" id="sp">‹ Önceki</button><button class="btn sm ghost" id="sl">Dinle</button><button class="btn sm ghost" id="sg">Rehberi gizle</button><button class="btn sm" id="sn">Sonraki ›</button></div></div></div>`:''}
 <div class="sbody"><div class="canvaswrap"><canvas id="cv" width="1200" height="900"></canvas><svg id="gd" viewBox="0 0 1200 900"></svg></div>
 <div class="tools"><div class="pal">${PALC.map(c=>`<button class="sw" style="background:${c}" data-c="${c}"></button>`).join('')}<label class="sw cust"><input type="color" id="cc" value="#2b6f77"></label></div>
 <div class="tbtns"><button class="tb sz" data-s="4">İnce</button><button class="tb sz on" data-s="8">Orta</button><button class="tb sz" data-s="22">Kalın</button><button class="tb" id="er">Silgi</button><button class="tb" id="un">Geri al</button><button class="tb" id="cl">Temizle</button><button class="tb save" id="sv">Kaydet</button></div></div></div></div>`;
 const cv=$('#cv'),cx=cv.getContext('2d'),gd=$('#gd');
 const paint=()=>{cx.fillStyle='#fff';cx.fillRect(0,0,1200,900);for(const s of strokes)drawStroke(s)};
 const drawStroke=s=>{cx.strokeStyle=s.c;cx.lineWidth=s.w;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();const p=s.p;cx.moveTo(p[0][0],p[0][1]);if(p.length===1)cx.lineTo(p[0][0]+.1,p[0][1]);for(let i=1;i<p.length-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;cx.quadraticCurveTo(p[i][0],p[i][1],mx,my)}if(p.length>1)cx.lineTo(p[p.length-1][0],p[p.length-1][1]);cx.stroke()};
 paint();let cur=null;
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*900/r.height]};
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);const pr=e.pointerType==='pen'&&e.pressure?(.4+e.pressure*1.2):1;cur={c:er?'#ffffff':color,w:(er?size*2.5:size)*pr,p:[pt(e)]};strokes.push(cur);drawStroke(cur)};
 cv.onpointermove=e=>{if(!cur)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of evs)cur.p.push(pt(ev));const p=cur.p,n=p.length;cx.strokeStyle=cur.c;cx.lineWidth=cur.w;cx.lineCap='round';cx.beginPath();cx.moveTo(p[Math.max(0,n-1-evs.length)][0],p[Math.max(0,n-1-evs.length)][1]);for(let i=n-evs.length;i<n;i++)cx.lineTo(p[i][0],p[i][1]);cx.stroke()};
 cv.onpointerup=cv.onpointercancel=()=>{if(cur){cur=null;paint()}};
 $$('.sw[data-c]').forEach(b=>b.onclick=()=>{color=b.dataset.c;er=false;$('#er').classList.remove('on');$$('.sw').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
 $('#cc').oninput=e=>{color=e.target.value;er=false};
 $$('.sz').forEach(b=>b.onclick=()=>{size=+b.dataset.s;$$('.sz').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
 $('#er').onclick=()=>{er=!er;$('#er').classList.toggle('on',er)};$('#un').onclick=()=>{strokes.pop();paint()};
 $('#cl').onclick=()=>{if(!strokes.length)return;modal(`<h2>Tuvali temizle?</h2><p>Çizdiğin her şey silinecek.</p><div class="acts"><button class="btn ghost" id="mc">Vazgeç</button><button class="btn" id="ms">Temizle</button></div>`);$('#mc').onclick=closeModal;$('#ms').onclick=()=>{strokes.length=0;paint();closeModal()}};
 $('#sv').onclick=()=>{if(!strokes.length)return toast('Önce bir şeyler çiz!');track('Resim kaydetti | '+(lesson?lesson.n:'Serbest'));const o=document.createElement('canvas');o.width=800;o.height=600;o.getContext('2d').drawImage(cv,0,0,800,600);GAL.unshift({d:o.toDataURL('image/jpeg',.82),t:today(),n:lesson?lesson.n:'Serbest çizim'});if(GAL.length>24)GAL.length=24;saveGal();
  if(lesson&&!D.artDone.includes(lesson.id)){D.artDone.push(lesson.id);D.stars+=10;D.xp+=30;save();hdr();toast('Resmin galeriye kaydedildi! +10 yıldız')}else toast('Resmin galeriye kaydedildi!');confetti()};
 $('#bk').onclick=()=>vAtolye();
 const showStep=()=>{if(!lesson)return;const S=lesson.steps;$('#stn').textContent=step===0?lesson.tip:`Adım ${step}/${S.length}`;$('#stx').textContent=step===0?' Hazırsan "Sonraki"ye bas.':' '+S[step-1][0];
  gd.innerHTML=guide&&step>0?`<g fill="none" stroke="#9aa1ab" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" opacity=".7">${S.slice(0,step-1).map(s=>s[1]).join('')}</g><g fill="none" stroke="#e8664f" stroke-width="6" stroke-dasharray="14 12" stroke-linecap="round" class="pulse">${S[step-1][1]}</g>`:'';
  $('#sp').disabled=step===0;$('#sn').textContent=step>=S.length?'Bitti':'Sonraki ›';};
 if(lesson){showStep();$('#sn').onclick=()=>{if(step<lesson.steps.length){step++;showStep();speak($('#stx').textContent)}else $('#sv').click()};$('#sp').onclick=()=>{if(step>0){step--;showStep()}};
  $('#sl').onclick=()=>speak(($('#stn').textContent||'')+' '+$('#stx').textContent);$('#sg').onclick=()=>{guide=!guide;$('#sg').textContent=guide?'Rehberi gizle':'Rehberi göster';showStep()}}}
function gallery(){M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Atölye</button><b>Galerim</b></div>${GAL.length?`<div class="gal">${GAL.map((g,i)=>`<button class="gi" data-i="${i}"><img src="${g.d}" alt=""><span>${esc(g.n)} · ${g.t}</span></button>`).join('')}</div>`:'<div class="empty"><p>Henüz kaydedilmiş resmin yok.</p></div>'}<p class="muted">Resimlerin sadece bu cihazda saklanır.</p>`;
 $('#bk').onclick=()=>vAtolye();$$('.gi').forEach(b=>b.onclick=()=>{const g=GAL[b.dataset.i];modal(`<img class="big" src="${g.d}" alt=""><p>${esc(g.n)} · ${g.t}</p><div class="acts"><button class="btn ghost" id="mdel">Sil</button><button class="btn" id="mc">Kapat</button></div>`);$('#mc').onclick=closeModal;$('#mdel').onclick=()=>{GAL.splice(+b.dataset.i,1);saveGal();closeModal();gallery()}})}

/* ---------- FOTOĞRAF (sadece bu cihazda) ---------- */
function pickFace(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>cropFace(r.result,d=>{FACE=d;try{localStorage.setItem('erva-face',FACE)}catch(e){}if(view==='home')vHome();else vVeli();toast('Fotoğraf eklendi!')});r.readAsDataURL(f)};i.click()}
/* yüz ayarlama: sürükle + yakınlaştır (fotoğraf sadece bu cihazda kalır) */
function cropFace(src,done){const im=new Image();im.onload=()=>{const w=im.naturalWidth,h=im.naturalHeight,V=280;
 let z=1.6,base=V/Math.min(w,h),cx=w/2,cy=h*(h>w*1.15?.44:.5);
 modal(`<h2>Yüzü daireye yerleştir</h2><p class="muted">Parmağınla kaydır, alttaki çubukla büyüt.</p><div class="crop" id="crp" style="width:${V}px;height:${V}px"><canvas id="ccv" width="${V*2}" height="${V*2}"></canvas><div class="ring2"></div></div><input type="range" id="cz" min="1" max="5" step="0.05" value="${z}"><div class="acts"><button class="btn ghost" id="mc">Vazgeç</button><button class="btn" id="ms">Tamam</button></div>`);
 const cv=$('#ccv'),cx2=cv.getContext('2d');
 const clamp=()=>{const half=V/2/(base*z);cx=Math.min(w-half,Math.max(half,cx));cy=Math.min(h-half,Math.max(half,cy))};
 const draw=()=>{clamp();const s=base*z*2,half=V/(base*z)/2;cx2.fillStyle='#fff';cx2.fillRect(0,0,V*2,V*2);cx2.drawImage(im,cx-half,cy-half,half*2,half*2,0,0,V*2,V*2)};draw();
 const pts=new Map();let last=null,pd=0;
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);last=[e.clientX,e.clientY];if(pts.size===2){const [a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}};
 cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd){z=Math.min(5,Math.max(1,z*d/pd));$('#cz').value=z}pd=d;draw();return}
  const r=cv.getBoundingClientRect(),k=V/r.width;cx-=(e.clientX-last[0])*k/(base*z);cy-=(e.clientY-last[1])*k/(base*z);last=[e.clientX,e.clientY];draw()};
 cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);pd=0;const r=[...pts.values()][0];if(r)last=r};
 $('#cz').oninput=e=>{z=+e.target.value;draw()};$('#mc').onclick=closeModal;
 $('#ms').onclick=()=>{const o=document.createElement('canvas');o.width=o.height=240;const half=V/(base*z)/2;o.getContext('2d').drawImage(im,cx-half,cy-half,half*2,half*2,0,0,240,240);closeModal();done(o.toDataURL('image/jpeg',.85))}};im.src=src}

/* ---------- ROZETLER ---------- */
const BADGES=[{n:'İlk Adım',d:'İlk sorunu çözdün',ok:()=>D.totN>0},{n:'3 Gün Seri',d:'3 gün üst üste çalıştın',ok:()=>D.streak>=3},{n:'Haftanın Yıldızı',d:'7 gün seri',ok:()=>D.streak>=7},
 {n:'100 Doğru',d:'100 soruyu doğru çözdün',ok:()=>D.totC>=100},{n:'Hata Avcısı',d:'10 hatanı düzelttin',ok:()=>D.fixed>=10},{n:'İlk Eser',d:'İlk resmini kaydettin',ok:()=>GAL.length>0},
 {n:'Genç Ressam',d:'3 resim dersi tamamladın',ok:()=>D.artDone.length>=3},{n:'Usta Ressam',d:'Bütün resim derslerini bitirdin',ok:()=>D.artDone.length>=ART.length},{n:'Matematik Kahramanı',d:'Matematikte 50 doğru',ok:()=>SUBJ.mat.topics.reduce((a,t)=>a+((D.stats[t.id]||{}).c||0),0)>=50}];

const WHO='Erva';
/* Veli Takip kayıtları: kendi gönderimiz (sayaç koduna bağlı değil). Her kayıt yapıldığı günün tarihini taşır;
   internet yoksa ya da gönderilemezse telefonda bekler, internet gelince yeniden denenir. */
const GQ='gc-kuyruk',GCU='https://vinvin.goatcounter.com/count';
const gcDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const gcURL=o=>GCU+'?'+[['p',o.path],['t',o.title||''],['e','true'],['s',(screen&&screen.width)||0],['b','0'],['rnd',Math.random().toString(36).slice(2,7)]].filter(x=>x[1]!=='').map(x=>x[0]+'='+encodeURIComponent(x[1])).join('&');
let gcBusy=false;
const gcLoad=()=>{try{return JSON.parse(localStorage.getItem(GQ)||'[]')}catch(e){return[]}};
const gcSave=q=>{try{localStorage.setItem(GQ,JSON.stringify(q.slice(-300)))}catch(e){}};
async function gcFlush(){if(gcBusy||!navigator.onLine)return;let q=gcLoad();if(!q.length)return;if(q.some(x=>!x.id)){q=q.map(x=>x.id?x:Object.assign({},x,{id:'e'+Math.random().toString(36).slice(2,9)}));gcSave(q)}gcBusy=true;
 try{for(const o of q.slice()){try{await fetch(gcURL(o),{mode:'no-cors',cache:'no-store',keepalive:true});q=gcLoad().filter(x=>x.id!==o.id);gcSave(q);try{localStorage.setItem('gc-son',String(Date.now()))}catch(e){}}catch(e){try{localStorage.setItem('gc-hata',String(Date.now()))}catch(z){}break}}}finally{gcBusy=false}}
const gcQueue=o=>{o.id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);const q=gcLoad();q.push(o);gcSave(q);gcFlush()};
addEventListener('online',()=>setTimeout(gcFlush,1000));addEventListener('load',()=>setTimeout(gcFlush,1500));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(gcFlush,800)});setInterval(gcFlush,60000);
const track=(p)=>gcQueue({path:WHO+' | '+p+' | @'+gcDay(),title:WHO,event:true});
function report(){ensureDay();const t=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'}),d=D.days[today()]||{q:0,c:0};
 const weak=Object.entries(D.stats).filter(([,s])=>s.n>=3).map(([id,s])=>{const k=Object.keys(SUBJ).find(k=>SUBJ[k].topics.some(x=>x.id===id));return{k,p:Math.round(s.c/s.n*100),t:topicOf(k,id)}}).sort((a,b)=>a.p-b.p).slice(0,3);
 const L1=[`📚 ${WHO} – ${t}`,'',...D.plan.items.map(it=>`${it.done?'✅':'⬜'} ${SUBJ[it.s].n} (${topicOf(it.s,it.t).n}): ${it.done?it.score+'/'+it.n+' doğru':'yapılmadı'}`),'',`Bugün çözülen soru: ${d.q}, doğru: ${d.c}`,`Seri: ${D.streak} gün · Yıldız: ${D.stars}`];
 if(weak.length)L1.push('','Zorlandığı konular:',...weak.map(w=>`• ${SUBJ[w.k].n} – ${w.t.n} (%${w.p})`));
 const rq=D.reqs.filter(q=>q.st==='bekliyor');if(rq.length)L1.push('','Onay bekleyen ödül: '+rq.map(q=>q.n).join(', '));
 const txt=L1.join('\n');track('Rapor gönderildi');
 if(navigator.share)navigator.share({text:txt}).catch(()=>{});else location.href='https://wa.me/?text='+encodeURIComponent(txt)}
/* ---------- fotoğraf: aile koduyla şifreli dosyadan, ya da galeriden (sadece bu cihazda saklanır) ---------- */
async function faceFromCode(code){const r=await fetch('yuz.enc',{cache:'no-cache'});const j=await r.json();const b=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
 const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(code).toUpperCase().replace(/[^A-Z0-9]/g,'')),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b(j.s),iterations:250000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b(j.i)},k,b(j.c)))}
function setFace(d){FACE=d;try{localStorage.setItem('erva-face',FACE)}catch(e){}}
function faceMenu(){modal(`<h2>Fotoğraf</h2><p class="muted">Aile kodunu girersen fotoğrafın kendiliğinden gelir. Fotoğraf sadece bu cihazda saklanır.</p><input id="fk" placeholder="Aile kodu (örnek: ABCD-EFGH-JKLM)" autocomplete="off" autocapitalize="characters" spellcheck="false"><div class="acts"><button class="btn" id="fko">Kodla yükle</button><button class="btn ghost" id="fgal">Galeriden seç</button><button class="btn ghost" id="mc">Kapat</button></div>`);
 $('#mc').onclick=closeModal;$('#fgal').onclick=()=>{closeModal();pickFace()};
 $('#fko').onclick=async()=>{const c=$('#fk').value.trim();if(!c)return;$('#fko').textContent='Açılıyor…';try{setFace(await faceFromCode(c));closeModal();toast('Fotoğraf yüklendi!');go(view==='veli'?'veli':'home')}catch(e){$('#fko').textContent='Kodla yükle';toast(navigator.onLine?'Kod yanlış görünüyor, tekrar dene':'İnternet gerekiyor, bağlanınca tekrar dene')}}}
/* eski sürümden kalan fotoğrafı cihaza taşı (bir kereye mahsus) */
(async()=>{try{if(FACE||localStorage.getItem('erva-face')||!('caches' in window))return;const r=await caches.match('erva.jpg',{ignoreSearch:true});if(!r)return;const bl=await r.blob();const fr=new FileReader();fr.onload=()=>{setFace(fr.result);if(view==='home')vHome()};fr.readAsDataURL(bl)}catch(e){}})();
/* ---------- öneri / hata bildirimi (Veli Takip'e gider; WhatsApp ve SIM kart gerekmez) ---------- */
/* telefona bildirim (ntfy): sadece "kimden yeni mesaj var" gider, mesajın kendisi Veli Takip'te kalır */
const NTFY='https://ntfy.sh/vinvin-2aad9d03ee4a56f9',NQ='ntfy-q';
async function bildirFlush(){let q=[];try{q=JSON.parse(localStorage.getItem(NQ))||[]}catch(e){}while(q.length&&navigator.onLine){try{const r=await fetch('https://ntfy.sh/',{method:'POST',body:JSON.stringify({topic:NTFY.split('/').pop(),title:q[0].t,message:q[0].m,tags:['envelope']})});if(!r.ok){track('BILDIRIM HATA '+r.status);break}q.shift();localStorage.setItem(NQ,JSON.stringify(q));toast('📲 Babanın telefonuna bildirim gitti')}catch(e){track('BILDIRIM HATA ag');break}}}
function bildir(baslik,metin){let q=[];try{q=JSON.parse(localStorage.getItem(NQ))||[]}catch(e){}q.push({t:baslik,m:metin});localStorage.setItem(NQ,JSON.stringify(q.slice(-10)));bildirFlush()}
addEventListener('online',bildirFlush);setTimeout(bildirFlush,4000);
function mesajGecmis(){let h=[];try{h=JSON.parse(localStorage.getItem('gb-gecmis'))||[]}catch(e){}const bek=gcLoad().filter(x=>String(x.path).includes('| MESAJ |')).map(x=>x.path);
 return h.slice(0,5).map(m=>{const w=bek.some(p=>p.includes(m.t.slice(0,40)));return `<p class="muted" style="margin:4px 0">${w?'⏳':'✅'} ${esc(m.d)} · ${esc(m.t.slice(0,60))}${w?' <b>(henüz gitmedi)</b>':''}</p>`}).join('')}
function geriBildirim(){modal(`<h2>Babama mesaj gönder</h2><p class="muted">Uygulamada bir hata mı buldun ya da bir şey eklensin mi istiyorsun? Yaz, babana gitsin.</p>${(()=>{const g=mesajGecmis();return g?`<div style="background:#f6f3ff;border-radius:12px;padding:8px 10px;margin:8px 0"><b style="font-size:.9rem">Son mesajların</b>${g}${gcLoad().length?'<button class="btn ghost" id="gbsimdi" style="margin-top:6px">Bekleyenleri şimdi gönder</button>':''}</div>`:''})()}
 <div class="chips">${['Fikrim var','Hata buldum','Şunu ekleyin'].map((t,i)=>`<button class="pill${i===0?' on':''}" data-t="${t}">${t}</button>`).join('')}</div>
 <textarea id="gbt" rows="4" maxlength="300" placeholder="Buraya yaz..."></textarea><div class="acts"><button class="btn ghost" id="mc">Vazgeç</button><button class="btn" id="gbs">Gönder</button></div>`);
 let tur='Fikrim var';$$('.mbox .pill').forEach(b=>b.onclick=()=>{tur=b.dataset.t;$$('.mbox .pill').forEach(x=>x.classList.toggle('on',x===b))});$('#mc').onclick=closeModal;if($('#gbsimdi'))$('#gbsimdi').onclick=async()=>{await gcFlush();bildirFlush();closeModal();toast(navigator.onLine?'Gönderildi ✓':'İnternet yok, bağlanınca gidecek')};
 $('#gbs').onclick=()=>{const t=$('#gbt').value.trim().replace(/\s+/g,' ');if(t.length<2)return toast('Önce bir şeyler yaz');track('MESAJ | '+tur+' | '+t.slice(0,300)+' | ekran: '+view);try{const h=JSON.parse(localStorage.getItem('gb-gecmis')||'[]');h.unshift({t,d:new Date().toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})});localStorage.setItem('gb-gecmis',JSON.stringify(h.slice(0,10)))}catch(e){}bildir('Erva: '+tur,'Erva sana yeni bir mesaj gönderdi. Okumak için Veli Takip\'i aç.');closeModal();confetti(30);toast(navigator.onLine?'Mesajın babana gönderildi!':'Mesajın kaydedildi, internet gelince gidecek.')}}
/* ---------- başlat ---------- */
$('#nav').innerHTML=NAV.map(([v,n,i])=>`<button data-v="${v}" class="${v==='home'?'on':''}">${ico(i)}<span>${n}</span></button>`).join('');
$$('#nav button').forEach(b=>b.onclick=()=>{if(b.dataset.v!=='veli')veliOk=false;go(b.dataset.v)});
$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
ensureDay();go('home');
