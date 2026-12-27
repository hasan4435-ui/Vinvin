'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<div class="txt">([\s\S]*?)<\/div>/,'$1 ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
/* PROFIL: aynı uygulama başka bir çocuk için (örn. /aysima/) açıldığında isim ve aileye özel kısımlar buradan gelir */
const PROFIL=Object.assign({ad:'Asel',kod:'Asel',aile:true,mesajBaslik:'Babama mesaj gönder',mesajKime:'babana'},window.PROFIL||{});
/* günün ilk dokunuşunda adıyla selam ver (tarayıcı sesi ancak dokunuştan sonra çalabilir) */
function selamla(hi){try{if(localStorage.getItem('selam-gun')===new Date().toDateString())return}catch(e){}const f=()=>{document.removeEventListener('pointerdown',f,true);try{localStorage.setItem('selam-gun',new Date().toDateString())}catch(e){}setTimeout(()=>speak(hi+' '+PROFIL.ad+'! Bugün de harika şeyler öğreneceğiz!'),250)};document.addEventListener('pointerdown',f,true)}
const KEY='asel-dunya-v1',GKEY='asel-galeri-v1';
const DEF={stars:10,kutu:1,streak:0,lastDone:null,plan:null,stats:{},days:{},totC:0,totN:0,own:[],look:null,looks:[],gifts:[],
 rewards:[{id:1,n:'Parka gitmek',c:100},{id:2,n:'Dondurma yemeye gitmek',c:150},{id:3,n:'Sürpriz hediye',c:250}],reqs:[],pin:'1234',unlock:null,artDone:[],to:TO.slice()};
let D;try{D=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){D=Object.assign({},DEF)}
if(!D.look)D.look={...LOOK0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){toast('Hafıza doldu, galeriden birkaç şey sil.')}};
let GAL=[];try{GAL=JSON.parse(localStorage.getItem(GKEY)||'[]')}catch(e){}
const saveGal=()=>{try{localStorage.setItem(GKEY,JSON.stringify(GAL))}catch(e){toast('Galeri doldu, eski bir resmi sil.')}};
let FACE=null;try{const f=localStorage.getItem('asel-face');if(f)FACE=f==='none'?null:f}catch(e){}
if(FACE&&!D.faceSet){D.look.face=true}
const mast=id=>{const s=D.stats[id];return s?(s.c+1)/(s.n+2):.5};
const topicOf=(s,id)=>SUBJ[s].topics.find(t=>t.id===id);
const owns=(cat,id)=>{const it=WARD[cat].items.find(i=>i.id===id);return !it||it.c===0||D.own.includes(cat+':'+id)};

/* ---------- ses ---------- */
let trV=null,enV=null,AUTO=true;try{AUTO=localStorage.getItem('asel-auto')!=='0'}catch(e){}
const pickV=()=>{try{const vs=speechSynthesis.getVoices(),tr=vs.filter(v=>/^tr/i.test(v.lang));trV=tr.find(v=>/yelda|emel|female|kad/i.test(v.name))||tr[0]||null;enV=vs.find(v=>/^en/i.test(v.lang)&&/female|samantha|karen|google us/i.test(v.name))||vs.find(v=>/^en-(US|GB)/i.test(v.lang))||null}catch(e){}};
if('speechSynthesis' in window){pickV();speechSynthesis.onvoiceschanged=pickV}
/* İngilizce kelimeler: önceden seslendirilmiş (Kokoro-82M), yoksa cihaz sesi */
const ENW={"red": "red", "blue": "blue", "yellow": "yellow", "green": "green", "pink": "pink", "purple": "purple", "orange": "orange", "black": "black", "white": "white", "one": "one", "two": "two", "three": "three", "four": "four", "five": "five", "six": "six", "seven": "seven", "eight": "eight", "nine": "nine", "ten": "ten", "cat": "cat", "dog": "dog", "bird": "bird", "fish": "fish", "rabbit": "rabbit", "horse": "horse", "cow": "cow", "duck": "duck", "apple": "apple", "banana": "banana", "strawberry": "strawberry", "grapes": "grapes", "lemon": "lemon", "Hello": "hello", "Good morning": "good-morning", "Goodbye": "goodbye", "Thank you": "thank-you", "I'm fine": "i-m-fine", "maths": "maths", "science": "science", "English": "english", "Turkish": "turkish", "music": "music", "art": "art", "PE (physical education)": "pe-physical-education", "social studies": "social-studies", "pencil": "pencil", "pen": "pen", "eraser": "eraser", "ruler": "ruler", "notebook": "notebook", "scissors": "scissors", "schoolbag": "schoolbag", "desk": "desk", "board": "board", "book": "book", "Monday": "monday", "Tuesday": "tuesday", "Wednesday": "wednesday", "Thursday": "thursday", "Friday": "friday", "Saturday": "saturday", "Sunday": "sunday", "weekend": "weekend", "head": "head", "eye": "eye", "ear": "ear", "nose": "nose", "mouth": "mouth", "hand": "hand", "foot": "foot", "hair": "hair", "T-shirt": "t-shirt", "trousers": "trousers", "skirt": "skirt", "dress": "dress", "shoes": "shoes", "hat": "hat", "jacket": "jacket", "socks": "socks", "wake up": "wake-up", "brush my teeth": "brush-my-teeth", "have breakfast": "have-breakfast", "get dressed": "get-dressed", "go to school": "go-to-school", "do homework": "do-homework", "go to bed": "go-to-bed", "wash my face": "wash-my-face", "mother": "mother", "father": "father", "sister": "sister", "brother": "brother", "grandmother": "grandmother", "grandfather": "grandfather", "cousin": "cousin", "aunt": "aunt", "uncle": "uncle", "bread": "bread", "cheese": "cheese", "milk": "milk", "egg": "egg", "soup": "soup", "water": "water", "juice": "juice", "pasta": "pasta", "chicken": "chicken", "lion": "lion", "elephant": "elephant", "monkey": "monkey", "giraffe": "giraffe", "tiger": "tiger", "bear": "bear", "snake": "snake", "eagle": "eagle", "dolphin": "dolphin", "frog": "frog", "Germany": "germany", "Japan": "japan", "England": "england", "France": "france", "Italy": "italy", "Spain": "spain", "Egypt": "egypt", "Brazil": "brazil", "It's three o'clock.": "it-s-three-o-clock", "It's half past five.": "it-s-half-past-five", "It's quarter past eight.": "it-s-quarter-past-eight", "It's quarter to eleven.": "it-s-quarter-to-eleven", "It's seven o'clock.": "it-s-seven-o-clock", "It's half past two.": "it-s-half-past-two", "It's quarter past nine.": "it-s-quarter-past-nine", "It's quarter to one.": "it-s-quarter-to-one", "It's half past six.": "it-s-half-past-six", "It's quarter past four.": "it-s-quarter-past-four"};let ENA=null;
document.addEventListener('pointerdown',function u(){try{if(!ENA){ENA=new Audio('../din/en/red.mp3');ENA.muted=true;const p=ENA.play();if(p&&p.then)p.then(()=>{ENA.pause();ENA.muted=false}).catch(()=>{ENA.muted=false})}}catch(e){}document.removeEventListener('pointerdown',u)},{once:true});
const TRQ={'Dinle ve doğru rengi seç.':1,'Dinle ve doğru sayıyı seç.':2,'Dinle: Bu hangi hayvan?':3,'Dinle: Bu hangi meyve?':4};
function trThenEn(q){const n=TRQ[q.q];if(!n||!ENW[q.say]){speak(q.say,true);return}try{speechSynthesis.cancel()}catch(e){}if(!ENA)ENA=new Audio();
 ENA.onended=()=>{setTimeout(()=>playEn(q.say),300)};ENA.muted=false;ENA.src='../din/tr/q'+n+'.mp3';const p=ENA.play();if(p&&p.catch)p.catch(()=>playEn(q.say))}
function playEn(t,then){const f=ENW[String(t).trim()];if(!f)return false;try{speechSynthesis.cancel()}catch(e){}if(!ENA)ENA=new Audio();ENA.onended=then||null;ENA.muted=false;ENA.src='../din/en/'+f+'.mp3';const p=ENA.play();if(p&&p.catch)p.catch(()=>{});return true}
let KA=null;function konuCal(id,fb){try{speechSynthesis.cancel()}catch(e){}if(!KA)KA=new Audio();KA.onerror=()=>{KA.onerror=null;fb()};KA.src='../din/konu/asel/'+id+'.mp3';const p=KA.play();if(p&&p.catch)p.catch(()=>{})}
const konuDur=()=>{try{KA&&KA.pause()}catch(e){}};
function speak(t,en,then){if(en&&playEn(t,then))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(strip(t));u.lang=en?'en-US':'tr-TR';const v=en?enV:trV;if(v)u.voice=v;u.rate=en?.8:.95;u.pitch=en?1.05:1.1;if(then)u.onend=then;speechSynthesis.speak(u)}catch(e){}}
const snd=n=>{try{const a=new Audio('../sounds/'+n+'.mp3');a.volume=.7;a.play().catch(()=>{})}catch(e){}};

