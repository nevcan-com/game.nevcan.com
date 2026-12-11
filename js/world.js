// --- Dünya: ülkeler, mağaralar, görev verenler ve görevler ---
// Her mağara mk() ile kurulur; ülkeye özel buluntular ve canlı türleri mağaranın sabit buluntularıdır.
// Kenar 4. alanı: 'side' (dar geçit kilidi), 'cold' (soğuk su kolu), 'flow' (akıntılı kol). Soğuk ve akıntı kilit değildir.

// Ülkeler: rnd = her dalışta mağaraya saçılan ülkeye özgü küçük buluntu (bulucu ödülü değeri girişten uzaklıkla artar)
const CTY={
  tr:{n:'Türkiye',d:'Ev. Karstik kaynaklar, 16 °C su, akıntılı ve soğuk kollar.',rnd:{ty:'coin',n:'Sikke'}},
  mx:{n:'Meksika',d:'Yucatán cenoteleri: 25 °C, berrak, sığ ve uzun yatay galeriler. Maya buluntuları.',rnd:{ty:'gem',n:'Yeşim boncuk'}},
  fr:{n:'Fransa',d:'Kireçtaşı vadisinde kaynak mağaraları: 11–12 °C, derin ve akıntılı. Tarih öncesi izler.',rnd:{ty:'coin',n:'Gallo-Roma sikkesi'}},
  // Tayland: yalnızca kurtarma (hikâye 2. aşama, js/thai.js). Acil çağrıdan önce Havalimanı'nda görünmez.
  th:{n:'Tayland',d:'Kuzeyin kireçtaşı dağları ve muson yağmurları. 26 °C, çamurlu su, haritası olmayan mağaralar.',rnd:{ty:'coin',n:'Siam sikkesi'},hide:()=>!S.seen.th_call}};
// Uçak bileti (tek yön, $)
const TICKET={'fr-tr':450,'mx-tr':1400,'fr-mx':1100,'th-tr':900,'fr-th':1000,'mx-th':1600};
const ticket=(a,b)=>a===b||a==='hm'||b==='hm'?0:TICKET[[a,b].sort().join('-')]; // Homeland (test ülkesi) ücretsiz

// Sabit buluntu eklemek için: kenar adı (ör. 'CR') mk() içinde dizine çevrilir; sonradan eklenenler burada çevrilir
function addItems(c,list){for(const it of list){it.e=c.E.findIndex(q=>q.a+q.b===it.e);c.items.push(it)}}
// Mavi Kuyu'nun canlı türleri (biyolog için; fotoğraf, kamera ister). Kayıt uyumu için listenin sonuna eklenir.
addItems(MAIN,[{e:'CR',t:20,ty:'species',photo:1,v:400,n:'Mağara karidesi'},{e:'KL',t:30,ty:'species',photo:1,v:500,n:'Kör mağara balığı'},
  {e:'AT',t:15,ty:'species',photo:1,v:300,n:'Yılan balığı'}]);

const SAKHA=mk({A:[0,0,3],B:[45,8,8],C:[95,-4,10],D:[150,10,12],E:[205,-6,14],F:[70,-55,9],G:[120,-95,11],H:[110,55,15],I:[170,85,18],J:[250,20,16]},
  [['A','B',2.8],['B','C',2.8],['C','D',2.6],['D','E',2.4],['E','J',1,'side'],['B','F',2.2],['F','G',2],['C','H',2.4],['H','I',2.2]],
  [{e:'CD',t:30,v:700,ty:'pot',n:'Maya çömleği'},{e:'FG',t:25,v:900,ty:'gem',n:'Yeşim kolye'},{e:'HI',t:30,v:800,ty:'gem',n:'Obsidyen bıçak'},
   {e:'DE',t:40,v:1500,ty:'paint',n:'Maya duvar resmi',photo:1,card:'Maya Duvar Resmi'},{e:'HI',t:50,v:2000,ty:'skull',n:'Dev tembel hayvan iskeleti',photo:1,card:'Buzul Çağı Devi'},
   {e:'EJ',t:20,v:6000,ty:'mask',n:'Maya maskesi'},
   {e:'HI',t:15,ty:'species',photo:1,v:500,n:'Kör mağara balığı'},{e:'FG',t:40,ty:'species',photo:1,v:400,n:'Mağara karidesi'},{e:'EJ',t:10,ty:'species',photo:1,v:700,n:'Remipedia'}]);
