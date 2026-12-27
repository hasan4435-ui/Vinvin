/* Asel'in Dünyası — 2. sınıf içerikleri (Maarif Modeli) + BİLSEM tarzı düşünme oyunları */
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pickR=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function mc(ok,wrongs,f=x=>String(x)){const seen=new Set([f(ok)]),w=[];for(const x of wrongs){const s=f(x);if(!seen.has(s)&&w.length<3){seen.add(s);w.push(s)}}
  let k=1;while(w.length<3&&k<40){const x=typeof ok==='number'?ok+k*(k%2?1:-1)*Math.ceil(k/2):null;k++;if(x===null)break;const s=f(x);if(!seen.has(s)&&x>=0){seen.add(s);w.push(s)}}
  const ch=shuf([f(ok),...w]);return{ch,a:ch.indexOf(f(ok))}}
const Q=(q,ok,wr,ex,f)=>({q,...mc(ok,wr,f),ex});

/* ---------- şekiller ---------- */
const star=(r1,r2)=>{let p='';for(let i=0;i<10;i++){const r=i%2?r2:r1,a=i*Math.PI/5-Math.PI/2;p+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)}return p+'Z'};
const SH={daire:'<circle r="38"/>',kare:'<rect x="-35" y="-35" width="70" height="70" rx="4"/>',ucgen:'<path d="M0-40L40 34H-40Z"/>',yildiz:`<path d="${star(42,18)}"/>`,
 kalp:'<path d="M0 36C-48 6-44-36-20-36C-8-36 0-26 0-18C0-26 8-36 20-36C44-36 48 6 0 36Z"/>',baklava:'<path d="M0-42L32 0L0 42L-32 0Z"/>',
 ok:'<path d="M-36-11H6V-30L38 0L6 30V11H-36Z"/>',bayrak:'<path d="M-22 40V-40H30L14-20L30 0H-12V40Z"/>',ay:'<path d="M14-36A38 38 0 1 0 14 36A28 28 0 1 1 14-36Z"/>'};
const SHN={daire:'daire',kare:'kare',ucgen:'üçgen',yildiz:'yıldız',kalp:'kalp',baklava:'baklava'};
const COL={pembe:'#ef6fa0',mor:'#8e6bbf',mavi:'#4a90e2',yesil:'#4fb36b',sari:'#f6c344',turuncu:'#f28c38',kirmizi:'#e5484d'};
const cell=(t,c,x,y,rot=0,s=1,flip=false)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip?-s:s} ${s})" fill="${c}" stroke="#3a2a4a" stroke-width="3" stroke-linejoin="round">${SH[t]}</g>`;
const one=(t,c,rot=0,flip=false,k='')=>`<svg class="shp" viewBox="-50 -50 100 100" width="84" height="84" data-k="${k}">${cell(t,c,0,0,rot,1,flip)}</svg>`;
const row=(items,q=true)=>`<svg class="qsvg" viewBox="0 0 ${(items.length+(q?1:0))*100} 100" width="${Math.min(520,(items.length+(q?1:0))*80)}">${items.map((it,i)=>cell(it[0],it[1],50+i*100,50,it[2]||0,.85,it[3])).join('')}${q?`<g transform="translate(${50+items.length*100} 50)"><rect x="-38" y="-38" width="76" height="76" rx="12" fill="#fff" stroke="#8e6bbf" stroke-width="3" stroke-dasharray="8 6"/><text y="16" text-anchor="middle" font-size="44" font-weight="900" fill="#8e6bbf">?</text></g>`:''}</svg>`;

/* ---------- MATEMATİK ---------- */
const ON=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'],BIR=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'];
const yaz=n=>n===100?'yüz':n===0?'sıfır':[ON[Math.floor(n/10)],BIR[n%10]].filter(Boolean).join(' ');
function blocks(n){const t=Math.floor(n/10),b=n%10;let s='';for(let i=0;i<t;i++){s+=`<g transform="translate(${10+i*22} 10)">`;for(let j=0;j<10;j++)s+=`<rect y="${j*14}" width="16" height="13" fill="#8e6bbf" stroke="#fff"/>`;s+='</g>'}
 for(let i=0;i<b;i++)s+=`<rect x="${20+t*22+(i%3)*18}" y="${100+Math.floor(i/3)*-18+40}" width="15" height="15" fill="#f6c344" stroke="#3a2a4a"/>`;return `<svg class="qsvg" viewBox="0 0 ${40+t*22+60} 160" width="${Math.min(460,(40+t*22+60)*1.4)}">${s}</svg>`}
function groups(g,n){const W=g*110;let s='';for(let i=0;i<g;i++){s+=`<circle cx="${55+i*110}" cy="60" r="48" fill="#fdf0f6" stroke="#ef6fa0" stroke-width="3"/>`;for(let j=0;j<n;j++){const a=j/n*2*Math.PI,r=n===1?0:24;s+=`<circle cx="${55+i*110+r*Math.cos(a)}" cy="${60+r*Math.sin(a)}" r="9" fill="#e5484d"/>`}}return `<svg class="qsvg" viewBox="0 0 ${W} 120" width="${Math.min(520,W*.9)}">${s}</svg>`}
function clockSvg(h,m){const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;let t='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;t+=`<text x="${90+62*Math.sin(a)}" y="${96-62*Math.cos(a)}" font-size="16" font-weight="800" text-anchor="middle">${i}</text>`}
 return `<svg class="qsvg" viewBox="0 0 180 180" width="150"><circle cx="90" cy="90" r="82" fill="#fff" stroke="#8e6bbf" stroke-width="5"/>${t}<line x1="90" y1="90" x2="${90+40*Math.sin(ha)}" y2="${90-40*Math.cos(ha)}" stroke="#3a2a4a" stroke-width="8" stroke-linecap="round"/><line x1="90" y1="90" x2="${90+64*Math.sin(ma)}" y2="${90-64*Math.cos(ma)}" stroke="#ef6fa0" stroke-width="5" stroke-linecap="round"/><circle cx="90" cy="90" r="5"/></svg>`}