/* ---------- günlük plan ---------- */
function weakTopic(s){return SUBJ[s].topics.map(t=>({t,v:mast(t.id)+Math.random()*.35})).sort((a,b)=>a.v-b.v)[0].t.id}
function makePlan(){const r=Math.random(),third=r<.45?'tur':r<.75?'hay':'ing';
 return{day:today(),items:['zeka','mat',third].map(s=>({s,t:weakTopic(s),n:5,done:false,score:null})),bonus:false}}
function ensureDay(){const t=today();if(!D.plan||D.plan.day!==t){D.plan=makePlan();save()}if(D.lastDone&&dayDiff(D.lastDone,t)>1&&D.streak){D.streak=0;save()}}
const doneN=()=>D.plan.items.filter(i=>i.done).length;
const playOpen=()=>doneN()>=1||D.unlock===today();

/* ---------- iskelet ---------- */
const ICON={moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/><path d="M17 3l.7 1.6L19.3 5l-1.6.7L17 7.3l-.7-1.6L14.7 5l1.6-.4z"/>',home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"/>',
 play:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15.5 15H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1.4"/><circle cx="10" cy="7" r="1.4"/><circle cx="15" cy="7.5" r="1.4"/>',
 gift:'<path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C9 9 7 4 10 4s2 5 2 5c0 0 0-5 2-5s1 5-2 5"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 snd:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'};
const ico=(k,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const NAV=[['home','Bugün','home'],['play','Oyun Odası','play'],['din',"Kur'an Kursu",'moon'],['dersler','Dersler','book'],['odul','Ödüller','gift'],['veli','Veli','lock']];
let view='home';
function go(v,arg){if(typeof stopGame==='function')stopGame();view=v;document.body.classList.toggle('nofab',v==='oyun');try{speechSynthesis.cancel()}catch(e){}konuDur();$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v||(v==='ders'&&b.dataset.v==='home')||(['giydir','hediye','boya','resim','galeri','board','oyun'].includes(v)&&b.dataset.v==='play')));
 ({home:vHome,dersler:vDersler,play:vPlay,odul:vOdul,oyun:vOyun,din:vDin,veli:vVeli,ders:vLesson,giydir:vGiydir,hediye:vHediye,boya:vBoya,resim:vResim,galeri:vGaleri})[v](arg);window.scrollTo(0,0);hdr()}
function hdr(){$('#hstats').innerHTML=`<span class="chip st">★ ${D.stars}</span><span class="chip kt">${giftMini()} ${D.kutu}</span><span class="chip fl">${D.streak} gün</span>`}
const giftMini=()=>`<svg viewBox="0 0 24 24" width="16" height="16"><rect x="4" y="10" width="16" height="11" fill="#ef6fa0" stroke="#3a2a4a" stroke-width="1.5"/><rect x="3" y="7" width="18" height="4" fill="#ef6fa0" stroke="#3a2a4a" stroke-width="1.5"/><path d="M12 7v14" stroke="#f6c344" stroke-width="3"/><path d="M12 7C9 2 6 5 9 7M12 7c3-5 6-2 3 0" stroke="#f6c344" stroke-width="2" fill="none"/></svg>`;
const M=()=>$('#main');
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove('on'),2600)}
function confetti(n=70){const p=$('#party'),cols=['#ef6fa0','#8e6bbf','#f6c344','#4a90e2','#4fb36b'];let h='';for(let i=0;i<n;i++)h+=`<i class="${i%4===0?'h':''}" style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${(Math.random()*.5).toFixed(2)}s;--x:${Math.round(Math.random()*160-80)}px;--r:${Math.round(Math.random()*720-360)}deg"></i>`;p.innerHTML=h;setTimeout(()=>p.innerHTML='',2600)}
function modal(html){$('#modal').innerHTML=`<div class="mbox">${html}</div>`;$('#modal').classList.add('on')}
const closeModal=()=>$('#modal').classList.remove('on');
const FAIRY=`<svg viewBox="0 0 120 120" class="teach"><circle cx="60" cy="60" r="58" fill="#f3e9fb"/><g fill="#c3a9ec" opacity=".8"><ellipse cx="30" cy="70" rx="20" ry="28" transform="rotate(-25 30 70)"/><ellipse cx="90" cy="70" rx="20" ry="28" transform="rotate(25 90 70)"/></g><path d="M34 120c2-26 12-36 26-36s24 10 26 36z" fill="#ef6fa0"/><circle cx="60" cy="54" r="22" fill="#f6d2b8"/><path d="M38 54q0-26 22-26t22 26q-6-14-22-14t-22 14z" fill="#c9933e"/><path d="M48 32l4-12 8 8 8-8 4 12z" fill="#f6c344"/><circle cx="52" cy="55" r="2.6" fill="#3a2a4a"/><circle cx="68" cy="55" r="2.6" fill="#3a2a4a"/><g fill="#f49ab8" opacity=".7"><circle cx="46" cy="63" r="4"/><circle cx="74" cy="63" r="4"/></g><path d="M53 65q7 6 14 0" stroke="#3a2a4a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M92 92l18-30" stroke="#8e6bbf" stroke-width="4" stroke-linecap="round"/><path d="${star(9,4)}" transform="translate(110 60)" fill="#f6c344"/></svg>`;
const faceBtn=()=>`<button class="face" id="face" aria-label="Fotoğraf">${FACE?`<img src="${FACE}" alt="${esc(PROFIL.ad)}">`:'<span>Fotoğrafını<br>ekle</span>'}</button>`;

/* ---------- ANA SAYFA ---------- */
const MOT=['Bugün de harika şeyler öğreneceğiz!','Her ders bitince bir hediye kutusu kazanıyorsun.','Yıldızlarınla yeni elbiseler açabilirsin!','Bir dersi bitirince Oyun Odası açılıyor.','Yanlış yapmak çok normal, öyle öğreniriz.','Sen çok akıllı ve yaratıcı bir kızsın!'];
function vHome(){ensureDay();const P=D.plan,n=doneN(),h=new Date().getHours(),hi=h<12?'Günaydın':h<18?'Merhaba':'İyi akşamlar';selamla(hi);
 M().innerHTML=`<section class="hero"><div class="hello">${faceBtn()}<div><h1>${hi} ${esc(PROFIL.ad)}!</h1><p class="bubble">${pickR(MOT)}</p></div></div>
 <div class="kutular">${P.items.map(it=>`<div class="kb${it.done?' on':''}">${it.done?giftSvg({paper:[0,2,4][P.items.indexOf(it)],pat:'puan',rib:7,bow:'fiyonk',shape:'kare'},64):'<svg viewBox="0 0 64 64" width="64"><rect x="10" y="22" width="44" height="34" rx="4" fill="none" stroke="#d9cbe8" stroke-width="3" stroke-dasharray="6 5"/><text x="32" y="46" text-anchor="middle" font-size="18" font-weight="900" fill="#c3a9ec">?</text></svg>'}</div>`).join('')}</div></section>
 <h2>Bugünkü derslerin <span class="muted">(her biri 5 soru)</span></h2><div class="plan">${P.items.map((it,i)=>{const S=SUBJ[it.s],T=topicOf(it.s,it.t);return `<button class="pcard${it.done?' done':''}" data-i="${i}" style="--c:${S.c}"><span class="sub">${S.n}</span><b>${esc(T.n)}</b><span class="meta">${it.done?'Bitti! '+it.score+'/'+it.n+' doğru':'Başla →'}</span></button>`}).join('')}</div>
 <button class="playbig${playOpen()?' open':''}" id="toPlay">${dollSvg(D.look,D.look.face&&FACE,90)}<div><b>Oyun Odası</b><span>${playOpen()?'Açık! Giydir, boya, resim yap, hediye paketle.':'Bir dersi bitirince açılır.'}</span></div></button><button class="msgbtn" id="gb">💬 Babama mesaj gönder (öneri / hata)</button>`;
 $$('.pcard').forEach(b=>b.onclick=()=>{const it=P.items[b.dataset.i];startLesson(it.s,it.t,it.n,+b.dataset.i)});$('#toPlay').onclick=()=>go('play');$('#gb').onclick=geriBildirim;$('#face').onclick=faceMenu}

