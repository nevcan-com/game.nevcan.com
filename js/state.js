// --- Ekipman kataloğu ve donanım ---
// c: fiyat ($). need: satın almak için gereken sertifika (TR anahtarı). Stage için gereken sertifika adet sayısına göre değişir (bkz. need()).
const CAT={
  // cap: TANK (11 L) cinsinden hacim
  single:{slot:'tank',n:'Tek tüp 11 L',cap:1,d:'11 L, 220 bar. Başlangıç donanımı'},
  s15:{slot:'tank',n:'Tek tüp 15 L',cap:15/11,c:400,d:'15 L, 220 bar: 11 L’ye göre ~%36 fazla gaz'},
  twin:{slot:'tank',n:'Çiftli tüp 2×15 L',cap:30/11,c:1200,d:'2×15 L manifoldlu: tek 11 L’nin ~2,7 katı gaz',need:'tech1'},
  side:{slot:'tank',n:'Sidemount 2×11 L',cap:2,c:2500,d:'İki ayrı 11 L yan tüp (G ile geçilir), dar geçitlerden geçer',need:'side'},
  ccr:{slot:'tank',n:'CCR',cap:5,c:15000,d:'Sırta takılan kapalı devre. Gaz kapasitesi 5 katı',need:'ccr'},
  // CM-CCR: göğse takılan kapalı devre + 2×11 L sidemount bailout. Sidemount gibi dar geçitlerden geçer. CCR ve Sidemount kartı ister.
  cmccr:{slot:'tank',n:'CM-CCR',cap:5,c:25000,d:'Göğse takılan kapalı devre (5 kat gaz) + 2×11 L sidemount bailout tüpü. Dar geçitlerden geçer',needs:['ccr','side']},
  stage:{slot:'stage',n:'Stage tüp 5,5 L',c:1500,d:'Ayrı tüp: 5,5 L, 220 bar (1210 L). G ile geçilir. En fazla 2',max:2,need:'tech2'},
  c1:{slot:'comp',n:'Dalış bilgisayarı',c:200,d:'Derinlik, süre ve su sıcaklığı'},
  c2:{slot:'comp',n:'Teknik bilgisayar',c:1500,d:'Ek olarak ppO2, END, dönüş basıncı çizgisi (üçte bir kuralı) ve bu derinlikte kalabileceğin dakika'},
  c3:{slot:'comp',n:'HUD bilgisayar',c:3500,d:'Teknik bilgisayarın hepsi + maskede pencere: aktif tüp, derinlik, anlık tüketimle dönüşe kalan dakika'},
  l0:{slot:'light',n:'Yedek fener',d:'Küçük el feneri. Başlangıç donanımı'},
  l1:{slot:'light',n:'Ana ışık',c:900,d:'2 kat görüş mesafesi'},
  l2:{slot:'light',n:'Kanister ışık',c:2200,d:'Yaklaşık 4 kat görüş mesafesi'},
  f0:{slot:'fins',n:'Standart palet',d:'Başlangıç donanımı'},
  f1:{slot:'fins',n:'Teknik palet',c:700,d:'%50 daha hızlı',spd:1.5},
  dpv:{slot:'acc',n:'DPV',c:4000,d:'Shift ile 4 kat hız',need:'dpv'},
  cam:{slot:'acc',n:'Kamera',c:600,d:'Fotoğraf gerektiren buluntular'},
  compass:{slot:'acc',n:'Pusula',c:300,d:'Yönün ve girişin yönü. Mağara ölçümü için gerekli'},
  // Pek yakında: mağazada görünür, satılmaz (fiyat ve oyundaki işlevi sonra eklenecek)
  sonar:{slot:'acc',n:'Sonar',soon:1,d:'El tipi sonar'},
  wetnote:{slot:'acc',n:'Wet notes',soon:1,d:'Su altı not defteri ve kalem'},
  gopro:{slot:'acc',n:'Aksiyon kamerası',soon:1,d:'Kafaya ya da kola takılan küçük video kamerası'},
  // Makaralar: sarf malzemesi. Alınan metre hat stoğuna eklenir (S.line), döşedikçe biter. Fiyatlar yer tutucu.
  reel200:{slot:'line',n:'Makara 200 m',m:200,c:60,d:'200 m kılavuz hat. Döşedikçe biter',need:'survey'},
  reel500:{slot:'line',n:'Makara 500 m',m:500,c:140,d:'500 m kılavuz hat. Döşedikçe biter',need:'survey'},
  reel1k:{slot:'line',n:'Makara 1 km',m:1000,c:250,d:'1000 m kılavuz hat. Döşedikçe biter',need:'survey'},
  // Elbiseler (ins: yalıtım 0..1). Başlangıçta elbise yok.
  w3s:{slot:'suit',n:'3 mm shorty',c:150,d:'Kısa kol ve bacak. Yalıtım %20',ins:.2},
  w5:{slot:'suit',n:'5 mm ıslak elbise',c:400,d:'Tam boy. Yalıtım %45',ins:.45},
  semi:{slot:'suit',n:'Yarı kuru elbise',c:1200,d:'7 mm, sızdırmaz manşetler. Yalıtım %60',ins:.6},
  dry:{slot:'suit',n:'Kuru elbise',c:5000,d:'İçlikle birlikte. Yalıtım %80. Soğuk su kolları için',ins:.8},
  hood:{slot:'hood',n:'Başlık',c:80,d:'Yalıtıma +%10',ins:.1},
  bag1:{slot:'acc',n:'Fileli çanta',c:400,d:'6 birim hacim. Doldukça sürtünme artar',vol:6},
  bag2:{slot:'acc',n:'Büyük çanta',c:1200,d:'12 birim hacim. Doldukça sürtünme artar',vol:12}};
