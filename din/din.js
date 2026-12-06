/*
 Kur'an metni: Tanzil Quran Text (Uthmani), Copyright (C) 2007 Tanzil Project, https://tanzil.net
 Lisans: Creative Commons Attribution 3.0 - metin değiştirilmeden kopyalanmıştır.
#  verified and continuously monitored by a group of specialists 
#  at Tanzil Project.
#
#  TERMS OF USE:
#
#  - Permission is granted to copy and distribute verbatim copies 
#    of this text, but CHANGING IT IS NOT ALLOWED.
#
#  - This Quran text can be used in any website or application, 
#    provided that its source (Tanzil Project) is clearly indicated, 
#    and a link is made to tanzil.net to enable users to keep
#    track of changes.
#
#  - This copyright notice shall be included in all verbatim copies 
#    of the text, and shall be reproduced appropriately in all files 
#    derived from or containing substantial portion of this text.
#
#  Please check updates at: http://tanzil.net/updates/
#
#====================================================================

*/
'use strict';
const TANZIL={"1": ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ", "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", "مَٰلِكِ يَوْمِ ٱلدِّينِ", "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", "ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ", "صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ"], "103": ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ وَٱلْعَصْرِ", "إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ", "إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ"], "105": ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَٰبِ ٱلْفِيلِ", "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِى تَضْلِيلٍ", "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ", "تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ", "فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍۭ"], "108": ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ", "فَصَلِّ لِرَبِّكَ وَٱنْحَرْ", "إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ"], "112": ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ هُوَ ٱللَّهُ أَحَدٌ", "ٱللَّهُ ٱلصَّمَدُ", "لَمْ يَلِدْ وَلَمْ يُولَدْ", "وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ"], "113": ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", "مِن شَرِّ مَا خَلَقَ", "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ", "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ", "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"], "114": ["بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", "مَلِكِ ٱلنَّاسِ", "إِلَٰهِ ٱلنَّاسِ", "مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ", "ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ", "مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ"]};
/* Kur'an Kursu içerikleri — hikâyeler sahih kaynaklara dayanır, yazar tarafından çocuklar için sadeleştirilmiştir.
   Peygamberimiz ve sahabeler resmedilmez; sahneler yalnızca mekân/manzaradır. */

const SAV='(s.a.v.)';
/* ---------- KISA SURELER (Arapça: Tanzil, birebir) ---------- */
const SURELER=[
 {no:1,n:'Fâtiha Suresi',ok:['Bismillâhirrahmânirrahîm.','Elhamdü lillâhi rabbil âlemîn.','Errahmânir rahîm.','Mâliki yevmid dîn.','İyyâke na\'büdü ve iyyâke neste\'în.','İhdinas sırâtal müstakîm.','Sırâtallezîne en\'amte aleyhim, ğayril mağdûbi aleyhim ve led dâllîn.'],
  an:['Rahmân ve Rahîm olan Allah\'ın adıyla.','Hamd, âlemlerin Rabbi olan Allah\'a mahsustur.','O, çok merhametli, çok bağışlayıcıdır.','Din gününün (hesap gününün) sahibidir.','Yalnız sana ibadet eder, yalnız senden yardım dileriz.','Bizi doğru yola ilet.','Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve yolunu kaybedenlerin yoluna değil.'],
  not:'Kur\'an-ı Kerim\'in ilk suresidir. Her namazda okuruz.'},
 {no:112,n:'İhlâs Suresi',ok:['Kul hüvallâhü ehad.','Allâhüs samed.','Lem yelid ve lem yûled.','Ve lem yekün lehû küfüven ehad.'],
  an:['De ki: O Allah birdir.','Allah Samed\'dir: her şey O\'na muhtaçtır, O hiçbir şeye muhtaç değildir.','O doğurmamış ve doğmamıştır.','Hiçbir şey O\'na denk değildir.'],
  not:'Peygamberimiz '+SAV+', İhlâs suresinin Kur\'an\'ın üçte birine denk olduğunu müjdelemiştir. (Buhârî)'},
 {no:108,n:'Kevser Suresi',ok:['İnnâ a\'taynâkel kevser.','Fesalli li rabbike venhar.','İnne şânieke hüvel ebter.'],
  an:['Şüphesiz biz sana Kevser\'i (pek çok iyilik ve güzellik) verdik.','O hâlde Rabbin için namaz kıl ve kurban kes.','Asıl soyu kesik olan, sana kin besleyendir.'],not:'Kur\'an\'ın en kısa suresidir: sadece 3 ayet.'},
 {no:103,n:'Asr Suresi',ok:['Vel asr.','İnnel insâne lefî husr.','İllellezîne âmenû ve amilüs sâlihâti ve tevâsav bil hakkı ve tevâsav bis sabr.'],
  an:['Asra (zamana) yemin olsun ki,','İnsan gerçekten ziyandadır (kayıptadır).','Ancak iman edip iyi işler yapanlar, birbirlerine doğruyu ve sabrı tavsiye edenler bunun dışındadır.'],not:'Zamanı iyi kullanmayı ve birbirimize iyiliği öğütlemeyi anlatır.'},
 {no:105,n:'Fil Suresi',ok:['Elem tera keyfe fe\'ale rabbüke bi ashâbil fîl.','Elem yec\'al keydehüm fî tadlîl.','Ve ersele aleyhim tayran ebâbîl.','Termîhim bi hıcâratin min siccîl.','Fece\'alehüm ke asfin me\'kûl.'],
  an:['Rabbinin fil sahiplerine ne yaptığını görmedin mi?','Onların tuzaklarını boşa çıkarmadı mı?','Üzerlerine sürü sürü kuşlar gönderdi.','O kuşlar onlara pişmiş çamurdan taşlar atıyordu.','Sonunda Allah onları yenmiş ekin yaprağı gibi yaptı.'],
  not:'Kâbe\'yi yıkmaya gelen fil ordusunu anlatır. Peygamberimiz '+SAV+' bu olayın yaşandığı yıl (Fil Yılı) doğmuştur.'},
 {no:113,n:'Felak Suresi',ok:['Kul eûzü bi rabbil felak.','Min şerri mâ halak.','Ve min şerri ğâsikın izâ vekab.','Ve min şerrin neffâsâti fil ukad.','Ve min şerri hâsidin izâ hased.'],
  an:['De ki: Sabahın Rabbine sığınırım,','Yarattığı şeylerin kötülüğünden,','Karanlığı çöktüğünde gecenin kötülüğünden,','Düğümlere üfleyenlerin kötülüğünden,','Ve kıskandığı zaman kıskancın kötülüğünden.'],not:'Peygamberimiz '+SAV+' her gece yatmadan önce İhlâs, Felak ve Nâs surelerini okurdu. (Buhârî)'},
 {no:114,n:'Nâs Suresi',ok:['Kul eûzü bi rabbin nâs.','Melikin nâs.','İlâhin nâs.','Min şerril vesvâsil hannâs.','Ellezî yüvesvisü fî sudûrin nâs.','Minel cinneti ven nâs.'],
  an:['De ki: İnsanların Rabbine sığınırım,','İnsanların Melik\'ine (gerçek hükümdarına),','İnsanların İlâh\'ına,','Sinsi vesvesecinin kötülüğünden,','O ki insanların kalplerine kötü düşünceler fısıldar,','Gerek cinlerden gerek insanlardan.'],not:'Kur\'an-ı Kerim\'in son suresidir.'}];

/* ---------- HADİSLER (sahih kaynaklardan, anlam olarak) ---------- */
const HADIS=[
 {t:'Sizin en hayırlınız, Kur\'an\'ı öğrenen ve öğretendir.',k:'Buhârî',a:'Kur\'an kursuna gitmek, öğrendiklerini kardeşlerine öğretmek çok değerli bir iştir.'},
 {t:'Hediyeleşin ki birbirinizi sevesiniz.',k:'Buhârî, el-Edebü\'l-Müfred',a:'Küçük bir hediye bile kalpleri birbirine yakınlaştırır.'},
 {t:'Allah güzeldir, güzelliği sever.',k:'Müslim',a:'Temiz, düzenli ve güzel olmak; güzel şeyler yapmak Allah\'ın sevdiği şeylerdendir.'},
 {t:'Kardeşinin yüzüne gülümsemen sadakadır.',k:'Tirmizî',a:'Sadaka sadece para vermek değildir. Bir gülümseme bile iyiliktir.'},
 {t:'Güzel söz sadakadır.',k:'Buhârî, Müslim',a:'Tatlı ve kibar konuşmak da bir iyiliktir.'},
 {t:'Kolaylaştırınız, zorlaştırmayınız; müjdeleyiniz, nefret ettirmeyiniz.',k:'Buhârî',a:'İnsanlara yardımcı olmalı, işlerini kolaylaştırmalıyız.'},
 {t:'Merhamet etmeyene merhamet olunmaz.',k:'Buhârî, Müslim',a:'İnsanlara ve hayvanlara şefkat gösterene Allah da merhamet eder.'},
 {t:'Temizlik imanın yarısıdır.',k:'Müslim',a:'Bedenimizi, elbisemizi ve çevremizi temiz tutmak imanın bir parçasıdır.'},
 {t:'Müslüman, elinden ve dilinden insanların güvende olduğu kimsedir.',k:'Buhârî, Müslim',a:'Ne elimizle ne de sözümüzle kimseyi incitmemeliyiz.'},
 {t:'Sizden biriniz, kendisi için istediğini kardeşi için de istemedikçe gerçek anlamda iman etmiş olmaz.',k:'Buhârî, Müslim',a:'Kendimiz için istediğimiz güzellikleri başkaları için de istemeliyiz.'},
 {t:'Güçlü kişi güreşte rakibini yenen değil, öfkelendiğinde kendine hâkim olandır.',k:'Buhârî, Müslim',a:'Asıl kahramanlık sinirlendiğinde sakin kalabilmektir.'},
 {t:'Allah sizin dış görünüşünüze ve mallarınıza bakmaz; kalplerinize ve yaptıklarınıza bakar.',k:'Müslim',a:'Önemli olan iyi bir kalbe sahip olmak ve iyilik yapmaktır.'},
 {t:'Ameller niyetlere göredir.',k:'Buhârî, Müslim',a:'Bir işi hangi niyetle yaptığımız çok önemlidir.'},
 {t:'Küçüklerimize merhamet etmeyen, büyüklerimize saygı göstermeyen bizden değildir.',k:'Tirmizî',a:'Kardeşlerimizi sevmeli, büyüklerimize saygılı olmalıyız.'}];