/* ---------- DERSLER ---------- */
function vDersler(){M().innerHTML=`<h1>Dersler</h1><p class="muted">İstediğin konuya dokunup ekstra çalışabilirsin. Her doğru cevap yıldız kazandırır!</p>${Object.entries(SUBJ).map(([k,S])=>`<section class="subj" style="--c:${S.c}"><h2>${S.n}</h2><div class="topics">${S.topics.map(t=>{const s=D.stats[t.id],p=s?Math.round(s.c/s.n*100):0;return `<button class="topic" data-s="${k}" data-t="${t.id}"><b>${esc(t.n)}</b><span class="stars">${[1,2,3].map(i=>`<i class="${s&&s.n>=4&&p>=[40,70,90][i-1]?'on':''}">★</i>`).join('')}</span></button>`}).join('')}</div></section>`).join('')}`;
 $$('.topic').forEach(b=>b.onclick=()=>startLesson(b.dataset.s,b.dataset.t,5,null))}

/* ---------- DERS ---------- */
let L=null;
function makeQs(t,n){const out=[],seen=new Set();let g=0;
 if(t.gen){while(out.length<n&&g++<80){const q=t.gen();const k=q.q+'|'+q.ch[q.a];if(!seen.has(k)){seen.add(k);out.push(q)}}}else out.push(...shuf(t.qs).slice(0,n));
 return out.map((q,i)=>{const ans=q.ch[q.a].replace(/ TL$/,'');return(t.open&&i%2===1&&/^\d+$/.test(ans))?{...q,open:true,ans}:q})}
function startLesson(s,tid,n,pi){const t=topicOf(s,tid);L={s,t,qs:makeQs(t,n),i:0,ok:0,pi,phase:'learn',tries:0};go('ders')}
function vLesson(){if(!L)return go('home');const S=SUBJ[L.s],t=L.t;
 if(L.phase==='learn'){M().innerHTML=`<div class="lesson" style="--c:${S.c}"><div class="lhead"><button class="back" id="bk">‹ Geri</button><span class="sub">${S.n}</span></div>
  <div class="teacher">${FAIRY}<div class="bubble big"><b>${esc(t.n)}</b><br>Önce birlikte bakalım, sonra oyuna geçelim!</div></div>
  <div class="learn">${t.learn.map(x=>`<div class="lc">${x}</div>`).join('')}${t.voc?`<div class="voc">${t.voc.map(w=>`<button class="vw" data-en="${esc(w[0])}">${/^#/.test(w[1])?sw(w[1]):''}<b>${esc(w[0])}</b>${/^#/.test(w[1])?'':`<span>${esc(w[1])}</span>`}</button>`).join('')}</div>`:''}</div>
  <div class="acts"><button class="btn ghost" id="lis">${ico('snd',18)} Dinle</button><button class="btn" id="goQ">Hadi başlayalım →</button></div></div>`;
  $('#bk').onclick=()=>go(L.pi!==null?'home':'dersler');$('#lis').onclick=()=>konuCal(t.id,()=>speak(t.n+'. '+t.learn.join('. ')));$('#goQ').onclick=()=>{L.phase='q';vLesson()};$$('.vw').forEach(b=>b.onclick=()=>speak(b.dataset.en,true));
  if(AUTO)setTimeout(()=>konuCal(t.id,()=>speak(t.n+'. '+t.learn.join('. '))),300);return}
 if(L.phase==='end')return vEnd();
 const q=L.qs[L.i],N=L.qs.length;L.tries=0;L.lock=false;
 M().innerHTML=`<div class="lesson" style="--c:${S.c}"><div class="lhead"><button class="back" id="bk">‹ Çık</button><span class="sub">${esc(t.n)}</span><span class="dots">${L.qs.map((_,j)=>`<i class="${j<L.i?'d':j===L.i?'c':''}"></i>`).join('')}</span></div>
  <div class="qcard"><div class="qn">Soru ${L.i+1}/${N}<button class="say" id="say">${ico('snd',16)} ${q.say?'Tekrar dinle':'Oku'}</button></div><div class="qt">${q.q}</div>
  ${q.open?`<div class="openA"><div class="disp" id="disp">&nbsp;</div><div class="pad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-k="${k}" class="${k==='✓'?'okk':''}">${k}</button>`).join('')}</div></div>`
   :`<div class="choices${/<svg|class="num"/.test(q.ch[0])?' pics':''}">${q.ch.map((c,j)=>`<button class="ch" data-j="${j}">${c}</button>`).join('')}</div>`}<div id="fb"></div></div></div>`;
 const readQ=()=>q.auto?trThenEn(q):q.say?speak(q.say,true):speak(q.q);$('#say').onclick=readQ;if(q.auto)setTimeout(()=>trThenEn(q),350);else if(AUTO)setTimeout(()=>speak(q.q),250);
 $('#bk').onclick=()=>{if(L.i===0||confirm('Dersten çıkmak istiyor musun?'))go(L.pi!==null?'home':'dersler')};
 if(q.open){let v='';const dsp=$('#disp');$$('.pad button').forEach(b=>b.onclick=()=>{if(L.lock)return;const k=b.dataset.k;if(k==='⌫')v=v.slice(0,-1);else if(k==='✓'){if(!v)return;answer(v===q.ans,()=>{v='';dsp.innerHTML='&nbsp;';dsp.classList.remove('no')},()=>dsp.classList.add('no'));return}else if(v.length<3)v+=k;dsp.innerHTML=v||'&nbsp;'});return}
 $$('.ch').forEach(b=>b.onclick=()=>{if(L.lock||b.disabled)return;const j=+b.dataset.j,ok=j===q.a;answer(ok,()=>{},()=>{b.classList.add('no');b.disabled=true},b)})}
function answer(ok,retry,markWrong,btn){const q=L.qs[L.i];L.tries++;
 if(ok){L.lock=true;if(btn)btn.classList.add('ok');else $('#disp').classList.add('ok');$$('.ch').forEach(x=>x.disabled=true);record(true,L.tries===1);snd('basari');
  const msg=pickR(L.tries===1?['Harika '+PROFIL.ad+'!','Süpersin '+PROFIL.ad+'!','Aferin '+PROFIL.ad+'!','Çok güzel!','Bravo '+PROFIL.ad+'!','Harika!','Süpersin!']:['İkinci denemede buldun, aferin!','İşte bu! Pes etmedin!']);
  showFb('good',msg,q.ex);speak(msg);return}
 markWrong();
 if(L.tries===1){const m=pickR(['Hmm, bir daha bakalım mı?','Neredeyse! Bir kez daha dene.','Az kaldı, tekrar dene!']);showFb('try',m,'');speak(m);setTimeout(retry,900);return}
 L.lock=true;record(false,false);const right=q.open?q.ans:null;if(!q.open)$$('.ch')[q.a].classList.add('ok');$$('.ch').forEach(x=>x.disabled=true);
 showFb('learn','Birlikte öğrenelim:',(right?`Doğru cevap <b>${right}</b>. `:'')+q.ex);speak('Sorun değil, birlikte öğrenelim. '+(right?'Doğru cevap '+right+'. ':'')+q.ex)}
function showFb(cls,title,ex){$('#fb').innerHTML=`<div class="fb ${cls}"><b>${title}</b>${ex?`<p>${ex}</p>`:''}${cls!=='try'?`<div class="acts"><button class="btn" id="nx">${L.i+1<L.qs.length?'Sonraki →':'Bitir'}</button></div>`:''}</div>`;
 if(cls!=='try'){$('#nx').onclick=()=>{L.i++;if(L.i>=L.qs.length)L.phase='end';vLesson()};$('#nx').scrollIntoView({behavior:'smooth',block:'nearest'})}}
function record(ok,first){const s=D.stats[L.t.id]||(D.stats[L.t.id]={c:0,n:0});s.n++;if(ok&&first)s.c++;const d=D.days[today()]||(D.days[today()]={q:0,c:0});d.q++;D.totN++;
 if(ok){d.c++;D.totC++;L.ok++;D.stars+=first?2:1}save();hdr()}
function vEnd(){const N=L.qs.length,S=SUBJ[L.s];let extra='';
 if(L.pi!==null&&!D.plan.items[L.pi].done){const it=D.plan.items[L.pi];it.done=true;it.score=L.ok;D.kutu++;extra+=`<div class="win">${giftSvg({paper:L.pi*2,pat:'puan',rib:7,bow:'fiyonk',shape:'kare'},110)}<p><b>Bir hediye kutusu kazandın!</b><br>Oyun Odası'nda paketleyebilirsin.</p></div>`;
  if(doneN()===3&&!D.plan.bonus){D.plan.bonus=true;D.stars+=15;const t=today();if(D.lastDone!==t){D.streak=(D.lastDone&&dayDiff(D.lastDone,t)===1)?D.streak+1:1;D.lastDone=t}extra+=`<div class="fb good"><b>Bugünkü bütün derslerini bitirdin!</b><p>+15 bonus yıldız · ${D.streak} gündür çalışıyorsun!</p></div>`}snd('alkis')}
 track(`${S.n} | ${L.t.n} | ${L.ok}/${N} doğru`);if(L.pi!==null&&D.plan.bonus&&D.plan.items.every(i=>i.done)&&!D.plan.tr){D.plan.tr=1;track('GÜNÜN DERSLERİNİ BİTİRDİ | seri '+D.streak+' gün')}save();hdr();confetti();const pct=L.ok/N,msg=pct===1?'Hepsini buldun! Muhteşemsin!':pct>=.6?'Çok güzel çalıştın!':'Bugün bu konu biraz zordu ama denemeye devam ettin. Çok güzel!';speak(msg);
 M().innerHTML=`<div class="lesson end" style="--c:${S.c}">${FAIRY}<h1>${L.ok}/${N}</h1><p class="bubble big">${msg}</p>${extra}
 <div class="acts"><button class="btn ghost" id="again">Tekrar oyna</button><button class="btn" id="nxt">${doneN()<3&&L.pi!==null?'Sıradaki ders':'Oyun Odası'}</button></div></div>`;
 $('#again').onclick=()=>startLesson(L.s,L.t.id,5,null);$('#nxt').onclick=()=>{if(doneN()<3&&L.pi!==null){const i=D.plan.items.findIndex(x=>!x.done);const it=D.plan.items[i];startLesson(it.s,it.t,it.n,i)}else go('play')}}