const FR=[['Elma','#e5484d'],['Muz','#f6c344'],['Çilek','#ef6fa0'],['Üzüm','#8e6bbf']];
function picGraph(V){let s='';V.forEach((v,i)=>{s+=`<text x="10" y="${38+i*46}" font-size="18" font-weight="800">${FR[i][0]}</text>`;for(let j=0;j<v;j++)s+=`<circle cx="${110+j*34}" cy="${32+i*46}" r="14" fill="${FR[i][1]}" stroke="#3a2a4a" stroke-width="2"/>`});return `<svg class="qsvg" viewBox="0 0 420 ${20+V.length*46}" width="400">${s}</svg>`}
const NAMES=(window.PROFIL&&PROFIL.isimler)||['Asel','Erva','Ömer','Elif','Can','Zeynep','Ali'];
const MAT=[
{id:'m_say',n:'100\'e Kadar Sayılar',th:'Sayılar ve Nicelikler',learn:['10 tane birlik bir araya gelince <b>1 onluk</b> olur.','<b>34</b> sayısında 3 onluk ve 4 birlik vardır. 3 onluk = 30, 4 birlik = 4. 30 + 4 = 34.'],
 gen(){const v=R(0,3),n=R(11,99);
  if(v===0)return Q(`Şekilde kaç tane var?<br>${blocks(n)}<span class="hint">Mor çubuk = 1 onluk, sarı kare = 1 birlik</span>`,n,[n%10*10+Math.floor(n/10),n+10,n-1],`${Math.floor(n/10)} onluk ve ${n%10} birlik: ${n}.`);
  if(v===1)return Q(`<b>${n}</b> sayısında kaç onluk vardır?`,Math.floor(n/10),[n%10,n,Math.floor(n/10)+1],`${n} = ${Math.floor(n/10)} onluk + ${n%10} birlik.`);
  if(v===2)return Q(`"<b>${yaz(n)}</b>" sayısı hangisidir?`,n,[n%10*10+Math.floor(n/10)||n+1,n+10,n-10],`${yaz(n)} = ${n}`);
  const a=R(10,98);return Q(`<b>${a}</b> sayısından hemen sonra gelen sayı hangisidir?`,a+1,[a-1,a+10,a+2],`Bir sonraki sayı 1 fazlasıdır: ${a} + 1 = ${a+1}.`)}},
{id:'m_kar',n:'Büyük mü Küçük mü?',th:'Sayılar ve Nicelikler',learn:['İki basamaklı sayıları karşılaştırırken önce <b>onluklara</b> bakarız. Onluğu çok olan büyüktür.','Onluklar eşitse <b>birliklere</b> bakarız: 47 > 43.'],
 gen(){const ns=new Set();while(ns.size<4)ns.add(R(10,99));const a=[...ns],big=Math.random()<.5,ok=big?Math.max(...a):Math.min(...a);return Q(`Hangisi <b>en ${big?'büyük':'küçük'}</b> sayı?`,ok,a.filter(x=>x!==ok),`Önce onluklara, sonra birliklere bakarız. En ${big?'büyüğü':'küçüğü'} ${ok}.`)}},
{id:'m_top',n:'Toplama',th:'İşlemlerden Cebirsel Düşünmeye',learn:['Toplarken önce <b>birlikleri</b>, sonra <b>onlukları</b> toplarız.','Birlikler 10\'u geçerse <b>1 onluk eldemiz</b> olur: 27 + 15 → 7 + 5 = 12, 2 yaz 1 elde. 2 + 1 + 1 = 4. Sonuç 42.'],open:true,
 gen(){const v=R(0,2);if(v===0){const a=R(11,59),b=R(5,39);return Q(`${a} + ${b} = ?`,a+b,[a+b+10,a+b-10,a+b+1],`Birlikler: ${a%10} + ${b%10} = ${a%10+b%10}. ${a%10+b%10>=10?'10 geçti, 1 elde! ':''}Sonuç: ${a+b}.`)}
  const nm=pickR(NAMES),a=R(12,45),b=R(6,30);
  if(v===1)return Q(`${nm}'in ${a} boncuğu vardı. Annesi ${b} boncuk daha verdi. Şimdi kaç boncuğu var?`,a+b,[a-b,a+b+10,a+b-1],`"Daha verdi" → toplama: ${a} + ${b} = ${a+b}.`);
  return Q(`Bir sepette ${a} kırmızı, ${b} sarı çiçek var. Toplam kaç çiçek var?`,a+b,[a-b,a+b+1,a+b-10],`"Toplam" → toplama: ${a} + ${b} = ${a+b}.`)}},
{id:'m_cik',n:'Çıkarma',th:'İşlemlerden Cebirsel Düşünmeye',learn:['Çıkarırken önce <b>birlikleri</b>, sonra <b>onlukları</b> çıkarırız.','Üstteki birlik küçükse yandaki onluktan <b>1 onluk bozarız</b>: 42 − 17 → 12 − 7 = 5, onluklar 3 − 1 = 2. Sonuç 25.'],open:true,
 gen(){const v=R(0,2);if(v===0){const a=R(30,99),b=R(5,a-5);return Q(`${a} − ${b} = ?`,a-b,[a+b,a-b+10,a-b-1],`${a} − ${b} = ${a-b}. Kontrol: ${a-b} + ${b} = ${a}.`)}
  const nm=pickR(NAMES),a=R(20,60),b=R(4,a-3);
  if(v===1)return Q(`${nm} ${a} çıkartma aldı. ${b} tanesini defterine yapıştırdı. Kaç çıkartması kaldı?`,a-b,[a+b,a-b+1,a-b-10],`"Kaldı" → çıkarma: ${a} − ${b} = ${a-b}.`);
  return Q(`Bir hediye paketinde ${a} şeker vardı. ${b} tanesi yendi. Kaç şeker kaldı?`,a-b,[a+b,a-b+1,b],`${a} − ${b} = ${a-b}.`)}},
{id:'m_carp',n:'Çarpmaya Giriş',th:'İşlemlerden Cebirsel Düşünmeye',learn:['Çarpma, aynı sayıyı <b>tekrar tekrar toplamaktır</b>.','3 tabakta 4\'er elma: 4 + 4 + 4 = 12. Bunu kısaca <b>3 × 4 = 12</b> diye yazarız.'],open:true,
 gen(){const g=R(2,5),n=R(2,5);if(Math.random()<.5)return Q(`Her tabakta ${n} çilek var. Toplam kaç çilek var?<br>${groups(g,n)}`,g*n,[g+n,g*n+n,g*n-1],`${Array(g).fill(n).join(' + ')} = ${g*n}. Kısaca ${g} × ${n} = ${g*n}.`);
  return Q(`${g} × ${n} = ?`,g*n,[g+n,g*n+g,g*n-n],`${g} tane ${n}: ${Array(g).fill(n).join(' + ')} = ${g*n}.`)}},
{id:'m_rit',n:'Ritmik Sayma',th:'İşlemlerden Cebirsel Düşünmeye',learn:['<b>2\'şer</b>: 2, 4, 6, 8, 10...','<b>5\'er</b>: 5, 10, 15, 20...','<b>10\'ar</b>: 10, 20, 30, 40...'],open:true,
 gen(){const d=pickR([2,3,5,10]),s=d*R(0,4),t=[0,1,2,3].map(i=>s+i*d);return Q(`Sayı dizisinde ? yerine hangi sayı gelir?<br><b class="big">${t.join(', ')}, ?</b>`,s+4*d,[s+4*d+1,s+3*d,s+5*d],`${d}'${d===2?'şer':d===3?'er':d===5?'er':'ar'} sayıyoruz: ${t[3]} + ${d} = ${s+4*d}.`)}},
{id:'m_sek',n:'Geometrik Şekiller',th:'Nesnelerin Geometrisi',learn:['<b>Üçgen</b>: 3 kenar, 3 köşe. <b>Kare</b>: 4 eşit kenar, 4 köşe. <b>Dikdörtgen</b>: 4 kenar, karşılıklı kenarlar eşit. <b>Daire</b>: köşesi ve kenarı yok, yuvarlak.'],
 gen(){const T=[['ucgen','üçgen',3],['kare','kare',4],['daire','daire',0]],[k,n,c]=pickR(T),v=R(0,1);
  if(v===0)return Q(`Bu şeklin adı nedir?<br>${one(k,pickR(Object.values(COL)))}`,n,T.map(x=>x[1]).concat(['dikdörtgen']),`Bu bir ${n}.`);
  if(k==='daire')return Q('Hangi şeklin hiç köşesi yoktur?','daire',['kare','üçgen','dikdörtgen'],'Daire yuvarlaktır, köşesi yoktur.');
  return Q(`<b>${n[0].toUpperCase()+n.slice(1)}</b> şeklinin kaç köşesi vardır?<br>${one(k,pickR(Object.values(COL)))}`,c,[c+1,c-1,c+2],`${n}: ${c} köşe.`)}},
{id:'m_saat',n:'Saatler',th:'Nesnelerin Geometrisi (Ölçme)',learn:['<b>Kısa kalın</b> akrep saati, <b>uzun</b> yelkovan dakikayı gösterir.','Yelkovan 12\'deyse saat <b>tam</b>dır: "saat 3". Yelkovan 6\'daysa saat <b>buçuk</b>tur: "saat üç buçuk".'],
 gen(){const h=R(1,12),m=pickR([0,30]),nm=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on','on bir','on iki'],ok=`Saat ${nm[h]}${m?' buçuk':''}`;
  return Q(`Saat kaç?<br>${clockSvg(h,m)}`,ok,[`Saat ${nm[h]}${m?'':' buçuk'}`,`Saat ${nm[h%12+1]}${m?' buçuk':''}`,`Saat ${nm[(h+10)%12+1]}${m?' buçuk':''}`],`Akrep ${h}${m?' ile '+(h%12+1)+' arasında':'\'de'}, yelkovan ${m?'6':'12'}'${m?'da':'de'}: ${ok}.`)}},
{id:'m_para',n:'Paralarımız',th:'Sayılar ve Nicelikler',learn:['Paramızın adı <b>Türk lirası (TL)</b>. 1 TL = 100 kuruş.','Alışverişte paraları toplayarak ne kadar tuttuğunu buluruz.'],open:true,
 gen(){const it=[['boya kalemi',R(10,25)],['defter',R(15,30)],['silgi',R(3,9)],['hediye paketi',R(10,20)],['çıkartma',R(5,12)]],[a,b]=shuf(it).slice(0,2);
  return Q(`Bir <b>${a[0]}</b> ${a[1]} TL, bir <b>${b[0]}</b> ${b[1]} TL. İkisini birlikte alırsak kaç TL öderiz?`,a[1]+b[1],[a[1]+b[1]+10,Math.abs(a[1]-b[1]),a[1]+b[1]-1],`${a[1]} + ${b[1]} = ${a[1]+b[1]} TL.`,x=>x+' TL')}},
{id:'m_veri',n:'Şekil Grafiği',th:'Veriye Dayalı Araştırma',learn:['Şekil grafiğinde her resim bir şeyi gösterir. Resimleri sayarak bilgiyi okuruz.'],
 gen(){const V=FR.map(()=>R(1,7));while(new Set(V).size<4)V[R(0,3)]=R(1,7);const g=`<div class="cap">Sınıfın en sevdiği meyveler</div>${picGraph(V)}`,v=R(0,2);
  if(v===0){const i=V.indexOf(Math.max(...V));return Q(`${g}En çok hangi meyve seçilmiş?`,FR[i][0],FR.map(f=>f[0]).filter((_,j)=>j!==i),`En uzun sıra ${FR[i][0]} (${V[i]} tane).`)}
  if(v===1){const i=R(0,3);return Q(`${g}<b>${FR[i][0]}</b> kaç kişi seçmiş?`,V[i],[V[i]+1,V[i]-1,V[(i+1)%4]],`${FR[i][0]} sırasında ${V[i]} resim var.`)}
  return Q(`${g}Toplam kaç kişi var?`,V.reduce((a,b)=>a+b),[V.reduce((a,b)=>a+b)+2,V.reduce((a,b)=>a+b)-1,Math.max(...V)],`${V.join(' + ')} = ${V.reduce((a,b)=>a+b)}.`)}}];