const SLOTS=[['tank','TÜP','tank'],['st1','STAGE 1','stage'],['st2','STAGE 2','stage'],
  ['comp','BİLGİSAYAR','comp'],['light','IŞIK','light'],['fins','PALET','fins'],['hood','BAŞLIK','hood'],['suit','ELBİSE','suit']];
const STS=['st1','st2'];
const own={single:1,l0:1,f0:1},cert={},paid={},L={tank:'single',st1:null,st2:null,comp:null,light:'l0',fins:'f0',hood:null,suit:null,hs:null}; // hs: el slotları (1-2-3)
const S={ld:{pocket:0,bag1:0,bag2:0},bank:0,log:[],page:'center',mix:'air',st:{dives:0,maxD:0,earned:0,saves:0,found:{}},scr:'title',cave:0,country:'tr',q:{},qd:{},seen:{},kp:0,news:[],pause:false,hold:0,hand:null,line:0,silt:[],sk:0,near:null,rs:null,resc:null,th:null,carry:0,load:0,heat:100,side:false,paused:true,tanks:[],cur:0,out:null,tab:'shop',train:null,TL:null,tl:0};
const p={x:0,y:0,v:0,pi:0,e:E[0],t:0,hx:1,hy:0},keys={};
const TURN=2.4,BACK=.35; // dönüş hızı (rad/sn) ve geri yüzme hız oranı
// Gaz modeli: tüketim = SCR x (derinlik/10 + 1). SCR: yüzeydeki gaz tüketim hızı (L/dk). KT, oyun saatinin gerçeğe göre hızlanma katsayısı.
const SCR=25,TANK=11*220,KT=10,SWIM=10; // SWIM: m/dk (gerçek), KT: oyun saati gerçeğin kaç katı
const OUT_SEC=5;      // tüpte gaz bitince tüp değiştirmek için verilen süre (gerçek saniye)
const A=()=>S.TL||L;
// --- Çanta: buluntular hacim kaplar. Çanta yoksa cepte 2 birim yer var. En büyük çanta otomatik kullanılır.
const POCKET=2,SIZE={coin:1,gem:1,pot:2,mask:2,chest:4,amph:4,sample:1};
const size=it=>it.photo||it.goal?0:(SIZE[it.ty]||1); // fotoğraf ve kurs hedefleri yer kaplamaz
// Çantalar el eşyası: buluntu, o an elde olan çantaya girer; çanta elde değilse cebe (2 birim). Her kabın kendi doluluğu var (S.ld).
const BAGS=['bag1','bag2'],capOf=k=>k==='pocket'?POCKET:CAT[k].vol;
const bagsOn=()=>handSlots().filter(k=>BAGS.includes(k)); // dalışa takılan çantalar (el slotlarında)
const cont=()=>BAGS.includes(S.hand)?S.hand:'pocket'; // buluntunun gireceği kap
const bagCap=()=>POCKET+bagsOn().reduce((s,k)=>s+capOf(k),0); // toplam taşıma hacmi
const ldReset=()=>{S.load=0;S.ld={pocket:0,bag1:0,bag2:0}};
// Sürtünme: her stage %5, çantadaki her hacim birimi %1. Hız (1 - sürtünme) ile çarpılır, gaz tüketimi (1 + sürtünme) ile.
const DRAG_ST=.05,DRAG_VOL=.01;
const drag=()=>DRAG_ST*(nStage(A())+(S.rs&&!S.rs.given?1:0))+DRAG_VOL*(S.load||0)+(S.th&&S.th.kid?TH_DRAG:0); // kurtarmada taşınan yedek stage de sayılır
// --- Isı (hipotermi): vücut ısısı 100'den başlar. Oyun dakikası başına kayıp = (KONFOR - su °C) x (1 - yalıtım) x HEAT_K.
// Su sıcaklığı mağaranın temp değerinden derinlikle (her 20 m'de 1 °C) düşer; soğuk kollarda cold değeri kullanılır.
// 50'nin altında titreme gaz tüketimini artırır (0'da +%30); 0 olunca dalış biter. Kurslarda ısı kaybı yok.
const COMFORT=30,HEAT_K=.24;
const insul=a=>{a=a||A();return Math.min(.95,(a.suit?CAT[a.suit].ins:0)+(a.hood?CAT.hood.ins:0))};
const waterT=(e,d)=>Math.round((e&&e.temp!=null?e.temp:(e&&e.cold)?CAVE.cold:CAVE.temp)-.05*d); // e.temp: tünele özgü sıcaklık (Homeland termoklin)
const heatLoss=(T,a)=>Math.max(0,COMFORT-T)*(1-insul(a))*HEAT_K; // oyun dakikası başına
const shiver=()=>1+.3*Math.max(0,(50-S.heat)/50);
const nStage=a=>STS.filter(s=>a[s]).length;
const cap=()=>TANK*(CAT[A().tank].cap+.5*nStage(A()));
const gasLeft=()=>S.tanks.reduce((s,t)=>s+t.gas,0);
// Stage yuvaları sertifikayla açılır: Tech 1 ilkini, Tech 2 ikincisini
const slotOpen=s=>s==='st1'?!!cert.tech1:s==='st2'?!!cert.tech2:true;
// Bir parçanın n. adedini almak için gereken sertifika
const need=(k,n)=>k==='stage'?(n>=1?'tech3':'tech2'):CAT[k].needs?CAT[k].needs.find(c=>!cert[c])||CAT[k].needs[0]:CAT[k].need; // 1. stage Tech 2, 2. stage Tech 3; needs: hepsi gerekir, ilk eksik döner
const isCCR=a=>a.tank==='ccr'||a.tank==='cmccr',isSM=a=>a.tank==='side'||a.tank==='cmccr'; // CM-CCR hem kapalı devre hem sidemount
// --- Gaz karışımları: O2 ve He oranı, tüp başına dolum ücreti ($), gereken sertifika ---
// Narkoz: END = (derinlik+10)(1-He)-10; END 30 m'yi geçince başlar. MOD: ppO2 = O2 x (derinlik/10+1); 1,4 üstünde bilgisayar uyarır (toksisite şimdilik yok).
// scr: SCR çarpanı (nitrox şimdilik dip süresini uzatır: SCR düşer; deko gelince asıl faydası oraya taşınır). max: önerilen en derin (m).
const MIX={air:{n:'Hava',o2:.21,he:0,c:0}, // hava ücretsiz
  ean32:{n:'Nitrox 32',o2:.32,he:0,c:20,scr:.85,need:'nitrox'},
  tx1845:{n:'Trimix 18/45',o2:.18,he:.45,c:120,max:60,need:'tech1'},
  tx1265:{n:'Trimix 12/65',o2:.12,he:.65,c:200,max:90,need:'tech2'},
  tx1090:{n:'Trimix 10/90',o2:.10,he:.90,c:350,max:120,need:'tech3'}}; // hipoksi şimdilik yok (kullanıcı kararı)
