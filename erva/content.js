/* Erva Akademi — ders içerikleri (MEB 5. sınıf, Türkiye Yüzyılı Maarif Modeli temalarına göre) */
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pickR=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=n=>n.toLocaleString('tr-TR');
const frac=(k,n)=>`<span class="fr"><b>${k}</b><i>${n}</i></span>`;
/* doğru cevap + yanlışlar -> {ch,a} ; benzersiz yap */
function mc(ok,wrongs,f=x=>String(x)){const seen=new Set([f(ok)]),w=[];for(const x of wrongs){const s=f(x);if(!seen.has(s)&&w.length<3){seen.add(s);w.push(s)}}
  let k=1;while(w.length<3){const x=typeof ok==='number'?ok+k*(k%2?1:-1)*(Math.abs(ok)>50?10:1):null;k++;if(x===null)break;const s=f(x);if(!seen.has(s)&&!(x<0)){seen.add(s);w.push(s)}}
  const ch=shuf([f(ok),...w]);return{ch,a:ch.indexOf(f(ok))}}
const Q=(q,ok,wr,ex,f)=>({q,...mc(ok,wr,f),ex});
/* Türkçe sayı okuma */
const BIR=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'],ON=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'];
const uc=n=>{const y=Math.floor(n/100),o=Math.floor(n%100/10),b=n%10;return[y?(y>1?BIR[y]+' ':'')+'yüz':'',ON[o],BIR[b]].filter(Boolean).join(' ')};
const yaz=n=>{if(!n)return'sıfır';const m=Math.floor(n/1e6),k=Math.floor(n%1e6/1000),r=n%1000,p=[];if(m)p.push(uc(m)+' milyon');if(k)p.push(k===1?'bin':uc(k)+' bin');if(r)p.push(uc(r));return p.join(' ')};
const BAS=['birler','onlar','yüzler','binler','on binler','yüz binler','milyonlar'];

/* ---------- SVG yardımcıları ---------- */
function pieSvg(k,n){let s='';for(let i=0;i<n;i++){const a0=i/n*2*Math.PI-Math.PI/2,a1=(i+1)/n*2*Math.PI-Math.PI/2,r=70;
  s+=`<path d="M80 80L${80+r*Math.cos(a0)} ${80+r*Math.sin(a0)}A${r} ${r} 0 ${n===1?1:0} 1 ${80+r*Math.cos(a1)} ${80+r*Math.sin(a1)}Z" fill="${i<k?'#e8664f':'#fff'}" stroke="#1f2a33" stroke-width="3"/>`}
  return `<svg class="qsvg" viewBox="0 0 160 160" width="150">${s}</svg>`}
function barSvg(k,n){const w=280/n;let s='';for(let i=0;i<n;i++)s+=`<rect x="${10+i*w}" y="10" width="${w}" height="60" fill="${i<k?'#2b6f77':'#fff'}" stroke="#1f2a33" stroke-width="3"/>`;return `<svg class="qsvg" viewBox="0 0 300 80" width="300">${s}</svg>`}
function angleSvg(x){const r=110,a=x*Math.PI/180;return `<svg class="qsvg" viewBox="0 0 300 160" width="280"><line x1="150" y1="140" x2="${150+r*1.2}" y2="140" stroke="#1f2a33" stroke-width="4" stroke-linecap="round"/><line x1="150" y1="140" x2="${150+r*1.2*Math.cos(a)}" y2="${140-r*1.2*Math.sin(a)}" stroke="#1f2a33" stroke-width="4" stroke-linecap="round"/><path d="M${150+40} 140A40 40 0 0 0 ${150+40*Math.cos(a)} ${140-40*Math.sin(a)}" fill="none" stroke="#e8664f" stroke-width="3"/>${x===90?'':`<text x="${150+60*Math.cos(a/2)}" y="${140-60*Math.sin(a/2)+6}" font-size="20" font-weight="800" fill="#e8664f" text-anchor="middle">${x}°</text>`}${x===90?'<rect x="150" y="116" width="24" height="24" fill="none" stroke="#e8664f" stroke-width="3"/>':''}</svg>`}
function rectSvg(a,b,lab=true){const W=Math.min(240,a*18),H=Math.min(130,b*18);return `<svg class="qsvg" viewBox="0 0 320 190" width="300"><rect x="${160-W/2}" y="${95-H/2}" width="${W}" height="${H}" fill="#e3f0ef" stroke="#2b6f77" stroke-width="4"/><text x="160" y="${95-H/2-10}" text-anchor="middle" font-size="18" font-weight="800">${a} cm</text><text x="${160+W/2+8}" y="100" font-size="18" font-weight="800">${b} cm</text></svg>`}
function chartSvg(L,V){const mx=Math.max(...V),W=360,H=200,bw=56;let s=`<line x1="50" y1="20" x2="50" y2="${H}" stroke="#1f2a33" stroke-width="2"/><line x1="50" y1="${H}" x2="${W}" y2="${H}" stroke="#1f2a33" stroke-width="2"/>`;
  for(let v=0;v<=mx;v+=2){const y=H-v/mx*170;s+=`<line x1="46" y1="${y}" x2="${W}" y2="${y}" stroke="#e6dccb"/><text x="40" y="${y+5}" font-size="13" text-anchor="end">${v}</text>`}
  V.forEach((v,i)=>{const h=v/mx*170,x=70+i*(bw+22);s+=`<rect x="${x}" y="${H-h}" width="${bw}" height="${h}" fill="${['#2b6f77','#e8664f','#f2b632','#7b5ea7'][i]}"/><text x="${x+bw/2}" y="${H+20}" font-size="15" text-anchor="middle" font-weight="700">${L[i]}</text>`});
  return `<svg class="qsvg" viewBox="0 0 380 230" width="360">${s}</svg>`}