/* ---------- DÜŞÜNME OYUNLARI (BİLSEM tarzı) ---------- */
const SHK=['daire','kare','ucgen','yildiz','kalp','baklava'],CK=Object.values(COL);
const ZEKA=[
{id:'z_sira',n:'Sıradaki Hangisi?',th:'Örüntü',learn:['Şekiller bir <b>kurala</b> göre diziliyor. Kuralı bul, sıradakini seç!','Renge, şekle ve <b>dönüşe</b> dikkat et.'],
 gen(){const v=R(0,2);
  if(v===0){const n=R(2,3),P=shuf(SHK).slice(0,n).map((s,i)=>[s,shuf(CK)[i]]),L=R(4,6),seq=[...Array(L)].map((_,i)=>P[i%n]),ok=P[L%n];
   return Q(`Sıradaki şekil hangisi?<br>${row(seq)}`,one(ok[0],ok[1]),P.filter(p=>p!==ok).map(p=>one(p[0],p[1])).concat([one(ok[0],shuf(CK.filter(c=>c!==ok[1]))[0]),one(shuf(SHK.filter(s=>s!==ok[0]))[0],ok[1]),...shuf(SHK.filter(s=>s!==ok[0])).map(s=>one(s,pickR(CK)))]),'Şekiller sırayla tekrar ediyor. Tekrar eden grubu bulunca sıradaki kolay!')}
  if(v===1){const c=pickR(CK),st=pickR([45,90]),seq=[0,1,2,3].map(i=>['ok',c,i*st]),ok=4*st;
   return Q(`Ok her adımda dönüyor. Sıradaki hangisi?<br>${row(seq)}`,one('ok',c,ok),[one('ok',c,ok+st),one('ok',c,ok-st),one('ok',c,ok+180)],`Ok her seferinde ${st} derece (saat yönünde) dönüyor.`)}
  const s=pickR(SHK),c=pickR(CK),seq=[1,2,3].map(i=>Array(i).fill([s,c]));
  const grp=k=>`<svg class="shp" viewBox="0 0 ${k*60+20} 70" width="${k*36+20}">${[...Array(k)].map((_,i)=>cell(s,c,40+i*60,35,0,.6)).join('')}</svg>`;
  return Q(`Her adımda şekil sayısı artıyor. Sıradaki hangisi?<br><div class="grp">${seq.map(g=>grp(g.length)).join('')}<span class="qm">?</span></div>`,grp(4),[grp(3),grp(5),grp(2)],'1, 2, 3 ... her adımda 1 artıyor: sıradaki 4 tane.')}},
{id:'z_farkli',n:'Farklı Olanı Bul',th:'Dikkat',learn:['Hepsine dikkatlice bak. Biri diğerlerinden <b>farklı</b>: belki rengi, belki yönü, belki şekli!'],
 gen(){const v=R(0,2),odd=R(0,3);let mk;
  if(v===0){const c=pickR(CK),r=pickR([0,90,180,270]),r2=(r+pickR([90,180]))%360;mk=i=>one('ok',c,i===odd?r2:r,false,i)}
  else if(v===1){const c=pickR(CK);mk=i=>one('bayrak',c,0,i===odd,i)}
  else{const s=pickR(SHK),c=pickR(CK),c2=pickR(CK.filter(x=>x!==c));mk=i=>one(s,i===odd?c2:c,0,false,i)}
  const ch=[0,1,2,3].map(mk);return{q:'Hangisi diğerlerinden <b>farklı</b>?',ch,a:odd,ex:v===0?'Farklı olanın yönü değişik.':v===1?'Farklı olan ters çevrilmiş (ayna görüntüsü).':'Farklı olanın rengi değişik.'}}},
{id:'z_matris',n:'Boş Kutuyu Doldur',th:'Matris',learn:['Tabloda her <b>satır</b> ve her <b>sütun</b> bir kurala uyuyor.','Satıra bak: şekil aynı mı? Sütuna bak: renk aynı mı? İki kuralı birleştir!'],
 gen(){const S=shuf(SHK).slice(0,3),C=shuf(CK).slice(0,3),mi=R(0,8),r=Math.floor(mi/3),c=mi%3;let g='';
  for(let i=0;i<9;i++){const x=60+(i%3)*100,y=60+Math.floor(i/3)*100;g+=`<rect x="${x-46}" y="${y-46}" width="92" height="92" rx="12" fill="#fff" stroke="#d9cbe8" stroke-width="3"/>`;g+=i===mi?`<text x="${x}" y="${y+16}" text-anchor="middle" font-size="44" font-weight="900" fill="#8e6bbf">?</text>`:cell(S[Math.floor(i/3)],C[i%3],x,y,0,.8)}
  const ok=[S[r],C[c]];return Q(`Soru işaretli kutuya hangisi gelmeli?<br><svg class="qsvg" viewBox="0 0 320 320" width="250">${g}</svg>`,one(ok[0],ok[1]),[one(S[(r+1)%3],C[c]),one(S[r],C[(c+1)%3]),one(S[(r+2)%3],C[(c+2)%3])],'Her satırda şekil aynı, her sütunda renk aynı.')}},
{id:'z_ayna',n:'Ayna Görüntüsü',th:'Uzamsal Düşünme',learn:['Aynaya bakınca sağımız solda, solumuz sağda görünür.','Şeklin ayna görüntüsünde <b>sağ ve sol yer değiştirir</b>, ama yukarı aşağı değişmez.'],
 gen(){const t=pickR(['bayrak','ok']),c=pickR(CK),r=t==='ok'?pickR([0,45,-45]):0;
  return Q(`Şeklin <b>aynadaki görüntüsü</b> hangisi?<br><div class="mir">${one(t,c,r)}<span class="mirror"></span><span class="qm">?</span></div>`,one(t,c,-r,true),[one(t,c,r),one(t,c,r+180),one(t,c,r+90)],'Aynada sağ ile sol yer değiştirir.')}},
{id:'z_say',n:'Dikkatli Sayma',th:'Dikkat',learn:['Kalabalık resimlerde saymak için bir köşeden başla ve sırayla git. Saydıklarını unutma!'],
 gen(){const t=pickR(['yildiz','kalp','ucgen','daire']),n=R(3,9),others=R(6,10),items=shuf([...Array(n)].map(()=>t).concat([...Array(others)].map(()=>pickR(SHK.filter(s=>s!==t)))));
  const pos=[];let g='';items.forEach((s,i)=>{let x,y,k=0;do{x=R(30,450);y=R(30,230);k++}while(k<200&&pos.some(p=>Math.hypot(p[0]-x,p[1]-y)<52));pos.push([x,y]);g+=cell(s,pickR(CK),x,y,R(-20,20),.55)});
  return Q(`Resimde kaç tane <b>${SHN[t]}</b> var?<br><svg class="qsvg" viewBox="0 0 480 260" width="440"><rect width="480" height="260" rx="16" fill="#fff"/>${g}</svg>`,n,[n+1,n-1,n+2],`${n} tane ${SHN[t]} var.`)}},
{id:'z_denge',n:'Terazi Bilmecesi',th:'Mantık',learn:['Terazi dengedeyse iki taraf <b>eşit ağırlıktadır</b>.','1 üçgen = 2 daire ise 2 üçgen = 4 daire olur.'],
 gen(){const k=R(2,3),m=R(2,3),A=cell('ucgen','#8e6bbf',0,0,0,.35),B=cell('daire','#ef6fa0',0,0,0,.35);
  const put=(sh,n,x0)=>[...Array(n)].map((_,i)=>`<g transform="translate(${x0+i*32} 40)">${sh}</g>`).join('');
  const scale=(l,r)=>`<svg class="qsvg" viewBox="0 0 360 120" width="320"><path d="M180 60V110M140 110H220" stroke="#3a2a4a" stroke-width="5"/><path d="M20 60H340" stroke="#3a2a4a" stroke-width="5"/>${l}${r}</svg>`;
  return Q(`Terazi dengede:<br>${scale(put(A,1,60),put(B,k,200))}<b>${m} üçgen</b> kaç daire eder?`,m*k,[m+k,k,m*k+1],`1 üçgen = ${k} daire. ${m} üçgen = ${m} × ${k} = ${m*k} daire.`)}},
{id:'z_analoji',n:'Kelime Bilmeceleri',th:'Sözel Mantık',learn:['İki kelime arasındaki <b>ilişkiyi</b> bul, aynı ilişkiyi diğer kelimeye uygula.','Örnek: Kuş <b>uçar</b>, balık <b>yüzer</b>.'],
 qs:[['Kuş uçar, balık ...','yüzer',['uçar','koşar','öter'],'Her hayvanın hareketi: kuş uçar, balık yüzer.'],
  ['Kedi miyavlar, köpek ...','havlar',['miyavlar','kükrer','öter'],'Köpeğin sesi: havlamak.'],
  ['Göz görmek için, kulak ... için','duymak',['koklamak','yemek','yürümek'],'Kulak duymamıza yarar.'],
  ['Gündüz güneş, gece ...','ay',['bulut','yağmur','gökkuşağı'],'Gece gökyüzünde ay görünür.'],
  ['Yaz sıcak, kış ...','soğuk',['güneşli','uzun','yeşil'],'Kış soğuk bir mevsimdir.'],
  ['Kalem yazmak için, makas ... için','kesmek',['boyamak','silmek','çizmek'],'Makasla keseriz.'],
  ['İnek süt verir, arı ... yapar','bal',['yumurta','yün','peynir'],'Arılar bal yapar.'],
  ['Ayakkabı ayağa, eldiven ...','ele',['başa','boyuna','kulağa'],'Eldiven ellere giyilir.'],
  ['Hangisi diğerlerinden farklı? elma, armut, muz, havuç','havuç',['elma','armut','muz'],'Havuç bir sebze, diğerleri meyve.'],
  ['Hangisi diğerlerinden farklı? kedi, köpek, serçe, tavşan','serçe',['kedi','köpek','tavşan'],'Serçe bir kuştur, diğerleri 4 ayaklı.'],
  ['Hangisi diğerlerinden farklı? kırmızı, mavi, sarı, masa','masa',['kırmızı','mavi','sarı'],'Masa bir eşya, diğerleri renk.'],
  ['Bebek → çocuk → genç → ...','yetişkin',['bebek','okul','oyuncak'],'İnsanlar büyüdükçe bu sırayla değişir.']]}];