const scr=()=>SCR*(mixOf().scr||1); // bu dalıştaki yüzey tüketimi (karışıma göre)
const CCR_FILL=40; // CCR: sorb, O2 ve diluent için sabit dolum ücreti (diluent trimix ise x3)
const mixOf=()=>MIX[A().mix||S.mix];
const ppO2=()=>isCCR(A())?1.3:mixOf().o2*(depth()/10+1); // CCR sabit set point
const END=()=>Math.max(0,(depth()+10)*(1-mixOf().he)-10);
const narc=()=>S.scr==='dive'?Math.max(0,Math.min(1,(END()-30)/20)):0; // 0..1: 30 m'de başlar, 50 m'de en güçlü
const modOf=m=>Math.floor((1.4/m.o2-1)*10);
// Bir dalışın dolum ücreti (seçili karışım ve donanımla)
function fillCost(mix,a){a=a||L;const m=MIX[mix],st=nStage(a)*.5;
  return Math.round(isCCR(a)?CCR_FILL*(m.he?3:1)+(st+(a.tank==='cmccr'?2:0))*m.c:(CAT[a.tank].cap+st)*m.c)}
const LR=()=>{const b=({l0:4,l1:8,l2:15})[A().light]*(1-.35*narc())*(S.scr==='dive'&&!S.train?CAVE.vis||1:1); // narkoz görüşü daraltır
  return S.sk?b+(Math.min(b,SILT_VIS)-b)*Math.sqrt(S.sk):b}; // silt: fener ne olursa olsun görüş SILT_VIS'e düşer