/* ---------- OYUN ODASI ---------- */
function vPlay(){if(!playOpen()){M().innerHTML=`<div class="empty">${FAIRY}<h1>Oyun Odası</h1><p class="bubble big">Oyun Odası bugünkü ilk dersini bitirince açılır. Hadi başlayalım!</p><button class="btn" id="hm">Derse başla</button></div>`;$('#hm').onclick=()=>{const i=D.plan.items.findIndex(x=>!x.done);const it=D.plan.items[i];startLesson(it.s,it.t,it.n,i)};return}
 M().innerHTML=`<h1>Oyun Odası</h1><div class="rooms">
 <button class="room" data-v="giydir" style="--c:#ef6fa0">${dollSvg(D.look,D.look.face&&FACE,110)}<b>Giydir</b><span>Elbiseler, saçlar, taçlar</span></button>
 <button class="room" data-v="hediye" style="--c:#8e6bbf">${giftSvg({paper:2,pat:'kalp',rib:7,bow:'fiyonk',shape:'kare'},120)}<b>Hediye Atölyesi</b><span>${D.kutu} kutun var</span></button>
 <button class="room" data-v="boya" style="--c:#4a90e2"><svg viewBox="0 0 120 120" width="110"><rect x="10" y="10" width="100" height="100" rx="12" fill="#fff" stroke="#3a2a4a" stroke-width="3"/><path d="M60 40C40 10 15 25 25 50C30 62 50 60 60 55C70 60 90 62 95 50C105 25 80 10 60 40Z" fill="#ef6fa0" stroke="#3a2a4a" stroke-width="3"/><path d="M58 56C40 60 30 80 40 90C52 96 58 78 60 64C62 78 68 96 80 90C90 80 80 60 62 56Z" fill="#c3a9ec" stroke="#3a2a4a" stroke-width="3"/></svg><b>Boyama</b><span>Dokun ve boya</span></button>
 <button class="room" data-v="resim" style="--c:#4fb36b"><svg viewBox="0 0 120 120" width="110"><rect x="14" y="14" width="92" height="74" rx="6" fill="#fff" stroke="#3a2a4a" stroke-width="3"/><path d="M20 80L46 52L62 68L76 56L100 80Z" fill="#4fb36b"/><circle cx="84" cy="34" r="10" fill="#f6c344"/><path d="M40 88L30 110M80 88L90 110" stroke="#8a5a2b" stroke-width="5"/></svg><b>Resim Yap</b><span>Ressam öğretmenle çiz</span></button>
 </div><h2>Oyunlar</h2><div class="rooms oyunlar">${OYUNLAR.map(oyunKart).join('')}</div>${typeof PK_ASEL!=='undefined'&&window.PAKET?`<h2>Bulmaca ve macera oyunları</h2><div class="rooms oyunlar">${PK_ASEL.map(pkKart).join('')}</div><h2>Ömer'in köşesi 👶</h2><div class="rooms oyunlar">${PK_OMER.map(pkKart).join('')}</div>`:''}<div class="acts"><button class="btn ghost" id="gal">Galerim (${GAL.length+D.gifts.length+D.looks.length})</button></div>`;
 $$('.room[data-v]').forEach(b=>b.onclick=()=>go(b.dataset.v));$$('.room[data-o]').forEach(b=>b.onclick=()=>go('oyun',b.dataset.o));$('#gal').onclick=()=>go('galeri')}

