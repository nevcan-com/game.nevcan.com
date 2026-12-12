// --- Mağara verisi: düğümler (x, y, derinlik), girişten dışarı doğru yönlü tüneller ---
function mk(N,edges,its){
  const E=edges.map(([a,b,r,lock])=>{const A=N[a],B=N[b],len=Math.hypot(B[0]-A[0],B[1]-A[1]);
    return{a,b,A,B,r,lock:lock==='side'?lock:null,cold0:lock==='cold',flow0:lock==='flow',len,ux:(B[0]-A[0])/len,uy:(B[1]-A[1])/len,seen:false,vis:false}});E.forEach((e,i)=>e.i=i);
  for(const e of E){const q=E.find(q=>q.b===e.a);e.par=q;e.d0=q?q.d0+q.len:0}
  for(const e of E)e.leaf=!E.some(q=>q.a===e.b);
  for(const it of its)if(typeof it.e==='string')it.e=E.findIndex(q=>q.a+q.b===it.e);
  for(const e of E){let q=e;while(q&&!q.cold0)q=q.par;e.cold=!!q}
  // 'cold' ile işaretli kol ve ardındakiler soğuk su; 'flow' ile işaretli kol ve ardındakiler akıntılı (girişe doğru akar). İkisi de kilit değil.
  for(const e of E){let q=e;while(q&&!q.flow0)q=q.par;e.flow=q?1:0}
  // temp: su sıcaklığı (°C, yüzeye yakın), cold: soğuk kolların suyu. ent: entrance (giriş/çıkış yapılabilen bölge) şekli
  return{E,items:its,temp:16,cold:8,ent:{shape:'circle',r:3}}}
// Entrance şekilleri: circle {r} · ellipse {rx, ry, a} · rect {w, h, a}. Merkez girişte (0,0), a: dönüş açısı (radyan)
function inEnt(x,y,s){s=s||CAVE.ent;const a=s.a||0,c=Math.cos(a),n=Math.sin(a),u=x*c+y*n,v=-x*n+y*c;
  return s.shape==='ellipse'?(u/s.rx)**2+(v/s.ry)**2<1:s.shape==='rect'?Math.abs(u)<s.w/2&&Math.abs(v)<s.h/2:Math.hypot(x,y)<s.r}
const MAIN=mk({A:[0,0,3],B:[60,-8,10],C:[120,15,18],D:[180,0,22],E:[248,-22,30],F:[315,-8,38],
  G:[128,75,20],H:[172,128,26],I:[52,-68,12],J:[90,-120,15],K:[200,60,26],L:[250,100,30],M:[262,-80,34],N:[330,-118,36],
  O:[72,108,22],P:[22,150,24],Q:[150,-150,18],R:[132,-30,16],S:[368,30,44],T:[30,40,8],U:[-10,90,12]},
  [['A','B',2.6],['B','C',2.6],['C','D',2.6],['D','E',2.3],['E','F',2.6],['C','G',2.3],['G','H',2.3],['B','I',1,'side'],['I','J',1.8],
   ['D','K',2.1],['K','L',2.1],['E','M',2.3,'flow'],['M','N',2.3],['G','O',2.2,'cold'],['O','P',2.2],['J','Q',1.8],['C','R',2],
   ['F','S',1,'side'],['A','T',2.2],['T','U',2]],
  [{e:'AT',t:30,v:150,ty:'coin',n:'Sikke'},{e:'TU',t:45,v:900,ty:'paint',n:'Mağara resimleri',photo:1,card:'Mağara Resimleri'},
   {e:'BC',t:30,v:300,ty:'coin',n:'Eski sikkeler'},{e:'CR',t:38,v:250,ty:'coin',n:'Sikke kesesi'},{e:'CD',t:34,v:500,ty:'pot',n:'Bronz kap'},
   {e:'CG',t:52,v:600,ty:'gem',n:'Gümüş takı'},{e:'GH',t:60,v:1500,ty:'reel',n:'Eski hat makarası',photo:1,card:'İlk Kaşifler'},
   {e:'DK',t:40,v:400,ty:'pot',n:'Kandil'},{e:'KL',t:55,v:1200,ty:'fossil',n:'Fosil',photo:1,card:'Fosil'},
   {e:'EF',t:64,v:4000,ty:'chest',n:'Sandık'},{e:'MN',t:40,v:2000,ty:'tablet',n:'Antik yazıt',photo:1,card:'Antik Yazıt'},
   {e:'MN',t:70,v:3500,ty:'chest',n:'Tüccar sandığı'},{e:'IJ',t:56,v:3000,ty:'amph',n:'Amfora'},
   {e:'JQ',t:50,v:1800,ty:'skull',n:'Hayvan kemikleri',photo:1,card:'Buzul Çağı Kemikleri'},
   {e:'OP',t:35,v:2500,ty:'amph',n:'Amfora yığını'},{e:'OP',t:55,v:1200,ty:'gem',n:'Altın yüzük'},{e:'FS',t:50,v:8000,ty:'mask',n:'Altın maske'}]);
