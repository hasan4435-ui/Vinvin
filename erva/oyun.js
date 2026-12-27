/* Erva'nın Oyun Köşesi: boyama, kız/erkek giydirme, Ömer için oto yıkama (Asel'in oyunlarından uyarlandı) */
'use strict';
(()=>{
const star=(r1,r2)=>{let p='';for(let i=0;i<10;i++){const r=i%2?r2:r1,a=i*Math.PI/5-Math.PI/2;p+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)}return p+'Z'};
const SKIN=['#f6d2b8','#eac09c','#d9a57c','#b77b52'];
const HAIRC=['#5a3825','#2b1d16','#c9933e','#a5482a','#e889b5','#9b7bd0'];
const CLOTHC=['#ef6fa0','#f7a8c8','#8e6bbf','#c3a9ec','#4a90e2','#9ed0f5','#4fb36b','#f6c344','#f28c38','#e5484d','#ffffff','#2b2b2b'];
const WARD={
 sac:{n:'Saç',items:[{id:'uzun',n:'Uzun',c:0},{id:'atkuy',n:'At kuyruğu',c:0},{id:'orgu',n:'İki örgü',c:20},{id:'kisa',n:'Kısa küt',c:20},{id:'topuz',n:'Topuz',c:30},{id:'dalga',n:'Dalgalı',c:40}]},
 ust:{n:'Üst',items:[{id:'tisort',n:'Tişört',c:0},{id:'kazak',n:'Kazak',c:0},{id:'firfir',n:'Fırfırlı bluz',c:25},{id:'hirka',n:'Hırka',c:30},{id:'kalpli',n:'Kalpli tişört',c:35}]},
 alt:{n:'Alt',items:[{id:'etek',n:'Etek',c:0},{id:'pantolon',n:'Pantolon',c:0},{id:'uzunetek',n:'Uzun etek',c:25},{id:'tayt',n:'Tayt',c:20},{id:'pileli',n:'Pileli etek',c:30}]},
 elbise:{n:'Elbise',items:[{id:'yok',n:'Elbise yok',c:0},{id:'yazlik',n:'Yazlık elbise',c:30},{id:'prenses',n:'Prenses elbisesi',c:60},{id:'balerin',n:'Balerin',c:50},{id:'puantiye',n:'Puantiyeli',c:40}]},
 ayak:{n:'Ayakkabı',items:[{id:'babet',n:'Babet',c:0},{id:'spor',n:'Spor ayakkabı',c:0},{id:'bot',n:'Bot',c:25},{id:'pabuc',n:'Pabuç',c:20}]},
 aks:{n:'Aksesuar',items:[{id:'yok',n:'Yok',c:0},{id:'fiyonk',n:'Fiyonk',c:0},{id:'tac',n:'Taç',c:40},{id:'sapka',n:'Şapka',c:30},{id:'gozluk',n:'Gözlük',c:20},{id:'canta',n:'Çanta',c:25},{id:'kolye',n:'Kolye',c:20},{id:'kanat',n:'Peri kanadı',c:60}]},
 fon:{n:'Arka plan',items:[{id:'oda',n:'Oda',c:0},{id:'park',n:'Park',c:0},{id:'sahne',n:'Sahne',c:40},{id:'kale',n:'Şato',c:60}]}};
const LOOK0={skin:0,sac:'uzun',sacC:0,ust:'tisort',ustC:0,alt:'etek',altC:4,elbise:'yok',elbiseC:2,ayak:'babet',ayakC:9,aks:'fiyonk',aksC:0,fon:'oda',face:false};
const dk=(c,f=.78)=>{const n=parseInt(c.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v*f).toString(16).padStart(2,'0')).join('')};
function dollSvg(L,face,w=240){const S=SKIN[L.skin],H=HAIRC[L.sacC],U=CLOTHC[L.ustC],A=CLOTHC[L.altC],E=CLOTHC[L.elbiseC],F=CLOTHC[L.ayakC],X=CLOTHC[L.aksC],o='stroke="#3a2a4a" stroke-width="2.5" stroke-linejoin="round"';
 const fon={oda:`<rect width="240" height="440" fill="#fdf0f6"/><rect y="360" width="240" height="80" fill="#e9d6c4"/><rect x="20" y="40" width="70" height="90" rx="6" fill="#bfe3f7" stroke="#fff" stroke-width="6"/><path d="M55 40V130M20 85H90" stroke="#fff" stroke-width="4"/><circle cx="195" cy="70" r="16" fill="#f6c344"/>`,
  park:`<rect width="240" height="440" fill="#bfe8ff"/><circle cx="200" cy="50" r="24" fill="#ffd54a"/><rect y="340" width="240" height="100" fill="#8fd17a"/><circle cx="30" cy="300" r="40" fill="#4fb36b"/><rect x="24" y="300" width="12" height="50" fill="#8a5a2b"/>${[20,70,180,215].map(x=>`<circle cx="${x}" cy="${380+x%30}" r="5" fill="#ef6fa0"/>`).join('')}`,
  sahne:`<rect width="240" height="440" fill="#3a2350"/><path d="M0 0H60Q40 200 0 260ZM240 0H180Q200 200 240 260Z" fill="#c8325a"/><ellipse cx="120" cy="420" rx="120" ry="40" fill="#6e4b9a"/><path d="M120 0L60 440H180Z" fill="#fff" opacity=".12"/>${[30,90,150,210].map(x=>`<circle cx="${x}" cy="14" r="6" fill="#f6c344"/>`).join('')}`,
  kale:`<rect width="240" height="440" fill="#d7c7f2"/><path d="M20 340V170H50V150H62V170H90V150H102V170H140V150H152V170H180V150H192V170H220V340Z" fill="#b9a3e3" stroke="#8e6bbf" stroke-width="3"/><path d="M95 340V280Q120 250 145 280V340Z" fill="#8e6bbf"/><rect y="340" width="240" height="100" fill="#a5d98f"/><path d="M220 150V110L232 118L220 126" fill="#ef6fa0"/>`}[L.fon];
 const back={uzun:`<path d="M70 95Q66 40 120 38Q174 40 170 95L178 235Q120 252 62 235Z" fill="${H}" ${o}/>`,atkuy:`<path d="M160 70Q205 90 192 190Q186 215 172 222Q182 150 152 92Z" fill="${H}" ${o}/>`,
  orgu:`${[78,162].map(x=>`<g fill="${H}" ${o}>${[0,1,2,3].map(i=>`<ellipse cx="${x+(x<120?-6:6)}" cy="${135+i*24}" rx="13" ry="14"/>`).join('')}</g><circle cx="${x+(x<120?-6:6)}" cy="232" r="7" fill="${X}" ${o}/>`).join('')}`,
  kisa:`<path d="M66 95Q64 38 120 36Q176 38 174 95L172 150Q120 160 68 150Z" fill="${H}" ${o}/>`,topuz:`<circle cx="120" cy="40" r="26" fill="${H}" ${o}/>`,
  dalga:`<path d="M70 95Q60 40 120 36Q180 40 170 95Q186 130 172 160Q188 195 168 230Q120 246 72 230Q52 195 68 160Q54 130 70 95Z" fill="${H}" ${o}/>`,oglan:`<path d="M74 100Q70 44 120 42Q170 44 166 100L164 84Q120 70 76 84Z" fill="${H}" ${o}/>`}[L.sac]||'';
 const wing=L.aks==='kanat'?`<g fill="${X}" opacity=".75" ${o}><path d="M95 190Q20 110 30 200Q36 250 100 215Z"/><path d="M145 190Q220 110 210 200Q204 250 140 215Z"/><path d="M98 225Q40 260 60 290Q86 296 104 238Z"/><path d="M142 225Q200 260 180 290Q154 296 136 238Z"/></g>`:'';
 const body=`<g stroke="${S}" stroke-width="17" stroke-linecap="round" fill="none"><path d="M90 172L72 268"/><path d="M150 172L168 268"/><path d="M106 270V392"/><path d="M134 270V392"/></g><g fill="${S}"><circle cx="71" cy="272" r="11"/><circle cx="169" cy="272" r="11"/></g><rect x="111" y="132" width="18" height="30" fill="${S}"/>`;
 const top={tisort:`<path d="M88 160L58 186L72 208L88 194V268H152V194L168 208L182 186L152 160Q120 176 88 160Z" fill="${U}" ${o}/>`,
  kazak:`<path d="M88 160L64 268L82 271L92 202V268H148V202L158 271L176 268L152 160Q120 174 88 160Z" fill="${U}" ${o}/><path d="M92 260H148M66 258L82 261M158 261L174 258" stroke="${dk(U)}" stroke-width="5"/>`,
  firfir:`<path d="M88 160L58 186L72 208L88 194V268H152V194L168 208L182 186L152 160Q120 176 88 160Z" fill="${U}" ${o}/><g fill="#fff" ${o}>${[96,108,120,132,144].map((x,i)=>`<circle cx="${x}" cy="${166+Math.abs(2-i)*-2+6}" r="7"/>`).join('')}</g>`,
  hirka:`<path d="M88 160L58 186L72 208L88 194V268H152V194L168 208L182 186L152 160Q120 176 88 160Z" fill="#fff" ${o}/><path d="M88 160L64 268L82 271L92 202V268H116V170Q100 168 88 160ZM152 160L176 268L158 271L148 202V268H124V170Q140 168 152 160Z" fill="${U}" ${o}/><g fill="${dk(U)}"><circle cx="110" cy="200" r="3"/><circle cx="110" cy="225" r="3"/><circle cx="110" cy="250" r="3"/></g>`,
  gomlek:`<path d="M88 160L58 186L72 208L88 194V268H152V194L168 208L182 186L152 160Q120 176 88 160Z" fill="${U}" ${o}/><path d="M104 160L120 182L136 160L128 156L120 168L112 156Z" fill="#fff" ${o}/><path d="M120 182V266" stroke="${dk(U)}" stroke-width="2.5"/><g fill="#fff"><circle cx="124" cy="200" r="2.5"/><circle cx="124" cy="222" r="2.5"/><circle cx="124" cy="244" r="2.5"/></g>`,
  forma:`<path d="M88 160L58 186L72 208L88 194V268H152V194L168 208L182 186L152 160Q120 176 88 160Z" fill="${U}" ${o}/><path d="M58 186L72 208M182 186L168 208" stroke="#fff" stroke-width="5"/><text x="120" y="238" font-size="34" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">10</text>`,
  kalpli:`<path d="M88 160L58 186L72 208L88 194V268H152V194L168 208L182 186L152 160Q120 176 88 160Z" fill="${U}" ${o}/><path d="M120 236C96 220 100 200 112 200C117 200 120 205 120 209C120 205 123 200 128 200C140 200 144 220 120 236Z" fill="${U==='#e5484d'?'#fff':'#e5484d'}"/>`}[L.ust];
 const bot={etek:`<path d="M90 258H150L174 330H66Z" fill="${A}" ${o}/>`,pantolon:`<path d="M90 258H150L148 392H124L120 292L116 392H92Z" fill="${A}" ${o}/>`,
  uzunetek:`<path d="M90 258H150L182 386H58Z" fill="${A}" ${o}/><path d="M64 366H176" stroke="${dk(A)}" stroke-width="5"/>`,tayt:`<path d="M92 258H148L144 392H126L120 292L114 392H96Z" fill="${A}" ${o}/>`,
  sort:`<path d="M90 258H150L154 316H124L120 290L116 316H86Z" fill="${A}" ${o}/>`,esofman:`<path d="M90 258H150L148 392H124L120 292L116 392H92Z" fill="${A}" ${o}/><path d="M95 262L94 388M145 262L146 388" stroke="#fff" stroke-width="4"/>`,
  pileli:`<path d="M90 258H150L172 328H68Z" fill="${A}" ${o}/><path d="M100 260L88 328M110 260L104 328M120 260V328M130 260L136 328M140 260L152 328" stroke="${dk(A)}" stroke-width="2.5"/>`}[L.alt];
 const dress={yazlik:`<path d="M92 158L80 180L92 190V200L64 330H176L148 200V190L160 180L148 158Q120 172 92 158Z" fill="${E}" ${o}/><path d="M92 200H148" stroke="#fff" stroke-width="5"/>`,
  prenses:`<path d="M88 160Q70 160 66 188Q82 198 92 186V240Q50 330 48 380Q120 400 192 380Q190 330 148 240V186Q158 198 174 188Q170 160 152 160Q120 176 88 160Z" fill="${E}" ${o}/><path d="M92 240Q120 252 148 240M70 330Q120 350 170 330" stroke="${dk(E)}" stroke-width="4" fill="none"/>${[90,120,150].map(x=>`<circle cx="${x}" cy="${360}" r="5" fill="#fff"/>`).join('')}<circle cx="120" cy="200" r="7" fill="#f6c344" ${o}/>`,
  balerin:`<path d="M94 160Q120 172 146 160L148 250H92Z" fill="${E}" ${o}/><g fill="${E}" opacity=".85" ${o}><ellipse cx="120" cy="262" rx="70" ry="16"/><ellipse cx="120" cy="272" rx="62" ry="14"/></g>`,
  puantiye:`<path d="M92 158L80 180L92 190V200L64 330H176L148 200V190L160 180L148 158Q120 172 92 158Z" fill="${E}" ${o}/>${[[100,220],[130,215],[115,250],[88,280],[140,260],[110,300],[150,300],[80,315],[160,320],[125,322]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff"/>`).join('')}`}[L.elbise];
 const shoes={babet:`<g fill="${F}" ${o}><ellipse cx="102" cy="398" rx="15" ry="9"/><ellipse cx="138" cy="398" rx="15" ry="9"/></g>`,spor:`<g ${o}><path d="M88 400Q90 384 104 384H112V400Z" fill="${F}"/><path d="M152 400Q150 384 136 384H128V400Z" fill="${F}"/><rect x="86" y="398" width="28" height="7" rx="3" fill="#fff"/><rect x="126" y="398" width="28" height="7" rx="3" fill="#fff"/></g>`,
  bot:`<g fill="${F}" ${o}><path d="M96 352H116V404H88Q88 392 96 390Z"/><path d="M144 352H124V404H152Q152 392 144 390Z"/></g>`,pabuc:`<g fill="${F}" ${o}><path d="M88 402Q88 388 106 388Q118 388 118 402Z"/><path d="M152 402Q152 388 134 388Q122 388 122 402Z"/></g><g fill="#fff"><circle cx="104" cy="393" r="3"/><circle cx="136" cy="393" r="3"/></g>`}[L.ayak];
 const head=face?`<defs><clipPath id="hc"><circle cx="120" cy="95" r="46"/></clipPath></defs><image href="${face}" x="74" y="49" width="92" height="92" clip-path="url(#hc)" preserveAspectRatio="xMidYMid slice"/><circle cx="120" cy="95" r="46" fill="none" stroke="#3a2a4a" stroke-width="2.5"/>`
  :`<circle cx="120" cy="95" r="46" fill="${S}" stroke="#3a2a4a" stroke-width="2.5"/><g fill="#3a2a4a"><ellipse cx="103" cy="98" rx="5.5" ry="7"/><ellipse cx="137" cy="98" rx="5.5" ry="7"/></g><g fill="#fff"><circle cx="105" cy="95" r="2"/><circle cx="139" cy="95" r="2"/></g><g fill="#f49ab8" opacity=".7"><ellipse cx="94" cy="114" rx="8" ry="5"/><ellipse cx="146" cy="114" rx="8" ry="5"/></g><path d="M110 118Q120 127 130 118" stroke="#3a2a4a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const fringe=face?'':({uzun:`<path d="M74 92Q76 48 120 48Q164 48 166 92Q150 70 120 68Q92 68 74 92Z" fill="${H}" ${o}/>`,atkuy:`<path d="M72 96Q70 46 120 46Q170 46 168 96Q160 64 120 62Q84 62 72 96Z" fill="${H}" ${o}/><circle cx="160" cy="68" r="8" fill="${X}" ${o}/>`,
  orgu:`<path d="M72 96Q70 46 120 46Q170 46 168 96Q150 72 128 70L120 60L112 70Q90 72 72 96Z" fill="${H}" ${o}/>`,kisa:`<path d="M72 100Q70 46 120 46Q170 46 168 100Q140 76 120 76Q100 76 72 100Z" fill="${H}" ${o}/>`,
  topuz:`<path d="M72 96Q70 50 120 50Q170 50 168 96Q150 66 120 64Q90 66 72 96Z" fill="${H}" ${o}/>`,dalga:`<path d="M72 96Q70 46 120 46Q170 46 168 96Q155 72 140 80Q130 62 120 74Q108 62 98 80Q84 72 72 96Z" fill="${H}" ${o}/>`,oglan:`<path d="M72 90Q72 44 120 44Q168 44 168 90Q152 66 132 70Q124 60 112 70Q92 62 72 90Z" fill="${H}" ${o}/>`,kivircik:`<g fill="${H}" ${o}>${[[80,80],[90,60],[108,50],[128,48],[148,56],[160,74],[100,70],[120,64],[140,68]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14"/>`).join('')}</g>`,dikdik:`<path d="M72 92L78 56L90 68L96 42L108 60L118 36L128 58L140 40L146 64L158 50L162 70L168 92Q140 72 120 74Q98 72 72 92Z" fill="${H}" ${o}/>`})[L.sac]||'';
 const acc={fiyonk:`<g fill="${X}" ${o}><path d="M150 56L172 44L170 70Z"/><path d="M150 56L132 40L132 66Z"/><circle cx="150" cy="56" r="6"/></g>`,
  tac:`<path d="M90 56L94 30L106 46L120 24L134 46L146 30L150 56Z" fill="#f6c344" ${o}/><g fill="${X}"><circle cx="120" cy="42" r="4"/><circle cx="100" cy="48" r="3"/><circle cx="140" cy="48" r="3"/></g>`,
  sapka:`<ellipse cx="120" cy="56" rx="70" ry="13" fill="${X}" ${o}/><path d="M84 56Q86 16 120 16Q154 16 156 56Z" fill="${X}" ${o}/><path d="M86 48Q120 56 154 48" stroke="#fff" stroke-width="6" fill="none"/>`,
  gozluk:`<g fill="#fff" fill-opacity=".35" stroke="${X==='#ffffff'?'#3a2a4a':X}" stroke-width="4"><circle cx="103" cy="98" r="13"/><circle cx="137" cy="98" r="13"/><path d="M116 98H124"/></g>`,
  canta:`<path d="M160 268Q170 240 182 268" stroke="#3a2a4a" stroke-width="3" fill="none"/><rect x="154" y="266" width="34" height="28" rx="6" fill="${X}" ${o}/>`,
  kep:`<path d="M74 62Q76 26 120 26Q164 26 166 62Z" fill="${X}" ${o}/><path d="M150 60Q190 58 196 66Q170 70 150 66Z" fill="${X}" ${o}/><circle cx="120" cy="28" r="5" fill="${dk(X)}"/>`,papyon:`<g fill="${X}" ${o}><path d="M120 166L102 156V176Z"/><path d="M120 166L138 156V176Z"/><circle cx="120" cy="166" r="5"/></g>`,
  kolye:`<path d="M106 158Q120 180 134 158" stroke="#f6c344" stroke-width="3" fill="none"/><path d="M120 184C112 178 113 170 117 170C119 170 120 172 120 174C120 172 121 170 123 170C127 170 128 178 120 184Z" fill="${X}" ${o}/>`}[L.aks]||'';
 const outfit=L.elbise!=='yok'?dress:bot+top;
 return `<svg viewBox="0 0 240 440" width="${w}" class="doll">${fon}${wing}${back}${body}${shoes}${outfit}${head}${fringe}${acc}</svg>`}

/* ---------- HEDİYE PAKETİ ---------- */
const pr=(d,extra='')=>`<path class="r" d="${d}" ${extra}/>`;
const PAGES=[
{id:'hediye',n:'Hediye Kutusu',svg:`${pr('M0 0H400V400H0Z','data-bg="1"')}${pr('M70 170H330V360H70Z')}${pr('M55 130H345V175H55Z')}${pr('M180 130H220V360H180Z')}${pr('M200 130C150 60 100 80 130 125Z')}${pr('M200 130C250 60 300 80 270 125Z')}${pr('M200 130m-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0')}${pr('M95 210m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${pr('M300 300m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${pr('M120 320m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0')}${pr('M280 210m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0')}`},
{id:'kelebek',n:'Kelebek',svg:`${pr('M0 0H400V400H0Z','data-bg="1"')}${pr('M195 180C120 60 30 80 50 170C60 220 150 220 195 200Z')}${pr('M205 180C280 60 370 80 350 170C340 220 250 220 205 200Z')}${pr('M195 210C130 220 80 290 120 320C160 340 190 280 197 230Z')}${pr('M205 210C270 220 320 290 280 320C240 340 210 280 203 230Z')}${pr('M110 150m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0')}${pr('M290 150m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0')}${pr('M140 280m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${pr('M260 280m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${pr('M200 120C215 120 214 330 200 330C186 330 185 120 200 120Z')}${pr('M200 110m-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0')}<path d="M195 98Q175 60 160 55M205 98Q225 60 240 55" stroke="#3a2a4a" stroke-width="4" fill="none"/>`},
{id:'ev',n:'Şirin Ev',svg:`${pr('M0 0H400V300H0Z','data-bg="1"')}${pr('M0 300H400V400H0Z')}${pr('M340 60m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0')}${pr('M100 180H280V320H100Z')}${pr('M80 185L190 90L300 185Z')}${pr('M240 90H265V140L240 120Z')}${pr('M170 240H210V320H170Z')}${pr('M115 205H155V245H115Z')}${pr('M225 205H265V245H225Z')}${pr('M30 230C10 180 40 150 60 160C70 130 110 140 100 180C120 210 70 240 30 230Z')}${pr('M52 230H66V320H52Z')}${pr('M40 40C30 20 60 10 75 25C95 10 120 30 105 45C95 55 50 55 40 40Z')}`},
{id:'cicek',n:'Çiçek Saksısı',svg:`${pr('M0 0H400V400H0Z','data-bg="1"')}${[0,60,120,180,240,300].map(a=>{const x=200+55*Math.cos(a*Math.PI/180),y=140+55*Math.sin(a*Math.PI/180);return pr(`M${x} ${y}m-34 0a34 26 ${a} 1 0 68 0a34 26 ${a} 1 0 -68 0`)}).join('')}${pr('M200 140m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0')}${pr('M194 196H206V300H194Z')}${pr('M196 250C150 220 120 240 130 260C150 270 180 265 196 255Z')}${pr('M204 230C250 200 280 220 270 240C250 250 220 245 204 235Z')}${pr('M130 290H270L250 380H150Z')}${pr('M120 280H280V305H120Z')}`},
{id:'dondurma',n:'Dondurma',svg:`${pr('M0 0H400V400H0Z','data-bg="1"')}${pr('M140 220L200 380L260 220Z')}${pr('M200 200m-62 0a62 50 0 1 0 124 0a62 50 0 1 0 -124 0')}${pr('M160 150m-50 0a50 44 0 1 0 100 0a50 44 0 1 0 -100 0')}${pr('M240 150m-50 0a50 44 0 1 0 100 0a50 44 0 1 0 -100 0')}${pr('M200 100m-48 0a48 40 0 1 0 96 0a48 40 0 1 0 -96 0')}${pr('M200 52m-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0')}<path d="M155 260L230 250M170 300L220 292M150 230L250 300M250 230L170 330" stroke="#3a2a4a" stroke-width="3" opacity=".5"/>`},
{id:'balik',n:'Mutlu Balık',svg:`${pr('M0 0H400V400H0Z','data-bg="1"')}${pr('M80 200C120 110 260 110 300 200C260 290 120 290 80 200Z')}${pr('M300 200L370 140V260Z')}${pr('M170 130C190 90 230 95 240 135Z')}${pr('M180 270C200 310 230 300 235 265Z')}${pr('M130 190m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${pr('M200 165C215 200 215 200 200 235C230 220 230 180 200 165Z')}${pr('M245 175C258 200 258 200 245 225C268 212 268 188 245 175Z')}${pr('M60 90m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0')}${pr('M40 50m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0')}${pr('M0 340C80 320 120 360 200 340C280 320 320 360 400 340V400H0Z')}<path d="M105 225Q120 235 135 225" stroke="#3a2a4a" stroke-width="4" fill="none"/>`}];

const TOOLS={su:['Su','#4a90e2','💧'],sampuan:['Şampuan','#ef6fa0','🧴'],kopuk:['Köpük','#c3a9ec','🫧'],firca:['Fırça','#f28c38','🧽'],havlu:['Havlu','#f6c344','🧺'],fon:['Fön','#8e6bbf','💨'],tarak:['Tarak','#4fb3a5','🪮'],parlat:['Parlat','#f6c344','✨']};
function gYika(tur){const sac=tur==='sac';
 const steps=sac?[['su','Önce saçını ıslatalım. Su ile saçları ovala.'],['sampuan','Şampuanı sür ve köpürt!'],['su','Şimdi köpükleri durulayalım.'],['havlu','Havluyla güzelce kurula.'],['fon','Fönle kurut.'],['tarak','Son olarak saçlarını tara.']]
  :[['su','Arabayı ıslatalım, su sık!'],['kopuk','Köpük sür.'],['firca','Fırçayla çamurları temizle.'],['su','Köpükleri durula.'],['havlu','Havluyla kurula.'],['parlat','Parlat! Pırıl pırıl olsun.']];
 let si=0,prog=0;const look=Object.assign({},D.look,{aks:'yok',fon:'oda'});
 const target=sac?`<svg ${XMLNS} viewBox="40 10 160 210" class="ytarget" id="ysv"><g>${dollSvg(look,look.face&&FACE,240).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g><g id="dirt"></g><g id="fx"></g></svg>`
  :`<svg ${XMLNS} viewBox="0 0 400 260" class="ytarget" id="ysv"><rect width="400" height="260" fill="#dff1ff"/><rect y="200" width="400" height="60" fill="#c9ccd3"/><g><rect x="40" y="110" width="320" height="80" rx="30" fill="#4a90e2" stroke="#3a2a4a" stroke-width="3"/><path d="M100 110l40-50h120l40 50z" fill="#9ed0f5" stroke="#3a2a4a" stroke-width="3"/><path d="M150 66h48v40h-62zM210 66h48l26 40h-74z" fill="#bfe3f7"/><circle cx="110" cy="192" r="28" fill="#333"/><circle cx="110" cy="192" r="12" fill="#aaa"/><circle cx="290" cy="192" r="28" fill="#333"/><circle cx="290" cy="192" r="12" fill="#aaa"/><rect x="340" y="130" width="16" height="12" rx="3" fill="#fff3a0"/></g><g id="dirt"></g><g id="fx"></g></svg>`;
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


/* ---------- Erva'ya özel: oyun köşesi ---------- */
const XMLNS='xmlns="http://www.w3.org/2000/svg"';let GSTOP=null;const stopGame=()=>{try{GSTOP&&GSTOP()}catch(e){}GSTOP=null};
const svgUrl=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.includes('xmlns=')?s:s.replace('<svg','<svg '+XMLNS));
function galeriye(svg,n){GAL.unshift({d:svgUrl(svg),n,t:today()});if(GAL.length>30)GAL.length=30;saveGal()}
function kazan(id,ad,msg){if(!D.oyun)D.oyun={};let extra='';if(D.oyun[id]!==today()){D.oyun[id]=today();D.stars+=2;extra=' +2 yıldız!'}save();hdr();confetti();snd('alkis');track('Oyun | '+ad);toast('Aferin Erva! '+msg+extra);setTimeout(()=>speak(pickR(['Aferin','Bravo','Harikasın','Süpersin'])+' Erva!'),900)}
function gshell(title,inner){stopGame();document.body.classList.add('nofab');M().innerHTML=`<div class="oykA"><div class="shead"><button class="back" id="bk">‹ Oyun Köşesi</button><b>${title}</b></div>${inner}</div>`;$('#bk').onclick=()=>{stopGame();vOyunKosesi()}}
const gwin=(id,name,msg)=>kazan(id,name,msg);
const OYK=[['boya','Boyama','#e8664f','<rect x="14" y="14" width="72" height="72" rx="10" fill="#fff" stroke="#3a2a4a" stroke-width="3"/><path d="M50 26C34 50 30 60 50 74C70 60 66 50 50 26Z" fill="#ef6fa0"/><circle cx="32" cy="72" r="8" fill="#f6c344"/><circle cx="70" cy="34" r="8" fill="#4a90e2"/>'],
 ['giydir','Giydirme (kız / erkek)','#8e6bbf','<circle cx="34" cy="30" r="12" fill="#f6d2b8"/><path d="M22 28Q22 14 34 14Q46 14 46 28L48 50H20Z" fill="#5a3825"/><circle cx="34" cy="32" r="10" fill="#f6d2b8"/><path d="M22 46H46L52 80H16Z" fill="#ef6fa0"/><circle cx="68" cy="30" r="11" fill="#f6d2b8"/><path d="M57 26Q58 16 68 16Q78 16 79 26Q72 20 68 22Q63 20 57 26Z" fill="#2b1d16"/><path d="M56 46H80V72H56Z" fill="#4a90e2"/><path d="M58 72H66V88H58ZM70 72H78V88H70Z" fill="#3a4a6a"/>'],
 ['oto','Oto Yıkama (Ömer için)','#3f8fd2','<rect x="14" y="44" width="72" height="26" rx="10" fill="#4a90e2"/><path d="M28 44l10-14h24l10 14z" fill="#9ed0f5"/><circle cx="32" cy="72" r="8" fill="#333"/><circle cx="68" cy="72" r="8" fill="#333"/><g fill="#fff" stroke="#9ed0f5"><circle cx="30" cy="26" r="6"/><circle cx="44" cy="18" r="5"/><circle cx="58" cy="24" r="7"/></g>']];
function vOyunKosesi(){stopGame();M().innerHTML=`<div class="oykA"><h1>Oyun Köşesi</h1><p class="muted">Ders arasında biraz eğlence! Her oyunu bitirince günde bir kez +2 yıldız.</p>
 <div class="arts">${OYK.map(([id,n,c,ic])=>`<button class="art oyk" data-o="${id}" style="border-color:${c}"><svg viewBox="0 0 100 100" style="background:#fff">${ic}</svg><b>${n}</b></button>`).join('')}</div>
 ${window.PAKET?`<h2>🧩 Bulmaca ve kaçış oyunları</h2><div class="arts">${PK_ERVA.map(pkKart).join('')}</div><h2>👶 Ömer için</h2><div class="arts">${PK_OMER.map(pkKart).join('')}</div>`:''}</div>`;
 $$('.oyk').forEach(b=>b.onclick=()=>{const o=b.dataset.o;track('Oyun Köşesi | '+o);if(o.startsWith('pk_'))return pkAc(o.slice(3));o==='boya'?vEBoya():o==='giydir'?vEGiydir():gYika('oto')})}
const PK_ERVA=['ayi','labirent','anahtar','kapi','sifre','ev','gizli','kup','kutu'],PK_OMER=['balon','cicek','hayvan','oyapboz','renk','sekil','baloncuk','piyano'];
const pkKart=id=>window.PAKET&&PAKET.OYUN[id]?`<button class="art oyk" data-o="pk_${id}" style="border-color:#8e6bbf"><div style="font-size:64px;line-height:1.4;background:#fff;border-radius:12px">${PAKET.ik(id)}</div><b>${PAKET.ad(id)}</b></button>`:'';
function pkAc(id){const ad=PAKET.ad(id);gshell(ad,'<div id="pkhost" style="max-width:720px;margin:0 auto"></div>');GSTOP=PAKET.ac(id,document.getElementById('pkhost'),{kim:'erva',isim:'Erva',bitti:m=>kazan('pk-'+id,ad,m)})}
const BOYAC=['#e5484d','#f28c38','#f6c344','#ffe680','#4fb36b','#9fd36b','#4a90e2','#9ed0f5','#8e6bbf','#c3a9ec','#ef6fa0','#f7a8c8','#8a5a2b','#e7b98f','#ffffff','#2b2b2b'];
function vEBoya(id){if(!id){gshell('Boyama',`<p class="muted">Bir resim seç, renge dokun, sonra boyamak istediğin yere dokun.</p><div class="arts">${PAGES.map(p=>`<button class="art" data-id="${p.id}"><svg viewBox="0 0 400 400"><g fill="#fff" stroke="#3a2a4a" stroke-width="4" stroke-linejoin="round">${p.svg}</g></svg><b>${p.n}</b></button>`).join('')}</div>`);
  $$('.art[data-id]').forEach(b=>b.onclick=()=>vEBoya(b.dataset.id));return}
 const P=PAGES.find(p=>p.id===id);let col='#ef6fa0';const hist=[];
 gshell(P.n,`<div class="sbody"><div class="cpage"><svg viewBox="0 0 400 400" id="cp"><g fill="#fff" stroke="#3a2a4a" stroke-width="4" stroke-linejoin="round">${P.svg}</g></svg></div>
 <div class="tools"><div class="pal">${BOYAC.map(c=>`<button class="sw${c===col?' on':''}" style="background:${c}" data-c="${c}"></button>`).join('')}</div><div class="tbtns"><button class="tb" id="un">Geri al</button><button class="tb" id="clr">Temizle</button><button class="tb save" id="sv">Kaydet</button></div></div></div>`);
 $('#bk').onclick=()=>vEBoya();
 $$('.pal .sw').forEach(b=>b.onclick=()=>{col=b.dataset.c;$$('.pal .sw').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
 $$('#cp .r').forEach(r=>r.onclick=()=>{hist.push([r,r.getAttribute('fill')]);r.setAttribute('fill',col)});
 $('#un').onclick=()=>{const h=hist.pop();if(h){h[1]?h[0].setAttribute('fill',h[1]):h[0].removeAttribute('fill')}};
 $('#clr').onclick=()=>{$$('#cp .r').forEach(r=>r.removeAttribute('fill'));hist.length=0};
 $('#sv').onclick=()=>{galeriye(`<svg viewBox="0 0 400 400">${$('#cp').innerHTML}</svg>`,P.n);kazan('boya','Boyama','Boyaman galerine kaydedildi!')}}
const CINS={kiz:{sac:['uzun','atkuy','orgu','kisa','topuz','dalga'],ust:['tisort','kazak','firfir','hirka','kalpli','gomlek'],alt:['etek','pantolon','uzunetek','tayt','pileli','sort'],elbise:['yok','yazlik','prenses','balerin','puantiye'],ayak:['babet','spor','bot','pabuc'],aks:['yok','fiyonk','tac','sapka','gozluk','canta','kolye','kanat']},
 erkek:{sac:['oglan','kivircik','dikdik'],ust:['tisort','gomlek','forma','kazak','hirka'],alt:['pantolon','sort','esofman'],elbise:['yok'],ayak:['spor','bot'],aks:['yok','kep','papyon','gozluk','sapka']}};
const EKAD={oglan:'Kısa',kivircik:'Kıvırcık',dikdik:'Diken diken',gomlek:'Gömlek',forma:'Forma',sort:'Şort',esofman:'Eşofman',kep:'Kep',papyon:'Papyon'};
const itAd=(c,id)=>{const f=WARD[c]&&WARD[c].items.find(i=>i.id===id);return f?f.n:(EKAD[id]||id)};
let EG=null,EGC='sac';
function egYukle(){if(EG)return;try{EG=JSON.parse(localStorage.getItem('erva-giydir'))}catch(e){}if(!EG)EG={cins:'kiz',kiz:Object.assign({},LOOK0,{face:false}),erkek:Object.assign({},LOOK0,{sac:'oglan',sacC:1,ust:'gomlek',ustC:4,alt:'pantolon',altC:10,ayak:'spor',ayakC:9,aks:'yok',face:false})}}
const egKaydet=()=>{try{localStorage.setItem('erva-giydir',JSON.stringify(EG))}catch(e){}};
function vEGiydir(){egYukle();const C=EG.cins,Lk=EG[C],W=CINS[C],cats=Object.keys(W).filter(c=>W[c].length>1),cmap={sac:'sacC',ust:'ustC',alt:'altC',elbise:'elbiseC',ayak:'ayakC',aks:'aksC'};if(!cats.includes(EGC)&&EGC!=='ten'&&EGC!=='fon')EGC='sac';
 gshell('Giydirme',`<div class="dress"><div class="stage">${dollSvg(Lk,Lk.face&&FACE,260)}</div>
 <div class="wpanel"><div class="tabs"><button class="tab cins${C==='kiz'?' on':''}" data-g="kiz">👧 Kız</button><button class="tab cins${C==='erkek'?' on':''}" data-g="erkek">👦 Erkek</button></div>
 <div class="tabs">${cats.map(c=>`<button class="tab kat${c===EGC?' on':''}" data-c="${c}">${WARD[c].n}</button>`).join('')}<button class="tab kat${EGC==='fon'?' on':''}" data-c="fon">Arka plan</button><button class="tab kat${EGC==='ten'?' on':''}" data-c="ten">Ten</button></div>
 <div class="items">${EGC==='ten'?SKIN.map((c,i)=>`<button class="it${Lk.skin===i?' on':''}" data-skin="${i}"><span class="dot" style="background:${c}"></span></button>`).join('')+(FACE&&C==='kiz'?`<button class="it wide${Lk.face?' on':''}" id="myface"><img src="${FACE}" alt=""><span>Benim yüzüm</span></button>`:'')
  :(EGC==='fon'?WARD.fon.items.map(i=>i.id):W[EGC]).map(id=>`<button class="it${Lk[EGC]===id?' on':''}" data-id="${id}"><span>${esc(itAd(EGC,id))}</span></button>`).join('')}</div>
 ${cmap[EGC]?`<div class="cols">${(EGC==='sac'?HAIRC:CLOTHC).map((c,i)=>`<button class="sw${Lk[cmap[EGC]]===i?' on':''}" style="background:${c}" data-ci="${i}"></button>`).join('')}</div>`:''}
 <div class="acts"><button class="btn ghost" id="rnd">Sürpriz kombin</button><button class="btn" id="sv">Galeriye kaydet</button></div></div></div>`);
 $$('.cins').forEach(b=>b.onclick=()=>{EG.cins=b.dataset.g;egKaydet();vEGiydir()});
 $$('.kat').forEach(b=>b.onclick=()=>{EGC=b.dataset.c;vEGiydir()});
 $$('.it[data-skin]').forEach(b=>b.onclick=()=>{Lk.skin=+b.dataset.skin;egKaydet();vEGiydir()});if($('#myface'))$('#myface').onclick=()=>{Lk.face=!Lk.face;egKaydet();vEGiydir()};
 $$('.it[data-id]').forEach(b=>b.onclick=()=>{Lk[EGC]=b.dataset.id;if(EGC==='ust'||EGC==='alt')Lk.elbise='yok';egKaydet();vEGiydir()});
 $$('.cols .sw').forEach(b=>b.onclick=()=>{Lk[cmap[EGC]]=+b.dataset.ci;egKaydet();vEGiydir()});
 $('#rnd').onclick=()=>{for(const c of Object.keys(W))Lk[c]=pickR(W[c]);if(C==='kiz'&&Math.random()<.6)Lk.elbise='yok';Lk.fon=pickR(WARD.fon.items).id;for(const k of ['ustC','altC','elbiseC','ayakC','aksC'])Lk[k]=R(0,CLOTHC.length-1);Lk.sacC=R(0,HAIRC.length-1);egKaydet();vEGiydir()};
 $('#sv').onclick=()=>{galeriye(dollSvg(Lk,Lk.face&&FACE,240),C==='kiz'?'Kız kombini':'Erkek kombini');kazan('giydir','Giydirme','Kombinin galerine kaydedildi!')}}
window.vOyunKosesi=vOyunKosesi;window.stopOyun=stopGame;

})();