/* ---------- HİKÂYELER ----------
   sc: sahne türü (yalnızca mekân); src: kaynak; k: 'kucuk' (Asel), 'buyuk' (Erva), 'her' (ikisi) */
const HIKAYE=[
/* ===== ASEL (7-8 yaş) ===== */
{id:'h_dogum',k:'kucuk',t:'Sevgili Peygamberimiz Doğuyor',sc:'mekke',src:'Siyer kaynakları',p:[
 'Çok uzun yıllar önce, Mekke adında bir şehirde çok güzel bir bebek dünyaya geldi.',
 'Babası Abdullah, o doğmadan önce vefat etmişti. Annesinin adı Âmine idi.',
 'Dedesi Abdülmuttalib torununu kucağına aldı, Kâbe\'ye götürdü ve ona Muhammed adını verdi. Muhammed, "çok övülen" demektir.',
 'O zamanlar Mekkeliler bebeklerini, temiz havada büyüsünler diye çölde yaşayan sütannelere verirdi. Küçük Muhammed\'in sütannesi Halime idi.',
 'Halime, bu bebek evlerine geldikten sonra evlerine bereket dolduğunu anlatırdı.',
 'İşte bu bebek büyüyünce Allah\'ın son peygamberi oldu: Sevgili Peygamberimiz Hz. Muhammed '+SAV+'.'],
 ders:'Peygamberimiz '+SAV+' Mekke\'de doğdu. Adı "çok övülen" demektir.',
 quiz:[['Peygamberimiz '+SAV+' hangi şehirde doğdu?','Mekke',['Medine','İstanbul']],['Peygamberimizin annesinin adı nedir?','Âmine',['Halime','Hatice']]]},
{id:'h_emin',k:'her',t:'Herkesin Güvendiği İnsan',sc:'kabe',src:'Siyer kaynakları, Ahmed b. Hanbel',p:[
 'Peygamberimiz '+SAV+' gençken Mekke\'de herkes ona güvenirdi. Hiç yalan söylemezdi, sözünü hep tutardı. Bu yüzden ona "Muhammedü\'l-Emîn" yani "güvenilir Muhammed" derlerdi.',
 'Bir gün Mekkeliler Kâbe\'yi yeniden onarıyorlardı. Sıra, Kâbe\'nin köşesindeki değerli siyah taşı, Hacerü\'l-Esved\'i yerine koymaya geldi.',
 'Her kabile "Bu şerefli işi biz yapacağız!" dedi. Tartışma büyüdü, neredeyse kavga çıkacaktı.',
 'Sonunda yaşlı biri "Yarın sabah Kâbe\'ye ilk kim girerse o karar versin" dedi. Herkes kabul etti.',
 'Sabah ilk gelen Muhammed '+SAV+' oldu. Herkes sevindi: "Bu Emîn\'dir, onun kararına razıyız!"',
 'Peygamberimiz '+SAV+' yere bir örtü serdi, taşı örtünün ortasına koydu. Her kabileden birine örtünün bir ucundan tutmasını söyledi.',
 'Hep birlikte taşı kaldırdılar. Taş yerine gelince Peygamberimiz '+SAV+' onu kendi elleriyle yerine yerleştirdi. Kimse küsmedi, herkes mutlu oldu.'],
 ders:'Dürüst olan insana herkes güvenir. Akıllıca bir fikirle kavgalar barışa dönüşebilir.',
 quiz:[['Peygamberimize '+SAV+' neden "Emîn" denirdi?','Çünkü hiç yalan söylemezdi, herkes ona güvenirdi',['Çünkü çok zengindi','Çünkü çok güçlüydü']],['Peygamberimiz '+SAV+' taşı taşırken herkesi nasıl mutlu etti?','Taşı bir örtüye koyup herkesin birlikte taşımasını sağladı',['Taşı tek başına taşıdı','Kura çekti']],['Hacerü\'l-Esved nedir?','Kâbe\'nin köşesindeki siyah taş',['Bir kuyunun adı','Bir dağın adı']]]},
{id:'h_selam',k:'kucuk',t:'Çocuklara Selam Veren Peygamber',sc:'medine',src:'Buhârî, Müslim',p:[
 'Enes adında küçük bir çocuk, on yıl boyunca Peygamberimizin '+SAV+' yanında yaşadı ve ona yardım etti.',
 'Enes büyüyünce şöyle anlattı: "On yıl boyunca bana bir kez bile \'öf\' demedi. Bir şeyi yaptığımda \'Neden yaptın?\', yapmadığımda \'Neden yapmadın?\' demedi."',
 'Enes bir şey daha anlatırdı: Peygamberimiz '+SAV+' oynayan çocukların yanından geçerken durur ve onlara gülümseyerek selam verirdi.',
 'Çocuklar çok sevinirdi. Çünkü bu, onları ne kadar çok sevdiğini gösteriyordu.'],
 ders:'Peygamberimiz '+SAV+' çocukları çok severdi. Biz de herkese selam verelim, kimseyi kırmayalım.',
 quiz:[['Peygamberimiz '+SAV+' çocukların yanından geçerken ne yapardı?','Onlara selam verirdi',['Onları görmezden gelirdi','Onlara kızardı']],['Enes kaç yıl Peygamberimizin yanında kaldı?','On yıl',['Bir yıl','Üç gün']]]},
{id:'h_secde',k:'kucuk',t:'Secdedeki Küçük Torun',sc:'medine',src:'Nesâî (sahih)',p:[
 'Peygamberimiz '+SAV+' torunları Hasan ve Hüseyin\'i çok severdi.',
 'Bir gün cemaate namaz kıldırıyordu. Secdeye vardığında küçük torunu gelip sırtına çıktı.',
 'Peygamberimiz '+SAV+' torunu düşmesin, oyunu bozulmasın diye secdede uzun süre bekledi.',
 'Namaz bitince insanlar "Ey Allah\'ın Resûlü, secdeyi çok uzattınız" dediler.',
 'Peygamberimiz '+SAV+' gülümseyerek "Torunum sırtıma binmişti. Acele ettirip onu üzmek istemedim" dedi.'],
 ders:'Peygamberimiz '+SAV+' çocuklara karşı çok şefkatliydi.',
 quiz:[['Peygamberimiz '+SAV+' secdeyi neden uzattı?','Torunu sırtındaydı, onu üzmek istemedi',['Yorulmuştu','Uyumuştu']]]},
{id:'h_kus',k:'kucuk',t:'Anne Kuş',sc:'kus',src:'Ebû Dâvûd',p:[
 'Bir yolculukta Peygamberimiz '+SAV+' ve arkadaşları bir yerde mola verdiler.',
 'Arkadaşları bir kuş yuvası gördüler, içinde iki yavru vardı. Yavruları alıp yanlarına getirdiler.',
 'Az sonra anne kuş geldi. Yavrularını bulamayınca telaşla kanat çırparak etraflarında dönmeye başladı.',
 'Peygamberimiz '+SAV+' bunu görünce "Bu kuşu yavrularıyla kim üzdü? Yavrularını hemen ona geri verin!" dedi.',
 'Yavrular yuvaya geri kondu. Anne kuş da yavrularına kavuştu.'],
 ders:'Hayvanların da duyguları vardır. Onları üzmemeli, onlara iyi davranmalıyız.',
 quiz:[['Peygamberimiz '+SAV+' anne kuşu görünce ne dedi?','Yavrularını ona geri verin',['Kuşu da yakalayın','Kuşu kovalayın']],['Bu hikâye bize ne öğretiyor?','Hayvanlara şefkatli olmayı',['Kuş yakalamayı','Yuva yapmayı']]]},
{id:'h_kopek',k:'her',t:'Susamış Köpek',sc:'kuyu',src:'Buhârî, Müslim',p:[
 'Peygamberimiz '+SAV+' arkadaşlarına bir hikâye anlattı:',
 '"Bir adam sıcak bir günde yolda yürürken çok susadı. Bir kuyu buldu, içine indi ve su içti."',
 '"Kuyudan çıkınca bir köpek gördü. Köpek susuzluktan dilini çıkarmış, nemli toprağı yalıyordu."',
 '"Adam, \'Bu köpek de benim gibi çok susamış\' dedi. Yeniden kuyuya indi, ayakkabısını suyla doldurdu, ağzıyla tutarak yukarı çıktı ve köpeğe su içirdi."',
 '"Allah bu adamın yaptığı iyiliği kabul etti ve onu bağışladı."',
 'Arkadaşları sordu: "Ey Allah\'ın Resûlü, hayvanlara yaptığımız iyilikten de sevap var mı?" Peygamberimiz '+SAV+' "Her canlıya yapılan iyilikte sevap vardır" buyurdu.'],
 ders:'Bir kediye su vermek, bir kuşa yem atmak bile Allah\'ın sevdiği iyiliklerdendir.',
 quiz:[['Adam köpeğe suyu neyle taşıdı?','Ayakkabısıyla',['Kovayla','Şişeyle']],['Hayvanlara yapılan iyilikte sevap var mı?','Evet, her canlıya yapılan iyilikte sevap vardır',['Hayır, yoktur','Sadece kediler için vardır']]]},
{id:'h_kutuk',k:'her',t:'Ağlayan Hurma Kütüğü',sc:'hurma',src:'Buhârî',p:[
 'Medine\'deki mescidin direkleri hurma ağacı gövdelerinden yapılmıştı.',
 'Peygamberimiz '+SAV+' cuma günleri konuşma yaparken bu hurma kütüklerinden birine yaslanırdı.',
 'Cemaat çoğalınca herkes onu daha iyi görsün ve duysun diye ona basamaklı bir minber yaptılar.',
 'Peygamberimiz '+SAV+' ilk kez minbere çıktığında, yaslandığı o hurma kütüğünden bir ses yükseldi. Kütük, annesinden ayrılmış küçük bir çocuk gibi inliyordu!',
 'Mescitteki herkes bu sesi duydu. Peygamberimiz '+SAV+' minberden indi, kütüğe gidip ona elini koydu ve onu kucakladı.',
 'Kütük, susturulmaya çalışılan bir çocuk gibi yavaş yavaş sakinleşti ve sustu.'],
 ders:'Peygamberimizi '+SAV+' sadece insanlar değil, bir ağaç kütüğü bile çok sevmişti.',
 quiz:[['Kütük neden inledi?','Peygamberimiz artık ona yaslanmadığı için',['Rüzgâr estiği için','Kırıldığı için']],['Peygamberimiz '+SAV+' kütüğü nasıl sakinleştirdi?','Yanına gidip ona sarıldı',['Onu kesti','Üzerine su döktü']]]},
{id:'h_diken',k:'kucuk',t:'Yoldaki Dikenli Dal',sc:'yol',src:'Buhârî, Müslim',p:[
 'Peygamberimiz '+SAV+' bir gün şu hikâyeyi anlattı:',
 '"Bir adam yolda yürürken yolun ortasında dikenli bir dal gördü."',
 '"\'Bu dal buradan geçenlerin ayağına batabilir\' diye düşündü ve dalı alıp yolun kenarına attı."',
 '"Allah, bu adamın yaptığı bu güzel işten çok razı oldu ve onu bağışladı."',
 'Peygamberimiz '+SAV+' başka bir sözünde de, yoldan insanlara zarar veren bir şeyi kaldırmanın imandan olduğunu söylemiştir.'],
 ders:'Yere düşmüş bir taşı, bir camı ya da çöpü kaldırmak bile büyük bir iyiliktir.',
 quiz:[['Adam yolda ne gördü?','Dikenli bir dal',['Bir hazine','Bir kedi']],['Yoldan zararlı bir şeyi kaldırmak nedir?','İmandan olan güzel bir iyilik',['Gereksiz bir iş','Yasak bir şey']]]},
{id:'h_hira_k',k:'kucuk',t:'Hira Mağarası ve "Oku!"',sc:'dag',src:'Buhârî',p:[
 'Peygamberimiz '+SAV+' Mekke yakınındaki Nur Dağı\'nda bulunan küçük Hira Mağarası\'na giderdi. Orada sessizce düşünür, Allah\'a yönelirdi.',
 'Kırk yaşındayken bir gece, Hira Mağarası\'nda melek Cebrâil ona geldi ve "Oku!" dedi.',
 'Peygamberimiz '+SAV+' "Ben okuma bilmem" dedi. Melek, Kur\'an\'ın ilk ayetlerini okudu: "Yaratan Rabbinin adıyla oku!"',
 'Böylece Kur\'an-ı Kerim indirilmeye başladı. Kur\'an\'ın ilk kelimesi "Oku!" oldu.',
 'Peygamberimiz '+SAV+' evine dönünce eşi Hz. Hatice onu sakinleştirdi ve ona ilk inanan kişi oldu.'],
 ders:'Kur\'an\'ın ilk emri "Oku!"dur. Okumak ve öğrenmek çok değerlidir.',
 quiz:[['Kur\'an\'ın ilk kelimesi nedir?','Oku',['Yaz','Koş']],['İlk ayetler hangi mağarada indi?','Hira',['Sevr','Uhud']]]},

/* ===== ERVA (10-11 yaş) ===== */
{id:'h_cocukluk',k:'buyuk',t:'Yetim Büyüyen Peygamber',sc:'mekke',src:'Siyer kaynakları; Buhârî',p:[
 'Peygamberimiz Hz. Muhammed '+SAV+', Fil Yılı\'nda (milâdi 571) Mekke\'de doğdu. Babası Abdullah, o doğmadan birkaç ay önce vefat etmişti.',
 'Çocukluğunun ilk yıllarını çölde, sütannesi Halime\'nin yanında geçirdi. Çölün temiz havası ve saf Arapçası onun büyümesine katkı sağladı.',
 'Altı yaşındayken annesi Âmine ile Medine\'ye akrabalarını ziyarete gitti. Dönüş yolunda, Ebvâ denilen yerde annesi hastalanıp vefat etti. Küçük Muhammed artık hem annesiz hem babasızdı.',
 'Onu dedesi Abdülmuttalib yanına aldı ve çok sevdi. Ama iki yıl sonra dedesi de vefat etti. Sekiz yaşındaki Muhammed\'i bu kez amcası Ebû Tâlib büyüttü.',
 'Amcası zengin değildi. Küçük Muhammed ona yardım etmek için Mekke\'nin dışında koyun güttü. Peygamberimiz '+SAV+' ileride "Allah\'ın gönderdiği her peygamber koyun gütmüştür" buyuracaktı.',
 'Gençliğinde Mekke\'de haksızlığa uğrayanları korumak için kurulan bir topluluğa katıldı. Ticaretle uğraştı, dürüstlüğüyle tanındı.',
 'Zorluklarla dolu bir çocukluk geçirdi ama hiçbir zaman merhametini ve dürüstlüğünü kaybetmedi. Belki de bu yüzden ömrü boyunca yetimleri, yoksulları ve yalnızları hep korudu.'],
 ders:'Zorluklar insanı yıldırmamalı; tam tersine başkalarının derdini anlayan, şefkatli biri yapabilir.',
 quiz:[['Peygamberimiz '+SAV+' annesini kaç yaşında kaybetti?','6',['3','12']],['Dedesinin vefatından sonra onu kim büyüttü?','Amcası Ebû Tâlib',['Sütannesi Halime','Dayısı']],['Peygamberimiz '+SAV+' çocukken amcasına yardım etmek için ne iş yaptı?','Koyun güttü',['Demircilik','Balıkçılık']]]},
{id:'h_hira',k:'buyuk',t:'Hira\'daki Ses ve Hz. Hatice\'nin Sözleri',sc:'dag',src:'Buhârî, Müslim',p:[
 'Peygamberimiz '+SAV+' otuzlu yaşlarının sonunda yalnız kalmayı sever olmuştu. Nur Dağı\'ndaki Hira Mağarası\'na çıkar, günlerce orada Allah\'ı düşünür, ibadet ederdi.',
 'Kırk yaşındayken Ramazan ayında bir gece Cebrâil (a.s.) geldi ve "Oku!" dedi. Peygamberimiz '+SAV+' "Ben okuma bilmem" diye cevap verdi.',
 'Melek onu sıkıca kucakladı ve bıraktı, tekrar "Oku!" dedi. Bu üç kez oldu. Sonunda melek Alak suresinin ilk ayetlerini okudu: "Yaratan Rabbinin adıyla oku! O, insanı bir aleka\'dan yarattı. Oku! Rabbin sonsuz kerem sahibidir. O, kalemle yazmayı öğretendir. İnsana bilmediklerini öğretendir."',
 'Peygamberimiz '+SAV+' heyecan içinde, kalbi titreyerek eve döndü ve "Beni örtün, beni örtün" dedi. Eşi Hz. Hatice onu örttü, sakinleşmesini bekledi.',
 'Olanları anlatınca Hz. Hatice ona şu muhteşem sözleri söyledi: "Hayır, vallahi Allah seni asla utandırmaz! Çünkü sen akrabalarını gözetirsin, güçsüzün yükünü taşırsın, yoksula yardım edersin, misafiri ağırlarsın, haklı olanın yanında durursun."',
 'Hz. Hatice ona ilk inanan kişi oldu. Böylece insanlığa rehber olacak Kur\'an-ı Kerim, "Oku!" emriyle indirilmeye başladı.'],
 ders:'Kur\'an\'ın ilk emri okumaktır. Ayrıca iyilik yapan bir insan, zor anlarında yalnız kalmaz; Hz. Hatice bunu Peygamberimizin '+SAV+' güzel ahlakından anlamıştı.',
 quiz:[['İlk inen ayetler hangi surenin başıdır?','Alak',['Fâtiha','İhlâs']],['Peygamberimize '+SAV+' ilk inanan kişi kimdir?','Hz. Hatice',['Hz. Ebû Bekir','Hz. Ali']],['Hz. Hatice, Allah\'ın Peygamberimizi neden utandırmayacağını söyledi?','Çünkü o iyilik yapan, yardımsever biriydi',['Çünkü o zengindi','Çünkü o güçlüydü']]]},
{id:'h_taif',k:'buyuk',t:'Taif\'te Bir Merhamet Dersi',sc:'taif',src:'Buhârî, Müslim',p:[
 'Mekke\'de İslam\'ı anlatmak çok zorlaşmıştı. Peygamberimiz '+SAV+' umutla, yemyeşil bağları olan Taif şehrine gitti ve oranın ileri gelenlerini Allah\'a inanmaya davet etti.',
 'Ama Taifliler onu dinlemediler. Daha da kötüsü, çocukları ve kötü niyetli kişileri peşine takıp ona taş attırdılar. Peygamberimiz '+SAV+' yaralı ve çok üzgün bir hâlde şehirden ayrıldı.',
 'Hz. Âişe annemiz yıllar sonra ona "Hayatında Uhud\'dan daha zor bir gün yaşadın mı?" diye sordu. Peygamberimiz '+SAV+' Taif dönüşü yaşadıklarını anlattı:',
 '"Üzüntü içinde yürüyordum. Başımı kaldırdığımda bir bulutun beni gölgelediğini gördüm. Orada Cebrâil vardı. Bana \'Allah, kavminin sana söylediklerini duydu. Sana dağlar meleğini gönderdi\' dedi."',
 '"Dağlar meleği bana selam verdi ve \'İstersen şu iki dağı onların üzerine kapatayım\' dedi."',
 'Peygamberimizin '+SAV+' cevabı şuydu: "Hayır! Ben Allah\'ın onların soyundan, yalnız Allah\'a ibadet eden ve O\'na hiçbir şeyi ortak koşmayan insanlar çıkarmasını umarım."',
 'Ona taş atanlara bile beddua etmedi. Gerçekten de yıllar sonra Taifliler Müslüman oldu.'],
 ders:'Peygamberimiz '+SAV+' "âlemlere rahmet" olarak gönderilmişti. Bize kötülük yapanlara bile iyilik dilemek büyüklüktür.',
 quiz:[['Dağlar meleği Peygamberimize '+SAV+' ne teklif etti?','Taiflilerin üzerine iki dağı kapatmayı',['Ona hazine vermeyi','Onu Mekke\'ye uçurmayı']],['Peygamberimiz '+SAV+' bu teklife nasıl cevap verdi?','Hayır dedi, onların soyundan inananlar çıkmasını umdu',['Kabul etti','Düşüneceğini söyledi']],['Bu hikâyede en çok öne çıkan özellik hangisidir?','Merhamet ve affedicilik',['Öfke','İntikam']]]},
{id:'h_hicret',k:'buyuk',t:'Hicret: Mağaradaki İki Dost',sc:'gece',src:'Buhârî, Müslim; Tevbe Suresi 40. ayet',p:[
 'Mekkeli müşrikler Müslümanlara çok eziyet ediyordu. Allah, Peygamberimize '+SAV+' Medine\'ye göç etme izni verdi. Bu göçe "hicret" denir.',
 'Peygamberimiz '+SAV+' en yakın dostu Hz. Ebû Bekir ile birlikte gece gizlice yola çıktı. İzlerini kaybettirmek için önce Mekke\'nin güneyindeki Sevr Dağı\'nda bir mağaraya saklandılar ve orada üç gün kaldılar.',
 'Müşrikler onları her yerde aradı. Bir ara mağaranın ağzına kadar geldiler. Hz. Ebû Bekir onların ayaklarını görüyordu ve fısıldadı: "Ey Allah\'ın Resûlü, biri eğilip ayaklarının altına baksa bizi görecek!"',
 'Peygamberimiz '+SAV+' sakin bir sesle cevap verdi: "Ey Ebû Bekir, üçüncüleri Allah olan iki kişi hakkında ne düşünürsün? Üzülme, Allah bizimle beraberdir." Bu söz Kur\'an\'da da anlatılır.',
 'Arayanlar onları göremeden geri döndüler. Yolculuk sırasında Sürâka adında bir atlı, ödül kazanmak için onları yakalamaya geldi. Ama atının ayakları üst üste kuma gömüldü. Sürâka bunun bir işaret olduğunu anladı ve güvence isteyip geri döndü.',
 'Medineliler günlerce, her sabah şehrin dışına çıkıp sıcak bastırana kadar Peygamberimizi '+SAV+' beklediler. Sonunda geldiğinde Medine\'de büyük bir sevinç yaşandı; sahabeler Medinelilerin hiçbir şeye bu kadar sevindiğini görmediklerini anlatırlar.'],
 ders:'Gerçek dost zor günde yanında olandır. Allah\'a güvenen insan en zor anda bile sakin kalabilir: "Üzülme, Allah bizimle."',
 quiz:[['Hicret ne demektir?','Mekke\'den Medine\'ye göç',['Bir bayram','Bir namaz çeşidi']],['Peygamberimiz '+SAV+' hicrette kiminle birlikteydi?','Hz. Ebû Bekir',['Hz. Ömer','Hz. Hamza']],['Mağarada Peygamberimiz '+SAV+' Hz. Ebû Bekir\'e ne dedi?','Üzülme, Allah bizimle beraberdir',['Hemen kaçalım','Sessiz ol, korkuyorum']]]},
{id:'h_mescid',k:'buyuk',t:'Mescid-i Nebevî Yapılıyor',sc:'hurma',src:'Buhârî',p:[
 'Peygamberimiz '+SAV+' Medine\'ye vardığında herkes "Bizim evimizde kalın!" diye ricada bulunuyordu. Peygamberimiz '+SAV+' kimseyi kırmamak için devesinin yularını bıraktı ve devenin çöktüğü yere yerleşeceğini söyledi.',
 'Deve, iki yetim çocuğa ait bir hurma kurutma alanında çöktü. Peygamberimiz '+SAV+' burayı mescit yapmak istedi.',
 'Çocukların yakınları arsayı hediye etmek istediler. Ama Peygamberimiz '+SAV+' yetimlerin hakkını yemek istemedi ve arsanın bedelini ödeyerek satın aldı.',
 'Mescit kerpiçten yapıldı; direkleri hurma gövdeleri, çatısı hurma dallarıydı. Peygamberimiz '+SAV+' "Ben peygamberim, siz çalışın" demedi; arkadaşlarıyla birlikte kendisi de kerpiç taşıdı.',
 'Çalışırken hep birlikte "Allah\'ım! Asıl hayat ahiret hayatıdır; Ensar\'ı ve Muhacirleri bağışla" diye dua ediyorlardı.',
 'Bu sade mescit, Medine\'nin kalbi oldu: Hem ibadet edilen, hem ders yapılan, hem de yoksulların barındığı bir yer. Bugün Mescid-i Nebevî, dünyanın en büyük camilerinden biridir.'],
 ders:'Yetimin hakkını gözetmek ve birlikte çalışmak çok önemlidir. Liderlik, herkesle birlikte omuz omuza çalışmaktır.',
 quiz:[['Peygamberimiz '+SAV+' arsayı neden parasıyla satın aldı?','Yetimlerin hakkını korumak için',['Ucuz olduğu için','Hediye kabul etmediği için']],['Mescidin direkleri neyden yapılmıştı?','Hurma ağacı gövdelerinden',['Mermerden','Demirden']],['Mescit yapılırken Peygamberimiz '+SAV+' ne yaptı?','Kendisi de kerpiç taşıdı',['Sadece izledi','Başka şehre gitti']]]},
{id:'h_bedevi',k:'buyuk',t:'Mescitteki Bedevî',sc:'medine',src:'Buhârî, Müslim',p:[
 'Bir gün çölden gelen bir bedevî, Medine\'deki mescide girdi. Şehir hayatını ve mescidin kurallarını bilmiyordu.',
 'Mescidin bir köşesine geçip küçük abdestini yapmaya başladı! Bunu gören sahabeler çok kızdı ve ona bağırarak üzerine yürüdüler.',
 'Peygamberimiz '+SAV+' hemen "Onu bırakın, işini yarıda kesmeyin" dedi. Adam işini bitirince bir kova su getirtti ve oraya döktürdü.',
 'Sonra arkadaşlarına döndü: "Siz kolaylaştırıcılar olarak gönderildiniz, zorlaştırıcılar olarak değil."',
 'Ardından bedevîyi yanına çağırdı ve ona kızmadan, yumuşak bir dille mescitlerin namaz kılmak, Allah\'ı anmak ve Kur\'an okumak için yapıldığını, böyle şeyler için uygun olmadığını açıkladı.',
 'Bedevî, kendisine bu kadar nazik davranılmasından çok etkilendi.'],
 ders:'Hata yapan birine bağırmak yerine sakince ve sevgiyle doğruyu öğretmek, Peygamberimizin '+SAV+' yoludur.',
 quiz:[['Sahabeler bedevîye kızınca Peygamberimiz '+SAV+' ne dedi?','Onu bırakın',['Onu dışarı atın','Onu cezalandırın']],['"Siz kolaylaştırıcılar olarak gönderildiniz" sözü ne anlatır?','İnsanlara yumuşak ve yardımcı davranmayı',['Hiç kural olmamasını','İşleri ertelemeyi']]]},
{id:'h_sut',k:'buyuk',t:'Bir Kâse Süt',sc:'sut',src:'Buhârî',p:[
 'Ebû Hüreyre, Peygamberimizin '+SAV+' yanından ayrılmayan, hadis öğrenmeye kendini adamış fakir bir sahabeydi. Bir gün açlıktan midesine taş bağlamış, yolda bekliyordu.',
 'Peygamberimiz '+SAV+' onu görünce yüzünden aç olduğunu anladı, gülümsedi ve "Benimle gel" dedi. Evde birinin hediye ettiği bir kâse süt vardı.',
 'Peygamberimiz '+SAV+' "Git, Suffe ehlini (mescitte kalan fakir öğrencileri) çağır" dedi. Ebû Hüreyre içinden "Bu az süt onlara ne yeter ki? Keşke önce ben içseydim" diye geçirdi ama sözü dinledi.',
 'Herkes gelince Peygamberimiz '+SAV+' kâseyi Ebû Hüreyre\'ye verdi ve "Onlara dağıt" dedi. Ebû Hüreyre kâseyi sırayla herkese uzattı. Her biri doyana kadar içti ve kâseyi geri verdi.',
 'Sonunda herkes doydu. Peygamberimiz '+SAV+' gülümseyerek "Şimdi sen iç" dedi. Ebû Hüreyre içti, içti... "İç" dedikçe yine içti ve sonunda "Seni hak ile gönderene yemin olsun ki artık içecek yerim kalmadı" dedi.',
 'En son Peygamberimiz '+SAV+' Allah\'a hamd etti, besmele çekti ve kalan sütü kendisi içti.'],
 ders:'Paylaşılan nimet bereketlenir. Peygamberimiz '+SAV+' her zaman önce başkalarını düşünür, kendisi en son içerdi.',
 quiz:[['Peygamberimiz '+SAV+' sütü kime dağıttırdı?','Suffe ehline (mescitteki fakir öğrencilere)',['Sadece Ebû Hüreyre\'ye','Pazardaki insanlara']],['Sütü en son kim içti?','Peygamberimiz '+SAV,['Ebû Hüreyre','Hiç kimse']],['Bu hikâyenin dersi nedir?','Paylaşmak bereket getirir, önce başkalarını düşünmek güzeldir',['Önce kendini düşünmek','Az yemek']]]},
{id:'h_fetih',k:'buyuk',t:'Mekke\'nin Fethi ve Büyük Af',sc:'kabe',src:'Buhârî, Müslim; İsrâ Suresi 81. ayet',p:[
 'Hicretten sekiz yıl sonra Peygamberimiz '+SAV+', on bin kişilik bir orduyla Mekke\'ye doğru yola çıktı. Mekkeliler anlaşmayı bozmuştu.',
 'Peygamberimiz '+SAV+' kan dökülmesini hiç istemiyordu. Şehre girmeden önce şunu ilan ettirdi: "Ebû Süfyân\'ın evine giren güvendedir. Evinin kapısını kapatan güvendedir. Mescid-i Haram\'a giren güvendedir."',
 'Böylece Mekke neredeyse hiç savaşılmadan fethedildi. Peygamberimiz '+SAV+' şehre büyük bir tevazu içinde, başını eğerek girdi.',
 'Kâbe\'ye gitti. Kâbe\'nin etrafında yüzlerce put vardı. Elindeki değnekle putlara dokunup onları yıkarken şu ayeti okuyordu: "Hak geldi, bâtıl yok oldu. Şüphesiz bâtıl yok olmaya mahkûmdur."',
 'Yıllarca ona ve Müslümanlara eziyet eden, onu yurdundan çıkaran Mekkeliler korku içinde bekliyordu. Peygamberimiz '+SAV+' intikam almadı; onları affetti.',
 'Hz. Bilâl Kâbe\'nin üzerine çıktı ve ezan okudu. Bir zamanlar İslam\'a en çok düşmanlık edenlerin birçoğu, bu affı görünce Müslüman oldu.'],
 ders:'Güçlüyken affetmek, en büyük kahramanlıktır.',
 quiz:[['Peygamberimiz '+SAV+' Mekke\'ye girmeden önce neyi ilan ettirdi?','Evine kapanan ve Mescid-i Haram\'a girenin güvende olduğunu',['Herkesin şehri terk etmesini','Savaş başladığını']],['Peygamberimiz '+SAV+' kendisine eziyet eden Mekkelilere ne yaptı?','Onları affetti',['Hepsini cezalandırdı','Şehirden kovdu']],['Kâbe\'nin üzerine çıkıp ezan okuyan sahabe kimdir?','Hz. Bilâl',['Hz. Ali','Hz. Osman']]]},
{id:'h_veda',k:'buyuk',t:'Veda Haccı: Son Öğütler',sc:'arafat',src:'Buhârî, Müslim',p:[
 'Hicretin onuncu yılında Peygamberimiz '+SAV+' binlerce Müslümanla birlikte hacca gitti. Bu, onun son haccı oldu. Bu yüzden ona "Veda Haccı" denir.',
 'Arafat\'ta toplanan kalabalığa bir konuşma yaptı. Bu konuşmaya "Veda Hutbesi" denir.',
 '"Canlarınız, mallarınız ve namuslarınız; bu ayınız, bu şehriniz ve bu gününüz nasıl kutsal ise öylece birbirinize karşı kutsaldır" buyurdu. Yani kimse kimsenin canına, malına, onuruna zarar veremezdi.',
 'Kadınların haklarını gözetmeyi özellikle öğütledi: "Kadınların haklarını gözetmekte Allah\'tan korkun."',
 'Ona emanet edilen dini eksiksiz anlattığını, insanlara Allah\'ın kitabını bıraktığını söyledi ve sordu: "Size tebliğ ettim mi?" Herkes "Evet, tebliğ ettin!" dedi.',
 'Peygamberimiz '+SAV+' parmağını göğe kaldırıp, sonra insanlara doğru indirerek "Allah\'ım, şahit ol!" dedi. Ve ekledi: "Burada bulunanlar, bulunmayanlara bunları ulaştırsın."'],
 ders:'Her insanın canı, malı ve onuru değerlidir. Öğrendiğimiz güzellikleri başkalarına da ulaştırmalıyız.',
 quiz:[['Peygamberimizin '+SAV+' son haccına ne ad verilir?','Veda Haccı',['Hicret','Mirac']],['Veda Hutbesi nerede okundu?','Arafat\'ta',['Taif\'te','Hira\'da']],['Peygamberimiz '+SAV+' "Burada bulunanlar..." diyerek ne istedi?','Öğrendiklerini bulunmayanlara ulaştırmalarını',['Hemen evlerine dönmelerini','Sessiz kalmalarını']]]}];