/* ---------- TÜRKÇE ---------- */
const ALF='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ',SESLI='AEIİOÖUÜ';
const HECE=[['el',1],['göz',1],['kuş',1],['ev',1],['kalem',2],['kitap',2],['bebek',2],['çiçek',2],['okul',2],['anne',2],['boyama',3],['kelebek',3],['oyuncak',3],['hediye',3],['karpuz',2],['papatya',3],['dondurma',3],['bilgisayar',4],['ayakkabı',4],['penguen',2],['öğretmen',3],['kurabiye',4],['ananas',3],['salıncak',3]];
const HP={'kalem':'ka-lem','kitap':'ki-tap','bebek':'be-bek','çiçek':'çi-çek','okul':'o-kul','anne':'an-ne','boyama':'bo-ya-ma','kelebek':'ke-le-bek','oyuncak':'o-yun-cak','hediye':'he-di-ye','karpuz':'kar-puz','papatya':'pa-pat-ya','dondurma':'don-dur-ma','bilgisayar':'bil-gi-sa-yar','ayakkabı':'a-yak-ka-bı','penguen':'pen-gu-en','öğretmen':'öğ-ret-men','kurabiye':'ku-ra-bi-ye','ananas':'a-na-nas','salıncak':'sa-lın-cak'};
const TUR=[
{id:'t_alf',n:'Alfabe Sırası',th:'Harfler',learn:['Alfabemizde <b>29 harf</b> var: A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z'],
 gen(){const i=R(0,27),L=ALF[i];if(Math.random()<.5)return Q(`Alfabede <b class="big">${L}</b> harfinden <b>sonra</b> hangi harf gelir?`,ALF[i+1],[ALF[(i+2)%29],ALF[Math.max(0,i-1)]===L?ALF[i+3]:ALF[Math.max(0,i-1)],ALF[(i+5)%29]],`... ${L}, ${ALF[i+1]}, ${ALF[(i+2)%29]} ...`);
  const j=R(1,28);return Q(`Alfabede <b class="big">${ALF[j]}</b> harfinden <b>önce</b> hangi harf gelir?`,ALF[j-1],[ALF[(j+1)%29],ALF[(j+3)%29],ALF[(j+6)%29],ALF[(j+9)%29]],`... ${ALF[j-1]}, ${ALF[j]} ...`)}},
{id:'t_ses',n:'Sesli ve Sessiz Harfler',th:'Harfler',learn:['Türkçede <b>8 sesli harf</b> var: <b>a, e, ı, i, o, ö, u, ü</b>','Diğer 21 harf <b>sessiz harftir</b>: b, c, ç, d, f, g...'],
 gen(){const v=pickR(SESLI),cs=shuf([...ALF].filter(x=>!SESLI.includes(x))).slice(0,3);if(Math.random()<.6)return Q('Hangisi <b>sesli</b> harftir?',v,cs,`Sesli harfler: A E I İ O Ö U Ü. ${v} sesli harftir.`);
  const c=cs[0],vs=shuf([...SESLI]).slice(0,3);return Q('Hangisi <b>sessiz</b> harftir?',c,vs,`${c} sessiz harftir. Sesliler: A E I İ O Ö U Ü.`)}},
{id:'t_hece',n:'Heceler',th:'Kelimeler',learn:['Kelimeleri söylerken ağzımız kaç kez açılırsa o kadar <b>hece</b> vardır.','Her hecede <b>bir sesli harf</b> olur: ki-tap (2 hece), ke-le-bek (3 hece).'],
 gen(){const [w,n]=pickR(HECE);return Q(`"<b class="big">${w}</b>" kelimesi kaç hecelidir?`,n,[1,2,3,4,5].filter(x=>x!==n),`${HP[w]||w}: ${n} hece. Sesli harfleri say!`)}},
{id:'t_anlam',n:'Eş ve Zıt Anlam',th:'Kelimeler',learn:['<b>Eş anlamlı</b>: aynı anlama gelen kelimeler → kırmızı–al, siyah–kara.','<b>Zıt anlamlı</b>: karşıt anlama gelen kelimeler → büyük–küçük, sıcak–soğuk.'],
 qs:[['"Büyük" kelimesinin zıt anlamlısı hangisi?','küçük',['kocaman','uzun','geniş'],'Büyük ↔ küçük'],['"Sıcak" kelimesinin zıt anlamlısı hangisi?','soğuk',['ılık','güneşli','yaz'],'Sıcak ↔ soğuk'],
  ['"Mutlu" kelimesinin zıt anlamlısı hangisi?','üzgün',['neşeli','sevinçli','gülen'],'Mutlu ↔ üzgün'],['"Kara" kelimesinin eş anlamlısı hangisi?','siyah',['beyaz','mavi','kırmızı'],'Kara = siyah'],
  ['"Hediye" kelimesinin eş anlamlısı hangisi?','armağan',['paket','kurdele','doğum günü'],'Hediye = armağan'],['"Açık" kelimesinin zıt anlamlısı hangisi?','kapalı',['geniş','aydınlık','büyük'],'Açık ↔ kapalı'],
  ['"Yaşlı" kelimesinin eş anlamlısı hangisi?','ihtiyar',['genç','bebek','çocuk'],'Yaşlı = ihtiyar'],['"Hızlı" kelimesinin zıt anlamlısı hangisi?','yavaş',['çabuk','koşan','seri'],'Hızlı ↔ yavaş'],
  ['"Okul" kelimesinin eş anlamlısı hangisi?','mektep',['sınıf','öğretmen','defter'],'Okul = mektep'],['"Gece" kelimesinin zıt anlamlısı hangisi?','gündüz',['karanlık','ay','yıldız'],'Gece ↔ gündüz']]},
{id:'t_yaz',n:'Büyük Harf ve Noktalama',th:'Yazım',learn:['Cümleye <b>büyük harfle</b> başlarız. İnsan, şehir ve ülke adları büyük harfle yazılır: Asel, Ankara, Türkiye.','Cümle bitince <b>nokta (.)</b>, soru sorunca <b>soru işareti (?)</b> koyarız.'],
 qs:[['Hangisi doğru yazılmış?','Asel resim yaptı.',['asel resim yaptı.','Asel Resim yaptı.','asel Resim yaptı'],'Cümle büyük harfle başlar, isimler büyük harfle yazılır, sonuna nokta konur.'],
  ['"Bugün okula gidecek misin" cümlesinin sonuna ne konur?','?',['.','!',','],'Soru soran cümlenin sonuna soru işareti (?) konur.'],
  ['"Kediyi çok seviyorum" cümlesinin sonuna ne konur?','.',['?',',',':'],'Bildiren cümlenin sonuna nokta konur.'],
  ['Hangisi büyük harfle başlamalı?','izmir',['masa','kalem','çiçek'],'Şehir adları özel isimdir: İzmir.'],
  ['Hangisi büyük harfle başlamalı?','erva',['elma','ekmek','etek'],'İnsan adları özel isimdir: Erva.'],
  ['Hangisi doğru yazılmış?','Ankara\'ya gittik.',['ankara\'ya gittik.','Ankaraya gittik','ankaraya Gittik.'],'Ankara özel isim: büyük harf, ekler kesme işaretiyle ayrılır, sonuna nokta.']]},
{id:'t_oku',n:'Okuduğunu Anlama',th:'Okuma',learn:['Metni dikkatlice oku. Sorunun cevabını metnin içinde ara.'],
 qs:[['<div class="txt">Asel annesine bir hediye hazırladı. Kutuyu pembe kâğıtla sardı ve üstüne mor bir kurdele bağladı. Annesi hediyeyi görünce çok sevindi.</div>Asel kutuyu hangi renk kâğıtla sardı?','pembe',['mor','mavi','sarı'],'"Kutuyu pembe kâğıtla sardı" yazıyor.'],
  ['<div class="txt">Asel annesine bir hediye hazırladı. Kutuyu pembe kâğıtla sardı ve üstüne mor bir kurdele bağladı. Annesi hediyeyi görünce çok sevindi.</div>Hediye kimin içindi?','annesi',['babası','öğretmeni','arkadaşı'],'"Asel annesine bir hediye hazırladı" yazıyor.'],
  ['<div class="txt">Küçük kedi Pamuk, bahçede bir kelebek gördü. Onu yakalamak için zıpladı ama kelebek uçup gitti. Pamuk biraz şaşırdı, sonra güneşte uyudu.</div>Kedinin adı ne?','Pamuk',['Kelebek','Boncuk','Tekir'],'"Küçük kedi Pamuk" yazıyor.'],
  ['<div class="txt">Küçük kedi Pamuk, bahçede bir kelebek gördü. Onu yakalamak için zıpladı ama kelebek uçup gitti. Pamuk biraz şaşırdı, sonra güneşte uyudu.</div>Pamuk en sonunda ne yaptı?','güneşte uyudu',['kelebeği yakaladı','eve girdi','süt içti'],'Metnin sonunda "güneşte uyudu" yazıyor.'],
  ['<div class="txt">Ali sabah erkenden kalktı. Dişlerini fırçaladı, kahvaltısını yaptı ve çantasını alıp okula gitti.</div>Ali kahvaltıdan önce ne yaptı?','dişlerini fırçaladı',['okula gitti','çantasını aldı','uyudu'],'Sıra: kalktı → dişlerini fırçaladı → kahvaltı.']]}];