// Silt: tabanı ince tortulu tüneller (e.silt 0..1). Kurtarmadaki dalgıç soğuk kolda tortu kalkınca hattı kaybetmişti.
for(const e of MAIN.E)if(['BC','OP'].includes(e.a+e.b))e.silt=.7;
// Kurs şamandıralarının uzaklığı (C'den sonra, dipteki düz tünelde), stage sürtünmesi dahil ayarlı:
// Tech 1 (60 m, 18/45): stage'e geçmeden yetmez. Tech 2 (90 m, 12/65): bir stage yetmez, ikisi yeter.
const TECH1_T=125,TECH2_T=87,TECH3_T=75; // 2026-12-12: çiftli tüp 2×15 L ile yeniden ayarlandı
// Tech 3 (110 m, 10/90, çiftli tüp + 2 stage): bir stage yetmez, ikisi yeter.
const buoy=(e,t)=>[{e,t,goal:1,ty:'buoy',n:'Şamandıra'}];
// Kurslar: ayrı satılır (c: fiyat $), geçilince sertifika verir. pre: önce gereken sertifika. icon: kurs kartındaki ekipman ikonu.
// load: kursta zorunlu donanım ve gaz karışımı (mix). Kurslarda palet her zaman standart: kurs mesafeleri standart palete göre ayarlı.
// xp: kursa yazılmak için gereken katkı puanı; cty: kursun verildiği ülkeler (Homeland'de hepsi). Mağaza her ülkede tam set.
const TR={
  side:{n:'Sidemount',c:1000,xp:100,cty:'mx',icon:'side',d:'Yan tüplerle dar geçitlerden geçmeyi öğrenirsin. Sidemount takımını açar.',
    goal:'Dar geçitten geç, şamandıraya dokun ve girişe dön. G ile iki yan tüp arasında geçebilirsin.',load:{tank:'side',fins:'f0',mix:'air'},
    cave:()=>mk({A:[0,0,3],B:[25,0,5],C:[40,4,6],D:[60,0,6]},[['A','B',2.6],['B','C',1,'side'],['C','D',2.3]],buoy(2,15))},
  nitrox:{n:'Nitrox',c:500,xp:10,cty:'tr mx',icon:'nx',d:'Zenginleştirilmiş hava (EAN32) ve MOD. Nitrox dolumunu açar: dip süresi uzar (SCR %15 düşük), MOD 33 m.',
    goal:'Nitrox 32 ile 30 metredeki şamandıraya in ve dön. MOD 33 m: daha derine inme.',load:{fins:'f0',mix:'ean32',comp:'c2'},
    cave:()=>mk({A:[0,0,3],B:[30,0,20],C:[60,4,30],D:[95,0,40]},[['A','B',2.6],['B','C',2.6],['C','D',2.6]],buoy(2,3))},
  tech1:{n:'Tech 1',c:1000,xp:50,cty:'tr',icon:'stage',d:'Çiftli tüple derin dalış, Trimix 18/45. Çiftli tüp almayı ve Trimix 18/45 (60 m) dolumunu açar.',
    goal:'Çiftli tüp ve Trimix 18/45 ile 60 metredeki şamandıraya ulaş ve dön. Tek tüp yetmez.',load:{tank:'twin',st1:null,st2:null,fins:'f0',mix:'tx1845',comp:'c2'},
    cave:()=>mk({A:[0,0,3],B:[30,0,35],C:[70,6,60],D:[235,0,60]},[['A','B',2.6],['B','C',2.6],['C','D',2.6]],buoy(2,TECH1_T))},
  tech2:{n:'Tech 2',c:2000,pre:'tech1',xp:200,cty:'tr fr',icon:'stage',d:'Çiftli tüp ve bir stage, Trimix 12/65. Stage tüp almayı (1 adet), G ile gaz değişimini ve Trimix 12/65 (90 m) dolumunu açar.',
    goal:'Çiftli tüp yetmez: Trimix 12/65 ile 90 metredeki şamandıraya ulaş, G ile stage’e geç ve dön.',load:{tank:'twin',st1:'stage',st2:null,fins:'f0',mix:'tx1265',comp:'c2'},
    cave:()=>mk({A:[0,0,3],B:[30,0,40],C:[80,8,90],D:[235,0,90]},[['A','B',2.6],['B','C',2.6],['C','D',2.6]],buoy(2,TECH2_T))},
  tech3:{n:'Tech 3',c:3000,pre:'tech2',xp:500,cty:'fr',icon:'twin',d:'Çiftli tüp ve iki stage ile 100 metrenin altı, Trimix 10/90. 2. stage tüpü ve Trimix 10/90 (100 m+) dolumunu açar.',
    goal:'Trimix 10/90 ile 110 metredeki şamandıraya ulaş ve dön. Çiftli tüp ve iki stage: tüpler arasında G ile geç.',load:{tank:'twin',st1:'stage',st2:'stage',fins:'f0',mix:'tx1090',comp:'c2'},
    cave:()=>mk({A:[0,0,3],B:[30,0,45],C:[80,8,110],D:[260,0,110]},[['A','B',2.6],['B','C',2.6],['C','D',2.6]],buoy(2,TECH3_T))},
  dpv:{n:'DPV',c:1500,xp:100,cty:'tr',icon:'dpv',d:'Scooter kullanımı ve güçlü akıntıya karşı ilerleme. DPV’yi açar.',
    goal:'Shift ile DPV’yi çalıştır: 70 saniyede şamandıraya ulaş ve girişe dön.',load:{fins:'f0',mix:'air'},tl:70,
    cave:()=>mk({A:[0,0,3],B:[50,6,5],C:[100,-6,5],D:[155,0,4]},[['A','B',2.6],['B','C',2.6],['C','D',2.6]],buoy(2,45))},
  ccr:{n:'CCR',c:4000,xp:300,cty:'fr',icon:'ccr',d:'Kapalı devre solunum cihazıyla derin dalış. CCR’yi açar.',
    goal:'CCR ile 50 metredeki şamandıraya in ve girişe dön.',load:{tank:'ccr',st1:null,st2:null,fins:'f0',mix:'air'},
    cave:()=>mk({A:[0,0,3],B:[30,0,25],C:[60,4,45],D:[100,0,50]},[['A','B',2.6],['B','C',2.6],['C','D',2.6]],buoy(2,30))},
  survey:{n:'Cave Survey',c:800,xp:150,cty:'tr mx',icon:'compass',d:'Pusulayla mağara ölçümü. Yüzerken hat kendiliğinden çekilir, kavşaklara çıkış makarası ve oku konur. Ölçtüğün tüneller katkı puanı kazandırır (para değil).',
    goal:'Pusulayla üç ölçüm istasyonuna ulaş ve girişe dön. Hat ve çıkış makaraları kendiliğinden konur; kollar arasında üstten görünümde geçilir.',load:{fins:'f0',mix:'air'},
    cave:()=>mk({A:[0,0,3],B:[25,0,6],C:[42,-18,8],D:[42,18,8],E:[55,0,10]},[['A','B',2.6],['B','C',2.2],['B','D',2.2],['B','E',2.2]],
      [1,2,3].map(e=>({e,t:20,goal:1,ty:'buoy',n:'Ölçüm istasyonu'})))}};
// Deneme dalışı: sertifika vermez, tuşları öğretir (oyunun başında dalış merkezi yaptırır). Sığ, kısa, tek tüp.
const TRIAL={n:'Deneme dalışı',icon:'single',goal:'Eğitim sikkesini C ile al, şamandıraya dokun ve girişe dön.',load:{tank:'single',st1:null,st2:null,fins:'f0',mix:'air'},
  cave:()=>mk({A:[0,0,3],B:[25,0,5],C:[45,10,7],D:[70,0,8]},[['A','B',2.8],['B','C',2.6],['C','D',2.6]],
    [{e:1,t:12,goal:1,ty:'coin',n:'Eğitim sikkesi'},{e:2,t:16,goal:1,ty:'buoy',n:'Şamandıra'}])};
const crs=k=>k==='trial'?TRIAL:TR[k];
const HOLD=1; // C basılı tutma süresi (sn): almak / fotoğraf çekmek
let E=MAIN.E,items=MAIN.items,CAVE=MAIN;function use(c){E=c.E;items=c.items;CAVE=c}