SAKHA.temp=SAKHA.cold=25;SAKHA.ent={shape:'circle',r:3.5};
const YAXCHEN=mk({A:[0,0,3],B:[20,5,18],C:[60,-10,28],D:[110,0,32],E:[150,30,36],F:[90,-60,30],G:[40,50,24]},
  [['A','B',2.8],['B','C',2.6],['C','D',2.4],['D','E',2.2],['C','F',2.2],['B','G',2.2]],
  [{e:'DE',t:20,v:1200,ty:'pot',n:'Kurban çanağı'},{e:'DE',t:35,v:5000,ty:'mask',n:'Yeşim maske'},{e:'CF',t:30,v:1800,ty:'skull',n:'Kutsal kuyu kalıntıları',photo:1,card:'Kutsal Kuyu'},
   {e:'DE',t:10,ty:'species',photo:1,v:700,n:'Remipedia'},{e:'BG',t:20,ty:'species',photo:1,v:500,n:'Kör mağara balığı'}]);
YAXCHEN.temp=YAXCHEN.cold=24;YAXCHEN.ent={shape:'ellipse',rx:4,ry:3,a:.4};
const NOIRE=mk({A:[0,0,3],B:[35,0,12],C:[75,15,25],D:[120,5,38],E:[160,-20,48],F:[60,-45,18],G:[100,-80,22],H:[180,30,55]},
  [['A','B',2.6],['B','C',2.4],['C','D',2.4,'flow'],['D','E',2.2],['D','H',2],['B','F',2.2],['F','G',2]],
  [{e:'FG',t:30,v:900,ty:'pot',n:'Neolitik çanak'},{e:'FG',t:12,v:1800,ty:'paint',n:'Paleolitik el izleri',photo:1,card:'El İzleri'},
   {e:'DE',t:20,v:700,ty:'gem',n:'Çakmaktaşı alet'},{e:'DH',t:30,v:2200,ty:'skull',n:'Mağara ayısı kafatası',photo:1,card:'Mağara Ayısı'},
   {e:'BC',t:20,ty:'species',photo:1,v:500,n:'Niphargus amfipodu'},{e:'CD',t:15,ty:'species',photo:1,v:400,n:'Yılan balığı'}]);
NOIRE.temp=NOIRE.cold=12;NOIRE.ent={shape:'rect',w:6,h:4,a:0};
const OURS=mk({A:[0,0,3],B:[12,0,40],C:[30,4,70],D:[80,-10,72],E:[120,20,75],F:[60,40,65]},
  [['A','B',2.6],['B','C',2.4],['C','D',2.4],['D','E',2.2],['C','F',2]],
  [{e:'DE',t:20,v:3000,ty:'skull',n:'Mağara ayısı iskeleti',photo:1,card:'Ayının İni'},{e:'CF',t:20,v:2500,ty:'gem',n:'Bronz balta'},
   {e:'CD',t:20,ty:'species',photo:1,v:600,n:'Niphargus amfipodu'}]);
OURS.temp=OURS.cold=11;