/* ---------- MATEMATİK (soru üreteçleri) ---------- */
const MAT=[
{id:'m_bas',n:'Basamak ve Basamak Değeri',th:'Sayılar ve Nicelikler',learn:['Bir sayıdaki her rakamın bulunduğu yere <b>basamak</b> denir: birler, onlar, yüzler, binler, on binler, yüz binler, milyonlar...','Rakamın <b>basamak değeri</b> = rakam × bulunduğu basamağın değeri.<br>Örnek: 3.<u>5</u>42.106 sayısında 5 yüz binler basamağındadır, basamak değeri 5 × 100.000 = <b>500.000</b>.'],
 gen(){const d=shuf([1,2,3,4,5,6,7,8,9,0]);if(d[0]===0)d.push(d.shift());const ds=d.slice(0,7),n=+ds.join('');let p;do{p=R(0,6)}while(ds[6-p]===0);const dig=ds[6-p],v=dig*10**p;
  if(Math.random()<.5)return Q(`<b>${fmt(n)}</b> sayısında <b>${dig}</b> rakamının basamak değeri kaçtır?`,v,[dig*10**(p+1),p?dig*10**(p-1):dig*10,dig*10**(p+2)].concat(p?[]:[dig*100]),`${dig} rakamı ${BAS[p]} basamağındadır. Basamak değeri ${dig} × ${fmt(10**p)} = ${fmt(v)}.`,fmt);
  return Q(`<b>${fmt(n)}</b> sayısında <b>${dig}</b> rakamı hangi basamaktadır?`,BAS[p],shuf(BAS.filter(b=>b!==BAS[p])),`Sağdan sola basamaklar: birler, onlar, yüzler, binler, on binler, yüz binler, milyonlar. ${dig} rakamı ${BAS[p]} basamağında.`)}},
{id:'m_oku',n:'Sayıları Okuma ve Yazma',th:'Sayılar ve Nicelikler',learn:['Büyük sayıları okurken sağdan başlayarak üçerli bölükler ayrılır: <b>3.405.020</b> → üç milyon / dört yüz beş bin / yirmi.','Bölükte hiç rakam yoksa o bölük okunmaz ama yazarken yerine 0 konur. Örnek: "iki milyon yetmiş" = 2.000.070.'],
 gen(){const n=R(1,9)*1e6+R(0,9)*1e5+(Math.random()<.4?0:R(0,9))*1e4+R(0,9)*1e3+(Math.random()<.4?0:R(1,9))*100+R(0,99);
  const vs=[];for(let i=0;i<6;i++){const p=R(0,6),dg=Math.floor(n/10**p)%10;let nd=(dg+R(1,9))%10;if(p===6&&!nd)nd=1;vs.push(n+(nd-dg)*10**p)}
  if(Math.random()<.5)return Q(`"<b>${yaz(n)}</b>" sayısı rakamla nasıl yazılır?`,n,vs,`Sayıyı bölüklere ayırarak yazarız: ${fmt(n)}.`,fmt);
  return Q(`<b>${fmt(n)}</b> sayısının okunuşu hangisidir?`,yaz(n),vs.map(yaz),`Üçerli bölüklere ayırıp okuruz: ${yaz(n)}.`)}},
{id:'m_kar',n:'Sayıları Karşılaştırma',th:'Sayılar ve Nicelikler',learn:['Basamak sayısı fazla olan sayı daha büyüktür.','Basamak sayıları eşitse <b>en soldaki</b> basamaktan başlayarak karşılaştırırız. İlk farklı rakamı büyük olan sayı büyüktür.'],
 gen(){const b=R(2,9)*1e5+R(0,9)*1e4,ns=new Set();while(ns.size<4)ns.add(b+R(0,9)*1e3+R(0,9)*100+R(0,99));const a=[...ns],big=Math.random()<.5,ok=big?Math.max(...a):Math.min(...a);
  return Q(`Aşağıdaki sayılardan <b>en ${big?'büyüğü':'küçüğü'}</b> hangisidir?`,ok,a.filter(x=>x!==ok),`Soldan başlayıp basamakları tek tek karşılaştırırız. En ${big?'büyük':'küçük'} sayı ${fmt(ok)}.`,fmt)}},
{id:'m_yuv',n:'Yuvarlama',th:'Sayılar ve Nicelikler',learn:['Bir sayıyı en yakın <b>onluğa</b> yuvarlarken birler basamağına, <b>yüzlüğe</b> yuvarlarken onlar basamağına, <b>binliğe</b> yuvarlarken yüzler basamağına bakarız.','Bakılan rakam <b>5 veya daha büyükse</b> yukarı, <b>5\'ten küçükse</b> aşağı yuvarlarız. Örnek: 4.682 → en yakın yüzlük 4.700.'],
 gen(){const n=R(1000,99999),u=pickR([10,100,1000]),ok=Math.round(n/u)*u,fl=Math.floor(n/u)*u,ce=Math.ceil(n/u)*u,nm={10:'onluğa',100:'yüzlüğe',1000:'binliğe'}[u],bk={10:'birler',100:'onlar',1000:'yüzler'}[u];
  return Q(`<b>${fmt(n)}</b> sayısını <b>en yakın ${nm}</b> yuvarlarsak hangi sayıyı elde ederiz?`,ok,[ok===fl?ce:fl,ok+u,ok-u,n],`En yakın ${nm} yuvarlarken ${bk} basamağına bakarız. Bu basamaktaki rakam ${Math.floor(n%u/(u/10))}: ${Math.floor(n%u/(u/10))>=5?'5 veya büyük olduğu için yukarı':'5\'ten küçük olduğu için aşağı'} yuvarlanır. Sonuç: ${fmt(ok)}.`,fmt)}},
{id:'m_top',n:'Toplama ve Çıkarma Problemleri',th:'Sayılar ve Nicelikler',learn:['Problemi okurken <b>ne verildiğini</b> ve <b>ne sorulduğunu</b> ayır.','"Toplam, hepsi, daha geldi, eklendi" → genelde <b>toplama</b>. "Kaldı, fark, kaç fazla, harcadı" → genelde <b>çıkarma</b>.','Sonucu tahmin et: sayıları yuvarlayıp kabaca hesapla, bulduğun cevap tahmine yakın mı kontrol et.'],
 gen(){const T=[
  ()=>{const a=R(1200,6000),b=R(300,2500);return[`Erva'nın kumbarasında ${a} TL vardı. Bayramda ${b} TL harçlık aldı. Kumbarasında kaç TL oldu?`,a+b,a-b,'toplama']},
  ()=>{const a=R(800,2000),b=R(200,a-100);return[`Bir okulda ${a} öğrenci var. Bunların ${b} tanesi kız öğrencidir. Okulda kaç erkek öğrenci vardır?`,a-b,a+b,'çıkarma']},
  ()=>{const a=R(250,600),b=R(60,a-40);return[`Bir kitap ${a} sayfadır. Erva kitabın ${b} sayfasını okudu. Okuması gereken kaç sayfa kaldı?`,a-b,a+b,'çıkarma']},
  ()=>{const a=R(1500,5000),b=R(1500,5000);return[`Bir resim sergisini cumartesi ${fmt(a)}, pazar ${fmt(b)} kişi gezdi. İki günde toplam kaç kişi geldi?`,a+b,Math.abs(a-b),'toplama']},
  ()=>{const a=R(3000,9000),b=R(500,2900);return[`Bir mağazada ${fmt(a)} defter vardı. ${fmt(b)} tanesi satıldı. Kaç defter kaldı?`,a-b,a+b,'çıkarma']},
  ()=>{const a=R(2000,6000),b=R(100,1900);return[`Bir şehrin A mahallesinde ${fmt(a)}, B mahallesinde ${fmt(a-b)} kişi yaşıyor. A mahallesinde kaç kişi daha fazla yaşıyor?`,b,a+a-b,'çıkarma']}];
  const [t,ok,w,op]=pickR(T)();return Q(t,ok,[w,ok+10,ok-10,ok+100],`Bu problemde ${op} yapılır. Sonuç: ${fmt(ok)}.`,fmt)}},
{id:'m_carp',n:'Çarpma ve Bölme',th:'Sayılar ve Nicelikler',learn:['Çarpma, aynı sayıyı tekrar tekrar toplamanın kısa yoludur: 4 × 25 = 25 + 25 + 25 + 25 = 100.','Bölme, bir çokluğu <b>eşit</b> paylaştırmaktır. Kontrol: bölüm × bölen = bölünen.','İpucu: 10, 100 ile çarparken sağa 1 veya 2 sıfır eklenir: 37 × 100 = 3.700.'],
 gen(){const v=R(0,3);
  if(v===0){const a=R(12,99),b=R(11,49);return Q(`${a} × ${b} işleminin sonucu kaçtır?`,a*b,[a*b+a,a*b-b,a*(b+1)+1,a*b+10],`${a} × ${b} = ${fmt(a*b)}.`,fmt)}
  if(v===1){const b=R(3,25),q=R(12,99),p=b*q;return Q(`${fmt(p)} ÷ ${b} işleminin sonucu kaçtır?`,q,[q+1,q-1,q+10,q*2],`Kontrol: ${q} × ${b} = ${fmt(p)}, yani bölüm ${q}.`,fmt)}
  if(v===2){const b=R(6,24),a=R(12,45);return Q(`Her kutuda ${b} boya kalemi var. ${a} kutuda toplam kaç boya kalemi vardır?`,a*b,[a+b,a*b+b,a*b-a,a*(b-1)],`Eşit gruplar → çarpma: ${a} × ${b} = ${fmt(a*b)}.`,fmt)}
  const b=R(3,9),q=R(15,60),p=b*q;return Q(`${p} çiçek ${b} vazoya eşit olarak dağıtılırsa her vazoya kaç çiçek düşer?`,q,[p-b,q+b,q+1,q-1],`Eşit paylaştırma → bölme: ${p} ÷ ${b} = ${q}.`,fmt)}},
{id:'m_onc',n:'İşlem Önceliği',th:'İşlemlerle Cebirsel Düşünme',learn:['Sıra: <b>1)</b> Parantez içi <b>2)</b> Çarpma ve bölme (soldan sağa) <b>3)</b> Toplama ve çıkarma (soldan sağa).','Örnek: 6 + 4 × 5 = 6 + 20 = <b>26</b> (Önce çarpma!). Ama (6 + 4) × 5 = 10 × 5 = <b>50</b>.'],
 gen(){const v=R(0,3),a=R(2,20),b=R(2,9),c=R(2,9);
  if(v===0)return Q(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c],`Önce çarpma: ${b} × ${c} = ${b*c}, sonra ${a} + ${b*c} = ${a+b*c}.`);
  if(v===1)return Q(`(${a} + ${b}) × ${c} = ?`,(a+b)*c,[a+b*c,a*b+c,a+b+c],`Önce parantez: ${a} + ${b} = ${a+b}, sonra ${a+b} × ${c} = ${(a+b)*c}.`);
  if(v===2){const x=b*c+R(1,9);return Q(`${x} − ${b} × ${c} = ?`,x-b*c,[(x-b)*c,x-b-c,x+b*c],`Önce çarpma: ${b} × ${c} = ${b*c}, sonra ${x} − ${b*c} = ${x-b*c}.`)}
  const d=b*c,y=a;return Q(`${y} + ${d} ÷ ${c} = ?`,y+b,[Math.round((y+d)/c),y+d-c,y*b],`Önce bölme: ${d} ÷ ${c} = ${b}, sonra ${y} + ${b} = ${y+b}.`)}},
{id:'m_ort',n:'Örüntüler',th:'İşlemlerle Cebirsel Düşünme',learn:['Örüntü, belli bir kurala göre devam eden dizidir.','Kuralı bulmak için ardışık iki terim arasındaki farka bak: 4, 9, 14, 19 → her adımda <b>+5</b>. Sonraki terim 24.'],
 gen(){const d=R(2,15),s=R(1,40),down=Math.random()<.3,t=[0,1,2,3,4].map(i=>down?s+60-i*d:s+i*d),ok=t[4];
  return Q(`Örüntüdeki boşluğa hangi sayı gelmelidir?<br><b class="big">${t.slice(0,4).join(', ')}, ?</b>`,ok,[ok+d,ok-1,ok+1,down?ok-d:ok-d],`Kural: her adımda ${down?'−':'+'}${d}. ${t[3]} ${down?'−':'+'} ${d} = ${ok}.`)}},
{id:'m_kt',n:'Kesirleri Tanıma',th:'Sayılar ve Nicelikler (2)',learn:['Kesir, bir bütünün <b>eş parçalarından</b> kaçının alındığını gösterir.','Alttaki sayı (<b>payda</b>) bütünün kaç eş parçaya bölündüğünü, üstteki sayı (<b>pay</b>) kaç parça alındığını gösterir. '+frac(3,5)+' → 5 parçadan 3\'ü.','Payı 1 olan kesirlere <b>birim kesir</b> denir: '+frac(1,4)+', '+frac(1,7)+' gibi.'],
 gen(){const n=R(3,8),k=R(1,n-1),pie=Math.random()<.5;if(Math.random()<.2){const u=R(2,9);return Q('Aşağıdakilerden hangisi bir <b>birim kesirdir</b>?',frac(1,u),[frac(2,u+1),frac(u,u+2),frac(3,u+3)],'Payı 1 olan kesirler birim kesirdir.')}
  return Q(`Şekilde boyalı kısmı gösteren kesir hangisidir?<br>${pie?pieSvg(k,n):barSvg(k,n)}`,frac(k,n),[frac(n-k,n),frac(k,n+1),frac(n,k),frac(k+1,n)],`Bütün ${n} eş parçaya bölünmüş, ${k} tanesi boyalı: ${k}/${n}.`)}},
{id:'m_kk',n:'Kesirleri Karşılaştırma',th:'Sayılar ve Nicelikler (2)',learn:['<b>Paydaları eşit</b> kesirlerde payı büyük olan büyüktür: '+frac(5,8)+' > '+frac(3,8)+'.','<b>Payları eşit</b> kesirlerde paydası küçük olan büyüktür (parçalar daha büyük!): '+frac(1,3)+' > '+frac(1,6)+'.'],
 gen(){const big=Math.random()<.5;if(Math.random()<.5){const n=R(5,12),ks=shuf([...Array(n-1)].map((_,i)=>i+1)).slice(0,4),ok=big?Math.max(...ks):Math.min(...ks);
   return Q(`Hangisi <b>en ${big?'büyük':'küçük'}</b> kesirdir?`,frac(ok,n),ks.filter(x=>x!==ok).map(x=>frac(x,n)),`Paydalar eşit (${n}). Payı en ${big?'büyük':'küçük'} olan en ${big?'büyük':'küçük'}tür.`)}
  const p=R(1,3),ns=shuf([2,3,4,5,6,7,8,9,10].filter(x=>x>p)).slice(0,4),ok=big?Math.min(...ns):Math.max(...ns);
  return Q(`Hangisi <b>en ${big?'büyük':'küçük'}</b> kesirdir?`,frac(p,ok),ns.filter(x=>x!==ok).map(x=>frac(p,x)),`Paylar eşit (${p}). Paydası en ${big?'küçük':'büyük'} olan kesir en ${big?'büyük':'küçük'}tür.`)}},
{id:'m_kto',n:'Kesirlerle Toplama ve Çıkarma',th:'Sayılar ve Nicelikler (2)',learn:['Paydaları eşit kesirlerde <b>paylar toplanır veya çıkarılır</b>, payda aynen yazılır.',frac(2,7)+' + '+frac(3,7)+' = '+frac(5,7)+' &nbsp;&nbsp; '+frac(6,9)+' − '+frac(2,9)+' = '+frac(4,9),'Dikkat: paydalar toplanmaz!'],
 gen(){const n=R(5,12),a=R(1,n-2),b=R(1,n-a-1),add=Math.random()<.5;
  if(add)return Q(`${frac(a,n)} + ${frac(b,n)} = ?`,frac(a+b,n),[frac(a+b,n+n),frac(a+b+1,n),frac(a*b,n),frac(Math.max(1,a+b-1),n),frac(a+b,n+1)],`Paydalar eşit: paylar toplanır, ${a} + ${b} = ${a+b}. Sonuç ${a+b}/${n}.`);
  const x=a+b;return Q(`${frac(x,n)} − ${frac(b,n)} = ?`,frac(a,n),[frac(a,2*n),frac(x+b,n),frac(a+1,n),frac(Math.max(1,a-1),n),frac(a,n-1)],`Paydalar eşit: paylar çıkarılır, ${x} − ${b} = ${a}. Sonuç ${a}/${n}.`)}},
{id:'m_kc',n:'Bir Çokluğun Kesrini Bulma',th:'Sayılar ve Nicelikler (2)',learn:['Bir çokluğun kesrini bulmak için çokluk <b>paydaya bölünür</b>, çıkan sonuç <b>payla çarpılır</b>.','Örnek: 24\'ün '+frac(3,4)+'\'ü → 24 ÷ 4 = 6, 6 × 3 = <b>18</b>.'],
 gen(){const n=R(2,8),k=R(1,n-1),T=n*R(2,12),ok=T/n*k;
  if(Math.random()<.5)return Q(`<b>${T}</b> sayısının ${frac(k,n)} kadarı kaçtır?`,ok,[T/n,T-ok,ok+k,T*k],`${T} ÷ ${n} = ${T/n}, ${T/n} × ${k} = ${ok}.`);
  return Q(`${T} öğrencilik bir sınıfın ${frac(k,n)} kadarı resim kulübüne katılıyor. Kaç öğrenci resim kulübündedir?`,ok,[T/n,T-ok,ok+1,ok*2],`${T} ÷ ${n} = ${T/n}, ${T/n} × ${k} = ${ok}.`)}},
{id:'m_aci',n:'Açılar',th:'Geometrik Şekiller',learn:['<b>Dar açı</b>: 90°\'den küçük. <b>Dik açı</b>: tam 90° (köşede küçük kare işareti olur). <b>Geniş açı</b>: 90° ile 180° arası. <b>Doğru açı</b>: 180°.','Açıyı ölçmek için <b>iletki</b> kullanılır.'],
 gen(){const tp=R(0,3),x=[R(15,80),90,R(100,170),180][tp],nm=['Dar açı','Dik açı','Geniş açı','Doğru açı'];
  if(Math.random()<.25)return Q('Açıları ölçmek için hangi araç kullanılır?','İletki',['Cetvel','Pergel','Gönye ile terazi'],'Açılar iletki ile ölçülür.');
  return Q(`Ölçüsü <b>${x}°</b> olan açı hangi açı türüdür?${x<180?'<br>'+angleSvg(x):''}`,nm[tp],nm.filter((_,i)=>i!==tp),`${x}° → ${nm[tp]}. (Dar < 90°, dik = 90°, geniş 90°–180°, doğru = 180°)`)}},
{id:'m_sek',n:'Üçgen ve Dörtgenler',th:'Geometrik Şekiller',learn:['<b>Üçgen</b>: 3 kenar, 3 köşe, 3 açı. <b>Dörtgen</b>: 4 kenar, 4 köşe, 4 açı.','<b>Kare</b>: 4 kenarı eşit, 4 açısı dik. <b>Dikdörtgen</b>: karşılıklı kenarları eşit, 4 açısı dik.','Kenar uzunluklarına göre üçgenler: hepsi eşitse <b>eşkenar</b>, ikisi eşitse <b>ikizkenar</b>, hepsi farklıysa <b>çeşitkenar</b>.'],
 qs:[['Karenin kaç kenarı birbirine eşittir?','4',['2','3','Hiçbiri'],'Karenin 4 kenarı da eşittir.'],
  ['Dikdörtgenin açıları hangi açı türündendir?','Dik açı',['Dar açı','Geniş açı','Doğru açı'],'Dikdörtgenin 4 açısı da diktir (90°).'],
  ['Üç kenarı da eşit olan üçgene ne denir?','Eşkenar üçgen',['İkizkenar üçgen','Çeşitkenar üçgen','Dik üçgen'],'Bütün kenarları eşit üçgen eşkenar üçgendir.'],
  ['Kenarları 5 cm, 5 cm ve 8 cm olan üçgen hangisidir?','İkizkenar üçgen',['Eşkenar üçgen','Çeşitkenar üçgen','Kare'],'İki kenarı eşit üçgen ikizkenar üçgendir.'],
  ['Kenarları 3 cm, 4 cm ve 6 cm olan üçgen hangisidir?','Çeşitkenar üçgen',['Eşkenar üçgen','İkizkenar üçgen','Dikdörtgen'],'Bütün kenarları farklı üçgen çeşitkenar üçgendir.'],
  ['Bir dörtgenin kaç köşesi vardır?','4',['3','5','6'],'Dörtgenin 4 kenarı, 4 köşesi, 4 açısı vardır.'],
  ['Hangisi dikdörtgenin özelliğidir?','Karşılıklı kenarları eşittir',['Bütün kenarları farklıdır','3 köşesi vardır','Açıları geniştir'],'Dikdörtgenin karşılıklı kenarları eşit ve paraleldir.'],
  ['Bir üçgenin kaç açısı vardır?','3',['2','4','6'],'Üçgenin 3 açısı vardır.']]},
{id:'m_cev',n:'Çevre Uzunluğu',th:'Geometrik Nicelikler',learn:['Bir şeklin <b>çevre uzunluğu</b>, bütün kenarlarının uzunlukları toplamıdır.','Dikdörtgen: (uzun kenar + kısa kenar) × 2. Kare: bir kenar × 4.','Örnek: kenarları 7 cm ve 3 cm olan dikdörtgenin çevresi (7 + 3) × 2 = <b>20 cm</b>.'],
 gen(){const v=R(0,2);
  if(v===0){const a=R(5,15),b=R(2,a-1);return Q(`Şekildeki dikdörtgenin çevre uzunluğu kaç cm'dir?<br>${rectSvg(a,b)}`,2*(a+b),[a+b,a*b,2*a+b],`(${a} + ${b}) × 2 = ${2*(a+b)} cm.`,x=>x+' cm')}
  if(v===1){const a=R(3,15);return Q(`Bir kenarı <b>${a} cm</b> olan karenin çevre uzunluğu kaç cm'dir?`,4*a,[2*a,a*a,3*a],`Karenin 4 kenarı eşit: ${a} × 4 = ${4*a} cm.`,x=>x+' cm')}
  const a=R(3,12),b=R(3,12),c=R(3,12);return Q(`Kenarları <b>${a} cm, ${b} cm ve ${c} cm</b> olan üçgenin çevre uzunluğu kaç cm'dir?`,a+b+c,[a+b,a*b,a+b+c+2],`${a} + ${b} + ${c} = ${a+b+c} cm.`,x=>x+' cm')}},
{id:'m_graf',n:'Veri ve Sütun Grafiği',th:'İstatistiksel Araştırma Süreci',learn:['<b>Sütun grafiği</b>, verileri dikdörtgen sütunlarla gösterir. Sütun ne kadar uzunsa değer o kadar büyüktür.','Grafiği okurken önce başlığa ve eksenlere bak, sonra her sütunun hangi sayıya kadar uzandığını oku.'],
 gen(){const L=shuf(['Elma','Muz','Çilek','Kiraz','Üzüm','Karpuz']).slice(0,4),V=L.map(()=>2*R(1,8));while(new Set(V).size<4){V[R(0,3)]=2*R(1,8)}
  const g=`<div class="cap">Sınıfın en sevdiği meyveler</div>${chartSvg(L,V)}`,v=R(0,2);
  if(v===0){const i=V.indexOf(Math.max(...V));return Q(`${g}En çok hangi meyve seçilmiştir?`,L[i],L.filter((_,j)=>j!==i),`En uzun sütun ${L[i]} (${V[i]} kişi).`)}
  if(v===1){const i=R(0,3);return Q(`${g}<b>${L[i]}</b> meyvesini kaç kişi seçmiştir?`,V[i],[V[i]+2,V[i]-2,V[(i+1)%4]],`${L[i]} sütunu ${V[i]} çizgisine kadar uzanıyor.`)}
  let i=R(0,3),j=(i+R(1,3))%4;if(V[i]<V[j])[i,j]=[j,i];return Q(`${g}<b>${L[i]}</b> seçenler, <b>${L[j]}</b> seçenlerden kaç kişi fazladır?`,V[i]-V[j],[V[i]+V[j],V[i],V[j]],`${V[i]} − ${V[j]} = ${V[i]-V[j]}.`)}}
];