/* ---------- GİYDİR ---------- */
let wCat='elbise';
function vGiydir(){const Lk=D.look,cats=Object.keys(WARD),cmap={sac:'sacC',ust:'ustC',alt:'altC',elbise:'elbiseC',ayak:'ayakC',aks:'aksC'};
 M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>Giydir</b></div><div class="dress">
 <div class="stage" id="stage">${dollSvg(Lk,Lk.face&&FACE,260)}</div>
 <div class="wpanel"><div class="tabs">${cats.map(c=>`<button class="tab${c===wCat?' on':''}" data-c="${c}">${WARD[c].n}</button>`).join('')}<button class="tab${wCat==='ten'?' on':''}" data-c="ten">Ten</button></div>
 <div class="items">${wCat==='ten'?SKIN.map((c,i)=>`<button class="it${Lk.skin===i?' on':''}" data-skin="${i}"><span class="dot" style="background:${c}"></span></button>`).join('')+(FACE?`<button class="it wide${Lk.face?' on':''}" id="myface"><img src="${FACE}" alt=""><span>Benim yüzüm</span></button>`:''):
  WARD[wCat].items.map(it=>{const own=owns(wCat,it.id);return `<button class="it${Lk[wCat]===it.id?' on':''}${own?'':' locked'}" data-id="${it.id}"><span>${esc(it.n)}</span>${own?'':`<em>★ ${it.c}</em>`}</button>`}).join('')}</div>
 ${cmap[wCat]?`<div class="cols">${(wCat==='sac'?HAIRC:CLOTHC).map((c,i)=>`<button class="sw${Lk[cmap[wCat]]===i?' on':''}" style="background:${c}" data-ci="${i}"></button>`).join('')}</div>`:''}
 <div class="acts"><button class="btn ghost" id="rnd">Sürpriz kombin</button><button class="btn" id="sv">Albüme kaydet</button></div></div></div>`;
 $('#bk').onclick=()=>go('play');
 $$('.tab').forEach(b=>b.onclick=()=>{wCat=b.dataset.c;vGiydir()});
 $$('.it[data-skin]').forEach(b=>b.onclick=()=>{Lk.skin=+b.dataset.skin;save();vGiydir()});if($('#myface'))$('#myface').onclick=()=>{Lk.face=!Lk.face;D.faceSet=true;save();vGiydir()};
 $$('.it[data-id]').forEach(b=>b.onclick=()=>{const id=b.dataset.id,it=WARD[wCat].items.find(i=>i.id===id);
  if(!owns(wCat,id)){if(D.stars<it.c){toast(`Bunun için ${it.c-D.stars} yıldız daha lazım. Ders çözerek kazanabilirsin!`);speak(`Bunun için ${it.c-D.stars} yıldız daha lazım`);return}
   modal(`<div class="buy">${FAIRY}<h2>${esc(it.n)}</h2><p>★ ${it.c} yıldızla açmak ister misin?</p><div class="acts"><button class="btn ghost" id="mc">Şimdi değil</button><button class="btn" id="ms">Aç!</button></div></div>`);$('#mc').onclick=closeModal;
   $('#ms').onclick=()=>{D.stars-=it.c;D.own.push(wCat+':'+id);Lk[wCat]=id;if(wCat==='elbise'&&id!=='yok')null;save();closeModal();confetti(40);snd('basari');vGiydir()};return}
  Lk[wCat]=id;if((wCat==='ust'||wCat==='alt'))Lk.elbise='yok';save();vGiydir()});
 $$('.cols .sw').forEach(b=>b.onclick=()=>{Lk[cmap[wCat]]=+b.dataset.ci;save();vGiydir()});
 $('#rnd').onclick=()=>{for(const c of ['sac','ust','alt','ayak','aks','fon']){const ok=WARD[c].items.filter(i=>owns(c,i.id));Lk[c]=pickR(ok).id}const el=WARD.elbise.items.filter(i=>owns('elbise',i.id));Lk.elbise=Math.random()<.4?pickR(el).id:'yok';
  for(const k of ['ustC','altC','elbiseC','ayakC','aksC'])Lk[k]=R(0,CLOTHC.length-1);Lk.sacC=R(0,3);save();vGiydir()};
 $('#sv').onclick=()=>{track('Kombin kaydetti');D.looks.unshift({...Lk,t:today()});if(D.looks.length>30)D.looks.length=30;save();confetti(40);toast('Kombinin albüme kaydedildi!');speak('Çok şık oldun!')}}

/* ---------- HEDİYE ATÖLYESİ ---------- */
let GP=null;
function vHediye(){if(!GP)GP={shape:'kare',paper:0,pat:'puan',rib:7,bow:'fiyonk',to:'',msg:''};
 if(D.kutu<1){M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>Hediye Atölyesi</b></div><div class="empty">${giftSvg({...GP,paper:3,rib:10},160)}<p class="bubble big">Paketleyecek kutun kalmadı. Her ders bitince yeni bir kutu kazanırsın!</p>${shelf()}</div>`;$('#bk').onclick=()=>go('play');return}
 const opt=(k,list,lab)=>`<div class="gopt"><span>${lab}</span><div>${list.map(([v,n])=>`<button class="pill${GP[k]===v?' on':''}" data-k="${k}" data-v="${v}">${n}</button>`).join('')}</div></div>`;
 const colors=(k,lab)=>`<div class="gopt"><span>${lab}</span><div class="cols">${PAPERC.map((c,i)=>`<button class="sw${GP[k]===i?' on':''}" style="background:${c}" data-k="${k}" data-ci="${i}"></button>`).join('')}</div></div>`;
 M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>Hediye Atölyesi</b><span class="chip kt">${giftMini()} ${D.kutu} kutu</span></div><div class="dress">
 <div class="stage gstage" id="gst">${giftSvg(GP,260)}</div><div class="wpanel">
 ${opt('shape',SHAPES,'Kutu')}${colors('paper','Paket kâğıdı')}${opt('pat',PATS,'Desen')}${colors('rib','Kurdele')}${opt('bow',BOWS,'Süs')}
 <div class="gopt"><span>Kime?</span><div>${D.to.map(n=>`<button class="pill${GP.to===n?' on':''}" data-k="to" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>
 <div class="gopt"><span>Not yaz</span><input id="gm" maxlength="60" value="${esc(GP.msg)}" placeholder="Seni çok seviyorum!"></div>
 <div class="acts"><button class="btn" id="wrap">Paketle!</button></div></div></div>${shelf()}`;
 $('#bk').onclick=()=>go('play');
 $$('.pill').forEach(b=>b.onclick=()=>{GP[b.dataset.k]=b.dataset.v;GP.msg=$('#gm').value;vHediye()});
 $$('.gopt .sw').forEach(b=>b.onclick=()=>{GP[b.dataset.k]=+b.dataset.ci;GP.msg=$('#gm').value;vHediye()});
 $('#wrap').onclick=()=>{GP.msg=$('#gm').value.trim();if(!GP.to){toast('Önce hediyenin kime olduğunu seç!');speak('Hediye kime olsun?');return}
  D.kutu--;D.gifts.unshift({...GP,t:today()});track('Hediye paketledi | '+GP.to);if(D.gifts.length>40)D.gifts.length=40;D.stars+=3;save();hdr();
  $('#gst').classList.add('wrap');confetti();snd('alkis');speak(`Hediyen hazır! ${GP.to} için çok güzel bir paket oldu.`);
  setTimeout(()=>{modal(`<div class="buy">${giftSvg(GP,200)}<h2>${esc(GP.to)} için hazır!</h2>${GP.msg?`<p class="note">"${esc(GP.msg)}"</p>`:''}<p class="muted">Bu hediyeyi gerçekte de hazırlayıp verebilirsin. Kâğıda resim çizip katlaman yeter!</p><div class="acts"><button class="btn" id="mc">Tamam (+3 yıldız)</button></div></div>`);$('#mc').onclick=()=>{closeModal();GP={...GP,to:'',msg:''};vHediye()}},900)}}
const shelf=()=>D.gifts.length?`<h2>Hediye Rafım</h2><div class="shelf">${D.gifts.slice(0,12).map(g=>`<div class="sg">${giftSvg(g,90)}<span>${esc(g.to)}</span></div>`).join('')}</div>`:'';

/* ---------- BOYAMA ---------- */
const BOYAC=['#e5484d','#f28c38','#f6c344','#ffe680','#4fb36b','#9fd36b','#4a90e2','#9ed0f5','#8e6bbf','#c3a9ec','#ef6fa0','#f7a8c8','#8a5a2b','#e7b98f','#ffffff','#2b2b2b'];
function vBoya(id){if(!id){M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>Boyama</b></div><p class="muted">Bir resim seç, renge dokun, sonra boyamak istediğin yere dokun.</p><div class="arts">${PAGES.map(p=>`<button class="art" data-id="${p.id}"><svg viewBox="0 0 400 400"><g fill="#fff" stroke="#3a2a4a" stroke-width="4" stroke-linejoin="round">${p.svg}</g></svg><b>${p.n}</b></button>`).join('')}</div>`;
  $('#bk').onclick=()=>go('play');$$('.art').forEach(b=>b.onclick=()=>vBoya(b.dataset.id));return}
 const P=PAGES.find(p=>p.id===id);let col='#ef6fa0';const hist=[];
 M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Boyama</button><b>${P.n}</b></div><div class="sbody"><div class="cpage"><svg viewBox="0 0 400 400" id="cp"><g fill="#fff" stroke="#3a2a4a" stroke-width="4" stroke-linejoin="round">${P.svg}</g></svg></div>
 <div class="tools"><div class="pal">${BOYAC.map(c=>`<button class="sw${c===col?' on':''}" style="background:${c}" data-c="${c}"></button>`).join('')}</div><div class="tbtns"><button class="tb" id="un">Geri al</button><button class="tb" id="clr">Temizle</button><button class="tb save" id="sv">Kaydet</button></div></div></div>`;
 $('#bk').onclick=()=>vBoya();
 $$('.pal .sw').forEach(b=>b.onclick=()=>{col=b.dataset.c;$$('.pal .sw').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
 $$('#cp .r').forEach(r=>r.onclick=()=>{hist.push([r,r.getAttribute('fill')]);r.setAttribute('fill',col);r.classList.add('pop');setTimeout(()=>r.classList.remove('pop'),300)});
 $('#un').onclick=()=>{const h=hist.pop();if(h){h[1]?h[0].setAttribute('fill',h[1]):h[0].removeAttribute('fill')}};
 $('#clr').onclick=()=>{$$('#cp .r').forEach(r=>r.removeAttribute('fill'));hist.length=0};
 $('#sv').onclick=()=>{track('Boyama yaptı | '+P.n);GAL.unshift({k:'svg',d:$('#cp').innerHTML,n:P.n,t:today()});if(GAL.length>30)GAL.length=30;saveGal();D.stars+=2;save();hdr();confetti(50);toast('Boyaman galeriye kaydedildi! +2 yıldız');speak('Ne güzel boyadın!')}}

/* ---------- RESİM YAP ---------- */
const AL=typeof ART!=='undefined'?ART.filter(a=>a.lvl!=='Zor'):[];
function vResim(){M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>Resim Yap</b></div><div class="teacher">${FAIRY}<div class="bubble big"><b>Ressam öğretmen:</b> Bugün ne çizelim? Adım adım birlikte çizebiliriz ya da serbest çizebilirsin!</div></div>
 <div class="acts"><button class="btn" id="free">Serbest çizim</button></div><div class="arts">${AL.map(a=>`<button class="art${D.artDone.includes(a.id)?' done':''}" data-id="${a.id}"><svg viewBox="0 0 1200 900"><rect width="1200" height="900" fill="#fff"/><g fill="none" stroke="#8e6bbf" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">${a.steps.map(s=>s[1]).join('')}</g></svg><b>${a.n}</b><span>${D.artDone.includes(a.id)?'Tamamlandı':'+5 yıldız'}</span></button>`).join('')}</div>`;
 $('#bk').onclick=()=>go('play');$('#free').onclick=()=>board(null);$$('.art').forEach(b=>b.onclick=()=>board(AL.find(a=>a.id===b.dataset.id)))}
const PALC=['#2b2b2b','#ffffff','#e5484d','#f28c38','#f6c344','#ffe680','#4fb36b','#9fd36b','#4a90e2','#9ed0f5','#8e6bbf','#c3a9ec','#ef6fa0','#f7a8c8','#8a5a2b','#e7b98f'];
function board(lesson){view='board';document.body.classList.add('nofab');let color='#2b2b2b',size=9,er=false,step=0,guide=true;const strokes=[];
 M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Resim</button><b>${lesson?esc(lesson.n):'Serbest çizim'}</b></div>
 ${lesson?`<div class="steach">${FAIRY}<div class="bubble"><b id="stn"></b><span id="stx"></span><div class="acts"><button class="btn sm ghost" id="sp">‹ Önceki</button><button class="btn sm ghost" id="sl">Dinle</button><button class="btn sm ghost" id="sg">Rehberi gizle</button><button class="btn sm" id="sn">Sonraki ›</button></div></div></div>`:''}
 <div class="sbody"><div class="canvaswrap"><canvas id="cv" width="1200" height="900"></canvas><svg id="gd" viewBox="0 0 1200 900"></svg></div>
 <div class="tools"><div class="pal">${PALC.map(c=>`<button class="sw${c===color?' on':''}" style="background:${c}" data-c="${c}"></button>`).join('')}</div>
 <div class="tbtns"><button class="tb sz" data-s="5">İnce</button><button class="tb sz on" data-s="9">Orta</button><button class="tb sz" data-s="24">Kalın</button><button class="tb" id="er">Silgi</button><button class="tb" id="un">Geri al</button><button class="tb" id="cl">Temizle</button><button class="tb save" id="sv">Kaydet</button></div></div></div>`;
 const cv=$('#cv'),cx=cv.getContext('2d'),gd=$('#gd');
 const drawStroke=s=>{cx.strokeStyle=s.c;cx.lineWidth=s.w;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();const p=s.p;cx.moveTo(p[0][0],p[0][1]);if(p.length===1)cx.lineTo(p[0][0]+.1,p[0][1]);for(let i=1;i<p.length-1;i++){cx.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2)}if(p.length>1)cx.lineTo(p[p.length-1][0],p[p.length-1][1]);cx.stroke()};
 const paint=()=>{cx.fillStyle='#fff';cx.fillRect(0,0,1200,900);for(const s of strokes)drawStroke(s)};paint();let cur=null;
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*900/r.height]};
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);const pr=e.pointerType==='pen'&&e.pressure?(.4+e.pressure*1.2):1;cur={c:er?'#ffffff':color,w:(er?size*2.5:size)*pr,p:[pt(e)]};strokes.push(cur);drawStroke(cur)};
 cv.onpointermove=e=>{if(!cur)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];const st=cur.p.length-1;for(const ev of evs)cur.p.push(pt(ev));cx.strokeStyle=cur.c;cx.lineWidth=cur.w;cx.lineCap='round';cx.beginPath();cx.moveTo(cur.p[st][0],cur.p[st][1]);for(let i=st+1;i<cur.p.length;i++)cx.lineTo(cur.p[i][0],cur.p[i][1]);cx.stroke()};
 cv.onpointerup=cv.onpointercancel=()=>{if(cur){cur=null;paint()}};
 $$('.pal .sw').forEach(b=>b.onclick=()=>{color=b.dataset.c;er=false;$('#er').classList.remove('on');$$('.pal .sw').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
 $$('.sz').forEach(b=>b.onclick=()=>{size=+b.dataset.s;$$('.sz').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
 $('#er').onclick=()=>{er=!er;$('#er').classList.toggle('on',er)};$('#un').onclick=()=>{strokes.pop();paint()};
 $('#cl').onclick=()=>{if(!strokes.length)return;modal(`<h2>Her şeyi silelim mi?</h2><div class="acts"><button class="btn ghost" id="mc">Hayır</button><button class="btn" id="ms">Evet, sil</button></div>`);$('#mc').onclick=closeModal;$('#ms').onclick=()=>{strokes.length=0;paint();closeModal()}};
 $('#sv').onclick=()=>{if(!strokes.length)return toast('Önce bir şeyler çiz!');track('Resim kaydetti | '+(lesson?lesson.n:'Serbest'));const o=document.createElement('canvas');o.width=800;o.height=600;o.getContext('2d').drawImage(cv,0,0,800,600);GAL.unshift({k:'img',d:o.toDataURL('image/jpeg',.8),n:lesson?lesson.n:'Serbest çizim',t:today()});if(GAL.length>30)GAL.length=30;saveGal();
  if(lesson&&!D.artDone.includes(lesson.id)){D.artDone.push(lesson.id);D.stars+=5}else D.stars+=1;save();hdr();confetti();toast('Resmin galeriye kaydedildi!');speak('Harika bir resim! Gerçek bir ressam gibisin.')};
 $('#bk').onclick=()=>vResim();
 const showStep=()=>{if(!lesson)return;const S=lesson.steps;$('#stn').textContent=step===0?lesson.tip:`Adım ${step}/${S.length}`;$('#stx').textContent=step===0?' Hazırsan "Sonraki"ye bas.':' '+S[step-1][0];
  gd.innerHTML=guide&&step>0?`<g fill="none" stroke="#b9b0c4" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" opacity=".7">${S.slice(0,step-1).map(s=>s[1]).join('')}</g><g fill="none" stroke="#ef6fa0" stroke-width="6" stroke-dasharray="14 12" stroke-linecap="round" class="pulse">${S[step-1][1]}</g>`:'';
  $('#sp').disabled=step===0;$('#sn').textContent=step>=S.length?'Bitti':'Sonraki ›'};
 if(lesson){showStep();$('#sn').onclick=()=>{if(step<lesson.steps.length){step++;showStep();speak($('#stx').textContent)}else $('#sv').click()};$('#sp').onclick=()=>{if(step>0){step--;showStep()}};
  $('#sl').onclick=()=>speak(($('#stn').textContent||'')+' '+$('#stx').textContent);$('#sg').onclick=()=>{guide=!guide;$('#sg').textContent=guide?'Rehberi gizle':'Rehberi göster';showStep()}}}

/* ---------- GALERİ ---------- */
function vGaleri(){const all=[...GAL.map((g,i)=>({...g,src:'gal',i})),...D.looks.map((l,i)=>({k:'look',l,n:'Kombin',t:l.t,src:'look',i})),...D.gifts.map((g,i)=>({k:'gift',g,n:g.to+' için hediye',t:g.t,src:'gift',i}))];
 const view1=x=>x.k==='raw'?x.d:x.k==='img'?`<img src="${x.d}" alt="">`:x.k==='svg'?`<svg viewBox="0 0 400 400"><g fill="#fff" stroke="#3a2a4a" stroke-width="4" stroke-linejoin="round">${x.d}</g></svg>`:x.k==='look'?dollSvg(x.l,x.l.face&&FACE,140):giftSvg(x.g,150);
 M().innerHTML=`<div class="shead"><button class="back" id="bk">‹ Oyun Odası</button><b>Galerim</b></div>${all.length?`<div class="gal">${all.map((x,j)=>`<button class="gi" data-j="${j}">${view1(x)}<span>${esc(x.n)} · ${x.t||''}</span></button>`).join('')}</div>`:'<div class="empty"><p>Henüz bir şey kaydetmedin. Boya, çiz, giydir!</p></div>'}<p class="muted">Galerin sadece bu cihazda saklanır.</p>`;
 $('#bk').onclick=()=>go('play');
 $$('.gi').forEach(b=>b.onclick=()=>{const x=all[+b.dataset.j];modal(`<div class="big">${view1(x)}</div><p>${esc(x.n)}</p><div class="acts"><button class="btn ghost" id="mdel">Sil</button><button class="btn" id="mc">Kapat</button></div>`);$('#mc').onclick=closeModal;
  $('#mdel').onclick=()=>{if(x.src==='gal'){GAL.splice(x.i,1);saveGal()}else if(x.src==='look'){D.looks.splice(x.i,1);save()}else{D.gifts.splice(x.i,1);save()}closeModal();vGaleri()}})}

/* ---------- ÖDÜLLER ---------- */
function vOdul(){M().innerHTML=`<h1>Ödüller</h1><div class="wallet"><b>★ ${D.stars}</b><span>yıldızın var</span></div><p class="muted">Doğru cevap: 2 yıldız · Bütün dersler bitince: 15 yıldız · Hediye paketlemek: 3 yıldız · Boyama: 2 yıldız</p>
 <div class="rewards">${D.rewards.map(r=>{const p=Math.min(100,Math.round(D.stars/r.c*100));return `<div class="rw">${giftSvg({paper:r.id%12,pat:'yildiz',rib:7,bow:'fiyonk',shape:'kare'},80)}<b>${esc(r.n)}</b><span>★ ${r.c}</span><span class="bar"><i style="width:${p}%"></i></span><button class="btn${D.stars>=r.c?'':' ghost'}" data-id="${r.id}" ${D.stars>=r.c?'':'disabled'}>${D.stars>=r.c?'Ödülü iste':(r.c-D.stars)+' yıldız kaldı'}</button></div>`}).join('')}</div>
 ${D.reqs.length?`<h2>İsteklerim</h2><div class="reqs">${D.reqs.slice().reverse().map(q=>`<div class="rq ${q.st}"><b>${esc(q.n)}</b><span>${q.d}</span><em>${{bekliyor:'Annen ya da baban onaylayacak',onay:'Onaylandı!',red:'Bu sefer olmadı, yıldızların geri geldi'}[q.st]}</em></div>`).join('')}</div>`:''}
 <p class="muted">Yıldızlarla Giydir bölümünde yeni elbiseler de açabilirsin.</p>`;
 $$('.rw .btn').forEach(b=>b.onclick=()=>{const r=D.rewards.find(x=>x.id==b.dataset.id);if(!r||D.stars<r.c)return;D.stars-=r.c;D.reqs.push({id:Date.now(),n:r.n,c:r.c,d:today(),st:'bekliyor'});track('ÖDÜL İSTEDİ | '+r.n);save();hdr();confetti();toast('İsteğin gönderildi! Annene ya da babana göster.');speak('İsteğin gönderildi!');vOdul()})}

/* ---------- VELİ ---------- */
let veliOk=false;
function vVeli(){if(!veliOk){M().innerHTML=`<div class="pin"><h1>Veli Paneli</h1><p class="muted">Bu bölüm anne ve babalar için. (İlk şifre: 1234)</p><input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off"><button class="btn" id="pk">Gir</button></div>`;
  const tr=()=>{if($('#pin').value===D.pin){veliOk=true;vVeli()}else toast('Şifre yanlış')};$('#pk').onclick=tr;$('#pin').onkeydown=e=>{if(e.key==='Enter')tr()};return}
 const subj=Object.entries(SUBJ).map(([k,S])=>{let c=0,n=0;S.topics.forEach(t=>{const s=D.stats[t.id];if(s){c+=s.c;n+=s.n}});return{S,n,p:n?Math.round(c/n*100):null}});
 const weak=Object.entries(D.stats).filter(([,s])=>s.n>=3).map(([id,s])=>{const k=Object.keys(SUBJ).find(k=>SUBJ[k].topics.some(t=>t.id===id));return{k,p:Math.round(s.c/s.n*100),n:s.n,t:topicOf(k,id)}}).sort((a,b)=>a.p-b.p).slice(0,5);
 const last=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return{l:['Pz','Pt','Sa','Ça','Pe','Cu','Ct'][d.getDay()],v:(D.days[k]||{q:0}).q}});const mx=Math.max(10,...last.map(x=>x.v));
 M().innerHTML=`<h1>Veli Paneli</h1>
 <section class="card"><h2>Bugün</h2><p>${D.plan.items.map(it=>`${SUBJ[it.s].n}: ${it.done?`<b>${it.score}/${it.n}</b>`:'yapılmadı'}`).join(' · ')}</p><p>Seri: <b>${D.streak} gün</b> · Toplam soru: <b>${D.totN}</b> · İlk denemede doğru: <b>${D.totN?Math.round(Object.values(D.stats).reduce((a,s)=>a+s.c,0)/Math.max(1,Object.values(D.stats).reduce((a,s)=>a+s.n,0))*100):0}%</b></p><p class="muted">${esc(PROFIL.ad)} yanlış yapınca bir kez daha deneme hakkı alıyor; ikincide de bulamazsa cevap nazikçe gösteriliyor. Bu tabloda ilk denemedeki doğrular sayılır.</p></section>
 <section class="card"><h2>Son 7 gün</h2><div class="week">${last.map(x=>`<div><i style="height:${x.v/mx*100}%"></i><b>${x.v}</b><span>${x.l}</span></div>`).join('')}</div></section>
 <section class="card"><h2>Derslere göre</h2>${subj.map(x=>`<div class="srow" style="--c:${x.S.c}"><b>${x.S.n}</b><span class="bar"><i style="width:${x.p??0}%"></i></span><span>${x.p===null?'—':'%'+x.p+' ('+x.n+')'}</span></div>`).join('')}</section>
 <section class="card"><h2>Biraz destek isteyen konular</h2>${weak.length?weak.map(w=>`<p><b>${SUBJ[w.k].n}</b> · ${esc(w.t.n)}: %${w.p} (${w.n} soru)</p>`).join(''):'<p class="muted">Konu başına en az 3 soru çözünce burada görünür.</p>'}</section>
 <section class="card"><h2>Ödül istekleri</h2>${D.reqs.filter(q=>q.st==='bekliyor').map(q=>`<div class="rq"><b>${esc(q.n)}</b> <span>${q.d}</span> <button class="btn sm" data-a="${q.id}">Onayla</button> <button class="btn sm ghost" data-r="${q.id}">Reddet</button></div>`).join('')||'<p class="muted">Bekleyen istek yok.</p>'}</section>
 <section class="card"><h2>Ödülleri düzenle</h2>${D.rewards.map(r=>`<div class="rwe"><input value="${esc(r.n)}" data-n="${r.id}"><input type="number" min="10" value="${r.c}" data-c="${r.id}"><button class="btn sm ghost" data-del="${r.id}">Sil</button></div>`).join('')}<div class="acts"><button class="btn sm ghost" id="addR">+ Ödül ekle</button><button class="btn sm" id="saveR">Kaydet</button></div></section>
 <section class="card"><h2>Hediye listesindeki kişiler</h2><textarea id="tol" rows="3">${esc(D.to.join(', '))}</textarea><div class="acts"><button class="btn sm" id="saveT">Kaydet</button></div></section>
 <section class="card"><h2>Ayarlar</h2><div class="acts"><button class="btn sm ghost" id="unl">Oyun Odasını bugün aç</button><button class="btn sm ghost" id="bonus">+20 yıldız hediye et</button><button class="btn sm ghost" id="auto">Soruları sesli oku: ${AUTO?'Açık':'Kapalı'}</button><button class="btn sm ghost" id="fc">Fotoğrafı değiştir</button>${FACE?'<button class="btn sm ghost" id="fx">Fotoğrafı kaldır</button>':''}<button class="btn sm ghost" id="np">Şifreyi değiştir</button><button class="btn sm" id="rep">WhatsApp'la rapor gönder</button><button class="btn sm ghost" id="gcnow">Veli Takip'e şimdi gönder</button><button class="btn sm ghost" id="out">Panelden çık</button></div><p class="muted">Veli Takip: ${gcLoad().length?`<b>${gcLoad().length} kayıt gönderilmeyi bekliyor</b>`:"bekleyen kayıt yok ✓"}${(()=>{const t=+localStorage.getItem("gc-son")||0;return t?" · son gönderim "+new Date(t).toLocaleString("tr-TR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):""})()}</p><p class="muted">Veriler ve fotoğraf yalnızca bu cihazda saklanır.</p></section>`;
 $$('[data-a]').forEach(b=>b.onclick=()=>{D.reqs.find(x=>x.id==b.dataset.a).st='onay';save();toast('Onaylandı');vVeli()});
 $$('[data-r]').forEach(b=>b.onclick=()=>{const q=D.reqs.find(x=>x.id==b.dataset.r);q.st='red';D.stars+=q.c;save();hdr();vVeli()});
 $$('[data-del]').forEach(b=>b.onclick=()=>{D.rewards=D.rewards.filter(r=>r.id!=b.dataset.del);save();vVeli()});
 $('#addR').onclick=()=>{D.rewards.push({id:Date.now(),n:'Yeni ödül',c:200});save();vVeli()};
 $('#saveR').onclick=()=>{D.rewards.forEach(r=>{const n=$(`[data-n="${r.id}"]`),c=$(`[data-c="${r.id}"]`);if(n)r.n=n.value.trim()||r.n;if(c)r.c=Math.max(10,parseInt(c.value)||r.c)});save();toast('Kaydedildi')};
 $('#saveT').onclick=()=>{const l=$('#tol').value.split(',').map(x=>x.trim()).filter(Boolean).slice(0,12);if(l.length){D.to=l;save();toast('Kaydedildi')}};
 $('#unl').onclick=()=>{D.unlock=today();save();toast('Oyun Odası bugün açık')};$('#bonus').onclick=()=>{D.stars+=20;save();hdr();toast('+20 yıldız eklendi')};
 $('#auto').onclick=()=>{AUTO=!AUTO;try{localStorage.setItem('asel-auto',AUTO?'1':'0')}catch(e){}vVeli()};
 $('#fc').onclick=faceMenu;if($('#fx'))$('#fx').onclick=()=>{FACE=null;try{localStorage.setItem('asel-face','none')}catch(e){}D.look.face=false;save();vVeli()};
 $('#np').onclick=()=>{modal(`<h2>Yeni şifre</h2><input id="np1" type="password" inputmode="numeric" maxlength="8"><div class="acts"><button class="btn ghost" id="mc">Vazgeç</button><button class="btn" id="ms">Kaydet</button></div>`);$('#mc').onclick=closeModal;$('#ms').onclick=()=>{const v=$('#np1').value.trim();if(v.length<4)return toast('En az 4 hane');D.pin=v;save();closeModal();toast('Şifre değişti')}};
 $('#rep').onclick=report;
 $('#gcnow').onclick=async()=>{const n=gcLoad().length;if(!navigator.onLine)return toast('İnternet yok, bağlanınca kendiliğinden gönderilecek');await gcFlush();const k=gcLoad().length;toast(k?k+' kayıt gönderilemedi. İnternet bağlantısını kontrol edin.':(n?n+' kayıt gönderildi ✓':'Bekleyen kayıt yok, hepsi gönderilmiş ✓'));vVeli()};
 $('#out').onclick=()=>{veliOk=false;go('home')}}

/* ---------- fotoğraf (sadece cihazda) ---------- */
function pickFace(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>cropFace(r.result,d=>{FACE=d;try{localStorage.setItem('asel-face',FACE)}catch(e){}D.look.face=true;save();go(view==='veli'?'veli':'home');toast('Fotoğraf eklendi!')});r.readAsDataURL(f)};i.click()}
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