// Tham Khao Mek (Tayland, kurtarma): haritasız, çamurlu, çok kollu (~770 m doğru yol). Doğru yol önce doğuya (A→E), sonra kuzeye (E→I),
// sonra batıya (I→P→p1) gider. Tuzaklar: E'de dört yol (doğuya düz devam eden uzun kol ve güney çıkmaz), D'den erken kuzeye sapan çıkmaz,
// H'den erken batıya sapan çıkmaz, I'de T (doğu kolu çıkmaz), L ve O'dan kuzeye çıkmazlar, P'de T (güney kolu çıkmaz).
// Küçük sidemount geçişleri (side kilidi) yalnız yan ceplerde: G→g1 ve M→m1 (CCR geçemez; doğru yol onlardan geçmez).
// Çocuklar su yükseldikçe içeriye çekilir: odalar thai.js'de (TH_ROOMS). Bütün mağara akıntılı işaretli; güç su seviyesine göre.
const MEK=mk({A:[0,0,3],B:[50,4,6],C:[105,-4,8],D:[160,6,9],E:[215,0,8],F:[218,-55,8],G:[210,-110,7],H:[222,-165,6],I:[215,-220,5],
    K:[160,-228,5],L:[105,-236,4],M:[50,-230,4],O:[-5,-240,3],P:[-60,-228,3],p1:[-100,-262,2],p2:[-98,-190,3],
    c1:[118,50,10],c2:[100,100,12],d1:[165,-55,9],d2:[150,-100,10],d3:[115,-130,11],e1:[270,-2,8],e2:[325,8,9],e3:[380,-10,10],
    s1:[222,55,9],s2:[270,80,10],g1:[262,-118,8],g2:[290,-140,9],h1:[175,-172,7],h2:[150,-150,8],i1:[270,-225,6],i2:[325,-245,7],i3:[370,-225,8],
    l1:[100,-290,5],l2:[60,-320,6],m1:[48,-180,5],m2:[20,-160,6],o1:[-10,-290,4]},
  [['A','B',2.4,'flow'],['B','C',2.2],['C','D',2.2],['D','E',1.8],['E','F',1.6],['F','G',2],['G','H',1.5],['H','I',2],
   ['I','K',1.6],['K','L',2],['L','M',1.5],['M','O',1.8],['O','P',1.6],['P','p1',1.8],['P','p2',1.8],
   ['C','c1',2.2],['c1','c2',2],['D','d1',2],['d1','d2',2],['d2','d3',1.8],['E','e1',2.4],['e1','e2',2.2],['e2','e3',2],
   ['E','s1',1.8],['s1','s2',1.6],['G','g1',1,'side'],['g1','g2',1.4],['H','h1',1.8],['h1','h2',1.6],
   ['I','i1',2],['i1','i2',2],['i2','i3',1.8],['L','l1',1.8],['l1','l2',1.6],['M','m1',1,'side'],['m1','m2',1.4],['O','o1',1.6]],[]);
MEK.temp=MEK.cold=26;MEK.ent={shape:'ellipse',rx:4,ry:3,a:.2};MEK.vis=.75;MEK.curK=0;
for(const e of MEK.E)e.silt=1;MEK.mud=.35; // çamurlu mağara: her yerde silt, su hep kahverengi (mud: renk)
// Bölümler: her biri ayrı bir mağara, bir ülkeye ait. cave:null olanlar "yakında".
const CAVES=[
  {id:'mavi',cty:'tr',n:'Mavi Kuyu',cave:MAIN,info:'~320 m · 3–44 m · 16 °C',d:'Girişte yol ayrımı olan dallı bir mağara. Dar geçitler, akıntılı ve soğuk kollar.'},
  {id:'buzul',cty:'tr',n:'Buzul Odası',info:'Yakında',d:'Dağın altında buz gibi su. Kuru elbise olmadan uzun kalınmaz.'},
  {id:'sakha',cty:'mx',n:'Sak Ha',cave:SAKHA,info:'~600 m · 3–18 m · 25 °C',d:'“Beyaz su”. Uzun, sığ ve sıcak galeriler; Maya çömlekleri ve Buzul Çağı kemikleri.'},
  {id:'yaxchen',cty:'mx',n:'Yax Ch’en',cave:YAXCHEN,info:'~260 m · 3–36 m · 24 °C',d:'“Yeşil kuyu”. Derin bir kurban kuyusu; dipte Maya adakları.'},
  {id:'noire',cty:'fr',n:'Fontaine Noire',cave:NOIRE,info:'~370 m · 3–55 m · 12 °C',d:'Kara kaynak. Ana galeride güçlü akıntı: DPV ile geçilir. Tarih öncesi el izleri.'},
  {id:'ours',cty:'fr',n:'Gouffre de l’Ours',cave:OURS,info:'~200 m · 3–75 m · 11 °C',d:'Ayı kuyusu. Dik bir baca 70 metreye iner: trimix ister.'},
  {id:'mek',cty:'th',n:'Tham Khao Mek',cave:MEK,info:'Haritasız · ~770 m · 2–12 m · 26 °C',d:'“Bulut Dağı Mağarası”. Çamurlu, uzun ve çok kollu; muson yağmurunda girişten itibaren su altında.',hide:()=>!S.seen.th_done},
  {id:'kara',cty:'tr',n:'Karadüden',final:1,info:'Hiç dalınmadı · tahmini 100+ m · 4 °C',d:'Dağın eteğindeki kara kuyu. Efsaneye göre dibi yok; girişteki dar ve soğuk bacayı bugüne kadar kimse geçemedi.'}];
