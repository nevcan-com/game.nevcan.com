// --- Homeland: uydurma test ülkesi. Mağara dinamiklerini hızlıca denemek için basit mağaralar. Bilet ücretsiz; banka kutusuna 5 tıklamayla (+$50.000) açılır. ---
// Her mağara tek bir dinamiği öne çıkarır: dar geçit, derinlik, silt, fotoğraf, amfora, haritalama, akıntı seviyeleri, sıcaklık seviyeleri.
// Tünel başına ayarlar (mk() sonrasında): e.flow (akıntı katsayısı; 1 = teknik palet hızı), e.temp (°C), e.silt (0..1).
CTY.hm={n:'Homeland',d:'Test ülkesi. Her mağara tek bir dinamiği dener: dar geçit, derinlik, silt, fotoğraf, amfora, haritalama, akıntı ve sıcaklık.',rnd:{ty:'coin',n:'Test sikkesi'},hide:()=>!S.seen.hm}; // banka kutusuna 5 tıklamayla açılır (center.js)
const hmSet=(c,names,f)=>{for(const e of c.E)if(names.includes(e.a+e.b))f(e)};

// Dar geçit: iki sidemount geçidi, ardında buluntu
const H_SM=mk({A:[0,0,3],B:[35,0,8],C:[50,2,9],D:[95,12,10],E:[110,12,10],F:[150,0,12]},
  [['A','B',2.6],['B','C',1,'side'],['C','D',2.2],['D','E',.9,'side'],['E','F',2.2]],
  [{e:'CD',t:30,v:400,ty:'pot',n:'Kandil'},{e:'EF',t:30,v:1500,ty:'chest',n:'Sandık'}]);

// Derin: 150 metreye inen kuyu ve dipte yatay galeri
const H_DEEP=mk({A:[0,0,3],B:[18,0,30],C:[32,5,70],D:[46,0,110],E:[60,-5,150],F:[110,0,150]},
  [['A','B',3.2],['B','C',3.2],['C','D',3.2],['D','E',3.2],['E','F',2.6]],
  [{e:'CD',t:12,v:600,ty:'gem',n:'Gümüş takı'},{e:'EF',t:40,v:5000,ty:'chest',n:'Dipteki sandık'}]);

// Silt: tabanı ince tortulu, her yerde silt
const H_SILT=mk({A:[0,0,3],B:[50,0,8],C:[100,15,9],D:[155,0,10],E:[130,60,9]},
  [['A','B',2.6],['B','C',2.4],['C','D',2.2],['C','E',2]],
  [{e:'BC',t:30,v:300,ty:'coin',n:'Sikke'},{e:'CD',t:40,v:500,ty:'pot',n:'Bronz kap'},{e:'CE',t:45,v:800,ty:'gem',n:'Takı'}]);
for(const e of H_SILT.E)e.silt=1;

// İki kollu basit düzen: fotoğraf ve amfora mağaraları için, her tünelde iki buluntu
const hmTwin=()=>[{A:[0,0,3],B:[40,0,8],C:[80,-15,10],D:[120,-5,12],E:[75,35,9],F:[115,50,11]},
  [['A','B',2.8],['B','C',2.6],['C','D',2.4],['B','E',2.4],['E','F',2.2]]];
const HM_PH=[['paint','Mağara resmi'],['fossil','Fosil'],['tablet','Yazıt'],['skull','Kemikler'],['reel','Eski makara'],
  ['species','Mağara karidesi'],['paint','El izleri'],['fossil','Deniz kestanesi fosili'],['tablet','Mühür'],['species','Kör balık']];
const hmTwo=(f)=>['AB','BC','CD','BE','EF'].flatMap((e,i)=>[f(e,12,i*2),f(e,30,i*2+1)]);
const H_PHOTO=mk(...hmTwin(),hmTwo((e,t,i)=>({e,t,v:300,ty:HM_PH[i][0],n:HM_PH[i][1],photo:1})));
const H_AMPH=mk(...hmTwin(),hmTwo((e,t,i)=>({e,t,v:500,ty:'amph',n:'Amfora'})));

// Haritalama: çok dallı, bazı dallar yeniden birleşir (C ve D E'de; G ve F H'de buluşur)
const H_SURV=mk({A:[0,0,3],B:[40,0,8],C:[80,-30,10],D:[80,30,10],E:[120,0,12],F:[165,5,14],G:[150,-60,12],H:[200,-35,14],I:[215,40,15],J:[115,60,10]},
  [['A','B',2.8],['B','C',2.4],['B','D',2.4],['C','E',2.2],['D','E',2.2],['E','F',2.4],['C','G',2],['G','H',2],['F','H',2],['F','I',2],['D','J',1.8]],
  [{e:'FI',t:40,v:800,ty:'gem',n:'Takı'}]);

