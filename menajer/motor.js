'use strict';
/* Teknik Direktör 02/03 — oyun motoru: kadro, maç, sezon, transfer, gözlemci, altyapı, yönetim, kariyer */
let G=null;
const rnd=()=>Math.random(),ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),rf=(a,b)=>a+rnd()*(b-a),pick=a=>a[Math.floor(rnd()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ATTR=['bit','pas','tek','hiz','day','mar','kap','kaf','kar','poz','ref','hav','bir'];
const ATTR_AD={bit:'Bitiricilik',pas:'Pas',tek:'Teknik',hiz:'Hız',day:'Dayanıklılık',mar:'Markaj',kap:'Top kapma',kaf:'Kafa',kar:'Karar',poz:'Pozisyon',ref:'Refleks',hav:'Hava hakimiyeti',bir:'Bire bir'};
const MEVKI_AD={GK:'K',DR:'D Sğ',DL:'D Sl',DC:'D M',DM:'DOS',MC:'OS M',MR:'OS Sğ',ML:'OS Sl',AMC:'OOS',FC:'FV'};
const grupOf=m=>m==='GK'?'K':(m==='DC'||m==='DR'||m==='DL')?'D':m==='FC'?'F':'M';
const DIZILIS={'4-4-2':['GK','DR','DC','DC','DL','MR','MC','MC','ML','FC','FC'],'4-3-3':['GK','DR','DC','DC','DL','DM','MC','MC','MR','ML','FC'],
 '4-5-1':['GK','DR','DC','DC','DL','MR','MC','DM','MC','ML','FC'],'3-5-2':['GK','DC','DC','DC','MR','MC','DM','MC','ML','FC','FC'],
 '5-3-2':['GK','DR','DC','DC','DC','DL','MC','DM','MC','FC','FC'],'4-2-3-1':['GK','DR','DC','DC','DL','DM','DM','MR','AMC','ML','FC']};
const SEZ_HAFTA=34;
const KUPA_HAFTA={8:'Son 16',14:'Çeyrek final',24:'Yarı final',30:'Final'};
const LIG2=['Konyaspor','Çaykur Rizespor','Akçaabat Sebatspor','Sivasspor','Kayserispor','Antalyaspor','Karşıyaka','Sakaryaspor','Manisaspor','Ankaraspor','Erzurumspor','Vanspor','Kardemir Karabükspor','Yimpaş Yozgatspor','Mersin İdmanyurdu','Eskişehirspor'];
const LIG2_SEHIR={'Konyaspor':'Konya','Çaykur Rizespor':'Rize','Akçaabat Sebatspor':'Trabzon','Sivasspor':'Sivas','Kayserispor':'Kayseri','Antalyaspor':'Antalya','Karşıyaka':'İzmir','Sakaryaspor':'Adapazarı','Manisaspor':'Manisa','Ankaraspor':'Ankara','Erzurumspor':'Erzurum','Vanspor':'Van','Kardemir Karabükspor':'Karabük','Yimpaş Yozgatspor':'Yozgat','Mersin İdmanyurdu':'Mersin','Eskişehirspor':'Eskişehir'};
/* uydurma isim havuzları (yabancı gözlem bölgeleri ve altyapı gençleri) */
const ISIM={TUR:[['Emre','Burak','Murat','Serkan','Mehmet','Ahmet','Hakan','Volkan','Onur','Kerem','Barış','Caner','Gökhan','Uğur','Tolga','Oğuz','Sinan','Erkan','Cem','Yasin','Ozan','Kaan','Batuhan','Furkan','Taner','Engin','Erdem','Halil','Yunus','Alper','Arda','Selim','Tarık','Koray','Umut','Deniz','Ercan','Ferhat','Mert','Doğan'],['Yıldız','Kaya','Demir','Çelik','Şahin','Aydın','Öztürk','Arslan','Doğan','Kılıç','Aslan','Çetin','Kara','Koç','Kurt','Özdemir','Polat','Erdoğan','Güneş','Bulut','Ateş','Tekin','Uysal','Aksoy','Keskin','Taş','Yalçın','Ünal','Sarı','Coşkun','Duman','Akın','Turan','Bozkurt','Özkan','Sezer','Karaca','Erbil','Tuna','Gül']],
 BRA:[['Adriano','Marcelo','Rodrigo','Fábio','Leandro','Thiago','Diego','Anderson','Washington','Alex','Edu','Júlio','Wagner','Cléber','Renato','Gilberto','Everton','Douglas','Paulo','Sérgio'],['da Silva','Santos','Souza','Oliveira','Pereira','Costa','Ferreira','Lima','Gomes','Ribeiro','Carvalho','Almeida','Rocha','Barbosa','Nunes','Moreira','Cardoso','Teixeira','Moura','Vieira']],
 AFR:[['Kwame','Emmanuel','Samuel','Joseph','Ibrahim','Moussa','Abdoulaye','Kofi','Yaw','Daniel','Patrick','Jonathan','Mamadou','Ousmane','Lamine','Victor','Isaac','Stephen','Augustine','Chinedu'],['Mensah','Owusu','Diallo','Traoré','Koné','Okafor','Eto','Boateng','Asamoah','Ndiaye','Sow','Camara','Adeyemi','Nwankwo','Bamba','Touré','Kamara','Sarpong','Oduya','Keita']],
 BAL:[['Marko','Nikola','Dragan','Goran','Ivan','Stefan','Bojan','Zoran','Aleksandar','Dejan','Milan','Vlado','Igor','Petar','Ilija','Darko','Lazar','Ognjen','Edin','Mirsad'],['Petrović','Jovanović','Nikolić','Ilić','Marković','Stojanović','Popescu','Ionescu','Georgiev','Dimitrov','Hoxha','Kovačević','Babić','Hadžić','Stanković','Lazarov','Tomić','Ristić','Mitrov','Krasić']],
 DAV:[['Andriy','Sergey','Dmitri','Pavel','Tomasz','Marek','Piotr','Jan','Martin','Lukáš','Roman','Oleg','Viktor','Michal','Radek','Kamil','Artem','Yuri','Bartosz','Jakub'],['Shevchuk','Ivanov','Petrov','Kowalski','Nowak','Novák','Dvořák','Horváth','Kuzmin','Smirnov','Zieliński','Wiśniewski','Černý','Krejčí','Bondar','Lewandowski','Kozák','Moroz','Sokolov','Pospíšil']],
 BAV:[['Jan','Thomas','Kevin','Pieter','Luc','Nicolas','Julien','Sebastian','Marco','Tiago','Nuno','Ruben','Jesper','Lars','Mikkel','Stefan','Bart','Wim','Sander','Hugo'],['de Jong','Janssen','Peeters','Dubois','Lambert','Müller','Schmidt','Fischer','Silva','Mendes','Ferreira','Nielsen','Hansen','Jensen','van Dijk','Claes','Martin','Bernard','Weber','Vermeulen']],
 GAM:[['Juan','Martín','Diego','Pablo','Sebastián','Nicolás','Gonzalo','Matías','Federico','Carlos','Andrés','Luis','Javier','Facundo','Mauricio','Cristian','Leonardo','Hernán','Gustavo','Darío'],['González','Rodríguez','Fernández','López','Martínez','Sánchez','Pérez','Gómez','Díaz','Álvarez','Romero','Torres','Ruiz','Ramírez','Castro','Acosta','Medina','Herrera','Suárez','Rojas']]};
const BOLGE={TUR:{ad:'Süper Lig',u:['TUR']},TUR2:{ad:'Türkiye alt ligleri',u:['TUR']},BRA:{ad:'Brezilya',u:['BRA']},AFR:{ad:'Afrika',u:['NGA','GHA','CMR','SEN','CIV','MLI']},BAL:{ad:'Balkanlar',u:['SCG','BUL','ROU','MKD','ALB','BIH','CRO']},DAV:{ad:'Doğu Avrupa',u:['UKR','RUS','POL','CZE','SVK','HUN']},BAV:{ad:'Batı Avrupa',u:['NED','BEL','FRA','GER','POR','DEN']},GAM:{ad:'Güney Amerika',u:['ARG','URU','COL','CHI','PAR']},AVR:{ad:'Avrupa devleri',u:['ESP','ITA','ENG','GER','FRA','NED','POR']},AVT:{ad:'Avrupa\'daki Türkler',u:['TUR']}};
const YD_KULUP={BRA:['Porto Alegre AC','Recife EC','Campinas FC','Curitiba SC'],AFR:['Lagos United','Accra Stars','Douala Athletic','Dakar FC'],BAL:['Novi Grad','Plovdiv Lokomotiv','Craiova Sport','Skopje FK'],DAV:['Kharkiv Metal','Łódź Sport','Ostrava Banik','Kazan Rubin FC'],BAV:['Utrecht Stad','Liège Royale','Nantes Atlantique FC','Braga Minho'],GAM:['Rosario Central FC','Montevideo Wanderers FC','Medellín Nacional FC','La Plata Gimnasia']};
const PROF={K:{bit:.25,pas:.55,tek:.4,hiz:.55,day:.7,mar:.3,kap:.3,kaf:.45,kar:.9,poz:.95,ref:1.08,hav:1,bir:1},D:{bit:.45,pas:.75,tek:.7,hiz:.9,day:.95,mar:1.1,kap:1.1,kaf:1.05,kar:.95,poz:1.08,ref:.15,hav:.15,bir:.15},
 M:{bit:.75,pas:1.1,tek:1.05,hiz:.9,day:1,mar:.75,kap:.85,kaf:.7,kar:1.08,poz:.9,ref:.15,hav:.15,bir:.15},F:{bit:1.15,pas:.8,tek:1,hiz:1,day:.9,mar:.4,kap:.45,kaf:.95,kar:.95,poz:.75,ref:.15,hav:.15,bir:.15}};
/* ---------- yardımcılar ---------- */
var NAT_OY={},NAT_K={};
const K=id=>G.kulupler.find(k=>k.id===id)||NAT_K[id];
const P=id=>G.oy[id]||NAT_OY[id];
const kadro=kid=>Object.values(G.oy).filter(p=>p.k===kid);
const benimKulup=()=>G.menajer.kulup&&K(G.menajer.kulup);
const sezonAd=()=>G.yil+'/'+String(G.yil+1).slice(2);
const ligKulupleri=()=>G.kulupler.filter(k=>k.lig===1);
function deger(p){const base=55000*Math.pow(1.75,(p.ca-45)/4.5);let f=1;if(p.y<=21)f*=1+Math.max(0,p.pa-p.ca)/22;else if(p.y<=24)f*=1+Math.max(0,p.pa-p.ca)/40;if(p.y>=30)f*=.75;if(p.y>=32)f*=.6;if(p.y>=34)f*=.5;
 const kal=p.sz-(G.yil+1);if(kal<=0)f*=.55;else if(kal===1)f*=.8;return Math.max(5000,Math.round(base*f/5000)*5000)}
function maasHesap(p){return Math.max(300,Math.round(400*Math.pow(1.62,(p.ca-40)/5)/50)*50)}
const para=n=>{if(n===Infinity)return '∞';const a=Math.abs(n),s=n<0?'-':'';return s+(a>=1e6?(a/1e6).toFixed(a>=1e7?1:2).replace('.',',').replace(/,?0+$/,'')+' milyon €':String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' €')};
function yeniIsim(bolge){const L=ISIM[bolge==='TUR2'?'TUR':bolge]||ISIM.TUR;return pick(L[0])+' '+pick(L[1])}
function oyuncuUret(o){const grp=grupOf(o.m);const at={};for(const k of ATTR)at[k]=clamp(Math.round(o.ca/5*PROF[grp][k]+rf(-2.2,2.2)),1,20);
 const p=Object.assign({id:G.sonId=(G.sonId||0)+1,ad:yeniIsim(o.bolge||'TUR'),u:'TUR',y:20,m:'MC',k:null,ca:50,pa:55,sz:G.yil+2},o,{a:at});ilkle(p);G.oy[p.id]=p;return p}
function ilkle(p){p.mor=p.mor||14;p.kond=p.kond??100;p.sak=p.sak||0;p.ceza=p.ceza||0;p.s=p.s||{m:0,g:0,a:0,r:0,sy:0,kr:0};p.maas=p.maas||maasHesap(p);p.form=p.form||[]}
function ozellikOlcekle(p,yeni){const r=yeni/Math.max(1,p.ca);for(const k of ATTR){const g=grupOf(p.m);const hedef=yeni/5*PROF[g][k];p.a[k]=clamp(Math.round(p.a[k]*r*.6+hedef*.4+rf(-.6,.6)),1,20)}p.ca=yeni}
/* ---------- yeni oyun ---------- */
function yeniOyun(menajerAd,kulupId,hile){
 const V=JSON.parse(JSON.stringify(VERI));
 G={v:1,yil:2002,hafta:0,kulupler:V.clubs.map(c=>Object.assign(c,{lig:c.lig??1,bakiye:c.bakiye*1e6,borc:c.borc*1e6,tb:c.tb*1e6,mb:c.mb*1000,gecen:0})),oy:{},sonId:0,
  menajer:{ad:menajerAd||'Teknik Direktör',kulup:kulupId,itibar:50,guven:65,gecmis:[],kupalar:[],teklifler:[],issiz:0},hile:Object.assign({para:false,torpil:false},hile||{}),
  gelen:[],gozlemci:[],adaylar:[],bilinen:{},rapor:{},taktik:{dizilis:'4-4-2',zihniyet:'dengeli',ilk11:[],yedek:[]},liste:{},teklif:[],sonuclar:[],kupa:null,lig2:LIG2.slice(),istat:{},kayit:Date.now()};
 for(const p of V.players){ilkle(p);G.oy[p.id]=p;G.sonId=Math.max(G.sonId,p.id)}
 for(const p of Object.values(G.oy)){const k=K(p.k);p.maas=Math.round(maasHesap(p)*(0.8+(k?k.rep:70)/250)/50)*50;if(p.k==='YD:AVT'||(k&&k.lig===0))G.bilinen[p.id]=1}
 yurtdisiUret();adayUret();
 const ben=K(kulupId);G.menajer.itibar=clamp(Math.round(30+ben.rep*.35),35,70);
 fiksturOlustur();kupaKur(true);beklentiBelirle();avrIlk();
 for(const k of ligKulupleri())gencAlimi(k,true);
 otoKadro();
 mesaj('Hoş geldiniz',`${ben.ad} yönetim kurulu sizi yeni teknik direktör olarak selamlıyor.\n\nSezon hedefi: <b>${G.beklenti[ben.id].ad}</b>.\nTransfer bütçesi: <b>${para(tbGoster())}</b>.\n\nHazırlık döneminde transfer yapabilirsiniz. Hazır olunca "Devam" düğmesine basın.`,'yonetim');
 mesaj('Kadronuz','Kadronuz otomatik dizildi. Taktik ekranından diziliş ve ilk 11\'i değiştirebilirsiniz. Diğer kulüplerin oyuncularının özelliklerini tam görmek için gözlemci gönderin.','bilgi');
 kaydet()}
function tbGoster(){return G.hile.para?Infinity:Math.max(0,benimKulup().tb)}
function yurtdisiUret(){for(const b of ['BRA','AFR','BAL','DAV','BAV','GAM'])for(let i=0;i<24;i++){const y=ri(17,30);const ca=ri(44,74);const pa=y<=21?Math.min(90,ca+ri(4,22)):y<=24?ca+ri(0,8):ca;
  const m=pick(['GK','DC','DC','DR','DL','DM','MC','MC','MR','ML','AMC','FC','FC','FC']);oyuncuUret({bolge:b,u:pick(BOLGE[b].u),y,m,ca,pa,k:'YD:'+b,yk:pick(YD_KULUP[b]),sz:G.yil+ri(1,3)})}
 for(let i=0;i<30;i++){const y=ri(17,23);const ca=ri(38,58);oyuncuUret({bolge:'TUR2',u:'TUR',y,m:pick(['GK','DC','DR','DL','MC','MR','ML','AMC','FC','FC']),ca,pa:Math.min(86,ca+ri(5,26)),k:'YD:TUR2',yk:pick(LIG2)+' (1. Lig)',sz:G.yil+ri(1,3)})}}
function adayUret(){G.adaylar=[];for(let i=0;i<6;i++){const yet=ri(6,19);G.adaylar.push({id:'g'+(G.sonId++),ad:yeniIsim('TUR'),yet,maas:Math.round(300+yet*yet*6),uzman:pick(Object.keys(BOLGE))})}}
/* ---------- fikstür ---------- */
function fiksturOlustur(){const T=ligKulupleri().map(k=>k.id).sort(()=>rnd()-.5);const n=T.length,R=[];let arr=T.slice();
 for(let r=0;r<n-1;r++){const w=[];for(let i=0;i<n/2;i++){const a=arr[i],b=arr[n-1-i];w.push(r%2?{e:b,d:a}:{e:a,d:b})}R.push(w);arr=[arr[0],arr[n-1],...arr.slice(1,n-1)]}
 const ikinci=R.map(w=>w.map(m=>({e:m.d,d:m.e})));G.fikstur=[...R,...ikinci].map(w=>w.map(m=>Object.assign(m,{oyn:false})));G.sonuclar=[]}
function hTarih(h){const d=new Date(G.yil,7,10);d.setDate(d.getDate()+(h-1)*7+(h>17?28:0));return d}
const tarihStr=d=>d.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
function bugun(){return G.hafta===0?new Date(G.yil,6,20):G.hafta>SEZ_HAFTA?new Date(G.yil+1,5,1):hTarih(G.hafta)}
/* ---------- lig tablosu ---------- */
function tablo(){const T={};for(const k of ligKulupleri())T[k.id]={id:k.id,o:0,g:0,b:0,m:0,a:0,y:0,p:0,form:[]};
 for(const w of G.fikstur)for(const m of w)if(m.oyn){const e=T[m.e],d=T[m.d];if(!e||!d)continue;e.o++;d.o++;e.a+=m.se;e.y+=m.sd;d.a+=m.sd;d.y+=m.se;
  if(m.se>m.sd){e.g++;d.m++;e.p+=3;e.form.push('G');d.form.push('M')}else if(m.se<m.sd){d.g++;e.m++;d.p+=3;e.form.push('M');d.form.push('G')}else{e.b++;d.b++;e.p++;d.p++;e.form.push('B');d.form.push('B')}}
 return Object.values(T).sort((a,b)=>b.p-a.p||(b.a-b.y)-(a.a-a.y)||b.a-a.a||K(a.id).ad.localeCompare(K(b.id).ad,'tr'))}
/* ---------- kadro seçimi ---------- */
function uygun(m,slot){if(m===slot)return 1;const gm=grupOf(m),gs=grupOf(slot);if(gm==='K'||gs==='K')return .02;
 if(gm===gs){if(gs==='D'&&((m==='DC')!==(slot==='DC')))return .82;return .88}
 if((m==='DM'&&slot==='DC')||(m==='DC'&&slot==='DM'))return .82;if((m==='AMC'&&slot==='FC')||(m==='FC'&&slot==='AMC'))return .85;
 if((m==='MR'||m==='ML')&&slot==='FC')return .78;if(slot==='MR'||slot==='ML'){if(m==='DR'&&slot==='MR'||m==='DL'&&slot==='ML')return .8}return .55}
function guc(p){const mot=felsefeCarpan(p)*(p.motive>=G.hafta?1.04:1)*(p.k===G.menajer.kulup&&G.ekip&&G.ekip.yardimci?1+Math.max(0,G.ekip.yardimci.yet-8)*.004:1);const pr=G.prim&&G.prim.h===G.hafta&&p.k===G.menajer.kulup?1+G.prim.b:1;return p.ca*(0.8+0.2*p.kond/100)*(0.93+0.07*p.mor/20)*mot*pr}
const oynayabilir=p=>p&&!p.sak&&!p.ceza&&!p.kadroDisi;
function enIyi11(kid,diz){const S=DIZILIS[diz||'4-4-2'];const L=kadro(kid).filter(p=>oynayabilir(p)&&!p.genc);const kul=new Set(),ilk=[];const benim=G.menajer&&kid===G.menajer.kulup;
 const sira=S.map((s,i)=>({s,i})).sort((a,b)=>(a.s==='GK'?-1:0)-(b.s==='GK'?-1:0));
 for(const {s,i} of sira){let best=null,bv=-1;for(const p of L){if(kul.has(p.id))continue;const v=guc(p)*uygun(p.m,s)*(benim&&p.sure==='az'?.35:1);if(v>bv){bv=v;best=p}}if(best){kul.add(best.id);ilk[i]=best.id}}
 const yedek=L.filter(p=>!kul.has(p.id)).sort((a,b)=>guc(b)*(benim&&p_on(b)?2:1)-guc(a)*(benim&&p_on(a)?2:1));const yd=[];const gk=yedek.find(p=>p.m==='GK');if(gk)yd.push(gk.id);for(const p of yedek)if(yd.length<7&&!yd.includes(p.id))yd.push(p.id);
 return {ilk11:ilk.filter(Boolean),yedek:yd}}
const p_on=p=>p.sure==='az'||p.sure==='ara';
/* forma planı: cok = düzenli oynasın, ara = iki maçta bir, az = genelde yedek */
const SURE_AD={cok:'⬆️ Düzenli oynasın',ara:'🔁 Arada oynasın',az:'⬇️ Az oynasın'};
const aradaSira=p=>((G.hafta||0)+p.id)%2===0;
function otoKadro(){const b=enIyi11(G.menajer.kulup,G.taktik.dizilis);sozluEkle(b);G.taktik.ilk11=b.ilk11;G.taktik.yedek=b.yedek}
/* forma sözü verilen oyuncuları ilk 11'e koy */
function sozluEkle(b){const S=DIZILIS[G.taktik.dizilis||'4-4-2'];const soz=kadro(G.menajer.kulup).filter(p=>(p.soz||p.sure==='cok'||(p.sure==='ara'&&aradaSira(p)))&&oynayabilir(p)&&!p.genc&&!b.ilk11.includes(p.id)).sort((a,b)=>(b.soz?2:b.sure==='cok'?1:0)-(a.soz?2:a.sure==='cok'?1:0));
 for(const p of soz){let bj=-1,bv=-1;b.ilk11.forEach((id,j)=>{const q=P(id);if(!q||q.soz||(q.sure==='cok'&&!p.soz))return;if((S[j]==='GK')!==(p.m==='GK'))return;const v=uygun(p.m,S[j])*100-guc(q)*.1;if(v>bv){bv=v;bj=j}});
  if(bj>=0&&bv>30){const cik=b.ilk11[bj];b.ilk11[bj]=p.id;b.yedek=[cik,...b.yedek.filter(x=>x!==p.id&&x!==cik)].slice(0,7)}}}
function kadroGecerli(){const t=G.taktik;const ok=t.ilk11.length===11&&t.ilk11.every(id=>{const p=P(id);return p&&p.k===G.menajer.kulup&&oynayabilir(p)});if(!ok)otoKadro();else t.yedek=t.yedek.filter(id=>{const p=P(id);return p&&p.k===G.menajer.kulup&&oynayabilir(p)&&!t.ilk11.includes(id)})}
/* ---------- takım gücü ---------- */
const ort=(a)=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function takimGucu(kid,ilk,diz,zih){const S=DIZILIS[diz];const D=[],M=[],A=[];let Kp=50;
 ilk.forEach((id,i)=>{const p=P(id);if(!p)return;const s=S[i]||'MC',u=uygun(p.m,s),f=(0.82+0.18*p.kond/100)*(0.94+0.06*p.mor/20)*u,a=p.a;
  if(s==='GK')Kp=ort([a.ref,a.hav,a.bir,a.poz])*5*f;
  else if(grupOf(s)==='D'){D.push(ort([a.mar,a.kap,a.kaf,a.poz,a.hiz])*5*f);if(s!=='DC')M.push(ort([a.pas,a.day,a.hiz])*5*f*.5)}
  else if(s==='FC'){A.push(ort([a.bit,a.hiz,a.tek,a.kaf,a.kar])*5*f)}
  else{M.push(ort([a.pas,a.tek,a.kar,a.day,a.kap])*5*f);if(s==='AMC'||s==='MR'||s==='ML')A.push(ort([a.bit,a.hiz,a.tek,a.pas])*5*f*.75);if(s==='DM')D.push(ort([a.mar,a.kap,a.poz])*5*f*.6)}});
 const eksik=11-ilk.length;let def=.62*ort(D)+.38*Kp,mid=ort(M),att=ort(A);
 if(zih==='savunma'){def*=1.07;att*=.9;mid*=.98}if(zih==='hucum'){att*=1.08;def*=.92}
 const ceza=1-eksik*.08;return {def:def*ceza,mid:mid*ceza,att:att*ceza}}
/* ---------- maç motoru ---------- */
function macHazirla(e,d,kupa){const t=G.taktik,ben=G.menajer.kulup;
 const tk=kid=>{if(kid===ben){if(G.taktik.oto!==false)otoKadro();kadroGecerli();return {ilk:t.ilk11.slice(),yed:t.yedek.slice(),diz:t.dizilis,zih:t.zihniyet}}const k=K(kid);const diz=k.diz||(k.diz=pick(['4-4-2','4-4-2','4-3-3','4-5-1','3-5-2','4-2-3-1']));const b=enIyi11(kid,diz);return {ilk:b.ilk11,yed:b.yedek,diz,zih:'dengeli'}};
 const M={e,d,kupa:!!kupa,dk:0,se:0,sd:0,olay:[],T:{e:tk(e),d:tk(d)},deg:{e:0,d:0},kart:{},gol:{},asist:{},bitti:false,ist:{e:{sut:0,isabet:0,top:0},d:{sut:0,isabet:0,top:0}}};
 if(!kupa&&ben!==e&&ben!==d){M.T.e.zih=yapayZihniyet(e,d);M.T.d.zih=yapayZihniyet(d,e)}
 return M}
function yapayZihniyet(a,b){const ra=K(a).rep,rb=K(b).rep;return ra-rb>12?'hucum':rb-ra>15?'savunma':'dengeli'}
function guclerHesap(M){const g={};for(const s of ['e','d']){const t=M.T[s];g[s]=takimGucu(M[s],t.ilk,t.diz,t.zih)}const ev=K(M.e);const evf=1.07+ev.taraftar/450;g.e.att*=evf;g.e.mid*=evf;g.e.def*=1.05;M.g=g}
function dakika(M,anlat){M.dk++;const dk=M.dk;if(dk===1||dk%15===0)guclerHesap(M);const g=M.g;
 const pe=Math.pow(g.e.mid,2.2)/(Math.pow(g.e.mid,2.2)+Math.pow(g.d.mid,2.2));if(rnd()<pe)M.ist.e.top++;else M.ist.d.top++;
 if(rnd()<0.36){const s=rnd()<pe?'e':'d',o=s==='e'?'d':'e';const c=g[s].att/(g[s].att+g[o].def);
  if(rnd()<0.48*c*2*0.55){M.ist[s].sut++;const T=M.T[s];const atan=golcuSec(T),asist=asistSec(T,atan);const pg=0.37*Math.pow(c/0.5,1.1);
   const isabet=rnd()<0.45+c*.2;if(isabet)M.ist[s].isabet++;
   if(isabet&&rnd()<pg/0.55){M['s'+s]++;M.gol[atan]=(M.gol[atan]||0)+1;if(asist)M.asist[asist]=(M.asist[asist]||0)+1;M.olay.push({dk,t:'gol',s,p:atan,a:asist,txt:golCumle(atan,asist,s,M)})}
   else if(anlat)M.olay.push({dk,t:isabet?'kurtaris':'sut',s,p:atan,txt:isabet?kurtarisCumle(atan,M,o):kacanCumle(atan)})}
  else if(anlat&&rnd()<.25)M.olay.push({dk,t:'atak',s,txt:atakCumle(M,s)})}
 for(const s of ['e','d']){const T=M.T[s];
  if(rnd()<0.0072){const id=pick(T.ilk.slice(1));if(id){M.kart[id]=(M.kart[id]||0)+1;const p=P(id);if(M.kart[id]>=2){T.ilk=T.ilk.filter(x=>x!==id);M.olay.push({dk,t:'kirmizi',s,p:id,txt:`${p.ad} ikinci sarı kartı gördü ve oyundan atıldı! ${K(M[s]).ad} 10 kişi.`});guclerHesap(M)}else M.olay.push({dk,t:'sari',s,p:id,txt:`${p.ad} sarı kart gördü.`})}}
  if(rnd()<0.00035){const id=pick(T.ilk.slice(1));if(id){const p=P(id);M.kart[id]=3;T.ilk=T.ilk.filter(x=>x!==id);M.olay.push({dk,t:'kirmizi',s,p:id,txt:`${p.ad} direkt kırmızı kart gördü!`});guclerHesap(M)}}
  if(rnd()<0.0011){const id=pick(T.ilk);if(id){const p=P(id);p.sak=ri(1,6);M.olay.push({dk,t:'sakat',s,p:id,txt:`${p.ad} sakatlandı (${p.sak} hafta).`});degisiklik(M,s,id,null,true)}}}
 if(dk>=60&&dk<=80&&rnd()<0.06)for(const s of ['e','d'])if(M[s]!==G.menajer.kulup&&M.deg[s]<3&&rnd()<.5){const T=M.T[s];const yor=T.ilk.slice(1).map(P).sort((a,b)=>a.kond-b.kond)[0];if(yor)degisiklik(M,s,yor.id,null,false)}
 if(dk>=90){M.bitti=true;if(M.kupa&&(M.ilk?(M.se+M.ilk.sd===M.sd+M.ilk.se&&M.ilk.sd===M.sd):M.se===M.sd)){const pe2=.5+(K(M.e).rep-K(M.d).rep)/400;let a=0,b=0;for(let i=0;i<5;i++){if(rnd()<.75)a++;if(rnd()<.75)b++}while(a===b){if(rnd()<pe2)a++;else b++}M.pen=[a,b];M.olay.push({dk:90,t:'pen',txt:`Maç penaltılara gitti… ${K(M.e).ad} ${a}-${b} ${K(M.d).ad}`})}}}
function degisiklik(M,s,cikan,giren,zorunlu){const T=M.T[s];if(M.deg[s]>=3&&!zorunlu){return false}if(M.deg[s]>=3){T.ilk=T.ilk.filter(x=>x!==cikan);guclerHesap(M);return false}
 const i=T.ilk.indexOf(cikan);if(i<0)return false;const S=DIZILIS[T.diz];const slot=S[i]||'MC';
 if(!giren){const c=T.yed.map(P).filter(p=>p&&oynayabilir(p)).sort((a,b)=>guc(b)*uygun(b.m,slot)-guc(a)*uygun(a.m,slot))[0];if(!c){T.ilk.splice(i,1);guclerHesap(M);return false}giren=c.id}
 T.ilk[i]=giren;T.yed=T.yed.filter(x=>x!==giren);M.deg[s]++;(M.oynayan=M.oynayan||{})[giren]=1;M.olay.push({dk:M.dk,t:'degisiklik',s,txt:`Oyuncu değişikliği (${K(M[s]).kisa}): ${P(giren).ad} girdi, ${P(cikan).ad} çıktı.`});guclerHesap(M);return true}
function golcuSec(T){const S=DIZILIS[T.diz];const w=T.ilk.map((id,i)=>{const p=P(id),s=S[i]||'MC';const pw={GK:0,DC:.3,DR:.35,DL:.35,DM:.55,MC:.9,MR:1.25,ML:1.25,AMC:1.7,FC:2.3}[s];return Math.pow(p.a.bit+p.a.tek*.3,1.1)*pw});return ag(T.ilk,w)}
function asistSec(T,atan){if(rnd()<.22)return null;const w=T.ilk.map(id=>id===atan?0:Math.pow(P(id).a.pas,2)*(P(id).m==='GK'?.05:1));return ag(T.ilk,w)}
function ag(L,w){const t=w.reduce((a,b)=>a+b,0);let r=rnd()*t;for(let i=0;i<L.length;i++){r-=w[i];if(r<=0)return L[i]}return L[L.length-1]}
const SOYAD=id=>{const a=P(id).ad.split(' ');return a.length>1?a[a.length-1]:a[0]};
function golCumle(id,as,s,M){const p=P(id),A=as&&P(as);const t=[`GOOOL! ${p.ad} topu ağlara gönderiyor!`,`GOL! ${A?A.ad+' ile güzel paslaştı, ':''}${p.ad} vuruşunu yaptı ve top filelerde!`,`${p.ad}… GOOOL! Kaleci çaresiz!`,`Ceza sahasında karambol… ${p.ad} son noktayı koyuyor! GOL!`,`${A?A.ad+'\'ın ortasında ':''}${p.ad} kafayı vurdu… GOL!`];
 return pick(t)+` (${K(M.e).kisa} ${M.se}-${M.sd} ${K(M.d).kisa})`}
function kurtarisCumle(id,M,o){const gk=P(M.T[o].ilk[0]);return pick([`${P(id).ad} şut çekti, ${gk?gk.ad:'kaleci'} güzel kurtardı.`,`${P(id).ad}'ın sert vuruşunu ${gk?gk.ad:'kaleci'} kornere çeliyor.`,`${P(id).ad} kaleciyle karşı karşıya… ${gk?gk.ad:'Kaleci'} geçit vermiyor!`])}
function kacanCumle(id){return pick([`${P(id).ad} şut çekti, top auta gitti.`,`${P(id).ad} vurdu, top üstten dışarı.`,`${P(id).ad}'ın vuruşu direğin yanından az farkla dışarıda!`,`${P(id).ad} kafa vuruşu… az farkla dışarı.`])}
function atakCumle(M,s){const T=M.T[s];const p=P(pick(T.ilk.slice(1)));return pick([`${K(M[s]).ad} baskılı oynuyor, ${p.ad} topla ilerliyor.`,`${p.ad} sağ kanattan ortaladı, savunma uzaklaştırdı.`,`${p.ad} ceza sahası önünde faul yaptırdı.`,`${K(M[s]).kisa} kontra atağa çıktı ama ofsayt!`])}
function macSimule(M,anlat){guclerHesap(M);while(!M.bitti)dakika(M,anlat);return M}
function macBitir(M){/* istatistik, kondisyon, puanlar */const ben=G.menajer.kulup;
 for(const s of ['e','d']){const T=M.T[s];const oy=new Set([...T.ilk,...Object.keys(M.oynayan||{}).map(Number).filter(id=>P(id)&&P(id).k===M[s])]);
  const benim=s==='e'?M.se:M.sd,rak=s==='e'?M.sd:M.se;
  for(const id of oy){const p=P(id);if(!p)continue;p.s.m++;p.kond=clamp(p.kond-ri(14,24)+Math.round(p.a.day/2),35,100);
   let r=6.3+(M.gol[id]||0)*1+(M.asist[id]||0)*.6+(benim>rak?.35:benim<rak?-.35:0)+rf(-.6,.6);if(p.m==='GK')r+=rak===0?.8:-.35*rak;if(M.kart[id]>=2)r-=1;r=clamp(r,3.5,10);
   p.s.r+=r;p.form.push(+r.toFixed(1));if(p.form.length>5)p.form.shift();p.s.g+=M.gol[id]||0;p.s.a+=M.asist[id]||0;
   if(benim>rak)p.mor=clamp(p.mor+1,1,20);else if(benim<rak)p.mor=clamp(p.mor-1,1,20)}
  for(const [id,n] of Object.entries(M.kart)){const p=P(+id);if(!p||p.k!==M[s])continue;if(n>=2){p.s.kr++;p.ceza=n===3?ri(2,3):1;p._cy=G.hafta}else{p.s.sy++;if(p.s.sy%4===0){p.ceza=1;p._cy=G.hafta}}}}
 if(M.e===ben||M.d===ben){const s=M.e===ben?'e':'d';const g=s==='e'?M.se:M.sd,r=s==='e'?M.sd:M.se;const win=M.pen?((s==='e')===(M.pen[0]>M.pen[1])):g>r;
  G.menajer.guven=clamp(G.menajer.guven+(win?2:g===r&&!M.pen?0:-2.5),0,100)}}
/* ---------- kupa ---------- */
function kupaKur(ilk){let L;if(ilk)L=ligKulupleri().slice().sort((a,b)=>b.rep-a.rep).slice(0,16).map(k=>k.id);else{const t=G.sonTablo||tablo();L=t.slice(0,16).map(x=>x.id)}
 L.sort(()=>rnd()-.5);G.kupa={tur:0,esl:[],kalan:L,sonuc:[]};kupaEsle()}
function kupaEsle(){const L=G.kupa.kalan.slice().sort(()=>rnd()-.5);G.kupa.esl=[];for(let i=0;i<L.length;i+=2)G.kupa.esl.push({e:L[i],d:L[i+1],oyn:false})}
/* ---------- haftalık akış ---------- */
function haftaMaclari(){if(G.hafta<1||G.hafta>SEZ_HAFTA)return [];const L=[];const ben=G.menajer.kulup;
 if(KUPA_HAFTA[G.hafta]&&G.kupa&&G.kupa.esl.length)for(const m of G.kupa.esl)if(!m.oyn&&(m.e===ben||m.d===ben))L.push({kupa:true,m});
 if(G.avr)for(const m of G.avr.maclar)if(m.h===G.hafta&&!m.oyn&&(m.e===ben||m.d===ben)){if(m.ilkId){const a=G.avr.maclar.find(x=>x.id===m.ilkId);m.ilk={se:a.se,sd:a.sd}}L.push({kupa:!!m.ko,avr:true,m})}
 for(const m of G.fikstur[G.hafta-1])if(!m.oyn&&(m.e===ben||m.d===ben))L.push({kupa:false,m});return L}
function benimMacSonuc(rec,M){rec.m.se=M.se;rec.m.sd=M.sd;rec.m.oyn=true;if(M.pen)rec.m.pen=M.pen;macBitir(M);primOde(M);G.sonMac=ozetMac(M,rec.kupa)}
function ozetMac(M,kupa){return {e:M.e,d:M.d,se:M.se,sd:M.sd,pen:M.pen,kupa,hafta:G.hafta,olay:M.olay.filter(o=>['gol','kirmizi','sakat','pen'].includes(o.t)).map(o=>({dk:o.dk,t:o.t,s:o.s,txt:o.txt})),ist:M.ist}}
function haftayiTamamla(){/* kalan maçlar + haftalık işlemler */const ben=G.menajer.kulup;
 if(KUPA_HAFTA[G.hafta]&&G.kupa){for(const m of G.kupa.esl)if(!m.oyn){const M=macSimule(macHazirla(m.e,m.d,true));m.se=M.se;m.sd=M.sd;m.pen=M.pen;m.oyn=true;macBitir(M)}
  const kaz=G.kupa.esl.map(m=>m.pen?(m.pen[0]>m.pen[1]?m.e:m.d):m.se>m.sd?m.e:m.d);G.kupa.sonuc.push({tur:KUPA_HAFTA[G.hafta],esl:G.kupa.esl.map(m=>Object.assign({},m))});
  if(ben&&G.kupa.kalan.includes(ben)&&!kaz.includes(ben))mesaj('Kupaya veda',`Türkiye Kupası ${KUPA_HAFTA[G.hafta]} turunda elendik.`,'mac');
  G.kupa.kalan=kaz;G.kupa.tur++;if(kaz.length===1){G.kupa.sampiyon=kaz[0];G.kupa.esl=[];mesaj('Türkiye Kupası',`${K(kaz[0]).ad} Türkiye Kupası'nı kazandı!`,'mac');if(kaz[0]===ben){G.menajer.kupalar.push('Türkiye Kupası '+sezonAd());G.menajer.itibar=clamp(G.menajer.itibar+5,0,100);G.menajer.guven=clamp(G.menajer.guven+15,0,100)}}else kupaEsle()}
 avrHafta(G.hafta);
 for(const m of G.fikstur[G.hafta-1])if(!m.oyn){const M=macSimule(macHazirla(m.e,m.d,false));m.se=M.se;m.sd=M.sd;m.oyn=true;macBitir(M)}
 haftalikIslemler();G.hafta++;if(G.hafta>SEZ_HAFTA)sezonSonu();bekleyenTamamla();kaydet()}
function haftalikIslemler(){const ben=G.menajer.kulup;
 for(const p of Object.values(G.oy)){if(p.k&&String(p.k).startsWith('YD'))continue;{const kk=K(p.k);const bn=p.k===G.menajer.kulup;p.kond=clamp(p.kond+28+(kk&&kk.cim?4*kk.cim:0)+(bn?Math.round(ekipYet('kondisyon')/3):0),0,100);if(p.sak>0)p.sak--;if(p.sak>0&&kk&&kk.saglik&&rnd()<.3*kk.saglik)p.sak--;if(p.sak>0&&bn&&rnd()<ekipYet('saglik')*.025)p.sak--}if(p.ceza>0&&p._cy!==G.hafta)p.ceza=Math.max(0,p.ceza-1);
  if(p.y<=23&&p.ca<p.pa&&rnd()<.12){const k=K(p.k);const yeni=Math.min(p.pa,p.ca+1);ozellikOlcekle(p,yeni)}}
 finans();if(pencereAcik()){yapayTransferler();gelenTeklifler();if(rnd()<.35)avrupaTransfer()}eskiMesajTemizle();gozlemciHafta();yonetimHafta();milliTeklifKontrol();milliHafta();heyetRaporHafta();isTeklifHafta();if(pencereAcik())digerTransferler();insaatHafta();olaylarHafta();sozTakip();vaatTakip();kiraRaporu();moralHafta();konusmaOlaylari();haberAkisi();if(G.menajer.kulup&&G.hafta>=1){const sm=benimSonrakiMac();if(sm&&((DERBI.includes(sm.rakip)&&DERBI.includes(G.menajer.kulup))||rnd()<.18))basinToplantisi('Basın toplantısı: '+K(sm.rakip).ad+' maçı öncesi',`${K(sm.rakip).ad} maçı öncesi gazeteciler sizi bekliyor.`)}
 if([10,24,30,33].includes(G.hafta)&&ben){const bit=kadro(ben).filter(p=>p.sz<=G.yil+1&&!p.kiralik&&!p.genc);if(bit.length)mesaj('⏳ Sözleşmesi bitecekler: '+bit.length+' oyuncu',`Bu sezon sonunda sözleşmesi bitecek oyuncular:\n${bit.map(p=>`• ${p.ad} (${p.y}, ${MEVKI_AD[p.m]})`).join('\n')}\n\nKadro ekranının en üstünden tek tek ya da hepsini birden yenileyebilirsiniz.${(G.ayar||{}).otoSoz!==false?' Otomatik uzatma açık: önemli oyuncular sezon sonunda kendiliğinden uzatılacak.':''}`,'sozlesme')}
 if(false){const bit=kadro(ben||'').filter(p=>p.sz<=G.yil+1);if(bit.length)mesaj('Sözleşmeler',`Sezon sonunda sözleşmesi bitecek oyuncular: ${bit.map(p=>p.ad).join(', ')}.\nYenilemezseniz bedelsiz ayrılırlar. Oyuncu ekranından "Sözleşme yenile" diyebilirsiniz.`,'kadro')}
 if(G.hafta===2||G.hafta===19)mesaj('Transferde son hafta!','Transfer dönemi gelecek hafta sonunda kapanıyor. Almak ya da satmak istediğiniz oyuncu varsa acele edin.','transfer');
 if(G.hafta===3||G.hafta===20)mesaj('Transfer dönemi kapandı',G.hafta===3?'Yaz transfer dönemi kapandı. Ara transfer dönemi 17. haftadan sonra açılacak. Serbest oyuncuları her zaman alabilirsiniz.':'Ara transfer dönemi kapandı. Bir sonraki dönem sezon sonunda açılacak.','transfer');
 if(G.hafta===17)mesaj('Devre arası','Ligin ilk yarısı tamamlandı. Ara transfer dönemi açık (18-20. haftalar).','bilgi')}
function pencereAcik(){return G.hafta===0||G.hafta<=3||(G.hafta>=17&&G.hafta<=20)}
function finans(){const t=tablo();for(const k of ligKulupleri()){const L=kadro(k.id);const maas=L.reduce((a,p)=>a+(p.kiralik?p.maas*p.kiralik.pay:p.maas),0);
  const evde=G.hafta>=1&&G.fikstur[G.hafta-1]&&G.fikstur[G.hafta-1].some(m=>m.e===k.id);const sira=t.findIndex(x=>x.id===k.id)+1;
  const doluluk=clamp(.35+k.taraftar/40+(10-sira)/60,.2,1);const gise=evde?k.kap*doluluk*(6+k.rep/12):0;const tv=Math.pow(k.rep/100,2)*95000;const sponsor=k.rep*900;const faiz=k.borc*.0014;
  const gelir=gise*(1+.15*(k.loca||0))+tv+sponsor+(k.magaza||0)*45000,gider=maas+faiz+(k.id===G.menajer.kulup?ekipMaasToplam()+G.gozlemci.reduce((a,g)=>a+(g.maas||0),0):0);k.bakiye+=gelir-gider;k.hGelir=gelir;k.hGider=gider;k.hGise=gise;k.hMaas=maas;
  if(k.bakiye<-1.5e6&&rnd()<.3){k.borc+=1e6;k.bakiye+=1e6}}}
/* ---------- transfer ---------- */
function ilkOnBes(kid){return kadro(kid).sort((a,b)=>b.ca-a.ca).slice(0,14).map(p=>p.id)}
function sorulanFiyat(p){let f=deger(p);if(String(p.k).startsWith('YD'))return Math.round(f*.9/5000)*5000;if(p.k===null)return 0;
 if(ilkOnBes(p.k).includes(p.id))f*=1.35;if(K(p.k)&&K(p.k).lig===0)f*=1.2;if(G.liste[p.id]||p.listede)f*=.8;const kal=p.sz-(G.yil+1);if(kal<=0)f*=.6;if(G.hile.torpil)f*=.75;return Math.round(f/5000)*5000}
function teklifDegerlendir(p,ucret){const ask=sorulanFiyat(p);if(p.k===null)return {d:'serbest'};const k=K(p.k);
 if(!G.hile.torpil&&k&&k.rep-benimKulup().rep>18&&p.ca>=70)return {d:'red',m:`${k.ad} yıldız oyuncusunu bir rakibe satmak istemiyor.`};
 if(ucret>=ask)return {d:'kabul',ask};if(ucret>=ask*.72)return {d:'karsi',ask,m:`${k?k.ad:p.yk} ${para(ask)} istiyor.`};return {d:'red',ask,m:`${k?k.ad:p.yk} teklifinizi yetersiz buldu.`}}
function oyuncuIstiyorMu(p){if(G.hile.torpil)return true;const ben=benimKulup();const k=p.k&&K(p.k);if(k&&k.lig===0&&p.ca>ben.rep&&p.u!=='TUR')return false;const hisRep=k?k.rep:String(p.k).startsWith('YD')?45:30;return ben.rep>=hisRep-15||p.ca<hisRep-5}
function maasTalep(p){const ben=benimKulup();const k=p.k&&K(p.k);let w=maasHesap(p)*(1+((k?k.rep:45)-ben.rep)/220)*rf(.95,1.12);if(G.hile.torpil)w*=.8;if(p.k===null)w*=.9;return Math.max(300,Math.round(w/50)*50)}
function yilTalep(p){return p.y<=23?4:p.y<=29?3:p.y<=32?2:1}
function sozlesmeDene(p,maas,yil,talep){if(maas>=talep*.97)return 'kabul';if(maas>=talep*.88&&rnd()<.5)return 'kabul';return maas<talep*.7?'kizdi':'red'}
function maasToplam(kid){return kadro(kid).reduce((a,p)=>a+(p.kiralik&&p.k===kid?p.maas*p.kiralik.pay:p.maas),0)}
function transferYap(p,ucret,maas,yil){const ben=benimKulup();const eski=p.k;
 if(eski&&!String(eski).startsWith('YD')){const s=K(eski);s.bakiye+=ucret;s.tb+=ucret*.5}
 if(!G.hile.para){ben.bakiye-=ucret;ben.tb-=ucret}
 p.k=ben.id;p.maas=maas;p.sz=G.yil+1+yil-(G.hafta>17?1:0);p.mor=16;delete p.listede;delete p.yk;delete p.kiralik;delete p.genc;G.bilinen[p.id]=1;
 G.istat.transfer=(G.istat.transfer||0)+1;if(p.ca>=70)p._yeniT=1;if(p.ca>=76){haber(`✍ ${ben.ad}, ${p.ad} transferini resmen açıkladı! İmza töreni yapıldı.`)}mesaj('Transfer tamam',`${p.ad} ${para(ucret)} bedelle kadromuza katıldı. Haftalık maaşı ${para(maas)}, sözleşmesi ${p.sz} yazına kadar.`,'transfer');
 haber(`${p.ad}, ${eski&&K(eski)?K(eski).ad:p.yk||'serbest'} kulübünden ${ben.ad}'a ${para(ucret)} bedelle transfer oldu.`)}
function kiralikYap(p,pay){const ben=benimKulup();p.kiralik={from:p.k,pay};p.k=ben.id;G.bilinen[p.id]=1;mesaj('Kiralık',`${p.ad} sezon sonuna kadar kiralandı. Maaşının %${Math.round(pay*100)}'ını biz ödüyoruz.`,'transfer')}
function oyuncuSat(p,alici,ucret){const ben=benimKulup();if(!G.hile.para){ben.bakiye+=ucret;ben.tb+=ucret*.5}else{ben.bakiye+=ucret}p.k=alici;delete p.listede;delete G.liste[p.id];
 G.taktik.ilk11=G.taktik.ilk11.filter(x=>x!==p.id);G.taktik.yedek=G.taktik.yedek.filter(x=>x!==p.id);
 haber(`${p.ad}, ${ben.ad}'tan ${K(alici).ad}'a ${para(ucret)} bedelle transfer oldu.`)}
function serbestBirak(p){const ben=benimKulup();const kal=Math.max(0,p.sz-(G.yil+1));const tazminat=Math.round(p.maas*52*kal*.5);if(!G.hile.para)ben.bakiye-=tazminat;p.k=null;delete p.listede;
 G.taktik.ilk11=G.taktik.ilk11.filter(x=>x!==p.id);G.taktik.yedek=G.taktik.yedek.filter(x=>x!==p.id);mesaj('Sözleşme feshi',`${p.ad} ile yollar ayrıldı. Ödenen tazminat: ${para(tazminat)}.`,'kadro')}
function yapayTransferler(){const ben=G.menajer.kulup;
 for(const k of ligKulupleri()){if(k.id===ben||rnd()>.1)continue;const L=kadro(k.id);const grp=['K','D','M','F'][ri(0,3)];const mine=L.filter(p=>grupOf(p.m)===grp).sort((a,b)=>b.ca-a.ca);const hedefCa=(mine[1]||mine[0]||{ca:50}).ca+2;
  const aday=Object.values(G.oy).filter(p=>p.k!==k.id&&p.k!==ben&&grupOf(p.m)===grp&&p.ca>=hedefCa&&p.ca<=hedefCa+8&&!(p.kiralik)&&!p.anlasti&&p.k!=='YD:AVT'&&!(K(p.k)&&K(p.k).lig===0)&&(p.k===null||String(p.k).startsWith('YD')||K(p.k).rep<=k.rep+5)).sort(()=>rnd()-.5)[0];
  if(!aday)continue;const f=p=>p.k===null?0:deger(p)*1.05;const ucret=Math.round(f(aday)/5000)*5000;if(ucret>Math.max(k.tb,0)+2e5)continue;
  const eski=aday.k;if(eski&&!String(eski).startsWith('YD')){const s=K(eski);if(ilkOnBes(eski).includes(aday.id)&&rnd()<.6)continue;s.bakiye+=ucret;s.tb+=ucret*.5}
  k.bakiye-=ucret;k.tb-=ucret;aday.k=k.id;aday.maas=maasHesap(aday);aday.sz=G.yil+1+yilTalep(aday);delete aday.yk;
  haber(`${aday.ad}, ${eski?(K(eski)?K(eski).ad:aday.yk||'yurt dışı'):'serbest oyuncu olarak'} ${k.ad}'a transfer oldu${ucret?` (${para(ucret)})`:''}.`);
  const fazla=kadro(k.id).filter(p=>!p.genc).sort((a,b)=>a.ca-b.ca);if(fazla.length>28)fazla[0].k=null}}
function gelenTeklifler(){const ben=G.menajer.kulup;if(!ben)return;
 for(const p of kadro(ben)){if(p.kiralik)continue;const listede=G.liste[p.id];const sans=listede?.35:p.ca>=68?.025:.008;if(rnd()>sans)continue;
  const alicilar=ligKulupleri().filter(k=>k.id!==ben&&k.tb>deger(p)*.6&&k.rep>=p.ca-25).concat(p.ca>=78?G.kulupler.filter(k=>k.lig===0&&k.rep>=p.ca+2&&k.rep<=p.ca+14):[]);if(!alicilar.length)continue;const a=pick(alicilar);
  const teklif=Math.round(deger(p)*rf(listede?.7:.85,listede?1.05:1.25)/5000)*5000;
  const id='t'+(G.sonId++);G.teklif.push({id,p:p.id,a:a.id,u:teklif,max:Math.round(teklif*rf(1.08,1.3)/5000)*5000,hafta:G.hafta});
  mesaj('Transfer teklifi',`${a.ad}, <b>${p.ad}</b> için <b>${para(teklif)}</b> teklif etti.`,'teklif',{tid:id})}}
/* ---------- gözlemci ---------- */
function gozlemciHafta(){if(!G.gozlemci.length)return;const yeni=[];
 for(const g of G.gozlemci){if(!g.gorev)continue;const gv=g.gorev;
  if(gv.tip==='oyuncu'){gv.kalan--;if(gv.kalan<=0){raporYaz(P(gv.id),g);yeni.push(P(gv.id));g.gorev=null}}
  else if(gv.tip==='poz'){const sec=arastirmaBul(gv,g,g.yet>=17?3:2);for(const p of sec){raporYaz(p,g);yeni.push(p)}gv.kalan--;if(gv.kalan<=0){g.gorev=null;if(!sec.length)mesaj('Gözlemci raporu',`${g.ad}: aradığınız kriterlere uyan yeni oyuncu bulamadım.`,'gozlem')}}
  else{const havuz=Object.values(G.oy).filter(p=>!G.bilinen[p.id]&&(gv.bolge==='TUR'?(p.k&&K(p.k)&&K(p.k).lig===1&&p.k!==G.menajer.kulup):gv.bolge==='TUR2'?p.k==='YD:TUR2':gv.bolge==='AVR'?(K(p.k)&&K(p.k).lig===0):p.k==='YD:'+gv.bolge));
   const n=ri(1,g.yet>=14?3:2);const yar=havuz.filter(p=>{const e=seviyeEsik(grupOf(p.m));return p.ca>=e.yedS-3||(p.y<=21&&p.pa>=e.ilkS)});const sec=(yar.length>=n?yar:havuz).sort((a,b)=>(b.pa*.6+b.ca*.4)*rf(.8,1.2)-(a.pa*.6+a.ca*.4)*rf(.8,1.2)).slice(0,n);for(const p of sec){raporYaz(p,g);yeni.push(p)}
   gv.kalan--;if(gv.kalan<=0)g.gorev=null}}
 if(yeni.length){const sira={al:0,gelecek:1,dusun:2,yedek:3,alma:4};const Y=yeni.map(p=>({p,d:degerlendir(p)})).sort((a,b)=>(sira[a.d.kod]??5)-(sira[b.d.kod]??5));
  mesaj('Gözlemci raporu',`Gözlemcilerimiz ${yeni.length} oyuncu hakkında rapor gönderdi. Teknik heyetin görüşüyle birlikte:\n`+Y.map(({p,d})=>`• <a data-oy="${p.id}">${p.ad}</a> (${p.y}, ${MEVKI_AD[p.m]}, ${p.yk||K(p.k)?.ad||'serbest'}) — ${yildiz(p.ca)} / potansiyel ${yildiz(G.rapor[p.id].pa)}${G.felsefe?' · '+UYUM_AD(d.uyum)[0]:''}\n   ${d.ik} ${d.kisa}`).join('\n'),'gozlem')}}
function raporYaz(p,g){if(!p)return;const hata=(20-g.yet)/2.2;G.bilinen[p.id]=1;G.rapor[p.id]={pa:clamp(Math.round(p.pa+rf(-hata,hata)*2),30,95),g:g.ad,yet:g.yet,hafta:G.hafta,yil:G.yil}}
const yildiz=v=>{const n=clamp(Math.round((v-35)/10*2)/2,0,5);return '★'.repeat(Math.floor(n))+(n%1?'½':'')+'☆'.repeat(5-Math.ceil(n))};
/* ---------- altyapı ---------- */
function gencAlimi(k,ilk){const n=ri(2,4);const yeni=[];for(let i=0;i<n;i++){const harika=rnd()<.035;const pa=harika?ri(80,92):clamp(Math.round(48+k.altyapi*1.4+rf(-10,16)),40,86);
  const y=ri(15,17);const ca=clamp(Math.round(pa*rf(.42,.56)),28,52);const p=oyuncuUret({bolge:'TUR',u:'TUR',y,m:pick(['GK','DC','DR','DL','DM','MC','MR','ML','AMC','FC','FC']),ca,pa,k:k.id,genc:1,sz:G.yil+3});p.maas=200;yeni.push(p)}
 if(k.id===G.menajer.kulup&&!ilk)mesaj('Altyapıdan yeni gençler',`Altyapımıza ${n} yeni oyuncu katıldı:\n`+yeni.map(p=>`• <a data-oy="${p.id}">${p.ad}</a> (${p.y}, ${MEVKI_AD[p.m]})`).join('\n')+'\nAltyapı ekranından inceleyebilirsiniz.','altyapi');
 if(k.id===G.menajer.kulup)for(const p of yeni)G.bilinen[p.id]=1}
/* ---------- yönetim & kariyer ---------- */
function beklentiBelirle(){G.beklenti={};const L=ligKulupleri().slice().sort((a,b)=>b.rep-a.rep);L.forEach((k,i)=>{const s=i+1;const hedef=s<=1?1:s<=3?2:s<=5?5:s<=9?9:s<=13?13:15;
  G.beklenti[k.id]={sira:hedef,ad:hedef===1?'Şampiyonluk':hedef===2?'Şampiyonluk yarışı (ilk 2)':hedef===5?'Avrupa kupaları (ilk 5)':hedef===9?'Üst sıralar (ilk 9)':hedef===13?'Orta sıralar':'Ligde kalmak'}})}
function yonetimHafta(){const ben=G.menajer.kulup;if(!ben){issizHafta();return}
 if(G.hafta>=8){const t=tablo();const s=t.findIndex(x=>x.id===ben)+1;const h=G.beklenti[ben].sira;G.menajer.guven=clamp(G.menajer.guven+(h+2-s)*.35,0,100)}
 if(!G.hile.torpil&&G.menajer.guven<8&&G.hafta>6){kovul();return}
 if(G.menajer.guven<22&&!G.uyarildi){G.uyarildi=1;mesaj('Yönetimden uyarı','Yönetim kurulu son sonuçlardan memnun değil. Durum düzelmezse yollarımızı ayırmak zorunda kalabiliriz.','yonetim')}
 if(G.menajer.guven>40)G.uyarildi=0}
function kovul(){const k=benimKulup();G.menajer.gecmis.push({yil:sezonAd(),kulup:k.ad,sira:'Görevden alındı'});G.menajer.kulup=null;G.menajer.itibar=clamp(G.menajer.itibar-8,0,100);G.menajer.issiz=0;
 mesaj('Görevden alındınız',`${k.ad} yönetim kurulu, kötü sonuçlar nedeniyle görevinize son verdi.\n\nYeni iş teklifleri gelene kadar oyun devam edecek. "Kariyer" ekranından boş kulüplere başvurabilirsiniz.`,'yonetim')}
function issizHafta(){G.menajer.issiz++;if(rnd()<.3||G.menajer.issiz>=4){const ad=ligKulupleri().filter(k=>k.rep<=G.menajer.itibar+12);if(ad.length){const k=pick(ad);if(!G.menajer.teklifler.includes(k.id)){G.menajer.teklifler.push(k.id);mesaj('İş teklifi',`${k.ad} size teknik direktörlük teklif ediyor.`,'is',{kid:k.id})}}}}
function kulupDegistir(kid){const eski=benimKulup();if(eski)G.menajer.gecmis.push({yil:sezonAd(),kulup:eski.ad,sira:'İstifa / ayrıldı'});G.menajer.kulup=kid;G.menajer.guven=60;G.menajer.teklifler=[];G.liste={};otoKadro();
 for(const p of kadro(kid))G.bilinen[p.id]=1;const k=K(kid);mesaj('Yeni göreviniz',`${k.ad} teknik direktörü oldunuz! Hedef: <b>${G.beklenti[kid].ad}</b>. Transfer bütçesi: ${para(tbGoster())}.`,'yonetim')}
function basvur(kid){const k=K(kid);if(G.hile.torpil||G.menajer.itibar>=k.rep-12){kulupDegistir(kid);return true}return false}
/* ---------- sezon sonu ---------- */
function sezonSonu(){const t=tablo();G.sonTablo=t;const ben=G.menajer.kulup;const sezon=sezonAd();
 const sampiyon=t[0].id;const krallar=Object.values(G.oy).filter(p=>p.k&&K(p.k)).sort((a,b)=>b.s.g-a.s.g).slice(0,3);
 const ozet=`Şampiyon: <b>${K(sampiyon).ad}</b>\nKüme düşenler: ${t.slice(-3).map(x=>K(x.id).ad).join(', ')}\nGol kralı: ${krallar[0]?`${krallar[0].ad} (${krallar[0].s.g})`:'-'}`;
 if(ben){const s=t.findIndex(x=>x.id===ben)+1;const h=G.beklenti[ben].sira;G.menajer.gecmis.push({yil:sezon,kulup:K(ben).ad,sira:s+'.'});
  if(s===1){G.menajer.kupalar.push('Süper Lig '+sezon);G.menajer.itibar=clamp(G.menajer.itibar+10,0,100)}
  const fark=h-s;G.menajer.itibar=clamp(G.menajer.itibar+Math.round(fark*1.2),0,100);G.menajer.guven=clamp(G.menajer.guven+fark*4,0,100);
  mesaj('Sezon sona erdi',`${sezon} sezonunu <b>${s}.</b> sırada bitirdiniz (hedef: ${G.beklenti[ben].ad}).\n\n${ozet}`,'yonetim');
  if(fark>=2){const buyuk=ligKulupleri().filter(k=>k.rep>K(ben).rep&&k.rep<=G.menajer.itibar+15&&t.findIndex(x=>x.id===k.id)>3);if(buyuk.length){const k=pick(buyuk);G.menajer.teklifler.push(k.id);mesaj('İş teklifi',`Başarınız dikkat çekti! ${k.ad} size teknik direktörlük teklif ediyor.`,'is',{kid:k.id})}}
  if(!G.hile.torpil&&s>h+5&&G.menajer.guven<30){kovul()}}
 else mesaj('Sezon sona erdi',ozet,'bilgi');
 G.arsiv=G.arsiv||[];G.arsiv.push({sezon,sampiyon:K(sampiyon).ad,kupa:G.kupa&&G.kupa.sampiyon?K(G.kupa.sampiyon).ad:'-',gol:krallar[0]?krallar[0].ad+' ('+krallar[0].s.g+')':'-',benim:ben?t.findIndex(x=>x.id===ben)+1:null});
 /* itibar güncelle (başarı) */t.forEach((x,i)=>{const k=K(x.id);k.rep=clamp(Math.round(k.rep+(9-i)*.4),30,95)});
 /* küme düşme / çıkma */const dusen=t.slice(-3).map(x=>x.id);for(const id of dusen){const k=K(id);k.lig=2;G.lig2.push(k.ad)}
 const cikan=G.yil===2002?['Konyaspor','Çaykur Rizespor','Akçaabat Sebatspor']:G.lig2.filter(a=>!dusen.map(i=>K(i).ad).includes(a)).sort(()=>rnd()-.5).slice(0,3);
 for(const ad of cikan){G.lig2=G.lig2.filter(x=>x!==ad);let k=G.kulupler.find(x=>x.ad===ad);if(k){k.lig=1}else{k=yeniKulup(ad)}}
 if(ben&&dusen.includes(ben)){mesaj('Küme düştük','Takımımız 1. Lig\'e düştü. Yönetim yolları ayırma kararı aldı.','yonetim');G.menajer.kulup=null;G.menajer.itibar=clamp(G.menajer.itibar-10,0,100)}
 /* önemli oyuncuları otomatik uzat */const S=G.yil+1;if(ben&&(G.ayar||{}).otoSoz!==false){const uz=otoUzatilacak(ben);if(uz.length){topluYenile(uz);mesaj('Sözleşmeler otomatik uzatıldı',`Sezon sonunda sözleşmesi biten önemli oyuncularınızın sözleşmeleri otomatik uzatıldı:\n${uz.map(p=>`• ${p.ad} — ${para(p.maas)}/hafta, ${p.sz} yazına kadar`).join('\n')}`,'sozlesme')}}
 /* oyuncular: yaş, gelişim, emeklilik, sözleşme */
 for(const p of Object.values(G.oy)){const oynadi=p.s.m;p.y++;let d=0;
  if(p.y<=21)d=(p.pa-p.ca)*rf(.18,.38)*(oynadi>15?1.15:oynadi>5?1:.75);else if(p.y<=24)d=(p.pa-p.ca)*rf(.2,.45)*(oynadi>15?1.1:.85);else if(p.y<=28)d=rf(-1,1.5);else if(p.y<=30)d=rf(-2,.5);else if(p.y<=32)d=rf(-4,-.5);else d=rf(-6,-2);
  const k=p.k&&K(p.k);if(k&&d>0)d*=1+(k.tesis-10)/40;if(d>0&&p.k===G.menajer.kulup){if(p.m==='GK')d*=1+Math.max(0,ekipYet('kaleci')-8)/25;if(p.y<=21)d*=1+Math.max(0,ekipYet('altyapi')-8)/30}const yeni=clamp(Math.round(p.ca+d),25,Math.max(p.ca,p.pa));if(yeni!==p.ca)ozellikOlcekle(p,yeni);if(p.ca>p.pa)p.pa=p.ca;
  if(p.kiralik){const geri=p.kiralik.from;if(p.kiralik.giden&&geri===G.menajer.kulup)mesaj('Kiralıktan döndü: '+p.ad,`${p.ad} kiralık döneminden döndü. Bu sezon ${oynadi} maça çıktı. Gücü şimdi ${p.ca}.`,'transfer',{p:p.id});delete p.kiralik;p.k=geri}
  p.gecmis=p.gecmis||[];if(p.s.m)p.gecmis.push({sezon:G.yil+'/'+String(S).slice(2),k:p.k&&K(p.k)?K(p.k).kisa:'-',m:p.s.m,g:p.s.g,r:p.s.m?+(p.s.r/p.s.m).toFixed(2):0});
  p.s={m:0,g:0,a:0,r:0,sy:0,kr:0};p.ceza=0;p.mor=clamp(p.mor,8,16);
  if(p.y>=34&&rnd()<(p.y>=36?.8:.35)&&!String(p.k).startsWith('YD')){if(p.k===ben)mesaj('Futbolu bıraktı',`${p.ad} ${p.y} yaşında futbol kariyerini noktaladı.`,'kadro');delete G.oy[p.id];continue}
  if(p.k&&!String(p.k).startsWith('YD')&&p.sz<=S){if(p.k===ben){mesaj('Sözleşme bitti',`${p.ad} sözleşmesi bittiği için takımdan ayrıldı. Serbest oyuncu oldu, Kadro ekranından geri imzalayabilirsiniz.`,'sozlesme');p.k=null;p.eski=ben}else if((K(p.k)&&K(p.k).lig===0&&p.ca>=55)||(rnd()<.72&&p.ca>=45)){p.sz=S+yilTalep(p)}else p.k=null}
  if(p.genc&&p.y>=18){delete p.genc}
  p.maas=p.k&&K(p.k)&&p.k!==ben?Math.round(maasHesap(p)*(.8+K(p.k).rep/250)/50)*50:p.maas}
 /* serbest oyuncu havuzunu buda */for(const p of Object.values(G.oy))if(p.k===null&&!p.eski&&(p.y>=31||p.ca<50)&&rnd()<.6)delete G.oy[p.id];
 /* yurtdışı havuz tazele */for(const p of Object.values(G.oy))if(String(p.k).startsWith('YD')&&p.k!=='YD:AVT'&&rnd()<.25)delete G.oy[p.id];yurtdisiEkle();
 /* yeni sezon */G.yil++;G.hafta=0;G.teklif=[];G.liste={};
 for(const k of ligKulupleri()){k.gecen=k.bakiye;const tb=k.rep>=80?rf(2,5):k.rep>=65?rf(.8,2):rf(.2,.8);k.tb=Math.max(0,tb*1e6+Math.max(0,k.bakiye)*.25);if(!k.mb)k.mb=Math.round(k.rep*k.rep*.9)*10;gencAlimi(k,false);const L=kadro(k.id).filter(p=>!p.genc);if(L.length<20)for(let i=L.length;i<20;i++)oyuncuUret({bolge:'TUR',y:ri(18,22),m:pick(['DC','MC','FC','DR','DL','GK']),ca:clamp(k.rep-ri(8,16),35,70),pa:clamp(k.rep-ri(0,6),40,80),k:k.id,sz:G.yil+2})}
 for(const k of G.kulupler.filter(x=>x.lig===0)){k.tb=Math.max(k.tb,k.rep*4e5);const L=kadro(k.id);for(let i=L.length;i<22;i++)oyuncuUret({bolge:'BAV',u:{'İspanya':'ESP','İngiltere':'ENG','İtalya':'ITA','Almanya':'GER','Fransa':'FRA','Hollanda':'NED','Portekiz':'POR'}[k.ulke]||'NED',y:ri(18,24),m:pick(['GK','DC','DR','DL','DM','MC','MR','ML','AMC','FC','FC']),ca:clamp(k.rep-ri(8,16),55,85),pa:clamp(k.rep-ri(-4,6),60,92),k:k.id,sz:G.yil+3})}
 const gecen=avrGecen();fiksturOlustur();kupaKur(false);avrKur(gecen);beklentiBelirle();adayUret();for(const k of G.kulupler)delete k.diz;
 if(G.menajer.kulup){otoKadro();mesaj('Yeni sezon',`${sezonAd()} sezonu başlıyor. Hedef: <b>${G.beklenti[G.menajer.kulup].ad}</b>. Transfer bütçesi: ${para(tbGoster())}.`,'yonetim')}}
function yurtdisiEkle(){for(const b of ['BRA','AFR','BAL','DAV','BAV','GAM']){const n=Object.values(G.oy).filter(p=>p.k==='YD:'+b).length;for(let i=n;i<24;i++){const y=ri(17,28);const ca=ri(44,72);oyuncuUret({bolge:b,u:pick(BOLGE[b].u),y,m:pick(['GK','DC','DR','DL','DM','MC','MR','ML','AMC','FC','FC']),ca,pa:y<=21?Math.min(90,ca+ri(4,22)):ca+ri(0,6),k:'YD:'+b,yk:pick(YD_KULUP[b]),sz:G.yil+ri(1,3)})}}
 const n=Object.values(G.oy).filter(p=>p.k==='YD:TUR2').length;for(let i=n;i<30;i++){const y=ri(17,23);const ca=ri(38,58);oyuncuUret({bolge:'TUR2',u:'TUR',y,m:pick(['GK','DC','DR','DL','MC','MR','ML','AMC','FC']),ca,pa:Math.min(86,ca+ri(5,26)),k:'YD:TUR2',yk:pick(G.lig2)+' (1. Lig)',sz:G.yil+ri(1,3)})}}
function yeniKulup(ad){const id='k'+(G.sonId++);const k={id,ad,kisa:ad.slice(0,3).toUpperCase(),sehir:LIG2_SEHIR[ad]||'',stad:'Şehir Stadı',kap:ri(9000,16000),rep:ri(46,54),r1:pick(['#0a7a3b','#c8102e','#0b2a6f','#f2c200','#7a1531']),r2:'#ffffff',bakiye:3e5,borc:ri(2,6)*1e6,tb:4e5,mb:85000,taraftar:ri(7,12),altyapi:ri(7,12),tesis:ri(6,9),lig:1,gecen:0};
 G.kulupler.push(k);const yap=['GK','GK','DC','DC','DC','DR','DL','DR','DL','DM','MC','MC','MC','MR','ML','AMC','MR','FC','FC','FC','FC','MC'];for(const m of yap){const y=ri(18,32);const ca=clamp(ri(46,62)-(y<21?4:0),40,68);oyuncuUret({bolge:'TUR',u:rnd()<.15?pick(['BRA','NGA','BUL','ROU','ALB']):'TUR',y,m,ca,pa:y<=22?ca+ri(4,14):ca,k:id,sz:G.yil+1+ri(1,3)})}return k}
/* ---------- mesajlar ---------- */
/* Türkçe ek düzeltici: "Trabzonspor'ın" → "Trabzonspor'un", "Real Madrid'a" → "Real Madrid'e" */
const EKGRUP={dan:'abl',den:'abl',tan:'abl',ten:'abl',da:'loc',de:'loc',ta:'loc',te:'loc','ın':'gen',in:'gen',un:'gen','ün':'gen','nın':'gen',nin:'gen',nun:'gen','nün':'gen','ı':'acc',i:'acc',u:'acc','ü':'acc','yı':'acc',yi:'acc',yu:'acc','yü':'acc',a:'dat',e:'dat',ya:'dat',ye:'dat','la':'ins','le':'ins','yla':'ins','yle':'ins'};
function ekYap(kelime,g){const k=kelime.toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîûéèáíóúãõñäëïåøæàêìòôùì]/g,'').replace(/[áàâãäå]/g,'a').replace(/[éèêë]/g,'e').replace(/[íìîï]/g,'i').replace(/[óòôõø]/g,'o').replace(/[úùû]/g,'u');
 const sesli=[...k].filter(c=>'aeıioöuü'.includes(c));const v=sesli[sesli.length-1]||'e';const kalin='aıou'.includes(v);const yuvarlak='ouöü'.includes(v);const son=k[k.length-1]||'';const unluBiter='aeıioöuü'.includes(son);const sert='fsthçşkp'.includes(son);
 const A=kalin?'a':'e',I=kalin?(yuvarlak?'u':'ı'):(yuvarlak?'ü':'i');
 switch(g){case 'abl':return (sert?'t':'d')+A+'n';case 'loc':return (sert?'t':'d')+A;case 'gen':return (unluBiter?'n':'')+I+'n';case 'acc':return (unluBiter?'y':'')+I;case 'dat':return (unluBiter?'y':'')+A;case 'ins':return (unluBiter?'y':'')+'l'+A}}