const caveIdx=id=>CAVES.findIndex(c=>c.id===id);
const ctyOf=cave=>(CAVES.find(c=>c.cave===cave)||{}).cty;

// --- Görev verenler ---
const GIV={
  mudur:{n:'Kemal Aydın',r:'Müze müdürü',in:'Müze',col:'#e0773c',d:'Vitrin için eser ister: amfora, sikke, ülkelerin kendine özgü buluntuları.'},
  leyla:{n:'Doç. Dr. Leyla Arıkan',r:'Sualtı arkeoloğu',in:'Üniversite · Arkeoloji',col:'#c98a4a',d:'Eserleri yerinde belgelemek ister: fotoğraf.'},
  deniz:{n:'Dr. Deniz Akın',r:'Mağara biyoloğu',in:'Üniversite · Biyoloji',col:'#9be564',d:'Mağaraya özgü canlı türlerini fotoğraflatır.'},
  mert:{n:'Dr. Mert Kaya',r:'Hidrojeolog',in:'Üniversite · Hidrojeoloji',col:'#5ad1ff',d:'Suyun nereden geldiğini araştırır: su numunesi.'},
  asli:{n:'Dr. Aslı Demir',r:'Jeolog',in:'Üniversite · Jeoloji',col:'#b8a0ff',d:'Mağaranın yaşını tortudan okur: tortu numunesi.'},
  ece:{n:'Ece Yıldız',r:'Mağara haritacısı',in:'Mağaracılık kulübü',col:'#e8833a',d:'Mağaraların haritasını çıkarır: keşif ve ölçüm (Cave Survey).'}};