/* ---------- HAYAT BİLGİSİ ---------- */
const HAY=[
{id:'h_okul',n:'Okulumuzda Hayat',th:'1. Ünite',learn:['Okulda kurallara uyarız: söz almak için <b>parmak kaldırırız</b>, sırayla konuşuruz, arkadaşlarımıza nazik davranırız.'],
 qs:[['Derste konuşmak istediğimizde ne yaparız?','Parmak kaldırırız',['Bağırırız','Ayağa kalkıp konuşuruz','Arkadaşımıza fısıldarız'],'Söz almak için parmak kaldırırız.'],
  ['Arkadaşımız bir şey ödünç verdiğinde ne deriz?','Teşekkür ederim',['Hoşça kal','Günaydın','Afiyet olsun'],'Bize yardım edene teşekkür ederiz.'],
  ['Teneffüste düşen bir arkadaşımızı görünce ne yaparız?','Yardım eder, öğretmene haber veririz',['Güleriz','Görmezden geliriz','Oyuna devam ederiz'],'Arkadaşlarımıza yardım ederiz.'],
  ['Okul eşyalarımızı nasıl kullanırız?','Özenli ve temiz',['Yırtarak','Karalayarak','Kaybederek'],'Eşyalarımızı korur, özenle kullanırız.']]},
{id:'h_saglik',n:'Sağlıklı Hayat',th:'2. Ünite',learn:['Sağlıklı olmak için <b>dengeli beslenir</b>, ellerimizi yıkar, dişlerimizi fırçalar ve erken uyuruz.','Dişler <b>günde 2 kez</b> fırçalanır: sabah kahvaltıdan sonra ve gece yatmadan önce.'],
 qs:[['Dişlerimizi günde en az kaç kez fırçalarız?','2',['1','5','Hiç'],'Sabah ve akşam, günde 2 kez.'],
  ['Yemekten önce ne yapmalıyız?','Ellerimizi yıkamalıyız',['Televizyon izlemeliyiz','Koşmalıyız','Uyumalıyız'],'Mikroplardan korunmak için yemekten önce ellerimizi yıkarız.'],
  ['Hangisi sağlıklı bir ara öğündür?','Meyve',['Cips','Gazlı içecek','Şeker'],'Meyve vücudumuza vitamin verir.'],
  ['Hasta olduğumuzda ilacı kim verir?','Doktorun önerdiği şekilde annemiz babamız',['Kendimiz istediğimiz kadar alırız','Arkadaşımız','Hiç kimse'],'İlaçları kendi başımıza almayız.']]},
{id:'h_guv',n:'Güvenli Hayat',th:'3. Ünite',learn:['Karşıdan karşıya <b>yaya geçidinden</b>, yeşil ışıkta, sağa sola bakarak geçeriz.','Acil durumlarda <b>112</b>\'yi ararız.','Depremde <b>çök, kapan, tutun</b>!'],
 qs:[['Acil durumda hangi numarayı ararız?','112',['100','555','123'],'Türkiye\'de acil çağrı numarası 112\'dir.'],
  ['Trafik ışığında yayalar için hangi ışıkta geçeriz?','Yeşil',['Kırmızı','Sarı','Mavi'],'Yayalar yeşil ışıkta, sağa sola bakarak geçer.'],
  ['Deprem anında ne yaparız?','Çök, kapan, tutun',['Pencereye koşarız','Merdivenden koşarak ineriz','Asansöre bineriz'],'Sağlam bir eşyanın yanında çök, kapan, tutun.'],
  ['Tanımadığımız biri bizi arabasına çağırırsa ne yaparız?','Gitmeyiz, hemen bir büyüğümüze söyleriz',['Bineriz','Şeker isteriz','Adresimizi söyleriz'],'Tanımadığımız kişilerle hiçbir yere gitmeyiz.']]},
{id:'h_ulke',n:'Ülkemizde Hayat',th:'5. Ünite',learn:['Ülkemizin adı <b>Türkiye</b>, başkentimiz <b>Ankara</b>dır.','Bayrağımız <b>kırmızı-beyaz</b>dır, üzerinde ay ve yıldız vardır. Milli marşımız <b>İstiklal Marşı</b>\'dır.','Cumhuriyetimizin kurucusu <b>Mustafa Kemal Atatürk</b>\'tür.'],
 qs:[['Ülkemizin başkenti neresidir?','Ankara',['İstanbul','İzmir','Bursa'],'Başkentimiz Ankara.'],
  ['Bayrağımızın renkleri nelerdir?','Kırmızı ve beyaz',['Mavi ve beyaz','Yeşil ve sarı','Kırmızı ve sarı'],'Ay yıldızlı bayrağımız kırmızı ve beyazdır.'],
  ['Milli marşımızın adı nedir?','İstiklal Marşı',['Onuncu Yıl Marşı','Gençlik Marşı','İzmir Marşı'],'Milli marşımız İstiklal Marşı\'dır.'],
  ['Cumhuriyetimizin kurucusu kimdir?','Mustafa Kemal Atatürk',['Fatih Sultan Mehmet','Mimar Sinan','Kanuni'],'Türkiye Cumhuriyeti\'ni Mustafa Kemal Atatürk kurdu.'],
  ['23 Nisan hangi bayramdır?','Ulusal Egemenlik ve Çocuk Bayramı',['Cumhuriyet Bayramı','Zafer Bayramı','Gençlik ve Spor Bayramı'],'23 Nisan, Atatürk\'ün çocuklara armağan ettiği bayramdır.']]},
{id:'h_doga',n:'Doğada Hayat',th:'6. Ünite',learn:['Bir yılda <b>4 mevsim</b> vardır: ilkbahar, yaz, sonbahar, kış.','Doğayı korumak için çöpleri yere atmayız, suyu ve elektriği <b>tasarruflu</b> kullanırız.'],
 qs:[['Bir yılda kaç mevsim vardır?','4',['2','3','12'],'İlkbahar, yaz, sonbahar, kış.'],
  ['Yaprakların sararıp döküldüğü mevsim hangisidir?','Sonbahar',['İlkbahar','Yaz','Kış'],'Sonbaharda yapraklar sararır ve dökülür.'],
  ['Dişlerimizi fırçalarken musluğu ne yaparız?','Kapatırız',['Açık bırakırız','Daha çok açarız','Kırarız'],'Suyu boşa harcamayız.'],
  ['Boş plastik şişeyi nereye atarız?','Geri dönüşüm kutusuna',['Yere','Denize','Bahçeye'],'Plastikler geri dönüşüm kutusuna atılır.']]}];