const WHO=PROFIL.kod;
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
function setFace(d){FACE=d;try{localStorage.setItem('asel-face',FACE)}catch(e){}D.look.face=true;D.faceSet=true;save();}
function faceMenu(){if(!PROFIL.aile){modal(`<h2>Fotoğraf</h2><p class="muted">Fotoğrafın sadece bu cihazda saklanır.</p><div class="acts"><button class="btn" id="fgal">Galeriden seç</button><button class="btn ghost" id="mc">Kapat</button></div>`);$('#mc').onclick=closeModal;$('#fgal').onclick=()=>{closeModal();pickFace()};return}modal(`<h2>Fotoğraf</h2><p class="muted">Aile kodunu girersen fotoğrafın kendiliğinden gelir. Fotoğraf sadece bu cihazda saklanır.</p><input id="fk" placeholder="Aile kodu (örnek: ABCD-EFGH-JKLM)" autocomplete="off" autocapitalize="characters" spellcheck="false"><div class="acts"><button class="btn" id="fko">Kodla yükle</button><button class="btn ghost" id="fgal">Galeriden seç</button><button class="btn ghost" id="mc">Kapat</button></div>`);
 $('#mc').onclick=closeModal;$('#fgal').onclick=()=>{closeModal();pickFace()};
 $('#fko').onclick=async()=>{const c=$('#fk').value.trim();if(!c)return;$('#fko').textContent='Açılıyor…';try{setFace(await faceFromCode(c));closeModal();toast('Fotoğraf yüklendi!');go(view==='veli'?'veli':'home')}catch(e){$('#fko').textContent='Kodla yükle';toast(navigator.onLine?'Kod yanlış görünüyor, tekrar dene':'İnternet gerekiyor, bağlanınca tekrar dene')}}}