/* ---------- SAHNE ÇİZİMLERİ (sadece mekân) ---------- */
function scene(t){const W=400,H=220;const sky={gece:['#0f2147','#2c3f73'],dag:['#14264f','#3b4c80'],mekke:['#f6b26b','#fde3b0'],kabe:['#9fd2f0','#e9f6ff'],medine:['#a7dcf5','#eaf7ff'],hurma:['#ffcf8a','#fff0d2'],kus:['#bfe8ff','#effaff'],kuyu:['#ffd08a','#fff1d6'],yol:['#bde6ff','#f0faff'],sut:['#f3e6d6','#fff8ef'],taif:['#a9e0ff','#ecfaff'],arafat:['#ffd89b','#fff4dd']}[t]||['#bfe8ff','#fff'];
 const stars=(n)=>[...Array(n)].map((_,i)=>`<circle cx="${(i*73)%W}" cy="${(i*37)%110+6}" r="${i%3?1.2:2}" fill="#fff" opacity=".85"/>`).join('');
 const palm=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q4-40 2-80" stroke="#7a4f2a" stroke-width="7" fill="none"/><g fill="#3f8f4f"><path d="M2-80Q-30-95-48-70Q-20-82 2-78Z"/><path d="M2-80Q34-96 52-70Q22-82 2-78Z"/><path d="M2-80Q-14-110-40-108Q-14-98 2-80Z"/><path d="M2-80Q18-112 44-106Q16-98 2-80Z"/></g></g>`;
 const dune=`<path d="M0 ${H}V160Q80 130 170 158T400 150V${H}Z" fill="#e8c27e"/><path d="M0 ${H}V185Q120 160 240 185T400 180V${H}Z" fill="#d9ab62"/>`;
 const kabe=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0V-62L-18-72H52L40-62V0Z" fill="#141414"/><path d="M40-62L52-72V-10L40 0Z" fill="#000"/><rect x="-40" y="-50" width="80" height="8" fill="#d9a520"/><path d="M40-50L52-60V-52L40-42Z" fill="#b8881a"/><rect x="18" y="-30" width="12" height="26" fill="#d9a520"/></g>`;
 const house=(x,y,w,h,c)=>`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x+w/3}" y="${y-h/2}" width="${w/4}" height="${h/3}" fill="#00000022"/>`;
 let g='';
 if(t==='gece')g=stars(30)+`<path d="M330 40a24 24 0 1 0 14 42a19 19 0 1 1-14-42z" fill="#ffe9a8"/>`+`<path d="M0 220V150L70 90L140 150L180 120L260 170L330 110L400 160V220Z" fill="#1d2b4a"/><path d="M118 132a14 10 0 0 1 28 0Z" fill="#000"/>`+dune.replace(/#e8c27e/,'#6f5a3d').replace(/#d9ab62/,'#5a4830');
 else if(t==='dag')g=stars(36)+`<path d="M60 40a20 20 0 1 0 12 36a16 16 0 1 1-12-36z" fill="#ffe9a8"/><path d="M0 220V170L120 70L200 120L250 90L400 200V220Z" fill="#3a2f2a"/><path d="M160 104a18 14 0 0 1 36 0V112H160Z" fill="#111"/><circle cx="178" cy="98" r="3" fill="#ffe9a8" opacity=".9"/><text x="120" y="210" font-size="14" fill="#ffffffaa" font-weight="700">Nur Dağı · Hira Mağarası</text>`;
 else if(t==='mekke')g=`<circle cx="320" cy="50" r="26" fill="#fff3c4"/>`+dune+[[20,40,50,'#e3c59a'],[70,60,70,'#d9b98a'],[140,45,55,'#e8cfa6'],[260,55,65,'#d9b98a'],[330,40,50,'#e3c59a']].map(h=>house(h[0],175,h[1],h[2],h[3])).join('')+kabe(205,180,.9);
 else if(t==='kabe')g=`<rect y="150" width="400" height="70" fill="#f4f1ea"/><ellipse cx="200" cy="185" rx="180" ry="30" fill="#fff" stroke="#e5ddcc" stroke-width="2"/>`+kabe(200,190,1.6)+[40,90,310,360].map(x=>`<path d="M${x} 150V80L${x+5} 60L${x+10} 80V150Z" fill="#e9e2d3"/>`).join('');
 else if(t==='medine')g=`<rect y="160" width="400" height="60" fill="#e8c27e"/><path d="M100 160V110H300V160Z" fill="#d8b98c"/><path d="M90 112H310L300 100H100Z" fill="#7a5a32"/>${[120,160,200,240,280].map(x=>`<rect x="${x-4}" y="112" width="8" height="48" fill="#8a5a2b"/>`).join('')}`+palm(40,175,.9)+palm(360,175,1)+palm(330,170,.7);
 else if(t==='hurma')g=`<rect y="165" width="400" height="55" fill="#e8c27e"/>`+palm(60,180,1.1)+palm(120,175,.8)+palm(300,182,1.2)+palm(355,170,.85)+`<path d="M170 168V120H250V168Z" fill="#d8b98c"/><path d="M162 122H258L250 112H170Z" fill="#7a5a32"/><rect x="205" y="130" width="10" height="38" fill="#8a5a2b"/>`;
 else if(t==='kus')g=`<rect y="175" width="400" height="45" fill="#8fd17a"/><path d="M260 180Q250 120 262 60" stroke="#7a4f2a" stroke-width="14" fill="none"/><circle cx="265" cy="70" r="70" fill="#4fb36b"/><circle cx="215" cy="95" r="45" fill="#5cc27a"/><circle cx="310" cy="100" r="45" fill="#46a25f"/><path d="M240 112Q262 130 286 112Q262 122 240 112Z" fill="#8a5a2b"/><ellipse cx="263" cy="112" rx="24" ry="9" fill="#a0703c"/><g transform="translate(150 70)"><path d="M0 0Q12-12 24 0Q12-6 0 0Z" fill="#6b4c99"/><path d="M24 0Q36-12 48 0Q36-6 24 0Z" fill="#6b4c99"/></g>`;
 else if(t==='kuyu')g=`<circle cx="340" cy="46" r="30" fill="#fff3c4"/>`+dune+`<ellipse cx="190" cy="168" rx="46" ry="12" fill="#6b5a46"/><path d="M144 168V140H236V168" fill="#a8916f"/><ellipse cx="190" cy="140" rx="46" ry="12" fill="#2c3a4a"/><path d="M150 140V96H230V140" stroke="#7a4f2a" stroke-width="6" fill="none"/><path d="M144 96H236" stroke="#7a4f2a" stroke-width="8"/>`+palm(60,175,.9);
 else if(t==='yol')g=`<rect y="150" width="400" height="70" fill="#9fd36b"/><path d="M150 220L190 150H210L250 220Z" fill="#e0c79a"/><path d="M196 190L214 182M200 186L196 178M208 184L214 192M204 188L220 186" stroke="#5b3b1d" stroke-width="3" stroke-linecap="round"/>`+palm(60,165,.8)+`<circle cx="330" cy="120" r="40" fill="#4fb36b"/><rect x="325" y="140" width="10" height="25" fill="#7a4f2a"/>`;
 else if(t==='sut')g=`<rect y="150" width="400" height="70" fill="#c89f6d"/><ellipse cx="200" cy="150" rx="80" ry="18" fill="#fff"/><path d="M120 150Q130 205 200 205Q270 205 280 150" fill="#a0703c"/><ellipse cx="200" cy="150" rx="80" ry="18" fill="none" stroke="#7a4f2a" stroke-width="4"/><ellipse cx="200" cy="150" rx="70" ry="13" fill="#fffaf0"/>${[0,1,2].map(i=>`<path d="M${180+i*20} 120q-8-14 0-28" stroke="#ffffffaa" stroke-width="3" fill="none"/>`).join('')}`;
 else if(t==='taif')g=`<path d="M0 220V120L80 70L160 130L240 80L320 120L400 90V220Z" fill="#6fae5e"/><path d="M0 220V160Q100 130 200 160T400 150V220Z" fill="#8fd17a"/>${[60,100,140,260,300,340].map((x,i)=>`<circle cx="${x}" cy="${178+i%2*8}" r="10" fill="#3f8f4f"/><circle cx="${x+4}" cy="${180+i%2*8}" r="3" fill="#7b3fa0"/>`).join('')}`;
 else if(t==='arafat')g=`<circle cx="320" cy="50" r="28" fill="#fff3c4"/><path d="M0 220V170Q100 160 150 120Q200 90 250 120Q300 160 400 170V220Z" fill="#c9a26b"/><path d="M196 92V60" stroke="#fff" stroke-width="6"/><path d="M0 220V190Q200 175 400 190V220Z" fill="#fff" opacity=".85"/>${[...Array(40)].map((_,i)=>`<circle cx="${(i*41)%400}" cy="${196+(i*7)%18}" r="3" fill="#ffffff"/>`).join('')}`;
 return `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk${t})"/>${g}</svg>`}

/* ---------- Kur'an Kursu sekmesi (Erva ve Asel ortak) ---------- */
const DIN_VOICE=(window.DIN_AGE==='kucuk')?'female-04':'male-01';
const DIN_AGE=window.DIN_AGE||'buyuk',DIN_APP=window.DIN_APP||'app',DBASE='../din/';
const dstate=()=>{if(!D.din)D.din={read:{},quiz:{},sure:{},ezber:{}};return D.din};
const myStories=()=>HIKAYE.filter(h=>h.k==='her'||h.k===DIN_AGE).sort((a,b)=>DIN_AGE==='kucuk'?(a.k==='kucuk'?-1:1)-(b.k==='kucuk'?-1:1):(a.k==='buyuk'?-1:1)-(b.k==='buyuk'?-1:1));
const mySures=()=>DIN_AGE==='kucuk'?SURELER.filter(s=>[1,112,108,103].includes(s.no)).sort((a,b)=>[112,108,1,103].indexOf(a.no)-[112,108,1,103].indexOf(b.no)):SURELER;
const award=(n,why)=>{D.stars+=n;if('xp' in D)D.xp+=n*5;save();hdr();if(typeof track==='function')track('Kur\'an Kursu | '+why)};
/* ses: kayıt (IndexedDB) > TTS */
const IDB={db:null,open(){return this.db?Promise.resolve(this.db):new Promise((ok,no)=>{const r=indexedDB.open('din-ses',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>{this.db=r.result;ok(this.db)};r.onerror=()=>no(r.error)})},
 get(k){return this.open().then(db=>new Promise(ok=>{const q=db.transaction('k').objectStore('k').get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)})).catch(()=>null)},
 set(k,v){return this.open().then(db=>new Promise(ok=>{const t=db.transaction('k','readwrite');t.objectStore('k').put(v,k);t.oncomplete=()=>ok(true)}))},
 del(k){return this.open().then(db=>new Promise(ok=>{const t=db.transaction('k','readwrite');t.objectStore('k').delete(k);t.oncomplete=()=>ok(true)}))}};
let DA=null;const stopAll=()=>{try{speechSynthesis.cancel()}catch(e){}if(DA){DA.onended=null;DA.onerror=null;DA.pause();DA=null}$$('.hl').forEach(e=>e.classList.remove('hl'))};
const clean=t=>String(t).replace(/<[^>]+>/g,' ').replace(/ﷺ/g,' ').replace(/\((a\.s\.|s\.a\.v\.)\)/g,' ').replace(/\s+/g,' ').trim();
function ttsChain(items,i=0,done){if(i>=items.length){done&&done();return}const [txt,el]=items[i];$$('.hl').forEach(e=>e.classList.remove('hl'));if(el){el.classList.add('hl');el.scrollIntoView({behavior:'smooth',block:'center'})}
 try{const u=new SpeechSynthesisUtterance(clean(txt));u.lang='tr-TR';if(typeof trV!=='undefined'&&trV)u.voice=trV;u.rate=DIN_AGE==='kucuk'?.9:.95;u.onend=()=>ttsChain(items,i+1,done);speechSynthesis.speak(u)}catch(e){}}
function fileChain(items,i=0,fail,done){if(i>=items.length){$$('.hl').forEach(e=>e.classList.remove('hl'));done&&done();return}const [u,el]=items[i];$$('.hl').forEach(e=>e.classList.remove('hl'));if(el){el.classList.add('hl');el.scrollIntoView({behavior:'smooth',block:'center'})}
 stopA();DA=new Audio(u);DA.onended=()=>{DA=null;setTimeout(()=>fileChain(items,i+1,fail,done),350)};DA.onerror=()=>{DA=null;fail&&fail(i)};DA.play().catch(()=>{})}
const stopA=()=>{if(DA){DA.onended=null;DA.onerror=null;DA.pause();DA=null}};
function playUrl(u,onend){stopAll();DA=new Audio(u);DA.onended=()=>{DA=null;onend&&onend()};DA.play().catch(()=>toast('Ses açılamadı'))}
const MOSQUE=`<svg viewBox="0 0 400 120" class="dinban"><defs><linearGradient id="dbg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1e3a6b"/><stop offset="1" stop-color="#3d6aa8"/></linearGradient></defs><rect width="400" height="120" fill="url(#dbg)"/>${[...Array(26)].map((_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*29)%60+6}" r="${i%3?1:1.8}" fill="#fff" opacity=".8"/>`).join('')}<path d="M330 20a16 16 0 1 0 10 28a13 13 0 1 1-10-28z" fill="#ffe08a"/><g fill="#f3ead6"><path d="M150 120V78Q200 28 250 78V120Z"/><rect x="120" y="84" width="160" height="36"/><path d="M96 120V44L101 30L106 44V120Z"/><path d="M294 120V44L299 30L304 44V120Z"/><circle cx="200" cy="40" r="4" fill="#ffe08a"/></g><g fill="#d9a520"><path d="M190 120V100Q200 90 210 100V120Z"/><path d="M140 108V98Q146 92 152 98V108Z"/><path d="M248 108V98Q254 92 260 98V108Z"/></g></svg>`;
function vDin(sub){stopAll();const S=dstate();if(sub&&sub.h)return dinStory(sub.h);if(sub&&sub.s)return dinSure(sub.s);if(sub==='hadis')return dinHadis();
 const st=myStories(),su=mySures(),dayI=Math.floor(Date.now()/864e5)%HADIS.length,hd=HADIS[dayI];
 const nRead=st.filter(h=>S.read[h.id]).length,nEz=su.filter(s=>S.ezber[s.no]).length;
 M().innerHTML=`<div class="din">${MOSQUE}<h1>Yaz Kur'an Kursu</h1><p class="muted">Peygamberimizin ${SAV} hayatından gerçek hikâyeler, kısa sureler ve güzel sözler.</p>
 <div class="dprog"><span><b>${nRead}/${st.length}</b> hikâye</span><span><b>${nEz}/${su.length}</b> sure ezber</span></div>
 <button class="hcard" id="hday"><span class="lbl">Günün Hadisi</span><q>${esc(hd.t)}</q><em>${esc(hd.k)}</em></button>
 <h2>Peygamberimizin ${SAV} Hayatından</h2><div class="stories">${st.map(h=>`<button class="scard${S.read[h.id]?' done':''}" data-h="${h.id}">${scene(h.sc)}<b>${esc(h.t)}</b><span>${S.read[h.id]?'Okundu ✓':'Oku · +'+(DIN_AGE==='kucuk'?5:8)+' yıldız'}</span></button>`).join('')}</div>
 <h2>Kısa Sureler</h2><div class="sures">${su.map(s=>`<button class="sucard${S.ezber[s.no]?' done':''}" data-s="${s.no}"><b>${s.n}</b><span>${s.ok.length} ayet${S.ezber[s.no]?' · Ezberlendi ✓':''}</span></button>`).join('')}</div>
 <div class="acts"><button class="btn ghost" id="allh">Bütün hadis kartları</button></div>
 <p class="muted small">Kur'an metni: Tanzil Projesi (tanzil.net), değiştirilmeden. Tilavet: Şeyh Ali el-Huzeyfî, Kral Fahd Kur'an-ı Kerim Basım Kompleksi kaydı (everyayah.com). Hikâyeler sahih kaynaklardaki rivayetlerin çocuklar için sadeleştirilmiş anlatımıdır; kaynakları her hikâyede yazılıdır.</p></div>`;
 $$('.scard').forEach(b=>b.onclick=()=>vDin({h:b.dataset.h}));$$('.sucard').forEach(b=>b.onclick=()=>vDin({s:+b.dataset.s}));
 $('#hday').onclick=()=>{stopAll();fileChain([[`${DBASE}anlatim/${DIN_VOICE}/hadis_${dayI}.mp3`,$('#hday')]],0,()=>ttsChain([[hd.t+'. '+hd.a]]))};$('#allh').onclick=()=>vDin('hadis')}

async function dinStory(id){const h=HIKAYE.find(x=>x.id===id),S=dstate(),key=DIN_APP+'-'+id,rec=await IDB.get(key);
 M().innerHTML=`<div class="din story"><div class="shead"><button class="back" id="bk">‹ Kur'an Kursu</button></div><div class="sc">${scene(h.sc)}</div><h1>${esc(h.t)}</h1><p class="src">Kaynak: ${esc(h.src)}</p>
 <div class="acts sticky"><button class="btn" id="play">${rec?'Annemin/Babamın sesiyle dinle':'Dinle'}</button><button class="btn ghost" id="stop">Durdur</button><button class="btn ghost sm" id="recb">${rec?'Kaydı yönet':'Kendi sesinizle kaydet (isteğe bağlı)'}</button></div>
 <div class="paras">${h.p.map((x,i)=>`<p data-i="${i}">${esc(x)}</p>`).join('')}</div>
 <div class="ders"><b>Ne öğrendik?</b><p>${esc(h.ders)}</p></div><div id="dq"></div></div>`;
 $('#bk').onclick=()=>{stopAll();vDin()};$('#stop').onclick=stopAll;
 const tts=(from=0)=>{const all=[[h.t,null],...h.p.map((x,i)=>[x,$(`.paras p[data-i="${i}"]`)]),['Ne öğrendik? '+h.ders,$('.ders')]];ttsChain(all.slice(from),0,()=>$$('.hl').forEach(e=>e.classList.remove('hl')))};
 $('#play').onclick=()=>{stopAll();if(rec){playUrl(URL.createObjectURL(rec));return}
  const b=`${DBASE}anlatim/${DIN_VOICE}/${h.id}_`;fileChain([[b+'t.mp3',null],...h.p.map((x,i)=>[b+i+'.mp3',$(`.paras p[data-i="${i}"]`)]),[b+'d.mp3',$('.ders')]],0,i=>tts(i))};
 $('#recb').onclick=()=>pinThen(()=>recorder(key,h));
 dinQuiz(h)}
function pinThen(f){modal(`<h2>Veli şifresi</h2><p class="muted">Hikâyeyi kendi sesinizle kaydetmek için.</p><input id="dp" type="password" inputmode="numeric" maxlength="8"><div class="acts"><button class="btn ghost" id="mc">Vazgeç</button><button class="btn" id="ms">Devam</button></div>`);$('#dp').focus();
 const go2=()=>{if($('#dp').value===D.pin){closeModal();f()}else toast('Şifre yanlış')};$('#mc').onclick=closeModal;$('#ms').onclick=go2;$('#dp').onkeydown=e=>{if(e.key==='Enter')go2()}}
function recorder(key,h){if(!navigator.mediaDevices||!window.MediaRecorder){toast('Bu cihaz ses kaydını desteklemiyor');return}
 let mr=null,chunks=[],blob=null,t0=0,tm=null;
 modal(`<h2>Sesli anlatım kaydı</h2><p class="muted">"Kaydet"e basın ve hikâyeyi ekrandan okuyun. Bitince "Bitir"e basın. Kayıt sadece bu cihazda saklanır.</p><div class="rtext">${h.p.map(x=>`<p>${esc(x)}</p>`).join('')}</div><div class="rbar"><span id="rt">0:00</span><button class="btn" id="rgo">● Kaydet</button><button class="btn ghost" id="rlis" disabled>Dinle</button></div><div class="acts"><button class="btn ghost" id="rdel">Eski kaydı sil</button><button class="btn ghost" id="mc">Kapat</button><button class="btn" id="rsave" disabled>Kaydı kullan</button></div>`);
 $('#mc').onclick=()=>{if(mr&&mr.state==='recording')mr.stop();closeModal()};
 $('#rdel').onclick=async()=>{await IDB.del(key);closeModal();toast('Kayıt silindi');dinStory(h.id)};
 $('#rgo').onclick=async()=>{if(mr&&mr.state==='recording'){mr.stop();return}
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mr=new MediaRecorder(s);mr.ondataavailable=e=>chunks.push(e.data);
   mr.onstop=()=>{s.getTracks().forEach(t=>t.stop());clearInterval(tm);blob=new Blob(chunks,{type:mr.mimeType||'audio/mp4'});$('#rgo').textContent='● Yeniden kaydet';$('#rlis').disabled=false;$('#rsave').disabled=false};
   mr.start();t0=Date.now();$('#rgo').textContent='■ Bitir';tm=setInterval(()=>{const s2=Math.floor((Date.now()-t0)/1000);$('#rt').textContent=Math.floor(s2/60)+':'+String(s2%60).padStart(2,'0')},500)}catch(e){toast('Mikrofon izni verilmedi')}};
 $('#rlis').onclick=()=>blob&&playUrl(URL.createObjectURL(blob));
 $('#rsave').onclick=async()=>{if(!blob)return;await IDB.set(key,blob);closeModal();toast('Kayıt kaydedildi! Artık hikâye sizin sesinizle okunacak.');dinStory(h.id)}}
function dinQuiz(h){const S=dstate(),qs=h.quiz.map(q=>{const ch=shuf([q[1],...q[2]]);return{q:q[0],ch,a:ch.indexOf(q[1])}});let i=0,ok=0,tries=0;
 const box=$('#dq');const render=()=>{if(i>=qs.length){const first=!S.read[h.id],n=DIN_AGE==='kucuk'?5:8;S.read[h.id]=1;S.quiz[h.id]=Math.max(S.quiz[h.id]||0,ok);save();if(first)award(n,h.t+' | '+ok+'/'+qs.length);confetti();snd('alkis');
   box.innerHTML=`<div class="fb good"><b>${ok===qs.length?'Maşallah, hepsini bildin!':'Aferin, hikâyeyi bitirdin!'}</b><p>${first?'+'+n+' yıldız kazandın.':'Bu hikâyeyi daha önce de okumuştun, ne güzel!'}</p><div class="acts"><button class="btn" id="bk2">Diğer hikâyeler</button></div></div>`;$('#bk2').onclick=()=>vDin();return}
  const q=qs[i];tries=0;box.innerHTML=`<div class="qcard"><div class="qn">Soru ${i+1}/${qs.length}</div><div class="qt">${esc(q.q)}</div><div class="choices">${q.ch.map((c,j)=>`<button class="ch" data-j="${j}">${esc(c)}</button>`).join('')}</div><div id="dfb"></div></div>`;
  $$('#dq .ch').forEach(b=>b.onclick=()=>{if(b.disabled)return;const j=+b.dataset.j;tries++;
   if(j===q.a){b.classList.add('ok');$$('#dq .ch').forEach(x=>x.disabled=true);if(tries===1)ok++;snd('basari');$('#dfb').innerHTML=`<div class="fb good"><b>${pickR(['Doğru!','Aferin!','Harika!'])}</b><div class="acts"><button class="btn" id="dn">${i+1<qs.length?'Sonraki':'Bitir'}</button></div></div>`;$('#dn').onclick=()=>{i++;render()}}
   else{b.classList.add('no');b.disabled=true;if(tries>=2){$$('#dq .ch')[q.a].classList.add('ok');$$('#dq .ch').forEach(x=>x.disabled=true);$('#dfb').innerHTML=`<div class="fb learn"><b>Doğrusu bu, birlikte öğrendik.</b><div class="acts"><button class="btn" id="dn">${i+1<qs.length?'Sonraki':'Bitir'}</button></div></div>`;$('#dn').onclick=()=>{i++;render()}}else $('#dfb').innerHTML='<div class="fb try"><b>Bir daha düşün, hikâyede anlatılıyordu.</b></div>'}})};
 box.innerHTML=`<h2>Hikâye soruları</h2><div class="acts"><button class="btn" id="qs">Soruları çöz</button></div>`;$('#qs').onclick=()=>{box.innerHTML='';render()}}

function dinSure(no){const s=SURELER.find(x=>x.no===no),A=TANZIL[no],S=dstate();let rep=false;
 M().innerHTML=`<div class="din sure"><div class="shead"><button class="back" id="bk">‹ Kur'an Kursu</button></div><h1>${s.n}</h1><p class="muted">${esc(s.not)}</p>
 <div class="acts sticky"><button class="btn" id="all">Tamamını dinle</button><button class="btn ghost" id="st">Durdur</button><label class="rep"><input type="checkbox" id="rp"> Ezber modu (her ayet 3 kez)</label></div>
 <div class="ayahs">${A.map((ar,i)=>`<button class="ayah" data-i="${i}"><span class="no">${i+1}</span><span class="ar" dir="rtl" lang="ar">${esc(ar)}</span><span class="tl">${esc((i===0&&no!==1?'Bismillâhirrahmânirrahîm. ':'')+s.ok[i])}</span><span class="mn">${esc((i===0&&no!==1?'Rahmân ve Rahîm olan Allah\'ın adıyla. ':'')+s.an[i])}</span></button>`).join('')}</div>
 <div class="acts"><button class="btn${S.ezber[no]?' ghost':''}" id="ez">${S.ezber[no]?'Ezberledin ✓':'Ezberledim!'}</button></div>
 <p class="muted small">Ayete dokunursan sadece o ayeti dinlersin. Arapça metin: Tanzil Projesi. Tilavet: Şeyh Ali el-Huzeyfî.</p></div>`;
 $('#bk').onclick=()=>{stopAll();vDin()};$('#st').onclick=stopAll;$('#rp').onchange=e=>rep=e.target.checked;
 const hl=i=>{$$('.ayah').forEach(x=>x.classList.remove('hl'));const e=$(`.ayah[data-i="${i}"]`);if(e){e.classList.add('hl');e.scrollIntoView({behavior:'smooth',block:'center'})}};
 const playFrom=(i,only)=>{if(i>=A.length){$$('.ayah').forEach(x=>x.classList.remove('hl'));return}let n=rep?3:1;const once=()=>{hl(i);playUrl(`${DBASE}ses/a${no}_${i+1}.mp3`,()=>{if(--n>0)setTimeout(once,600);else if(!only)playFrom(i+1);else $$('.ayah').forEach(x=>x.classList.remove('hl'))})};
  if(i===0&&no!==1&&n>=1){hl(0);playUrl(`${DBASE}ses/besmele.mp3`,once)}else once()};
 $('#all').onclick=()=>playFrom(0,false);$$('.ayah').forEach(b=>b.onclick=()=>playFrom(+b.dataset.i,true));
 $('#ez').onclick=()=>{if(S.ezber[no])return;modal(`<div class="buy"><h2>${s.n}</h2><p>Ezberini annene ya da babana okudun mu? Onlar onaylasın, sen de yıldızını al!</p><div class="acts"><button class="btn ghost" id="mc">Henüz değil</button><button class="btn" id="ms">Okudum, onaylandı!</button></div></div>`);$('#mc').onclick=closeModal;
  $('#ms').onclick=()=>{S.ezber[no]=1;save();award(DIN_AGE==='kucuk'?15:20,s.n+' ezberlendi');closeModal();confetti();snd('alkis');dinSure(no)}}}

function dinHadis(){let i=0;const show=()=>{const h=HADIS[i];M().innerHTML=`<div class="din"><div class="shead"><button class="back" id="bk">‹ Kur'an Kursu</button><b>Hadis Kartları</b></div>
 <div class="hbig"><span class="lbl">${i+1} / ${HADIS.length}</span><q>${esc(h.t)}</q><em>${esc(h.k)}</em><p>${esc(h.a)}</p></div>
 <div class="acts center"><button class="btn ghost" id="pv">‹ Önceki</button><button class="btn" id="ls">Dinle</button><button class="btn ghost" id="nx">Sonraki ›</button></div></div>`;
 $('#bk').onclick=()=>{stopAll();vDin()};$('#ls').onclick=()=>{stopAll();fileChain([[`${DBASE}anlatim/${DIN_VOICE}/hadis_${i}.mp3`,$('.hbig')]],0,()=>ttsChain([[h.t+'. '+h.a,$('.hbig')]]))};$('#pv').onclick=()=>{i=(i+HADIS.length-1)%HADIS.length;stopAll();show()};$('#nx').onclick=()=>{i=(i+1)%HADIS.length;stopAll();show()}};show()}