function ekDuzelt(t){return String(t).replace(/([A-Za-zÀ-ÿçğıöşüÇĞİÖŞÜđĐćčšžŁłńœ.]+)'(nın|nin|nun|nün|dan|den|tan|ten|yla|yle|ın|in|un|ün|yı|yi|yu|yü|da|de|ta|te|ya|ye|la|le|ı|i|u|ü|a|e)(?![a-zçğıöşü])/g,(m,w,e)=>w+"'"+ekYap(w,EKGRUP[e]))}
function mesaj(baslik,metin,tip,veri){baslik=ekDuzelt(baslik);metin=ekDuzelt(metin);G.gelen.unshift({id:'m'+(G.sonId++),t:tarihStr(bugun()),baslik,metin,tip,veri,ok:false});if(G.gelen.length>150)G.gelen.length=150}
function haber(t){t=ekDuzelt(t);G.haber=G.haber||[];G.haber.unshift({t:tarihStr(bugun()),m:t});if(G.haber.length>80)G.haber.length=80}
/* ---------- kayıt ---------- */
const KAYIT='td0203-kayit';
function kaydet(){try{G.kayit=Date.now();localStorage.setItem(KAYIT,JSON.stringify(G));return true}catch(e){return false}}
function yukle(){try{const s=localStorage.getItem(KAYIT);if(!s)return false;G=JSON.parse(s);yabanciEkleEski();avrEskiKayit();return true}catch(e){return false}}
/* eski kayıtlara yabancı kulüpleri ve yurt dışındaki Türkleri ekle */
function yabanciEkleEski(){if(G.kulupler.some(k=>k.lig===0))return;const V=JSON.parse(JSON.stringify(VERI));const fark=G.yil-2002;
 for(const c of V.clubs.filter(c=>c.lig===0))G.kulupler.push(Object.assign(c,{bakiye:c.bakiye*1e6,borc:c.borc*1e6,tb:c.tb*1e6,mb:c.mb*1000,gecen:0}));
 const adlar=new Set(Object.values(G.oy).map(p=>p.ad));
 for(const p of V.players){const k=G.kulupler.find(x=>x.id===p.k);if(!((k&&k.lig===0)||p.k==='YD:AVT'))continue;if(adlar.has(p.ad))continue;
  p.id=G.sonId=(G.sonId||0)+1;p.y+=fark;p.sz=Math.max(p.sz,G.yil+1);ilkle(p);p.maas=Math.round(maasHesap(p)*(0.8+(k?k.rep:70)/250)/50)*50;G.oy[p.id]=p;G.bilinen[p.id]=1}
 kaydet()}
function kayitVar(){return !!localStorage.getItem(KAYIT)}

/* ---------- milli takım: en iyi Türk oyuncular (her yerde) ---------- */
function milliKadro(){const T=Object.values(G.oy).filter(p=>p.u==='TUR'&&!p.genc&&p.y>=17).sort((a,b)=>b.ca-a.ca);const sec=[];const ihtiyac={K:3,D:8,M:8,F:4};
 for(const g of ['K','D','M','F']){sec.push(...T.filter(p=>grupOf(p.m)===g).slice(0,ihtiyac[g]))}return sec}

/* ---------- haftalık olaylar: sakatlık, basın, taraftar, mutsuz oyuncu, yabancı ilgisi ---------- */
function olaylarHafta(){const ben=G.menajer.kulup;if(!ben||G.hafta<1)return;const L=kadro(ben);const bk=K(ben);
 for(const p of L){if(p.sak>0&&!p._sakB){p._sakB=1;mesaj('Sakatlık: '+p.ad,`${p.ad} sakatlandı. Doktor raporuna göre yaklaşık <b>${p.sak} hafta</b> sahalardan uzak kalacak.`,'sakat',{p:p.id})}if(!p.sak&&p._sakB){delete p._sakB;if(p.ca>=60)haber(`${bk.ad}'ta ${p.ad} sakatlığını atlattı, takımla çalışmaya başladı.`)}}
 const t=tablo();const sira=t.findIndex(x=>x.id===ben)+1;const form=(t.find(x=>x.id===ben)||{form:[]}).form.slice(-3).join('');
 const tz=G.hafta-(G._tH||-9)>=3;if(tz&&(form==='GGG'||form==='MMM'))G._tH=G.hafta;
 if(tz&&form==='GGG')mesaj('Taraftar coştu',`Üst üste 3 galibiyet! ${bk.ad} taraftarı tribünlerde adınıza tezahürat yapıyor. Oyuncuların morali yükseldi.`,'taraftar'),L.forEach(p=>p.mor=clamp(p.mor+1,1,20));
 else if(tz&&form==='MMM')mesaj('Taraftar tepkili',`Üst üste 3 mağlubiyet sonrası taraftarlar tesislerin önünde toplandı. Yönetim sonuç bekliyor.`,'taraftar');
 if(rnd()>.55)return;const r=rnd();
 const yildiz=L.filter(p=>!p.kiralik).sort((a,b)=>b.ca-a.ca);
 if(r<.38&&yildiz[0]){const p=pick(yildiz.slice(0,3));const ilg=G.kulupler.filter(k=>k.lig===0&&k.rep>=p.ca);if(ilg.length){const k=pick(ilg);mesaj('Avrupa ilgisi',`${k.ad} gözlemcileri son maçta ${p.ad}'ı izledi. İspanyol ve İtalyan basını transfer iddiasını manşete taşıdı.`,'basin',{p:p.id});return}}
 if(r<.55){const g=Object.values(G.oy).filter(p=>p.k===ben&&p.y<=21&&!p.sure&&!p._gencSor&&(()=>{const d=degerlendir(p);return d&&d.pa>=d.ca+8&&['tut','izle','kira'].includes(d.kod)&&d.gelecek[0]!=='〰️'})());if(g.length){const p=pick(g);p._gencSor=1;etkilesim('Umut vaat eden genç: '+p.ad,`Antrenörler ${p.ad}'ın (${p.y} yaş, ${MEVKI_AD[p.m]}) antrenmanlarda göz doldurduğunu söylüyor${p.genc?' (şu an altyapıda)':''}. Ne kadar şans verelim?<br><small>Seçtiğiniz plan otomatik kadroya uygulanır.</small>`,'altyapi',{olay:'genc',p:p.id,secenek:['⬆️ Düzenli oynat, şans ver','🔁 Arada oynat','⬇️ Az oynat, yedekte gelişsin','✈️ Kiraya gönder, maç oynayıp gelişsin','Şimdilik bekleyelim']});return}}
 if(r<.7){const b=L.filter(p=>p.sz<=G.yil+1&&p.ca>=60);if(b.length){const p=pick(b);mesaj('Sözleşme talebi',`${p.ad}'ın menajeri yeni sözleşme görüşmesi istiyor. Sözleşmesi ${p.sz} yazında bitiyor. Oyuncu ekranından "Sözleşme yenile" diyebilirsiniz.`,'kadro',{p:p.id});return}}
 if(r<.85){const bas=sira<=3?`Gazeteler ${bk.ad}'ı şampiyonluğun en güçlü adayı olarak gösteriyor.`:sira>=14?`Spor sayfaları ${bk.ad}'ın kötü gidişini manşete taşıdı: "Teknik direktör ne yapıyor?"`:`Basın, ${bk.ad}'ın ligdeki ${sira}. sıradaki performansını "ortalama" buldu.`;mesaj('Basında bu hafta',bas,'basin');return}
 const k=pick(ligKulupleri().filter(x=>x.id!==ben));if(k){const p=kadro(k.id).sort((a,b)=>b.ca-a.ca)[0];if(p&&rnd()<.5){p.sak=Math.max(p.sak,ri(3,8));haber(`${k.ad}'ın yıldızı ${p.ad} antrenmanda sakatlandı, ${p.sak} hafta yok.`)}else{haber(`${k.ad}'ta teknik direktör koltuğu sallantıda.`)}}}
function avrupaTransfer(){const Y=G.kulupler.filter(k=>k.lig===0);const p=pick(Object.values(G.oy).filter(p=>K(p.k)&&K(p.k).lig===0&&p.ca>=78&&p.y<=29));if(!p)return;
 const al=pick(Y.filter(k=>k.id!==p.k&&k.rep>=K(p.k).rep-3));if(!al)return;const eski=K(p.k);const u=Math.round(deger(p)*rf(1.1,1.6)/1e5)*1e5;p.k=al.id;p.sz=G.yil+1+yilTalep(p);
 haber(`🌍 Avrupa: ${p.ad}, ${eski.ad}'dan ${al.ad}'a ${para(u)} bedelle transfer oldu.`)}

/* ================= konuşmalar, kavgalar, dedikodular, basın toplantısı ================= */
const DERBI=['gs','fb','bjk','ts'];
const ek=(ad,e1,e2)=>{const s=ad.toLocaleLowerCase('tr');const v=[...s].reverse().find(c=>'aeıioöuü'.includes(c))||'a';const kalin='aıou'.includes(v);return (/[aeıioöuü]$/.test(s)?"'"+(kalin?e1[0]:e2[0]):"'"+(kalin?e1[1]:e2[1]))};
const ile=ad=>ad+ek(ad,['yla','la'],['yle','le']);
function etkilesim(baslik,metin,tip,veri){veri.h=G.hafta;veri.y=G.yil;mesaj(baslik,metin,tip,veri)}
function benimSonrakiMac(){const ben=G.menajer.kulup;const W=G.fikstur&&G.fikstur[G.hafta];if(!W)return null;const m=W.find(m=>m.e===ben||m.d===ben);if(!m)return null;return {m,rakip:m.e===ben?m.d:m.e,ev:m.e===ben}}
function benimMacHafta(h){const ben=G.menajer.kulup;const W=G.fikstur&&G.fikstur[h-1];if(!W)return null;const m=W.find(m=>m.e===ben||m.d===ben);if(!m||!m.oyn)return null;const g=m.e===ben?m.se:m.sd,r=m.e===ben?m.sd:m.se;return {m,g,r,sonuc:g>r?'G':g<r?'M':'B',rakip:m.e===ben?m.d:m.e}}
function moral(p,d){if(p)p.mor=clamp(p.mor+d,1,20)}
function takimMoral(d){for(const p of kadro(G.menajer.kulup))moral(p,d)}
function guven(d){G.menajer.guven=clamp(G.menajer.guven+d,0,100)}

/* seçenekli olay üret */
function konusmaOlaylari(){const ben=G.menajer.kulup;const L=kadro(ben).filter(p=>!p.genc&&!p.kiralik);if(L.length<12)return;const ilk=new Set(G.taktik.ilk11);const ust=L.slice().sort((a,b)=>b.ca-a.ca);
 const bekleyen=G.gelen.some(m=>m.veri&&m.veri.secenek&&m.cevap==null);if(bekleyen&&rnd()<.6)return;
 const r=rnd();
 if(r<.18){const m=L.filter(p=>!ilk.has(p.id)&&p.ca>=ust[13].ca&&!p.soz&&G.hafta>=4&&(!p.sure||(p.sure==='az'&&haftaNo()-(p.sureH||0)>=8)));if(m.length){const p=pick(m);
  return etkilesim(p.ad+' sizinle konuşmak istiyor',`${p.ad} odanızın kapısını çaldı: "Hocam, kendimi iyi hissediyorum ama forma alamıyorum. Bana daha fazla süre verir misiniz?"<br><small>Seçtiğiniz plan otomatik kadroya uygulanır, oyuncunun sayfasından istediğiniz zaman değiştirebilirsiniz.</small>`,'konusma',{olay:'forma',p:p.id,secenek:['⬆️ Sana daha çok şans vereceğim (düzenli oynasın)','🔁 Arada sırada oynayacaksın','⬇️ Şimdilik az oynayacaksın, sabırlı ol','✈️ Seni kiraya göndereyim, orada oyna','Memnun değilsen gidebilirsin']})}}
 if(r<.32){const a=pick(L),b=pick(L.filter(x=>x.id!==a.id));const sebep=pick(['antrenmanda sert bir müdahale yüzünden','soyunma odasında penaltıyı kimin atacağı yüzünden','maç sonrası birbirlerini suçladıkları için','basına verilen bir demeç yüzünden']);
  haber(`🔥 ${K(ben).ad}'ta gerginlik: ${a.ad} ile ${b.ad} ${sebep} kavga etti!`);
  return etkilesim('Kavga: '+a.ad+' – '+b.ad,`${a.ad} ve ${b.ad} ${sebep} birbirine girdi. Takım arkadaşları zor ayırdı. Basın olayı duydu. Ne yapacaksınız?`,'kavga',{olay:'kavga',p:a.id,p2:b.id,secenek:['İkisine de para cezası kes','İkisini odana çağırıp barıştır',`${a.ad} kadro dışı, ${b.ad} haklı`]})}
 if(r<.44){const p=pick(ust.slice(0,6));if(p&&!p._zam){return etkilesim(p.ad+' zam istiyor',`${p.ad}'ın menajeri aradı: "Müvekkilim takımın en önemli oyuncularından biri ama maaşı bunu yansıtmıyor. Haftalık ${para(Math.round(p.maas*1.3/50)*50)} istiyoruz."`,'konusma',{olay:'zam',p:p.id,secenek:['Kabul et (+%30 maaş)','Sezon sonunda konuşalım','Hayır, mevcut sözleşmeye uysun']})}}
 if(r<.56){const p=pick(L);const ne=pick(['gece kulübünde sabaha karşı görüntülendi','antrenmana geç kaldı','sosyal medyada hocasını eleştiren bir paylaşımı beğendi','özel hayatıyla magazin basınının manşetlerinde']);
  haber(`🗞 Dedikodu: ${p.ad} ${ne}.`);
  return etkilesim('Disiplin: '+p.ad,`Gazetelere göre ${p.ad} ${ne}. Taraftarlar tepkili. Nasıl davranacaksınız?`,'olay',{olay:'disiplin',p:p.id,secenek:['Bir haftalık maaş cezası','Özel olarak uyar','Basının önünde oyuncunu savun']})}
 if(r<.66){const p=ust[0];const kl=G.kulupler.filter(k=>k.lig===0&&k.rep>=p.ca);if(p&&kl.length&&!p._gitmek){const k=pick(kl);p._gitmek=k.id;
  haber(`🗞 Dedikodu: ${k.ad}, ${p.ad} için ${K(ben).ad} ile temasa geçti.`);
  return etkilesim(p.ad+' Avrupa hayali',`${p.ad} yanınıza geldi: "Hocam, ${k.ad} beni istiyor. Bu benim için büyük fırsat. Ne dersiniz?"`,'konusma',{olay:'gitmek',p:p.id,k:k.id,secenek:['Kal, bu takımı seninle kuracağız','Uygun teklif gelirse konuşuruz','Satılık değilsin, konu kapandı']})}}
 if(r<.74){const s=benimMacHafta(G.hafta);const kap=ust.find(p=>p.y>=26)||ust[0];if(s&&s.sonuc==='M'&&kap){
  return etkilesim('Kaptan konuşmak istiyor',`Kaptan ${kap.ad}: "Hocam, son mağlubiyetten sonra soyunma odası çok sessiz. Oyuncular sizden bir şey duymak istiyor."`,'konusma',{olay:'kaptan',p:kap.id,secenek:['Takıma moral konuşması yap','Sert konuş: bu forma ter ister','Antrenman temposunu artır']})}}
}

/* seçimin sonucu */
function secimUygula(msg,i){const v=msg.veri;const p=P(v.p),p2=v.p2&&P(v.p2);let s='';const ben=G.menajer.kulup;
 switch(v.olay){
  case 'forma':{const t=v.secenek[i]||'';if(/kiraya/.test(t)){s=kiraOtomatik(p);break}const plan=/şans vereceğim/.test(t)?'cok':/Arada/.test(t)?'ara':/az oynayacaksın/.test(t)?'az':null;
   if(plan){s=formaPlani(p,plan,true);break}}
   if(/forma sözü/.test(v.secenek[i]||'')){moral(p,4);p.soz={h:G.hafta,m0:p.s.m};s=`${p.ad} çok memnun ayrıldı. Önümüzdeki 3 hafta içinde en az 2 maçta oynatmalısınız, yoksa güveni sarsılır.`}
   else if(/antrenmanda/.test(v.secenek[i]||'')){const iy=rnd()<.55;moral(p,iy?1:-2);s=iy?`${p.ad} hak verdi: "Haklısınız hocam, çalışıp formayı alacağım."`:`${p.ad} yüzünü asarak odadan çıktı.`}
   else{moral(p,-6);G.liste[p.id]=1;p.listede=1;s=`${p.ad} transfer listesine konmayı istedi. Artık listede.`;haber(`🗞 ${p.ad} ile ${K(ben).ad} teknik direktörü arasında kriz!`)}break;
  case 'kavga':if(i===0){moral(p,-2);moral(p2,-2);takimMoral(1);s='İkisi de cezayı kabul etti. Takımda disiplin güçlendi.';haber(`${K(ben).ad} yönetimi kavga eden ${p.ad} ve ${p2.ad}'a para cezası verdi.`)}
   else if(i===1){if(rnd()<.6){moral(p,1);moral(p2,1);s='Tokalaştılar. Soyunma odasında hava yumuşadı.'}else{moral(p,-1);moral(p2,-1);s='Konuşma pek işe yaramadı, aralarındaki soğukluk sürüyor.'}}
   else{moral(p,-7);moral(p2,2);p.sak=Math.max(p.sak,0);p.kadroDisi=G.hafta+2;G.taktik.ilk11=G.taktik.ilk11.filter(x=>x!==p.id);G.taktik.yedek=G.taktik.yedek.filter(x=>x!==p.id);s=`${p.ad} iki hafta kadro dışı. Çok kırgın.`;haber(`${K(ben).ad}'ta ${p.ad} kadro dışı bırakıldı!`)}break;
  case 'zam':if(i===0){p.maas=Math.round(p.maas*1.3/50)*50;moral(p,4);s=`${p.ad}'ın yeni maaşı ${para(p.maas)}/hafta. Mutlu.`}
   else if(i===1){moral(p,-1);p._zam=1;s='Menajer "Sezon sonunu bekleriz" dedi ama pek memnun değil.'}
   else{moral(p,-5);p._zam=1;if(rnd()<.4){G.liste[p.id]=1;p.listede=1;s=`${p.ad} transfer talep etti, listede.`}else s=`${p.ad} kırgın ama sözleşmesine uyacak.`}break;
  case 'disiplin':if(i===0){moral(p,-3);takimMoral(1);guven(1);s='Oyuncu cezayı kabul etti. Yönetim tavrınızdan memnun.'}
   else if(i===1){moral(p,1);s='Oyuncu özür diledi ve bir daha olmayacağına söz verdi.'}
   else{moral(p,3);guven(-2);s='Oyuncu size minnettar. Taraftarların bir kısmı ise tepkili.';haber(`Teknik direktör ${G.menajer.ad}, ${p.ad}'ı savundu: "Benim oyuncum, arkasındayım."`)}break;
  case 'gitmek':if(i===0){const ok=rnd()<.6;moral(p,ok?2:-3);s=ok?`${p.ad}: "Size güveniyorum hocam, kalıyorum."`:`${p.ad} ikna olmadı, aklı Avrupa'da.`}
   else if(i===1){moral(p,2);s=`${p.ad} memnun. ${K(v.k).ad} teklif yaparsa masaya oturacaksınız.`;if(G.teklif)G.teklif.push({id:'t'+(G.sonId++),p:p.id,a:v.k,u:Math.round(deger(p)*1.2/5000)*5000,max:Math.round(deger(p)*1.5/5000)*5000,hafta:G.hafta}),mesaj('Transfer teklifi',`${K(v.k).ad}, <b>${p.ad}</b> için <b>${para(Math.round(deger(p)*1.2/5000)*5000)}</b> teklif etti.`,'teklif',{tid:G.teklif[G.teklif.length-1].id})}
   else{moral(p,-4);s=`${p.ad} çok kırgın. Basına "Hayallerim engellendi" dedi.`;haber(`🗞 ${p.ad}: "Avrupa hayalim engellendi."`)}break;
  case 'kaptan':if(i===0){takimMoral(2);s='Konuşmanız etkili oldu, oyuncular hırslandı.'}
   else if(i===1){const ok=rnd()<.5;takimMoral(ok?2:-1);s=ok?'Sert sözler takımı ateşledi.':'Bazı oyuncular kırıldı, havada gerginlik var.'}
   else{for(const q of kadro(ben)){q.kond=clamp(q.kond-8,0,100)}takimMoral(1);s='Oyuncular yorgun ama kararlı.'}break;
  case 'genc':{if(/Kiraya/.test(v.secenek[i]||'')){s=kiraOtomatik(p);break}const plan=['cok','ara','az',null][i];if(plan)s=formaPlani(p,plan,true);else{s=`${p.ad} şimdilik bekleyecek. Fikrinizi değiştirirseniz oyuncunun sayfasından forma planı verebilirsiniz.`}}break;
  case 'basin':s=basinUygula(msg,i);break;
  case 'milliTeklif':if(i===0){milliGorev();s="Artık A Milli Takım'ın da teknik direktörüsünüz! Milli Takım ekranından kadronuzu seçin."}else s='TFF teklifini nazikçe reddettiniz.';break}
 msg.cevap=i;msg.sonuc=ekDuzelt(s);msg.ok=true;kaydet();return s}

/* basın toplantısı: soruları üret */
function basinToplantisiUret(tur){const ben=G.menajer.kulup;const bk=K(ben);const L=kadro(ben);const ust=L.slice().sort((a,b)=>b.ca-a.ca);const S=[];const sm=benimSonrakiMac();
 if(sm){const rk=K(sm.rakip);S.push({s:`${rk.ad} maçı öncesi son durum nedir?`,k:'rakip',rk:rk.id,o:[`${rk.ad}'a saygı duyuyoruz, zor maç olacak`,`Bizi yenemezler, 3 puan bizim`,'Maç maçtır, sahada göreceğiz']})}
 const y=pick(ust.slice(0,4));if(y)S.push({s:`${y.ad} hakkında transfer iddiaları var. Satacak mısınız?`,k:'yildiz',p:y.id,o:['Satılık değil, burada kalacak','Her oyuncunun bir fiyatı vardır','Yorum yapmayacağım']});
 const t=tablo();const sira=t.findIndex(x=>x.id===ben)+1;
 S.push({s:sira<=3?'Şampiyonluk yarışındasınız. Hedef ne?':sira>=13?'Takım kötü gidiyor. Koltuğunuz sallanıyor mu?':'Sezon hedefiniz nedir?',k:'hedef',o:sira>=13?['Bu takım ayağa kalkacak, bana güvenin','Hakemler bize karşı','Sorumluluk bende, düzelteceğiz']:['Şampiyonluk!','Adım adım gidiyoruz','Önce Avrupa kupaları']});
 if(rnd()<.5)S.push({s:'Hakem kararları hakkında ne düşünüyorsunuz?',k:'hakem',o:['Federasyon bu işe el atmalı!','Hakemler de insan, hata yapabilir','Bu konuda konuşmayacağım']});
 const son=[1,2,3].map(d=>benimMacHafta(G.hafta-d+1)).filter(Boolean);const kotu=son.filter(x=>x.sonuc==='M').length>=2||sira>=12;
 if(kotu)S.push({s:'Tribünler "istifa" diye bağırdı. Bu takımı bırakacak mısınız?',k:'istifa',o:['Asla! Bu takımı ben kurtaracağım','Başkan isterse giderim','Taraftarı anlıyorum, sabır istiyorum']});
 const asi=ust.find(p=>p.mor<10&&!G.taktik.ilk11.includes(p.id))||(rnd()<.35?pick(ust.slice(0,10)):null);
 if(asi)S.push({s:`${asi.ad}'ın soyunma odasında sizi eleştirdiği konuşuluyor. Doğru mu?`,k:'asi',p:asi.id,o:['Kimse kulüpten büyük değil, kadro dışı!','İç meselemiz, odada çözeriz','Haklı olabilir, konuşacağım']});
 if(sm&&rnd()<.6){const rk=K(sm.rakip);S.push({s:`${rk.ad} teknik direktörü "Onlar sadece şanslı" dedi. Cevabınız?`,k:'rakipHoca',rk:rk.id,o:['Sahada konuşuruz, skoru herkes görecek','O kendi takımına baksın, bizi konuşmasın!','Yorum yapmam']})}
 if(rnd()<.4)S.push({s:'Yaptığınız transferlerin çoğunun çöp çıktığı yazılıyor. Ne diyorsunuz?',k:'transfer',o:['Yazanlar futboldan anlamıyor!','Zamanla göreceksiniz, sabır','Eleştirileri dikkate alıyorum']});
 return S.sort(()=>rnd()-.5).slice(0,4)}
function basinToplantisi(baslik,ac){const S=basinToplantisiUret();if(!S.length)return;etkilesim(baslik,ac+'\n\nGazeteciler sorularını hazırladı. Cevaplarınız takımı, taraftarı ve yönetimi etkileyecek.','basin',{olay:'basin',sorular:S,secenek:['Basın toplantısına çık','Katılmıyorum (yerime yardımcım gitsin)']})}
function basinUygula(msg,i){if(i===1){guven(-1);return 'Yardımcınız toplantıyı geçiştirdi. Basın, katılmamanızı eleştirdi.'}return 'Basın toplantısı başladı.'}
/* tek tek soru cevapları (arayüz çağırır) */
function basinCevap(msg,qi,ci){const q=msg.veri.sorular[qi];const ben=G.menajer.kulup;const bk=K(ben);const ad=G.menajer.ad;let man='',s='';
 if(q.k==='rakip'){const rk=K(q.rk);if(ci===0){man=`${ad}: "${rk.ad}'a saygı duyuyoruz"`;s='Sakin ve saygılı bir tavır.'}else if(ci===1){takimMoral(2);G.iddia={rk:q.rk,h:G.hafta+1};man=`${ad}'dan olay sözler: "${rk.ad} bizi yenemez!"`;s='Oyuncular gaza geldi! Ama kaybederseniz taraftar ve yönetim bunu unutmaz.'}else{man=`${ad}: "Maç maçtır"`;s='Kimseyi kızdırmadınız.'}}
 if(q.k==='yildiz'){const p=P(q.p);if(ci===0){moral(p,3);man=`${ad}: "${p.ad} satılık değil!"`;s=`${p.ad} bu sözlerden çok memnun.`}else if(ci===1){moral(p,-4);man=`${ad}'dan şok sözler: "${p.ad} satılabilir"`;s=`${p.ad} sözlerinizi duyunca bozuldu.`}else{man=`${ad}, ${p.ad} sorusunu yanıtsız bıraktı`;s='Spekülasyonlar sürecek.'}}
 if(q.k==='hedef'){const t=q.o[ci];if(t==='Şampiyonluk!'){takimMoral(1);G.menajer.itibar=clamp(G.menajer.itibar+1,0,100);G.iddiaSampiyon=G.yil;man=`${ad}: "Hedefimiz şampiyonluk!"`;s='Taraftar coştu. Yönetim artık şampiyonluk bekliyor.'}
  else if(t.startsWith('Bu takım')){takimMoral(1);man=`${ad}: "Bu takım ayağa kalkacak"`;s='Oyuncular arkanızda.'}else if(t.startsWith('Hakemler')){guven(-2);man=`${ad} topu hakemlere attı`;s='Yönetim bahaneleri sevmedi.'}else if(t.startsWith('Sorumluluk')){guven(2);man=`${ad}: "Sorumluluk bende"`;s='Yönetim dürüstlüğünüzü takdir etti.'}else{man=`${ad}: "${t}"`;s='Dengeli bir cevap.'}}
 if(q.k==='hakem'){if(ci===0){takimMoral(1);guven(-1);G.ceza=(G.ceza||0)+1;man=`${ad} federasyona yüklendi!`;s='Federasyon açıklamalarınızı inceleyecek. Taraftar alkışladı.';if(rnd()<.5){const c=Math.round(rf(20,60))*1000;if(!G.hile.para)bk.bakiye-=c;mesaj('PFDK cezası',`Hakem açıklamalarınız nedeniyle ${para(c)} para cezası aldınız.`,'yonetim')}}else if(ci===1){guven(1);man=`${ad}: "Hakemler de insan"`;s='Olgun bir tavır.'}else{man=`${ad} hakem sorusuna cevap vermedi`;s='Tartışma çıkmadı.'}}
 if(q.k==='istifa'){if(ci===0){if(rnd()<.6){takimMoral(2);G.menajer.itibar=clamp(G.menajer.itibar+1,0,100);man=`${ad} meydan okudu: "Bu takımı ben kurtaracağım!"`;s='Oyuncular arkanızda kenetlendi. Ama sonuç gelmezse bu söz size döner.'}else{guven(-3);man=`${ad}'dan kibirli çıkış: "İstifa etmem!"`;s='Yönetim tavrınızı kibirli buldu, güven düştü.'}}else if(ci===1){guven(-6);takimMoral(-2);man=`${ad}: "Başkan isterse giderim"`;s='Oyuncular bunu teslimiyet olarak gördü. Yönetim de sizi sorgulamaya başladı!'}else{guven(1);man=`${ad} taraftardan sabır istedi`;s='Ölçülü bir cevap. Taraftar biraz yatıştı.'}}
 if(q.k==='asi'){const p=P(q.p);if(p){if(ci===0){moral(p,-8);p.kadroDisi=G.hafta+2;G.taktik.ilk11=G.taktik.ilk11.filter(x=>x!==p.id);takimMoral(rnd()<.5?1:-1);man=`${ad}'dan sert karar: ${p.ad} kadro dışı!`;s=`${p.ad} iki hafta kadro dışı. Otorite kurdunuz ama oyuncu küstü.`}else if(ci===1){moral(p,1);man=`${ad}: "İç meselemiz"`;s='Krizi büyütmediniz.'}else{moral(p,4);guven(-1);man=`${ad}: "${p.ad} haklı olabilir"`;s=`${p.ad} memnun, ama bazı oyuncular otoritenizi sorguluyor.`}}}
 if(q.k==='rakipHoca'){const rk=K(q.rk);if(ci===0){takimMoral(1);man=`${ad}: "Sahada konuşuruz"`;s='Soğukkanlı ve iddialı.'}else if(ci===1){takimMoral(2);G.iddia={rk:q.rk,h:G.hafta+1};man=`${ad}'dan ${rk.ad} hocasına sert cevap!`;s='Ortalık alevlendi! Oyuncular gaza geldi ama kaybederseniz rezil olursunuz.';if(rnd()<.35){const c=Math.round(rf(15,40))*1000;if(!G.hile.para)bk.bakiye-=c;mesaj('PFDK cezası',`Rakip teknik direktöre yönelik sözleriniz nedeniyle ${para(c)} ceza aldınız.`,'yonetim')}}else{man=`${ad} tartışmaya girmedi`;s='Sessiz kaldınız.'}}
 if(q.k==='transfer'){if(ci===0){guven(-2);takimMoral(1);man=`${ad} basına çattı: "Futboldan anlamıyorlar!"`;s='Basınla aranız açıldı. Önümüzdeki haftalarda daha sert yazılar gelecek.'}else if(ci===1){man=`${ad}: "Sabır"`;s='Nötr bir cevap.'}else{guven(1);man=`${ad} eleştirileri kabul etti`;s='Yönetim olgun tavrınızı beğendi.'}}
 haber('🎤 '+man);return s}
/* söz ve iddia takibi */
function sozTakip(){const ben=G.menajer.kulup;if(!ben)return;
 for(const p of kadro(ben)){if(p.kadroDisi&&G.hafta>=p.kadroDisi)delete p.kadroDisi;
  if(p.soz){if(p.s.m-p.soz.m0>=2){moral(p,2);delete p.soz}else if(G.hafta-p.soz.h>=4){moral(p,-6);delete p.soz;mesaj('Sözünüzü tutmadınız',`${p.ad}: "Bana forma sözü vermiştiniz ama oynatmadınız. Size artık güvenmiyorum." Moral çok düştü.`,'olay',{p:p.id})}}}
 if(G.iddia&&G.hafta>=G.iddia.h){const s=benimMacHafta(G.iddia.h);if(s&&s.rakip===G.iddia.rk){if(s.sonuc==='G'){guven(3);takimMoral(1);haber(`🎤 ${G.menajer.ad} sözünün eri çıktı: ${K(s.rakip).ad} yenildi!`)}else if(s.sonuc==='M'){guven(-5);takimMoral(-2);mesaj('Sözleriniz geri tepti',`Maç öncesi "${K(s.rakip).ad} bizi yenemez" demiştiniz. Kaybettik. Taraftar ve yönetim tepkili.`,'yonetim');haber(`🗞 ${G.menajer.ad}'ın sözleri geri tepti! ${K(s.rakip).ad} ${s.r}-${s.g} kazandı.`)}}delete G.iddia}
 /* cevapsız kalanlar */for(const m of G.gelen)if(m.veri&&m.veri.secenek&&m.cevap==null&&(m.veri.y!==G.yil||G.hafta-m.veri.h>=3)){m.cevap=-1;m.sonuc='Cevap vermediniz.';const p=P(m.veri.p);if(p&&m.veri.olay!=='basin')moral(p,-3)}}

/* akıcı haberler ve dedikodular */
function haberAkisi(){const L=ligKulupleri();if(!L.length)return;const ben=G.menajer.kulup;
 const s=G.hafta>1&&G.fikstur[G.hafta-1];if(s&&s.every(m=>m.oyn)){const b=s.slice().sort((a,b)=>Math.abs(b.se-b.sd)+b.se+b.sd-(Math.abs(a.se-a.sd)+a.se+a.sd))[0];if(b)haber(`⚽ Haftanın maçı: ${K(b.e).ad} ${b.se}-${b.sd} ${K(b.d).ad}`);
  const t=tablo();if(t[0])haber(`📊 Zirvede ${K(t[0].id).ad} (${t[0].p} puan)${t[1]?(t[0].p===t[1].p?`, ${K(t[1].id).ad} aynı puanda averajla ikinci`:`, ${K(t[1].id).ad} ${t[0].p-t[1].p} puan geride`):''}.`)}
 const n=ri(1,3);for(let i=0;i<n;i++){const k=pick(L.filter(x=>x.id!==ben));const ust=kadro(k.id).sort((a,b)=>b.ca-a.ca);const p=pick(ust.slice(0,8));if(!p)continue;const k2=pick(L.filter(x=>x.id!==k.id));
  const D=[`🗞 Dedikodu: ${k2.ad}, ${p.ad} için ${k.ad}'ın kapısını çaldı.`,`🗞 ${p.ad} ile ${k.ad} hocası arasında soğuk rüzgarlar esiyor.`,`🗞 ${k.ad} yönetimi yeni transfer için kesenin ağzını açtı.`,`🗞 ${p.ad} gece hayatıyla magazin gündeminde.`,`🗞 ${p.ad}'ın menajeri İtalya'da görüldü, Serie A iddiası!`,`🗞 ${k.ad} taraftarı yönetimi istifaya çağırdı.`,`🗞 ${p.ad} sözleşme yenilemek için ${k.ad}'tan zam istiyor.`,`🗞 ${k.ad}'ta ${p.ad} antrenmanda takım arkadaşıyla kavga etti.`,`🗞 ${p.ad}: "${k.ad}'ta mutluyum, hiçbir yere gitmiyorum."`,`🗞 ${pick(G.kulupler.filter(x=>x.lig===0)).ad} scoutları ${p.ad}'ı izlemeye geldi.`];
  haber(pick(D))}}
/* ---------- oyuncuyla birebir konuşma ---------- */
function ruhHali(p){return p.mor>=16?'😄 Çok mutlu':p.mor>=12?'🙂 Memnun':p.mor>=8?'😐 Kararsız':'😠 Mutsuz'}
function sonForm(p){return p.form&&p.form.length?p.form.reduce((a,b)=>a+b,0)/p.form.length:0}
const KONUS=[
 {id:'ovgu',t:'👏 "Son maçlarda çok iyi oynuyorsun, böyle devam"'},
 {id:'elestiri',t:'😤 "Senden çok daha fazlasını bekliyorum"'},
 {id:'forma',t:'🎽 "Önümüzdeki maçlarda forma senin" (söz)'},
 {id:'sozlesme',t:'✍ "Sana yeni sözleşme vereceğim" (söz)'},
 {id:'yildiz',t:'⭐ "Takıma yıldız transferler yapacağım" (söz)'},
 {id:'satmam',t:'🤝 "Seni kimseye satmam, bu takımın parçasısın"'},
 {id:'calis',t:'🏋 "Antrenmanlarda daha çok çalışmalısın"'},
 {id:'performans',t:'📈 "Performansını yükseltmeni istiyorum, sana güveniyorum"'},
 {id:'cekiduzen',t:'⚠ "Kendine çeki düzen ver, son uyarım"'},
 {id:'tehdit',t:'💣 "Böyle devam edersen seni satarım"'},
 {id:'sorun',t:'❓ "Bir sorunun var mı? Konuşalım"'}];
function oyuncuKonus(p,id){const ben=G.menajer.kulup;const f=sonForm(p);const ilk=G.taktik.ilk11.includes(p.id);const ac=p.ad.split(' ')[0];let c='',d=0;
 if(p._kon===G.hafta+'/'+G.yil)return {c:`${ac}: "Hocam bu hafta zaten konuştuk, sahada göstereyim."`,d:0};p._kon=G.hafta+'/'+G.yil;
 switch(id){
  case 'ovgu':if(f>=6.9||p.s.g>=3){d=3;c=`${ac}: "Teşekkürler hocam, bu sözler bana güç veriyor!"`}else if(f===0){d=-1;c=`${ac}: "Ama oynamıyorum ki hocam..."`}else{d=0;c=`${ac} gülümsedi ama pek inanmadı: "Daha iyisini yapabilirim."`}break;
  case 'elestiri':if(f&&f<6.5){const ok=rnd()<.6;d=ok?2:-2;c=ok?`${ac}: "Haklısınız hocam, size kendimi kanıtlayacağım!"`:`${ac} kırıldı: "Bütün suç bende mi?"`}else{d=-4;c=`${ac} sinirlendi: "İyi oynuyorum, neden eleştiriyorsunuz?"`}break;
  case 'forma':if(ilk){d=1;c=`${ac}: "Zaten oynuyorum hocam, güveniniz için sağ olun."`}else{d=4;p.soz={h:G.hafta,m0:p.s.m};c=`${ac}: "Sözünüze güveniyorum hocam!" (3 hafta içinde en az 2 maç oynatmalısınız)`}break;
  case 'sozlesme':if(p.sz>G.yil+2){d=1;c=`${ac}: "Sözleşmem uzun ama yine de sevindim."`}else{d=3;p.sozSz={h:G.hafta,y:G.yil};c=`${ac}: "Harika! Bekliyorum hocam." (8 hafta içinde sözleşmesini yenilemelisiniz)`}break;
  case 'yildiz':d=p.ca>=70?3:1;G.vaatT={h:G.hafta,y:G.yil,n:G.istat.transfer||0,p:p.id};c=`${ac}: "İşte bunu duymak istiyordum! Şampiyonluk için yıldızlar lazım." (8 hafta içinde 70+ güçte bir oyuncu almalısınız)`;break;
  case 'satmam':if(G.liste[p.id]){delete G.liste[p.id];delete p.listede}d=p._gitmek?-1:2;c=p._gitmek?`${ac}: "Ama hocam, Avrupa'dan teklif var..."`:`${ac}: "Burada mutluyum hocam, teşekkürler."`;break;
  case 'calis':{const ok=rnd()<.45;d=ok?0:-2;if(ok&&p.ca<p.pa&&rnd()<.5)ozellikOlcekle(p,p.ca+1);c=ok?`${ac} ekstra antrenmanlara başladı.`:`${ac} sitem etti: "Zaten herkesten çok çalışıyorum!"`}break;
  case 'performans':{const ok=rnd()<(p.mor>=10?.65:.4);d=ok?2:-1;if(ok){p.motive=G.hafta+3;}c=ok?`${ac}: "Size söz, önümüzdeki maçlarda farkı göreceksiniz!" (3 hafta boyunca maçlarda daha iyi oynayacak)`:`${ac}: "Elimden geleni yapıyorum zaten hocam..."`}break;
  case 'cekiduzen':{const kotu=(f&&f<6.4)||p.mor<9;const ok=rnd()<(kotu?.6:.3);d=ok?1:-3;if(ok)p.motive=G.hafta+2;c=ok?`${ac} başını öne eğdi: "Haklısınız, toparlanacağım."`:kotu?`${ac} sessizce odadan çıktı, pek etkilenmiş görünmüyor.`:`${ac} şaşırdı: "Ne yaptım ki hocam?" Kırıldı.`}break;
  case 'tehdit':{const sert=rnd()<.45;d=sert?-5:1;if(sert){G.liste[p.id]=1;p.listede=1}else p.motive=G.hafta+2;c=sert?`${ac} çok sinirlendi: "O zaman satın beni!" Transfer listesine konmak istedi.`:`${ac} korktu: "Hocam, gitmek istemiyorum, göstereceğim kendimi!"`}break;
  case 'sorun':{const n=[];if(!ilk&&p.ca>=ust15(p))n.push('daha çok forma şansı istiyor');if(p.sz<=G.yil+1)n.push('sözleşmesi bitmek üzere, yenilenmesini istiyor');if(p._gitmek)n.push('Avrupa\'dan gelen teklifi düşünüyor');if(p.maas<maasHesap(p)*.85)n.push('maaşının düşük olduğunu düşünüyor');if(p.sak)n.push('sakatlığı yüzünden moralsiz');
   d=1;c=n.length?`${ac} açıldı: ${n.join(', ')}.`:`${ac}: "Her şey yolunda hocam, mutluyum."`}break}
 moral(p,d);kaydet();return {c:ekDuzelt(c),d}}
function ust15(p){const L=kadro(p.k).sort((a,b)=>b.ca-a.ca);return (L[13]||L[L.length-1]).ca}
function vaatTakip(){const ben=G.menajer.kulup;if(!ben)return;const fark=h=>h.y===G.yil?G.hafta-h.h:G.hafta+SEZ_HAFTA-h.h;
 for(const p of kadro(ben)){if(p.sozSz){if(p.sz>G.yil+2){moral(p,2);delete p.sozSz}else if(fark(p.sozSz)>=8){moral(p,-5);delete p.sozSz;mesaj('Sözleşme sözü tutulmadı',`${p.ad}: "Bana yeni sözleşme sözü vermiştiniz. Hâlâ bekliyorum, artık inanmıyorum."`,'olay',{p:p.id})}}}
 if(G.vaatT){const v=G.vaatT;if((G.istat.transfer||0)>v.n&&kadro(ben).some(q=>q.ca>=70&&q._yeniT)){takimMoral(1);haber(`🎤 ${G.menajer.ad} vaadini tuttu, takıma yıldız takviyesi yapıldı.`);delete G.vaatT}else if(fark(v)>=8){const p=P(v.p);takimMoral(-1);moral(p,-4);if(p)mesaj('Vaat tutulmadı',`${p.ad}: "Yıldız transfer sözü vermiştiniz hocam, ne oldu?" Takım hayal kırıklığında.`,'olay',{p:p.id});delete G.vaatT}}}

/* ================= Avrupa kupaları ve süper kupalar ================= */
const AVR_AD={sl:'Şampiyonlar Ligi',uefa:'UEFA Kupası',usk:'UEFA Süper Kupası',tsk:'TFF Süper Kupa'};
const SL_GRUP_H=[3,5,7,10,12,15];
function avrMac(c,h,tur,e,d,o){const m=Object.assign({id:'a'+(G.sonId++),c,h,tur,e,d,oyn:false},o||{});G.avr.maclar.push(m);return m}
function ciftAyak(c,h1,h2,tur,a,b){const m1=avrMac(c,h1,tur+' (1. maç)',a,b);avrMac(c,h2,tur+' (rövanş)',b,a,{ko:true,ilkId:m1.id})}
function avrKur(g){const Y=G.kulupler.filter(k=>k.lig===0).sort((a,b)=>b.rep-a.rep);const ben=G.menajer.kulup;
 G.avr={yil:G.yil,maclar:[],gruplar:{},sl:{},uefa:{},tsk:{},usk:{}};
 /* TFF Süper Kupa */if(g.ligS&&g.kupaS&&g.ligS!==g.kupaS)avrMac('tsk',1,'Final',g.ligS,g.kupaS,{ko:true});
 /* UEFA Süper Kupa */if(g.slS&&g.uefaS&&g.slS!==g.uefaS&&K(g.slS)&&K(g.uefaS))avrMac('usk',1,'Final',g.slS,g.uefaS,{ko:true});
 const tr=g.lig.filter(id=>K(id)&&K(id).lig===1);const slTr=tr.slice(0,2);let ufTr=tr.slice(2,4);if(g.kupaS&&!slTr.includes(g.kupaS)&&!ufTr.includes(g.kupaS)&&K(g.kupaS)&&K(g.kupaS).lig===1)ufTr.push(g.kupaS);else ufTr=tr.slice(2,5);
 const sl=[...slTr,...Y.slice(0,16-slTr.length).map(k=>k.id)];let uf=[...ufTr,...Y.slice(16-slTr.length).map(k=>k.id)].slice(0,8);if(uf.length%2)uf=uf.slice(0,uf.length-1);
 /* gruplar: torbalar */const srt=sl.slice().sort((a,b)=>K(b).rep-K(a).rep);const ulke=id=>K(id).lig===0?K(id).ulke:'Türkiye';let tor;for(let d=0;d<200;d++){tor=[0,1,2,3].map(i=>srt.slice(i*4,i*4+4).sort(()=>rnd()-.5));if([0,1,2,3].every(i=>{const u=tor.map(t=>t[i]).filter(Boolean).map(ulke);return new Set(u).size===u.length}))break}
 'ABCD'.split('').forEach((gr,i)=>{const T=tor.map(t=>t[i]).filter(Boolean);G.avr.gruplar[gr]=T;const R=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
  R.forEach((r,ri)=>{avrMac('sl',SL_GRUP_H[ri],'Grup '+gr+' · '+(ri+1)+'. maç',T[r[0]],T[r[1]],{grup:gr});avrMac('sl',SL_GRUP_H[ri],'Grup '+gr+' · '+(ri+1)+'. maç',T[r[2]],T[r[3]],{grup:gr});
   avrMac('sl',SL_GRUP_H[ri+3],'Grup '+gr+' · '+(ri+4)+'. maç',T[r[1]],T[r[0]],{grup:gr});avrMac('sl',SL_GRUP_H[ri+3],'Grup '+gr+' · '+(ri+4)+'. maç',T[r[3]],T[r[2]],{grup:gr})})});
 for(const id of sl)odul(id,2e6);for(const id of uf)odul(id,6e5);
 const U=uf.slice().sort(()=>rnd()-.5);for(let i=0;i<U.length;i+=2)if(U[i+1])ciftAyak('uefa',4,6,'Çeyrek final',U[i],U[i+1]);
 G.avr.uefaTak=uf;G.avr.slTak=sl;
 if(ben){const gr=Object.entries(G.avr.gruplar).find(([g,T])=>T.includes(ben));
  if(gr)mesaj('Şampiyonlar Ligi kurası',`Kura çekildi, Şampiyonlar Ligi <b>Grup ${gr[0]}</b>. Rakiplerimiz: ${gr[1].filter(x=>x!==ben).map(x=>K(x).ad).join(', ')}.\nGrup maçları 3, 5, 7, 10, 12 ve 15. haftalarda. Katılım primi: ${para(2e6)}.`,'mac');
  else if(uf.includes(ben)){const m=G.avr.maclar.find(m=>m.c==='uefa'&&(m.e===ben||m.d===ben));mesaj('UEFA Kupası kurası',`UEFA Kupası çeyrek finalinde rakibimiz <b>${K(m.e===ben?m.d:m.e).ad}</b>. Maçlar 4. ve 6. haftalarda.`,'mac')}
  const sk=G.avr.maclar.filter(m=>(m.c==='tsk'||m.c==='usk')&&(m.e===ben||m.d===ben));for(const m of sk)mesaj(AVR_AD[m.c],`${AVR_AD[m.c]} finalinde ${K(m.e===ben?m.d:m.e).ad} ile karşılaşacağız (1. hafta).`,'mac')}
 haber(`🏆 ${AVR_AD.sl} kurası çekildi. Türk temsilcileri: ${slTr.map(x=>K(x).ad).join(', ')}.`)}
function odul(id,u){const k=K(id);if(k){k.bakiye+=u;if(k.lig!==0)k.tb+=u*.5}}
function kazanan(m){if(m.ilkId){const a=G.avr.maclar.find(x=>x.id===m.ilkId);const e=m.se+a.sd,d=m.sd+a.se;if(e!==d)return e>d?m.e:m.d;if(a.sd!==m.sd)return a.sd>m.sd?m.e:m.d}
 if(m.pen)return m.pen[0]>m.pen[1]?m.e:m.d;if(m.se!==m.sd)return m.se>m.sd?m.e:m.d;return rnd()<.5?m.e:m.d}
function avrMacOyna(m){const M=macHazirla(m.e,m.d,!!m.ko);if(m.ilkId){const a=G.avr.maclar.find(x=>x.id===m.ilkId);M.ilk={se:a.se,sd:a.sd}}const S=macSimule(M);m.se=S.se;m.sd=S.sd;m.pen=S.pen;m.oyn=true;macBitir(S)}
function grupTablo(gr){const T={};for(const id of G.avr.gruplar[gr])T[id]={id,o:0,g:0,b:0,m:0,a:0,y:0,p:0};
 for(const m of G.avr.maclar)if(m.grup===gr&&m.oyn){const e=T[m.e],d=T[m.d];e.o++;d.o++;e.a+=m.se;e.y+=m.sd;d.a+=m.sd;d.y+=m.se;if(m.se>m.sd){e.g++;d.m++;e.p+=3}else if(m.se<m.sd){d.g++;e.m++;d.p+=3}else{e.b++;d.b++;e.p++;d.p++}}
 return Object.values(T).sort((a,b)=>b.p-a.p||(b.a-b.y)-(a.a-a.y)||b.a-a.a)}
function avrHafta(w){if(!G.avr)return;const ben=G.menajer.kulup;const W=G.avr.maclar.filter(m=>m.h===w);if(!W.length)return;
 for(const m of W)if(!m.oyn)avrMacOyna(m);
 for(const m of W){if(m.grup){const k=m.se>m.sd?m.e:m.se<m.sd?m.d:null;if(k)odul(k,4e5);else{odul(m.e,2e5);odul(m.d,2e5)}}
  if((m.e===ben||m.d===ben)&&!m.ilkId&&m.ko&&m.c!=='sl'&&m.c!=='uefa'){const k=kazanan(m);if(k===ben){mesaj(AVR_AD[m.c]+' bizim!',`${K(m.e).ad} ${m.se}-${m.sd} ${K(m.d).ad}${m.pen?` (pen. ${m.pen[0]}-${m.pen[1]})`:''}. ${AVR_AD[m.c]} müzemize geliyor! 🏆`,'mac');G.menajer.kupalar.push(AVR_AD[m.c]+' '+sezonAd());odul(ben,m.c==='usk'?3e6:5e5);guven(6)}else mesaj(AVR_AD[m.c],`${AVR_AD[m.c]} finalini kaybettik: ${K(m.e).ad} ${m.se}-${m.sd} ${K(m.d).ad}.`,'mac')}
  if(m.c==='tsk'||m.c==='usk'){const k=kazanan(m);G.avr[m.c].sampiyon=k;haber(`🏆 ${AVR_AD[m.c]}: ${K(k).ad} kupayı kaldırdı (${K(m.e).ad} ${m.se}-${m.sd} ${K(m.d).ad}).`)}}
 /* ilerleme */
 const tur=(c,h,yeniH,ad,tek)=>{const R=G.avr.maclar.filter(m=>m.c===c&&m.h===h&&m.ko);if(!R.length)return;const W2=R.map(kazanan);const elenen=R.map(m=>[m.e,m.d]).flat().filter(x=>!W2.includes(x));
  if(elenen.includes(ben))mesaj(AVR_AD[c]+' veda',`${AVR_AD[c]}'na veda ettik.`,'mac');
  if(W2.length===1){G.avr[c].sampiyon=W2[0];odul(W2[0],c==='sl'?8e6:3e6);const k=K(W2[0]);k.rep=clamp(k.rep+2,1,99);haber(`🏆🏆 ${AVR_AD[c]} şampiyonu ${k.ad}!`);
   if(W2[0]===ben){G.menajer.kupalar.push(AVR_AD[c]+' '+sezonAd());G.menajer.itibar=clamp(G.menajer.itibar+(c==='sl'?15:8),0,100);guven(25);mesaj('AVRUPA ŞAMPİYONUYUZ! 🏆',`${AVR_AD[c]}'nı kazandık! Tarihi bir gece. Bütün Türkiye bu zaferi kutluyor.`,'mac')}return}
  for(const id of W2)odul(id,c==='sl'?2e6:8e5);if(W2.includes(ben))mesaj(AVR_AD[c]+': tur atladık!',`${AVR_AD[c]}'nda ${ad} turuna yükseldik!`,'mac');
  const L=W2.slice().sort(()=>rnd()-.5);for(let i=0;i+1<L.length;i+=2){if(tek)avrMac(c,yeniH[0],ad,L[i],L[i+1],{ko:true});else ciftAyak(c,yeniH[0],yeniH[1],ad,L[i],L[i+1])}
  const benM=G.avr.maclar.find(m=>m.c===c&&m.h===yeniH[0]&&(m.e===ben||m.d===ben));if(benM)mesaj(AVR_AD[c]+' kurası',`${ad} turunda rakibimiz: <b>${K(benM.e===ben?benM.d:benM.e).ad}</b> (${yeniH.join(' ve ')}. hafta).`,'mac');
  haber(`🌍 ${AVR_AD[c]} ${ad}: ${G.avr.maclar.filter(m=>m.c===c&&m.h===yeniH[0]).map(m=>K(m.e).ad+' – '+K(m.d).ad).join(', ')}`)};
 if(w===15){const Q=[];for(const gr of 'ABCD')Q.push(grupTablo(gr).slice(0,2).map(x=>x.id));const elenen=Object.values(G.avr.gruplar).flat().filter(x=>!Q.flat().includes(x));
  if(elenen.includes(ben))mesaj('Şampiyonlar Ligi veda','Grupta ilk iki sırayı alamadık, Şampiyonlar Ligi\'ne veda ettik.','mac');if(Q.flat().includes(ben))mesaj('Şampiyonlar Ligi: gruptan çıktık!','Çeyrek finale yükseldik!','mac');
  const birinci=Q.map(q=>q[0]),ikinci=Q.map(q=>q[1]);const sh=[1,0,3,2];birinci.forEach((a,i)=>ciftAyak('sl',21,23,'Çeyrek final',ikinci[sh[i]],a));
  const benM=G.avr.maclar.find(m=>m.c==='sl'&&m.h===21&&(m.e===ben||m.d===ben));if(benM)mesaj('Şampiyonlar Ligi kurası',`Çeyrek finalde rakibimiz: <b>${K(benM.e===ben?benM.d:benM.e).ad}</b> (21 ve 23. hafta).`,'mac');
  haber(`🌍 Şampiyonlar Ligi çeyrek final: ${G.avr.maclar.filter(m=>m.c==='sl'&&m.h===21).map(m=>K(m.e).ad+' – '+K(m.d).ad).join(', ')}`)}
 if(w===23)tur('sl',23,[26,28],'Yarı final');if(w===28)tur('sl',28,[32],'Final',true);if(w===32)tur('sl',32,[],'',true);
 if(w===6)tur('uefa',6,[18,20],'Yarı final');if(w===20)tur('uefa',20,[27],'Final',true);if(w===27)tur('uefa',27,[],'',true)}
function avrGecen(){const t=G.sonTablo||tablo();return {lig:t.map(x=>x.id),ligS:t[0]&&t[0].id,kupaS:G.kupa&&G.kupa.sampiyon,slS:G.avr&&G.avr.sl&&G.avr.sl.sampiyon,uefaS:G.avr&&G.avr.uefa&&G.avr.uefa.sampiyon}}
function avrIlk(){/* 2002/03: 2001/02 sonuçlarına göre */const g={lig:['gs','fb','bjk','ts','kocaeli'].filter(K),ligS:'gs',kupaS:'kocaeli'};avrKur(g)}
function avrEskiKayit(){if(G.avr)return;if(G.yil===2002)avrIlk();else avrKur({lig:ligKulupleri().sort((a,b)=>b.rep-a.rep).map(k=>k.id)});for(let w=1;w<G.hafta;w++)avrHafta(w)}
function macEtiket(rec){if(rec.milli)return '🇹🇷 Milli maç · '+rec.milli.tur;if(rec.m&&rec.m.c)return AVR_AD[rec.m.c]+' · '+rec.m.tur;return rec.kupa?'Türkiye Kupası · '+KUPA_HAFTA[G.hafta]:'Süper Lig · '+G.hafta+'. hafta'}

/* ================= stadyum, tesis ve yönetim kurulu ================= */
const STAD_PROJE=[{id:'k5',ad:'Tribün ekleme (+5.000 koltuk)',ek:5000,m:6e6,h:16},{id:'k10',ad:'Yeni kale arkası tribünü (+10.000)',ek:10000,m:11e6,h:28},{id:'k20',ad:'Stadı baştan yap (+20.000)',ek:20000,m:22e6,h:45},{id:'loca',ad:'VIP locaları (gelir +%15)',loca:1,m:4e6,h:12},{id:'tesis',ad:'Antrenman tesisi yenile (gelişim ↑)',tesis:2,m:3e6,h:10},{id:'altyapi',ad:'Altyapı akademisi (genç kalitesi ↑)',altyapi:2,m:2.5e6,h:10},
 {id:'saglik',ad:'Sağlık merkezi (sakatlar daha çabuk iyileşir)',saglik:1,m:2e6,h:8},{id:'magaza',ad:'Taraftar mağazası (haftalık gelir ↑)',magaza:1,m:1.5e6,h:6},{id:'isik',ad:'Yeni ışıklar ve dev ekran (taraftar ↑)',taraftar:1,m:1.2e6,h:5},{id:'cim',ad:'Isıtmalı zemin (kondisyon ↑)',cim:1,m:1.8e6,h:6}];
function haftaNo(){return G.yil*40+G.hafta}
function insaatlar(k){if(!k.insaatlar)k.insaatlar=[];if(k.insaat){k.insaatlar.push(k.insaat);delete k.insaat}return k.insaatlar}
function insaatBaslat(pid){const k=benimKulup();const pr=STAD_PROJE.find(x=>x.id===pid);if(!k||!pr)return {ok:false,m:'?'};
 if(insaatlar(k).some(x=>x.pid===pid))return {ok:false,m:'Bu proje zaten devam ediyor.'};
 if(!G.hile.para&&!G.hile.torpil){if(G.menajer.guven<45)return {ok:false,m:'Başkan: "Önce sahada sonuç alın, sonra yatırım konuşuruz."'};if(k.bakiye<pr.m*.4)return {ok:false,m:`Başkan: "Kasada para yok. En az ${para(pr.m*.4)} lazım."`}}
 if(!G.hile.para){k.bakiye-=pr.m;k.borc+=Math.max(0,-k.bakiye);if(k.bakiye<0)k.bakiye=0}
 k.insaatlar.push({pid,ad:pr.ad,bitis:haftaNo()+pr.h,h:pr.h});haber(`🏗 ${k.ad} ${pr.ad.toLocaleLowerCase('tr')} projesine başladı.`);kaydet();return {ok:true,m:`Yönetim onayladı! İnşaat başladı, yaklaşık ${pr.h} hafta sürecek.`}}
/* hızlandırma: 'yari' kalan süreyi yarıya indirir, 'bitir' hemen tamamlar */
function hizMaliyet(ins,mod){const pr=STAD_PROJE.find(x=>x.id===ins.pid);const kalan=Math.max(0,ins.bitis-haftaNo());const o=kalan/ins.h;return Math.round(pr.m*(mod==='bitir'?.6*o:.3*o)/1e4)*1e4}
function insaatHizlandir(pid,mod){const k=benimKulup();const ins=insaatlar(k).find(x=>x.pid===pid);if(!ins)return '?';const kalan=ins.bitis-haftaNo();if(kalan<=0)return 'Zaten bitmek üzere.';
 const m=hizMaliyet(ins,mod);if(!G.hile.para){if(k.bakiye<m)return `Kasada ${para(m)} yok.`;k.bakiye-=m}
 if(mod==='bitir'){ins.bitis=haftaNo();insaatHafta();kaydet();return ekDuzelt(`⚡ Ekstra ekip ve fazla mesaiyle ${ins.ad} hemen tamamlandı!`)}
 const yk=Math.ceil(kalan/2);ins.bitis=haftaNo()+yk;kaydet();return `⚡ İnşaat hızlandırıldı: ${yk} hafta kaldı.`}
function insaatHafta(){for(const k of G.kulupler){if(!k.insaat&&!(k.insaatlar&&k.insaatlar.length))continue;for(const ins of [...insaatlar(k)]){if(haftaNo()<ins.bitis)continue;const pr=STAD_PROJE.find(x=>x.id===ins.pid);
  if(pr.ek){k.kap+=pr.ek}if(pr.loca)k.loca=(k.loca||0)+1;if(pr.tesis)k.tesis=clamp(k.tesis+pr.tesis,1,20);if(pr.altyapi)k.altyapi=clamp(k.altyapi+pr.altyapi,1,20);
  if(pr.saglik)k.saglik=(k.saglik||0)+1;if(pr.magaza)k.magaza=(k.magaza||0)+1;if(pr.cim)k.cim=(k.cim||0)+1;if(pr.taraftar)k.taraftar=clamp(k.taraftar+1,1,20);
  if(k.id===G.menajer.kulup){mesaj('İnşaat tamamlandı 🏟',`${pr.ad} bitti!${pr.ek?` Stadımızın kapasitesi artık ${k.kap.toLocaleString('tr-TR')}.`:''} Taraftarlar çok mutlu.`,'yonetim');k.taraftar=clamp(k.taraftar+1,1,20)}
  haber(`🏟 ${k.ad}: ${pr.ad} tamamlandı.`);k.insaatlar.splice(k.insaatlar.indexOf(ins),1)}}}
/* yönetim kurulu */
const YON_GOREV=['Başkan','Asbaşkan','Futbol şube sorumlusu','Mali işler sorumlusu','Altyapı sorumlusu','Basın sözcüsü'];
const YON_AD=['Ahmet','Mehmet','Mustafa','Kemal','Orhan','Haluk','Erol','Nihat','Cengiz','Turgay','Sedat','Faruk','Yılmaz','Necdet','Rıza','Tahsin'];
const YON_SOY=['Altınok','Bayraktar','Karaca','Gürsoy','Tekeli','Ünlüsoy','Demirtaş','Ergin','Saraçoğlu','Kocabaş','Arıkan','Yazıcı','Ilgaz','Soydan','Akbulut','Erdemli'];
function yonetimKurulu(){const k=benimKulup();if(!k)return [];if(!k.yk||k.yk.length<6){const r=()=>pick(YON_AD)+' '+pick(YON_SOY);k.yk=YON_GOREV.map(g=>({g,ad:r(),iliski:ri(45,65),etki:g==='Başkan'?100:ri(30,80)}))}return k.yk}
function yoneticiyeTavir(i,ne){const k=benimKulup();const Y=yonetimKurulu();const y=Y[i];const bas=Y[0];let m='';
 const hk=haftaNo();y._ov=y._ov||{};
 if(ne==='ovgu'){if(y._ov.h===hk){m=`${y.ad} gülümsedi: "Sağ olun hocam, biliyorum."`;return ekDuzelt(m)}y._ov.h=hk;y.iliski=clamp(y.iliski+8,0,100);if(y.g==='Başkan')guven(2);m=`${y.ad} memnun oldu: "Hocam, birlikte başaracağız."`}
 else if(ne==='elestir'){y.iliski=clamp(y.iliski-15,0,100);if(y.g==='Başkan'){guven(-8);m=`Başkan ${y.ad} çok sinirlendi: "Bana kimse ayar veremez!" Güveni ciddi düştü.`;haber(`🔥 ${k.ad}'ta deprem: teknik direktör ${G.menajer.ad} başkan ${y.ad}'ı eleştirdi!`)}
  else{const destek=G.menajer.guven>=55;if(destek){bas.iliski=clamp(bas.iliski+2,0,100);m=`Basında ${y.g.toLocaleLowerCase('tr')} ${y.ad}'ı eleştirdiniz. Taraftar sizden yana, başkan sessiz kaldı.`;takimMoral(1)}else{guven(-3);m=`${y.ad} eleştirilerinize sert cevap verdi. Başkan ondan yana çıktı, size güveni azaldı.`}haber(`🗞 ${G.menajer.ad}, ${k.ad} yöneticisi ${y.ad}'ı açık açık eleştirdi.`)}}
 else if(ne==='gonder'){if(y.g==='Başkan')return 'Başkanı siz gönderemezsiniz; onu genel kurul seçer.';
  const ikna=(G.menajer.guven-40)/60+(bas.iliski-50)/100-(y.etki-50)/150+(G.hile.torpil?1:0);
  if(rnd()<ikna){const eski=y.ad;y.ad=pick(YON_AD)+' '+pick(YON_SOY);y.iliski=ri(60,75);y.etki=ri(30,60);m=`Başkan ${bas.ad} sizi dinledi ve ${y.g.toLocaleLowerCase('tr')} ${eski}'ı görevden aldı! Yerine ${y.ad} geldi, sizinle iyi anlaşıyor.`;
   if(y.g==='Futbol şube sorumlusu'||y.g==='Mali işler sorumlusu'){k.tb+=1.5e6;m+=` Yeni yönetici transfer bütçesine ${para(1.5e6)} ekledi.`}if(y.g==='Altyapı sorumlusu')k.altyapi=clamp(k.altyapi+1,1,20);if(y.g==='Basın sözcüsü')takimMoral(1);guven(2);haber(`🏛 ${k.ad}'ta ${eski} görevden alındı. ${G.menajer.ad}'ın isteği etkili oldu.`)}
  else{bas.iliski=clamp(bas.iliski-12,0,100);guven(-7);m=`Başkan ${bas.ad} isteğinizi reddetti: "Yönetimi ben belirlerim, siz takımla ilgilenin!" Güveni düştü.`}}
 kaydet();return ekDuzelt(m)}

/* ---------- takımla konuşma ve maç primi ---------- */
const TAKIM_KONUS=[{id:'cekiduzen',t:'⚠ "Hepiniz kendinize çeki düzen verin!"'},{id:'performans',t:'📈 "Daha fazlasını yapabilirsiniz, performansı yükseltin"'},{id:'moral',t:'🤗 "Size güveniyorum, harika bir takımsınız"'},{id:'baski',t:'😤 "Kaybedersek herkes kadro dışı kalabilir"'}];
function takimKonus(id){const ben=G.menajer.kulup;const L=kadro(ben).filter(p=>!p.genc);if(G._takimH===haftaNo())return {c:'Takımla bu hafta zaten konuştunuz.'};G._takimH=haftaNo();
 const t=tablo();const s=t.findIndex(x=>x.id===ben)+1;const form=(t.find(x=>x.id===ben)||{form:[]}).form.slice(-3);const kotu=form.filter(x=>x==='M').length>=2;const iyi=form.filter(x=>x==='G').length>=2;let c='',ok=0;
 for(const p of L){let d=0;
  if(id==='cekiduzen'){d=kotu?(rnd()<.65?1:-1):(rnd()<.35?1:-2);if(d>0)p.motive=G.hafta+1}
  else if(id==='performans'){d=rnd()<.55?1:0;if(d>0)p.motive=G.hafta+1}
  else if(id==='moral'){d=iyi?1:(rnd()<.6?2:0)}
  else if(id==='baski'){d=rnd()<.4?1:-2;if(d>0)p.motive=G.hafta+1}
  moral(p,d);if(d>0)ok++}
 const oran=ok/Math.max(1,L.length);
 c=oran>.6?'Oyuncular hırslandı! Soyunma odasında müthiş bir hava var. 🔥':oran>.35?'Oyuncuların bir kısmı etkilendi, bazıları ise sessiz kaldı.':'Konuşmanız pek tutmadı, bazı oyuncular kırıldı.';
 if(id==='baski'&&oran<.4)haber(`🗞 ${K(ben).ad} soyunma odasında gerginlik: oyuncular hocalarının sözlerine tepkili.`);kaydet();return {c,oran}}
function primVer(u){const ben=G.menajer.kulup;const k=K(ben);const sm=benimSonrakiMac&&benimSonrakiMac();
 const ref=Math.max(1,k.rep*k.rep*20);const b=Math.min(.06,.015+u/ref*.035);G.prim={h:G.hafta||1,u,b,rk:sm?sm.rakip:null};for(const p of kadro(ben))moral(p,1);kaydet();
 return `Galibiyet halinde takıma toplam ${para(u)} prim ödenecek. Oyuncular coştu! (bu maçta takım gücü yaklaşık +%${Math.round(b*100)})`}
function primOde(M){const ben=G.menajer.kulup;if(!G.prim||G.prim.h!==G.hafta||(M.e!==ben&&M.d!==ben))return;const g=M.e===ben?M.se:M.sd,r=M.e===ben?M.sd:M.se;const won=g>r||(M.pen&&((M.e===ben)===(M.pen[0]>M.pen[1])));
 if(won){if(!G.hile.para)K(ben).bakiye-=G.prim.u;mesaj('Prim ödendi',`Galibiyet sonrası oyunculara söz verilen ${para(G.prim.u)} prim dağıtıldı.`,'yonetim');haber(`💰 ${K(ben).ad} yönetimi galibiyet primini oyuncuların hesabına yatırdı.`)}else{for(const p of kadro(ben))moral(p,-1)}delete G.prim}

/* ---------- sözleşme yardımcıları ---------- */
function bitenler(ben){return kadro(ben).filter(p=>p.sz<=G.yil+1&&!p.kiralik&&!p.genc).concat(kiradakiler().filter(p=>p.sz<=G.yil+1))}
function otoUzatilacak(ben){const L=kadro(ben).filter(p=>!p.genc&&!p.kiralik).sort((a,b)=>b.ca-a.ca);const ust=new Set(L.slice(0,20).map(p=>p.id));
 return bitenler(ben).filter(p=>(ust.has(p.id)||(p.y<=23&&p.pa>=p.ca+8)||(p.kiralik&&p.kiralik.from===ben))&&!(p.y>=35))}
function topluYenile(L){for(const p of L){p.maas=maasTalep(p);p.sz=G.yil+1+yilTalep(p);moral(p,1);delete p.sozSz}kaydet()}
function eskiOyuncular(ben){const k=K(ben);return Object.values(G.oy).filter(p=>p.k===null&&(p.eski===ben||(p.gecmis&&p.gecmis.length&&p.gecmis[p.gecmis.length-1].k===k.kisa)))}
function geriImzala(L){const ben=G.menajer.kulup;for(const p of L){p.k=ben;p.maas=maasTalep(p);p.sz=G.yil+1+yilTalep(p);delete p.eski;p.mor=14}kaydet()}

/* forma planını uygula (oyuncu sayfasından ya da konuşma sonrası) */
function formaPlani(p,plan,konusma){const ben=G.menajer.kulup;p.sure=plan||undefined;if(!plan)delete p.sure;p.sureH=haftaNo();let s='';
 if(plan&&p.genc){delete p.genc;s+=`${p.ad} A takıma yükseltildi. `}
 if(plan==='cok'){moral(p,konusma?4:2);s+=`${p.ad} artık düzenli oynayacak. Çok mutlu!`}
 else if(plan==='ara'){moral(p,konusma?2:1);s+=`${p.ad} iki maçta bir ilk 11'de olacak.`}
 else if(plan==='az'){const ok=rnd()<.6||p.y<=21;moral(p,ok?0:-3);s+=ok?`${p.ad}: "Anlıyorum hocam, sabırla çalışacağım." Genelde yedek kulübesinde olacak.`:`${p.ad} hayal kırıklığına uğradı ama kararınıza saygı duyuyor. Genelde yedekte olacak.`}
 else s+=`${p.ad} için özel plan kaldırıldı, kadroya gücüne göre girecek.`;
 if(G.taktik.oto===false&&plan){G.taktik.oto=true;s+=' (Otomatik kadro seçimi açıldı.)'}
 if(G.taktik.oto!==false)otoKadro();kaydet();return ekDuzelt(s)}

/* ================= kiralık gönderme (oyuncu maç oynayıp gelişsin) ================= */
function kiraAdaylari(p){const ben=G.menajer.kulup;const g=grupOf(p.m);const ihtiyac={K:1,D:4,M:4,F:2}[g];
 return G.kulupler.filter(k=>(k.lig===1||k.lig===2)&&k.id!==ben).map(k=>{const L=kadro(k.id).filter(q=>!q.genc&&grupOf(q.m)===g&&q.id!==p.id);const sira=L.filter(q=>q.ca>p.ca).length;
  const sans=sira<ihtiyac?3:sira<ihtiyac+2?2:1;return {k,sira,sans,sansAd:['','Az','Orta','Yüksek'][sans]}}).filter(a=>a.sans>=2).sort((a,b)=>b.sans-a.sans||a.k.lig-b.k.lig||b.k.rep-a.k.rep).slice(0,6)}
function kiraliGonder(p,kid){const ben=G.menajer.kulup;const k=K(kid);if(!k)return 'Kulüp bulunamadı';if(!pencereAcik()&&!G.hile.torpil)return 'Kiralık göndermek için transfer döneminin açık olması lazım (ya da Torpil modu).';
 if(p.k!==ben)return 'Bu oyuncu sizin değil.';if(!G.hile.torpil&&k.lig===0&&p.ca<k.rep-18)return ekDuzelt(`${k.ad}: "Bu oyuncuya bizde yer yok, kiralık almıyoruz."`);delete p.genc;p.kiralik={from:ben,pay:1,giden:true,m0:p.s.m,g0:p.s.g};p.k=kid;
 G.taktik.ilk11=G.taktik.ilk11.filter(x=>x!==p.id);G.taktik.yedek=G.taktik.yedek.filter(x=>x!==p.id);delete G.liste[p.id];moral(p,2);
 mesaj('Kiralık gönderildi',`${p.ad} sezon sonuna kadar ${k.ad} takımına kiralandı. Maaşını onlar ödeyecek. Maç oynadıkça gelişecek, sezon sonunda otomatik geri dönecek.`,'transfer',{p:p.id});
 haber(`✍ ${K(ben).ad}, genç oyuncusu ${p.ad}'ı ${k.ad}'a kiraladı.`);if(G.taktik.oto!==false)otoKadro();kaydet();return ekDuzelt(`${p.ad} ${k.ad} takımına kiralandı.`)}
function kiraOtomatik(p){const a=kiraAdaylari(p)[0];if(!a)return `${p.ad} için forma şansı verecek uygun bir kulüp bulunamadı.`;return kiraliGonder(p,a.k.id)}
function geriCagir(p){const ben=G.menajer.kulup;if(!p.kiralik||p.kiralik.from!==ben)return 'Bu oyuncu bizden kiralık değil.';if(!pencereAcik()&&!G.hile.torpil)return 'Geri çağırmak için transfer döneminin açık olması lazım.';
 const k=K(p.k);delete p.kiralik;p.k=ben;mesaj('Kiralıktan döndü',`${p.ad} ${k?k.ad:''} takımından erken geri çağrıldı.`,'transfer',{p:p.id});kaydet();return ekDuzelt(`${p.ad} geri döndü.`)}
const kiradakiler=()=>{const ben=G.menajer.kulup;return Object.values(G.oy).filter(p=>p.kiralik&&p.kiralik.from===ben&&p.k!==ben)};
function kiraRaporu(){const L=kiradakiler();if(!L.length||![12,24,33].includes(G.hafta))return;
 mesaj('✈️ Kiralık oyuncu raporu',L.map(p=>{const m=p.s.m-(p.kiralik.m0||0),g=p.s.g-(p.kiralik.g0||0);return `• ${p.ad} (${K(p.k).ad}): ${m} maç${g?`, ${g} gol`:''}${m>=G.hafta*.6?' — düzenli oynuyor 👍':m<G.hafta*.25?' — az oynuyor ⚠️':''}`}).join('\n')+'\n\nSezon sonunda hepsi otomatik dönecek.','transfer')}

/* ================= moral: mutsuzluk sebepleri ve çözümleri ================= */
const MORAL_YUZ=m=>m>=16?'😄':m>=12?'🙂':m>=8?'😐':'😠';
function mutsuzluk(p){const ben=G.menajer.kulup;if(p.k!==ben)return [];const S=[];const ilk=G.taktik.ilk11.includes(p.id);
 if(!ilk&&!p.genc&&!p.sure&&!p.soz&&G.hafta>=3&&p.ca>=ust15(p))S.push({k:'forma',ad:'Forma bulamıyor',cz:'⬆️ Düzenli oynat'});
 if(p.sure==='az'&&p.mor<10)S.push({k:'forma',ad:'Az oynamaktan mutsuz',cz:'🔁 Arada oynat'});
 if(p.sz<=G.yil+1&&!p.genc)S.push({k:'sozlesme',ad:'Sözleşmesi bitiyor',cz:'✍ Sözleşme yenile'});
 if(p.maas<maasHesap(p)*.8)S.push({k:'maas',ad:'Maaşını düşük buluyor',cz:'💶 Zam ver'});
 if(G.liste[p.id])S.push({k:'liste',ad:'Transfer listesinde',cz:'Listeden çıkar'});
 if(p._gitmek)S.push({k:'avrupa',ad:'Aklı Avrupa\'da',cz:'🤝 Teklif gelirse bırakırız de'});
 if(p.kadroDisi)S.push({k:'kadrodisi',ad:'Kadro dışı bırakıldı',cz:'🤝 Affet, kadroya al'});
 if(p.sak)S.push({k:'sakat',ad:'Sakatlık yüzünden moralsiz',cz:null});
 return S}
function mutsuzlukCoz(p,k){let s='';
 if(k==='forma'){s=formaPlani(p,p.sure==='az'?'ara':'cok',true)}
 else if(k==='sozlesme'){topluYenile([p]);moral(p,3);s=`${p.ad} yeni sözleşmeyi imzaladı (${p.sz} yazına kadar, ${para(p.maas)}/hafta).`}
 else if(k==='maas'){p.maas=Math.round(maasHesap(p)*.95/50)*50;moral(p,4);s=`${p.ad}'ın maaşı ${para(p.maas)}/hafta oldu. Çok memnun.`}
 else if(k==='liste'){delete G.liste[p.id];delete p.listede;moral(p,3);s=`${p.ad} transfer listesinden çıkarıldı. Rahatladı.`}
 else if(k==='avrupa'){delete p._gitmek;moral(p,3);s=`${p.ad}: "Teşekkürler hocam, o zamana kadar her şeyimi vereceğim."`}
 else if(k==='kadrodisi'){delete p.kadroDisi;moral(p,3);s=`${p.ad} affedildi ve kadroya döndü.`}
 kaydet();return ekDuzelt(s)}
/* her hafta: sebebi kalmayan oyuncunun morali yavaş yavaş düzelir, sebep sürerse yavaş düşer */
function moralHafta(){const ben=G.menajer.kulup;if(!ben)return;for(const p of kadro(ben)){const S=mutsuzluk(p).filter(x=>x.k!=='sakat');
 if(!S.length){if(p.mor<13)p.mor=clamp(p.mor+1,1,20)}else if(S.some(x=>x.k==='forma'||x.k==='maas'||x.k==='kadrodisi')&&p.mor>5&&G.hafta%2===0)p.mor=clamp(p.mor-1,1,20)}}

/* ================= teknik ekip (gerçek isimler; puanlar tahminidir) ================= */
const EKIP_ROL={yardimci:{ad:'Yardımcı antrenör',et:'Maçlarda takımın gücünü artırır'},kaleci:{ad:'Kaleci antrenörü',et:'Kalecilerin gelişimini hızlandırır'},kondisyon:{ad:'Kondisyoner',et:'Oyuncular maç sonrası daha hızlı toparlanır'},saglik:{ad:'Doktor / fizyoterapist',et:'Sakatlıklar daha çabuk iyileşir'},altyapi:{ad:'Altyapı sorumlusu',et:'Genç oyuncular daha hızlı gelişir'},gozlemci:{ad:'Gözlemci',et:'Oyuncu arar ve izler'}};
const EKIP_UNLU=[
 ['Carlos Queiroz','POR','yardimci',18,'manu'],['Pat Rice','ENG','yardimci',15,'arsenal'],['Phil Thompson','ENG','yardimci',15,'liverpool'],['Sammy Lee','ENG','yardimci',14,'liverpool'],
 ['Mauro Tassotti','ITA','yardimci',16,'milan'],['Italo Galbiati','ITA','yardimci',15,'roma'],['Narciso Pezzotti','ITA','yardimci',15,'juve'],['Toni Grande','ESP','yardimci',15,'real'],['Michael Henke','GER','yardimci',15,'bayern'],['Fatih Terim','TUR','yardimci',19,null],
 ['Frans Hoek','NED','kaleci',18,'barca'],['Tony Coton','ENG','kaleci',15,'manu'],['Joe Corrigan','ENG','kaleci',14,'liverpool'],['Villiam Vecchi','ITA','kaleci',16,'milan'],['Sepp Maier','GER','kaleci',17,'bayern'],
 ['Valter Di Salvo','ITA','kondisyon',17,'manu'],['Mike Clegg','ENG','kondisyon',15,'manu'],['Antonio Pintus','ITA','kondisyon',16,null],
 ['Hans-Wilhelm Müller-Wohlfahrt','GER','saglik',19,'bayern'],['Jean-Pierre Meersseman','BEL','saglik',18,'milan'],['Gary Lewin','ENG','saglik',16,'arsenal'],
 ['Liam Brady','IRL','altyapi',16,'arsenal'],['Steve Heighway','ENG','altyapi',16,'liverpool'],['Eric Harrison','ENG','altyapi',17,null],
 ['Piet de Visser','NED','gozlemci',18,null,'BRA'],['Monchi','ESP','gozlemci',18,null,'GAM'],['Steve Rowley','ENG','gozlemci',17,'arsenal','BAV'],['Les Kershaw','ENG','gozlemci',16,'manu','BAV']];
function ekipHavuz(){if(!G.ekipHavuz){const H=[];let i=0;for(const e of EKIP_UNLU)H.push({id:'e'+(i++),ad:e[0],u:e[1],rol:e[2],yet:e[3],kulup:e[4],uzman:e[5]||null,unlu:1});
  for(const r of ['yardimci','kaleci','kondisyon','saglik','altyapi'])for(let j=0;j<3;j++)H.push({id:'e'+(i++),ad:yeniIsim('TUR'),u:'TUR',rol:r,yet:ri(7,14),kulup:null});G.ekipHavuz=H}
 if(!G.ekip)G.ekip={};return G.ekipHavuz}
function ekipMaasi(e){return Math.round((e.unlu?e.yet*e.yet*45:e.yet*e.yet*22)/50)*50}
function ekipTazminat(e){return e.kulup?e.yet*90000:0}
function ekipSans(e,kat){if(G.hile.torpil)return 1;const k=benimKulup();let s=.3+(k.rep-60)/55+(kat-1)*.55-(e.kulup?.25:0)-(e.yet>=18?.12:0)+(e.u==='TUR'?.15:0);return clamp(s,.03,.97)}
function ekipYet(rol){const e=G.ekip&&G.ekip[rol];return e?e.yet:0}
function ekipTeklif(id,kat){ekipHavuz();const e=G.ekipHavuz.find(x=>x.id===id);const k=benimKulup();if(!e)return {ok:false,m:'?'};
 if(e._red===G.hafta+'/'+G.yil)return {ok:false,m:`${e.ad} bu hafta teklifinizi zaten reddetti. Haftaya tekrar deneyin.`};
 const maas=Math.round(ekipMaasi(e)*kat/50)*50,tz=ekipTazminat(e);
 if(!G.hile.para&&k.bakiye<tz)return {ok:false,m:`${K(e.kulup).ad} serbest bırakmak için ${para(tz)} tazminat istiyor. Kasada yok.`};
 if(rnd()>ekipSans(e,kat)){e._red=G.hafta+'/'+G.yil;kaydet();return {ok:false,m:ekDuzelt(`${e.ad}: "Teşekkür ederim ama şu an ${e.kulup?K(e.kulup).ad+"'dan ayrılmayı":'bu teklifi'} düşünmüyorum."`)}}
 if(!G.hile.para)k.bakiye-=tz;const yeni=Object.assign({},e,{maas});G.ekipHavuz=G.ekipHavuz.filter(x=>x!==e);
 if(e.rol==='gozlemci'){G.gozlemci.push({id:'g'+(G.sonId++),ad:e.ad,yet:e.yet,maas,uzman:e.uzman||'BAV',gorev:null,unlu:1})}
 else{const eski=G.ekip[e.rol];if(eski){delete eski.maas;eski.kulup=null;G.ekipHavuz.push(eski)}G.ekip[e.rol]=yeni}
 haber(`🤝 ${k.ad}, ${e.ad}'ı ${EKIP_ROL[e.rol].ad.toLocaleLowerCase('tr')} olarak kadrosuna kattı${e.kulup?' ('+K(e.kulup).ad+"'dan)":''}.`);kaydet();
 return {ok:true,m:ekDuzelt(`${e.ad} kabul etti! ${EKIP_ROL[e.rol].ad} olarak işe başladı (${para(maas)}/hafta).`)}}
function ekipKov(rol){const e=G.ekip[rol];if(!e)return;delete G.ekip[rol];e.kulup=null;G.ekipHavuz.push(e);kaydet()}
function ekipMaasToplam(){return Object.values(G.ekip||{}).reduce((a,e)=>a+(e.maas||0),0)}
/* gözlemci bölge / mevki araştırması */
function bolgeUyar(p,b){if(p.k===G.menajer.kulup)return false;if(!b||b==='HEPSI')return !!p.k;const k=p.k&&K(p.k);
 return b==='TUR'?(k&&k.lig===1):b==='TUR2'?p.k==='YD:TUR2':b==='AVR'?(k&&k.lig===0):p.k==='YD:'+b}
function mevkiUyar(p,m){if(!m)return true;if(m==='DRL')return p.m==='DR'||p.m==='DL';if(m==='MRL')return p.m==='MR'||p.m==='ML';return p.m===m}
function arastirmaBul(gv,g,n){const yarar=p=>{const e=seviyeEsik(grupOf(p.m));return p.ca>=e.yedS-3||(p.y<=21&&p.pa>=e.ilkS)};let L=Object.values(G.oy).filter(p=>!G.rapor[p.id]&&bolgeUyar(p,gv.bolge)&&mevkiUyar(p,gv.m)&&(!gv.maxY||p.y<=gv.maxY)&&(!gv.minCa||p.ca>=gv.minCa));const L2=L.filter(yarar);if(L2.length)L=L2;
 const gur=(20-g.yet)/40;const fz=p=>gv.fel&&G.felsefe?(uyum(p)-10)*1.6:0;return L.sort((a,b)=>(b.pa*.55+b.ca*.45+fz(b))*rf(1-gur,1+gur)-(a.pa*.55+a.ca*.45+fz(a))*rf(1-gur,1+gur)).slice(0,n)}

/* istenen kulübe satış teklifi */
function satisTeklifEt(p,kid,u){const ben=G.menajer.kulup;const k=K(kid);if(!k||p.k!==ben)return {ok:false,m:'?'};
 if(!pencereAcik()&&!G.hile.torpil)return {ok:false,m:'Satış için transfer döneminin açık olması lazım (ya da Torpil modu).'};
 const d=deger(p);
 if(!G.hile.torpil){
  if(k.lig===0&&p.ca<k.rep-15)return {ok:false,m:ekDuzelt(`${k.ad}: "Bu oyuncu bizim seviyemizde değil, ilgilenmiyoruz."`)};
  const tb=k.lig===0?Math.max(k.tb*1e6>1e5?k.tb:0,0):k.tb;const butce=k.lig===0?Math.max(tb,k.rep*900000):tb;
  if(u>butce)return {ok:false,m:ekDuzelt(`${k.ad}'ın bütçesi bu fiyata yetmiyor (en fazla ${para(Math.round(butce/5e4)*5e4)}).`)};
  const sinir=d*(k.lig===0?1.3:1.12)*(0.9+rnd()*0.2);
  if(u>sinir)return {ok:false,m:ekDuzelt(`${k.ad} fiyatı fazla buldu. "En fazla ${para(Math.round(sinir*.95/5e4)*5e4)} veririz" diyorlar.`)};
  if(p.ca>k.rep+10&&rnd()<.65)return {ok:false,m:ekDuzelt(`${p.ad} ${k.ad}'a gitmek istemiyor, daha büyük bir kulüp bekliyor.`)}}
 if(k.lig!==0)k.tb=Math.max(0,k.tb-u);oyuncuSat(p,kid,u);
 mesaj('Satış tamamlandı',`${p.ad}, ${k.ad} kulübüne ${para(u)} bedelle satıldı. Para kasaya girdi.`,'transfer',{p:p.id});kaydet();
 return {ok:true,m:ekDuzelt(`✅ ${k.ad} kabul etti! ${p.ad} ${para(u)} bedelle satıldı.`)}}

/* ================= oyun felsefesi ================= */
const FELSEFE={
 pas:{ad:'Pas oyunu, topa sahip ol',ik:'🎯',e:'Kısa paslarla oyunu kontrol et, topu rakibe verme, sabırla boşluk ara.',a:['pas','tek','kar','poz'],gk:['pas','poz'],diz:'4-3-3',zih:'dengeli',ornek:'Barcelona, Ajax'},
 hucum:{ad:'Hücum futbolu',ik:'⚔️',e:'Önde oyna, çok pozisyon üret, kanatlar ve forvetlerle sürekli gol ara.',a:['bit','tek','hiz','pas'],gk:['bir','ref'],diz:'4-3-3',zih:'hucum',ornek:'Arsenal, Real Madrid'},
 kontra:{ad:'Kontra atak',ik:'⚡',e:'Geride derli toplu dur, topu kazanınca hızlı adamlarla bir anda rakip kaleye in.',a:['hiz','bit','kap','day'],gk:['ref','bir'],diz:'4-5-1',zih:'dengeli',ornek:'Porto, Valencia'},
 pres:{ad:'Yüksek pres',ik:'🔥',e:'Rakibe nefes aldırma, topu rakip yarı alanda kap, 90 dakika koş.',a:['day','kap','hiz','kar'],gk:['bir','poz'],diz:'4-2-3-1',zih:'hucum',ornek:'Liverpool, Dortmund'},
 savunma:{ad:'Sağlam savunma, disiplin',ik:'🛡️',e:'Önce gol yeme. Organize, disiplinli, az hata yapan bir takım.',a:['mar','poz','kap','kaf'],gk:['poz','hav'],diz:'5-3-2',zih:'savunma',ornek:'Juventus, Milan'},
 fizik:{ad:'Fizik ve direkt oyun',ik:'💪',e:'Güçlü, havada etkili oyuncular; uzun toplarla kısa yoldan sonuca git.',a:['kaf','day','kap','bit'],gk:['hav','ref'],diz:'4-4-2',zih:'dengeli',ornek:'Bayern, klasik İngiliz oyunu'}};
const FEL_ISIM={'Carlos Queiroz':'pas','Pat Rice':'hucum','Phil Thompson':'pres','Sammy Lee':'pres','Mauro Tassotti':'savunma','Italo Galbiati':'savunma','Narciso Pezzotti':'savunma','Toni Grande':'hucum','Michael Henke':'fizik','Fatih Terim':'hucum',
 'Frans Hoek':'pas','Tony Coton':'savunma','Joe Corrigan':'fizik','Villiam Vecchi':'savunma','Sepp Maier':'fizik','Valter Di Salvo':'pres','Mike Clegg':'fizik','Antonio Pintus':'pres',
 'Hans-Wilhelm Müller-Wohlfahrt':'fizik','Jean-Pierre Meersseman':'pres','Gary Lewin':'hucum','Liam Brady':'pas','Steve Heighway':'pres','Eric Harrison':'hucum','Piet de Visser':'hucum','Monchi':'kontra','Steve Rowley':'hucum','Les Kershaw':'pas'};
function ekipFelsefe(e){if(!e)return null;if(e.fel)return e.fel;e.fel=FEL_ISIM[e.ad]||Object.keys(FELSEFE)[[...String(e.ad)].reduce((a,c)=>a+c.charCodeAt(0),0)%6];return e.fel}
/* oyuncunun felsefeye uyumu (1-20): anahtar özellikleri + kendi içindeki güçlü yanı */
const FEL_GRUP={hucum:{D:['pas','hiz','tek'],M:['pas','tek','bit','hiz'],F:['bit','tek','hiz']},pas:{D:['pas','tek','poz'],M:['pas','tek','kar'],F:['tek','pas','kar']},kontra:{D:['hiz','kap','poz'],M:['hiz','kap','pas','day'],F:['hiz','bit']},
 pres:{D:['hiz','kap','day'],M:['day','kap','kar'],F:['day','hiz','kap']},savunma:{D:['mar','poz','kap','kaf'],M:['kap','poz','day'],F:['kaf','day','bit']},fizik:{D:['kaf','day','mar'],M:['day','kap','kaf'],F:['kaf','bit','day']}};
function uyumHam(p,f){const F=FELSEFE[f];const g=grupOf(p.m);const A=g==='K'?F.gk:FEL_GRUP[f][g];const ort=A.reduce((s,k)=>s+p.a[k],0)/A.length;
 const rel=g==='K'?['ref','hav','bir','poz','kar']:ATTR.filter(k=>PROF[g][k]>=.7);const genel=rel.reduce((s,k)=>s+p.a[k],0)/rel.length;return ort/Math.max(1,genel)}
let UYUM_ST=null;
function uyumIstat(){if(UYUM_ST)return UYUM_ST;UYUM_ST={};const L=Object.values(G.oy).filter(p=>p.a);for(const f of Object.keys(FELSEFE))for(const g of ['K','D','M','F']){const v=L.filter(p=>grupOf(p.m)===g).map(p=>uyumHam(p,f));const n=v.length||1;const o=v.reduce((a,b)=>a+b,0)/n;const sd=Math.sqrt(v.reduce((a,b)=>a+(b-o)*(b-o),0)/n)||.1;UYUM_ST[f+g]=[o,sd]}return UYUM_ST}
/* oyuncunun felsefeye uyumu (1-20): aynı mevkideki oyunculara göre bu oyun tarzına ne kadar yatkın */
function uyum(p,f){f=f||G.felsefe;if(!f||!p||!p.a)return 0;const st=uyumIstat()[f+grupOf(p.m)];const z=(uyumHam(p,f)-st[0])/st[1];return clamp(Math.round(12+z*3),1,20)}
const UYUM_AD=u=>u>=15?['🟢','Felsefene çok uygun']:u>=10?['🟡','Uyum sağlar']:['🔴','Felsefene uymuyor'];
/* takım felsefe çarpanı (haftada bir hesaplanır): ekip uyumu + diziliş/anlayış uyumu */
function felsefeEkipBonus(){const f=G.felsefe;if(!f)return 0;let b=0;for(const [r,e] of Object.entries(G.ekip||{}))if(ekipFelsefe(e)===f)b+=r==='yardimci'?.015:.006;
 for(const g of G.gozlemci||[])if(ekipFelsefe(g)===f)b+=.002;const F=FELSEFE[f];if(G.taktik.dizilis===F.diz)b+=.01;if(G.taktik.zihniyet===F.zih)b+=.008;return b}
function felsefeCarpan(p){if(!G.felsefe||p.k!==G.menajer.kulup)return 1;const h=G.hafta+'/'+G.yil;if(G._fbH!==h){G._fbH=h;G._fb=felsefeEkipBonus()}
 return 1+G._fb+clamp((uyum(p)-11)*.004,-.025,.035)}
function takimUyum(){if(!G.felsefe)return 0;const L=G.taktik.ilk11.map(P).filter(Boolean);return L.length?Math.round(L.reduce((s,p)=>s+uyum(p),0)/L.length*5):0}

/* ================= başkanla serbest görüşme ================= */
const BASKAN_KONU=[{id:'transfer',t:'💶 Transfer bütçesi istiyorum'},{id:'yildiz',t:'🌟 Büyük bir yıldız transferi için özel para'},{id:'maas',t:'📝 Maaş bütçesi artsın'},{id:'hedef',t:'🎯 Sezon hedefini konuşalım'},{id:'destek',t:'🤝 Bana güvenin, arkamda durun'},{id:'tesis',t:'🏟 Stada ve tesislere yatırım yapalım'},{id:'altyapi',t:'🌱 Altyapıya daha çok önem verelim'},{id:'sohbet',t:'☕ Sadece sohbet, hal hatır'}];
function baskanaSor(id){const k=benimKulup();const Y=yonetimKurulu();const b=Y[0];const g=G.menajer.guven;const hk=haftaNo();k._bk=k._bk||{};const tekrar=k._bk[id]===hk;k._bk[id]=hk;
 const t=tablo();const s=t.findIndex(x=>x.id===k.id)+1;const hedef=G.beklenti[k.id];const iyi=G.hafta<4||s<=hedef.sira+1;
 const sans=G.hile.torpil?1:clamp((g-35)/60+(b.iliski-50)/120+(iyi?.15:-.15)-(tekrar?.35:0),.02,.95);let c='';
 if(id==='transfer'){if(G.hile.para)return `Başkan ${b.ad}: "Hocam zaten sınırsız paranız var!"`;
  if(rnd()<sans&&(k.bakiye>1e6||G.hile.torpil)){const ek=Math.round(Math.max(5e5,(G.hile.torpil?4e6:k.bakiye*rf(.15,.3)))/1e5)*1e5;k.tb+=ek;b.iliski=clamp(b.iliski-1,0,100);c=`"Tamam hocam, ${para(ek)} daha ekliyoruz. Ama doğru oyuncuyu alın!" Transfer bütçesi artık ${para(k.tb)}.`}
  else c=tekrar?'"Hocam bu hafta bunu zaten konuştuk. Biraz sabır."':k.bakiye<=1e6?'"Kasada para yok hocam, önce satış yapalım."':'"Şu an olmaz. Önce sahada sonuç görelim."'}
 else if(id==='yildiz'){if(G.hile.para)return `Başkan ${b.ad}: "Sınırsız paranız var, kimi isterseniz alın!"`;
  if(k._yildizY===G.yil&&!G.hile.torpil)c='"Bu sezon yıldız parası zaten verdim hocam. Gelecek sezon konuşuruz."';else if(g>=60&&rnd()<sans*.8||G.hile.torpil){k._yildizY=G.yil;const ek=Math.round((G.hile.torpil?12e6:Math.max(3e6,k.rep*1e5*rf(.6,1)))/1e5)*1e5;k.tb+=ek;guven(-2);c=`"Taraftara büyük bir isim lazım. Size ${para(ek)} veriyorum, ama bu yıldız fark yaratmalı!" Bütçe: ${para(k.tb)}.`;haber(`💰 ${k.ad} yönetimi yıldız transferi için kesenin ağzını açtı.`)}
  else c=g<60?'"Önce bana kendinizi kanıtlayın hocam, sonra yıldız konuşuruz."':'"Şimdi değil, belki devre arasında."'}
 else if(id==='maas'){if(G.hile.para)return `Başkan ${b.ad}: "Maaşta sınır yok hocam."`;
  if(rnd()<sans){k.mb=Math.round(k.mb*1.12);c=`"Peki, maaş bütçesini %12 artırıyoruz." Yeni maaş bütçesi: ${para(k.mb)}/hafta.`}else c='"Maaşlar zaten çok yüksek hocam, kulübü batırmayalım."'}
 else if(id==='hedef'){const S=[1,2,5,9,13,16];const ad=x=>x===1?'Şampiyonluk':x===2?'Şampiyonluk yarışı (ilk 2)':x===5?'Avrupa kupaları (ilk 5)':x===9?'Üst sıralar (ilk 9)':x===13?'Orta sıralar':'Ligde kalmak';const i=S.indexOf(hedef.sira);
  if(G.hafta>=20&&!G.hile.torpil)c=`"Sezonun bu noktasında hedef değişmez hocam. Hedefimiz: ${hedef.ad}."`;
  else if(i<S.length-1&&(rnd()<sans*.6||G.hile.torpil)){G.beklenti[k.id]={sira:S[i+1],ad:ad(S[i+1])};guven(-3);c=`"Peki, kadroyu da görüyorum. Hedefimiz artık: ${ad(S[i+1])}." (Güven biraz azaldı ama baskı da azaldı.)`}
  else c=`"Hayır hocam, bu kulübün hedefi ${hedef.ad}. Bundan aşağısını kabul etmem."`}
 else if(id==='destek'){if(tekrar)c='"Hocam bunu bu hafta konuştuk, arkanızdayız dedim ya."';else if(iyi){guven(4);b.iliski=clamp(b.iliski+3,0,100);c='"Sonuçlar ortada, sonuna kadar arkanızdayız hocam!"'}else if(rnd()<sans){guven(2);c='"Zor dönemden geçiyoruz ama size güveniyorum. Toparlayın."'}else{guven(-1);c='"Söz değil, sonuç istiyorum hocam."'}}
 else if(id==='tesis')c='"Kulüp ekranındaki Stadyum ve tesisler bölümünden projeyi seçin, kasaya göre onay veririm. İsterseniz birkaç projeyi aynı anda başlatırız."';
 else if(id==='altyapi'){if(!tekrar&&rnd()<sans){k.altyapi=clamp((k.altyapi||10)+1,1,20);if(!G.hile.para)k.bakiye-=5e5;c=`"Haklısınız, gelecek altyapıda. Akademiye ${para(5e5)} ayırdık." Altyapı seviyesi yükseldi.`}else c='"Şu an altyapıya ayıracak bütçemiz yok hocam."'}
 else{if(!tekrar){b.iliski=clamp(b.iliski+3,0,100);guven(1)}c=pick(['"Hocam çayınızı içelim, futbolu konuşalım. Taraftar sizi çok seviyor."','"Dün akşam maçı yine izledim, oyuncular sizi dinliyor."','"Kulübün geleceği sizinle parlak hocam."','"Hocam aileniz nasıl? Bir akşam yemeğe gelin."'])}
 kaydet();return ekDuzelt(`Başkan ${b.ad}: ${c}`)}

/* ================= milli takım ================= */
const MILLI_H=[5,9,15,22,27,32];
const MILLI_RAKIP=[['Brezilya',87],['Fransa',85],['Arjantin',84],['İspanya',83],['İtalya',83],['İngiltere',82],['Almanya',81],['Hollanda',81],['Portekiz',80],['Çek Cumhuriyeti',77],['Hırvatistan',75],['Danimarka',75],['İsveç',75],['Güney Kore',74],['Belçika',74],['Romanya',72],['Rusya',72],['Ukrayna',72],['Japonya',72],['Yunanistan',70],['İskoçya',70],['Polonya',70],['Slovakya',70],['Bulgaristan',68],['Makedonya',58],['Lihtenştayn',45]];
/* 2002/03: Euro 2004 eleme grubu (İngiltere, Slovakya, Makedonya, Lihtenştayn) */
const MILLI_2002=[['Slovakya',70,true,'Euro 2004 elemesi'],['Makedonya',58,false,'Euro 2004 elemesi'],['Lihtenştayn',45,true,'Euro 2004 elemesi'],['İngiltere',82,false,'Euro 2004 elemesi'],['Makedonya',58,true,'Euro 2004 elemesi'],['Lihtenştayn',45,false,'Euro 2004 elemesi']];
function milli(){if(!G.milli)G.milli={aktif:false,kadro:[],maclar:[],guven:60};return G.milli}
function milliFikstur(){const M=milli();if(M.fY===G.yil)return;M.fY=G.yil;M.maclar=MILLI_H.map((h,i)=>{if(G.yil===2002){const r=MILLI_2002[i];return {h,rk:r[0],g:r[1],ev:r[2],tur:r[3]}}
 const r=pick(MILLI_RAKIP);return {h,rk:r[0],g:r[1],ev:rnd()<.5,tur:i%3===2?'Hazırlık maçı':(G.yil%2===0?'Dünya Kupası elemesi':'Avrupa Şampiyonası elemesi')}})}
function milliTeklifKontrol(){const M=milli();if(M.aktif||M.tY===G.yil||G.hafta<3||G.hafta>30)return;if(!(G.hile.torpil||G.menajer.itibar>=58))return;if(rnd()>(G.hile.torpil?.2:.05))return;M.tY=G.yil;
 haber(`🇹🇷 Kulis: TFF, A Milli Takım için ${G.menajer.ad} ile görüşmek istiyor.`);
 etkilesim('🇹🇷 Federasyondan milli takım teklifi',`Türkiye Futbol Federasyonu A Milli Takım teknik direktörlüğünü size teklif ediyor. Kulübünüzü bırakmadan iki görevi birlikte yürütebilirsiniz.\n\nMilli takım kadrosunu siz seçeceksiniz. Milli maçlarda sonuçlar itibarınızı ve federasyonun size güvenini etkileyecek.`,'is',{olay:'milliTeklif',secenek:['✅ Kabul ediyorum, iki görevi birlikte yürüteceğim','Teşekkürler, şimdilik kulübüme odaklanacağım']})}
function milliBasvur(){const M=milli();if(M.aktif)return 'Zaten milli takımın başındasınız.';if(M.bY===G.yil&&!G.hile.torpil)return 'Bu sezon zaten başvurdunuz. TFF düşünüyor.';M.bY=G.yil;
 if(G.hile.torpil||rnd()<(G.menajer.itibar-35)/45){milliGorev();return "TFF başvurunuzu kabul etti! Artık A Milli Takım'ın da teknik direktörüsünüz."}return 'TFF: "Şimdilik başka bir isimle devam ediyoruz." Başarı geldikçe tekrar deneyin.'}
function milliGorev(){const M=milli();M.aktif=true;M.guven=60;M.kadro=milliKadro().map(p=>p.id);milliFikstur();haber(`🇹🇷 Resmi: ${G.menajer.ad} A Milli Takım'ın yeni teknik direktörü!`);G.menajer.itibar=clamp(G.menajer.itibar+3,0,100)}
function milliBirak(){const M=milli();M.aktif=false;haber(`🇹🇷 ${G.menajer.ad} milli takım görevinden ayrıldı.`)}
function milliGuc(){const M=milli();const L=M.kadro.map(P).filter(p=>p&&!p.sak).sort((a,b)=>b.ca-a.ca);const by={K:[],D:[],M:[],F:[]};for(const p of L)by[grupOf(p.m)].push(p);
 const on=[...by.K.slice(0,1),...by.D.slice(0,4),...by.M.slice(0,4),...by.F.slice(0,2)];if(on.length<11)return on.reduce((a,p)=>a+p.ca,0)/11*.85;return on.reduce((a,p)=>a+p.ca*(.92+.08*p.mor/20),0)/11}
function poi(l){let L=Math.exp(-Math.max(.05,l)),k=0,p=1;do{k++;p*=rnd()}while(p>L);return k-1}
function milliHafta(){const M=milli();if(!M.aktif)return;milliFikstur();const mc=M.maclar.find(x=>x.h===G.hafta&&!x.oyn);if(!mc)return;const R=macSimule(milliMacHazirla(mc));const s=R.e==='MILLI_TR'?'e':'d';milliSonucUygula(mc,s==='e'?R.se:R.sd,s==='e'?R.sd:R.se,R)}
/* ================= beğenen kulüplerden iş teklifi (çalışırken de) ================= */
function isTeklifHafta(){const ben=G.menajer.kulup;if(!ben||G.hafta<6)return;if(rnd()>(G.hile.torpil?.08:.03))return;const bk=K(ben);const t=tablo();
 const A=ligKulupleri().filter(k=>k.id!==ben&&!G.menajer.teklifler.includes(k.id)&&k.rep<=G.menajer.itibar+12&&k.rep>=bk.rep-6);if(!A.length)return;const k=pick(A);
 if(rnd()<.5){haber(`🗞 Kulis: ${k.ad} yönetimi ${G.menajer.ad}'ı çok beğeniyor, temas kurulduğu iddia ediliyor.`);k._ilgi=G.hafta;return}
 G.menajer.teklifler.push(k.id);mesaj('İş teklifi',`${k.ad} başkanı sizi açıkça istiyor: "Hocam, sizi takımımızın başında görmek istiyoruz."\n\nKabul ederseniz ${bk.ad}'dan ayrılırsınız.${milli().aktif?' Milli takım göreviniz devam eder.':''}`,'is',{kid:k.id});haber(`🗞 ${k.ad}, ${G.menajer.ad}'a resmi teklif yaptı!`)}
/* ================= kulüpler arası transferler (yerli + Avrupa) ================= */
function digerTransferler(){if(rnd()>.3)return;const ben=G.menajer.kulup;
 const yildiz=Object.values(G.oy).filter(p=>p.k&&p.k!==ben&&K(p.k)&&K(p.k).lig===1&&p.ca>=70&&p.y<=28&&!p.kiralik&&!p.anlasti);
 if(yildiz.length&&rnd()<.5){const p=pick(yildiz);const al=pick(G.kulupler.filter(k=>k.lig===0&&k.rep>=p.ca-2&&k.rep<=p.ca+16));if(al){const eski=K(p.k);const u=Math.round(deger(p)*rf(1,1.4)/5e4)*5e4;eski.bakiye+=u;eski.tb+=u*.4;p.k=al.id;p.sz=G.yil+1+ri(2,4);p.maas=Math.round(p.maas*1.6/50)*50;
  haber(`✈️ Bomba transfer: ${p.ad}, ${eski.ad}'dan ${al.ad}'a ${para(u)} bedelle gitti!`);return}}
 const tr=Object.values(G.oy).filter(p=>p.k&&p.k!==ben&&K(p.k)&&K(p.k).lig===1&&p.ca>=62&&!p.kiralik&&!p.anlasti&&!ilkOnBes(p.k).slice(0,8).includes(p.id));if(!tr.length)return;const p=pick(tr);
 const al=pick(ligKulupleri().filter(k=>k.id!==p.k&&k.id!==ben&&k.rep>=K(p.k).rep&&k.tb>deger(p)));if(!al)return;const eski=K(p.k);const u=Math.round(deger(p)*rf(.9,1.25)/5e4)*5e4;al.tb-=u;eski.bakiye+=u;p.k=al.id;p.sz=G.yil+1+ri(1,3);
 haber(`🔁 Transfer: ${p.ad}, ${eski.ad}'dan ${al.ad}'a ${para(u)} bedelle transfer oldu.`)}

/* her kulübün teknik heyeti: ünlüler havuzdan, yoksa kulübe özel üretilir */
function kulupEkibi(k){ekipHavuz();let L=G.ekipHavuz.filter(e=>e.kulup===k.id);if(L.length<2&&!k._ekipUret){k._ekipUret=1;const roller=['yardimci','kaleci','kondisyon','gozlemci'].filter(r=>!L.some(e=>e.rol===r));
  const bol={'İspanya':'GAM','Portekiz':'GAM','İngiltere':'BAV','Almanya':'BAV','Fransa':'BAV','Hollanda':'BAV','İtalya':'BAV'}[k.ulke]||'TUR';const UK={'İspanya':'ESP','İngiltere':'ENG','İtalya':'ITA','Almanya':'GER','Fransa':'FRA','Hollanda':'NED','Portekiz':'POR'}[k.ulke]||'TUR';
  for(const r of roller.slice(0,3)){const yet=clamp(Math.round(k.rep/6+ri(-3,2)),6,17);G.ekipHavuz.push({id:'e'+(G.sonId++),ad:yeniIsim(bol),u:UK,rol:r,yet,kulup:k.id,uzman:r==='gozlemci'?pick(Object.keys(BOLGE)):null})}
  L=G.ekipHavuz.filter(e=>e.kulup===k.id)}return L}

/* ================= teknik heyet toplantısı ve raporları ================= */
function heyetSozcu(){const e=G.ekip&&G.ekip.yardimci;return e?e.ad:'Yardımcı antrenör'}
function yerineAday(p,butce,genc,haric){haric=haric||new Set();const ara=p.m==='DR'||p.m==='DL'?'DRL':p.m==='MR'||p.m==='ML'?'MRL':p.m;const ben=G.menajer.kulup;const lim=G.hile.para?1e12:Math.max(butce,0)*1.3+deger(p)*.8;
 const S=Object.values(G.oy).filter(x=>!haric.has(x.id)&&x.k&&x.k!==ben&&ALINIR(x)&&!x.kiralik&&!String(x.k).startsWith('YD:AVT')&&mevkiUyar(x,ara)&&x.ca>=p.ca+(genc?-1:0)&&x.y<=(genc===true?Math.min(27,p.y-4):31)&&(!G.felsefe||uyum(x)>=(genc==='uyum'?Math.max(11,uyum(p)+4):Math.max(10,uyum(p))))&&deger(x)<=lim)
  .sort((a,b)=>(b.ca*1.2+(G.felsefe?uyum(b)*1.2:0)+(bilinir(b)?3:0)-b.y*.3)-(a.ca*1.2+(G.felsefe?uyum(a)*1.2:0)+(bilinir(a)?3:0)-a.y*.3)).slice(0,2);for(const x of S)haric.add(x.id);return S}
/* zayıf mevkiler için diğer takımlardaki iyi oyuncular */
function yildizOnerileri(){const ben=G.menajer.kulup;const k=K(ben);const ilk=G.taktik.ilk11.map(P).filter(Boolean);const lim=G.hile.para?1e12:Math.max(k.tb,0)*1.3;const O=[];
 const grp={K:'Kaleci',D:'Savunma',M:'Orta saha',F:'Forvet'};
 for(const g of Object.keys(grp)){const a=ilk.filter(p=>grupOf(p.m)===g).sort((x,y)=>x.ca-y.ca);if(!a.length)continue;const en=a[0];
  const c=Object.values(G.oy).filter(x=>x.k&&x.k!==ben&&!x.kiralik&&grupOf(x.m)===g&&x.ca>=en.ca+4&&ALINIR(x)&&x.y<=30&&deger(x)<=lim&&(!G.felsefe||uyum(x)>=12)).sort((x,y)=>(y.ca+(G.felsefe?uyum(y):0)-y.y*.2)-(x.ca+(G.felsefe?uyum(x):0)-x.y*.2))[0];
  if(c)O.push({p:c,yerine:en,g:grp[g]})}return O}
function heyetRaporu(){const ben=G.menajer.kulup;const k=K(ben);const L=kadro(ben).filter(p=>!p.genc&&!p.kiralik);const R={uyumsuz:[],yasli:[],yildiz:[],notlar:[]};
 const YS=L.filter(p=>p.y>=31&&degerlendir(p).kod==='sat').sort((a,b)=>b.y-a.y).slice(0,3);R.yildiz=yildizOnerileri();const H=new Set(R.yildiz.map(x=>x.p.id));for(const p of YS)R.yasli.push({p,alt:yerineAday(p,k.tb,true,H)});
 if(G.felsefe){const U=L.map(p=>({p,u:uyum(p)})).filter(x=>x.u<=9&&!YS.includes(x.p)&&['sat','gonder'].includes(degerlendir(x.p).kod)).sort((a,b)=>a.u-b.u||b.p.ca-a.p.ca).slice(0,5);for(const x of U)R.uyumsuz.push({p:x.p,u:x.u,alt:yerineAday(x.p,k.tb,'uyum',H)})}
 else R.notlar.push('Hocam, önce oyun felsefemizi netleştirelim. Ona göre kadroyu şekillendiririz.');
 const grp={K:'Kaleci',D:'Savunma',M:'Orta saha',F:'Forvet'};const ilk=G.taktik.ilk11.map(P).filter(Boolean);const go={};for(const g in grp){const a=ilk.filter(p=>grupOf(p.m)===g);go[g]=a.length?a.reduce((s,p)=>s+p.ca,0)/a.length:0}
 const zayif=Object.keys(grp).filter(g=>go[g]).sort((a,b)=>go[a]-go[b])[0];if(zayif)R.notlar.push(`En zayıf halkamız ${grp[zayif].toLocaleLowerCase('tr')}. Transferde öncelik burası olmalı.`);
 const sak=L.filter(p=>p.sak);if(sak.length)R.notlar.push(`Sakatlar: ${sak.map(p=>p.ad+' ('+p.sak+' hf)').join(', ')}.`);
 const mor=L.filter(p=>p.mor<8);if(mor.length)R.notlar.push(`Morali çok bozuk: ${mor.map(p=>p.ad).join(', ')}. Konuşmanızı öneririm.`);
 const kond=ilk.filter(p=>p.kond<75);if(kond.length)R.notlar.push(`Yorgunlar: ${kond.map(p=>p.ad).join(', ')}. Rotasyon yapalım.`);
 const biten=L.filter(p=>p.sz<=G.yil+1&&p.ca>=ust15(p));if(biten.length)R.notlar.push(`Sözleşmesi biten önemli oyuncular: ${biten.map(p=>p.ad).join(', ')}.`);
 const gen=kadro(ben).filter(p=>p.genc).map(p=>({p,d:degerlendir(p)})).filter(x=>x.d.kod==='tut'&&['⭐','📈'].includes(x.d.gelecek[0])).sort((a,b)=>b.d.pa-a.d.pa).map(x=>x.p)[0];if(gen)R.notlar.push(`Altyapıda ${gen.ad} çok parlıyor, takip edin.`);
 if(G.felsefe){const tu=takimUyum();R.notlar.unshift(`İlk 11'in felsefemize uyumu %${tu}. ${tu>=70?'Çok iyi gidiyoruz.':tu>=55?'Fena değil ama daha uygun oyuncular lazım.':'Bu kadroyla felsefemizi sahaya yansıtamayız.'}`)}
 return R}
function heyetRaporHafta(){const ben=G.menajer.kulup;if(!ben||G.hafta<2||G.hafta%6!==2)return;const R=heyetRaporu();const ad=heyetSozcu();
 const t=[`${ad}: "Hocam, takımla ilgili düzenli raporumuz:"`,'',...R.notlar.map(x=>'• '+x)];
 if(R.yasli.length){t.push('','Yaşı ilerleyenler (satıp gençleştirelim):');for(const x of R.yasli)t.push(`• <a data-oy="${x.p.id}">${x.p.ad}</a> (${x.p.y} yaş)${x.alt.length?' → yerine: '+x.alt.map(a=>`<a data-oy="${a.id}">${a.ad}</a> (${a.y}, ${a.yk||K(a.k)?.ad||''})`).join(' ya da '):''}`)}
 if(R.yildiz.length){t.push('','Takımı güçlendirecek oyuncular:');for(const x of R.yildiz)t.push(`• ${x.g}: <a data-oy="${x.p.id}">${x.p.ad}</a> (${x.p.y}, ${x.p.yk||K(x.p.k)?.ad||''}, ${para(deger(x.p))}) — ${x.yerine.ad}'dan daha iyi`)}
 if(R.uyumsuz.length){t.push('','Felsefemize uymayan oyuncular:');for(const x of R.uyumsuz)t.push(`• <a data-oy="${x.p.id}">${x.p.ad}</a> (${MEVKI_AD[x.p.m]})${x.alt.length?' → yerine önerimiz: '+x.alt.map(a=>`<a data-oy="${a.id}">${a.ad}</a> (${a.yk||K(a.k)?.ad||''}, ${para(deger(a))})`).join(' ya da '):''}`)}
 t.push('','Ayrıntılar için Teknik Ekip ekranında "Toplantı yap" tuşuna basın.');mesaj('📋 Teknik heyet raporu',t.join('\n'),'gozlem')}

/* ================= milli takımı kulüp gibi yönetmek ================= */
const NAT_KOD={'Brezilya':'BRA','Fransa':'FRA','Arjantin':'ARG','İspanya':'ESP','İtalya':'ITA','İngiltere':'ENG','Almanya':'GER','Hollanda':'NED','Portekiz':'POR','Çek Cumhuriyeti':'CZE','Hırvatistan':'CRO','Danimarka':'DEN','İsveç':'SWE','Güney Kore':'KOR','Belçika':'BEL','Romanya':'ROU','Rusya':'RUS','Ukrayna':'UKR','Japonya':'JPN','Yunanistan':'GRE','İskoçya':'SCO','Polonya':'POL','Slovakya':'SVK','Bulgaristan':'BUL','Makedonya':'MKD','Lihtenştayn':'LIE'};
const NAT_RENK={BRA:['#f7d117','#1a8a3a'],FRA:['#1d3b8f','#ffffff'],ARG:['#75aadb','#ffffff'],ESP:['#c60b1e','#ffc400'],ITA:['#1f5fbf','#ffffff'],ENG:['#ffffff','#1d2a5b'],GER:['#ffffff','#111111'],NED:['#ff7f00','#ffffff'],POR:['#a50f1e','#0a6b2b'],CZE:['#d7141a','#11457e'],CRO:['#e2001a','#ffffff'],DEN:['#c8102e','#ffffff'],SWE:['#fecc00','#005293'],KOR:['#cd2e3a','#0047a0'],BEL:['#e30613','#000000'],ROU:['#fcd116','#002b7f'],RUS:['#ffffff','#d52b1e'],UKR:['#ffd500','#005bbb'],JPN:['#1b3a8f','#ffffff'],GRE:['#0d5eaf','#ffffff'],SCO:['#1d2a5b','#ffffff'],POL:['#ffffff','#dc143c'],SVK:['#ffffff','#0b4ea2'],BUL:['#ffffff','#00966e'],MKD:['#d20000','#ffe600'],LIE:['#002b7f','#ce1126']};
const NAT_ISIM={en:[['James','John','David','Michael','Paul','Steven','Gary','Lee','Mark','Daniel','Craig','Neil'],['Smith','Jones','Taylor','Brown','Wilson','Walker','Wright','Hughes','Clarke','Hall','Reid','Moore']],
 es:[['Carlos','Javier','Diego','Pablo','Sergio','Luis','Juan','Raúl','Miguel','Andrés','Rubén','Iván'],['García','Fernández','López','Martínez','Sánchez','Pérez','Gómez','Ruiz','Díaz','Torres','Vidal','Romero']],
 pt:[['João','Pedro','Rui','Paulo','Nuno','Bruno','Ricardo','Tiago','Marcos','André','Fábio','Hugo'],['Silva','Santos','Costa','Pereira','Oliveira','Sousa','Ferreira','Rodrigues','Almeida','Lima','Carvalho','Gomes']],
 it:[['Marco','Luca','Andrea','Paolo','Francesco','Alessandro','Simone','Davide','Matteo','Stefano'],['Rossi','Russo','Ferrari','Esposito','Bianchi','Romano','Colombo','Ricci','Marino','Greco']],
 de:[['Thomas','Michael','Stefan','Jan','Lars','Peter','Martin','Erik','Jens','Frank','Sven','Tobias'],['Müller','Schmidt','Jansen','Larsen','Nielsen','Andersson','Peeters','Weber','Becker','Hansen','Vogt','Frick']],
 fr:[['Julien','Nicolas','Sébastien','Olivier','Laurent','Christophe','Frédéric','Mathieu','Yann','Cédric'],['Martin','Bernard','Dubois','Moreau','Simon','Michel','Lefebvre','Leroy','Roux','Fournier']],
 sl:[['Jan','Petr','Ivan','Marek','Tomáš','Andrej','Dmitri','Nikola','Pavel','Milan','Goran','Viktor'],['Novák','Horvat','Kovač','Petrov','Ivanov','Nowak','Popescu','Dimitrov','Svoboda','Kolar','Stojanov','Marić']],
 gr:[['Giorgos','Nikos','Kostas','Dimitris','Angelos','Vasilis'],['Papadopoulos','Georgiou','Nikolaou','Vlachos','Antoniou','Christou']],
 kr:[['Min-jun','Sung-ho','Jae-won','Dong-hyun','Young-soo'],['Kim','Lee','Park','Choi','Jung','Kang']],
 jp:[['Takashi','Hiroshi','Kenji','Daisuke','Yuji','Koji'],['Suzuki','Tanaka','Sato','Nakamura','Yamamoto','Ito']]};
const NAT_DIL={ENG:'en',SCO:'en',ESP:'es',ARG:'es',POR:'pt',BRA:'pt',ITA:'it',GER:'de',NED:'de',BEL:'de',DEN:'de',SWE:'de',LIE:'de',FRA:'fr',CZE:'sl',SVK:'sl',CRO:'sl',RUS:'sl',UKR:'sl',POL:'sl',BUL:'sl',MKD:'sl',ROU:'sl',GRE:'gr',KOR:'kr',JPN:'jp'};
function sr(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return ()=>(s=s*16807%2147483647)/2147483647}
function hashStr(t){let h=7;for(const c of String(t))h=(h*31+c.charCodeAt(0))%1000003;return h}
function trKulup(){if(!NAT_K.MILLI_TR)NAT_K.MILLI_TR={id:'MILLI_TR',ad:'Türkiye',r1:'#e30a17',r2:'#ffffff',stad:'İnönü Stadı',sehir:'İstanbul',kap:32000,taraftar:18,rep:78,lig:9,milli:1};return NAT_K.MILLI_TR}
function natKulup(ad,g){const id='NAT:'+ad;if(!NAT_K[id]){const kod=NAT_KOD[ad]||'ENG';const r=NAT_RENK[kod]||['#444','#fff'];NAT_K[id]={id,ad,r1:r[0],r2:r[1],stad:ad+' Milli Stadı',sehir:ad,kap:40000,taraftar:14,rep:g,lig:9,milli:1}}return NAT_K[id]}
/* rakip milli kadro: o ülkenin oyundaki gerçek oyuncuları + eksikler için uydurma oyuncular */
function natKadro(ad,g){const kod=NAT_KOD[ad]||'ENG';const gercek=Object.values(G.oy).filter(p=>p.u===kod&&p.y>=18&&p.ca>=g-25).sort((a,b)=>b.ca-a.ca).slice(0,20);
 const ihtiyac={K:3,D:7,M:7,F:4};const L=gercek.map(p=>p.id);const rn=sr(hashStr(ad)+G.yil);const dil=NAT_ISIM[NAT_DIL[kod]||'en'];const mev={K:['GK'],D:['DC','DC','DR','DL'],M:['MC','DM','MR','ML','AMC'],F:['FC']};let n=0;
 for(const gr of ['K','D','M','F']){let var_=gercek.filter(p=>grupOf(p.m)===gr).length;while(var_<ihtiyac[gr]){const id=-(hashStr(ad)*100+(n++));if(!NAT_OY[id]){const m=mev[gr][Math.floor(rn()*mev[gr].length)];const ca=clamp(Math.round(g-5+(rn()*8-4)),35,92);const at={};for(const k of ATTR)at[k]=clamp(Math.round(ca/5*PROF[gr][k]+(rn()*4.4-2.2)),1,20);
    const p={id,ad:dil[0][Math.floor(rn()*dil[0].length)]+' '+dil[1][Math.floor(rn()*dil[1].length)],u:kod,y:20+Math.floor(rn()*12),m,k:null,ca,pa:ca,a:at,uydurma:1};ilkle(p);p.maas=0;NAT_OY[id]=p}L.push(id);var_++}}
 return L}
function milliTaktik(){const M=milli();if(!M.taktik)M.taktik={diz:G.felsefe?FELSEFE[G.felsefe].diz:'4-4-2',zih:'dengeli',ilk:[],yed:[],oto:true};return M.taktik}
function listeEnIyi(ids,diz){const S=DIZILIS[diz||'4-4-2'];const L=ids.map(P).filter(p=>p&&!p.sak&&!(p.ceza>0&&!p.uydurma));const kul=new Set(),ilk=[];
 const sira=S.map((s,i)=>({s,i})).sort((a,b)=>(a.s==='GK'?-1:0)-(b.s==='GK'?-1:0));
 for(const {s,i} of sira){let best=null,bv=-1;for(const p of L){if(kul.has(p.id))continue;const v=p.ca*(.9+.1*p.kond/100)*uygun(p.m,s);if(v>bv){bv=v;best=p}}if(best){kul.add(best.id);ilk[i]=best.id}}
 const yed=L.filter(p=>!kul.has(p.id)).sort((a,b)=>b.ca-a.ca);const yd=[];const gk=yed.find(p=>p.m==='GK');if(gk)yd.push(gk.id);for(const p of yed)if(yd.length<7&&!yd.includes(p.id))yd.push(p.id);
 return {ilk11:ilk.filter(Boolean),yedek:yd}}
function milliKadroGecerli(){const M=milli(),T=milliTaktik();M.kadro=M.kadro.filter(id=>P(id));const S=DIZILIS[T.diz]||DIZILIS['4-4-2'];const iyi=id=>M.kadro.includes(id)&&P(id)&&!P(id).sak;
 if(T.oto!==false||!T.ilk.length){T.ilk=listeEnIyi(M.kadro,T.diz).ilk11.slice()}
 else{const ilk=[];const kul=new Set();for(let i=0;i<S.length;i++){const id=T.ilk[i];if(id!=null&&iyi(id)&&!kul.has(id)){ilk[i]=id;kul.add(id)}}
  for(let i=0;i<S.length;i++){if(ilk[i]!=null)continue;let b=null,bv=-1;for(const id of M.kadro){if(kul.has(id)||!iyi(id))continue;const p=P(id);const v=p.ca*uygun(p.m,S[i]);if(v>bv){bv=v;b=id}}if(b!=null){ilk[i]=b;kul.add(b)}}
  T.ilk=ilk.filter(x=>x!=null)}
 T.yed=M.kadro.filter(id=>!T.ilk.includes(id)&&iyi(id)).sort((a,b)=>P(b).ca-P(a).ca);const gk=T.yed.find(id=>P(id).m==='GK');T.yed=[...(gk?[gk]:[]),...T.yed.filter(x=>x!==gk)].slice(0,7)}
function milliBuHafta(){const M=milli();if(!M.aktif||!G.menajer.kulup)return null;milliFikstur();return M.maclar.find(x=>x.h===G.hafta&&!x.oyn)||null}
function milliMacHazirla(mc){trKulup();const rk=natKulup(mc.rk,mc.g);const T=milliTaktik();milliKadroGecerli();const nk=natKadro(mc.rk,mc.g);const rdiz=mc.g>=80?'4-3-3':mc.g<=55?'5-4-1':'4-4-2';const rb=listeEnIyi(nk,DIZILIS[rdiz]?rdiz:'4-4-2');
 const tr={ilk:T.ilk.slice(),yed:T.yed.slice(),diz:T.diz,zih:T.zih},ra={ilk:rb.ilk11,yed:rb.yedek,diz:DIZILIS[rdiz]?rdiz:'4-4-2',zih:mc.g-milliGuc()>8?'hucum':milliGuc()-mc.g>10?'savunma':'dengeli'};
 const e=mc.ev?'MILLI_TR':rk.id,d=mc.ev?rk.id:'MILLI_TR';
 return {e,d,kupa:false,milli:true,dk:0,se:0,sd:0,olay:[],T:{e:mc.ev?tr:ra,d:mc.ev?ra:tr},deg:{e:0,d:0},kart:{},gol:{},asist:{},bitti:false,ist:{e:{sut:0,isabet:0,top:0},d:{sut:0,isabet:0,top:0}}}}
function milliSonucUygula(mc,a,y,M){const Mi=milli();mc.oyn=true;mc.a=a;mc.y=y;const sn=a>y?'G':a<y?'M':'B';
 const d=sn==='G'?(mc.g>=78?8:4):sn==='M'?(mc.g<=60?-14:-6):(mc.g>=78?3:-1);Mi.guven=clamp(Mi.guven+d,0,100);G.menajer.itibar=clamp(G.menajer.itibar+(sn==='G'?(mc.g>=78?3:1):sn==='M'?-1:0),0,100);
 const oyn=M?new Set([...M.T[M.e==='MILLI_TR'?'e':'d'].ilk,...Object.keys(M.oynayan||{}).map(Number)]):new Set(Mi.kadro);
 for(const id of Mi.kadro){const p=G.oy[id];if(!p)continue;if(oyn.has(id)){p.milliM=(p.milliM||0)+1;p.kond=clamp(p.kond-ri(10,18),35,100)}if(M&&M.gol[id])p.milliG=(p.milliG||0)+M.gol[id];moral(p,sn==='G'?1:sn==='M'&&oyn.has(id)?-1:0);
  if(!M&&rnd()<.015&&!p.sak){p.sak=ri(1,3)}}
 const skor=mc.ev?`Türkiye ${a}-${y} ${mc.rk}`:`${mc.rk} ${y}-${a} Türkiye`;const golcu=M?Object.entries(M.gol).filter(([id])=>G.oy[id]&&Mi.kadro.includes(+id)).map(([id,n])=>G.oy[id].ad+(n>1?' ('+n+')':'')).join(', '):'';
 mesaj(`🇹🇷 ${mc.tur}: ${skor}`,`${sn==='G'?'Galibiyet! Ay-yıldızlılar sahadan başı dik ayrıldı.':sn==='B'?'Beraberlik.':'Mağlubiyet. Basın sert eleştirdi.'}${golcu?'\nGollerimiz: '+golcu:''}\n\nFederasyonun güveni: %${Math.round(Mi.guven)}`,'mac');
 haber(`🇹🇷 ${mc.tur}: ${skor}${golcu?' — gol: '+golcu:''}`);
 if(Mi.guven<15&&!G.hile.torpil){Mi.aktif=false;mesaj('Milli takım görevi sona erdi','TFF, kötü sonuçlar nedeniyle milli takım görevinize son verdi.','yonetim');haber(`🇹🇷 TFF, ${G.menajer.ad} ile yolları ayırdı.`);G.menajer.itibar=clamp(G.menajer.itibar-4,0,100)}}
function milliMacSonuc(rec,M){const s=M.e==='MILLI_TR'?'e':'d';const a=s==='e'?M.se:M.sd,y=s==='e'?M.sd:M.se;milliSonucUygula(rec.milli,a,y,M);G.sonMilli={rk:rec.milli.rk,a,y,ev:rec.milli.ev}}
/* milli oyuncuyla konuşma */
function milliKonus(p,ne){const Mi=milli();let s='';const icinde=Mi.kadro.includes(p.id);
 if(ne==='guven'){moral(p,3);s=`${p.ad}: "Teşekkürler hocam, ay-yıldızlı formayı onurla taşıyacağım."`}
 else if(ne==='kaptan'){Mi.kaptan=p.id;moral(p,4);s=`${p.ad} milli takımın yeni kaptanı! "Bu benim için büyük onur."`;haber(`🇹🇷 ${p.ad} A Milli Takım'ın kaptanı oldu.`)}
 else if(ne==='form'){if(p.mor>=12){moral(p,1);s=`${p.ad}: "Haklısınız hocam, kulübümde daha çok çalışacağım."`}else{moral(p,-2);s=`${p.ad} bozuldu: "Ben elimden geleni yapıyorum."`}}
 else if(ne==='takip'){moral(p,icinde?0:2);s=`${p.ad}: "Çağrılmak için her şeyi yapacağım hocam."`}
 else if(ne==='rol'){moral(p,1);s=`${p.ad}: "Hangi mevkide isterseniz oynarım hocam."`}
 kaydet();return ekDuzelt(s)}
/* milli teknik heyet toplantısı */
function milliHeyet(){const Mi=milli();const R={notlar:[],degis:[]};const K2=Mi.kadro.map(P).filter(Boolean);
 const T=milliTaktik();milliKadroGecerli();const ilk=T.ilk.map(P).filter(Boolean);const grp={K:'Kaleci',D:'Savunma',M:'Orta saha',F:'Forvet'};
 const go={};for(const g in grp){const a=ilk.filter(p=>grupOf(p.m)===g);go[g]=a.length?a.reduce((s,p)=>s+p.ca,0)/a.length:0}const zay=Object.keys(grp).filter(g=>go[g]).sort((a,b)=>go[a]-go[b])[0];
 if(zay)R.notlar.push(`İlk 11'de en zayıf bölgemiz ${grp[zay].toLocaleLowerCase('tr')}.`);
 const sak=K2.filter(p=>p.sak);if(sak.length)R.notlar.push(`Kadroda sakat olanlar: ${sak.map(p=>p.ad).join(', ')}. Yerlerine oyuncu çağıralım.`);
 const formsuz=K2.filter(p=>p.s&&p.s.m>=4&&p.s.r/p.s.m<6.5);if(formsuz.length)R.notlar.push(`Kulübünde formsuz olanlar: ${formsuz.map(p=>p.ad).join(', ')}.`);
 const sonraki=Mi.maclar.find(x=>!x.oyn);if(sonraki){const nk=natKadro(sonraki.rk,sonraki.g).map(P).filter(p=>p&&!p.uydurma).sort((a,b)=>b.ca-a.ca).slice(0,3);const fark=milliGuc()-sonraki.g;
  R.notlar.push(`Sıradaki rakip ${sonraki.rk} (${sonraki.ev?'iç saha':'deplasman'}). ${fark>6?'Biz daha güçlüyüz, hücum oynayalım.':fark<-6?'Onlar bizden güçlü, dengeli ya da savunmacı oynayalım.':'Güçler denk, ayrıntılar belirleyecek.'}${nk.length?' Dikkat edilecekler: '+nk.map(p=>p.ad).join(', ')+'.':''}`)}
 if(G.felsefe){const u=ilk.length?Math.round(ilk.reduce((s,p)=>s+uyum(p),0)/ilk.length*5):0;R.notlar.push(`İlk 11'in felsefemize (${FELSEFE[G.felsefe].ad}) uyumu %${u}.`)}
 const dis=Object.values(G.oy).filter(p=>p.u==='TUR'&&!p.genc&&p.y>=17&&!Mi.kadro.includes(p.id)&&!p.sak);const ic=K2.slice();
 for(const g of ['K','D','M','F']){const icg=ic.filter(p=>grupOf(p.m)===g).sort((a,b)=>a.ca-b.ca);const en=icg[0];if(!en)continue;const al=dis.filter(p=>grupOf(p.m)===g&&p.ca>=en.ca+3).sort((a,b)=>b.ca+(G.felsefe?uyum(b):0)-a.ca-(G.felsefe?uyum(a):0))[0];if(al)R.degis.push({cik:en,al,g:grp[g]})}
 for(const p of sak){const al=dis.filter(x=>grupOf(x.m)===grupOf(p.m)&&!R.degis.some(d=>d.al.id===x.id)).sort((a,b)=>b.ca-a.ca)[0];if(al)R.degis.push({cik:p,al,g:'Sakat yerine'})}
 return R}
function milliDegistir(cik,al){const Mi=milli();Mi.kadro=Mi.kadro.filter(x=>x!==cik);if(!Mi.kadro.includes(al))Mi.kadro.push(al);const T=milliTaktik();T.ilk=T.ilk.filter(x=>x!==cik);milliKadroGecerli();kaydet()}

/* ================= transfer dönemi dışında ön anlaşma ================= */
function sonrakiPencere(){return G.hafta<17?'17. haftada (devre arası)':'yeni sezon başında'}
function pencereKadar(){return G.hafta<17?'17. haftaya kadar':'sezon sonuna kadar'}
function onAnlasma(p,u,ms,yl){const k=benimKulup();G.bekleyen=G.bekleyen||[];if(!G.hile.para)k.tb-=u;/* bütçe ayrıldı */
 G.bekleyen.push({p:p.id,u,ms,yl,kid:k.id});p.anlasti=k.id;moral(p,2);
 mesaj('Ön anlaşma tamam ✍',`${p.ad} ile anlaştık! Bonservis ${para(u)}, maaş ${para(ms)}/hafta, ${yl} yıl.\n\nTransfer dönemi kapalı olduğu için ${p.ad} ${pencereKadar()} ${kulupAd(p)} formasıyla oynamaya devam edecek, transfer dönemi açılınca bize katılacak.`,'transfer',{p:p.id});
 haber(`✍ ${k.ad}, ${p.ad} ile ön anlaşmaya vardı. Oyuncu transfer döneminde takıma katılacak.`);kaydet()}
function bekleyenTamamla(){if(!G.bekleyen||!G.bekleyen.length||!pencereAcik())return;const k=benimKulup();
 for(const b of G.bekleyen.splice(0)){const p=P(b.p);if(!p)continue;delete p.anlasti;if(!k||k.id!==b.kid){continue}if(!G.hile.para)k.tb+=b.u;
  transferYap(p,b.u,b.ms,b.yl);mesaj('Transfer tamamlandı 🎉',`Transfer dönemi açıldı: ${p.ad} resmen takımımıza katıldı! Kadroda seni bekliyor.`,'transfer',{p:p.id});haber(`🎉 ${p.ad} resmen ${k.ad} formasını giydi.`)}}
function onAnlasmaIptal(p){G.bekleyen=(G.bekleyen||[]).filter(b=>{if(b.p!==p.id)return true;if(!G.hile.para){const k=benimKulup();k.tb+=b.u}return false});delete p.anlasti;moral(p,-3);kaydet()}

/* ================= TEK DEĞERLENDİRME: gözlemci, teknik heyet ve oyuncu raporu aynı sonucu verir ================= */
function tahminDeger(p){const ben=G.menajer.kulup;const benim=p.k===ben;const bil=bilinir(p);const r=G.rapor[p.id];
 const pot=benim?(p.genc||p.y<=23?altyapiTahmin(p):null):r?r.pa:null;const sap=n=>{let h=p.id*9301+49297;h=((h%233280)+233280)%233280/233280;return Math.round((h*2-1)*n)};
 const ca=bil?p.ca:p.ca+sap(5);const pa=pot!=null?pot:Math.max(ca,p.pa+sap(9));return {ca,pa,kesin:bil&&(pot!=null||benim&&!p.genc&&p.y>23)}}
function seviyeEsik(grp,haric){const ben=G.menajer.kulup;const L=kadro(ben).filter(x=>x.id!==haric&&!x.genc&&!x.kiralik&&grupOf(x.m)===grp).sort((a,b)=>b.ca-a.ca);
 const kac={K:1,D:4,M:4,F:2}[grp];const ilkS=L[kac-1]?L[kac-1].ca:30;const yi=Math.min(L.length-1,kac*2-1);const yedS=L[yi]?L[yi].ca:30;return {ilkS,yedS}}
function degerlendir(p){const ben=G.menajer.kulup;if(!ben||!p)return null;const benim=p.k===ben;const grp=grupOf(p.m);const T=tahminDeger(p);const ca=T.ca,pa=T.pa;const {ilkS,yedS}=seviyeEsik(grp,p.id);
 const simdi=ca>=ilkS+3?['🟢','Hemen ilk 11 oyuncusu, takımı güçlendirir']:ca>=ilkS-2?['🟢','İlk 11 için yarışır']:ca>=yedS-2?['🟡','Rotasyon / yedek oyuncusu olur']:['🔴','Şu an bizim seviyemizin altında'];
 const gel=pa-ca;const gelecek=p.y>=31?['🔻','Yaşı ilerliyor, bundan sonra düşüşe geçer']
  :p.y<=23&&gel>=10&&pa>=ilkS+2?['⭐','Büyük yetenek, ileride bizde yıldız olabilir']
  :p.y<=23&&gel>=6&&pa>=ilkS-2?['📈','Gelişmeye açık, birkaç yılda ilk 11 seviyesine gelebilir']
  :p.y<=23&&gel>=6&&pa>=yedS-3?['↗️','Gelişecek ama en fazla rotasyon seviyesine çıkar']
  :p.y<=23&&gel>=6?['〰️','Gelişecek ama bizim seviyemize ulaşması zor']
  :p.y<=26&&gel>=4?['↗️','Biraz daha gelişir']:['➖','Gelişimi büyük ölçüde tamamlanmış'];
 const ileride=pa>=ilkS+2?'İleride bizde as oynayabilir.':pa>=yedS?'İleride en fazla rotasyon oyuncusu olur.':'İleride de bizde forma bulması zor.';
 const rel=grp==='K'?['ref','hav','bir','kar','poz','pas']:ATTR.filter(k=>PROF[grp][k]>=.7);const sir=rel.map(k=>[k,p.a[k]]).sort((a,b)=>b[1]-a[1]);
 const guc=sir.slice(0,3).map(x=>ATTR_AD[x[0]]);const zayif=sir.filter(x=>PROF[grp][x[0]]>=.9).slice(-2).filter(x=>x[1]<=12).map(x=>ATTR_AD[x[0]]);
 const u=G.felsefe?uyum(p):12;const uymaz=G.felsefe&&u<=9;const fiyat=deger(p);let karar,renk,kod;
 if(benim){
  if(p.genc){if(pa>=ilkS)[karar,renk,kod]=['✍ Profesyonel sözleşme ver, A takıma al. Forma bulamazsa kiraya gönderip geliştir.','#2e9e6b','tut'];else if(pa>=yedS-3)[karar,renk,kod]=['⏳ Altyapıda tut, bir sezon daha izle.','#e8a33d','izle'];else [karar,renk,kod]=['❌ Bizde gelecek görmüyoruz. Sözleşme verme.','#d9534f','gonder']}
  else{const bitiyor=p.sz<=G.yil+1;
   if(p.y>=31&&ca>=ust15(p)-6)[karar,renk,kod]=[bitiyor?'🤔 Kısa (1 yıllık) uzatma ya da bırakmak; yerine genç ve iyisini alalım.':'⏳ Hâlâ işe yarar ama yaşı ilerliyor. Değeri düşmeden satıp yerine genç ve iyisini alalım.','#e8a33d','sat'];
   else if(uymaz&&simdi[0]==='🟢')[karar,renk,kod]=['⚖️ İyi oyuncu ama felsefemize uymuyor. Daha uygun ve iyisi bulunursa satalım.','#e8a33d','sat'];
   else if(simdi[0]==='🟢'||pa>=ilkS&&p.y<=24)[karar,renk,kod]=[bitiyor?'✍ Mutlaka sözleşmesini uzat, kaybetmeyelim.':'👍 Önemli oyuncu, elde tut.','#2e9e6b','tut'];
   else if(p.y<=22&&pa>=yedS)[karar,renk,kod]=['✈️ Kiraya gönder, oynayıp gelişsin.','#e8a33d','kira'];
   else if(simdi[0]==='🟡'&&!uymaz)[karar,renk,kod]=[bitiyor?'✍ Makul maaşla uzatılabilir.':'👌 Yedek olarak işimize yarar.','#e8a33d','tut'];
   else [karar,renk,kod]=[bitiyor?'❌ Sözleşmesini uzatma, serbest kalsın.':uymaz?'💸 Hem oyunumuza uymuyor hem ilk 11 seviyesinde değil. Gönderelim.':'💸 Satışa çıkar ya da kiraya ver, maaş yükü.','#d9534f','gonder']}}
 else{const k=benimKulup();const butce=G.hile.para?Infinity:Math.max(k.tb,0)*1.3;const pahali=fiyat>butce;
  if(simdi[0]==='🟢'&&p.y<=30&&!uymaz)[karar,renk,kod]=[`✅ Alalım! Takımı hemen güçlendirir.${pahali?' Ama transfer bütçemiz şu an yetmiyor.':''}`,'#2e9e6b','al'];
  else if((gelecek[0]==='⭐'||gelecek[0]==='📈'&&pa>=ilkS)&&!uymaz)[karar,renk,kod]=[`✅ Geleceğe yatırım olarak alınmalı.${p.y<=21?' Önce kiralık da istenebilir.':''}${pahali?' Fiyatı bütçemizi aşıyor.':''}`,'#2e9e6b','gelecek'];
  else if(simdi[0]==='🟢'&&uymaz)[karar,renk,kod]=['🤔 Kaliteli ama felsefemize uymuyor. Ancak çok ucuza gelirse.','#e8a33d','dusun'];
  else if(simdi[0]==='🟢')[karar,renk,kod]=['🤔 Şimdilik işe yarar ama yaşlı; kısa sözleşme ve ucuz olursa al.','#e8a33d','dusun'];
  else if(simdi[0]==='🟡')[karar,renk,kod]=['🤔 Ucuza gelirse yedek olarak alınabilir.','#e8a33d','yedek'];
  else [karar,renk,kod]=['❌ Almayalım, bizde oynamaz.','#d9534f','alma']}
 const ik={al:'✅',gelecek:'⭐',dusun:'🤔',yedek:'🟡',alma:'❌',tut:'👍',izle:'⏳',kira:'✈️',sat:'💸',gonder:'❌'}[kod];
 return {ca,pa,kesin:T.kesin,simdi,gelecek,ileride,guc,zayif,uyum:u,karar,renk,kod,ik,kisa:karar.replace(/^[^\wÇĞİÖŞÜçğıöşü]+/,'').split('.')[0]}}
const ALINIR=x=>{const d=degerlendir(x);return d&&(d.kod==='al'||d.kod==='gelecek')};

/* ================= maç sonu rakip analizi ================= */
function rakipAnaliz(M,s){const r=s==='e'?'d':'e';const rk=K(M[r]);const T=M.T[r],B=M.T[s];const S=DIZILIS[T.diz]||DIZILIS['4-4-2'];
 const oyn=[...new Set([...T.ilk,...Object.keys(M.oynayan||{}).map(Number).filter(id=>T.yed.includes(id)||T.ilk.includes(id))])].map(P).filter(Boolean);
 const puan=p=>!M.milli&&p.form&&p.form.length?p.form[p.form.length-1]:null;
 const enIyi=oyn.slice().sort((a,b)=>(puan(b)??b.ca/10)-(puan(a)??a.ca/10))[0];const golcu=Object.entries(M.gol).filter(([id])=>oyn.some(p=>p.id===+id)).map(([id,n])=>P(+id).ad+(n>1?' ('+n+')':''));
 const grp={K:'kaleci',D:'savunma',M:'orta saha',F:'forvet'};const ort=(L,g)=>{const a=L.map(P).filter(p=>p&&grupOf(p.m)===g);return a.length?a.reduce((x,p)=>x+p.ca,0)/a.length:0};
 const fark={};for(const g of ['D','M','F'])fark[g]=ort(T.ilk,g)-ort(B.ilk,g==='D'?'F':g==='F'?'D':'M');
 const guclu=Object.keys(fark).sort((a,b)=>fark[b]-fark[a])[0],zayif=Object.keys(fark).sort((a,b)=>fark[a]-fark[b])[0];
 const tehlike=T.ilk.map(P).filter(Boolean).sort((a,b)=>b.ca-a.ca).slice(0,2);const zih={savunma:'savunmacı',dengeli:'dengeli',hucum:'hücumcu'}[T.zih]||'dengeli';
 const ist=M.ist||{};const si=ist[r]||{},bi=ist[s]||{};
 const satir=[`Diziliş: <b>${T.diz}</b>, ${zih} oynadılar.`,
  golcu.length?`Gollerini atanlar: ${golcu.join(', ')}.`:'Bize gol atamadılar.',
  enIyi?`En iyileri: <a data-oy="${enIyi.id}">${esc(enIyi.ad)}</a>${puan(enIyi)!=null?' (maç puanı '+puan(enIyi)+')':''}.`:'',
  `En tehlikeli oyuncuları: ${tehlike.map(p=>`<a data-oy="${p.id}">${esc(p.ad)}</a> (${MEVKI_AD[p.m]})`).join(', ')}.`,
  si.sut!=null?`Şut: onlar ${si.sut} (${si.isabet||0} isabet), biz ${bi.sut} (${bi.isabet||0} isabet).`:'',
  fark[guclu]>2?`Bizden üstün oldukları bölge: ${grp[guclu]}${guclu==='D'?' (forvetlerimiz zorlandı)':guclu==='F'?' (savunmamız zorlandı)':''}.`:'Hiçbir bölgede bizden belirgin üstün değillerdi.',
  fark[zayif]<-2?`Zayıf halkaları: ${grp[zayif]}. ${zayif==='D'?'Rövanşta hücum oynayalım.':zayif==='M'?'Orta sahada baskı kuralım.':'Savunmayı öne çekebiliriz.'}`:''].filter(Boolean);
 return {baslik:`🔍 Maç sonu rakip analizi: ${rk?rk.ad:''}`,html:satir.map(x=>'• '+x).join('<br>'),metin:satir.map(x=>'• '+x.replace(/<b>|<\/b>/g,'')).join('\n')}}

/* cevaplanmamış mesajın konusu olan oyuncu artık bizde değilse konu kapanır */
const OYUNCU_OLAY=['forma','zam','disiplin','kavga','genc','kaptan','soz','kotu','ozel'];
function eskiMesajTemizle(){const ben=G.menajer.kulup;if(!ben)return;for(const m of G.gelen){if(!m.veri||!m.veri.secenek||m.cevap!=null)continue;if(m.veri.olay==='basin'||m.veri.olay==='milliTeklif')continue;
 for(const k of ['p','p2']){const id=m.veri[k];if(id==null)continue;const p=P(id);if(!p||p.k!==ben||(p.kiralik&&p.kiralik.giden)){m.cevap=-1;m.ok=true;m.sonuc=p?`Bu konu kapandı: ${p.ad} artık takımımızda değil${p.k&&K(p.k)?' ('+K(p.k).ad+')':''}.`:'Bu konu kapandı.';break}}}}