// Görevler: her görev verenin her ülkede sıralı bir zinciri var; her ülkede yalnızca sıradaki görevi açıktır.
// m: eşleşme (ty, n: ad, sp: herhangi bir tür, q: görevin kendi numunesi). cty/cave: nerede sayılır. n: adet, r: ödül ($).
// spawn: görev açıkken mağaraya konan görev eşyaları (numuneler). need: gereken ekipman.
const QUESTS=[
  {id:'m1',who:'mudur',cty:'tr',t:'3 sikke getir',d:'Mavi Kuyu’da sikke bul ve müzeye teslim et.',m:{ty:'coin'},n:3,r:600},
  {id:'m2',who:'mudur',cty:'tr',t:'İki amfora',d:'Mavi Kuyu’daki iki amforayı vitrine getir. Biri dar geçidin ardında.',m:{ty:'amph'},n:2,r:2500},
  {id:'m3',who:'mudur',cty:'mx',t:'Maya çömleği',d:'Meksika’da Sak Ha cenotesinden bir Maya çömleği getir.',m:{n:'Maya çömleği'},n:1,r:2000},
  {id:'m4',who:'mudur',cty:'mx',t:'5 yeşim boncuk',d:'Meksika cenotelerinden yeşim boncuk topla.',m:{n:'Yeşim boncuk'},n:5,r:1500},
  {id:'m5',who:'mudur',cty:'fr',t:'4 Gallo-Roma sikkesi',d:'Fransa’daki kaynak mağaralarından Roma dönemi sikkeleri.',m:{n:'Gallo-Roma sikkesi'},n:4,r:1500},
  {id:'m6',who:'mudur',cty:'fr',t:'Neolitik çanak',d:'Fontaine Noire’ın yan kolundaki çanağı getir.',m:{n:'Neolitik çanak'},n:1,r:3000},
  {id:'l1',who:'leyla',cty:'tr',t:'Mağara resimleri',d:'Mavi Kuyu’daki mağara resimlerini fotoğrafla.',m:{n:'Mağara resimleri'},n:1,r:800,need:'cam'},
  {id:'l2',who:'leyla',cty:'tr',t:'Antik yazıt',d:'Akıntılı kolun ardındaki yazıtı fotoğrafla.',m:{n:'Antik yazıt'},n:1,r:1500,need:'cam'},
  {id:'l3',who:'leyla',cty:'mx',t:'Maya duvar resmi',d:'Sak Ha’daki duvar resmini fotoğrafla.',m:{n:'Maya duvar resmi'},n:1,r:2000,need:'cam'},
  {id:'l4',who:'leyla',cty:'fr',t:'El izleri',d:'Fontaine Noire’daki Paleolitik el izlerini fotoğrafla.',m:{n:'Paleolitik el izleri'},n:1,r:2500,need:'cam'},
  {id:'d1',who:'deniz',cty:'tr',t:'2 tür',d:'Mavi Kuyu’da iki farklı canlı türünü fotoğrafla.',m:{sp:1},n:2,r:1000,need:'cam'},
  {id:'d2',who:'deniz',cty:'mx',t:'3 tür',d:'Meksika cenotelerinde üç farklı türü fotoğrafla (Remipedia dahil).',m:{sp:1},n:3,r:2500,need:'cam'},
  {id:'d3',who:'deniz',cty:'fr',t:'2 tür',d:'Fransa’da iki türü fotoğrafla: Niphargus ve yılan balığı.',m:{sp:1},n:2,r:2500,need:'cam'},
  {id:'w1',who:'mert',cty:'tr',t:'Soğuk koldan su',d:'Mavi Kuyu’nun soğuk kolundan (8 °C) su numunesi al.',m:{q:1},n:1,r:1200,spawn:[{cave:'mavi',e:'OP',t:20,ty:'sample',n:'Su numunesi'}]},
  {id:'w2',who:'mert',cty:'tr',t:'30 m altından su',d:'Mavi Kuyu’da E–F tünelinden, 30 metrenin altından su numunesi.',m:{q:1},n:1,r:1500,spawn:[{cave:'mavi',e:'EF',t:30,ty:'sample',n:'Su numunesi'}]},
  {id:'w3',who:'mert',cty:'fr',t:'Kaynak suyu',d:'Fontaine Noire’ın akıntılı galerisinden su numunesi.',m:{q:1},n:1,r:2500,spawn:[{cave:'noire',e:'CD',t:30,ty:'sample',n:'Su numunesi'}]},
  {id:'a1',who:'asli',cty:'tr',t:'Tortu numunesi',d:'Mavi Kuyu’da B–C tünelinden tortu numunesi.',m:{q:1},n:1,r:700,spawn:[{cave:'mavi',e:'BC',t:40,ty:'sample',n:'Tortu numunesi'}]},
  {id:'a2',who:'asli',cty:'mx',t:'Kuyu dibi tortusu',d:'Yax Ch’en’de C–D tünelinden tortu numunesi.',m:{q:1},n:1,r:1800,spawn:[{cave:'yaxchen',e:'CD',t:20,ty:'sample',n:'Tortu numunesi'}]},
  {id:'a3',who:'asli',cty:'fr',t:'75 m tortusu',d:'Gouffre de l’Ours’un dibinden, 75 metreden tortu numunesi.',m:{q:1},n:1,r:3500,spawn:[{cave:'ours',e:'DE',t:30,ty:'sample',n:'Tortu numunesi'}]},
  // Mağaracılık kulübü: haritalama (m.sv: o mağarada Cave Survey ile ölçülen toplam metre). Pusula ve Cave Survey sertifikası ister.
  {id:'e1',who:'ece',cty:'tr',t:'Mavi Kuyu: 150 m',d:'Mavi Kuyu’nun ilk 150 metresini pusulayla ölç.',m:{sv:'mavi'},n:150,r:1200,need:'compass',cert:'survey'},
  {id:'e2',who:'ece',cty:'tr',t:'Mavi Kuyu: 500 m',d:'Yan kollar dahil Mavi Kuyu’nun 500 metresini haritala.',m:{sv:'mavi'},n:500,r:3000,need:'compass',cert:'survey'},
  {id:'e3',who:'ece',cty:'mx',t:'Sak Ha: 250 m',d:'Sak Ha’nın uzun galerilerinden 250 metresini ölç.',m:{sv:'sakha'},n:250,r:2500,need:'compass',cert:'survey'},
  {id:'e4',who:'ece',cty:'fr',t:'Fontaine Noire: 200 m',d:'Akıntılı galeri dahil Fontaine Noire’ın 200 metresini ölç.',m:{sv:'noire'},n:200,r:3000,need:'compass',cert:'survey'}];
