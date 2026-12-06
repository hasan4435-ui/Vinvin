/* "Sor Bakalım" sözlüğü — ders kavramları, çocuk diliyle. b: Erva (5. sınıf), k: Asel (2. sınıf), h: ikisi */
'use strict';
const SOZ=[
/* ---- MATEMATİK ---- */
['b','iletki','İletki, açıları ölçmeye yarayan yarım daire şeklinde bir araçtır. Üzerinde 0\'dan 180\'e kadar derece çizgileri vardır. İletkinin ortasındaki noktayı açının köşesine koyar, bir kenarı sıfır çizgisine hizalarsın; diğer kenarın gösterdiği sayı açının ölçüsüdür.',['açıölçer']],
['b','açı','Açı, aynı noktadan çıkan iki ışının arasındaki açıklıktır. Derece ile ölçülür ve iletkiyle ölçülür. Örneğin makasın iki ağzı arasında bir açı oluşur.',['aci']],
['b','dar açı','Ölçüsü 90 dereceden küçük olan açıya dar açı denir. Örneğin saat 1\'de akrep ile yelkovan arasında dar açı vardır.',[]],
['b','dik açı','Ölçüsü tam 90 derece olan açıdır. Kitabının köşesi, kapının köşesi dik açıdır. Köşesinde küçük bir kare işaretiyle gösterilir.',[]],
['b','geniş açı','Ölçüsü 90 dereceden büyük, 180 dereceden küçük olan açıdır.',[]],
['b','doğru açı','Ölçüsü tam 180 derece olan açıdır. Dümdüz bir çizgi gibi görünür.',[]],
['b','derece','Açıların ölçü birimidir. Küçük bir sıfır işaretiyle gösterilir: 90° (doksan derece) gibi.',[]],
['h','kesir','Kesir, bir bütünün eş parçalarından kaç tanesinin alındığını gösterir. Örneğin bir pizzayı 4 eş parçaya bölüp 1 parçasını yersen, pizzanın dörtte birini yemiş olursun: 1/4.',[]],
['b','pay','Kesirde çizginin üstündeki sayıdır. Bütünden kaç parça alındığını gösterir. 3/5 kesrinde pay 3\'tür.',[]],
['b','payda','Kesirde çizginin altındaki sayıdır. Bütünün kaç eş parçaya bölündüğünü gösterir. 3/5 kesrinde payda 5\'tir.',[]],
['b','birim kesir','Payı 1 olan kesirlerdir: 1/2, 1/3, 1/8 gibi.',[]],
['h','basamak','Bir sayıdaki her rakamın bulunduğu yere basamak denir: birler, onlar, yüzler, binler... 352 sayısında 2 birler, 5 onlar, 3 yüzler basamağındadır.',['basamak değeri']],
['h','rakam','Sayıları yazmak için kullandığımız 10 işarettir: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Sayılar rakamlardan oluşur; 25 sayısı 2 ve 5 rakamlarından oluşur.',[]],
['k','onluk','10 tane birlik bir araya gelince 1 onluk olur. 34 sayısında 3 onluk ve 4 birlik vardır.',['onluklar']],
['k','birlik','Bir sayının en sağdaki basamağıdır. 27 sayısında 7 birlik vardır.',['birlikler']],
['h','çevre','Bir şeklin çevre uzunluğu, bütün kenarlarının toplamıdır. Bir masanın etrafını bir kurdele ile dolaşsan, kurdelenin uzunluğu masanın çevresi olur.',['çevre uzunluğu']],
['b','alan','Bir şeklin kapladığı yüzeyin büyüklüğüdür. Bir odanın yerini kaplayan halı, odanın alanı kadardır.',[]],
['h','örüntü','Belli bir kurala göre tekrar eden ya da artan dizidir. 2, 4, 6, 8 örüntüsünde kural "2 ekle"dir.',[]],
['b','işlem önceliği','Birden fazla işlem olduğunda önce parantez, sonra çarpma ve bölme, en son toplama ve çıkarma yapılır.',[]],
['h','çarpma','Aynı sayıyı tekrar tekrar toplamanın kısa yoludur. 3 × 4, "3 tane 4" demektir: 4 + 4 + 4 = 12.',[]],
['h','bölme','Bir çokluğu eşit parçalara paylaştırmaktır. 12 şekeri 3 kişiye eşit paylaştırırsan herkese 4 şeker düşer: 12 ÷ 3 = 4.',[]],
['h','toplama','Sayıları bir araya getirmektir. 5 elmana 3 elma daha eklenirse 8 elman olur: 5 + 3 = 8.',[]],
['h','çıkarma','Bir çokluktan bir kısmını ayırmaktır. 9 balondan 4\'ü patlarsa 5 balon kalır: 9 − 4 = 5.',[]],
['h','üçgen','3 kenarı ve 3 köşesi olan şekildir.',[]],
['h','kare','4 kenarı birbirine eşit ve 4 köşesi dik açı olan şekildir.',[]],
['h','dikdörtgen','4 kenarı olan, karşılıklı kenarları eşit ve köşeleri dik açı olan şekildir. Kapı ve kitap dikdörtgene benzer.',[]],
['h','daire','Köşesi ve kenarı olmayan yuvarlak şekildir.',['çember']],
['b','eşkenar üçgen','Üç kenarının uzunluğu da eşit olan üçgendir.',[]],
['b','ikizkenar üçgen','İki kenarının uzunluğu eşit olan üçgendir.',[]],
['b','çeşitkenar üçgen','Üç kenarının uzunluğu da birbirinden farklı olan üçgendir.',[]],
['b','yuvarlama','Bir sayıyı ona yakın, daha kolay bir sayıya çevirmektir. 47\'yi en yakın onluğa yuvarlarsak 50 olur; çünkü birler basamağındaki 7, 5\'ten büyüktür.',[]],
['b','sütun grafiği','Bilgileri dikdörtgen sütunlarla gösteren grafiktir. Sütun ne kadar uzunsa o değer o kadar büyüktür.',['grafik']],
['h','santimetre','Kısa uzunlukları ölçmek için kullanılan birimdir, kısaca cm yazılır. Cetvelindeki küçük çizgilerin arası 1 milimetre, büyük aralıklar 1 santimetredir.',['cm']],
['h','metre','Uzunluk ölçü birimidir, kısaca m yazılır. 1 metre = 100 santimetre.',[]],
['k','akrep','Saatteki kısa ve kalın koldur, saati gösterir.',[]],
['k','yelkovan','Saatteki uzun koldur, dakikayı gösterir.',[]],
['h','cetvel','Düz çizgi çizmeye ve uzunluk ölçmeye yarayan araçtır.',[]],
['b','pergel','Daire çizmeye yarayan, iki bacaklı bir araçtır. Bir bacağı sivri uçlu, diğerinde kalem vardır.',[]],
['b','gönye','Dik açı çizmeye ve kontrol etmeye yarayan üçgen şeklindeki cetveldir.',[]],
/* ---- FEN ---- */
['b','hücre','Canlıların yapısındaki en küçük birimdir. Bütün canlılar hücrelerden oluşur. Çok küçük oldukları için mikroskopla görülürler.',[]],
['b','mikroskop','Gözle göremediğimiz çok küçük şeyleri büyüterek görmemizi sağlayan araçtır. Hücreleri mikroskopla inceleriz.',[]],
['b','teleskop','Uzaktaki gök cisimlerini, yıldızları ve gezegenleri büyüterek görmeye yarayan araçtır.',[]],
['b','dinamometre','Kuvveti ölçmeye yarayan araçtır. İçinde bir yay vardır; yay ne kadar uzarsa kuvvet o kadar büyüktür.',[]],
['b','newton','Kuvvetin ölçü birimidir, kısaca N yazılır.',[]],
['b','kuvvet','Bir cisme uygulanan itme ya da çekmedir. Kuvvet bir cismin hızını, yönünü veya şeklini değiştirebilir.',[]],
['b','sürtünme','Birbirine değen yüzeyler arasında oluşan, hareketi zorlaştıran kuvvettir. Buz üzerinde sürtünme az olduğu için kayarız.',['sürtünme kuvveti']],
['h','uydu','Bir gezegenin etrafında dolanan gök cismidir. Ay, Dünya\'nın doğal uydusudur.',[]],
['h','gezegen','Bir yıldızın etrafında dolanan büyük gök cismidir. Dünya bir gezegendir ve Güneş\'in etrafında döner.',[]],
['h','yıldız','Kendi ışığını ve ısısını üreten gök cismidir. Güneş de bir yıldızdır.',[]],
['b','saydam','Işığı geçiren maddelere saydam denir. Pencere camı saydamdır.',[]],
['b','yarı saydam','Işığın bir kısmını geçiren maddelerdir. Buzlu cam ve yağlı kâğıt yarı saydamdır.',[]],
['b','opak','Işığı hiç geçirmeyen maddelerdir. Tahta, taş ve karton opaktır; arkalarında gölge oluşur.',[]],
['h','gölge','Işığın önüne bir cisim gelince arkasında oluşan karanlık bölgedir.',[]],
['b','erime','Katı bir maddenin ısınarak sıvıya dönüşmesidir. Buzun suya dönüşmesi erimedir.',[]],
['b','donma','Sıvı bir maddenin soğuyarak katıya dönüşmesidir. Suyun buza dönüşmesi donmadır.',[]],
['b','buharlaşma','Sıvının gaza dönüşmesidir. Islak çamaşırların kuruması buharlaşmadır.',[]],
['b','yoğuşma','Gazın sıvıya dönüşmesidir. Soğuk bardağın dışında su damlacıkları oluşması yoğuşmadır.',[]],
['b','iletken','Elektriği ileten maddelerdir. Bakır, demir gibi metaller iletkendir.',[]],
['b','yalıtkan','Elektriği iletmeyen maddelerdir. Plastik, tahta ve cam yalıtkandır.',[]],
['b','elektrik devresi','Pil, kablo, ampul ve anahtardan oluşan, elektriğin dolaştığı yoldur. Devre tamamlanınca ampul yanar.',['devre']],
['h','geri dönüşüm','Kullanılmış kâğıt, cam, plastik ve metallerin işlenip yeniden kullanılmasıdır. Doğayı korur.',[]],
['k','mevsim','Yılın dört bölümünden her biridir: ilkbahar, yaz, sonbahar ve kış.',['mevsimler']],
/* ---- DİN KÜLTÜRÜ ---- */
['h','esmaü\'l hüsna','Allah\'ın güzel isimleridir. Örneğin Rahman (çok merhametli), Halık (yaratan), Rezzak (rızık veren).',['esmaül hüsna','esma ül hüsna']],
['h','kıble','Namaz kılarken yöneldiğimiz yön, yani Kâbe\'nin bulunduğu yöndür.',[]],
['h','abdest','Namazdan önce belli yerlerimizi yıkayarak yaptığımız temizliktir: eller, ağız, burun, yüz, kollar, baş ve ayaklar.',[]],
['h','ezan','Namaz vaktinin girdiğini bildiren ve Müslümanları namaza çağıran sözlerdir.',[]],
['b','mihrap','Camide kıble yönünü gösteren, imamın namaz kıldırdığı oyuktur.',[]],
['b','minber','Camide cuma ve bayram hutbelerinin okunduğu merdivenli yerdir.',[]],
['b','minare','Caminin yanındaki, ezanın okunduğu ince uzun kuledir.',[]],
['b','şadırvan','Cami avlusunda abdest almak için yapılmış çeşmedir.',[]],
['b','kürsü','Camide vaaz verilen, yüksekçe oturma yeridir.',[]],
['b','hat','Güzel yazı sanatıdır. Kur\'an ayetleri ve dualar hat sanatıyla çok güzel yazılır.',['hat sanatı']],
['b','ebru','Su üzerine boyalar damlatılıp desen yapıldıktan sonra bu desenin kâğıda aktarıldığı sanattır.',[]],
['b','tezhip','Kitapları ve yazıları altın yaldızla süsleme sanatıdır.',[]],
['b','çini','Desenli, sırlı ve renkli toprak süs plakalarıdır. Camilerin duvarlarında görürüz.',[]],
['h','vahiy','Allah\'ın, peygamberlerine melek Cebrail aracılığıyla mesajlarını bildirmesidir.',[]],
['h','sure','Kur\'an-ı Kerim\'in bölümlerine sure denir. Kur\'an\'da 114 sure vardır.',[]],
['h','ayet','Surelerin içindeki her bir cümleye, yani bölüme ayet denir.',[]],
['h','hicret','Peygamberimizin ve Müslümanların Mekke\'den Medine\'ye göç etmesidir.',[]],
['h','sahabe','Peygamberimizi görüp ona inanan Müslümanlardır. Hz. Ebu Bekir, Hz. Bilal gibi.',[]],
['h','hadis','Peygamberimizin sözlerine, davranışlarına ve onayladığı şeylere hadis denir.',[]],
['h','kâbe','Mekke\'deki, Müslümanların namazda yöneldiği kutsal yapıdır. Hz. İbrahim ve oğlu Hz. İsmail tarafından yapılmıştır.',['kabe']],
['h','besmele','"Bismillâhirrahmânirrahîm" sözüdür. Anlamı: Rahman ve Rahim olan Allah\'ın adıyla. İşlere başlarken söyleriz.',[]],
['h','dua','Allah\'a yalvarmak, O\'ndan bir şey istemek ve O\'na şükretmektir.',[]],
['h','peygamber','Allah\'ın, insanlara doğru yolu göstermek için seçtiği elçilerdir. Son peygamber Hz. Muhammed\'dir.',[]],
/* ---- TÜRKÇE ---- */
['h','eş anlamlı','Yazılışı farklı ama anlamı aynı olan kelimelerdir: cevap–yanıt, siyah–kara.',['eş anlam','es anlamli']],
['h','zıt anlamlı','Anlamca birbirinin karşıtı olan kelimelerdir: büyük–küçük, sıcak–soğuk.',['zıt anlam']],
['b','eş sesli','Yazılışı ve okunuşu aynı ama anlamı farklı kelimelerdir. "Yüz" hem bir sayı hem de suratımızdır.',['eş sesli kelime']],
['b','ana fikir','Bir metinde yazarın bize vermek istediği asıl mesajdır.',['ana düşünce']],
['b','konu','Bir metinde neyin anlatıldığıdır, yani metnin kısaca ne hakkında olduğudur.',[]],
['k','hece','Kelimeleri söylerken ağzımızın bir kez açılıp kapanmasıyla çıkan ses birimidir. "Ki-tap" 2 hecedir.',[]],
['k','sesli harf','Türkçede 8 sesli harf vardır: a, e, ı, i, o, ö, u, ü.',['ünlü']],
['k','sessiz harf','Sesli harfler dışındaki 21 harftir: b, c, ç, d, f, g, ğ, h, j, k, l, m, n, p, r, s, ş, t, v, y, z.',['ünsüz']],
['h','alfabe','Bir dildeki harflerin belli bir sırayla dizilmesidir. Türk alfabesinde 29 harf vardır.',[]],
['h','noktalama işaretleri','Yazıda cümleleri doğru okumamıza yardım eden işaretlerdir: nokta, virgül, soru işareti, ünlem gibi.',['noktalama']],
['h','özel isim','Bir tek varlığa verilen isimlerdir: Asel, Ankara, Türkiye. Büyük harfle başlar.',['özel ad']],
['b','deyim','Kelimelerin gerçek anlamından farklı, ilginç bir anlam kazandığı kalıplaşmış sözlerdir. "Göz atmak" bakmak demektir.',[]],
['b','atasözü','Atalarımızın tecrübeyle söylediği, öğüt veren kısa sözlerdir: "Damlaya damlaya göl olur."',[]],
/* ---- SOSYAL / HAYAT ---- */
['h','başkent','Bir ülkenin yönetildiği şehirdir. Türkiye\'nin başkenti Ankara\'dır.',[]],
['h','atatürk','Mustafa Kemal Atatürk, Türkiye Cumhuriyeti\'nin kurucusu ve ilk cumhurbaşkanıdır.',['mustafa kemal']],
['h','cumhuriyet','Halkın kendi yöneticilerini seçimle belirlediği yönetim şeklidir. Türkiye\'de cumhuriyet 29 Ekim 1923\'te ilan edildi.',[]],
['k','112','Acil durumlarda aradığımız numaradır: ambulans, itfaiye ve polis için.',['acil']],
['h','deprem','Yerin altındaki hareketler yüzünden yeryüzünün sallanmasıdır. Deprem anında "çök, kapan, tutun" yaparız.',[]],
/* ---- İNGİLİZCE ---- */
['b','subject','İngilizcede "subject" ders demektir. Örneğin "My favourite subject is art": En sevdiğim ders resim.',[]],
['h','hello','"Hello" İngilizcede "Merhaba" demektir.',[]],
['h','thank you','"Thank you" İngilizcede "Teşekkür ederim" demektir.',[]],
['b','o\'clock','İngilizcede saat tam olduğunda kullanılır. "It\'s three o\'clock" saat tam üç demektir.',['oclock']],
['b','half past','İngilizcede saat buçuk demektir. "It\'s half past five" saat beş buçuk demektir.',[]],
['b','quarter','İngilizcede çeyrek demektir. "Quarter past eight" sekizi çeyrek geçiyor demektir.',[]],
/* ---- RESİM ---- */
['h','perspektif','Resimde derinlik hissi vermektir. Uzaktaki şeyler küçük, yakındakiler büyük çizilir; yollar uzakta bir noktada birleşir.',[]],
['h','simetri','Bir şeklin iki yarısının ayna görüntüsü gibi aynı olmasıdır. Kelebeğin kanatları simetriktir.',[]],
['h','ufuk çizgisi','Gökyüzü ile yerin birleşiyor gibi göründüğü çizgidir.',['ufuk']],
['h','ana renkler','Kırmızı, sarı ve mavi ana renklerdir. Diğer renkler bunları karıştırarak elde edilir.',[]],
['h','ara renkler','İki ana rengin karışımıyla oluşan renklerdir: turuncu (kırmızı + sarı), yeşil (sarı + mavi), mor (kırmızı + mavi).',[]],
['h','portre','Bir insanın yüzünü anlatan resimdir.',[]]];

