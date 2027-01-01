'use strict';
/* Teknik Direktör 02/03 — arayüz */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const APP=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let EKRAN='gelen',PARAM=null,GERI=[];
function toast(t,ms=2600){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),ms)}
/* para girişi: binlik ayraçlı (1.250.000) ve altında okunuşu (= 1,25 milyon €) */
const nokta=n=>String(Math.max(0,Math.round(+n||0))).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function paraInp(id,deger){return `<input id="${id}" class="inp parainp" inputmode="numeric" autocomplete="off" value="${nokta(deger)}"><small class="mut paraoku" id="${id}_o">= ${para(+deger||0)}</small>`}
function paraOku(id){const e=document.getElementById(id);return e?+String(e.value).replace(/\D/g,'')||0:0}
function paraYaz(id,v){const e=document.getElementById(id);if(!e)return;e.value=nokta(v);const o=document.getElementById(id+'_o');if(o)o.textContent='= '+para(+v||0)}
document.addEventListener('input',e=>{const t=e.target;if(!t.classList||!t.classList.contains('parainp'))return;const v=+String(t.value).replace(/\D/g,'')||0;const sondan=t.value.length-(t.selectionStart||0);t.value=v?nokta(v):'';try{const p=Math.max(0,t.value.length-sondan);t.setSelectionRange(p,p)}catch(_){}const o=document.getElementById(t.id+'_o');if(o)o.textContent='= '+para(v)});
function modal(html,sinif=''){if(!$('.modal'))gecmisEkle();kapatModal();const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mbox ${sinif}">${html}</div>`;document.body.appendChild(m);m.onclick=e=>{if(e.target===m)kapatModal()};return m}
function kapatModal(){const m=$('.modal');if(m)m.remove()}
const UYRUK={TUR:'TÜR',BRA:'BRE',COL:'KOL',ITA:'İTA',ROU:'ROM',POL:'POL',FRA:'FRA',SEN:'SEN',MEX:'MEK',POR:'POR',ISR:'İSR',BIH:'BOS',COD:'KON',EGY:'MIS',SVN:'SLO',BEL:'BEL',GUI:'GİN',ARG:'ARJ',TUN:'TUN',AUS:'AVU',BLR:'BEY',GHA:'GAN',MKD:'MAK',BUL:'BUL',ALB:'ARN',NGA:'NİJ',SCG:'SIR',UKR:'UKR',RUS:'RUS',CRO:'HIR',KOR:'KOR',CMR:'KAM',GER:'ALM',SVK:'SLV',FIN:'FİN',HUN:'MAC',SWE:'İSV',NED:'HOL',GEO:'GÜR',RSA:'GAF',ALG:'CEZ',MLI:'MAL',CIV:'FİL',CZE:'ÇEK',DEN:'DAN',URU:'URU',CHI:'ŞİL',PAR:'PAR'};
const uy=u=>UYRUK[u]||u||'';
function kulupAd(p){if(!p.k)return 'Serbest';if(String(p.k).startsWith('YD'))return p.yk||'Yurt dışı';const k=K(p.k);return k?k.ad+(k.lig===2?' (1. Lig)':k.lig===0?' ('+k.ulke+')':''):'?'}
function bilinir(p){return p.k===G.menajer.kulup||G.bilinen[p.id]}
function ozGoster(p,k){const v=p.a[k];if(bilinir(p))return `<b class="a${v>=16?'4':v>=12?'3':v>=8?'2':'1'}">${v}</b>`;const o=(p.id*7+k.charCodeAt(0)+k.charCodeAt(1))%3,lo=clamp(v-2-o,1,20),hi=clamp(v+4-o,1,20);return `<span class="mut">${lo}-${hi}</span>`}
function ortPuan(p){return p.s.m?(p.s.r/p.s.m).toFixed(2):'-'}
function rozet(p){let s='';if(G&&G.felsefe&&p.k===G.menajer.kulup&&!p.genc){const u=UYUM_AD(uyum(p));s+=`<span class="rz" title="${u[1]}">${u[0]}</span>`}if(p.sure&&G&&p.k===G.menajer.kulup)s+=`<span class="rz" title="${SURE_AD[p.sure]}">${{cok:'⬆️',ara:'🔁',az:'⬇️'}[p.sure]}</span>`;if(p.sak)s+=`<span class="rz kirmizi" title="Sakat">+${p.sak}h</span>`;if(p.ceza)s+=`<span class="rz kirmizi" title="Cezalı">C${p.ceza}</span>`;if(G.liste[p.id])s+='<span class="rz sari">LİSTE</span>';if(p.kiralik)s+='<span class="rz mavi">KİR</span>';if(p.genc)s+='<span class="rz yesil">GNÇ</span>';if(G&&p.k===G.menajer.kulup&&p.sz<=G.yil+1&&!p.kiralik&&!p.genc)s+='<span class="rz kirmizi">⏳SÖZ</span>';return s}
/* ---------- iskelet ---------- */
const MENU=[['gelen','Gelen Kutusu'],['kadro','Kadro'],['taktik','Taktik'],['fikstur','Fikstür'],['lig','Lig'],['kupa','Kupalar 🏆'],['transfer','Transfer'],['milli','Milli Takım'],['gozlemci','Gözlemci'],['ekip','Teknik Ekip'],['altyapi','Altyapı'],['finans','Finans'],['kulup','Kulüp'],['kariyer','Kariyer'],['ayar','Ayarlar']];
const SKR={};let SKR_DON=false;const skrAnahtar=()=>EKRAN+'|'+(PARAM??'')+(EKRAN==='transfer'&&typeof TF!=='undefined'?TF.sek:'');
function skrKaydet(){if(EKRAN)SKR[skrAnahtar()]=scrollY}
function git(e,p,geriEkle=true){skrKaydet();SKR_DON=PARAM==null&&p==null&&e===EKRAN;if(p==null)SKR_DON=true;if(geriEkle&&EKRAN){GERI.push([EKRAN,PARAM]);gecmisEkle()}if(GERI.length>30)GERI.shift();EKRAN=e;PARAM=p;ciz()}
function geri(){const g=GERI.pop();if(g){skrKaydet();EKRAN=g[0];PARAM=g[1];SKR_DON=true;ciz()}}
function ciz(){if(!G)return vBaslangic();const ben=benimKulup();const ok=G.gelen.filter(m=>!m.ok).length;
 const r1=ben?ben.r1:'#2c3e5c',r2=ben?ben.r2:'#fff';
 APP.innerHTML=`<header class="ust" style="--r1:${r1};--r2:${r2}"><div class="ub"><b>${ben?esc(ben.ad):'İşsiz'}</b><small>${esc(G.menajer.ad)} · ${tarihStr(bugun())} · ${G.hafta===0?'Hazırlık dönemi':G.hafta>SEZ_HAFTA?'Sezon sonu':G.hafta+'. hafta'}</small></div>
 <button class="devam" id="devam">Devam ▶</button></header>${(()=>{const y=siradakiMac();return y?`<div class="siradaki">⏭ Sıradaki maç: <b>${esc(y)}</b></div>`:''})()}${ok?(()=>{const sr={is:0,teklif:1,yonetim:2,sakat:3,transfer:4};const on=G.gelen.filter(m=>!m.ok&&ONEMLI[m.tip]).sort((a,b)=>sr[a.tip]-sr[b.tip]);return `<button class="okunmamis${on.length?' acil':''}" id="okb">📬 <b>${ok} okunmamış mesaj</b>${on.length?` · ${on.length} önemli (${[...new Set(on.map(m=>m.baslik))].slice(0,2).map(esc).join(', ')})`:''} ›</button>`})():''}
 <nav class="menu" id="menu">${MENU.map(([id,n])=>`<button class="${id===EKRAN?'on':''}" data-e="${id}">${n}${id==='gelen'&&ok?` <span class="say">${ok}</span>`:''}</button>`).join('')}</nav>
 <main id="ic"></main>`;
 $('#devam').onclick=devam;if($('#okb'))$('#okb').onclick=()=>{const sr={is:0,teklif:1,yonetim:2,sakat:3,transfer:4};const m=G.gelen.filter(m=>!m.ok&&ONEMLI[m.tip]).sort((a,b)=>sr[a.tip]-sr[b.tip])[0]||G.gelen.find(m=>!m.ok);git('gelen',m?m.id:null,false)};$$('#menu button').forEach(b=>b.onclick=()=>{GERI=[];git(b.dataset.e,null,false)});
 const on=$('#menu .on');if(on)on.scrollIntoView({inline:'center',block:'nearest'});
 const f={gelen:vGelen,kadro:vKadro,taktik:vTaktik,fikstur:vFikstur,lig:vLig,kupa:vKupa,transfer:vTransfer,milli:vMilli,gozlemci:vGozlemci,ekip:vEkip,altyapi:vAltyapi,finans:vFinans,kulup:vKulup,kariyer:vKariyer,ayar:vAyar,oyuncu:vOyuncu,kulupGor:vKulupGor}[EKRAN]||vGelen;
 if(!ben&&['kadro','taktik','altyapi','finans','gozlemci','transfer','ekip'].includes(EKRAN))$('#ic').innerHTML=panel('Görevsizsiniz','<p>Şu an bir kulübü çalıştırmıyorsunuz. "Kariyer" ekranından boş kulüplere başvurabilir ya da iş tekliflerini bekleyebilirsiniz.</p>');else f(PARAM);
 baglaOyuncuLinkleri();const sy=SKR_DON?(SKR[skrAnahtar()]||0):0;SKR_DON=false;scrollTo(0,sy);requestAnimationFrame(()=>scrollTo(0,sy))}
function panel(baslik,ic,sag=''){return `<section class="panel"><h2><span>${baslik}</span>${sag}</h2><div class="pi">${ic}</div></section>`}
function baglaOyuncuLinkleri(){$$('[data-oy]').forEach(a=>a.onclick=e=>{e.stopPropagation();kapatModal();git('oyuncu',+a.dataset.oy)});$$('[data-kl]').forEach(a=>a.onclick=e=>{e.stopPropagation();kapatModal();git('kulupGor',a.dataset.kl)})}
const oyLink=p=>`<a data-oy="${p.id}">${esc(p.ad)}</a>`;
const klLink=id=>{const k=K(id);return k?`<a role="button" data-kl="${id}">${esc(k.ad)}</a>`:'-'};
/* ---------- başlangıç ---------- */
function vBaslangic(){const var_=kayitVar();
 APP.innerHTML=`<div class="baslik"><h1>TEKNİK DİREKTÖR</h1><p>Süper Lig 2002/03</p></div>
 ${var_?panel('Kayıtlı oyun','<button class="btn" id="yk">Kaldığım yerden devam et ▶</button>'):''}
 ${panel('Yeni oyun',`<label>Adınız<input id="ad" class="inp" value="Hasan" maxlength="30"></label>
 <label class="chk"><input type="checkbox" id="h1" checked> <span><b>Sınırsız para</b> — bütçe, borç ve maaş derdi yok</span></label>
 <label class="chk"><input type="checkbox" id="h2" checked> <span><b>Torpil</b> — yönetim sizi kovmaz, oyuncular ve kulüpler daha kolay ikna olur</span></label>
 <p class="mut">Bu ayarları sonra Ayarlar ekranından açıp kapatabilirsiniz.</p>
 <table class="tbl sec"><thead><tr><th>Kulüp</th><th>İtibar</th><th>Bütçe</th><th>Borç</th><th>Stad</th></tr></thead><tbody>
 ${VERI.clubs.filter(k=>k.lig!==0).sort((a,b)=>b.rep-a.rep).map(k=>`<tr data-k="${k.id}"><td><span class="renk" style="background:${k.r1};border-color:${k.r2}"></span>${esc(k.ad)}</td><td>${yildiz(k.rep)}</td><td>${para(k.tb*1e6)}</td><td>${para(k.borc*1e6)}</td><td>${esc(k.stad)} <small class="mut">${k.kap.toLocaleString('tr-TR')}</small></td></tr>`).join('')}</tbody></table>
 <p class="mut">Bir kulübe dokunun. Kadrolar 2002/03 sezonunun gerçek kadrolarıdır; oyuncu puanları, değerler ve kulüp mali bilgileri tahminidir.</p>`)}`;
 if(var_)$('#yk').onclick=()=>{if(yukle()){EKRAN='gelen';ciz()}else toast('Kayıt okunamadı')};
 $$('tr[data-k]').forEach(tr=>tr.onclick=()=>{const k=VERI.clubs.find(x=>x.id===tr.dataset.k);
  const m=modal(`<h3>${esc(k.ad)}</h3><p>${esc(k.sehir)} · ${esc(k.stad)} (${k.kap.toLocaleString('tr-TR')})</p><p>Transfer bütçesi: ${para(k.tb*1e6)} · Borç: ${para(k.borc*1e6)}</p>${var_?'<p class="uyari">Kayıtlı oyununuzun üzerine yazılacak.</p>':''}<div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="bs">Bu kulüple başla</button></div>`);
  $('#vz').onclick=kapatModal;$('#bs').onclick=()=>{kapatModal();yeniOyun($('#ad').value.trim(),k.id,{para:$('#h1').checked,torpil:$('#h2').checked});EKRAN='gelen';GERI=[];ciz()}})}
/* ---------- devam / maç akışı ---------- */
let CANLI=null;
function devam(){if(CANLI)return;
 if(G.hafta===0){G.hafta=1;kaydet();mesaj('Lig başlıyor',`${sezonAd()} Süper Lig sezonu başlıyor! İlk haftanın maçları oynanacak.`,'bilgi');toast('Lig başlıyor!');git('gelen',null,false);return}
 const L=haftaMaclari();if(L.length){macBaslat(L[0]);return}
 const mm=milliBuHafta();if(mm){milliMacBaslat(mm);return}
 const onceki=G.hafta;const eski=new Set(G.gelen.map(m=>m.id));haftayiTamamla();const yeni=G.gelen.filter(m=>!eski.has(m.id)&&!m.ok);
 if(G.hafta===0){git('gelen',null,false);haftaOzeti(yeni,'Sezon bitti!');return}
 if(yeni.length){git('gelen',null,false);haftaOzeti(yeni)}else if(G.sonMac&&G.sonMac.hafta===onceki)git('lig',null,false);else git('gelen',null,false)}
const IKON={sozlesme:'⏳',konusma:'💬',kavga:'🥊',basin:'🎤',yonetim:'🏛',transfer:'✍',teklif:'💰',gozlem:'🔍',altyapi:'🌱',kadro:'👥',mac:'⚽',is:'💼',bilgi:'ℹ',sakat:'🚑',basin:'📰',olay:'⚡',taraftar:'📣'};
const ONEMLI={sozlesme:1,teklif:1,is:1,yonetim:1,transfer:1,sakat:1,konusma:1,kavga:1,basin:1};
function haftaOzeti(yeni,bas){if(!yeni.length&&!bas)return;const hb=(G.haber||[]).slice(0,4);
 const m=modal(`<h3>📬 ${bas?bas+' ':''}${yeni.length} yeni mesaj</h3><div class="ozet">${yeni.map(x=>`<button class="om tip-${x.tip}${ONEMLI[x.tip]?' onemli':''}" data-om="${x.id}"><span class="oi">${IKON[x.tip]||'✉'}</span><span><b>${esc(x.baslik)}</b><small>${esc(String(x.metin).replace(/<[^>]+>/g,'').slice(0,90))}…</small></span></button>`).join('')}</div>${hb.length?`<h4>📰 Lig haberleri</h4>${hb.map(h=>`<p class="haber">${haberLink(h.m)}</p>`).join('')}`:''}<div class="row"><button class="btn" id="oz">Tamam</button></div>`);
 $('#oz').onclick=kapatModal;$$('[data-om]').forEach(b=>b.onclick=()=>{kapatModal();git('gelen',b.dataset.om,false)})}
let MAC_YEDEK=null;
function milliMacBaslat(mc){MAC_YEDEK=JSON.stringify(G);const M=milliMacHazirla(mc);guclerHesap(M);CANLI={M,rec:{milli:mc,m:{}},hiz:300,dur:false,t:null};toast('🇹🇷 Milli maç zamanı! '+(mc.ev?'Türkiye – '+mc.rk:mc.rk+' – Türkiye'),3000);vMac()}
function benimS(M){return M.milli?(M.e==='MILLI_TR'?'e':'d'):(M.e===G.menajer.kulup?'e':'d')}
function macBaslat(rec){MAC_YEDEK=JSON.stringify(G);const M=macHazirla(rec.m.e,rec.m.d,rec.kupa);if(rec.m.ilk)M.ilk=rec.m.ilk;guclerHesap(M);CANLI={M,rec,hiz:300,dur:false,t:null};vMac()}
function vMac(){const {M,rec}=CANLI;const e=K(M.e),d=K(M.d);
 APP.innerHTML=`<div class="mac"><div class="mbtn"><button class="btn ghost" id="hz">Hız: Normal</button><button class="btn ghost" id="tk">Taktik / Değişiklik</button><button class="btn" id="sn">Sonuca git ⏭</button></div><div class="skor"><div class="tk" style="--r1:${e.r1};--r2:${e.r2}">${esc(e.ad)}</div><div class="sn"><b id="sk">0 - 0</b><small id="dk">0'</small></div><div class="tk" style="--r1:${d.r1};--r2:${d.r2}">${esc(d.ad)}</div></div>
 <p class="c mut">${esc(macEtiket(rec))} · ${esc(e.stad)}${rec.m.ilk?` · İlk maç: ${rec.m.ilk.se}-${rec.m.ilk.sd}`:''}</p>
 <div class="istat" id="ist"></div><div class="anlat" id="an"></div></div>`;
 $('#hz').onclick=()=>{CANLI.hiz=CANLI.hiz===300?80:CANLI.hiz===80?900:300;$('#hz').textContent='Hız: '+(CANLI.hiz===80?'Hızlı':CANLI.hiz===900?'Yavaş':'Normal')};
 $('#tk').onclick=()=>macTaktik();$('#sn').onclick=()=>{CANLI.hiz=0};
 const tik=()=>{if(!CANLI||CANLI.dur)return;const n=CANLI.hiz===0?90:1;for(let i=0;i<n&&!M.bitti;i++){const once=M.olay.length;dakika(M,true);for(const o of M.olay.slice(once))anlatEkle(o);if(M.dk===45&&CANLI.hiz!==0){CANLI.dur=true;anlatEkle({dk:45,t:'devre',txt:'İlk yarı sona erdi.'});macTaktik(true);guncelSkor();return}}
  guncelSkor();if(M.bitti)return macSonu();CANLI.t=setTimeout(tik,CANLI.hiz)};
 anlatEkle({dk:0,t:'bas',txt:`Hakemin düdüğüyle maç başladı! ${e.ad} – ${d.ad}`});CANLI.devamEt=()=>{CANLI.dur=false;tik()};tik()}
function guncelSkor(){const M=CANLI.M;$('#sk').textContent=`${M.se} - ${M.sd}`;$('#dk').textContent=M.dk+"'";const t=M.ist.e.top+M.ist.d.top||1;
 $('#ist').innerHTML=`<span>Topla oynama %${Math.round(M.ist.e.top/t*100)}</span><span>Şut ${M.ist.e.sut} (${M.ist.e.isabet}) – ${M.ist.d.sut} (${M.ist.d.isabet})</span><span>%${Math.round(M.ist.d.top/t*100)}</span>`}
function anlatEkle(o){const an=$('#an');if(!an)return;if(o.txt)o.txt=ekDuzelt(o.txt);const d=document.createElement('p');d.className='o '+(o.t||'');const ben=G.menajer.kulup,M=CANLI.M;
 if(o.t==='gol')d.classList.add(o.s===benimS(M)?'biz':'onlar');d.innerHTML=`<b>${o.dk}'</b> ${esc(o.txt)}`;an.prepend(d)}
function macTaktik(devre){const M=CANLI.M;const s=benimS(M);const T=M.T[s];CANLI.dur=true;
 const S=DIZILIS[T.diz];let cik=null;
 const m=modal(`<h3>${devre?'Devre arası':'Taktik'} — ${M.se}-${M.sd}</h3>
 <label>Oyun anlayışı<select id="zh" class="inp">${[['savunma','Savunma'],['dengeli','Dengeli'],['hucum','Hücum']].map(([v,n])=>`<option value="${v}"${T.zih===v?' selected':''}>${n}</option>`).join('')}</select></label>
 <p class="mut">Değişiklik hakkı: ${3-M.deg[s]}. Önce çıkacak oyuncuya, sonra girecek oyuncuya dokunun.</p>
 <div class="iki"><div><b>Sahada</b>${T.ilk.map((id,i)=>{const p=P(id);return `<button class="sat" data-c="${id}"><span>${S[i]?MEVKI_AD[S[i]]:''}</span>${esc(p.ad)} <small>%${p.kond}</small></button>`}).join('')}</div>
 <div><b>Yedekler</b>${T.yed.map(id=>{const p=P(id);return `<button class="sat" data-g="${id}" ${oynayabilir(p)?'':'disabled'}><span>${MEVKI_AD[p.m]}</span>${esc(p.ad)}</button>`}).join('')||'<p class="mut">Yedek yok</p>'}</div></div>
 <button class="btn" id="dv">${devre?'İkinci yarıyı başlat':'Maça dön'} ▶</button>`,'genis');
 $('#zh').onchange=e=>{T.zih=e.target.value;guclerHesap(M)};
 $$('[data-c]').forEach(b=>b.onclick=()=>{cik=+b.dataset.c;$$('[data-c]').forEach(x=>x.classList.toggle('on',x===b))});
 $$('[data-g]').forEach(b=>b.onclick=()=>{if(!cik)return toast('Önce çıkacak oyuncuyu seçin');if(M.deg[s]>=3)return toast('Değişiklik hakkınız bitti');degisiklik(M,s,cik,+b.dataset.g);const o=M.olay[M.olay.length-1];anlatEkle(o);macTaktik(devre)});
 $('#dv').onclick=()=>{kapatModal();CANLI.devamEt()}}
function macSonu(){const {M,rec}=CANLI;clearTimeout(CANLI.t);if(rec.milli)milliMacSonuc(rec,M);else benimMacSonuc(rec,M);const s=benimS(M);const g=s==='e'?M.se:M.sd,r=s==='e'?M.sd:M.se;
 const sonuc=M.pen?((s==='e')===(M.pen[0]>M.pen[1])?'Penaltılarla kazandık!':'Penaltılarla kaybettik.'):g>r?'Galibiyet!':g<r?'Mağlubiyet.':'Beraberlik.';
 anlatEkle({dk:90,t:'son',txt:'Maç sona erdi. '+sonuc});kaydet();
 const oy=[...new Set([...M.T[s].ilk])].map(P).filter(Boolean);
 $('.mbtn').innerHTML=`<button class="btn ghost" id="tkr">🔁 Maçı tekrar oyna</button><span></span><button class="btn devamb" id="dvm">Devam ▶</button>`;$('#tkr').onclick=macTekrar;scrollTo(0,0);
 $('#an').insertAdjacentHTML('beforebegin',`<div class="panel"><h2><span>${sonuc}</span></h2><div class="pi"><table class="tbl"><thead><tr><th>Oyuncu</th><th>Puan</th><th>G</th></tr></thead><tbody>${oy.map(p=>`<tr><td>${esc(p.ad)}</td><td>${rec.milli?'-':p.form[p.form.length-1]??'-'}</td><td>${M.gol[p.id]||''}</td></tr>`).join('')}</tbody></table></div></div>`);
 const RA=rakipAnaliz(M,s);$('#an').insertAdjacentHTML('beforebegin',`<div class="panel"><h2><span>${esc(RA.baslik)}</span></h2><div class="pi"><p>${RA.html}</p></div></div>`);mesaj(RA.baslik,RA.html.replace(/<br>/g,'\n'),'mac');$$('.panel a[data-oy]').forEach(x=>x.onclick=()=>{CANLI=null;git('oyuncu',+x.dataset.oy)});
 $('#dvm').onclick=()=>{CANLI=null;devam()}}
/* ---------- gelen kutusu ---------- */
function vGelen(id){try{eskiMesajTemizle()}catch(e){}if(G.menajer&&G.menajer.kulup&&!G.felsefe&&!G._felSor&&!$('.modal'))setTimeout(()=>{if(!G.felsefe&&!$('.modal'))felsefeModal()},400);const L=G.gelen;const sec=id?L.find(m=>m.id===id):null;
 if(sec){const sor=sec.veri&&sec.veri.secenek;sec.ok=!sor||sec.cevap!=null;let ek='';
  if(sor){if(sec.cevap==null)ek=`<div class="ozet">${sec.veri.secenek.map((t,i)=>`<button class="om" data-sc="${i}">${esc(t)}</button>`).join('')}</div>`;else ek=`<div class="kcevap">${sec.cevap>=0?'<b>Kararınız:</b> '+esc(sec.veri.secenek[sec.cevap])+'<br>':''}${esc(sec.sonuc||'')}${sec.basinOzet?'<br>'+sec.basinOzet:''}</div>`}
  if(sec.tip==='teklif'){const t=G.teklif.find(x=>x.id===sec.veri.tid);if(t){const p=P(t.p);ek=`<div class="row"><button class="btn" id="tk1">Kabul et</button><button class="btn ghost" id="tk2">Pazarlık</button><button class="btn ghost" id="tk3">Reddet</button></div>`;}else ek='<p class="mut">Bu teklif artık geçerli değil.</p>'}
  if(sec.tip==='is'&&G.menajer.teklifler.includes(sec.veri.kid))ek=`<div class="row"><button class="btn" id="is1">Teklifi kabul et</button><button class="btn ghost" id="is2">Reddet</button></div>`;
  $('#ic').innerHTML=panel(esc(sec.baslik),`<p class="mut">${sec.t}</p><div class="metin">${htmlLink(sec.metin).replace(/\n/g,'<br>')}</div>${ek}${sec.veri&&sec.veri.p&&P(sec.veri.p)?`<button class="btn" id="goy">Oyuncuya git ›</button> `:''}<button class="btn ghost" id="gr">‹ Gelen kutusu</button>`);
  $('#gr').onclick=()=>git('gelen',null,false);$$('[data-sc]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sc;secimUygula(sec,i);if(sec.veri.olay==='basin'&&i===0){sec.ok=false;sec.cevap=null;basinModal(sec)}else git('gelen',sec.id,false)});if($('#goy'))$('#goy').onclick=()=>git('oyuncu',sec.veri.p);
  if($('#tk1')){const t=G.teklif.find(x=>x.id===sec.veri.tid),p=P(t.p);
   $('#tk1').onclick=()=>{oyuncuSat(p,t.a,t.u);G.teklif=G.teklif.filter(x=>x!==t);toast('Satış tamam');git('gelen',null,false)};
   $('#tk3').onclick=()=>{G.teklif=G.teklif.filter(x=>x!==t);toast('Teklif reddedildi');git('gelen',null,false)};
   $('#tk2').onclick=()=>{const m=modal(`<h3>Pazarlık: ${esc(p.ad)}</h3><p>${esc(K(t.a).ad)} teklifi: ${para(t.u)} · Değer: ${para(deger(p))}</p><label>İstediğiniz bedel (€)${paraInp('pz',Math.round(t.u*1.2/5000)*5000)}</label><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="pk">Karşı teklif</button></div>`);
    $('#vz').onclick=kapatModal;$('#pk').onclick=()=>{const u=paraOku('pz');if(u<=t.max||G.hile.torpil&&u<=t.max*1.15){oyuncuSat(p,t.a,u);G.teklif=G.teklif.filter(x=>x!==t);kapatModal();toast(`Anlaşıldı: ${para(u)}`);git('gelen',null,false)}else if(rnd()<.5){G.teklif=G.teklif.filter(x=>x!==t);kapatModal();toast(`${K(t.a).ad} pazarlıktan çekildi`);git('gelen',null,false)}else{t.u=Math.round((t.u+t.max)/2/5000)*5000;kapatModal();toast(`${K(t.a).ad} teklifini ${para(t.u)}'ya çıkardı`);git('gelen',id,false)}}}}
  if($('#is1')){$('#is1').onclick=()=>{kulupDegistir(sec.veri.kid);kaydet();git('gelen',null,false)};$('#is2').onclick=()=>{G.menajer.teklifler=G.menajer.teklifler.filter(x=>x!==sec.veri.kid);git('gelen',null,false)}}
  kaydet();return}
const ikon=IKON;
 $('#ic').innerHTML=panel('Gelen Kutusu',L.length?`<table class="tbl tik"><tbody>${L.map(m=>`<tr data-m="${m.id}" class="tip-${m.tip} ${m.ok?'':'yeni'}${ONEMLI[m.tip]?' onemli':''}"><td class="ik">${ikon[m.tip]||'✉'}</td><td>${m.ok?'':'<span class="ytag">YENİ</span> '}<b>${esc(m.baslik)}</b><br><small class="mut">${m.t} · ${esc(String(m.metin).replace(/<[^>]+>/g,'').slice(0,70))}</small></td></tr>`).join('')}</tbody></table>`:'<p>Mesaj yok.</p>',`<button class="mini" id="hepsi">Tümü okundu</button>`)
  +(G.haber&&G.haber.length?panel('📰 Haberler ve dedikodular',G.haber.slice(0,20).map(h=>`<p class="haber"><small class="mut">${h.t}</small> ${haberLink(h.m)}</p>`).join('')):'')+(G.sonMac?sonMacKart():'');
 $$('tr[data-m]').forEach(tr=>tr.onclick=()=>git('gelen',tr.dataset.m,false));$('#hepsi').onclick=()=>{G.gelen.forEach(m=>m.ok=true);ciz()}}
function sonMacKart(){const m=G.sonMac;return panel('Son maç',`<p class="c"><b>${esc(K(m.e).ad)} ${m.se} - ${m.sd} ${esc(K(m.d).ad)}</b>${m.pen?` (pen. ${m.pen[0]}-${m.pen[1]})`:''}</p>${m.olay.map(o=>`<p class="mut">${o.dk}' ${esc(o.txt)}</p>`).join('')}`)}
/* ---------- kadro ---------- */
let KSIR='mevki';
const MEVKI_SIRA={GK:0,DR:1,DC:2,DL:3,DM:4,MR:5,MC:6,ML:7,AMC:8,FC:9};
function vKadro(){const ben=G.menajer.kulup;let L=kadro(ben).filter(p=>!p.genc);
 const srt={mevki:(a,b)=>MEVKI_SIRA[a.m]-MEVKI_SIRA[b.m]||b.ca-a.ca,ad:(a,b)=>a.ad.localeCompare(b.ad,'tr'),yas:(a,b)=>a.y-b.y,deger:(a,b)=>deger(b)-deger(a),gol:(a,b)=>b.s.g-a.s.g,puan:(a,b)=>(b.s.m?b.s.r/b.s.m:0)-(a.s.m?a.s.r/a.s.m:0),kond:(a,b)=>b.kond-a.kond,moral:(a,b)=>a.mor-b.mor};
 L.sort(srt[KSIR]);const ilk=new Set(G.taktik.ilk11);
 const B=bitenler(ben),E=eskiOyuncular(ben);const oto=(G.ayar||{}).otoSoz!==false;
 const ust=(B.length?`<div class="sozpanel"><h3>⏳ Sözleşmesi bu sezon bitecek ${B.length} oyuncu</h3><p>Yenilemezsen sezon sonunda bedelsiz giderler!</p>${B.map(p=>`<div class="sozs"><span>${esc(p.ad)} <small>(${p.y}, ${MEVKI_AD[p.m]}, ${yildiz(p.ca)})</small></span><button class="mini" data-yn="${p.id}">Yenile</button></div>`).join('')}<div class="row"><button class="btn" id="hyen">✍ Hepsini yenile</button></div></div>`:'')
  +`<label class="chk"><input type="checkbox" id="otosoz"${oto?' checked':''}> 🔄 Önemli oyuncuların sözleşmesini sezon sonunda otomatik uzat</label>`
  +(E.length?`<div class="sozpanel mavi"><h3>👋 Sözleşmesi bitip giden eski oyuncuların (${E.length})</h3><p>Şu an serbestler, geri imzalayabilirsin.</p>${E.sort((a,b)=>b.ca-a.ca).map(p=>`<div class="sozs"><span>${esc(p.ad)} <small>(${p.y}, ${MEVKI_AD[p.m]}, ${yildiz(p.ca)})</small></span><button class="mini" data-gi="${p.id}">Geri al</button></div>`).join('')}<div class="row"><button class="btn" id="hgeri">↩ Hepsini geri al</button></div></div>`:'');
 const KR=kiradakiler();const kiraP=KR.length?`<div class="sozpanel mavi"><h3>✈️ Kiralıktaki oyuncularımız (${KR.length})</h3>${KR.map(p=>`<div class="sozs" data-p="${p.id}"><span>${esc(p.ad)} <small>(${esc(K(p.k).ad)}, ${p.s.m-(p.kiralik.m0||0)} maç)</small></span><button class="mini" data-oy="${p.id}">Gör</button></div>`).join('')}</div>`:'';
 const MK=L.filter(p=>p.mor<9).sort((a,b)=>a.mor-b.mor);const morP=MK.length?`<div class="sozpanel"><h3>😠 Morali düşük ${MK.length} oyuncu</h3><p>Sebebini çözünce morali yükselir. Ya da oyuncuyla konuş.</p>${MK.map(p=>{const S=mutsuzluk(p);return `<div class="morsat"><div><b>${MORAL_YUZ(p.mor)} ${esc(p.ad)}</b> <small>${S.length?S.map(x=>x.ad).join(' · '):'Genel moral düşüklüğü'}</small></div><div class="row">${S.filter(x=>x.cz).map(x=>`<button class="mini" data-mc="${p.id}" data-mk="${x.k}">${x.cz}</button>`).join('')}<button class="mini" data-mkon="${p.id}">💬 Konuş</button></div></div>`}).join('')}</div>`:'';
 $('#ic').innerHTML=morP+ust+kiraP+panel(`Kadro (${L.length})`,`<div class="tw"><table class="tbl tik"><thead><tr>${[['mevki','Mev'],['ad','Oyuncu'],['yas','Yaş'],['moral','Moral'],['kond','Kond'],['puan','Ort'],['gol','Gol'],['deger','Değer']].map(([k,n])=>`<th data-s="${k}" class="${KSIR===k?'srt':''}">${n}</th>`).join('')}<th>Söz.</th></tr></thead>
 <tbody>${L.map(p=>`<tr data-p="${p.id}" class="${ilk.has(p.id)?'ilk':''}"><td>${MEVKI_AD[p.m]}</td><td>${esc(p.ad)} ${rozet(p)}<small class="mut"> ${uy(p.u)}</small></td><td>${p.y}</td><td title="${ruhHali(p)}" class="${p.mor<8?'morkot':''}" style="font-size:17px;text-align:center">${MORAL_YUZ(p.mor)}</td><td>${p.kond}%</td><td>${ortPuan(p)}</td><td>${p.s.g||''}</td><td>${para(deger(p))}</td><td class="${p.sz<=G.yil+1?'sozbit':''}">${p.sz}</td></tr>`).join('')}</tbody></table></div><p class="mut">Mavi satırlar ilk 11. Maaş toplamı: ${para(maasToplam(ben))}/hafta.</p>`);
 $$('[data-yn]').forEach(b=>b.onclick=()=>sozlesmeModal(P(+b.dataset.yn),0,{yenile:true}));$$('[data-oy]').forEach(b=>b.onclick=()=>git('oyuncu',+b.dataset.oy));$$('[data-mc]').forEach(b=>b.onclick=()=>{const p=P(+b.dataset.mc);if(b.dataset.mk==='sozlesme'){sozlesmeModal(p,0,{yenile:true});return}toast(mutsuzlukCoz(p,b.dataset.mk),3500);vKadro()});$$('[data-mkon]').forEach(b=>b.onclick=()=>konusModal(P(+b.dataset.mkon)));
 if($('#hyen'))$('#hyen').onclick=()=>{const top=B.reduce((a,p)=>a+maasTalep(p),0);const m=modal(`<h3>✍ Hepsini yenile</h3><p>${B.length} oyuncunun sözleşmesi istedikleri maaşla uzatılacak. Haftalık toplam yaklaşık <b>${para(top)}</b>.</p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev">Onayla</button></div>`);$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{topluYenile(B);kapatModal();toast(B.length+' oyuncunun sözleşmesi yenilendi');vKadro()}};
 if($('#hgeri'))$('#hgeri').onclick=()=>{geriImzala(E);toast(E.length+' oyuncu geri döndü!');vKadro()};
 $$('[data-gi]').forEach(b=>b.onclick=()=>{geriImzala([P(+b.dataset.gi)]);toast('Geri imzalandı');vKadro()});
 $('#otosoz').onchange=e=>{G.ayar=G.ayar||{};G.ayar.otoSoz=e.target.checked;kaydet();toast(e.target.checked?'Önemli oyuncular sezon sonunda otomatik uzatılacak':'Otomatik uzatma kapalı')};
 $$('th[data-s]').forEach(th=>th.onclick=()=>{KSIR=th.dataset.s;vKadro()});$$('tr[data-p]').forEach(tr=>tr.onclick=()=>git('oyuncu',+tr.dataset.p))}
/* ---------- taktik ---------- */
const KONUM={'4-4-2':[[50,92],[85,72],[62,76],[38,76],[15,72],[85,45],[60,50],[40,50],[15,45],[60,18],[40,18]],'4-3-3':[[50,92],[85,72],[62,76],[38,76],[15,72],[50,58],[68,45],[32,45],[85,22],[15,22],[50,14]],
 '4-5-1':[[50,92],[85,72],[62,76],[38,76],[15,72],[87,42],[66,46],[50,58],[34,46],[13,42],[50,15]],'3-5-2':[[50,92],[72,76],[50,78],[28,76],[88,48],[66,46],[50,60],[34,46],[12,48],[60,18],[40,18]],
 '5-3-2':[[50,92],[90,66],[70,76],[50,78],[30,76],[10,66],[68,48],[50,58],[32,48],[60,18],[40,18]],'4-2-3-1':[[50,92],[85,72],[62,76],[38,76],[15,72],[62,58],[38,58],[84,34],[50,34],[16,34],[50,13]]};
let SECILEN=null;
function vTaktik(){kadroGecerli();const t=G.taktik,S=DIZILIS[t.dizilis];const kn=KONUM[t.dizilis];
 const L=kadro(G.menajer.kulup).filter(p=>!p.genc).sort((a,b)=>MEVKI_SIRA[a.m]-MEVKI_SIRA[b.m]||b.ca-a.ca);
 $('#ic').innerHTML=felsefePanel()+panel('Taktik',`<div class="row"><label>Diziliş<select id="dz" class="inp">${Object.keys(DIZILIS).map(d=>`<option${d===t.dizilis?' selected':''}>${d}</option>`).join('')}</select></label>
 <label>Oyun anlayışı<select id="zh" class="inp">${[['savunma','Savunma'],['dengeli','Dengeli'],['hucum','Hücum']].map(([v,n])=>`<option value="${v}"${t.zihniyet===v?' selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="saha">${S.map((s,i)=>{const p=P(t.ilk11[i]);const u=p?uygun(p.m,s):0;return `<button class="ss${SECILEN===i?' on':''}${u<.8?' kotu':''}" data-i="${i}" style="left:${kn[i][0]}%;top:${kn[i][1]}%"><small>${MEVKI_AD[s]}</small>${p?esc(kisaAd(p)):'—'}</button>`}).join('')}</div>
 <p class="mut">👆 Oyuncuyu <b>sürükleyip</b> sahadaki yerine bırak. Sahadaki iki oyuncuyu da sürükleyerek yer değiştirebilirsin. Kırmızı çerçeve: oyuncu bu mevkide verimsiz.</p>
 <div class="yedekler">${L.filter(p=>!t.ilk11.includes(p.id)).map(p=>`<div class="ych${oynayabilir(p)?'':' pasif'}${t.yedek.includes(p.id)?' yd':''}" data-c="${p.id}"><small>${MEVKI_AD[p.m]}</small>${esc(kisaAd(p))}<i>${'★'.repeat(Math.max(1,Math.round(p.ca/20)))}</i></div>`).join('')}</div>
 <div class="row"><button class="btn" id="tkon">📣 Takımla konuş</button><button class="btn" id="prim">💰 Maç primi</button></div>${G.prim&&G.prim.h===(G.hafta||1)?`<p class="ok">💰 Bu maç için ${para(G.prim.u)} galibiyet primi söz verildi.</p>`:''}<button class="btn ghost" id="oto">Otomatik en iyi 11</button><label class="chk otokadro"><input type="checkbox" id="otoh"${t.oto!==false?' checked':''}> 🔄 Her maçtan önce en iyi 11\'i otomatik seç (forma sözü verdiğin oyuncular dahil)</label>${kadro(G.menajer.kulup).filter(p=>p.soz).length?`<p class="mut">🎽 Forma sözü verilenler: ${kadro(G.menajer.kulup).filter(p=>p.soz).map(p=>esc(p.ad)).join(', ')}</p>`:''}${kadro(G.menajer.kulup).filter(p=>p.sure).length?`<p class="mut">Forma planı: ${kadro(G.menajer.kulup).filter(p=>p.sure).map(p=>`${{cok:'⬆️',ara:'🔁',az:'⬇️'}[p.sure]} ${esc(p.ad)}`).join(' · ')}</p>`:''}`)
 +panel('Oyuncular',`<div class="tw"><table class="tbl tik"><tbody>${L.map(p=>{const durum=t.ilk11.includes(p.id)?'İlk 11':t.yedek.includes(p.id)?'Yedek':'';return `<tr data-p="${p.id}" class="${t.ilk11.includes(p.id)?'ilk':''}${oynayabilir(p)?'':' pasif'}"><td>${MEVKI_AD[p.m]}</td><td>${esc(p.ad)} ${rozet(p)}</td><td>${p.kond}%</td><td>${yildiz(p.ca)}</td><td>${durum}</td></tr>`}).join('')}</tbody></table></div>`);
 $('#dz').onchange=e=>{t.dizilis=e.target.value;otoKadro();SECILEN=null;vTaktik()};$('#zh').onchange=e=>{t.zihniyet=e.target.value};
 $('#tkon').onclick=()=>{const m=modal(`<h3>📣 Takımla konuşma</h3><p class="mut">Bütün oyuncuları soyunma odasında topladınız.</p><div class="ozet" id="tk">${TAKIM_KONUS.map(k=>`<button class="om" data-tk="${k.id}">${k.t}</button>`).join('')}</div><p id="tkc" class="kcevap"></p><div class="row"><button class="btn ghost" id="vz">Kapat</button></div>`);$('#vz').onclick=()=>{kapatModal();vTaktik()};$$('[data-tk]').forEach(b=>b.onclick=()=>{const r=takimKonus(b.dataset.tk);$('#tk').style.display='none';$('#tkc').textContent=r.c})};
 $('#prim').onclick=()=>{const sm=benimSonrakiMac();const k=benimKulup();const base=Math.round(k.rep*k.rep*12/10000)*10000;const sec=[base,base*2,base*4];const m=modal(`<h3>💰 Maç primi</h3><p>${sm?`Sıradaki maç: <b>${esc(K(sm.rakip).ad)}</b>`:'Sıradaki maç'}. Galibiyet olursa takıma toplam şu kadar prim ödenecek:</p><div class="ozet">${sec.map(u=>`<button class="om" data-pr="${u}">💶 ${para(u)}</button>`).join('')}</div><label>ya da kendin yaz (€)${paraInp('pru',base)}</label><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="pro">Primi açıkla</button></div><p id="prc" class="kcevap"></p>`);
  const ver=u=>{if(!u)return;$('#prc').textContent=primVer(u);$$('[data-pr]').forEach(x=>x.disabled=true);$('#pro').remove();$('#vz').textContent='Kapat';$('#vz').onclick=()=>{kapatModal();vTaktik()}};
  $('#vz').onclick=kapatModal;$$('[data-pr]').forEach(b=>b.onclick=()=>ver(+b.dataset.pr));$('#pro').onclick=()=>ver(paraOku('pru'))};
 $('#oto').onclick=()=>{otoKadro();SECILEN=null;vTaktik();toast('En iyi 11 seçildi')};$('#otoh').onchange=e=>{t.oto=e.target.checked;kaydet();toast(t.oto?'Her hafta en iyi 11 otomatik seçilecek':'Otomatik kadro kapalı, kadroyu sen kuruyorsun')};
 $$('.ss').forEach(b=>b.onclick=()=>{SECILEN=SECILEN===+b.dataset.i?null:+b.dataset.i;vTaktik()});
 $$('tr[data-p]').forEach(tr=>tr.onclick=()=>{const id=+tr.dataset.p,p=P(id);if(SECILEN===null)return git('oyuncu',id);if(!oynayabilir(p))return toast('Bu oyuncu oynayamaz');
  yerlestir(SECILEN,id)});
 $$('.ych').forEach(c=>c.onclick=()=>{const id=+c.dataset.c;if(SECILEN===null)return git('oyuncu',id);yerlestir(SECILEN,id)});
 suruklemeBagla();if($('#flsec'))$('#flsec').onclick=felsefeModal}
function elleDegisti(){const t=G.taktik;SECILEN=null;if(t.oto!==false){t.oto=false;toast('Kadroyu elle değiştirdin: otomatik seçim kapatıldı (kutucuktan tekrar açabilirsin)',3500)}kaydet();vTaktik()}
function yerlestir(i,id){const t=G.taktik;const p=P(id);if(!oynayabilir(p))return toast('Bu oyuncu oynayamaz (sakat/cezalı)');const eski=t.ilk11[i];const j=t.ilk11.indexOf(id);if(j>=0)t.ilk11[j]=eski;t.ilk11[i]=id;t.yedek=t.yedek.filter(x=>x!==id);if(j<0&&eski&&!t.yedek.includes(eski))t.yedek.unshift(eski);t.yedek=t.yedek.slice(0,7);elleDegisti()}
/* parmakla sürükle-bırak */
function suruklemeBagla(){let dr=null;
 const bas=(e,el,kaynak)=>{if(e.button>0)return;dr={el,kaynak,x:e.clientX,y:e.clientY,on:false,g:null};el.setPointerCapture&&el.setPointerCapture(e.pointerId)};
 $$('.ss').forEach(b=>b.addEventListener('pointerdown',e=>bas(e,b,{slot:+b.dataset.i})));
 $$('.ych').forEach(c=>c.addEventListener('pointerdown',e=>bas(e,c,{id:+c.dataset.c})));
 const hedef=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest('.ss,.ych')};
 const hareket=e=>{if(!dr)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(!dr.on&&Math.hypot(dx,dy)>8){dr.on=true;dr.g=dr.el.cloneNode(true);dr.g.className='surukle';document.body.appendChild(dr.g);dr.el.classList.add('kaynak')}
  if(dr.on){e.preventDefault();dr.g.style.left=e.clientX+'px';dr.g.style.top=e.clientY+'px';dr.g.style.display='none';$$('.hedefte').forEach(x=>x.classList.remove('hedefte'));const h=hedef(e.clientX,e.clientY);dr.g.style.display='';if(h&&h!==dr.el)h.classList.add('hedefte')}};
 const bitir=e=>{if(!dr)return;const d=dr;dr=null;if(!d.on)return;e.preventDefault();d.g.style.display='none';const h=hedef(e.clientX,e.clientY);d.g.remove();d.el.classList.remove('kaynak');$$('.hedefte').forEach(x=>x.classList.remove('hedefte'));
  if(!h||h===d.el)return;const t=G.taktik;const _tik=()=>{d.el.dataset.yut='1'};_tik();
  if(d.kaynak.slot!=null&&h.dataset.i!=null){const a=d.kaynak.slot,b=+h.dataset.i;[t.ilk11[a],t.ilk11[b]]=[t.ilk11[b],t.ilk11[a]];elleDegisti()}
  else if(d.kaynak.slot!=null&&h.dataset.c!=null)yerlestir(d.kaynak.slot,+h.dataset.c);
  else if(d.kaynak.id!=null&&h.dataset.i!=null)yerlestir(+h.dataset.i,d.kaynak.id)};
 const saha=$('#ic');saha.addEventListener('pointermove',hareket,{passive:false});saha.addEventListener('pointerup',bitir);saha.addEventListener('pointercancel',()=>{if(dr&&dr.g)dr.g.remove();dr=null});
 /* sürüklemeden sonra gelen tıklamayı yut */$$('.ss').forEach(b=>b.addEventListener('click',e=>{if(b.dataset.yut){e.stopImmediatePropagation();delete b.dataset.yut}},true))}
/* ---------- fikstür / lig / kupa ---------- */
function vFikstur(){const ben=G.menajer.kulup;const R=[];
 if(ben){G.fikstur.forEach((w,i)=>{for(const m of w)if(m.e===ben||m.d===ben)R.push({h:i+1,ad:'Süper Lig',ik:'⚽',e:m.e,d:m.d,m})});
  if(G.kupa){const kh=tur=>+(Object.keys(KUPA_HAFTA).find(k=>KUPA_HAFTA[k]===tur)||0);for(const r of G.kupa.sonuc)for(const m of r.esl)if(m.e===ben||m.d===ben)R.push({h:kh(r.tur),ad:'Türkiye Kupası · '+r.tur,ik:'🏆',e:m.e,d:m.d,m:Object.assign({oyn:true},m)});
   const sk=Object.keys(KUPA_HAFTA).map(Number).find(k=>k>=G.hafta);for(const m of G.kupa.esl)if((m.e===ben||m.d===ben)&&!m.oyn)R.push({h:sk||G.hafta,ad:'Türkiye Kupası · '+(KUPA_HAFTA[sk]||''),ik:'🏆',e:m.e,d:m.d,m})}
  if(G.avr)for(const m of G.avr.maclar)if(m.e===ben||m.d===ben)R.push({h:m.h,ad:AVR_AD[m.c]+' · '+m.tur,ik:m.c==='sl'?'⭐':m.c==='uefa'?'🇪🇺':'🏆',e:m.e,d:m.d,m})}
 const M=milli();if(M.aktif){milliFikstur();for(const x of M.maclar)R.push({h:x.h,ad:'Milli takım · '+x.tur,milli:x})}
 R.sort((a,b)=>a.h-b.h);
 const satir=r=>{if(r.milli){const x=r.milli;const sn=x.oyn?(x.ev?`${x.a}-${x.y}`:`${x.y}-${x.a}`):'';const s=x.oyn?(x.a>x.y?'G':x.a<x.y?'M':'B'):'';return `<tr class="${r.h===G.hafta?'ilk':''}"><td>${r.h}</td><td>🇹🇷</td><td>${x.ev?'E':'D'}</td><td><b>Türkiye – ${esc(x.rk)}</b><br><small class="mut">Milli takım · ${esc(x.tur)}</small></td><td><b class="r${s}">${sn}</b></td></tr>`}
  const m=r.m,ev=r.e===ben,rk=ev?r.d:r.e;const sn=m.oyn?(ev?`${m.se}-${m.sd}`:`${m.sd}-${m.se}`):'';const df=ev?m.se-m.sd:m.sd-m.se;const s=m.oyn?(df>0?'G':df<0?'M':(m.pen?((ev?m.pen[0]-m.pen[1]:m.pen[1]-m.pen[0])>0?'G':'M'):'B')):'';
  return `<tr class="${r.h===G.hafta?'ilk':''}"><td>${r.h}</td><td>${r.ik}</td><td>${ev?'E':'D'}</td><td>${klLink(rk)}<br><small class="mut">${esc(r.ad)}</small></td><td><b class="r${s}">${sn}${m.pen?' <small>(pen)</small>':''}</b></td></tr>`};
 $('#ic').innerHTML=(R.length?panel('Fikstürüm — tüm maçlar',`<p class="mut">⚽ Lig · 🏆 Kupa · ⭐ Şampiyonlar Ligi · 🇪🇺 UEFA Kupası${M.aktif?' · Milli takım':''}</p><div class="tw"><table class="tbl tik"><tbody>${R.map(satir).join('')}</tbody></table></div>`):'')
 +panel('Haftanın lig maçları',haftaSecici());$$('.kl').forEach(()=>0)}
let HSEC=null;
function haftaSecici(){const h=HSEC||Math.max(1,Math.min(SEZ_HAFTA,G.hafta>0?G.hafta-1||1:1));setTimeout(()=>{const s=$('#hs');if(s)s.onchange=e=>{HSEC=+e.target.value;vFikstur()}},0);
 return `<select id="hs" class="inp">${G.fikstur.map((_,i)=>`<option value="${i+1}"${i+1===h?' selected':''}>${i+1}. hafta</option>`).join('')}</select><table class="tbl">${G.fikstur[h-1].map(m=>`<tr><td class="sag">${klLink(m.e)}</td><td class="c"><b>${m.oyn?m.se+' - '+m.sd:'v'}</b></td><td>${klLink(m.d)}</td></tr>`).join('')}</table>`}
var LIG_SEC='sl';
function vLig(){const ul=[...new Set(G.kulupler.filter(k=>k.lig===0).map(k=>k.ulke))];const sek=[['sl','🇹🇷 Süper Lig'],...(G.kulupler.some(k=>k.lig===2)?[['l1','🇹🇷 1. Lig']]:[]),...ul.map(u=>[u,u])];
 const bar=`<div class="chips">${sek.map(([k,t])=>`<button class="chip ${LIG_SEC===k?'on':''}" data-ls="${esc(k)}">${esc(t)}</button>`).join('')}</div>`;
 if(LIG_SEC==='sl'){vLigSL();$('#ic').insertAdjacentHTML('afterbegin',bar)}
 else{const L=G.kulupler.filter(k=>LIG_SEC==='l1'?k.lig===2:(k.lig===0&&k.ulke===LIG_SEC)).sort((a,b)=>b.rep-a.rep);
  $('#ic').innerHTML=bar+panel(LIG_SEC==='l1'?'TFF 1. Lig':LIG_SEC+' ligi',`<p class="mut">Kulübe dokun: kadrosunu ve teknik heyetini gör, istediğine teklif yap.</p><div class="tw"><table class="tbl tik"><thead><tr><th>Kulüp</th><th>İtibar</th><th>Kadro gücü</th><th>Yıldızı</th></tr></thead><tbody>${L.map(k=>{const K2=kadro(k.id).filter(p=>!p.genc).sort((a,b)=>b.ca-a.ca);const g=K2.slice(0,11);const ort=g.length?g.reduce((a,p)=>a+p.ca,0)/g.length:0;return `<tr data-kl="${k.id}"><td><b>${esc(k.ad)}</b></td><td>${yildiz(k.rep)}</td><td>${g.length?yildiz(ort):'-'}</td><td><small>${K2[0]?esc(K2[0].ad):'-'}</small></td></tr>`}).join('')}</tbody></table></div>`);
  $$('[data-kl]').forEach(t=>t.onclick=()=>git('kulupGor',t.dataset.kl))}
 $$('[data-ls]').forEach(b=>b.onclick=()=>{LIG_SEC=b.dataset.ls;vLig()})}
function vLigSL(){const t=tablo();const ben=G.menajer.kulup;const nB=G.beklenti;
 $('#ic').innerHTML=panel(`Süper Lig ${sezonAd()}`,`<div class="tw"><table class="tbl lig"><thead><tr><th>#</th><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>A</th><th>Y</th><th>Av</th><th>P</th><th>Form</th></tr></thead><tbody>
 ${t.map((x,i)=>`<tr class="${x.id===ben?'ilk':''} ${i<2?'sl':i<5?'uefa':i>=t.length-3?'dus':''}"><td>${i+1}</td><td>${klLink(x.id)}</td><td>${x.o}</td><td>${x.g}</td><td>${x.b}</td><td>${x.m}</td><td>${x.a}</td><td>${x.y}</td><td>${x.a-x.y}</td><td><b>${x.p}</b></td><td class="form">${x.form.slice(-5).map(f=>`<i class="f${f}">${f}</i>`).join('')}</td></tr>`).join('')}</tbody></table></div>
 <p class="mut">Yeşil: Şampiyonlar Ligi · Mavi: UEFA Kupası · Kırmızı: küme düşme</p>`)
 +panel('Gol krallığı',golKralligi())+(G.arsiv&&G.arsiv.length?panel('Geçmiş sezonlar',`<table class="tbl"><thead><tr><th>Sezon</th><th>Şampiyon</th><th>Kupa</th><th>Gol kralı</th><th>Siz</th></tr></thead>${G.arsiv.map(a=>`<tr><td>${a.sezon}</td><td>${esc(a.sampiyon)}</td><td>${esc(a.kupa)}</td><td>${esc(a.gol)}</td><td>${a.benim||'-'}</td></tr>`).join('')}</table>`):'')}
function golKralligi(){const L=Object.values(G.oy).filter(p=>p.k&&K(p.k)&&p.s.g>0).sort((a,b)=>b.s.g-a.s.g).slice(0,10);return L.length?`<table class="tbl">${L.map((p,i)=>`<tr><td>${i+1}</td><td>${oyLink(p)}</td><td>${esc(K(p.k).kisa)}</td><td><b>${p.s.g}</b></td></tr>`).join('')}</table>`:'<p class="mut">Henüz gol yok.</p>'}
let KUPA_SEK='sl';
function vKupa(){const tabs=`<div class="tabs">${[['sl','🏆 Şampiyonlar Ligi'],['uefa','UEFA Kupası'],['tk','Türkiye Kupası'],['sk','Süper Kupalar']].map(([k,n])=>`<button class="${k===KUPA_SEK?'on':''}" data-ks="${k}">${n}</button>`).join('')}</div>`;
 const bag=()=>{$$('[data-ks]').forEach(b=>b.onclick=()=>{KUPA_SEK=b.dataset.ks;vKupa()})};
 if(KUPA_SEK!=='tk'){vAvrupa(tabs);bag();return}
 const k=G.kupa;if(!k){$('#ic').innerHTML=tabs+panel('Türkiye Kupası','<p>Kupa yok.</p>');bag();return}
 $('#ic').innerHTML=tabs+panel('Türkiye Kupası '+sezonAd(),`${k.sampiyon?`<p class="c"><b>🏆 Şampiyon: ${esc(K(k.sampiyon).ad)}</b></p>`:''}
 ${k.esl.length?`<p><b>${Object.values(KUPA_HAFTA)[k.tur]}</b> (${Object.keys(KUPA_HAFTA)[k.tur]}. hafta)</p><table class="tbl">${k.esl.map(m=>`<tr><td class="sag">${klLink(m.e)}</td><td class="c">v</td><td>${klLink(m.d)}</td></tr>`).join('')}</table>`:''}
 ${k.sonuc.slice().reverse().map(r=>`<p><b>${r.tur}</b></p><table class="tbl">${r.esl.map(m=>`<tr><td class="sag">${klLink(m.e)}</td><td class="c"><b>${m.se}-${m.sd}</b>${m.pen?`<small> (p ${m.pen[0]}-${m.pen[1]})</small>`:''}</td><td>${klLink(m.d)}</td></tr>`).join('')}</table>`).join('')}`);bag()}
function vKulupGor(id){const k=K(id);if(!k)return;const L=kadro(id).filter(p=>!p.genc&&!(p.kiralik&&p.kiralik.from===id&&p.k!==id));const t=tablo();const s=t.findIndex(x=>x.id===id)+1;const tr=t.find(x=>x.id===id);
 const gucS=L.slice().sort((a,b)=>b.ca-a.ca);const sira=new Map(gucS.map((p,i)=>[p.id,i]));
 const E11=enIyi11(id,k.id===G.menajer.kulup?G.taktik.dizilis:'4-4-2');const ilkS=new Set(E11.ilk11),yedS=new Set(E11.yedek);const rol=p=>{const i=sira.get(p.id);if(p.sak)return ['🚑','Sakat'];if(ilkS.has(p.id)&&i<4)return ['⭐','Yıldız, kilit oyuncu'];if(ilkS.has(p.id))return ['🟢','İlk 11'];if(p.y<=21)return ['🌱','Genç yetenek'];if(yedS.has(p.id))return ['🔁','Rotasyon'];return ['🪑','Yedek']};
 const golcu=L.slice().sort((a,b)=>b.s.g-a.s.g||b.s.a-a.s.a)[0],asist=L.slice().sort((a,b)=>b.s.a-a.s.a||b.s.g-a.s.g)[0],yildizO=gucS[0];
 const puanli=L.filter(p=>p.s.m>=3).sort((a,b)=>b.s.r/b.s.m-a.s.r/a.s.m)[0];const kisi=(p,ek)=>p?`<a data-oy="${p.id}"><b>${esc(p.ad)}</b></a> <small class="mut">${MEVKI_AD[p.m]}, ${p.y}</small> — ${ek}`:'-';
 const sl=L.slice().sort((a,b)=>b.maas-a.maas);const toplamMaas=L.reduce((a,p)=>a+p.maas,0);
 const ozet=`<div class="kv">
  <p><span>⚽ En golcüsü</span><b>${golcu&&golcu.s.g?kisi(golcu,`${golcu.s.g} gol, ${golcu.s.a} asist (${golcu.s.m} maç)`):'Henüz gol yok'}</b></p>
  <p><span>🎯 En çok asist</span><b>${asist&&asist.s.a?kisi(asist,`${asist.s.a} asist, ${asist.s.g} gol`):'Henüz asist yok'}</b></p>
  <p><span>🌟 En iyi futbolcusu</span><b>${kisi(yildizO,bilinir(yildizO)?yildiz(yildizO.ca):'gözlemci raporu yok')}</b></p>
  ${puanli?`<p><span>📈 En formda</span><b>${kisi(puanli,`ort. ${ortPuan(puanli)}`)}</b></p>`:''}
  <p><span>💶 En yüksek maaş</span><b>${kisi(sl[0],para(sl[0].maas)+'/hafta')}</b></p>
  ${tr?`<p><span>📊 Ligde</span><b>${s}. sırada · ${tr.o} maç ${tr.g}G ${tr.b}B ${tr.m}M · ${tr.a}-${tr.y} · ${tr.p} puan${tr.form&&tr.form.length?' · Form: '+tr.form.slice(-5).join(''):''}</b></p>`:''}
  <p><span>Kadro</span><b>${L.length} oyuncu · yaş ort. ${(L.reduce((a,p)=>a+p.y,0)/L.length).toFixed(1)} · haftalık maaş ${para(toplamMaas)}</b></p></div>`;
 $('#ic').innerHTML=panel(esc(k.ad),`<p>${esc(k.sehir)} · ${esc(k.stad)} (${k.kap.toLocaleString('tr-TR')}) · ${k.lig===0?esc(k.ulke):'Lig sırası: '+(s||'-')} · İtibar ${yildiz(k.rep)}</p>
 <p class="mut">Bakiye ${para(k.bakiye)} · Borç ${para(k.borc)} · Transfer bütçesi ${para(k.tb)}</p>${G.ayar&&G.ayar.editor?'<button class="btn ghost" id="ked">Kulübü düzenle</button>':''}`,`<button class="mini" id="gb">‹ Geri</button>`)
 +panel('🔍 Rakip analizi',ozet)+(k.id!==G.menajer.kulup?panel('👔 Teknik heyeti',kulupEkibi(k).map(e=>`<div class="proje"><span><b>${esc(e.ad)}</b> ${uy(e.u)}${e.unlu?' ⭐':''}<br><small class="mut">${EKIP_ROL[e.rol].ad} · ${yildiz(e.yet*5)} · ${FELSEFE[ekipFelsefe(e)].ik} ${FELSEFE[ekipFelsefe(e)].ad}${G.felsefe&&ekipFelsefe(e)===G.felsefe?' ✅':''}</small></span>${G.menajer.kulup?`<button class="mini" data-tk="${e.id}">Teklif yap</button>`:''}</div>`).join('')||'<p class="mut">Bilgi yok.</p>'):'')
 +panel('Kadro — maaşa göre (yüksekten düşüğe)',`<div class="tw"><table class="tbl tik"><thead><tr><th>Oyuncu</th><th>Maaş</th><th>M/G/A</th><th>Güç</th></tr></thead><tbody>${sl.map(p=>{const r=rol(p);return `<tr data-p="${p.id}"><td>${esc(p.ad)} <small class="mut">${MEVKI_AD[p.m]} · ${p.y}</small><br><small>${r[0]} ${r[1]}</small></td><td><small>${para(p.maas)}</small></td><td><small>${p.s.m} / ${p.s.g} / ${p.s.a}</small></td><td><small>${bilinir(p)?yildiz(p.ca):'?'}</small></td></tr>`}).join('')}</tbody></table></div><p class="mut"><small>M/G/A: bu sezon maç / gol / asist</small></p>`);
 $$('[data-tk]').forEach(b=>b.onclick=()=>ekipTeklifModal(G.ekipHavuz.find(x=>x.id===b.dataset.tk),()=>vKulupGor(id)));$('#gb').onclick=geri;$$('tr[data-p]').forEach(tr=>tr.onclick=()=>git('oyuncu',+tr.dataset.p));$$('a[data-oy]').forEach(a=>a.onclick=()=>git('oyuncu',+a.dataset.oy));if($('#ked'))$('#ked').onclick=()=>kulupEditor(k)}
/* ---------- oyuncu ---------- */
function vOyuncu(id){const p=P(id);if(!p){$('#ic').innerHTML=panel('Oyuncu','<p>Bu oyuncu artık yok.</p>');return}const ben=G.menajer.kulup;const benim=p.k===ben;const bil=bilinir(p);const r=G.rapor[p.id];
 const grp=grupOf(p.m);const tek=grp==='K'?['ref','hav','bir','pas','tek']:['bit','pas','tek','kaf','mar','kap'];const zih=['kar','poz'];const fiz=['hiz','day'];
 const tablo3=`<div class="oz"><div><h4>${grp==='K'?'Kalecilik':'Teknik'}</h4>${tek.map(k=>`<p><span>${ATTR_AD[k]}</span>${ozGoster(p,k)}</p>`).join('')}</div><div><h4>Zihinsel</h4>${zih.map(k=>`<p><span>${ATTR_AD[k]}</span>${ozGoster(p,k)}</p>`).join('')}<h4>Fiziksel</h4>${fiz.map(k=>`<p><span>${ATTR_AD[k]}</span>${ozGoster(p,k)}</p>`).join('')}</div></div>`;
 const pot=benim?(p.genc||p.y<=23?altyapiTahmin(p):null):r?r.pa:null;
 let btn='';
 if(benim){const MS=mutsuzluk(p);if(MS.length||p.mor<12)btn+=`<div class="fplan" style="background:${p.mor<8?'#ffe1df':'#fff7d6'}"><b>${MORAL_YUZ(p.mor)} Moral: ${ruhHali(p).slice(2)}</b>${MS.length?`<div><small>Sebep: ${MS.map(x=>x.ad).join(' · ')}</small></div><div class="row">${MS.filter(x=>x.cz).map(x=>`<button class="mini" data-mc="${p.id}" data-mk="${x.k}">${x.cz}</button>`).join('')}</div>`:'<div><small>Belirgin bir sebep yok; konuşmak ya da galibiyetler moralini yükseltir.</small></div>'}</div>`;btn+=`<div class="fplan"><b>🎽 Forma planı</b><small> (otomatik kadro buna göre kurar)</small><div class="row">${[['','Normal'],['cok','⬆️ Düzenli'],['ara','🔁 Arada'],['az','⬇️ Az']].map(([k,n])=>`<button class="mini ${(p.sure||'')===k?'secili':''}" data-fp="${k}">${n}</button>`).join('')}</div></div><button class="btn" id="b_kon">💬 Oyuncuyla konuş</button><button class="btn ghost" id="b_yen">Sözleşme yenile</button><button class="btn ghost" id="b_lst">${G.liste[p.id]?'Transfer listesinden çıkar':'Transfer listesine koy'}</button>`;if(p.genc)btn+=`<button class="btn" id="b_ata">A takıma al</button>`;if(!p.kiralik)btn+=`<button class="btn ghost" id="b_kirg">✈️ Kiraya gönder</button><button class="btn ghost" id="b_satg">💰 İstediğim takıma sat</button>`;if(!p.kiralik)btn+=`<button class="btn ghost kirmizi" id="b_ser">Sözleşmeyi feshet</button>`}
 else if(p.kiralik&&p.kiralik.from===ben){btn+=`<p class="ok">✈️ Bizden kiralık. Bu sezon ${p.s.m-(p.kiralik.m0||0)} maç oynadı. Sezon sonunda otomatik dönecek.</p><button class="btn" id="b_geri">↩ Geri çağır</button>`}
 else if(ben&&!String(p.k).startsWith('YD:')||ben&&String(p.k).startsWith('YD:')){if(p.k===null)btn+=`<button class="btn" id="b_imz">Sözleşme teklif et (serbest)</button>`;else btn+=`<button class="btn" id="b_tek">Transfer teklifi yap</button>`;
  if(p.k&&p.y<=23&&!String(p.k).startsWith('YD')&&!ilkOnBes(p.k).includes(p.id))btn+=`<button class="btn ghost" id="b_kir">Kiralık iste</button>`;btn+=`<button class="btn ghost" id="b_goz">🔭 Gözlemci gönder, izlesin</button>`}btn+=`<button class="btn ghost" id="b_alt">🔎 Alternatiflerini bul</button>`;
 if(G.ayar&&G.ayar.editor)btn+=`<button class="btn ghost" id="b_ed">✎ Düzenle</button>`;
 $('#ic').innerHTML=panel(esc(p.ad),`<div class="oyb"><div><b>${MEVKI_AD[p.m]}</b> · ${p.y} yaş · ${uy(p.u)}</div><div>${p.k&&K(p.k)?klLink(p.k):esc(kulupAd(p))} ${rozet(p)}</div></div>${p.anlasti&&p.anlasti===G.menajer.kulup?`<div class="kcevap">✍ <b>Ön anlaşma tamam.</b> ${pencereKadar()} kulübünde oynayacak, ${sonrakiPencere()} transfer dönemi açılınca takımımıza katılacak. <button class="mini kirmizi" id="b_oai">Anlaşmayı iptal et</button></div>`:''}${teknikRapor(p,pot,bil)}
 <div class="kv"><p><span>Değer</span><b>${para(deger(p))}</b></p><p><span>Maaş</span><b>${para(p.maas)}/hafta</b></p><p><span>Sözleşme</span><b>${p.sz} yazı</b></p><p><span>Kondisyon</span><b>${p.kond}%</b></p><p><span>Moral</span><b>${p.mor>=15?'Çok iyi':p.mor>=11?'İyi':p.mor>=7?'Normal':'Kötü'}</b></p><p><span>Güç</span><b>${bil?yildiz(p.ca):'?'}</b></p>${pot!=null?`<p><span>Potansiyel</span><b>${yildiz(pot)}</b></p>`:''}</div>
 ${tablo3}${!bil?'<p class="mut">Özellikler tahmini aralıktır. Kesin bilgi için gözlemci gönderin.</p>':''}${r&&!benim?`<p class="mut">Rapor: ${esc(r.g)} (${r.yil} · ${r.hafta}. hafta)</p>`:''}
 <div class="kv"><p><span>Bu sezon</span><b>${p.s.m} maç · ${p.s.g} gol · ${p.s.a} asist · ort ${ortPuan(p)}</b></p>${p.g02!=null&&G.yil===2002?`<p><span>2002/03 (gerçek)</span><b>${p.mp02} maç · ${p.g02} gol</b></p>`:''}</div>
 ${(p.gecmis||[]).length?`<table class="tbl"><thead><tr><th>Sezon</th><th>Kulüp</th><th>M</th><th>G</th><th>Ort</th></tr></thead>${p.gecmis.map(x=>`<tr><td>${x.sezon}</td><td>${x.k}</td><td>${x.m}</td><td>${x.g}</td><td>${x.r}</td></tr>`).join('')}</table>`:''}
 <div class="btns">${btn}</div>`,`<button class="mini" id="gb">‹ Geri</button>`);
 $('#gb').onclick=geri;const on=(i,f)=>{const e=$('#'+i);if(e)e.onclick=f};
 on('b_geri',()=>{toast(geriCagir(p),3500);vOyuncu(id)});$$('[data-mc]').forEach(b=>b.onclick=()=>{if(b.dataset.mk==='sozlesme'){sozlesmeModal(p,0,{yenile:true});return}toast(mutsuzlukCoz(p,b.dataset.mk),3500);vOyuncu(id)});on('b_kirg',()=>gonderModal(p,'kira'));on('b_satg',()=>gonderModal(p,'sat'));
 on('b_yen',()=>sozlesmeModal(p,0,{yenile:true}));on('b_kon',()=>konusModal(p));$$('[data-fp]').forEach(b=>b.onclick=()=>{toast(formaPlani(p,b.dataset.fp||null,false),3500);vOyuncu(id)});on('b_lst',()=>{if(G.liste[p.id])delete G.liste[p.id];else G.liste[p.id]=1;vOyuncu(id)});
 on('b_ata',()=>{delete p.genc;p.maas=Math.max(p.maas,500);toast('A takıma alındı');vOyuncu(id)});
 on('b_ser',()=>{const kal=Math.max(0,p.sz-(G.yil+1));const m=modal(`<h3>${esc(p.ad)}</h3><p>Sözleşmesi feshedilecek. Tazminat: <b>${para(Math.round(p.maas*52*kal*.5))}</b></p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn kirmizi" id="ev">Feshet</button></div>`);$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{serbestBirak(p);kapatModal();git('kadro',null,false)}});
 on('b_tek',()=>teklifModal(p));on('b_imz',()=>{if(!oyuncuIstiyorMu(p))return toast(`${p.ad} kulübünüzle ilgilenmiyor.`);sozlesmeModal(p,0,{})});
 on('b_kir',()=>{if(!oyuncuIstiyorMu(p))return toast('Oyuncu gelmek istemiyor');const pay=G.hile.torpil?.5:.75;const m=modal(`<h3>Kiralık: ${esc(p.ad)}</h3><p>${esc(K(p.k).ad)} oyuncuyu sezon sonuna kadar kiralamayı kabul ediyor. Maaşının %${pay*100}'ını (${para(p.maas*pay)}/hafta) siz ödersiniz.</p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev">Kirala</button></div>`);$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{kiralikYap(p,pay);kapatModal();kaydet();vOyuncu(id)}});
 on('b_alt',()=>alternatifModal(p));on('b_oai',()=>{onAnlasmaIptal(p);toast('Ön anlaşma iptal edildi.');vOyuncu(id)});on('b_goz',()=>{const bos=G.gozlemci.slice().sort((x,y)=>y.yet-x.yet).find(g=>!g.gorev);if(!G.gozlemci.length)return toast('Önce Gözlemci ekranından gözlemci işe alın');if(!bos)return toast('Boşta gözlemci yok');bos.gorev={tip:'oyuncu',id:p.id,kalan:1};toast(`${bos.ad} oyuncuyu izlemeye gitti (1 hafta)`)});
 on('b_ed',()=>oyuncuEditor(p))}
function altyapiTahmin(p){const h=G.rapor[p.id];if(h)return h.pa;const k=benimKulup();const hata=(20-(k.altyapi||10))/2;const v=clamp(Math.round(p.pa+rf(-hata,hata)),30,95);G.rapor[p.id]={pa:v,g:'Altyapı hocası',yet:k.altyapi,hafta:G.hafta,yil:G.yil};return v}
/* ---------- transfer pazarlıkları ---------- */
function teklifModal(p){if(p.anlasti)return toast(`${p.ad} ile zaten anlaştınız, ${sonrakiPencere()} gelecek.`);const kapali=!pencereAcik()&&!G.hile.torpil;if(!oyuncuIstiyorMu(p))return toast(`${p.ad} kulübünüzle ilgilenmiyor.`);
 const d=deger(p);const m=modal(`<h3>Teklif: ${esc(p.ad)}</h3><table class="tbl"><tr><td>Kulübü</td><td><b>${esc(kulupAd(p))}</b></td></tr><tr><td>Piyasa değeri</td><td><b>${para(d)}</b></td></tr><tr><td>Transfer bütçeniz</td><td><b>${para(tbGoster())}</b></td></tr></table>
 ${kapali?`<p class="kcevap">📅 Transfer dönemi kapalı. Şimdi anlaşabilirsiniz; oyuncu ${pencereKadar()} kulübünde oynar, transfer dönemi açılınca size katılır.</p>`:''}<label>Teklif ettiğiniz bonservis (€)${paraInp('uc',d)}</label><div class="chips">${[.8,1,1.2,1.5].map(f=>`<button class="chip" data-f="${f}">%${f*100}</button>`).join('')}</div>
 <p id="cv" class="mut"></p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="gn">Teklif gönder</button></div>`);
 $$('.chip').forEach(b=>b.onclick=()=>{paraYaz('uc',Math.round(d*b.dataset.f/5000)*5000)});$('#vz').onclick=kapatModal;
 $('#gn').onclick=()=>{const u=paraOku('uc');if(u>tbGoster())return $('#cv').textContent='Transfer bütçeniz yetmiyor.';const c=teklifDegerlendir(p,u);
  if(c.d==='kabul'){kapatModal();toast(`${kulupAd(p)} teklifi kabul etti. Şimdi oyuncuyla anlaşın.`);sozlesmeModal(p,u,{})}
  else if(c.d==='karsi'){$('#cv').innerHTML=`${esc(c.m)} <button class="mini" id="ks">${para(c.ask)} öde</button>`;$('#ks').onclick=()=>{if(c.ask>tbGoster())return toast('Bütçe yetmiyor');kapatModal();sozlesmeModal(p,c.ask,{})}}
  else $('#cv').textContent=c.m}}
function sozlesmeModal(p,ucret,o){const talep=maasTalep(p);const yil=yilTalep(p);let hak=3;
 const m=modal(`<h3>${o.yenile?'Sözleşme yenileme':'Sözleşme görüşmesi'}: ${esc(p.ad)}</h3><table class="tbl">${ucret?`<tr><td>Ödenecek bonservis</td><td><b>${para(ucret)}</b></td></tr>`:''}<tr><td>Oyuncunun istediği maaş</td><td><b>${para(talep)} / hafta</b> (yılda ${para(talep*52)})</td></tr><tr><td>İstediği süre</td><td><b>${yil} yıl</b></td></tr></table>
 <label>Önerdiğiniz haftalık maaş (€)${paraInp('ms',talep)}</label><label>Süre (yıl)<select id="yl" class="inp">${[1,2,3,4,5].map(y=>`<option${y===yil?' selected':''}>${y}</option>`).join('')}</select></label>
 <p class="mut">Maaş toplamı: ${para(maasToplam(G.menajer.kulup))} / bütçe ${G.hile.para?'∞':para(benimKulup().mb)}</p><p id="sc" class="mut"></p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="gn">Teklif et</button></div>`);
 $('#vz').onclick=kapatModal;
 $('#gn').onclick=()=>{const ms=paraOku('ms'),yl=+$('#yl').value;const fark=ms-(o.yenile?p.maas:0);
  if(!G.hile.para&&maasToplam(G.menajer.kulup)+fark>benimKulup().mb)return $('#sc').textContent='Maaş bütçesini aşıyorsunuz. Yönetimden maaş bütçesi isteyin ya da oyuncu satın.';
  const s=sozlesmeDene(p,ms,yl,talep);if(s==='kabul'){kapatModal();if(o.yenile){p.maas=ms;p.sz=G.yil+1+yl;p.mor=clamp(p.mor+2,1,20);toast('Sözleşme yenilendi');kaydet();vOyuncu(p.id)}else if(!pencereAcik()&&!G.hile.torpil&&p.k!==G.menajer.kulup){onAnlasma(p,ucret,ms,yl);toast(`✍ ${p.ad} ile anlaştınız! ${sonrakiPencere()[0].toLocaleUpperCase('tr')+sonrakiPencere().slice(1)} transfer dönemi açılınca gelecek.`,4500);git('oyuncu',p.id,false)}else{transferYap(p,ucret,ms,yl);kaydet();git('oyuncu',p.id,false)}return}
  hak--;if(s==='kizdi'||hak<=0){kapatModal();toast(`${p.ad} görüşmeleri kesti.`);return}$('#sc').textContent=`Oyuncu kabul etmedi. ${hak} deneme hakkınız kaldı.`}}
/* ---------- transfer ekranı ---------- */
let TF={sek:'ara',grp:'',yas:40,deg:0,bil:false,q:'',kl:''};
function vTransfer(){const ac=pencereAcik();const sek=TF.sek;
 const tabs=`<div class="tabs">${[['ara','Oyuncu ara'],['avrupa','Avrupa kulüpleri'],['serbest','Serbest'],['liste','Listem'],['teklif','Teklifler'],['haber','Haberler']].map(([k,n])=>`<button class="${k===sek?'on':''}" data-t="${k}">${n}</button>`).join('')}</div>`;
 let ic='';
 if(sek==='ara'||sek==='serbest'){let L=Object.values(G.oy).filter(p=>p.k!==G.menajer.kulup&&!p.genc&&(sek==='serbest'?p.k===null:(p.k&&(K(p.k)||(String(p.k).startsWith('YD')&&G.bilinen[p.id])))));
  if(TF.grp)L=L.filter(p=>grupOf(p.m)===TF.grp);const yab=p=>p.k==='YD:AVT'||(K(p.k)&&K(p.k).lig===0);if(TF.kl==='TR')L=L.filter(p=>K(p.k)&&K(p.k).lig!==0);else if(TF.kl==='YAB')L=L.filter(yab);else if(TF.kl==='TURK')L=L.filter(p=>p.u==='TUR');else if(TF.kl==='TURKYD')L=L.filter(p=>p.u==='TUR'&&yab(p));L=L.filter(p=>p.y<=TF.yas);if(TF.deg)L=L.filter(p=>deger(p)<=TF.deg);if(TF.bil)L=L.filter(p=>G.bilinen[p.id]);if(TF.q)L=L.filter(p=>p.ad.toLocaleLowerCase('tr').includes(TF.q.toLocaleLowerCase('tr')));
  L.sort((a,b)=>(G.bilinen[b.id]?b.ca:deger(b)/1e5)-(G.bilinen[a.id]?a.ca:deger(a)/1e5)||deger(b)-deger(a));
  ic=`<div class="filtre"><input id="q" class="inp" placeholder="İsim ara" value="${esc(TF.q)}"><select id="fg" class="inp"><option value="">Tüm mevkiler</option>${[['K','Kaleci'],['D','Defans'],['M','Orta saha'],['F','Forvet']].map(([v,n])=>`<option value="${v}"${TF.grp===v?' selected':''}>${n}</option>`).join('')}</select>
  <select id="fy" class="inp">${[40,30,25,21,19].map(y=>`<option value="${y}"${TF.yas===y?' selected':''}>${y===40?'Her yaş':y+' yaş ve altı'}</option>`).join('')}</select><select id="fd" class="inp">${[[0,'Her değer'],[5e5,'500.000 € altı'],[1e6,'1 milyon € altı'],[3e6,'3 milyon € altı']].map(([v,n])=>`<option value="${v}"${TF.deg==v?' selected':''}>${n}</option>`).join('')}</select>
  <select id="fk" class="inp">${[['','Tüm kulüpler'],['TR','Türkiye ligleri'],['YAB','Yabancı kulüpler'],['TURK','Sadece Türk oyuncular'],['TURKYD','Yurt dışındaki Türkler']].map(([v,n])=>`<option value="${v}"${TF.kl===v?' selected':''}>${n}</option>`).join('')}</select><label class="chk"><input type="checkbox" id="fb"${TF.bil?' checked':''}> Sadece gözlenenler</label></div>
  <div class="tw"><table class="tbl tik"><thead><tr><th>Mev</th><th>Oyuncu</th><th>Yaş</th><th>Kulüp</th><th>Güç</th><th>Pot.</th><th>Değer</th></tr></thead><tbody>${L.slice(0,120).map(p=>`<tr data-p="${p.id}"><td>${MEVKI_AD[p.m]}</td><td>${esc(p.ad)} <small class="mut">${uy(p.u)}</small></td><td>${p.y}</td><td><small>${esc(kulupAd(p))}</small></td><td>${G.bilinen[p.id]?yildiz(p.ca):'?'}</td><td>${G.rapor[p.id]?yildiz(G.rapor[p.id].pa):'?'}</td><td>${para(deger(p))}</td></tr>`).join('')}</tbody></table></div><p class="mut">${L.length} oyuncu${L.length>120?' (ilk 120)':''}. Yabancı oyuncular gözlemci raporu gelince listeye düşer.</p>`}
 if(sek==='liste'){const L=kadro(G.menajer.kulup).filter(p=>G.liste[p.id]);ic=L.length?`<table class="tbl tik">${L.map(p=>`<tr data-p="${p.id}"><td>${MEVKI_AD[p.m]}</td><td>${esc(p.ad)}</td><td>${para(deger(p))}</td></tr>`).join('')}</table>`:'<p>Transfer listenizde oyuncu yok. Oyuncu ekranından listeye koyabilirsiniz.</p>'}
 if(sek==='teklif'){ic=G.teklif.length?G.teklif.map(t=>{const p=P(t.p);return `<p>${esc(K(t.a).ad)} → ${oyLink(p)}: <b>${para(t.u)}</b> <button class="mini" data-gt="${t.id}">Aç</button></p>`}).join(''):'<p>Bekleyen teklif yok.</p>'}
 if(sek==='avrupa')ic=`<p class="mut">Büyük Avrupa kulüpleri ligde oynamaz; oyuncularını transfer edebilirsiniz. Kulübe dokunup kadrosunu görün.</p><table class="tbl tik">${G.kulupler.filter(k=>k.lig===0).sort((a,b)=>b.rep-a.rep).map(k=>`<tr data-kl="${k.id}"><td><span class="renk" style="background:${k.r1};border-color:${k.r2}"></span>${esc(k.ad)}</td><td>${esc(k.ulke)}</td><td>${yildiz(k.rep)}</td></tr>`).join('')}</table>`;
 if(sek==='haber')ic=(G.haber||[]).map(h=>`<p class="haber"><small class="mut">${h.t}</small> ${haberLink(h.m)}</p>`).join('')||'<p>Haber yok.</p>';
 $('#ic').innerHTML=panel('Transfer',`<p class="${ac?'ok':'uyari'}">${ac?'Transfer dönemi AÇIK':'Transfer dönemi kapalı — hazırlık, 1-3. ve 17-20. haftalarda açılır (serbest oyuncular hariç).'} · Bütçe: <b>${para(tbGoster())}</b></p>${tabs}${ic}`);
 $$('.tabs button').forEach(b=>b.onclick=()=>{TF.sek=b.dataset.t;vTransfer()});$$('tr[data-p]').forEach(tr=>tr.onclick=()=>git('oyuncu',+tr.dataset.p));
 const ch=(i,f)=>{const e=$('#'+i);if(e)e.onchange=f};ch('fg',e=>{TF.grp=e.target.value;vTransfer()});ch('fy',e=>{TF.yas=+e.target.value;vTransfer()});ch('fd',e=>{TF.deg=+e.target.value;vTransfer()});ch('fb',e=>{TF.bil=e.target.checked;vTransfer()});ch('fk',e=>{TF.kl=e.target.value;vTransfer()});$$('[data-kl]').forEach(b=>b.onclick=()=>git('kulupGor',b.dataset.kl));ch('q',e=>{TF.q=e.target.value;vTransfer()});
 $$('[data-gt]').forEach(b=>b.onclick=()=>{const m=G.gelen.find(x=>x.veri&&x.veri.tid===b.dataset.gt);if(m)git('gelen',m.id)});baglaOyuncuLinkleri()}
/* ---------- gözlemci ---------- */
function vGozlemci(){const L=G.gozlemci;
 $('#ic').innerHTML=panel('Gözlemcilerim',L.length?L.map(g=>`<div class="kart"><b>${esc(g.ad)}</b> · Yetenek ${yildiz(g.yet*5)} · Uzmanlık: ${BOLGE[g.uzman].ad} · ${para(g.maas)}/hafta<br>
  ${g.gorev?`<span class="ok">Görevde: ${g.gorev.tip==='oyuncu'?'oyuncu izliyor ('+esc(P(g.gorev.id)?.ad||'')+')':g.gorev.tip==='poz'?'🎯 '+arastirmaAd(g.gorev)+' arıyor ('+g.gorev.kalan+' hafta kaldı)':BOLGE[g.gorev.bolge].ad+' ('+g.gorev.kalan+' hafta kaldı)'}</span>`:`<span class="mut">Boşta</span>`}
  <div class="row">${Object.entries(BOLGE).map(([k,b])=>`<button class="chip" data-g="${g.id}" data-b="${k}">${b.ad}</button>`).join('')}</div><div class="row"><button class="mini" data-ara="${g.id}">🎯 Mevkiye göre oyuncu ara</button><button class="mini kirmizi" data-kov="${g.id}">İşten çıkar</button></div></div>`).join(''):'<p>Henüz gözlemciniz yok. Aşağıdan ya da Teknik Ekip ekranından dünyaca ünlü gözlemcileri işe alın (en fazla 6).</p>')
 +panel('Gözlemci adayları',G.adaylar.map(a=>`<p>${esc(a.ad)} · ${yildiz(a.yet*5)} · ${BOLGE[a.uzman].ad} · ${para(a.maas)}/hafta <button class="mini" data-al="${a.id}">İşe al</button></p>`).join('')||'<p class="mut">Aday yok.</p>')
 +panel('Gözlem raporları',raporListe());
 $$('[data-al]').forEach(b=>b.onclick=()=>{if(G.gozlemci.length>=6)return toast('En fazla 6 gözlemci');const a=G.adaylar.find(x=>x.id===b.dataset.al);G.adaylar=G.adaylar.filter(x=>x!==a);G.gozlemci.push(Object.assign(a,{gorev:null}));toast(a.ad+' işe alındı');vGozlemci()});
 $$('[data-kov]').forEach(b=>b.onclick=()=>{G.gozlemci=G.gozlemci.filter(x=>x.id!==b.dataset.kov);vGozlemci()});$$('[data-ara]').forEach(b=>b.onclick=()=>aramaModal(G.gozlemci.find(x=>x.id===b.dataset.ara)));
 $$('[data-b]').forEach(b=>b.onclick=()=>{const g=G.gozlemci.find(x=>x.id===b.dataset.g);g.gorev={tip:'bolge',bolge:b.dataset.b,kalan:4};toast(`${g.ad} ${BOLGE[b.dataset.b].ad} bölgesine gönderildi (4 hafta). Her hafta rapor gelecek.`);vGozlemci()});
 $$('tr[data-p]').forEach(tr=>tr.onclick=()=>git('oyuncu',+tr.dataset.p))}
function raporListe(){const L=Object.keys(G.rapor).map(Number).map(P).filter(p=>p&&p.k!==G.menajer.kulup).sort((a,b)=>G.rapor[b.id].pa-G.rapor[a.id].pa).slice(0,60);
 return L.length?`<div class="tw"><table class="tbl tik"><thead><tr><th>Oyuncu</th><th>Yaş</th><th>Kulüp</th><th>Güç</th><th>Pot.</th><th>Değer</th></tr></thead>${L.map(p=>`<tr data-p="${p.id}"><td>${MEVKI_AD[p.m]} ${esc(p.ad)}</td><td>${p.y}</td><td><small>${esc(kulupAd(p))}</small></td><td>${yildiz(p.ca)}</td><td>${yildiz(G.rapor[p.id].pa)}</td><td>${para(deger(p))}</td></tr>`).join('')}</table></div>`:'<p class="mut">Henüz rapor yok.</p>'}
/* ---------- altyapı ---------- */
function vAltyapi(){const k=benimKulup();const L=kadro(k.id).filter(p=>p.genc||p.y<=19).sort((a,b)=>altyapiTahmin(b)-altyapiTahmin(a));
 $('#ic').innerHTML=panel('Altyapı',`<p>Altyapı tesisi: ${yildiz(k.altyapi*5)} · Antrenman tesisi: ${yildiz(k.tesis*5)}</p>
 <div class="tw"><table class="tbl tik"><thead><tr><th>Mev</th><th>Oyuncu</th><th>Yaş</th><th>Güç</th><th>Potansiyel</th></tr></thead>${L.map(p=>{const d=degerlendir(p);return `<tr data-p="${p.id}"><td>${MEVKI_AD[p.m]}</td><td>${esc(p.ad)} ${rozet(p)}<br><small style="color:${d.renk}">${d.ik} ${esc(d.kisa)}</small></td><td>${p.y}</td><td>${yildiz(p.ca)}</td><td>${yildiz(d.pa)}<br><small class="mut">${d.gelecek[0]}</small></td></tr>`}).join('')}</table></div>
 <p class="mut">Her yaz altyapıdan yeni gençler gelir. Altyapı seviyesi ne kadar yüksekse yetenekli genç çıkma ihtimali o kadar artar. Gençler oynadıkça daha hızlı gelişir. Her gencin altında teknik heyetin görüşü yazar; potansiyel yıldızları genel futbol seviyesidir, bizim kadromuza göre yorum heyet görüşündedir.</p>
 <div class="row"><button class="btn ghost" id="ya">Altyapıya yatırım (${para(1.5e6)})</button><button class="btn ghost" id="yt">Tesis yatırımı (${para(2e6)})</button></div>`);
 $$('tr[data-p]').forEach(tr=>tr.onclick=()=>git('oyuncu',+tr.dataset.p));
 $('#ya').onclick=()=>yatirim('altyapi',1.5e6);$('#yt').onclick=()=>yatirim('tesis',2e6)}
function yatirim(alan,bedel){const k=benimKulup();if(k[alan]>=20)return toast('Zaten en üst seviyede');if(!G.hile.para&&k.bakiye<bedel)return toast('Yönetim: kasada yeterli para yok');if(!G.hile.para)k.bakiye-=bedel;k[alan]++;toast('Yönetim yatırımı onayladı');kaydet();ciz()}
/* ---------- finans / kulüp / kariyer ---------- */
function vFinans(){const k=benimKulup();const mt=maasToplam(k.id);
 $('#ic').innerHTML=panel('Finans',`${G.hile.para?'<p class="ok">💰 Sınırsız para açık</p>':''}<div class="kv"><p><span>Kasa (bakiye)</span><b>${para(k.bakiye)}</b></p><p><span>Borç</span><b>${para(k.borc)}</b></p><p><span>Transfer bütçesi</span><b>${para(tbGoster())}</b></p><p><span>Maaşlar</span><b>${para(mt)}/hafta (bütçe ${G.hile.para?'∞':para(k.mb)})</b></p></div>
 <h4>Son hafta</h4><div class="kv"><p><span>Gişe</span><b>${para(k.hGise||0)}</b></p><p><span>Toplam gelir</span><b>${para(k.hGelir||0)}</b></p><p><span>Toplam gider</span><b>${para(k.hGider||0)}</b></p></div>
 <h4>Yönetimden iste</h4><div class="row"><button class="btn ghost" id="f1">Transfer bütçesi artır</button><button class="btn ghost" id="f2">Maaş bütçesi artır</button><button class="btn ghost" id="f3">Borç öde (1 M€)</button></div>`);
 $('#f1').onclick=()=>{if(G.hile.para)return toast('Zaten sınırsız');if(k.bakiye>2e6||G.hile.torpil){const ek=Math.round((G.hile.torpil?3e6:k.bakiye*.3)/1e5)*1e5;k.tb+=ek;toast('Yönetim onayladı: +'+para(ek));kaydet();vFinans()}else toast('Yönetim: kasada para yok')};
 $('#f2').onclick=()=>{if(G.hile.para)return toast('Zaten sınırsız');if(k.bakiye>1e6||G.hile.torpil){k.mb=Math.round(k.mb*1.15);toast('Maaş bütçesi artırıldı');kaydet();vFinans()}else toast('Yönetim: şu an mümkün değil')};
 $('#f3').onclick=()=>{if(k.borc<=0)return toast('Borç yok');if(!G.hile.para&&k.bakiye<1e6)return toast('Kasada yeterli para yok');if(!G.hile.para)k.bakiye-=1e6;k.borc=Math.max(0,k.borc-1e6);toast('Borç ödendi');kaydet();vFinans()}}
function vKulup(){const k=benimKulup();if(!k)return $('#ic').innerHTML=panel('Kulüp','<p>Görevsizsiniz.</p>');const g=G.menajer.guven;
 $('#ic').innerHTML=panel(esc(k.ad),`<div class="kv"><p><span>Şehir</span><b>${esc(k.sehir)}</b></p><p><span>Stadyum</span><b>${esc(k.stad)} (${k.kap.toLocaleString('tr-TR')})</b></p><p><span>İtibar</span><b>${yildiz(k.rep)}</b></p><p><span>Taraftar</span><b>${yildiz(k.taraftar*5)}</b></p><p><span>Sezon hedefi</span><b>${G.beklenti[k.id].ad}</b></p></div>
 <h4>Yönetimin size güveni</h4><div class="bar"><i style="width:${g}%;background:${g>60?'#2e9e6b':g>30?'#e8a33d':'#d9534f'}"></i></div><p class="mut">${G.hile.torpil?'Torpil açık: yönetim sizi kovmaz.':g>60?'Yönetim çok memnun.':g>30?'Yönetim idare ediyor.':'Yönetim tedirgin!'}</p>${G.ayar&&G.ayar.editor?'<button class="btn ghost" id="ked">Kulübü düzenle</button>':''}`);
 if($('#ked'))$('#ked').onclick=()=>kulupEditor(k);
 const Y=yonetimKurulu();const IL=insaatlar(k);const hk=ins=>Math.max(0,ins.bitis-haftaNo());
 $('#ic').insertAdjacentHTML('beforeend',panel('🏟 Stadyum ve tesisler',`<div class="kv"><p><span>Kapasite</span><b>${k.kap.toLocaleString('tr-TR')}</b></p><p><span>VIP loca</span><b>${k.loca?k.loca+' kat':'Yok'}</b></p><p><span>Antrenman tesisi</span><b>${yildiz(k.tesis*5)}</b></p><p><span>Altyapı</span><b>${yildiz(k.altyapi*5)}</b></p><p><span>Kasa</span><b>${para(k.bakiye)}</b></p></div>
  ${k.saglik?`<p><span>Sağlık merkezi</span><b>${k.saglik} seviye</b></p>`:''}${k.magaza?`<p><span>Mağaza</span><b>${k.magaza} şube</b></p>`:''}${k.cim?`<p><span>Isıtmalı zemin</span><b>Var</b></p>`:''}
  ${IL.map(ins=>`<div class="proje" style="display:block"><p class="ok" style="margin:0">🏗 <b>${esc(ins.ad)}</b> — ${hk(ins)} hafta kaldı</p><div class="bar"><i style="width:${Math.round(100*(1-hk(ins)/ins.h))}%;background:#2e9e6b"></i></div><div class="row" style="gap:6px;flex-wrap:wrap">${hk(ins)>1?`<button class="mini" data-hz="${ins.pid}" data-mod="yari">⚡ Yarıya indir (${G.hile.para?'bedava':para(hizMaliyet(ins,'yari'))})</button>`:''}${hk(ins)>0?`<button class="mini" data-hz="${ins.pid}" data-mod="bitir">🚀 Hemen bitir (${G.hile.para?'bedava':para(hizMaliyet(ins,'bitir'))})</button>`:''}</div></div>`).join('')}
  <p class="mut">İstediğin kadar projeyi aynı anda başlatabilirsin. Hızlandırmak tamamen senin elinde.</p>${STAD_PROJE.map(p=>{const dv=IL.some(x=>x.pid===p.id);return `<div class="proje"><span><b>${esc(p.ad)}</b><br><small class="mut">${para(p.m)} · ${p.h} hafta</small></span>${dv?'<small class="ok">Yapılıyor</small>':`<button class="mini" data-pj="${p.id}">Başlat</button>`}</div>`}).join('')}}`)
 +panel('🏛 Yönetim kurulu',`<p class="mut">Yöneticileri övebilir, basında eleştirebilir ya da başkandan görevden alınmalarını isteyebilirsiniz. Başkanla aranız ve yönetimin size güveni sonucu belirler. İstediğin zaman, istediğin kadar görüşebilirsin.</p><button class="btn" id="bkon" style="width:100%;margin-bottom:8px">💬 Başkanla görüş</button>${Y.map((y,i)=>`<div class="yk"><div><b>${esc(y.ad)}</b> <small class="mut">${esc(y.g)}</small><div class="bar ince"><i style="width:${y.iliski}%;background:${y.iliski>60?'#2e9e6b':y.iliski>35?'#e8a33d':'#d9534f'}"></i></div><small class="mut">Sizinle ilişkisi: ${y.iliski>60?'İyi':y.iliski>35?'Normal':'Kötü'}</small></div>
  <div class="ykb"><button class="mini" data-yk="${i}" data-ne="ovgu">👏 Öv</button><button class="mini" data-yk="${i}" data-ne="elestir">🗯 Eleştir</button>${i>0?`<button class="mini kirmizi" data-yk="${i}" data-ne="gonder">🚪 Görevden aldır</button>`:''}</div></div>`).join('')}`));
 $('#bkon').onclick=baskanModal;$$('[data-pj]').forEach(b=>b.onclick=()=>{const r=insaatBaslat(b.dataset.pj);toast(r.m,4000);if(r.ok)vKulup()});$$('[data-hz]').forEach(b=>b.onclick=()=>{toast(insaatHizlandir(b.dataset.hz,b.dataset.mod),4000);vKulup()});
 $$('[data-yk]').forEach(b=>b.onclick=()=>{const i=+b.dataset.yk,ne=b.dataset.ne;const y=Y[i];
  const onay=ne==='gonder'?`Başkan ${Y[0].ad}'a gidip ${y.g.toLocaleLowerCase('tr')} ${y.ad}'ın görevden alınmasını isteyeceksiniz. Reddederse güveni düşer.`:ne==='elestir'?`${y.ad}'ı basın önünde eleştireceksiniz.${i===0?' Başkanı eleştirmek çok riskli!':''}`:`${y.ad}'ı öveceksiniz.`;
  const m=modal(`<h3>${esc(y.g)}: ${esc(y.ad)}</h3><p>${esc(ekDuzelt(onay))}</p><p id="ykc" class="kcevap"></p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev">Evet</button></div>`);
  $('#vz').onclick=kapatModal;$('#ev').onclick=()=>{$('#ykc').textContent=yoneticiyeTavir(i,ne);$('#ev').remove();$('#vz').textContent='Kapat';$('#vz').onclick=()=>{kapatModal();vKulup()}}})}
function vKariyer(){const m=G.menajer;
 $('#ic').innerHTML=panel('Menajer: '+esc(m.ad),`<div class="kv"><p><span>İtibar</span><b>${yildiz(m.itibar)}</b></p><p><span>Kupalar</span><b>${m.kupalar.length?m.kupalar.map(esc).join(', '):'-'}</b></p></div>
 ${m.gecmis.length?`<table class="tbl"><thead><tr><th>Sezon</th><th>Kulüp</th><th>Sonuç</th></tr></thead>${m.gecmis.map(x=>`<tr><td>${x.yil}</td><td>${esc(x.kulup)}</td><td>${esc(String(x.sira))}</td></tr>`).join('')}</table>`:''}
 ${m.teklifler.length?`<h4>İş teklifleri</h4>${m.teklifler.map(id=>`<p>${esc(K(id).ad)} <button class="mini" data-ka="${id}">Kabul et</button></p>`).join('')}`:''}
 ${m.kulup?'<button class="btn ghost kirmizi" id="ist">İstifa et</button>':''}`)
 +panel('Kulüplere başvur',`<table class="tbl">${ligKulupleri().filter(k=>k.id!==m.kulup).sort((a,b)=>b.rep-a.rep).map(k=>`<tr><td>${esc(k.ad)}</td><td>${yildiz(k.rep)}</td><td><button class="mini" data-bv="${k.id}">Başvur</button></td></tr>`).join('')}</table><p class="mut">Başvurunun kabulü itibarınıza bağlıdır${G.hile.torpil?' (torpil açık: her başvuru kabul edilir)':''}.</p>`);
 $$('[data-ka]').forEach(b=>b.onclick=()=>{kulupDegistir(b.dataset.ka);kaydet();git('gelen',null,false)});
 $$('[data-bv]').forEach(b=>b.onclick=()=>{if(basvur(b.dataset.bv)){kaydet();toast('Başvurunuz kabul edildi!');git('gelen',null,false)}else toast('Kulüp daha tecrübeli bir isim arıyor.')});
 if($('#ist'))$('#ist').onclick=()=>{const md=modal('<h3>İstifa</h3><p>Gerçekten istifa etmek istiyor musunuz?</p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn kirmizi" id="ev">İstifa et</button></div>');$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{kapatModal();const k=benimKulup();G.menajer.gecmis.push({yil:sezonAd(),kulup:k.ad,sira:'İstifa'});G.menajer.kulup=null;kaydet();ciz()}}}
/* ---------- ayarlar & editör ---------- */
function vAyar(){G.ayar=G.ayar||{};
 $('#ic').innerHTML=panel('Ayarlar',`<label class="chk"><input type="checkbox" id="a1"${G.hile.para?' checked':''}> <span><b>Sınırsız para</b> (hile)</span></label>
 <label class="chk"><input type="checkbox" id="a2"${G.hile.torpil?' checked':''}> <span><b>Torpil</b>: kovulmazsınız, oyuncular ve kulüpler kolay ikna olur</span></label>
 <label class="chk"><input type="checkbox" id="a3"${G.ayar.editor?' checked':''}> <span><b>Düzenleyici</b>: oyuncu ve kulüp ekranlarında "Düzenle" çıkar</span></label>
 <div class="row"><button class="btn" id="ky">Oyunu kaydet</button><button class="btn ghost kirmizi" id="yo">Yeni oyun</button></div>
 <p class="mut">Oyun her hafta kendiliğinden kaydedilir. Kayıt bu telefonda/tablette tutulur.</p>
 <p class="mut">Kadrolar: 2002/03 Süper Lig sezon kadroları (FBref). Oyuncu puanları, potansiyeller, değerler, maaşlar ve kulüp mali bilgileri oyun için yapılmış tahminlerdir. Eksik kadrolar uydurma genç oyuncularla tamamlandı. Düzenleyiciyle istediğinizi değiştirebilirsiniz.</p>`);
 $('#a1').onchange=e=>{G.hile.para=e.target.checked;kaydet();toast('Kaydedildi')};$('#a2').onchange=e=>{G.hile.torpil=e.target.checked;kaydet();toast('Kaydedildi')};$('#a3').onchange=e=>{G.ayar.editor=e.target.checked;kaydet();toast('Kaydedildi')};
 $('#ky').onclick=()=>toast(kaydet()?'Kaydedildi ✓':'Kaydedilemedi (yer yok)');
 $('#yo').onclick=()=>{const m=modal('<h3>Yeni oyun</h3><p>Mevcut kariyeriniz silinecek. Emin misiniz?</p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn kirmizi" id="ev">Evet, yeni oyun</button></div>');$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{kapatModal();localStorage.removeItem(KAYIT);G=null;ciz()}}}
function caHesap(p){const pr=PROF[grupOf(p.m)];let a=0,b=0;for(const k of ATTR){a+=p.a[k]*pr[k];b+=pr[k]*pr[k]}return clamp(Math.round(5*a/b),20,99)}
function oyuncuEditor(p){const m=modal(`<h3>Düzenle: ${esc(p.ad)}</h3><label>Ad<input id="e_ad" class="inp" value="${esc(p.ad)}"></label><div class="row"><label>Yaş<input id="e_y" class="inp" type="number" value="${p.y}"></label><label>Mevki<select id="e_m" class="inp">${Object.keys(MEVKI_AD).map(k=>`<option value="${k}"${p.m===k?' selected':''}>${MEVKI_AD[k]}</option>`).join('')}</select></label><label>Potansiyel (1-99)<input id="e_pa" class="inp" type="number" value="${p.pa}"></label></div>
 <div class="ozed">${ATTR.map(k=>`<label>${ATTR_AD[k]}<input class="inp" type="number" min="1" max="20" data-a="${k}" value="${p.a[k]}"></label>`).join('')}</div><div class="row"><label>Maaş €/hafta${paraInp('e_ms',p.maas)}</label><label>Sözleşme bitiş yılı<input id="e_sz" class="inp" type="number" value="${p.sz}"></label></div>
 <div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ks">Kaydet</button></div>`,'genis');
 $('#vz').onclick=kapatModal;$('#ks').onclick=()=>{p.ad=$('#e_ad').value.trim()||p.ad;p.y=+$('#e_y').value||p.y;p.m=$('#e_m').value;$$('[data-a]').forEach(i=>p.a[i.dataset.a]=clamp(+i.value||1,1,20));p.ca=caHesap(p);p.pa=Math.max(p.ca,clamp(+$('#e_pa').value||p.pa,1,99));p.maas=paraOku('e_ms')||p.maas;p.sz=+$('#e_sz').value||p.sz;kapatModal();kaydet();toast('Kaydedildi');vOyuncu(p.id)}}
function kulupEditor(k){const m=modal(`<h3>Düzenle: ${esc(k.ad)}</h3><label>Ad<input id="k_ad" class="inp" value="${esc(k.ad)}"></label><label>Stadyum<input id="k_st" class="inp" value="${esc(k.stad)}"></label><div class="row"><label>Kapasite<input id="k_kp" class="inp" type="number" value="${k.kap}"></label><label>İtibar (1-99)<input id="k_rp" class="inp" type="number" value="${k.rep}"></label></div>
 <div class="row"><label>Kasa (€)${paraInp('k_bk',Math.max(0,k.bakiye))}</label><label>Borç (€)${paraInp('k_br',k.borc)}</label><label>Transfer bütçesi (€)${paraInp('k_tb',k.tb)}</label></div>
 <div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ks">Kaydet</button></div>`);
 $('#vz').onclick=kapatModal;$('#ks').onclick=()=>{k.ad=$('#k_ad').value.trim()||k.ad;k.stad=$('#k_st').value.trim()||k.stad;k.kap=+$('#k_kp').value||k.kap;k.rep=clamp(+$('#k_rp').value||k.rep,1,99);k.bakiye=paraOku('k_bk');k.borc=paraOku('k_br');k.tb=paraOku('k_tb');kapatModal();kaydet();toast('Kaydedildi');ciz()}}
/* ---------- başlat ---------- */
if(yukle())ciz();else{G=null;ciz()}

/* ---------- milli takım ---------- */
var MILLI_SEK='kadro';
function vMilli(){const Mi=milli();if(!Mi.aktif)return vMilliEski();milliFikstur();milliKadroGecerli();
 const sek=[['kadro','👥 Kadro'],['taktik','📋 Taktik'],['heyet','🗣 Teknik heyet'],['maclar','📅 Maçlar']];
 const bar=`<div class="chips">${sek.map(([k,t])=>`<button class="chip ${MILLI_SEK===k?'on':''}" data-ms="${k}">${t}</button>`).join('')}</div>`;
 const sonraki=Mi.maclar.find(x=>!x.oyn);
 const ust=panel('🇹🇷 A Milli Takım',`<div class="kv"><p><span>Federasyonun güveni</span><b>%${Math.round(Mi.guven)}</b></p><p><span>Sıradaki maç</span><b>${sonraki?`${sonraki.h}. hafta · ${sonraki.ev?'Türkiye – '+esc(sonraki.rk):esc(sonraki.rk)+' – Türkiye'} <small>(${esc(sonraki.tur)})</small>`:'Bu sezon maç kalmadı'}</b></p><p><span>Kadro gücü</span><b>${yildiz(milliGuc())}${sonraki?' · rakip '+yildiz(sonraki.g):''}</b></p>${Mi.kaptan&&P(Mi.kaptan)?`<p><span>Kaptan</span><b>${esc(P(Mi.kaptan).ad)}</b></p>`:''}</div><p class="mut"><small>Milli maç haftasında Devam'a basınca kulüp maçından sonra milli maça kendin çıkıyorsun.</small></p>`);
 let ic='';const T=milliTaktik();
 if(MILLI_SEK==='kadro'){const sec=new Set(Mi.kadro);const aday=Object.values(G.oy).filter(p=>p.u==='TUR'&&!p.genc&&p.y>=17).sort((a,b)=>b.ca-a.ca).slice(0,70).sort((a,b)=>MEVKI_SIRA[a.m]-MEVKI_SIRA[b.m]||b.ca-a.ca);for(const p of aday)G.bilinen[p.id]=1;
  ic=panel(`Milli kadro (${sec.size}/23)`,`<p class="mut">➕/✅ kutusuna dokun: kadroya al/çıkar. İsme dokun: oyuncuyla konuş, profilini aç.</p><div class="row"><button class="mini" id="mo">⚡ Otomatik en iyi 23</button><button class="mini kirmizi" id="mb">Görevi bırak</button></div>
  <div class="tw"><table class="tbl tik"><tbody>${aday.map(p=>`<tr class="${sec.has(p.id)?'ilk':''}"><td data-mk="${p.id}" style="font-size:18px">${sec.has(p.id)?'✅':'➕'}</td><td>${MEVKI_AD[p.m]}</td><td data-mko="${p.id}"><b>${esc(p.ad)}</b>${Mi.kaptan===p.id?' ©':''}${p.sak?' 🚑':''}${G.felsefe?' '+UYUM_AD(uyum(p))[0]:''}<br><small class="mut">${esc(kulupAd(p))} · ${p.y} yaş${p.milliM?' · '+p.milliM+' maç'+(p.milliG?', '+p.milliG+' gol':''):''}</small></td><td>${yildiz(p.ca)}</td></tr>`).join('')}</tbody></table></div>`)}
 else if(MILLI_SEK==='taktik'){const S=DIZILIS[T.diz];
  ic=panel('Milli takım taktiği',`<label>Diziliş <select id="mdz" class="inp">${Object.keys(DIZILIS).map(d=>`<option ${d===T.diz?'selected':''}>${d}</option>`).join('')}</select></label>
  <label>Oyun anlayışı <select id="mzh" class="inp">${[['savunma','Savunma'],['dengeli','Dengeli'],['hucum','Hücum']].map(([v,n])=>`<option value="${v}" ${T.zih===v?'selected':''}>${n}</option>`).join('')}</select></label>
  <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="mot" ${T.oto!==false?'checked':''} style="width:auto"> İlk 11'i otomatik seç</label>
  <p class="mut">İlk 11'de bir oyuncuya dokun, yerine geçecek oyuncuyu seç.</p>
  <div class="tw"><table class="tbl tik"><tbody>${T.ilk.map((id,i)=>{const p=P(id);return `<tr data-ms11="${i}"><td><b>${MEVKI_AD[S[i]]||''}</b></td><td>${esc(p.ad)}${Mi.kaptan===id?' ©':''}<br><small class="mut">${MEVKI_AD[p.m]} · %${p.kond} kondisyon</small></td><td>${yildiz(p.ca)}</td><td>${uygun(p.m,S[i])<.8?'⚠️':''}</td></tr>`}).join('')}</tbody></table></div>
  <h4>Yedekler</h4><p>${T.yed.map(id=>esc(P(id).ad)).join(', ')}</p><button class="btn" id="m11">⚡ En iyi 11'i otomatik kur</button>`)}
 else if(MILLI_SEK==='heyet'){const R=milliHeyet();
  ic=panel('🗣 Milli takım teknik heyet toplantısı',`${R.notlar.map(x=>`<p>• ${haberLink(x)}</p>`).join('')}${R.degis.length?`<h4>Kadro önerileri</h4>${R.degis.map(d=>`<div class="trapor"><small><b>${d.g}:</b> <a data-oy="${d.cik.id}">${esc(d.cik.ad)}</a> yerine <a data-oy="${d.al.id}"><b>${esc(d.al.ad)}</b></a> (${esc(kulupAd(d.al))}, ${d.al.y} yaş, ${yildiz(d.al.ca)})</small><div class="row"><button class="mini" data-mdg="${d.cik.id}" data-mal="${d.al.id}">🔄 Değiştir</button></div></div>`).join('')}`:'<p>✅ Kadro konusunda ek önerimiz yok.</p>'}`)}
 else{ic=panel('Maçlar',`<div class="tw"><table class="tbl"><tbody>${Mi.maclar.map(x=>`<tr class="${x.h===G.hafta?'ilk':''}"><td>${x.h}. hf</td><td>${x.ev?'<b>Türkiye</b> – '+esc(x.rk):esc(x.rk)+' – <b>Türkiye</b>'}<br><small class="mut">${esc(x.tur)} · rakip ${yildiz(x.g)}</small></td><td><b class="r${x.oyn?(x.a>x.y?'G':x.a<x.y?'M':'B'):''}">${x.oyn?(x.ev?x.a+'-'+x.y:x.y+'-'+x.a):''}</b></td></tr>`).join('')}</tbody></table></div>`)
  +(sonraki?panel(`🔍 Rakip: ${esc(sonraki.rk)}`,(()=>{const nk=natKadro(sonraki.rk,sonraki.g).map(P).filter(Boolean).sort((a,b)=>b.ca-a.ca).slice(0,8);return `<p class="mut">Rakibin öne çıkan oyuncuları:</p>${nk.map(p=>`<p>${p.uydurma?esc(p.ad):`<a data-oy="${p.id}"><b>${esc(p.ad)}</b></a>`} <small class="mut">${MEVKI_AD[p.m]} · ${p.y} yaş${p.k&&K(p.k)?' · '+esc(K(p.k).ad):''}</small> ${yildiz(p.ca)}</p>`).join('')}`})()):'')}
 $('#ic').innerHTML=ust+bar+ic;
 $$('[data-ms]').forEach(b=>b.onclick=()=>{MILLI_SEK=b.dataset.ms;vMilli()});
 const on=(i,f)=>{const e=$('#'+i);if(e)e.onclick=f};
 $$('[data-mk]').forEach(td=>td.onclick=()=>{const id=+td.dataset.mk;if(Mi.kadro.includes(id))Mi.kadro=Mi.kadro.filter(x=>x!==id);else{if(Mi.kadro.length>=23)return toast('Kadro 23 kişi. Önce birini çıkar.');Mi.kadro.push(id)}milliKadroGecerli();kaydet();vMilli()});
 $$('[data-mko]').forEach(td=>td.onclick=()=>milliOyuncuModal(P(+td.dataset.mko)));
 on('mo',()=>{Mi.kadro=milliKadro().map(p=>p.id);T.oto=true;milliKadroGecerli();kaydet();toast('En iyi 23 seçildi');vMilli()});
 on('mb',()=>{modal(`<h3>Milli takım görevini bırak?</h3><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev">Evet</button></div>`);$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{milliBirak();kapatModal();vMilli()}});
 if($('#mdz'))$('#mdz').onchange=e=>{T.diz=e.target.value;if(T.oto!==false){T.ilk=[]}milliKadroGecerli();kaydet();vMilli()};
 if($('#mzh'))$('#mzh').onchange=e=>{T.zih=e.target.value;kaydet()};
 if($('#mot'))$('#mot').onchange=e=>{T.oto=e.target.checked;if(T.oto)T.ilk=[];milliKadroGecerli();kaydet();vMilli()};
 on('m11',()=>{T.oto=true;T.ilk=[];milliKadroGecerli();kaydet();toast('En iyi 11 kuruldu');vMilli()});
 $$('[data-ms11]').forEach(tr=>tr.onclick=()=>{const i=+tr.dataset.ms11;const S=DIZILIS[T.diz];const L=Mi.kadro.filter(id=>id!==T.ilk[i]).map(P).filter(p=>p&&!p.sak).sort((a,b)=>b.ca*uygun(b.m,S[i])-a.ca*uygun(a.m,S[i]));
  modal(`<h3>${MEVKI_AD[S[i]]} — kim oynasın?</h3><div class="tw" style="max-height:60vh;overflow:auto"><table class="tbl tik"><tbody>${L.map(p=>`<tr data-ms2="${p.id}"><td>${esc(p.ad)}${T.ilk.includes(p.id)?' <small class="mut">(ilk 11)</small>':''}</td><td>${MEVKI_AD[p.m]}</td><td>${yildiz(p.ca)}</td><td>${uygun(p.m,S[i])<.8?'⚠️':''}</td></tr>`).join('')}</tbody></table></div><button class="btn ghost" id="vz">Kapat</button>`);
  $('#vz').onclick=kapatModal;$$('[data-ms2]').forEach(r=>r.onclick=()=>{const id=+r.dataset.ms2;const j=T.ilk.indexOf(id);if(j>=0)T.ilk[j]=T.ilk[i];T.ilk[i]=id;T.oto=false;milliKadroGecerli();kaydet();kapatModal();vMilli()})});
 $$('[data-mdg]').forEach(b=>b.onclick=()=>{const c=P(+b.dataset.mdg),y=P(+b.dataset.mal);milliDegistir(c.id,y.id);toast(`${c.ad} kadrodan çıktı, ${y.ad} milli takıma çağrıldı.`,3500);vMilli()});
 $$('#ic a[data-oy]').forEach(x=>x.onclick=()=>git('oyuncu',+x.dataset.oy))}
function milliOyuncuModal(p){const Mi=milli();const ic=Mi.kadro.includes(p.id);
 modal(`<h3>🇹🇷 ${esc(p.ad)}</h3><p class="mut">${MEVKI_AD[p.m]} · ${p.y} yaş · ${esc(kulupAd(p))} · ${yildiz(p.ca)}${p.milliM?' · '+p.milliM+' milli maç'+(p.milliG?', '+p.milliG+' gol':''):''}<br>Moral: ${ruhHali(p)}</p>
 <div id="mkc" class="kcevap"></div>
 ${(ic?[['guven','🤝 Sana güveniyorum, bu takımın önemli parçasısın'],['kaptan','©️ Kaptanlık sende'],['rol','🔁 Farklı mevkide de oynamanı isteyebilirim'],['form','⚠️ Formun düştü, kulübünde toparlan']]:[['takip','👀 Seni takip ediyorum, kapı açık'],['form','⚠️ Kadroya girmek için daha çok çalışmalısın']]).map(([k,t])=>`<button class="btn ghost" style="width:100%;margin:3px 0;text-align:left" data-mkn="${k}">${t}</button>`).join('')}
 <div class="row"><button class="btn ghost" id="vz">Kapat</button><button class="btn ghost" id="mpr">Profilini aç</button><button class="btn" id="mkd">${ic?'Kadrodan çıkar':'Kadroya çağır'}</button></div>`);
 $('#vz').onclick=()=>{kapatModal();vMilli()};$('#mpr').onclick=()=>{kapatModal();git('oyuncu',p.id)};
 $('#mkd').onclick=()=>{if(ic)Mi.kadro=Mi.kadro.filter(x=>x!==p.id);else{if(Mi.kadro.length>=23)return toast('Kadro 23 kişi. Önce birini çıkar.');Mi.kadro.push(p.id)}milliKadroGecerli();kaydet();kapatModal();vMilli()};
 $$('[data-mkn]').forEach(b=>b.onclick=()=>{$('#mkc').textContent=milliKonus(p,b.dataset.mkn);$$('[data-mkn]').forEach(x=>x.remove())})}
function vMilliEski(){const Mi=milli();const M=milliKadro();for(const p of M)G.bilinen[p.id]=1;
 const satir=p=>`<tr data-p="${p.id}"><td>${MEVKI_AD[p.m]}</td><td>${esc(p.ad)}</td><td>${p.y}</td><td><small>${esc(kulupAd(p))}</small></td><td>${yildiz(p.ca)}</td><td>${para(deger(p))}</td></tr>`;
 const yd=Object.values(G.oy).filter(p=>p.u==='TUR'&&(p.k==='YD:AVT'||(K(p.k)&&K(p.k).lig===0))).sort((a,b)=>b.ca-a.ca);for(const p of yd)G.bilinen[p.id]=1;
 let ust='';
 if(Mi.aktif){milliFikstur();const sec=new Set(Mi.kadro);const aday=Object.values(G.oy).filter(p=>p.u==='TUR'&&!p.genc&&p.y>=17).sort((a,b)=>b.ca-a.ca).slice(0,70).sort((a,b)=>MEVKI_SIRA[a.m]-MEVKI_SIRA[b.m]||b.ca-a.ca);for(const p of aday)G.bilinen[p.id]=1;
  const sonraki=Mi.maclar.find(x=>!x.oyn);
  ust=panel('🇹🇷 Milli takım teknik direktörüsünüz',`<div class="kv"><p><span>Federasyonun güveni</span><b>%${Math.round(Mi.guven)}</b></p><p><span>Sıradaki maç</span><b>${sonraki?`${sonraki.h}. hafta · ${sonraki.ev?'Türkiye – '+esc(sonraki.rk):esc(sonraki.rk)+' – Türkiye'} (${esc(sonraki.tur)})`:'Bu sezon maç kalmadı'}</b></p><p><span>Kadro gücü</span><b>${yildiz(milliGuc())}</b></p></div>
   <p>${Mi.maclar.filter(x=>x.oyn).map(x=>`${x.ev?'Türkiye '+x.a+'-'+x.y+' '+esc(x.rk):esc(x.rk)+' '+x.y+'-'+x.a+' Türkiye'} <small class="mut">(${esc(x.tur)})</small>`).join('<br>')}</p>
   <div class="row"><button class="mini" id="mo">⚡ Otomatik en iyi 23</button><button class="mini kirmizi" id="mb">Görevi bırak</button></div>`)
  +panel(`Milli kadro (${sec.size}/23)`,`<p class="mut">Satıra dokunarak oyuncuyu kadroya al ya da çıkar. ✅ kadroda.</p><div class="tw"><table class="tbl tik"><tbody>${aday.map(p=>`<tr data-mk="${p.id}" class="${sec.has(p.id)?'ilk':''}"><td>${sec.has(p.id)?'✅':'➕'}</td><td>${MEVKI_AD[p.m]}</td><td>${esc(p.ad)}${G.felsefe?' '+UYUM_AD(uyum(p))[0]:''}</td><td>${p.y}</td><td><small>${esc(kulupAd(p))}</small></td><td>${yildiz(p.ca)}</td></tr>`).join('')}</tbody></table></div>`)}
 else ust=panel('🇹🇷 A Milli Takım',`<p>Milli takımın başında değilsiniz. Başarılı oldukça TFF size teklif yapabilir ya da şimdi başvurabilirsiniz. Kulübünüzü bırakmadan iki görevi birlikte yürütebilirsiniz.</p><button class="btn" id="mbv">TFF'ye başvur</button>`);
 $('#ic').innerHTML=ust+(Mi.aktif?'':panel('Türkiye A Milli Takımı — en iyi 23',`<div class="tw"><table class="tbl tik"><thead><tr><th>Mev</th><th>Oyuncu</th><th>Yaş</th><th>Kulüp</th><th>Güç</th><th>Değer</th></tr></thead><tbody>${M.map(satir).join('')}</tbody></table></div>`))
 +panel('Yurt dışında oynayan Türkler',`<div class="tw"><table class="tbl tik"><tbody>${yd.map(satir).join('')||'<tr><td>Yok</td></tr>'}</tbody></table></div>`);
 $$('tr[data-p]').forEach(tr=>tr.onclick=()=>git('oyuncu',+tr.dataset.p));
 $$('tr[data-mk]').forEach(tr=>tr.onclick=()=>{const id=+tr.dataset.mk;if(Mi.kadro.includes(id))Mi.kadro=Mi.kadro.filter(x=>x!==id);else{if(Mi.kadro.length>=23)return toast('Kadro 23 kişi. Önce birini çıkar.');Mi.kadro.push(id)}kaydet();vMilli()});
 const on=(i,f)=>{const e=$('#'+i);if(e)e.onclick=f};
 on('mo',()=>{Mi.kadro=milliKadro().map(p=>p.id);kaydet();toast('En iyi 23 seçildi');vMilli()});on('mbv',()=>{toast(milliBasvur(),4500);vMilli()});
 on('mb',()=>{const m=modal(`<h3>Milli takım görevini bırak?</h3><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev">Evet</button></div>`);$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{milliBirak();kapatModal();vMilli()}})}

/* ---------- oyuncuyla konuşma penceresi ---------- */
function konusModal(p){const sozler=[p.soz?'🎽 Forma sözü verdiniz':'',p.sozSz?'✍ Sözleşme sözü verdiniz':'',G.vaatT&&G.vaatT.p===p.id?'⭐ Yıldız transfer sözü verdiniz':''].filter(Boolean);
 const m=modal(`<h3>💬 ${esc(p.ad)} ile konuşma</h3><p>Ruh hali: <b>${ruhHali(p)}</b> · Son form: <b>${sonForm(p)?sonForm(p).toFixed(1):'-'}</b> · ${G.taktik.ilk11.includes(p.id)?'İlk 11\'de':'Yedek'}</p>${sozler.length?`<p class="mut">${sozler.join(' · ')}</p>`:''}
 <div class="ozet" id="kn">${KONUS.map(k=>`<button class="om" data-kn="${k.id}">${k.t}</button>`).join('')}</div><p id="kc" class="kcevap"></p><div class="row"><button class="btn ghost" id="vz">Kapat</button></div>`);
 $('#vz').onclick=()=>{kapatModal();vOyuncu(p.id)};
 $$('[data-kn]').forEach(b=>b.onclick=()=>{const r=oyuncuKonus(p,b.dataset.kn);$('#kn').style.display='none';$('#kc').innerHTML=`${esc(r.c)}<br><small>${r.d>0?'Morali yükseldi ▲':r.d<0?'Morali düştü ▼':'Morali değişmedi'} · Şimdi: ${ruhHali(p)}</small>`})}

/* ---------- basın toplantısı penceresi ---------- */
function basinModal(msg){const S=msg.veri.sorular;let i=0;const ozet=[];
 const ciz1=()=>{const q=S[i];const m=modal(`<h3>🎤 Basın toplantısı (${i+1}/${S.length})</h3><p class="soru">📰 <i>"${esc(q.s)}"</i></p><div class="ozet">${q.o.map((t,j)=>`<button class="om" data-bc="${j}">${esc(t)}</button>`).join('')}</div><p id="bk" class="kcevap"></p>`);
  $$('[data-bc]').forEach(b=>b.onclick=()=>{const j=+b.dataset.bc;const r=basinCevap(msg,i,j);ozet.push(`• ${esc(q.o[j])} → ${esc(r)}`);$$('[data-bc]').forEach(x=>x.disabled=true);b.classList.add('onemli');
   $('#bk').innerHTML=`${esc(r)}<div class="row"><button class="btn" id="bn">${i<S.length-1?'Sonraki soru ›':'Toplantıyı bitir'}</button></div>`;
   $('#bn').onclick=()=>{i++;if(i<S.length)ciz1();else{msg.cevap=0;msg.ok=true;msg.sonuc='Basın toplantısına katıldınız.';msg.basinOzet=ozet.join('<br>');kaydet();kapatModal();toast('Basın toplantısı bitti. Manşetler Transfer → Haberler\'de.');git('gelen',msg.id,false)}}})};
 ciz1()}

/* ---------- Avrupa kupaları ekranı ---------- */
function vAvrupa(tabs){const A=G.avr;const ben=G.menajer.kulup;if(!A){$('#ic').innerHTML=tabs+panel('Avrupa','<p>Bu sezon Avrupa kupası yok.</p>');return}
 const satir=m=>`<tr class="${m.e===ben||m.d===ben?'ilk':''}"><td><small class="mut">${m.h}. hf</small></td><td class="sag">${klLink(m.e)}</td><td class="c">${m.oyn?`<b>${m.se}-${m.sd}</b>${m.pen?`<small> (p ${m.pen[0]}-${m.pen[1]})</small>`:''}`:'v'}</td><td>${klLink(m.d)}</td></tr>`;
 const turlar=c=>{const M=A.maclar.filter(m=>m.c===c&&!m.grup);const T=[...new Set(M.map(m=>m.tur.replace(/ \(.*\)/,'')))];return T.reverse().map(t=>`<h4>${esc(t)}</h4><table class="tbl">${M.filter(m=>m.tur.startsWith(t)).map(satir).join('')}</table>`).join('')};
 let ic='';const K_=KUPA_SEK;
 if(K_==='sl'){ic=(A.sl.sampiyon?`<p class="c"><b>🏆 Şampiyon: ${esc(K(A.sl.sampiyon).ad)}</b></p>`:'')+turlar('sl')+Object.keys(A.gruplar).map(gr=>`<h4>Grup ${gr}</h4><table class="tbl"><thead><tr><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>Av</th><th>P</th></tr></thead>${grupTablo(gr).map((x,i)=>`<tr class="${x.id===ben?'ilk':''}"><td>${i<2&&x.o?'✅ ':''}${klLink(x.id)}</td><td>${x.o}</td><td>${x.g}</td><td>${x.b}</td><td>${x.m}</td><td>${x.a-x.y}</td><td><b>${x.p}</b></td></tr>`).join('')}</table><details><summary class="mut">Maçlar</summary><table class="tbl">${A.maclar.filter(m=>m.grup===gr).sort((a,b)=>a.h-b.h).map(satir).join('')}</table></details>`).join('');ic=panel('Şampiyonlar Ligi '+sezonAd(),`<p class="mut">Grup maçları 3-5-7-10-12-15. haftalarda, çeyrek final 21/23, yarı final 26/28, final 32. hafta. Gruplarda ilk 2 tur atlar.</p>`+ic)}
 if(K_==='uefa')ic=panel('UEFA Kupası '+sezonAd(),(A.uefa.sampiyon?`<p class="c"><b>🏆 Şampiyon: ${esc(K(A.uefa.sampiyon).ad)}</b></p>`:'')+`<p class="mut">Çeyrek final 4/6, yarı final 18/20, final 27. hafta (iki maçlı eşleşmelerde deplasman golü geçerli).</p>`+turlar('uefa'));
 if(K_==='sk')ic=panel('Süper Kupalar',['tsk','usk'].map(c=>{const m=A.maclar.find(x=>x.c===c);return `<h4>${AVR_AD[c]}</h4>`+(m?`<table class="tbl">${satir(m)}</table>${A[c].sampiyon?`<p>🏆 ${esc(K(A[c].sampiyon).ad)}</p>`:''}`:'<p class="mut">Bu sezon oynanmıyor.</p>')}).join(''));
 $('#ic').innerHTML=tabs+ic;$$('#ic [data-kl]').forEach(b=>b.onclick=()=>git('kulupGor',b.dataset.kl))}

function siradakiMac(){const ben=G.menajer.kulup;if(!ben||!G.fikstur)return '';let L=G.hafta>=1&&G.hafta<=SEZ_HAFTA?haftaMaclari():[];let h=G.hafta;
 if(!L.length){h=Math.max(1,G.hafta+1);if(G.hafta===0)h=1;const W=G.fikstur[h-1];if(!W)return '';const m=W.find(m=>m.e===ben||m.d===ben);const av=G.avr?G.avr.maclar.filter(x=>x.h===h&&!x.oyn&&(x.e===ben||x.d===ben)):[];L=[...av.map(m=>({m,avr:true})),...(m?[{m}]:[])]}
 const r=L[0];if(!r)return '';const m=r.m;const ev=m.e===ben;const rk=K(ev?m.d:m.e);return `${rk.ad} (${ev?'iç saha':'deplasman'}) · ${macEtiket(r).replace(' · '+G.hafta+'. hafta',' · '+h+'. hafta')}`}

/* kaybedilen maçı tekrar oyna: maç öncesine dön */
function macTekrar(){if(!MAC_YEDEK)return;const m=modal(`<h3>🔁 Maçı tekrar oyna</h3><p>Bu maç hiç oynanmamış gibi maç öncesine dönülecek. Skor, sakatlıklar ve kartlar silinecek.</p><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev">Tekrar oyna</button></div>`);
 $('#vz').onclick=kapatModal;$('#ev').onclick=()=>{kapatModal();if(CANLI)clearTimeout(CANLI.t);G=JSON.parse(MAC_YEDEK);CANLI=null;kaydet();G.istat.tekrar=(G.istat.tekrar||0)+1;const L=haftaMaclari();if(L.length){toast('Maç yeniden başlıyor!');macBaslat(L[0])}else{const mm=milliBuHafta();if(mm){toast('Milli maç yeniden başlıyor!');milliMacBaslat(mm)}else ciz()}}}

/* telefonun geri hareketi (kenardan sağa çekme / geri tuşu): önce açık pencereyi kapatır, sonra önceki ekrana döner */
function gecmisEkle(){try{history.pushState({td:Date.now()},'')}catch(e){}}
addEventListener('popstate',()=>{if($('.modal')){kapatModal();return}if(GERI.length){geri();return}
 /* geri gidecek ekran yoksa ana ekrana dön, uygulama kapanmasın */
 if(EKRAN!=='gelen'&&G&&G.menajer){EKRAN='gelen';PARAM=null;ciz();gecmisEkle()}else if(G&&G.menajer){gecmisEkle()}});
try{history.replaceState({td:0},'');gecmisEkle()}catch(e){}


/* ================= teknik ekip raporu (değerlendirme motordaki degerlendir() ile ortak) ================= */
function teknikRapor(p,pot,bil){const D=degerlendir(p);if(!D)return '';
 return `<div class="trapor" style="border-left:5px solid ${D.renk}"><h4>📋 Teknik ekip raporu</h4>
  <p>${D.simdi[0]} <b>Şu an:</b> ${D.simdi[1]}</p><p>${D.gelecek[0]} <b>Gelecek:</b> ${D.gelecek[1]}. ${D.ileride}</p>
  ${G.felsefe?(()=>{const U=UYUM_AD(D.uyum);return `<p>${U[0]} <b>Felsefene uyum (${FELSEFE[G.felsefe].ad}):</b> ${U[1]} (${D.uyum}/20)</p>`})():''}
  <p>💪 <b>Güçlü yanları:</b> ${D.guc.join(', ')}${D.zayif.length?`<br>⚠️ <b>Eksikleri:</b> ${D.zayif.join(', ')}`:''}</p>
  <p class="trk" style="background:${D.renk}22"><b>Tavsiye:</b> ${D.karar}</p>${D.kesin?'':'<small class="mut">Gözlemci raporu olmadığı için değerlendirme tahminidir. Gözlemci gönderirsen kesinleşir.</small>'}</div>`}

const MEVKI_ARA={GK:'Kaleci',DC:'Stoper',DRL:'Bek (sağ/sol)',DM:'Defansif orta saha',MC:'Merkez orta saha',MRL:'Kanat (sağ/sol)',AMC:'Ofansif orta saha',FC:'Forvet'};
function arastirmaAd(gv){return `${gv.m?MEVKI_ARA[gv.m]||MEVKI_AD[gv.m]:'her mevki'}${gv.maxY?', '+gv.maxY+' yaş altı':''}${gv.bolge&&gv.bolge!=='HEPSI'?', '+(BOLGE[gv.bolge]?BOLGE[gv.bolge].ad:gv.bolge):''}`}
function aramaModal(g,on){on=on||{};const bolgeler=[['HEPSI','Tüm dünya'],['AVR','Avrupa\'nın büyük ligleri'],...Object.entries(BOLGE).filter(([k])=>k!=='AVR').map(([k,b])=>[k,b.ad])];
 const m=modal(`<h3>🎯 ${g?esc(g.ad)+' ':''}oyuncu arasın</h3><p class="mut">Gözlemci 3 hafta boyunca aradığın özelliklerde oyuncuları bulup her hafta rapor gönderir.</p>
  <label>Mevki <select id="am">${Object.entries(MEVKI_ARA).map(([k,v])=>`<option value="${k}" ${on.m===k?'selected':''}>${v}</option>`).join('')}</select></label>
  <label>Yaş <select id="ay"><option value="">Fark etmez</option>${[19,21,23,26,29].map(y=>`<option value="${y}" ${on.maxY===y?'selected':''}>${y} yaş ve altı</option>`).join('')}</select></label>
  <label>Nerede <select id="ab">${bolgeler.map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
  <label>En az seviye <select id="ac"><option value="">Fark etmez</option>${[[55,'1. Lig seviyesi'],[62,'Süper Lig orta'],[68,'Süper Lig üst'],[74,'Yıldız'],[80,'Dünya yıldızı']].map(([v,t])=>`<option value="${v}" ${on.minCa===v?'selected':''}>${t}</option>`).join('')}</select></label>
  ${G.felsefe?`<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="afl" checked style="width:auto"> ${FELSEFE[G.felsefe].ik} Felsefeme uygun oyuncular öncelikli</label>`:''}
  ${g?'':`<label>Gözlemci <select id="ag">${G.gozlemci.map(x=>`<option value="${x.id}">${esc(x.ad)} ${x.gorev?'(görevde, görevi değişir)':''}</option>`).join('')}</select></label>`}
  <div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ok">Gönder</button></div>`);
 $('#vz').onclick=kapatModal;$('#ok').onclick=()=>{const gg=g||G.gozlemci.find(x=>x.id===$('#ag').value);if(!gg)return toast('Önce gözlemci işe al');
  gg.gorev={tip:'poz',m:$('#am').value,maxY:+$('#ay').value||0,bolge:$('#ab').value,minCa:+$('#ac').value||0,fel:!!($('#afl')&&$('#afl').checked),kalan:3};kaydet();kapatModal();toast(`${gg.ad} yola çıktı: ${arastirmaAd(gg.gorev)}. Her hafta rapor gelecek.`,4000);if(EKRAN==='gozlemci')vGozlemci()}}
function alternatifModal(p){const ara=p.m==='DR'||p.m==='DL'?'DRL':p.m==='MR'||p.m==='ML'?'MRL':p.m;
 const L=Object.values(G.oy).filter(x=>x.id!==p.id&&x.k!==G.menajer.kulup&&x.k&&mevkiUyar(x,ara)&&bilinir(x)&&x.ca>=p.ca-4&&['al','gelecek','dusun'].includes(degerlendir(x).kod)).sort((a,b)=>(b.ca+(G.rapor[b.id]?G.rapor[b.id].pa:b.ca)*.3)-(a.ca+(G.rapor[a.id]?G.rapor[a.id].pa:a.ca)*.3)).slice(0,12);
 const m=modal(`<h3>🔎 ${esc(p.ad)} yerine kimler olabilir?</h3><p class="mut">${MEVKI_ARA[ara]||MEVKI_AD[p.m]} · benzer ya da daha iyi seviyede, bildiğimiz oyuncular:</p>
  ${L.length?`<div class="tw"><table class="tbl tik"><thead><tr><th>Oyuncu</th><th>Yaş</th><th>Kulüp</th><th>Güç</th><th>Değer</th></tr></thead>${L.map(x=>`<tr data-ap="${x.id}"><td>${degerlendir(x).ik} ${esc(x.ad)}</td><td>${x.y}</td><td><small>${esc(x.yk||K(x.k)?.ad||'')}</small></td><td>${yildiz(x.ca)}</td><td>${para(deger(x))}</td></tr>`).join('')}</table></div>`:'<p>Henüz bildiğimiz uygun oyuncu yok.</p>'}
  <p class="mut">Daha fazlası için bir gözlemciyi bu mevkiye göndermek ister misin?</p><div class="row"><button class="btn ghost" id="vz">Kapat</button><button class="btn" id="ag">🎯 Gözlemci araştırsın</button></div>`);
 $('#vz').onclick=kapatModal;$$('[data-ap]').forEach(t=>t.onclick=()=>{kapatModal();git('oyuncu',+t.dataset.ap)});
 $('#ag').onclick=()=>{if(!G.gozlemci.length)return toast('Önce gözlemci işe al (Teknik Ekip ekranı)');aramaModal(null,{m:ara,minCa:p.ca>=80?80:p.ca>=74?74:p.ca>=68?68:p.ca>=62?62:55})}}
var EKIP_SEK='yardimci';
function vEkip(){ekipHavuz();const k=benimKulup();
 const mevcut=Object.keys(EKIP_ROL).filter(r=>r!=='gozlemci').map(r=>{const e=G.ekip[r];return `<div class="proje"><span><b>${EKIP_ROL[r].ad}</b><br>${e?`${esc(e.ad)} ${uy(e.u)} · ${yildiz(e.yet*5)} · ${para(e.maas)}/hafta<br><small>${FELSEFE[ekipFelsefe(e)].ik} ${FELSEFE[ekipFelsefe(e)].ad}${G.felsefe?ekipFelsefe(e)===G.felsefe?' ✅ uyumlu':' ➖ farklı felsefe':''}</small>`:'<small class="mut">Boş — '+EKIP_ROL[r].et.toLocaleLowerCase('tr')+'</small>'}</span>${e?`<button class="mini kirmizi" data-ek="${r}">Gönder</button>`:`<button class="mini" data-sek="${r}">Aday bul</button>`}</div>`}).join('')
  +`<div class="proje"><span><b>Gözlemciler</b><br>${G.gozlemci.length}/6 — ${G.gozlemci.map(g=>esc(g.ad)).join(', ')||'yok'}</span><button class="mini" data-git="gozlemci">Yönet</button></div>`;
 const H=G.ekipHavuz.filter(e=>e.rol===EKIP_SEK).sort((a,b)=>(G.felsefe?(ekipFelsefe(b)===G.felsefe)-(ekipFelsefe(a)===G.felsefe):0)||b.yet-a.yet);
 $('#ic').innerHTML=`<button class="btn" id="hty" style="width:100%;margin-bottom:8px">🗣 Teknik heyetle toplantı yap</button>`+(G.felsefe?'':`<div class="sozpanel"><h3>🧠 Önce oyun felsefeni seç</h3><p>Hocaların felsefesi seninkine uyarsa takım daha başarılı olur.</p><button class="btn" id="flsec">Felsefemi seç</button></div>`)+panel('👔 Teknik ekibim',`<p class="mut">${'Toplam ekip maaşı: '+para(ekipMaasToplam()+G.gozlemci.reduce((a,g)=>a+(g.maas||0),0))+'/hafta'}</p>${mevcut}`)
 +panel('🌍 Aday ara',`<div class="row" style="flex-wrap:wrap;gap:4px">${Object.entries(EKIP_ROL).map(([r,v])=>`<button class="chip ${r===EKIP_SEK?'on':''}" data-sek="${r}">${v.ad}</button>`).join('')}</div>
  <p class="mut">${EKIP_ROL[EKIP_SEK].et}. Büyük kulüpte çalışanlar için kulübüne tazminat ödenir. Kabul etmeleri kulübünün itibarına ve verdiğin maaşa bağlı.</p>
  ${H.map(e=>`<div class="proje"><span><b>${esc(e.ad)}</b> ${uy(e.u)} ${e.unlu?'⭐':''}<br><small class="mut">${yildiz(e.yet*5)} · ${e.kulup&&K(e.kulup)?esc(K(e.kulup).ad):'Boşta'}${e.uzman?' · Uzmanlık: '+BOLGE[e.uzman].ad:''}<br>${FELSEFE[ekipFelsefe(e)].ik} ${FELSEFE[ekipFelsefe(e)].ad}${G.felsefe&&ekipFelsefe(e)===G.felsefe?' <b style="color:#2e9e6b">✅ Felsefene uygun</b>':''} · ${para(ekipMaasi(e))}/hafta${ekipTazminat(e)?' · tazminat '+para(ekipTazminat(e)):''}</small></span><button class="mini" data-tk="${e.id}">Teklif yap</button></div>`).join('')||'<p class="mut">Bu rolde aday kalmadı.</p>'}`);
 $('#hty').onclick=heyetToplanti;if($('#flsec'))$('#flsec').onclick=felsefeModal;$$('[data-sek]').forEach(b=>b.onclick=()=>{EKIP_SEK=b.dataset.sek;vEkip()});$$('[data-git]').forEach(b=>b.onclick=()=>git(b.dataset.git));
 $$('[data-ek]').forEach(b=>b.onclick=()=>{const e=G.ekip[b.dataset.ek];const m=modal(`<h3>${esc(e.ad)} gönderilsin mi?</h3><div class="row"><button class="btn ghost" id="vz">Vazgeç</button><button class="btn" id="ev">Evet</button></div>`);$('#vz').onclick=kapatModal;$('#ev').onclick=()=>{ekipKov(b.dataset.ek);kapatModal();vEkip()}});
 $$('[data-tk]').forEach(b=>b.onclick=()=>ekipTeklifModal(G.ekipHavuz.find(x=>x.id===b.dataset.tk)))}
function ekipTeklifModal(e,sonra){if(!e)return;const sv=kat=>{const s=ekipSans(e,kat);return s>=.75?'yüksek':s>=.45?'orta':s>=.2?'düşük':'çok düşük'};
  const m=modal(`<h3>🤝 ${esc(e.ad)}</h3><p>${EKIP_ROL[e.rol].ad} · ${yildiz(e.yet*5)}<br>${FELSEFE[ekipFelsefe(e)].ik} Felsefesi: <b>${FELSEFE[ekipFelsefe(e)].ad}</b><br><small class="mut">${FELSEFE[ekipFelsefe(e)].e}</small>${e.kulup&&K(e.kulup)?`<br>Şu an ${esc(K(e.kulup).ad)}'da çalışıyor. Tazminat: <b>${para(ekipTazminat(e))}</b>`:''}</p><p class="mut">Ne kadar maaş teklif edelim?</p>
   ${[[1,'Normal'],[1.5,'+%50'],[2,'2 katı']].map(([kat,t])=>`<button class="btn ghost" style="width:100%;margin:3px 0" data-kat="${kat}">${t}: ${para(Math.round(ekipMaasi(e)*kat/50)*50)}/hafta <small>(kabul ihtimali ${sv(kat)})</small></button>`).join('')}<p id="tkc" class="kcevap"></p><button class="btn ghost" id="vz">Kapat</button>`);
  $('#vz').onclick=()=>{kapatModal();(sonra||vEkip)()};$$('[data-kat]').forEach(x=>x.onclick=()=>{const r=ekipTeklif(e.id,+x.dataset.kat);$('#tkc').textContent=r.m;$$('[data-kat]').forEach(y=>y.remove())})}

/* oyuncuyu istenen kulübe kiralık ya da satılık gönder */
function gonderModal(p,mod){const ben=G.menajer.kulup;const oner=new Map(kiraAdaylari(p).map(a=>[a.k.id,a.sansAd]));let ara='';
 const liste=()=>G.kulupler.filter(k=>k.id!==ben&&(!ara||k.ad.toLocaleLowerCase('tr').includes(ara))).sort((a,b)=>(oner.has(b.id)?1:0)-(oner.has(a.id)?1:0)||(a.lig||9)-(b.lig||9)||b.rep-a.rep);
 const ciz2=()=>{$('#gl').innerHTML=liste().map(k=>`<tr data-gk="${k.id}"><td>${esc(k.ad)} <small class="mut">${k.lig===1?'Süper Lig':k.lig===2?'1. Lig':esc(k.ulke||'')}</small></td><td><small>${mod==='kira'?(oner.has(k.id)?'Forma şansı: <b>'+oner.get(k.id)+'</b>':''):'Bütçe '+para(k.lig===0?Math.max(k.tb,k.rep*900000):k.tb)}</small></td></tr>`).join('');
  $$('[data-gk]').forEach(t=>t.onclick=()=>{const kid=t.dataset.gk;if(mod==='kira'){const r=kiraliGonder(p,kid);kapatModal();toast(r,4000);vOyuncu(p.id)}else{const r=satisTeklifEt(p,kid,paraOku('gu'));$('#gc').textContent=r.m;if(r.ok){setTimeout(()=>{kapatModal();git('kadro')},1800)}}})};
 modal(`<h3>${mod==='kira'?'✈️':'💰'} ${esc(p.ad)}</h3><div class="row" style="gap:6px"><button class="chip ${mod==='kira'?'on':''}" id="mk">✈️ Kiralık</button><button class="chip ${mod==='sat'?'on':''}" id="ms">💰 Satış</button></div>
  ${mod==='kira'?`<p class="mut">Sezon sonuna kadar gider, maaşını onlar öder, sezon sonunda otomatik döner.</p>`:`<p class="mut">Değeri: <b>${para(deger(p))}</b>. Fiyatı yaz, kulübe tıkla, teklifi değerlendirsinler.</p><input class="parainp" id="gu" inputmode="numeric" value="${nokta(Math.round(deger(p)/5e4)*5e4)}"><small id="gu_o" class="mut"></small>`}
  ${pencereAcik()||G.hile.torpil?'':'<p><b>Not: transfer dönemi kapalı.</b></p>'}
  <p id="gc" class="kcevap"></p><input id="gs" placeholder="🔍 Kulüp ara (Real, Milan, Trabzon...)" style="width:100%;padding:8px;border-radius:8px;margin:4px 0">
  <div class="tw" style="max-height:45vh;overflow:auto"><table class="tbl tik"><tbody id="gl"></tbody></table></div><div class="row"><button class="btn ghost" id="vz">Kapat</button></div>`);
 $('#vz').onclick=kapatModal;$('#mk').onclick=()=>gonderModal(p,'kira');$('#ms').onclick=()=>gonderModal(p,'sat');$('#gs').oninput=e=>{ara=e.target.value.trim().toLocaleLowerCase('tr');ciz2()};ciz2()}

/* ================= felsefe arayüzü ================= */
function felsefeModal(){const m=modal(`<h3>🧠 Oyun felsefen ne?</h3><p class="mut">Takımını hangi anlayışla kuracaksın? Teknik ekibi ve oyuncuları buna göre seçersen takım daha uyumlu ve başarılı olur.</p>
 ${Object.entries(FELSEFE).map(([k,f])=>`<button class="btn ${G.felsefe===k?'':'ghost'}" style="width:100%;margin:4px 0;text-align:left;white-space:normal" data-fl="${k}"><b>${f.ik} ${f.ad}</b><br><small>${f.e}<br>Örnek: ${f.ornek} · Önemli özellikler: ${f.a.map(x=>ATTR_AD[x]).join(', ')}</small></button>`).join('')}
 <button class="btn ghost" id="vz">Sonra</button>`);$('#vz').onclick=()=>{G._felSor=1;kaydet();kapatModal()};
 $$('[data-fl]').forEach(b=>b.onclick=()=>{const f=FELSEFE[b.dataset.fl];G.felsefe=b.dataset.fl;G._fbH=null;kaydet();
  const m2=modal(`<h3>${f.ik} ${f.ad}</h3><p>Felsefen kaydedildi. Artık teknik ekip adaylarında, kadroda, transferde ve gözlemci raporlarında kimin bu felsefeye uyduğunu göreceksin.</p><p>Bu felsefeye en uygun diziliş <b>${f.diz}</b>, oyun anlayışı <b>${({savunma:'Savunma',dengeli:'Dengeli',hucum:'Hücum'})[f.zih]}</b>. Takıma uygulayalım mı?</p><div class="row"><button class="btn ghost" id="hy">Hayır, kendim ayarlarım</button><button class="btn" id="ev">Evet, uygula</button></div>`);
  $('#hy').onclick=()=>{kapatModal();ciz()};$('#ev').onclick=()=>{G.taktik.dizilis=f.diz;G.taktik.zihniyet=f.zih;G._fbH=null;if(typeof otoKadro==='function')otoKadro();kaydet();kapatModal();toast('Taktik felsefene göre ayarlandı');ciz()}})}
function felsefePanel(){const f=G.felsefe&&FELSEFE[G.felsefe];if(!f)return panel('🧠 Oyun felsefem','<p>Henüz felsefeni seçmedin.</p><button class="btn" id="flsec">Felsefemi seç</button>');
 const tu=takimUyum(),eb=Math.round(felsefeEkipBonus()*1000)/10;const ekipU=Object.entries(G.ekip||{}).map(([r,e])=>`${ekipFelsefe(e)===G.felsefe?'✅':'➖'} ${EKIP_ROL[r].ad}: ${esc(e.ad)} <small class="mut">(${FELSEFE[ekipFelsefe(e)].ad})</small>`).join('<br>');
 return panel(`🧠 Oyun felsefem: ${f.ik} ${f.ad}`,`<p class="mut">${f.e}</p><div class="kv"><p><span>İlk 11'in felsefeye uyumu</span><b>%${tu}</b></p><p><span>Ekip ve taktik uyum bonusu</span><b>+%${eb}</b></p><p><span>Önerilen diziliş</span><b>${f.diz}${G.taktik.dizilis===f.diz?' ✅':''}</b></p></div>
  <div class="bar"><i style="width:${tu}%;background:${tu>=70?'#2e9e6b':tu>=55?'#e8a33d':'#d9534f'}"></i></div><p><small>${ekipU||'Teknik ekipte kimse yok. Teknik Ekip ekranından felsefene uygun hocaları al.'}</small></p><div class="row" style="gap:6px"><button class="mini" id="flsec">Felsefeyi değiştir</button><button class="mini" onclick="heyetToplanti()">🗣 Teknik heyet toplantısı</button></div>`)}

function baskanModal(){const Y=yonetimKurulu();const b=Y[0];const k=benimKulup();
 modal(`<h3>💬 Başkan ${esc(b.ad)} ile görüşme</h3><p class="mut">Güven: %${Math.round(G.menajer.guven)} · Başkanla ilişkin: ${b.iliski>60?'İyi':b.iliski>35?'Normal':'Kötü'} · Transfer bütçesi: ${para(k.tb)}</p>
 <div id="bks" style="max-height:34vh;overflow:auto;background:#f4f7fb;border-radius:10px;padding:8px;margin:6px 0;font-size:14px"><p class="mut">Ne konuşmak istersin?</p></div>
 ${BASKAN_KONU.map(x=>`<button class="btn ghost" style="width:100%;margin:3px 0;text-align:left" data-bk="${x.id}">${x.t}</button>`).join('')}<button class="btn" id="vz" style="width:100%;margin-top:6px">Görüşmeyi bitir</button>`);
 $('#vz').onclick=()=>{kapatModal();if(EKRAN==='kulup')vKulup()};
 $$('[data-bk]').forEach(x=>x.onclick=()=>{const kn=BASKAN_KONU.find(z=>z.id===x.dataset.bk);const c=baskanaSor(kn.id);const d=$('#bks');d.insertAdjacentHTML('beforeend',`<p style="margin:6px 0"><b>Sen:</b> ${kn.t.slice(2).trim()}</p><p style="margin:4px 0 10px">${esc(c)}</p>`);d.scrollTop=d.scrollHeight;
  if(kn.id==='tesis'){kapatModal();git('kulup')}})}

function heyetToplanti(){const R=heyetRaporu();const ad=heyetSozcu();
 const aday=(eski,a)=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin:4px 0"><small>🟢 <a data-oy="${a.id}"><b>${esc(a.ad)}</b></a> · ${MEVKI_AD[a.m]} · ${a.y} yaş · ${esc(a.yk||K(a.k)?.ad||'')} · ${bilinir(a)?yildiz(a.ca):'?'} · ${para(deger(a))}${G.felsefe?' · '+UYUM_AD(uyum(a))[0]:''}</small><button class="mini" data-al="${a.id}" ${eski?`data-sat="${eski.id}"`:''}>${eski?'🔄 Sat, bunu al':'💼 Teklif yap'}</button></div>`;
 const kart=(x,neden)=>`<div class="trapor"><b><a data-oy="${x.p.id}">${esc(x.p.ad)}</a></b> <small class="mut">${MEVKI_AD[x.p.m]} · ${x.p.y} yaş · ${bilinir(x.p)?yildiz(x.p.ca):''} · değeri ${para(deger(x.p))}</small>
   <p><small>"${esc(ad)}: ${neden}"</small></p>
   <div class="row" style="gap:4px;flex-wrap:wrap"><button class="mini" data-hl="${x.p.id}">${G.liste[x.p.id]?'✅ Listede':'📋 Transfer listesine koy'}</button><button class="mini" data-hs="${x.p.id}">💰 Sat</button><button class="mini" data-hk="${x.p.id}">✈️ Kirala</button></div>
   ${x.alt.length?`<p style="margin:6px 0 0"><small><b>Yerine önerimiz:</b></small></p>${x.alt.map(a=>aday(x.p,a)).join('')}`:'<p><small class="mut">Bütçemize uygun daha iyisini bulamadık; gözlemciye araştırma verelim.</small></p>'}</div>`;
 modal(`<h3>🗣 Teknik heyet toplantısı</h3><p class="mut">${esc(ad)} ve ekip masada.${G.felsefe?' Felsefemiz: <b>'+FELSEFE[G.felsefe].ik+' '+FELSEFE[G.felsefe].ad+'</b>':''} Transfer bütçemiz: <b>${para(benimKulup().tb)}</b></p>
 <div style="max-height:62vh;overflow:auto">${R.notlar.map(x=>`<p>• ${haberLink(x)}</p>`).join('')}
 ${R.yildiz.length?`<h4>⭐ Takımı güçlendirecek oyuncular</h4><div class="trapor">${R.yildiz.map(x=>`<p style="margin:2px 0"><small><b>${x.g}</b> — ${esc(x.yerine.ad)}'dan daha iyi:</small></p>${aday(null,x.p)}`).join('')}</div>`:''}
 ${R.yasli.length?`<h4>⏳ Yaşı ilerleyenler — satıp gençleştirelim</h4>${R.yasli.map(x=>kart(x,`${x.p.y} yaşında, bundan sonra düşüşe geçer. Değeri düşmeden satalım, yerine genç ve iyisini alalım.`)).join('')}`:''}
 ${R.uyumsuz.length?`<h4>🔴 Felsefemize uymayanlar — gönderelim</h4>${R.uyumsuz.map(x=>kart(x,x.p.ca>=ust15(x.p)?'İyi oyuncu ama bizim oyunumuza uymuyor. Satıp felsefemize uyanı alalım.':'Hem seviyesi düşük hem oyunumuza uymuyor. Gönderelim.')).join('')}`:G.felsefe?'<p>✅ Kadroda felsefemize ciddi şekilde uymayan oyuncu yok.</p>':''}
 </div><div class="row"><button class="btn ghost" id="vz">Toplantıyı bitir</button>${G.felsefe?'':'<button class="btn" id="flsec2">Felsefemi seç</button>'}</div>`);
 $('#vz').onclick=kapatModal;if($('#flsec2'))$('#flsec2').onclick=felsefeModal;
 $$('.mbox a[data-oy]').forEach(x=>x.onclick=()=>{kapatModal();git('oyuncu',+x.dataset.oy)});
 $$('[data-al]').forEach(b=>b.onclick=()=>{const yeni=P(+b.dataset.al);if(b.dataset.sat){G.liste[+b.dataset.sat]=1;kaydet();toast(`${P(+b.dataset.sat).ad} transfer listesine kondu. Şimdi ${yeni.ad} için teklif:`,3500)}kapatModal();git('oyuncu',yeni.id);setTimeout(()=>{if(yeni.k===null){const e=$('#b_imz');if(e)e.click()}else teklifModal(yeni)},150)});
 $$('[data-hl]').forEach(b=>b.onclick=()=>{const id=+b.dataset.hl;G.liste[id]=1;kaydet();b.textContent='✅ Listede'});
 $$('[data-hs]').forEach(b=>b.onclick=()=>gonderModal(P(+b.dataset.hs),'sat'));$$('[data-hk]').forEach(b=>b.onclick=()=>gonderModal(P(+b.dataset.hk),'kira'))}

/* metne dokununca Chrome'un arama çubuğu açılmasın */
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('selectstart',e=>{if(!e.target.closest||!e.target.closest('input,textarea,[contenteditable]'))e.preventDefault()});

/* ================= haberlerdeki oyuncu ve kulüp adları tıklanabilir ================= */
var HL_CACHE=null;
function haberLink(t){let s=esc(t);const n=Object.keys(G.oy).length+G.kulupler.length;if(!HL_CACHE||HL_CACHE.n!==n){const map=new Map();for(const p of Object.values(G.oy))if(p.ad&&p.ad.length>=5&&p.ad.includes(' '))map.set(esc(p.ad),'o'+p.id);for(const k of G.kulupler)if(k.ad.length>=4)map.set(esc(k.ad),'k'+k.id);
  const keys=[...map.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));HL_CACHE={n,map,re:keys.length?new RegExp('('+keys.join('|')+')','g'):null}}
 if(!HL_CACHE.re)return s;return s.replace(HL_CACHE.re,x=>{const v=HL_CACHE.map.get(x);return v?(v[0]==='o'?`<a class="hl" data-hlo="${v.slice(1)}">${x}</a>`:`<a class="hl" data-hlk="${v.slice(1)}">${x}</a>`):x})}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.hl');if(!a)return;e.preventDefault();e.stopPropagation();kapatModal();if(a.dataset.hlo)git('oyuncu',+a.dataset.hlo);else git('kulupGor',a.dataset.hlk)},true);

/* mesaj metinlerindeki (içinde HTML olabilir) oyuncu/kulüp adlarını tıklanabilir yap; mevcut linklere dokunma */
function htmlLink(h){h=String(h??'');return h.split(/(<a\b[\s\S]*?<\/a>|<[^>]+>)/).map((s,i)=>i%2?s:haberLink(s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'"))).join('')}

/* ================= HER YERDE: ekranda geçen her oyuncu/kulüp adı tıklanabilir ================= */
var LN_CACHE=null;
function lnCache(){const n=Object.keys(G.oy).length+G.kulupler.length;if(LN_CACHE&&LN_CACHE.n===n)return LN_CACHE;const map=new Map();
 for(const p of Object.values(G.oy))if(p.ad&&p.ad.length>=5&&p.ad.includes(' '))map.set(p.ad,'o'+p.id);for(const k of G.kulupler)if(k.ad.length>=4&&!map.has(k.ad))map.set(k.ad,'k'+k.id);
 const keys=[...map.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));LN_CACHE={n,map,re:keys.length?new RegExp('('+keys.join('|')+')','g'):null};return LN_CACHE}
const LN_ATLA='a,button,select,option,input,textarea,label,script,style,.hl,[data-p],[data-ap],[data-gk],[data-mk],[data-ms11],[data-ms2],[data-kl],[data-oy],#mac,.anlat,.skor,.kart';
function domLink(root){if(!root||!G||!G.oy||CANLI)return;const C=lnCache();if(!C.re)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const T=[];let n;
 while(n=w.nextNode()){if(n.nodeValue.length<5)continue;const pe=n.parentElement;if(!pe||pe.closest(LN_ATLA))continue;let tik=false;for(let e=pe;e&&e!==root;e=e.parentElement)if(e.onclick){tik=true;break}if(tik)continue;C.re.lastIndex=0;if(C.re.test(n.nodeValue))T.push(n)}
 for(const t of T){const s=t.nodeValue;C.re.lastIndex=0;const f=document.createDocumentFragment();let last=0,m;while(m=C.re.exec(s)){const v=C.map.get(m[0]);if(!v)continue;
   if(v[0]==='o'&&PARAM===+v.slice(1)&&EKRAN==='oyuncu')continue;
   f.appendChild(document.createTextNode(s.slice(last,m.index)));const a=document.createElement('a');a.className='hl';a.textContent=m[0];if(v[0]==='o')a.dataset.hlo=v.slice(1);else a.dataset.hlk=v.slice(1);f.appendChild(a);last=m.index+m[0].length}
  if(last){f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)}}}
(()=>{let bek=false;const calis=()=>{bek=false;try{domLink(document.querySelector('#ic'));document.querySelectorAll('.mbox').forEach(domLink)}catch(e){}};
 new MutationObserver(()=>{if(!bek){bek=true;requestAnimationFrame(calis)}}).observe(document.body,{childList:true,subtree:true})})();

/* kısa ad: aynı soyadlı başka oyuncu varsa adın baş harfi de yazılır (T. Claes / J. Claes) */
function kisaAd(p){const s=p.ad.split(' ').slice(-1)[0];const ben=G.menajer.kulup;const ayni=kadro(p.k||ben).some(q=>q.id!==p.id&&q.ad.split(' ').slice(-1)[0]===s);return ayni&&p.ad.includes(' ')?p.ad[0]+'. '+s:s}