/* ---------- İNGİLİZCE (dinle ve seç) ---------- */
const ECOL=[['red','#e5484d'],['blue','#4a90e2'],['yellow','#f6c344'],['green','#4fb36b'],['pink','#ef6fa0'],['purple','#8e6bbf'],['orange','#f28c38'],['black','#2b2b2b'],['white','#ffffff']];
const ENUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const EANI=[['cat','kedi'],['dog','köpek'],['bird','kuş'],['fish','balık'],['rabbit','tavşan'],['horse','at'],['cow','inek'],['duck','ördek']];
const EFRU=[['apple','elma'],['banana','muz'],['orange','portakal'],['strawberry','çilek'],['grapes','üzüm'],['lemon','limon']];
const sw=c=>`<svg class="shp" viewBox="0 0 80 80" width="64" height="64"><circle cx="40" cy="40" r="32" fill="${c}" stroke="#3a2a4a" stroke-width="3"/></svg>`;
const ING=[
{id:'i_renk',n:'Colors (Renkler)',th:'Dinle ve seç',learn:['Renklerin İngilizcesini öğrenelim! Her renge dokun ve dinle.'],voc:ECOL.map(c=>[c[0],c[1]]),
 gen(){const [en,c]=pickR(ECOL);return Object.assign(Q('Dinle ve doğru rengi seç.',sw(c),shuf(ECOL.filter(x=>x[0]!==en)).map(x=>sw(x[1])),`${en} = ${{red:'kırmızı',blue:'mavi',yellow:'sarı',green:'yeşil',pink:'pembe',purple:'mor',orange:'turuncu',black:'siyah',white:'beyaz'}[en]}`),{say:en,auto:1})}},
{id:'i_say',n:'Numbers (Sayılar)',th:'Dinle ve seç',learn:['1\'den 10\'a kadar sayalım: one, two, three, four, five, six, seven, eight, nine, ten.'],voc:ENUM.slice(1).map((w,i)=>[w,String(i+1)]),
 gen(){const n=R(1,10);return Object.assign(Q('Dinle ve doğru sayıyı seç.',`<b class="num">${n}</b>`,shuf([...Array(10)].map((_,i)=>i+1).filter(x=>x!==n)).map(x=>`<b class="num">${x}</b>`),`${ENUM[n]} = ${n}`),{say:ENUM[n],auto:1})}},
{id:'i_hay',n:'Animals (Hayvanlar)',th:'Dinle ve seç',learn:['Hayvanların İngilizcesi: cat (kedi), dog (köpek), bird (kuş), fish (balık), rabbit (tavşan)...'],voc:EANI,
 gen(){const [en,tr]=pickR(EANI);return Object.assign(Q('Dinle: Bu hangi hayvan?',tr,shuf(EANI.filter(x=>x[0]!==en)).map(x=>x[1]),`${en} = ${tr}`),{say:en,auto:1})}},
{id:'i_mey',n:'Fruits (Meyveler)',th:'Dinle ve seç',learn:['Meyvelerin İngilizcesi: apple (elma), banana (muz), orange (portakal), strawberry (çilek)...'],voc:EFRU,
 gen(){const [en,tr]=pickR(EFRU);return Object.assign(Q('Dinle: Bu hangi meyve?',tr,shuf(EFRU.filter(x=>x[0]!==en)).map(x=>x[1]),`${en} = ${tr}`),{say:en,auto:1})}},
{id:'i_sel',n:'Hello! (Selamlaşma)',th:'Konuşma',learn:['Hello = Merhaba, Good morning = Günaydın, Goodbye = Hoşça kal, Thank you = Teşekkürler, How are you? = Nasılsın?'],voc:[['Hello','Merhaba'],['Good morning','Günaydın'],['Goodbye','Hoşça kal'],['Thank you','Teşekkürler'],['I\'m fine','İyiyim']],
 qs:[['"Hello" ne demek?','Merhaba',['Hoşça kal','Teşekkürler','Günaydın'],'Hello = Merhaba'],['"Goodbye" ne demek?','Hoşça kal',['Merhaba','İyi geceler','Lütfen'],'Goodbye = Hoşça kal'],
  ['"Thank you" ne demek?','Teşekkürler',['Merhaba','Özür dilerim','Nasılsın'],'Thank you = Teşekkürler'],['"Good morning" ne demek?','Günaydın',['İyi geceler','Hoşça kal','Merhaba'],'Good morning = Günaydın'],
  ['"How are you?" sorusuna ne cevap verilir?','I\'m fine, thank you.',['Goodbye.','My name is Asel.','Seven.'],'Nasılsın? → İyiyim, teşekkürler.'],['"What\'s your name?" sorusuna ne cevap verilir?','My name is Asel.',['I\'m fine.','Hello.','Red.'],'Adın ne? → Benim adım Asel.']]}];

const SUBJ={
 zeka:{n:'Düşünme Oyunları',c:'#8e6bbf',topics:ZEKA},
 mat:{n:'Matematik',c:'#4a90e2',topics:MAT},
 tur:{n:'Türkçe',c:'#ef6fa0',topics:TUR},
 hay:{n:'Hayat Bilgisi',c:'#4fb36b',topics:HAY},
 ing:{n:'İngilizce',c:'#f28c38',topics:ING}};
for(const k in SUBJ)for(const t of SUBJ[k].topics)if(t.qs)t.qs=t.qs.map((x,i)=>({...Q(x[0],x[1],x[2],x[3]),id:t.id+'_'+i}));