/* ---------- Sor Bakalım arayüzü (Erva ve Asel ortak) ---------- */
const SOZ_V=(window.DIN_AGE==='kucuk')?'female-04':'male-01';
const trl=s=>String(s).toLocaleLowerCase('tr');
const fold=s=>trl(s).replace(/[âà]/g,'a').replace(/[îı]/g,'i').replace(/[ûü]/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const STOP=/\b(nedir|nelerdir|ne demek|ne demektir|neydi|ne ise yarar|ne ise yariyor|ne anlama gelir|ne anlama geliyor|nasil|ne|bu|bir|mi|mu|kimdir|nerede|nereye|anlat|bana|soyle|acikla|hakkinda|denir|ne denir)\b/g;
const lev=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;const d=[...Array(n+1).keys()];for(let i=1;i<=m;i++){let p=d[0];d[0]=i;for(let j=1;j<=n;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[n]};
function sozBul(q){const Q=fold(q).replace(STOP,' ').replace(/\s+/g,' ').trim();if(!Q)return{hit:null,near:[]};
 const mine=e=>e[0]==='h'||(window.DIN_AGE==='kucuk'?e[0]==='k':e[0]==='b');
 const keys=SOZ.map((e,i)=>({i,e,ks:[e[1],...e[3]].map(fold)}));let best=null,bs=99;
 for(const x of keys)for(const k of x.ks){let s=99;if(Q===k)s=0;else if((' '+Q+' ').includes(' '+k+' '))s=1+(10-Math.min(10,k.length))/20;else if(k.length>4&&Q.length>3&&(k.includes(Q)))s=2;else if(k.length>4){const l=lev(Q,k);if(l<=2)s=2+l}
  if(s<99&&!mine(x.e))s+=.5;if(s<bs){bs=s;best=x}}
 const near=keys.map(x=>({x,d:Math.min(...x.ks.map(k=>lev(Q.slice(0,k.length+2),k)))})).filter(o=>mine(o.x.e)&&o.d<=2).sort((a,b)=>a.d-b.d).slice(0,3).map(o=>o.x);
 return{hit:bs<5?best:null,near,Q}}
let SA=null;
function sozCal(i,txt){try{speechSynthesis.cancel()}catch(e){}if(!SA)SA=new Audio();SA.onerror=()=>{try{const u=new SpeechSynthesisUtterance(txt);u.lang='tr-TR';speechSynthesis.speak(u)}catch(e){}};SA.src=`../din/soz/${SOZ_V}/${i}.mp3`;const p=SA.play();if(p&&p.catch)p.catch(()=>{})}
function sorAc(){let hist=[];try{hist=JSON.parse(localStorage.getItem('sor-gecmis')||'[]')}catch(e){}
 const ex=(window.DIN_AGE==='kucuk'?['hece','kesir','uydu','kıble','simetri']:['iletki','yoğuşma','opak','mihrap','ana fikir']);
 modal(`<div class="sor"><h2>Sor Bakalım</h2><p class="muted">Aklına takılan bir kelimeyi ya da soruyu yaz. Örnek: "${ex[0]} nedir?"</p>
 <div class="sorbar"><input id="sq" placeholder="Sorunu yaz..." autocomplete="off" enterkeyhint="search">${('webkitSpeechRecognition' in window||'SpeechRecognition' in window)?'<button class="btn ghost" id="smic" aria-label="Sesle sor">🎤</button>':''}<button class="btn" id="sgo">Sor</button></div>
 <div id="sres"><div class="chips">${ex.map(e=>`<button class="chip2" data-q="${e}">${e}</button>`).join('')}</div>${hist.length?`<p class="muted">Son sorduklarım: ${hist.slice(0,6).map(h=>`<button class="chip2" data-q="${esc(h)}">${esc(h)}</button>`).join(' ')}</p>`:''}</div>
 <div class="acts"><button class="btn ghost" id="mc">Kapat</button></div></div>`);
 const run=q=>{q=(q||'').trim();if(!q)return;$('#sq').value=q;const r=sozBul(q);hist=[q,...hist.filter(h=>h!==q)].slice(0,10);try{localStorage.setItem('sor-gecmis',JSON.stringify(hist))}catch(e){}
  if(r.hit){const e=r.hit.e;$('#sres').innerHTML=`<div class="sans"><b>${esc(e[1][0].toLocaleUpperCase('tr')+e[1].slice(1))}</b><p>${esc(e[2])}</p><button class="btn sm" id="sdn">🔊 Dinle</button></div>`;sozCal(r.hit.i,e[1]+'. '+e[2]);$('#sdn').onclick=()=>sozCal(r.hit.i,e[1]+'. '+e[2]);if(typeof track==='function')track('Sordu | '+e[1])}
  else{$('#sres').innerHTML=`<div class="sans no"><b>Bunu henüz bilmiyorum.</b><p>Sorunu ${window.DIN_AGE==='kucuk'?'annene ve babana':'babana'} ilettim, sana o anlatacak. ${r.near.length?'Belki şunlardan birini mi demek istedin?':''}</p><div class="chips">${r.near.map(x=>`<button class="chip2" data-q="${esc(x.e[1])}">${esc(x.e[1])}</button>`).join('')}</div></div>`;if(typeof track==='function')track('CEVAPSIZ SORU | '+q.slice(0,80))}
  $$('#sres .chip2').forEach(b=>b.onclick=()=>run(b.dataset.q))};
 $('#sgo').onclick=()=>run($('#sq').value);$('#sq').onkeydown=e=>{if(e.key==='Enter')run($('#sq').value)};$('#mc').onclick=()=>{try{SA&&SA.pause()}catch(e){}closeModal()};
 $$('#sres .chip2').forEach(b=>b.onclick=()=>run(b.dataset.q));
 if($('#smic'))$('#smic').onclick=()=>{try{const R=new(window.SpeechRecognition||window.webkitSpeechRecognition)();R.lang='tr-TR';R.interimResults=false;$('#smic').textContent='…';R.onresult=e=>{run(e.results[0][0].transcript)};R.onend=()=>{$('#smic').textContent='🎤'};R.onerror=()=>{$('#smic').textContent='🎤';toast('Ses anlaşılamadı, yazarak sorabilirsin')};R.start()}catch(e){toast('Bu cihazda sesle sorma çalışmıyor, yazarak sor')}};
 setTimeout(()=>{try{$('#sq').focus()}catch(e){}},200)}
(function(){const b=document.createElement('button');b.id='sorfab';b.setAttribute('aria-label','Sor Bakalım');b.innerHTML='<span>?</span><em>Sor</em>';b.onclick=sorAc;document.body.appendChild(b);
 const st=document.createElement('style');st.textContent=`#sorfab{position:fixed;right:14px;bottom:calc(var(--navh,0px) + 16px + env(safe-area-inset-bottom));z-index:40;width:62px;height:62px;border-radius:50%;border:0;background:#f2b632;color:#3a2a00;box-shadow:0 4px 14px rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;cursor:pointer}
 #sorfab span{font-size:1.6rem;line-height:1}#sorfab em{font-style:normal;font-size:.7rem}
 .sor h2{margin-top:0}.sorbar{display:flex;gap:8px}.sorbar input{flex:1;min-width:0;font:600 1.05rem inherit;padding:12px;border:2px solid #e6dccb;border-radius:12px}.sorbar .btn{padding:10px 14px}
 .chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.chip2{border:1px solid #e6dccb;background:#fff;border-radius:99px;padding:5px 12px;font-weight:700;cursor:pointer}
 .sans{background:#e9f5ff;border:2px solid #9ed0f5;border-radius:16px;padding:12px 14px;margin:12px 0}.sans b{font-size:1.2rem}.sans p{font-size:1.08rem;line-height:1.55}.sans.no{background:#fff6d6;border-color:#f2b632}`;document.head.appendChild(st)})();