/* ---------- İNGİLİZCE ---------- */
const VOC={
'Okul Dersleri':[['Matematik','maths'],['Fen bilimleri','science'],['İngilizce','English'],['Türkçe','Turkish'],['Müzik','music'],['Resim / Görsel sanatlar','art'],['Beden eğitimi','PE (physical education)'],['Sosyal bilgiler','social studies']],
'Sınıf Eşyaları':[['kurşun kalem','pencil'],['tükenmez kalem','pen'],['silgi','eraser'],['cetvel','ruler'],['defter','notebook'],['makas','scissors'],['okul çantası','schoolbag'],['sıra','desk'],['tahta','board'],['kitap','book']],
'Günler ve Saat':[['Pazartesi','Monday'],['Salı','Tuesday'],['Çarşamba','Wednesday'],['Perşembe','Thursday'],['Cuma','Friday'],['Cumartesi','Saturday'],['Pazar','Sunday'],['hafta sonu','weekend']],
'Vücut ve Kıyafetler':[['baş','head'],['göz','eye'],['kulak','ear'],['burun','nose'],['ağız','mouth'],['el','hand'],['ayak','foot'],['saç','hair'],['tişört','T-shirt'],['pantolon','trousers'],['etek','skirt'],['elbise','dress'],['ayakkabı','shoes'],['şapka','hat'],['ceket','jacket'],['çorap','socks']],
'Günlük Rutinler':[['uyanmak','wake up'],['dişlerini fırçalamak','brush my teeth'],['kahvaltı yapmak','have breakfast'],['giyinmek','get dressed'],['okula gitmek','go to school'],['ödev yapmak','do homework'],['yatmak / uyumaya gitmek','go to bed'],['yüzünü yıkamak','wash my face']],
'Aile':[['anne','mother'],['baba','father'],['kız kardeş','sister'],['erkek kardeş','brother'],['büyükanne','grandmother'],['büyükbaba','grandfather'],['kuzen','cousin'],['teyze / hala','aunt'],['amca / dayı','uncle']],
'Yiyecekler':[['ekmek','bread'],['peynir','cheese'],['süt','milk'],['yumurta','egg'],['elma','apple'],['çorba','soup'],['su','water'],['meyve suyu','juice'],['makarna','pasta'],['tavuk','chicken']],
'Doğadaki Hayvanlar':[['aslan','lion'],['fil','elephant'],['maymun','monkey'],['zürafa','giraffe'],['kaplan','tiger'],['ayı','bear'],['yılan','snake'],['kartal','eagle'],['yunus','dolphin'],['kurbağa','frog']],
'Ülkeler':[['Almanya','Germany'],['Japonya','Japan'],['İngiltere','England'],['Fransa','France'],['İtalya','Italy'],['İspanya','Spain'],['Mısır','Egypt'],['Brezilya','Brazil']]};
const ING_SENT=[
 ['Arkadaşın "What\'s your favourite subject?" diye soruyor. Doğru cevap hangisi?','My favourite subject is art.',['I am eleven years old.','It\'s Monday.','I have got a sister.'],'"What\'s your favourite subject?" = En sevdiğin ders ne? Cevap: My favourite subject is ...'],
 ['"Where are you from?" sorusuna doğru cevap hangisi?','I\'m from Türkiye.',['I\'m fine, thanks.','I\'m ten.','It\'s blue.'],'"Where are you from?" = Nerelisin? Cevap: I\'m from ...'],
 ['Sınıf kuralı: "Don\'t run in the corridor!" ne demek?','Koridorda koşma!',['Koridorda bekle!','Sınıfta konuşma!','Kapıyı kapat!'],'Don\'t = yapma, run = koşmak, corridor = koridor.'],
 ['Restoranda çorba istemek için ne dersin?','Can I have soup, please?',['Where is the soup?','I don\'t like soup.','Soup is red.'],'Bir şey istemek için: Can I have ..., please?'],
 ['"How many brothers have you got?" sorusuna uygun cevap hangisi?','I\'ve got two brothers.',['I\'m from Japan.','It\'s seven o\'clock.','My brother is tall.'],'How many = kaç tane. Cevap: I\'ve got ... brothers.'],
 ['"What time is it?" ne demektir?','Saat kaç?',['Bugün günlerden ne?','Kaç yaşındasın?','Nerelisin?'],'What time = saat kaç.'],
 ['"I brush my teeth every morning." cümlesinin anlamı nedir?','Her sabah dişlerimi fırçalarım.',['Her akşam yüzümü yıkarım.','Her sabah kahvaltı yaparım.','Her gün okula giderim.'],'brush my teeth = dişlerimi fırçalamak, every morning = her sabah.'],
 ['Hangisi bir selamlaşma ifadesidir?','Good morning!',['Sit down, please.','Open your book.','Be quiet!'],'Good morning = Günaydın.'],
 ['"Lions live in the savannah." cümlesine göre aslanlar nerede yaşar?','Savanada',['Okyanusta','Kutuplarda','Ormanda ağaç üstünde'],'live = yaşamak, savannah = savana.'],
 ['"Can you swim?" sorusuna olumlu cevap hangisi?','Yes, I can.',['Yes, I am.','No, it isn\'t.','Yes, I have.'],'Can ile sorulan soruya Yes, I can / No, I can\'t diye cevap verilir.']];