/* eski sürümden kalan fotoğrafı cihaza taşı (bir kereye mahsus) */
(async()=>{try{if(!PROFIL.aile||FACE||localStorage.getItem('asel-face')||!('caches' in window))return;const r=await caches.match('asel.jpg',{ignoreSearch:true});if(!r)return;const bl=await r.blob();const fr=new FileReader();fr.onload=()=>{setFace(fr.result);if(view==='home')vHome()};fr.readAsDataURL(bl)}catch(e){}})();
/* ---------- öneri / hata bildirimi (Veli Takip'e gider; WhatsApp ve SIM kart gerekmez) ---------- */
/* telefona bildirim (ntfy): sadece "kimden yeni mesaj var" gider, mesajın kendisi Veli Takip'te kalır */
const NTFY='https://ntfy.sh/vinvin-2aad9d03ee4a56f9',NQ='ntfy-q';
async function bildirFlush(){let q=[];try{q=JSON.parse(localStorage.getItem(NQ))||[]}catch(e){}while(q.length&&navigator.onLine){try{const r=await fetch('https://ntfy.sh/',{method:'POST',body:JSON.stringify({topic:NTFY.split('/').pop(),title:q[0].t,message:q[0].m,tags:['envelope']})});if(!r.ok){track('BILDIRIM HATA '+r.status);break}q.shift();localStorage.setItem(NQ,JSON.stringify(q));toast('📲 Babanın telefonuna bildirim gitti')}catch(e){track('BILDIRIM HATA ag');break}}}
function bildir(baslik,metin){let q=[];try{q=JSON.parse(localStorage.getItem(NQ))||[]}catch(e){}q.push({t:baslik,m:metin});localStorage.setItem(NQ,JSON.stringify(q.slice(-10)));bildirFlush()}
addEventListener('online',bildirFlush);setTimeout(bildirFlush,4000);
function mesajGecmis(){let h=[];try{h=JSON.parse(localStorage.getItem('gb-gecmis'))||[]}catch(e){}const bek=gcLoad().filter(x=>String(x.path).includes('| MESAJ |')).map(x=>x.path);
 return h.slice(0,5).map(m=>{const w=bek.some(p=>p.includes(m.t.slice(0,40)));return `<p class="muted" style="margin:4px 0">${w?'⏳':'✅'} ${esc(m.d)} · ${esc(m.t.slice(0,60))}${w?' <b>(henüz gitmedi)</b>':''}</p>`}).join('')}