// Elde tek şey: DPV, kamera, makara, çanta ya da çocuk. 1-2-3 tuşlarıyla, anında değişir. Hangi eşyanın hangi tuşta olduğunu oyuncu dalış hazırlığında seçer.
const HANDK=['dpv','cam','reel','bag1','bag2'],HANDN={dpv:'DPV',cam:'Kamera',reel:'Makara',bag1:'Fileli çanta',bag2:'Büyük çanta',kid:'Çocuk'};
const lineTxt=()=>Math.floor(S.line)>=1000?(Math.floor(S.line)/1000).toFixed(2).replace('.',',')+' km':Math.floor(S.line)+' m';
const handHas=k=>BAGS.includes(k)?!!own[k]:k==='dpv'?S.train==='dpv'||!!(own.dpv&&cert.dpv):k==='cam'?!!own.cam:k==='reel'?S.train==='survey'||!!(cert.survey&&own.compass&&S.line>=1):false;
// Slotlar: oyuncunun seçimi (L.hs); seçim yoksa sahip olunanlar sırayla. Sahip olunmayan ya da tekrar eden boş sayılır.
// Slot sayısı katkı puanıyla artar: başta 1, 200 puanda 2, 500 puanda 3.
const HAND_KP=[0,200,500],handN=()=>HAND_KP.filter(k=>kp()>=k).length;
function handSlots(){const h=L.hs||HANDK.filter(handHas),out=[];for(let i=0;i<handN();i++){const k=h[i];out.push(k&&handHas(k)&&!out.includes(k)?k:null)}return out}
const dpvOn=()=>!!keys.shift&&S.hand==='dpv'&&handHas('dpv');
const compassOn=()=>!!own.compass||S.train==='survey';
const LK={side:'Dar geçit · sidemount'};
const ok=e=>!e.lock||isSM(A());
// Akıntı (m/dk, tek hız): teknik paletle yüzen dalgıcın hızına eşit; teknik paletle karşıya yüzen yerinde kalır, DPV yavaşlayarak ilerler, durursa geri sürüklenir
const CUR=SWIM*CAT.f1.spd;
function next(e){let best=null,bd=-2;for(const q of E)if(q.a===e.b){const d=q.ux*e.ux+q.uy*e.uy;if(d>bd){bd=d;best=q}}return best}
const zc=(e,t)=>e.A[2]+(e.B[2]-e.A[2])*t/e.len;
const depth=()=>Math.max(0,zc(p.e,p.t)+p.v);
const ipos=it=>{const e=E[it.e];return[e.A[0]+e.ux*it.t,e.A[1]+e.uy*it.t]};
const lit=it=>{const q=ipos(it);return Math.hypot(q[0]-p.x,q[1]-p.y)<LR()*1.1};
// Satın alınan parçayı uygun yuvaya tak (stage: açık ve boş ilk stage yuvası)
function eq(k){const s=CAT[k].slot;
  if(s==='stage'){const f=STS.find(x=>slotOpen(x)&&!L[x]);if(f)L[f]='stage'}
  else if(s!=='acc')L[s]=k}