const TIMES=[[3,0,"It's three o'clock."],[5,30,"It's half past five."],[8,15,"It's quarter past eight."],[10,45,"It's quarter to eleven."],[7,0,"It's seven o'clock."],[2,30,"It's half past two."],[9,15,"It's quarter past nine."],[12,45,"It's quarter to one."],[6,30,"It's half past six."],[4,15,"It's quarter past four."]];
function clockSvg(h,m){const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;let t='';for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;t+=`<text x="${90+62*Math.sin(a)}" y="${96-62*Math.cos(a)}" font-size="16" font-weight="700" text-anchor="middle">${i}</text>`}
 return `<svg class="qsvg" viewBox="0 0 180 180" width="150"><circle cx="90" cy="90" r="82" fill="#fff" stroke="#1f2a33" stroke-width="4"/>${t}<line x1="90" y1="90" x2="${90+40*Math.sin(ha)}" y2="${90-40*Math.cos(ha)}" stroke="#1f2a33" stroke-width="7" stroke-linecap="round"/><line x1="90" y1="90" x2="${90+62*Math.sin(ma)}" y2="${90-62*Math.cos(ma)}" stroke="#e8664f" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="90" r="5"/></svg>`}
const ING=Object.entries(VOC).map(([n,W],i)=>({id:'i'+i,n,th:'Kelimeler',voc:W,learn:['Bugünün kelimeleri — her birine dokunup İngilizce okunuşunu dinle:'],
 gen(){const [tr,en]=pickR(W),ws=W.filter(x=>x[0]!==tr);if(Math.random()<.5)return Object.assign(Q(`"<b>${tr}</b>" kelimesinin İngilizcesi hangisidir?`,en,shuf(ws).map(x=>x[1]),`${tr} = ${en}`),{say:en});
  return Object.assign(Q(`"<b>${en}</b>" kelimesinin Türkçesi hangisidir?`,tr,shuf(ws).map(x=>x[0]),`${en} = ${tr}`),{say:en})}}));
ING.push({id:'i_time',n:'Saat (What time is it?)',th:'Sınıf Hayatı',learn:["<b>o'clock</b>: tam saat → It's three o'clock (3:00).","<b>half past</b>: buçuk → It's half past five (5:30).","<b>quarter past</b>: çeyrek geçiyor → It's quarter past eight (8:15).","<b>quarter to</b>: çeyrek var → It's quarter to eleven (10:45)."],
 gen(){const [h,m,ok]=pickR(TIMES),ws=shuf(TIMES.filter(t=>t[2]!==ok)).map(t=>t[2]);return Object.assign(Q(`What time is it?<br>${clockSvg(h,m)}`,ok,ws,`Saat ${h}:${String(m).padStart(2,'0')} → ${ok}`),{say:ok})}});