function geriBildirim(){modal(`<h2>${PROFIL.mesajBaslik}</h2><p class="muted">Uygulamada bir hata mı buldun ya da bir şey eklensin mi istiyorsun? Yaz, ${PROFIL.mesajKime} gitsin.</p>${(()=>{const g=mesajGecmis();return g?`<div style="background:#f6f3ff;border-radius:12px;padding:8px 10px;margin:8px 0"><b style="font-size:.9rem">Son mesajların</b>${g}${gcLoad().length?'<button class="btn ghost" id="gbsimdi" style="margin-top:6px">Bekleyenleri şimdi gönder</button>':''}</div>`:''})()}
 <div class="chips">${['Fikrim var','Hata buldum','Şunu ekleyin'].map((t,i)=>`<button class="pill${i===0?' on':''}" data-t="${t}">${t}</button>`).join('')}</div>
 <textarea id="gbt" rows="4" maxlength="300" placeholder="Buraya yaz..."></textarea><div class="acts"><button class="btn ghost" id="mc">Vazgeç</button><button class="btn" id="gbs">Gönder</button></div>`);
 let tur='Fikrim var';$$('.mbox .pill').forEach(b=>b.onclick=()=>{tur=b.dataset.t;$$('.mbox .pill').forEach(x=>x.classList.toggle('on',x===b))});$('#mc').onclick=closeModal;if($('#gbsimdi'))$('#gbsimdi').onclick=async()=>{await gcFlush();bildirFlush();closeModal();toast(navigator.onLine?'Gönderildi ✓':'İnternet yok, bağlanınca gidecek')};
 $('#gbs').onclick=()=>{const t=$('#gbt').value.trim().replace(/\s+/g,' ');if(t.length<2)return toast('Önce bir şeyler yaz');track('MESAJ | '+tur+' | '+t.slice(0,300)+' | ekran: '+view);try{const h=JSON.parse(localStorage.getItem('gb-gecmis')||'[]');h.unshift({t,d:new Date().toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})});localStorage.setItem('gb-gecmis',JSON.stringify(h.slice(0,10)))}catch(e){}bildir(PROFIL.ad+': '+tur,''+PROFIL.ad+' sana yeni bir mesaj gönderdi. Okumak için Veli Takip\'i aç.');closeModal();confetti(30);toast(navigator.onLine?'Mesajın babana gönderildi!':'Mesajın kaydedildi, internet gelince gidecek.')}}
/* ---------- başlat ---------- */
$('#nav').innerHTML=NAV.map(([v,n,i])=>`<button data-v="${v}" class="${v==='home'?'on':''}">${ico(i)}<span>${n}</span></button>`).join('');
$$('#nav button').forEach(b=>b.onclick=()=>{if(b.dataset.v!=='veli')veliOk=false;go(b.dataset.v)});
$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
ensureDay();go('home');