const qCur=(who,cty)=>QUESTS.find(q=>q.who===who&&q.cty===cty&&!S.qd[q.id]);  // görev verenin o ülkedeki sıradaki (açık) görevi
const qActive=()=>Object.keys(GIV).flatMap(w=>Object.keys(CTY).map(c=>qCur(w,c))).filter(Boolean);
const qMatch=(q,it,cave)=>!q.m.sv&&ctyOf(cave)===q.cty&&(!q.m.ty||it.ty===q.m.ty)&&(!q.m.n||it.n===q.m.n)&&(!q.m.sp||it.ty==='species')&&(!q.m.q||it.q===q.id);
// İlerleme: sabit buluntularda müzeye teslim edilmiş (banked) olanlar sayılır; rastgele ve görev eşyalarında dalış sonunda biriken sayaç
function qProg(q){if(q.m.sv)return Math.min(q.n,Math.floor(surveyedIn(CAVES[caveIdx(q.m.sv)].cave)));let n=S.q[q.id]||0;for(const c of CAVES)if(c.cave&&c.cty===q.cty)n+=c.cave.items.filter(it=>!it.rnd&&it.banked&&qMatch(q,it,c.cave)).length;return Math.min(n,q.n)}
// Yüzeye başarıyla çıkınca: bu dalışta alınan rastgele/görev eşyalarını say, biten görevlerin ödülünü öde. Mesaj listesi döner.
function qSurface(){const out=[]; // tamamlanan görevler: {who,t,r}
  // rastgele buluntular o ülkenin tamamlanmamış bütün görevlerine sayılır (sıra gelince boşa gitmesin); görev eşyaları yalnız kendi görevine
  for(const q of QUESTS)if(!S.qd[q.id])for(const it of items)if(it.rnd&&it.dv&&qMatch(q,it,CAVE))S.q[q.id]=(S.q[q.id]||0)+1;
  for(let again=true;again;){again=false;
    for(const q of qActive())if(qProg(q)>=q.n){S.qd[q.id]=1;S.bank+=q.r;out.push(q);again=true}}
  return out}
// Dalış başında görev eşyalarını mağaraya koy (yalnızca açık görevlerin, eksik adet kadar)
function qSpawn(){const id=CAVES[S.cave].id;
  for(const q of qActive())if(q.spawn&&qProg(q)<q.n)for(const s of q.spawn)if(s.cave===id)
    items.push({e:E.findIndex(x=>x.a+x.b===s.e),t:s.t,ty:s.ty,n:s.n,v:0,rnd:1,q:q.id})}