ING.push({id:'i_sent',n:'Cümleler ve Diyaloglar',th:'Okul ve Günlük Hayat',learn:['Günlük konuşmalarda en sık kullanılan kalıpları tekrar edelim: Where are you from? / What\'s your favourite...? / Can I have..., please? / Don\'t ...!'],qs:ING_SENT});

/* ---------- DİN KÜLTÜRÜ ---------- */
const DIN=[
{id:'d_allah',n:'Allah İnancı',th:'1. Ünite',learn:['Allah\'ın güzel isimlerine <b>Esmaü\'l-Hüsna</b> denir. Bu isimler Allah\'ın sıfatlarını anlatır.','Örnekler: <b>Halık</b> (yaratan), <b>Rezzak</b> (rızık veren), <b>Rahman</b> (çok merhametli), <b>Alîm</b> (her şeyi bilen), <b>Semî</b> (her şeyi işiten), <b>Basîr</b> (her şeyi gören).','Evrendeki düzen ve uyum, Allah\'ın varlığını ve birliğini düşündüren işaretlerdir.'],
 qs:[['Allah\'ın güzel isimlerine ne ad verilir?','Esmaü\'l-Hüsna',['Kelime-i Tevhid','Besmele','Hadis'],'Allah\'ın güzel isimlerinin tamamına Esmaü\'l-Hüsna denir.'],
 ['"Her şeyi yaratan" anlamına gelen isim hangisidir?','Halık',['Rezzak','Semî','Alîm'],'Halık, yaratan demektir.'],
 ['"Rızık veren" anlamına gelen isim hangisidir?','Rezzak',['Halık','Basîr','Rahman'],'Rezzak, bütün canlılara rızık veren demektir.'],
 ['"Her şeyi bilen" anlamına gelen isim hangisidir?','Alîm',['Semî','Basîr','Halık'],'Alîm, her şeyi bilen demektir.'],
 ['"Her şeyi işiten" anlamına gelen isim hangisidir?','Semî',['Basîr','Alîm','Rezzak'],'Semî, her şeyi işiten demektir.'],
 ['Gece ile gündüzün düzenli olarak birbirini izlemesi neyi gösterir?','Evrende bir düzen olduğunu',['Her şeyin tesadüfen olduğunu','Dünya\'nın durduğunu','Güneş\'in hareket etmediğini'],'Evrendeki düzen ve ölçü, inananlar için Allah\'ın varlığını düşündüren işaretlerdendir.']]},
{id:'d_namaz',n:'Namaz',th:'2. Ünite',learn:['Namaz günde <b>beş vakit</b> kılınır: sabah, öğle, ikindi, akşam, yatsı.','Namazdan önce <b>abdest</b> alınır. Namaz <b>kıbleye</b> (Kâbe\'ye) yönelerek kılınır.','Namaz vaktini bildirmek için <b>ezan</b> okunur. Cuma namazı haftada bir, cemaatle kılınır.'],
 qs:[['Namaz günde kaç vakit kılınır?','5',['3','4','7'],'Sabah, öğle, ikindi, akşam ve yatsı olmak üzere beş vakittir.'],
 ['Namaz kılarken yönelinen yöne ne denir?','Kıble',['Mihrap','Minare','Ezan'],'Namazda Kâbe\'nin bulunduğu yön olan kıbleye yönelinir.'],
 ['Namazdan önce yapılan temizlik hangisidir?','Abdest',['Ezan','Tesbih','Hutbe'],'Namaz için önce abdest alınır.'],
 ['Namaz vaktinin girdiğini bildirmek için ne okunur?','Ezan',['Hutbe','Mevlit','İlahi'],'Ezan, namaz vaktini bildirir ve namaza çağırır.'],
 ['Hangisi beş vakit namazdan biri <b>değildir</b>?','Bayram namazı',['Sabah namazı','İkindi namazı','Yatsı namazı'],'Bayram namazı yılda iki kez kılınır, beş vakit namazdan değildir.'],
 ['Cuma namazı ne zaman kılınır?','Her hafta cuma günü öğle vaktinde',['Her gün sabah','Yılda bir kez','Her akşam'],'Cuma namazı, cuma günü öğle vaktinde cemaatle kılınır.']]},
{id:'d_kuran',n:'Kur\'an-ı Kerim',th:'3. Ünite',learn:['Kur\'an-ı Kerim, Hz. Muhammed\'e (s.a.v.) indirilen <b>son ilahi kitaptır</b>.','İndirilmeye <b>Ramazan ayında, Kadir gecesinde</b> başlamıştır. İlk inen ayetler Alak suresinin ilk ayetleridir: "<b>Oku!</b>"','Kur\'an\'da <b>114 sure</b> vardır. İlk sure <b>Fatiha</b>\'dır. Vahyi getiren melek <b>Cebrail</b>\'dir.'],
 qs:[['Kur\'an-ı Kerim hangi peygambere indirilmiştir?','Hz. Muhammed',['Hz. Musa','Hz. İsa','Hz. Davud'],'Kur\'an, son peygamber Hz. Muhammed\'e indirilmiştir.'],
 ['Kur\'an-ı Kerim\'de kaç sure vardır?','114',['99','40','313'],'Kur\'an-ı Kerim 114 sureden oluşur.'],
 ['Kur\'an-ı Kerim\'in ilk suresi hangisidir?','Fatiha',['İhlas','Bakara','Nas'],'Mushafın ilk suresi Fatiha\'dır.'],
 ['İlk inen ayetlerin ilk kelimesi nedir?','Oku',['Yaz','Dinle','Düşün'],'İlk inen ayetler Alak suresinin başıdır ve "Oku!" emriyle başlar.'],
 ['Kur\'an-ı Kerim hangi gece indirilmeye başlanmıştır?','Kadir gecesi',['Miraç gecesi','Berat gecesi','Regaip gecesi'],'Kur\'an, Ramazan ayında Kadir gecesinde indirilmeye başlanmıştır.'],
 ['Vahyi Hz. Muhammed\'e getiren melek hangisidir?','Cebrail',['Mikail','İsrafil','Azrail'],'Vahiy meleği Cebrail\'dir.']]},
{id:'d_kissa',n:'Peygamber Kıssaları',th:'4. Ünite',learn:['Kıssa, peygamberlerin hayatından anlatılan ibret dolu öykülerdir.','<b>Hz. Nuh</b>: tufan ve gemi. <b>Hz. İbrahim</b>: oğlu Hz. İsmail ile Kâbe\'yi inşa etti. <b>Hz. Yunus</b>: balığın karnında Allah\'a dua etti. <b>Hz. Yusuf</b>: kardeşleri tarafından kuyuya atıldı, sabrı ve dürüstlüğüyle tanınır. <b>Hz. Musa</b>: Firavun\'a karşı tevhidi anlattı.'],
 qs:[['Kâbe\'yi oğlu Hz. İsmail ile birlikte inşa eden peygamber kimdir?','Hz. İbrahim',['Hz. Nuh','Hz. Musa','Hz. Yusuf'],'Hz. İbrahim ve oğlu Hz. İsmail Kâbe\'yi inşa etmiştir.'],
 ['Tufan ve büyük gemi kıssasıyla bilinen peygamber kimdir?','Hz. Nuh',['Hz. Yunus','Hz. İbrahim','Hz. Musa'],'Hz. Nuh, Allah\'ın emriyle gemi yapmış ve tufandan inananları kurtarmıştır.'],
 ['Kardeşleri tarafından kuyuya atılan peygamber kimdir?','Hz. Yusuf',['Hz. Yunus','Hz. Nuh','Hz. İsmail'],'Hz. Yusuf kuyuya atılmış, daha sonra Mısır\'da önemli bir göreve gelmiştir.'],
 ['Balığın karnında Allah\'a dua eden peygamber kimdir?','Hz. Yunus',['Hz. Musa','Hz. Yusuf','Hz. İbrahim'],'Hz. Yunus balığın karnında tövbe edip dua etmiştir.'],
 ['Firavun\'a karşı Allah\'ın birliğini anlatan peygamber kimdir?','Hz. Musa',['Hz. Nuh','Hz. İbrahim','Hz. Yunus'],'Hz. Musa, Firavun\'u tek Allah\'a inanmaya davet etmiştir.']]},
{id:'d_mimari',n:'Mimarimizde Dinî Motifler',th:'5. Ünite',learn:['Caminin bölümleri: <b>Mihrap</b> (kıbleyi gösteren, imamın durduğu yer), <b>Minber</b> (cuma ve bayramda hutbe okunan merdivenli yer), <b>Kürsü</b> (vaaz verilen yer), <b>Minare</b> (ezan okunan kule), <b>Şadırvan</b> (abdest alınan çeşme).','Geleneksel süsleme sanatlarımız: <b>hat</b> (güzel yazı), <b>çini</b>, <b>tezhip</b> (altın yaldızlı süsleme), <b>ebru</b>, <b>kündekâri</b> (ahşap işçiliği).','<b>Mimar Sinan</b>\'ın eserleri: Selimiye Camii (Edirne), Süleymaniye Camii (İstanbul). Selimiye\'yi "ustalık eserim" olarak anlatmıştır.'],
 qs:[['Camide kıble yönünü gösteren ve imamın namaz kıldırdığı bölüm hangisidir?','Mihrap',['Minber','Minare','Şadırvan'],'Mihrap kıbleyi gösterir; imam namazı burada kıldırır.'],
 ['Cuma ve bayram hutbelerinin okunduğu merdivenli bölüm hangisidir?','Minber',['Mihrap','Kürsü','Son cemaat yeri'],'Hutbe minberde okunur.'],
 ['Ezan okunan yüksek kuleye ne ad verilir?','Minare',['Kubbe','Şadırvan','Mihrap'],'Ezan minareden okunur.'],
 ['Cami avlusunda abdest almak için yapılan çeşmeye ne denir?','Şadırvan',['Minber','Kürsü','Mahfil'],'Şadırvan, abdest alınan çeşmedir.'],
 ['Selimiye Camii\'nin mimarı kimdir?','Mimar Sinan',['Mimar Kemaleddin','Sedefkâr Mehmed Ağa','Mimar Hayrettin'],'Edirne\'deki Selimiye Camii Mimar Sinan\'ın eseridir.'],
 ['Güzel yazı sanatına ne ad verilir?','Hat',['Ebru','Çini','Tezhip'],'Hat, güzel yazı sanatıdır. Ebru su üstünde boyayla, çini toprak ve sırla yapılır; tezhip ise altın yaldızlı süslemedir.'],
 ['Su üzerine boyalarla desen oluşturulup kâğıda aktarılan sanat hangisidir?','Ebru',['Hat','Çini','Kündekâri'],'Ebru, su üzerindeki boyaların kâğıda aktarılmasıyla yapılır.']]}];