// Akıntı: ana galeri üçe ayrılır; düşük (0,5), orta (1: teknik palet ancak yerinde tutar), yüksek (2,5: DPV ister)
const H_CUR=mk({A:[0,0,3],B:[40,0,8],C:[95,-40,10],D:[105,0,10],E:[95,40,10],F:[150,-50,12],G:[160,0,12],H:[150,50,12]},
  [['A','B',3],['B','C',2.6],['B','D',2.6],['B','E',2.6],['C','F',2.4],['D','G',2.4],['E','H',2.4]],
  [{e:'CF',t:40,v:300,ty:'coin',n:'Düşük akıntı sikkesi'},{e:'DG',t:40,v:800,ty:'gem',n:'Orta akıntı takısı'},{e:'EH',t:40,v:2000,ty:'chest',n:'Yüksek akıntı sandığı'}]);
hmSet(H_CUR,['BC','CF'],e=>e.flow=.5);hmSet(H_CUR,['BD','DG'],e=>e.flow=1);hmSet(H_CUR,['BE','EH'],e=>e.flow=2.5);

// Termoklin: girişte 20 °C; kollar ılık (24), soğuk (12) ve buz gibi (4)
const H_TERM=mk({A:[0,0,3],B:[35,0,8],C:[90,-35,10],D:[100,0,12],E:[90,35,12],F:[145,-45,12],G:[155,0,14],H:[145,45,14]},
  [['A','B',3],['B','C',2.6],['B','D',2.6],['B','E',2.6],['C','F',2.4],['D','G',2.4],['E','H',2.4]],
  [{e:'CF',t:40,v:300,ty:'coin',n:'Ilık koldan sikke'},{e:'DG',t:40,v:800,ty:'gem',n:'Soğuk koldan takı'},{e:'EH',t:40,v:2000,ty:'chest',n:'Buz gibi koldan sandık'}]);
H_TERM.temp=20;H_TERM.cold=4;
hmSet(H_TERM,['BC','CF'],e=>e.temp=24);hmSet(H_TERM,['BD','DG'],e=>e.temp=12);hmSet(H_TERM,['BE','EH'],e=>{e.temp=4;e.cold=true});

// Kayıt dizinleri değişmesin diye listenin sonuna eklenir
CAVES.push(
  {id:'h_sm',cty:'hm',n:'Dar Geçit',cave:H_SM,info:'~150 m · 3–12 m · iki dar geçit',d:'Test: sidemount. İki dar geçidin ardında buluntular.'},
  {id:'h_deep',cty:'hm',n:'Derin Kuyu',cave:H_DEEP,info:'Kuyu 150 m + dipte ~50 m galeri',d:'Test: derinlik. Kuyu 150 metreye iner, dipte yatay galeri. Narkoz, gaz ve MOD.'},
  {id:'h_silt',cty:'hm',n:'Silt Mağarası',cave:H_SILT,info:'~210 m · 3–10 m · tortulu',d:'Test: silt-out. Her yer ince tortu; hızlı yüzme, DPV ve tabana yakın yüzmek görüşü kapatır.'},
  {id:'h_photo',cty:'hm',n:'Fotoğraf Mağarası',cave:H_PHOTO,info:'~215 m · 3–12 m · 10 fotoğraf',d:'Test: kamera. On fotoğraflık keşif.'},
  {id:'h_amph',cty:'hm',n:'Amfora Mağarası',cave:H_AMPH,info:'~215 m · 3–12 m · 10 amfora',d:'Test: çanta. On amfora; çanta dolunca yerinde kalır.'},
  {id:'h_surv',cty:'hm',n:'Labirent',cave:H_SURV,info:'~580 m · 3–15 m · birleşen dallar',d:'Test: haritalama. Çok dallı; bazı dallar yeniden birleşir.'},
  {id:'h_cur',cty:'hm',n:'Üç Akıntı',cave:H_CUR,info:'~410 m · 3–12 m · düşük / orta / yüksek akıntı',d:'Test: akıntı. Ana galeri üçe ayrılır: düşük, orta ve yüksek akıntı.'},
  {id:'h_term',cty:'hm',n:'Termoklin',cave:H_TERM,info:'~400 m · 3–14 m · 24 / 12 / 4 °C',d:'Test: sıcaklık. Girişte 20 °C; kollar ılık (24), soğuk (12) ve buz gibi (4 °C).'});