/* ---------- TÜRKÇE ---------- */
const TUR=[
{id:'t_anlam',n:'Eş, Zıt ve Eş Sesli Sözcükler',th:'Sözcükte Anlam',learn:['<b>Eş anlamlı</b>: yazılışı farklı, anlamı aynı → cevap–yanıt, siyah–kara, hediye–armağan.','<b>Zıt anlamlı</b>: anlamca karşıt → uzun–kısa, erken–geç, cesur–korkak.','<b>Eş sesli</b>: yazılışı aynı, anlamı farklı → yüz (sayı), yüz (surat), yüz- (suda yüzmek).'],
 qs:[['"Cevap" sözcüğünün eş anlamlısı hangisidir?','yanıt',['soru','sınav','ödev'],'Cevap ile yanıt aynı anlamdadır.'],
 ['"Hediye" sözcüğünün eş anlamlısı hangisidir?','armağan',['paket','doğum günü','kutu'],'Hediye = armağan.'],
 ['"Cesur" sözcüğünün zıt anlamlısı hangisidir?','korkak',['yiğit','güçlü','akıllı'],'Cesur ↔ korkak.'],
 ['"Erken" sözcüğünün zıt anlamlısı hangisidir?','geç',['sabah','hızlı','önce'],'Erken ↔ geç.'],
 ['Hangi cümlede "yüz" sözcüğü <b>sayı</b> anlamında kullanılmıştır?','Kütüphanede yüz yeni kitap var.',['Yüzünü soğuk suyla yıkadı.','Denizde uzun süre yüzdü.','Yüzü güneşten kızardı.'],'"Yüz yeni kitap" → 100 sayısı.'],
 ['Hangi sözcük çifti eş anlamlıdır?','öğrenci – talebe',['sıcak – soğuk','gece – gündüz','büyük – küçük'],'Öğrenci ve talebe aynı anlamdadır, diğerleri zıt anlamlıdır.'],
 ['Hangi sözcük çifti zıt anlamlıdır?','kolay – zor',['okul – mektep','siyah – kara','yaşlı – ihtiyar'],'Kolay ↔ zor; diğerleri eş anlamlıdır.']]},
{id:'t_yazim',n:'Yazım Kuralları',th:'Yazım',learn:['Cümle büyük harfle başlar. <b>Özel isimler</b> (kişi, şehir, ülke adları) büyük harfle yazılır: Erva, İstanbul, Türkiye.','Özel isimlere gelen ekler <b>kesme işaretiyle</b> ayrılır: Ankara\'da, Erva\'nın.','Bağlaç olan "<b>de / da</b>" ve "<b>ki</b>" ayrı yazılır: Ben <b>de</b> geldim. Duydum <b>ki</b> kazanmışsın. Soru eki "<b>mi</b>" ayrı yazılır: Geldin <b>mi</b>?'],
 qs:[['Hangi cümlede yazım yanlışı <b>yoktur</b>?','Ben de resim kursuna gideceğim.',['Bende resim kursuna gideceğim.','Ben de resim kursuna gidecekmiyim.','ben de Resim kursuna gideceğim.'],'"de" bağlacı ayrı, soru eki "mi" ayrı yazılır; cümle büyük harfle başlar.'],
 ['Hangisi doğru yazılmıştır?','Erva\'nın resmi çok güzel.',['Ervanın resmi çok güzel.','erva\'nın resmi çok güzel.','Erva\'nın Resmi çok güzel.'],'Özel isme gelen ek kesme işaretiyle ayrılır, özel isim büyük harfle başlar.'],
 ['"Geldin mi?" cümlesinde "mi" neden ayrı yazılmıştır?','Soru eki olduğu için',['Bağlaç olduğu için','Fiil olduğu için','Özel isim olduğu için'],'Soru eki "mi" her zaman ayrı yazılır.'],
 ['Hangi cümlede "ki" doğru yazılmıştır?','Biliyorum ki başaracaksın.',['Biliyorumki başaracaksın.','Evki bahçede.','Masada ki kitap benim.'],'Bağlaç olan "ki" ayrı yazılır. ("Masadaki" kelimesindeki -ki ise bitişik yazılan bir ektir.)'],
 ['Hangisi büyük harfle yazılmalıdır?','Konya',['masa','kalem','şehir'],'Şehir adları özel isimdir, büyük harfle başlar.'],
 ['Hangi cümlede "da" yanlış yazılmıştır?','Okulda bende çok çalıştım.',['Kardeşim de bizimle geldi.','Parkta da oynadık.','O da resim yapıyor.'],'"Ben de" olmalıydı: bağlaç olan "de" ayrı yazılır.']]},
{id:'t_nokta',n:'Noktalama İşaretleri',th:'Yazım',learn:['<b>Nokta (.)</b>: tamamlanmış cümlenin sonuna. <b>Soru işareti (?)</b>: soru cümlesinin sonuna.','<b>Ünlem (!)</b>: sevinç, korku, şaşkınlık bildiren ve seslenme cümlelerinin sonuna.','<b>Virgül (,)</b>: sıralanan sözcüklerin arasına: Elma, armut, muz aldık. <b>İki nokta (:)</b>: açıklama veya örnek verilecek sözlerden önce.'],
 qs:[['"Yarın müzeye gidecek misin" cümlesinin sonuna hangi işaret konmalıdır?','Soru işareti (?)',['Nokta (.)','Ünlem (!)','Virgül (,)'],'Soru cümlesinin sonuna soru işareti konur.'],
 ['"Eyvah, otobüsü kaçırdık" cümlesinin sonuna hangi işaret konur?','Ünlem (!)',['Soru işareti (?)','Nokta (.)','İki nokta (:)'],'Şaşkınlık ve korku bildiren cümlelerin sonuna ünlem konur.'],
 ['"Kırmızı mavi sarı ve yeşil boyalarım var." cümlesinde virgül nereye konmalıdır?','Kırmızı, mavi, sarı ve yeşil',['Kırmızı mavi, sarı, ve yeşil','Kırmızı, mavi sarı ve, yeşil','Hiçbir yere'],'Sıralanan sözcüklerin arasına virgül konur; "ve"den önce virgül konmaz.'],
 ['Hangi cümlenin sonuna nokta konmalıdır?','Bugün resim dersinde manzara çizdik',['Resim dersi ne zaman','Ne güzel bir resim','Bu çizimi sen mi yaptın'],'Tamamlanmış bildirme cümlesinin sonuna nokta konur.'],
 ['Açıklama yapılacak sözden önce hangi işaret kullanılır?','İki nokta (:)',['Nokta (.)','Virgül (,)','Soru işareti (?)'],'Örnek: Çantamda şunlar var: defter, kalem, silgi.']]},
{id:'t_okuma',n:'Okuma ve Anlama',th:'Okuma',learn:['Bir metnin <b>konusu</b>, metinde neyden bahsedildiğidir. <b>Ana fikri</b>, yazarın vermek istediği asıl mesajdır.','Soruyu okumadan önce metni dikkatle oku. Cevabı metinde ara, tahminle değil metindeki bilgiyle cevap ver.'],
 qs:[['<div class="txt">Zeynep resim yapmayı çok severdi ama çizdiği yüzler hep garip görünürdü. Pes etmek yerine her gün bir yüz çizdi. Bir ay sonra annesinin portresini çizdiğinde herkes çok şaşırdı: Resim, annesine çok benziyordu.</div>Bu metnin ana fikri nedir?','Düzenli çalışan başarır.',['Resim yapmak zordur.','Anneler resmi çok sever.','Yüz çizmek imkânsızdır.'],'Zeynep her gün çalışarak başardı: Ana fikir, düzenli çalışmanın başarı getirdiğidir.'],
 ['<div class="txt">Zeynep resim yapmayı çok severdi ama çizdiği yüzler hep garip görünürdü. Pes etmek yerine her gün bir yüz çizdi. Bir ay sonra annesinin portresini çizdiğinde herkes çok şaşırdı: Resim, annesine çok benziyordu.</div>Zeynep ne kadar süre her gün çalıştı?','Bir ay',['Bir hafta','Bir yıl','İki gün'],'Metinde "Bir ay sonra" ifadesi geçiyor.'],
 ['<div class="txt">Arılar çiçeklerden nektar toplar ve bunu bala dönüştürür. Ayrıca bir çiçekten diğerine polen taşıyarak bitkilerin çoğalmasına yardım ederler. Arılar olmasaydı birçok meyve ve sebze yetişemezdi.</div>Metnin konusu nedir?','Arıların doğadaki önemi',['Balın nasıl yenileceği','Çiçeklerin renkleri','Meyvelerin faydaları'],'Metin, arıların bal yapması ve bitkilerin çoğalmasına yardım etmesini anlatıyor.'],
 ['<div class="txt">Arılar çiçeklerden nektar toplar ve bunu bala dönüştürür. Ayrıca bir çiçekten diğerine polen taşıyarak bitkilerin çoğalmasına yardım ederler. Arılar olmasaydı birçok meyve ve sebze yetişemezdi.</div>Metne göre arılar bitkilerin çoğalmasına nasıl yardım eder?','Polen taşıyarak',['Bal yaparak','Su taşıyarak','Toprağı kazarak'],'"Bir çiçekten diğerine polen taşıyarak" bilgisi metinde var.'],
 ['<div class="txt">Mert\'in saksısındaki fide günlerdir büyümüyordu. Öğretmeni, fidenin güneş almadığını söyledi. Mert saksıyı pencerenin önüne koydu. Bir hafta sonra fide boy atmaya başladı.</div>Fide neden büyümüyordu?','Güneş almadığı için',['Suyu fazla olduğu için','Saksısı küçük olduğu için','Kışın olduğu için'],'Öğretmen fidenin güneş almadığını söylüyor.']]}];

/* ---------- FEN BİLİMLERİ ---------- */
const FEN=[
{id:'f_gok',n:'Gökyüzündeki Komşularımız',th:'1. Ünite',learn:['<b>Güneş</b> bir yıldızdır, kendi ışığını üretir. <b>Ay</b>, Dünya\'nın tek doğal uydusudur; kendi ışığı yoktur, Güneş\'ten aldığı ışığı yansıtır.','Dünya kendi ekseni etrafında döner: <b>gece ve gündüz</b> oluşur. Dünya Güneş\'in etrafında döner: bir turu yaklaşık <b>1 yıl</b> sürer.'],
 qs:[['Dünya\'nın doğal uydusu hangisidir?','Ay',['Güneş','Mars','Venüs'],'Ay, Dünya\'nın tek doğal uydusudur.'],
 ['Ay geceleri neden parlak görünür?','Güneş\'ten aldığı ışığı yansıttığı için',['Kendi ışığını ürettiği için','İçinde ateş yandığı için','Yıldız olduğu için'],'Ay bir ışık kaynağı değildir; Güneş ışığını yansıtır.'],
 ['Gece ve gündüzün oluşmasının sebebi nedir?','Dünya\'nın kendi ekseni etrafında dönmesi',['Ay\'ın Dünya etrafında dönmesi','Güneş\'in sönüp yanması','Bulutların Güneş\'i kapatması'],'Dünya kendi etrafında döndükçe Güneş\'e bakan taraf gündüz, diğer taraf gece olur.'],
 ['Güneş nasıl bir gök cismidir?','Yıldız',['Gezegen','Uydu','Göktaşı'],'Güneş kendi ışığını ve ısısını üreten bir yıldızdır.'],
 ['Dünya\'nın Güneş etrafındaki bir turu yaklaşık ne kadar sürer?','1 yıl',['1 gün','1 ay','1 hafta'],'Dünya Güneş\'in etrafındaki dolanımını yaklaşık 1 yılda tamamlar.']]},
{id:'f_kuv',n:'Kuvveti Tanıyalım',th:'2. Ünite',learn:['<b>Kuvvet</b>, bir cisme uygulanan itme veya çekmedir. Kuvvet cisimlerin hızını, yönünü veya şeklini değiştirebilir.','Kuvvet <b>dinamometre</b> ile ölçülür, birimi <b>Newton (N)</b>\'dur.','<b>Sürtünme kuvveti</b>, birbirine temas eden yüzeyler arasında oluşur ve hareketi zorlaştırır.'],
 qs:[['Kuvveti ölçmek için hangi araç kullanılır?','Dinamometre',['Termometre','Terazi','Cetvel'],'Kuvvet dinamometre ile ölçülür.'],
 ['Kuvvetin birimi nedir?','Newton',['Metre','Kilogram','Derece'],'Kuvvetin birimi Newton\'dur (N).'],
 ['Hangisi kuvvetin bir etkisi <b>değildir</b>?','Cismin rengini değiştirmek',['Cismin şeklini değiştirmek','Cismin hızını değiştirmek','Cismin yönünü değiştirmek'],'Kuvvet şekil, hız ve yön değiştirebilir; rengi değiştirmez.'],
 ['Buz üzerinde yürümek neden zordur?','Sürtünme az olduğu için',['Sürtünme çok olduğu için','Buz sıcak olduğu için','Yer çekimi olmadığı için'],'Buzlu yüzeyde sürtünme kuvveti azdır, bu yüzden kayarız.'],
 ['Kapıyı açmak için kapıyı itmek ne tür bir kuvvettir?','İtme kuvveti',['Çekme kuvveti','Sürtünme kuvveti','Manyetik kuvvet'],'Bir cismi kendimizden uzaklaştırmak itmedir.']]},
{id:'f_canli',n:'Canlıların Yapısına Yolculuk',th:'3. Ünite',learn:['Canlıların yapısındaki en küçük birime <b>hücre</b> denir. Hücreler çok küçük olduğu için <b>mikroskopla</b> incelenir.','<b>Bitki hücresinde</b> hücre duvarı ve kloroplast bulunur, hayvan hücresinde bulunmaz.'],
 qs:[['Canlıların yapısındaki en küçük birime ne denir?','Hücre',['Organ','Doku','Sistem'],'Canlılar hücrelerden oluşur.'],
 ['Hücreleri incelemek için hangi araç kullanılır?','Mikroskop',['Teleskop','Dürbün','Periskop'],'Hücreler çok küçüktür, mikroskopla görülür.'],
 ['Hangisi bitki hücresinde bulunur ama hayvan hücresinde bulunmaz?','Hücre duvarı',['Hücre zarı','Çekirdek','Sitoplazma'],'Hücre duvarı ve kloroplast yalnızca bitki hücresinde bulunur.'],
 ['Bitkilerin yeşil görünmesini sağlayan ve besin üretiminde görev alan yapı hangisidir?','Kloroplast',['Hücre zarı','Çekirdek','Koful'],'Kloroplast, bitkilerin besin üretmesini sağlar.']]},
{id:'f_isik',n:'Işığın Dünyası',th:'4. Ünite',learn:['Işık <b>doğrusal</b> yolla yayılır.','<b>Saydam</b> maddeler ışığı geçirir (cam). <b>Yarı saydam</b> maddeler bir kısmını geçirir (buzlu cam). <b>Opak</b> maddeler ışığı geçirmez (tahta) ve arkalarında <b>gölge</b> oluşur.','Işık kaynakları doğal (Güneş, ateş böceği) veya yapay (ampul, el feneri) olabilir.'],
 qs:[['Işık nasıl yayılır?','Doğrusal olarak',['Dairesel olarak','Zikzak çizerek','Sadece aşağı doğru'],'Işık doğrusal yolla yayılır.'],
 ['Işığı hiç geçirmeyen maddelere ne denir?','Opak madde',['Saydam madde','Yarı saydam madde','Işık kaynağı'],'Opak maddeler ışığı geçirmez; arkasında gölge oluşur.'],
 ['Hangisi saydam bir maddedir?','Pencere camı',['Tahta kapı','Buzlu cam','Karton'],'Pencere camı ışığın çoğunu geçirir, saydamdır.'],
 ['Hangisi doğal ışık kaynağıdır?','Güneş',['El feneri','Ampul','Mum'],'Güneş doğal ışık kaynağıdır. Ampul ve el feneri yapaydır; mum da insan yapımı bir ışık kaynağıdır.'],
 ['Gölge nasıl oluşur?','Opak bir cisim ışığın yolunu kapattığında',['Işık cisimden geçtiğinde','Hava karardığında kendiliğinden','Cisim ışık ürettiğinde'],'Işık opak cisimden geçemez, arkasında karanlık bölge (gölge) oluşur.']]},
{id:'f_madde',n:'Maddenin Doğası',th:'5. Ünite',learn:['Madde <b>katı, sıvı, gaz</b> hâlinde bulunabilir.','<b>Erime</b>: katı → sıvı (buzun suya dönmesi). <b>Donma</b>: sıvı → katı. <b>Buharlaşma</b>: sıvı → gaz. <b>Yoğuşma</b>: gaz → sıvı (soğuk bardağın dışında su damlacıkları).','Saf su deniz seviyesinde 0 °C\'de donar, 100 °C\'de kaynar.'],
 qs:[['Buzun suya dönüşmesine ne ad verilir?','Erime',['Donma','Yoğuşma','Buharlaşma'],'Katının sıvıya dönüşmesi erimedir.'],
 ['Soğuk bir bardağın dış yüzeyinde su damlacıkları oluşması hangi olaydır?','Yoğuşma',['Erime','Buharlaşma','Donma'],'Havadaki su buharı soğuk yüzeyde sıvıya dönüşür: yoğuşma.'],
 ['Islak çamaşırların kuruması hangi olaya örnektir?','Buharlaşma',['Donma','Yoğuşma','Erime'],'Sıvı su gaz hâline geçer: buharlaşma.'],
 ['Saf su kaç derecede donar?','0 °C',['100 °C','10 °C','−50 °C'],'Saf su 0 °C\'de donar.'],
 ['Hangisi gaz hâlindedir?','Su buharı',['Buz','Süt','Taş'],'Su buharı gaz hâlindeki sudur.']]},
{id:'f_elek',n:'Yaşamımızdaki Elektrik',th:'6. Ünite',learn:['Basit elektrik devresinin elemanları: <b>pil</b> (enerji kaynağı), <b>ampul</b>, <b>anahtar</b> (devreyi açıp kapatır), <b>bağlantı kablosu</b>.','Anahtar açıkken devre tamamlanmaz, ampul yanmaz.','Elektriği ileten maddelere <b>iletken</b> (bakır, demir), iletmeyenlere <b>yalıtkan</b> (plastik, tahta, cam) denir.'],
 qs:[['Basit bir elektrik devresinde enerji kaynağı hangisidir?','Pil',['Ampul','Anahtar','Kablo'],'Pil, devreye elektrik enerjisi sağlar.'],
 ['Devreyi açıp kapatmaya yarayan eleman hangisidir?','Anahtar',['Pil','Ampul','Duy'],'Anahtar devreyi açar veya kapatır.'],
 ['Hangisi elektriği iyi iletir?','Bakır tel',['Plastik cetvel','Tahta kaşık','Cam bardak'],'Metaller iletkendir; bakır elektrik kablolarında kullanılır.'],
 ['Elektrik kablolarının dışı neden plastikle kaplanır?','Plastik yalıtkan olduğu için',['Plastik iletken olduğu için','Kablolar renkli olsun diye','Kablolar ağır olsun diye'],'Yalıtkan plastik, elektrik çarpmasına karşı korur.'],
 ['Anahtar açık olan bir devrede ampul neden yanmaz?','Devre tamamlanmadığı için',['Pil bittiği için','Ampul ters takıldığı için','Kablo fazla olduğu için'],'Elektrik akımı ancak kapalı (tamamlanmış) devrede dolaşır.']]},
{id:'f_geri',n:'Sürdürülebilir Yaşam ve Geri Dönüşüm',th:'7. Ünite',learn:['<b>Geri dönüşüm</b>: kullanılmış kâğıt, cam, plastik ve metal atıkların işlenip yeniden kullanılmasıdır.','Atık piller toprağa ve suya zarar verir, <b>ayrı toplanmalıdır</b>.','Suyu ve elektriği tasarruflu kullanmak <b>sürdürülebilir yaşamın</b> parçasıdır.'],
 qs:[['Hangisi geri dönüştürülebilir bir atıktır?','Cam şişe',['Kullanılmış peçete','Yemek artığı','Kirli bez'],'Cam, defalarca geri dönüştürülebilir.'],
 ['Atık piller neden ayrı toplanmalıdır?','Toprağa ve suya zarar verdikleri için',['Çok ağır oldukları için','Tekrar şarj edilebildikleri için','Renkli oldukları için'],'Piller zararlı maddeler içerir; ayrı toplanmalıdır.'],
 ['Hangisi su tasarrufu sağlar?','Dişlerimizi fırçalarken musluğu kapatmak',['Musluğu açık bırakmak','Bulaşıkları akan suyla tek tek yıkamak','Bahçeyi öğle sıcağında sulamak'],'Musluğu kapatmak su israfını önler.']]}];

/* derslerin sözlüğü — öncelik ağırlıkları notlara göre */
const SUBJ={
 mat:{n:'Matematik',c:'#2b6f77',w:.40,topics:MAT},
 ing:{n:'İngilizce',c:'#7b5ea7',w:.20,topics:ING},
 din:{n:'Din Kültürü',c:'#c27a1f',w:.15,topics:DIN},
 tur:{n:'Türkçe',c:'#e8664f',w:.15,topics:TUR},
 fen:{n:'Fen Bilimleri',c:'#3f8f4f',w:.10,topics:FEN}};
/* sabit soru dizilerini nesneye çevir */
for(const k in SUBJ)for(const t of SUBJ[k].topics)if(t.qs)t.qs=t.qs.map((x,i)=>({...Q(x[0],x[1],x[2],x[3]),id:t.id+'_'+i}));

/* ---------- YAZILI PROVASI (açık uçlu, örnek cevaplı) ---------- */
const OPEN={
din:[['Allah\'ın Esmaü\'l-Hüsna\'sından üç tanesini yazıp anlamlarını açıklayınız.','Örnek: Halık – her şeyi yaratan; Rezzak – rızık veren; Alîm – her şeyi bilen. (Rahman – çok merhametli, Semî – işiten, Basîr – gören de olur.)'],
 ['Beş vakit namazın adlarını sırasıyla yazınız.','Sabah, öğle, ikindi, akşam, yatsı.'],
 ['Kur\'an-ı Kerim ile ilgili üç bilgi yazınız.','Örnek: Hz. Muhammed\'e indirilen son ilahi kitaptır. 114 sureden oluşur. İlk suresi Fatiha\'dır. Ramazan ayında Kadir gecesinde indirilmeye başlanmıştır.'],
 ['Caminin bölümlerinden mihrap, minber ve minarenin ne işe yaradığını yazınız.','Mihrap: kıbleyi gösterir, imam namazı burada kıldırır. Minber: cuma ve bayram hutbesinin okunduğu merdivenli yerdir. Minare: ezanın okunduğu kuledir.'],
 ['Hz. Yusuf\'un hayatından çıkarabileceğimiz bir dersi yazınız.','Örnek: Zor durumlarda sabırlı olmak, dürüstlükten ayrılmamak ve kötülük yapanları affedebilmek.'],
 ['Geleneksel süsleme sanatlarımızdan üç tanesini yazınız.','Örnek: Hat (güzel yazı), çini, tezhip, ebru, kündekâri.']],
tur:[['"Hediye" ve "cesur" sözcüklerini birer cümlede kullanınız.','Örnek: Doğum günümde bana güzel bir hediye aldılar. Yangında çocuğu kurtaran itfaiyeci çok cesurdu.'],
 ['"de" bağlacının ve "-de" ekinin yazımı arasındaki farkı birer örnekle açıklayınız.','Bağlaç olan "de" ayrı yazılır: "Ben de geleceğim." Bulunma eki "-de" bitişik yazılır: "Evde kitap okudum." İpucu: cümleden çıkarınca anlam bozulmuyorsa bağlaçtır, ayrı yazılır.'],
 ['Okuduğun bir kitabın konusunu ve ana fikrini ikişer cümleyle yazınız.','Konu: Kitapta neyin anlatıldığıdır (olayın özeti). Ana fikir: Yazarın okura vermek istediği asıl mesajdır (ör. "Dostluk her zorluğun üstesinden gelir.").'],
 ['Soru işareti ve ünlem işaretinin kullanıldığı birer cümle yazınız.','Örnek: Yarın müzeye gelecek misin? / Eyvah, otobüsü kaçırdık!'],
 ['"Yaz" sözcüğünü iki farklı anlamda kullanarak iki cümle kurunuz.','Örnek: Bu yaz tatilde denize gideceğiz. (mevsim) / Adını defterin kapağına yaz. (yazmak eylemi) → eş sesli sözcük.']],
fen:[['Gece ve gündüzün nasıl oluştuğunu açıklayınız.','Dünya kendi ekseni etrafında döner. Güneş\'e bakan tarafta gündüz, Güneş ışığı almayan tarafta gece yaşanır.'],
 ['Kuvvetin cisimler üzerindeki etkilerinden üç tanesini örnekle yazınız.','Şekil değiştirir: hamuru sıkmak. Hız değiştirir: topa vurmak. Yön değiştirir: kaleci topu çeler.'],
 ['Saydam, yarı saydam ve opak maddelere birer örnek veriniz.','Saydam: pencere camı. Yarı saydam: buzlu cam, yağlı kâğıt. Opak: tahta, taş, karton.'],
 ['Suyun hâl değişimlerinden erime ve buharlaşmayı günlük hayattan örnekle açıklayınız.','Erime: katının sıvıya dönüşmesi, ör. buzun güneşte su olması. Buharlaşma: sıvının gaza dönüşmesi, ör. ıslak çamaşırın kuruması.'],
 ['Basit bir elektrik devresinin elemanlarını ve görevlerini yazınız.','Pil: enerji kaynağı. Ampul: ışık verir. Anahtar: devreyi açıp kapatır. Kablo: elemanları birbirine bağlar, akımı iletir.'],
 ['Geri dönüşümün doğaya iki faydasını yazınız.','Örnek: Doğal kaynakların (ağaç, maden) korunmasını sağlar. Çöp miktarını ve çevre kirliliğini azaltır, enerji tasarrufu sağlar.']],
ing:[['Write 3 sentences about yourself: name, age, favourite subject.','Example: My name is Erva. I am ten years old. My favourite subject is art.'],
 ['Write your daily routine with 3 sentences.','Example: I wake up at seven o\'clock. I have breakfast with my family. I go to school at eight o\'clock.'],
 ['Write the days of the week in order.','Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.'],
 ['Describe your family members in 2 sentences.','Example: I\'ve got a mother, a father and a brother. My brother\'s name is Ömer.'],
 ['Order food in a restaurant: write a short dialogue.','Waiter: Can I help you? / You: Can I have soup and juice, please? / Waiter: Here you are. / You: Thank you!']]};
