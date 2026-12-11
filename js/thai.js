// --- Tayland kurtarması (hikâye 2. aşama): haritasız mağarada mahsur kalan 4 çocuk. Kurgu: isimler ve mağara uydurma. ---
// Akış: CCR alınınca acil çağrı (Hasan Usta) → Havalimanı'nda Tayland açılır → varış sahnesi (Niran) → Mağaralar'da ACİL kartı.
//  1. Arama dalışı: mağara haritasız ve çok kollu; çocukları (ilk çıkıntı, TH_ROOMS[0]) bul ve dön. Bulununca oraya kadar hat döşenir (e.rl).
//     Su yükseldikçe çocuklar daha içerideki çıkıntılara çekilir (TH_ROOMS 1–3): hat yalnız bilinen son yere kadar; ötesini yeniden bulursun.
//  2. Dört kurtarma dalışı: odada bir çocuğun üstünde C basılı (tam yüz maskesi) → yanında taşırsın: sürtünme +TH_DRAG
//     (hız ×0,65, gaz ×1,35). Çocuk kendi tüpünden (11 L) TH_SCR ile solur; biterse görev başarısız. Dalış başına bir çocuk.
//  3. Yükselen su: her başarılı dalıştan sonra su seviyesi 1 artar (en çok TH_MAX). Görüş düşer, akıntı (girişe doğru) güçlenir.
//     Kalan iş (arama + çocuklar) kalan dalış hakkına sığmazsa görev başarısız. Çocuksuz dönmek serbest ama bir hak harcar.
// Başarısızlık (çocuğun ya da senin gazın, hipotermi, su): Mavi Kuyu'daki gibi hiç yaşanmamış gibi (failScreen, rsRestore).
// İlerleme S.seen'de: th_call, th_lv (su seviyesi), th_found, th_kids (kurtarılan), th_done.
const TH_MAX=7,TH_DRAG=.35,TH_SCR=22,TH_CUR=.09; // TH_SCR: korkmuş çocuk; TH_CUR: su seviyesi başına akıntı (teknik palet hızına oran)
// Çocukların çıkıntıları: [kenar, girişten uzaklık (o kenarda, m; eksi: kenarın sonundan)]. Arama 0'da; 1., 2., 3. çocuk 1, 2, 3'te; 4. çocuk 3'te.
const TH_ROOMS=[['HI',-6],['KL',28],['MO',28],['Pp1',-3]];
const TH_KIDS=['Ploy','Krit','Nam','Tong'],TH_GEN={Ploy:'Ploy’un',Krit:'Krit’in',Nam:'Nam’ın',Tong:'Tong’un'},TH_DA={Ploy:'da',Krit:'de',Nam:'da',Tong:'da'}; // tamlayan eki, 'de/da'
const thLv=()=>S.seen.th_lv||0,thKids=()=>S.seen.th_kids||0;
const thOpen=()=>!!S.seen.th_call&&!S.seen.th_done;
const thLeft=()=>(S.seen.th_found?0:1)+4-thKids(); // kalan dalış ihtiyacı
const mekIdx=()=>caveIdx('mek');
const thEdge=n=>MEK.E.find(e=>e.a+e.b===n);
// Bu dalıştaki çıkıntı: {i, e, t}
function thRoomAt(i){const [n,d]=TH_ROOMS[i],e=thEdge(n);return {i,e,t:d<0?e.len+d:d}}
const thRoomIdx=()=>S.seen.th_found?Math.min(3,thKids()+1):0;
const thRoom=()=>thRoomAt(S.th&&S.th.room!=null?S.th.room:thRoomIdx());
// Hat: bilinen en ileri çıkıntıya kadar (S.seen.th_line: çıkıntı dizini, yoksa hat yok). Kenarda e.rl: hattın o kenardaki uzunluğu.
function thLines(){for(const e of MEK.E)e.rl=0;const li=S.seen.th_line;if(li==null)return;
  const r=thRoomAt(li);r.e.rl=r.t;for(let q=r.e.par;q;q=q.par)q.rl=q.len}
if(S.seen.th_found&&S.seen.th_line==null)S.seen.th_line=0; // önceki sürümün kaydı
thLines();
// Su seviyesine göre görüş ve akıntı
function thWater(){const lv=thLv();MEK.vis=.75-.06*lv;MEK.mud=.35+.04*lv;MEK.curK=TH_CUR*lv;for(const e of MEK.E)e.flow=lv?1:0}
thWater();

// Karakterler
CHAR.niran={n:'Niran Chaiyo',r:'Park korucusu'};
LOOK.niran={skin:'#c08a5e',hair:'#151010',st:'short',top:'shirt',col:'#4a6a3a',cap:'#3a5230'};

// --- Arka plan: kireçtaşı kuleleri, orman, muson yağmuru ---
const _sbgT=sceneBg;sceneBg=(x,w,h,kind)=>{if(kind!=='th')return _sbgT(x,w,h,kind);
  const grad=(y0,y1,...c)=>{const gg=x.createLinearGradient(0,y0,0,y1);c.forEach((col,i)=>gg.addColorStop(i/(c.length-1),col));return gg};
  x.clearRect(0,0,w,h);x.fillStyle=grad(0,h*.7,'#4a5560','#8a969a','#a8b2a8');x.fillRect(0,0,w,h);
  for(const [cx,bw,ht,col] of [[.12,.16,.62,'#5d6e62'],[.34,.12,.5,'#4f6256'],[.55,.18,.7,'#5a6b5e'],[.8,.14,.56,'#4c5e52']]){ // kireçtaşı kuleleri
    x.fillStyle=col;x.beginPath();x.moveTo(w*(cx-bw/2),h*.7);x.bezierCurveTo(w*(cx-bw/2),h*(.7-ht),w*(cx+bw/2),h*(.7-ht),w*(cx+bw/2),h*.7);x.fill();
    x.fillStyle='#2f5a32';for(let i=0;i<6;i++){x.beginPath();x.arc(w*(cx-bw/2+bw*i/5),h*(.7-ht*.62)+Math.sin(i*2)*8,w*.022,0,7);x.fill()}}
  x.fillStyle='#244a28';x.fillRect(0,h*.62,w,h*.38);
  for(let i=0;i<16;i++){x.fillStyle=i%2?'#2c5a2e':'#1f4a24';x.beginPath();x.ellipse(w*i/15,h*.62,w*.06,h*.06,0,0,7);x.fill()}
  x.fillStyle='#0a0d0c';x.beginPath();x.ellipse(w*.5,h*.68,w*.07,h*.08,0,Math.PI,0);x.fill(); // mağara ağzı
  x.fillStyle=grad(h*.68,h,'#7a5a3a','#4a3522');x.beginPath();x.ellipse(w*.5,h*.8,w*.42,h*.13,0,0,7);x.fill(); // çamurlu su
  x.strokeStyle='rgba(220,230,240,.35)';x.lineWidth=1.5;for(let i=0;i<120;i++){const a=(i*97)%w,b=(i*53)%(h*.9);x.beginPath();x.moveTo(a,b);x.lineTo(a-6,b+22);x.stroke()} // yağmur
  x.fillStyle=grad(h*.5,h,'rgba(4,8,20,0)','rgba(4,8,20,.8)');x.fillRect(0,h*.5,w,h*.5)};

// --- Sahneler ---
const TH_CALL=[[null,'Gece yarısı telefon çalıyor. Arayan Hasan Usta.'],
  ['hasan','Haberleri gördün mü? Tayland’ın kuzeyinde, bir dağ mağarasında dört çocuk mahsur kalmış.'],
  ['hasan','Okul tatilinde keşfe girmişler. Arkalarından muson yağmuru basmış; girişten itibaren her yer su altında.'],
  ['hasan','Mağaranın haritası yok. Kimse çocukların nerede olduğunu bilmiyor. Uzun ve çamurlu bir mağara: CCR’ı olan dalgıçlara ihtiyaç var.'],
  ['hasan','Önce arama: çocukları bulacağız. Sonra her dalışta birini çıkaracağız. Tam yüz maskesi takıp yanında taşıyacaksın.'],
  ['hasan','Yağmur durmuyor; her dalıştan sonra su yükselecek. Havalimanında Tayland bileti seni bekliyor.']];
const TH_ARR=[['niran','Hoş geldin. Ben Niran, bu dağların korucusuyum. Mağaranın adı Tham Khao Mek: Bulut Dağı Mağarası.'],
  ['niran','Çocuklar dört gündür içeride. Aileleri girişte bekliyor. Biz kuru kısımları biliriz ama suyun altını kimse görmedi.'],
  ['hasan','Su 26 derece ama çamurlu; görüş birkaç metre. İçeride kollar çok, düz devam eden yol her zaman doğru yol değil.'],
  ['hasan','İlk dalış arama: çocukları bul ve dön. Bulunca oraya kadar hat döşeriz; sonraki dalışlarda hattı izlersin.'],
  ['hasan','Ama su yükseldikçe çocuklar daha içeriye, daha yükseğe çekilecek. Hattın bittiği yerden sonrasını her seferinde yeniden bulman gerekecek. Akıntı da her gün sertleşecek.'],
  ['niran','Meteoroloji yağmurun sürmesini bekliyor. Yedi dalışlık vaktimiz var; sonra su odaya ulaşır.']];

function thCall(){if(own.ccr&&!S.seen.th_call)sc('th_call','town',TH_CALL)}
const _sasT=storyAfterShow;storyAfterShow=s=>{if(s==='hub')thCall();_sasT(s)};
const _arrT=storyArrive;storyArrive=k=>{if(k==='th')sc('arr_th','th',TH_ARR);_arrT(k)};

// --- Dalış ---
function thStart(){S.th=null;if(S.resc!=='th'||CAVES[S.cave].id!=='mek'||!thOpen())return;
  CAVE.items=items=items.filter(it=>!it.rnd);thWater();
  S.th={found:!!S.seen.th_found,reached:false,kid:null,room:thRoomIdx()};
  if(S.seen.th_found){const r=thRoom(),n=TH_KIDS[thKids()];
    items.push({e:E.indexOf(r.e),t:r.t-1,ty:'child',n,act:'Tam yüz maskesini tak',rnd:1,v:0,fn:thTake})}}
function thTake(it){const T=S.th;it.got=true;T.kid={n:it.n,gas:TANK};S.hand='kid';handHUD();sfx('item');
  toast(it.n+' maskeyi taktı, sana sıkıca tutunuyor. Hattı izle ve girişe dön.')}
function thUpdate(dt){const T=S.th;if(!T||T.failed)return;
  const r=thRoom();if(!T.reached&&p.e===r.e&&Math.abs(p.t-r.t)<4){T.reached=true;sfx('buoy');
    toast(T.found?'Çocuklar burada, yükseğe çekilmişler. Birinin üstünde C’yi basılı tut.':'Çocukları buldun! Dördü de hayatta. Şimdi girişe dön ve haber ver.')}
  if(T.kid){T.kid.gas-=TH_SCR*(depth()/10+1)*KT/60*dt;if(T.kid.gas<=0){T.kid.gas=0;thFail('kid')}}}
const TH_FAIL={kid:k=>TH_GEN[k]+' tüpü bitti.',water:()=>'Su odaya ulaştı: kalan dalış hakkı çocukları çıkarmaya yetmedi.'};
function thFail(k,why){const T=S.th;if(!T||T.failed)return;T.failed=true;S.paused=true;for(const q in keys)keys[q]=false;sfx('deny');
  failScreen('Tayland: dört çocuk',k==='dead'?(why||'Dalış bitti.'):TH_FAIL[k](T.kid&&T.kid.n),'th')}
// surface() başında: ölüm ya da su yetmezliği başarısızlıktır
function thSurfaceFail(dead,why){const T=S.th;if(!T)return false;if(T.failed)return true;
  if(dead){thFail('dead',why);return true}
  const need=(T.found||T.reached?0:1)+4-thKids()-(T.kid?1:0),left=TH_MAX-thLv()-1;
  if(need>0&&need>left){thFail('water');return true}
  return false}
// Başarılı çıkış: su yükselir, ilerleme kaydedilir; mesaj ve sahneler
function thEnd(){const T=S.th;S.th=null;if(!T)return null;S.resc=null;const s=S.seen,out=[];let msg='',add=0;
  s.th_lv=thLv()+1;
  if(T.reached)s.th_line=Math.max(s.th_line??-1,T.room);
  if(T.reached&&!s.th_found){s.th_found=1;add+=10;msg+=' Çocuklar bulundu! Oraya kadar hat döşendi.';
    sc(null,'th',[[null,'Çamurlu bir kayanın üstünde dört çift göz, fenerinin ışığında parlıyor.'],
      ['hasan','Dördü de hayatta! Yorgun ve aç, ama hayatta. Hattı oraya kadar döşedik.'],
      ['niran','Aileler girişte ağlıyor… Bu sefer sevinçten. Şimdi onları birer birer çıkarmalıyız. (+10 katkı)'],
      {news:{h:'Tayland’da kayıp dört çocuk mağarada sağ bulundu',s:'Haritası olmayan mağarada günlerdir aranan çocuklara uluslararası ekibin dalgıcı ulaştı. Kurtarma başlıyor.',ic:{ty:'reel'},cty:'th'}}])}
  if(T.kid){s.th_kids=thKids()+1;S.bank+=2000;add+=10;msg+=' '+T.kid.n+' dışarıda, sağlık ekibine teslim edildi: +'+money(2000)+'.';
    if(s.th_kids<4)sc(null,'th',[['niran',T.kid.n+' ailesine kavuştu! '+(4-s.th_kids)+' çocuk daha içeride. (+10 katkı)'],
      ['hasan',s.th_kids<3?'Su yine yükseldi; diğerleri daha içeriye, daha yüksek bir çıkıntıya çekilmiş olmalı. Hattın bittiği yerden sonrasını bulman gerek.':'Son çocuk aynı yerde bekliyor; daha yükseğe çıkacak yer kalmadı. Acele et.']]);
    else{s.th_done=1;S.bank+=5000;add+=40;msg+=' Dört çocuğun tamamı kurtarıldı! Ekipten teşekkür: +'+money(5000)+'.';
      sc(null,'th',[['niran',T.kid.n+' '+TH_DA[T.kid.n]+' dışarıda. Dördü de evde… Bu dağlar bu kadar mutlu bir gün görmedi.'],
        ['hasan','Haritasız mağara, çamur, yükselen su… Ve kimse geride kalmadı. Seninle çalışmak onurdu. (+50 katkı)'],
        {news:{h:'Dört çocuğun tamamı mağaradan kurtarıldı',s:'Muson yağmurlarıyla dolan mağaradan çocuklar tam yüz maskeleriyle tek tek çıkarıldı. Kurtarma ekibi gönüllü dalgıçlara teşekkür etti.',ic:{ty:'reel'},cty:'th'}}])}}
  else if(T.found)msg+=' Çocuksuz döndün.';
  if(!s.th_done){msg+=' Su yükseliyor: seviye '+s.th_lv+'/'+TH_MAX+', kalan dalış hakkı '+(TH_MAX-s.th_lv)+'.'}
  S.kp+=add;if(add)msg+=' Katkı puanı +'+add+'.';thLines();thWater();
  return {msg,log:{found:T.reached,kid:T.kid&&T.kid.n}}}

// --- HUD (#hud-rescue) ---
function thHUD(h){const T=S.th,lv=thLv();let t,w=false;
  if(T.kid){t='Taşınan: '+T.kid.n+' · '+Math.round(T.kid.gas/TANK*220)+' bar · çocuk '+(thKids()+1)+'/4';w=T.kid.gas<TANK/4}
  else if(!T.found)t=T.reached?'Çocuklar bulundu · girişe dön ve haber ver':'ARAMA · çocukların odasını bul · görüş %'+Math.round(MEK.vis*100);
  else t=T.reached?'Çocuklar burada · birinin üstünde C basılı: maske':(S.seen.th_line>=T.room?'Hattı izle':'Hat bitti: çocuklar daha içeride, ara')+' · çocuk '+(thKids()+1)+'/4';
  h.textContent=t+' · su '+lv+'/'+TH_MAX;h.classList.toggle('warn',w)}
const thSub=()=>'ACİL · Tayland · '+(S.seen.th_found?'çocuk '+(thKids()+1)+'/4: tam yüz maskesiyle taşıyacaksın, yavaşlarsın':'arama dalışı: haritasız mağara')+' · su '+thLv()+'/'+TH_MAX;

// --- Çizim ---
// Çocuk: küçük gövde, sarı kask, turuncu tam yüz maskesi. dir: yandan görünümde yön
function kid(x,y,ang,s,mask){g.save();g.translate(x,y);g.rotate(ang);g.scale(s,s);
  cap2(-14,-6,24,12,'#d94f3a');shape('#f0c098',()=>g.arc(14,0,6,0,7));shape('#ffd23f',()=>g.arc(13,-3,6,Math.PI,0));
  if(mask){shape('#ff8a3d',()=>g.roundRect(15,-4,7,8,3));cap2(-10,6,18,5,'#b8c4d0')}g.restore()}
function thRoomXY(){const r=thRoom();return [r.e.A[0]+r.e.ux*r.t,r.e.A[1]+r.e.uy*r.t]}
function thDrawTop(X,Y,k){const T=S.th;if(!T||CAVE!==MEK)return;const [rx,ry]=thRoomXY(),e=thRoom().e;
  if(e.seen||Math.hypot(rx-p.x,ry-p.y)<LR()+8){g.fillStyle='rgba(190,160,110,.55)';g.beginPath();g.ellipse(X(rx),Y(ry),2.2*k,1.6*k,Math.atan2(e.uy,e.ux),0,7);g.fill(); // çamurlu kaya çıkıntısı
    const n=4-thKids()-(T.kid?1:0);for(let i=0;i<n;i++)kid(X(rx)+(i-1.5)*20,Y(ry)+Math.sin(TM*2+i)*2,-Math.PI/2,1,false)}
  if(T.kid)kid(W/2-p.hy*18,H/2+p.hx*18,Math.atan2(p.hy,p.hx),.9,true)}
function thDrawSide(list,X,Y,k){const T=S.th;if(!T||CAVE!==MEK)return;const r=thRoom(),e=r.e;
  if(list.includes(e)){const t=r.t,zt=zc(e,t)-e.r;g.fillStyle='rgba(220,240,255,.4)';g.fillRect(X(e.s0+t-3),Y(zt),6*k,.5*k); // hava (odanın su yüzeyi)
    const n=4-thKids()-(T.kid?1:0);for(let i=0;i<n;i++)kid(X(e.s0+t-1.5+i*.9),Y(zt)-2,-Math.PI/2,.9,false)}
  if(T.kid){const f=(p.hx*p.e.ux+p.hy*p.e.uy)<0?-1:1;kid(W/2-f*6,H/2+18,f<0?Math.PI:0,.9,true)}}
function thMini(X,Y){const T=S.th;if(!T||!T.found||CAVE!==MEK||!(S.seen.th_line>=T.room))return; // yalnız bilinen yer
  const [rx,ry]=thRoomXY();g.fillStyle='#ffd23f';g.beginPath();g.arc(X(rx),Y(ry),4,0,7);g.fill()}

// --- Mağaralar: ACİL kartı (Tayland'dayken) ---
function thPrep(){S.cave=mekIdx();S.resc='th';use(MEK);openPage('prep')}
function thCard(){const card=el('div','cave rescue'),pv=document.createElement('canvas');pv.width=520;pv.height=260;pv.className='pv';
  const x=pv.getContext('2d');sceneBg(x,520,260,'th');x.fillStyle='rgba(216,50,42,.85)';x.fillRect(0,0,520,40);x.fillStyle='#fff';x.font='bold 22px Nunito,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('ACİL · KURTARMA',260,21);
  const k=thKids(),lv=thLv(),meta=el('div','meta');
  meta.append(el('div','l','ACİL · THAM KHAO MEK'),el('h2','',S.seen.th_found?'Kurtarma: çocuk '+(k+1)+'/4':'Arama: dört çocuk kayıp'),
    el('p','dim',S.seen.th_found?(S.seen.th_line>=thRoomIdx()?'Çocuklar hattın sonunda bekliyor.':'Su yükseldi: çocuklar hattın bittiği yerden daha içeriye çekildi.')+' Tam yüz maskesini tak ve birini yanında taşıyarak çıkar.':'Haritasız, çamurlu ve çok kollu bir mağara. Çocukların kuru odasını bul ve dön.'));
  const cs=el('dl','cstats');
  for(const [a,b] of [['Su seviyesi',lv+' / '+TH_MAX+' · görüş %'+Math.round((.75-.06*lv)*100)],['Kalan dalış hakkı',(TH_MAX-lv)+' (gereken '+thLeft()+')'],
    ['Kurtarılan',k+' / 4'],['Ödül','Çocuk başına '+money(2000)+' · +10 katkı']])cs.append(el('dt','',a),el('dd','',b));
  const b=el('button','','Kurtarmaya hazırlan');b.onclick=thPrep;meta.append(cs,b);card.append(pv,meta);return card}
const _rlT=renderLevels;renderLevels=()=>{_rlT();if(S.country==='th'&&thOpen())$('caveList').prepend(thCard())};
// Kasaba: ACİL çubuğu (başka ülkedeyken Havalimanı'na yönlendirir)
const _sdT=storyDecorate;storyDecorate=s=>{_sdT(s);
  if(s==='hub'&&thOpen()){const here=S.country==='th',b=el('button','rbar');
    b.append(el('span','l','ACİL'),el('b','',S.seen.th_found?'Tayland: çocuklar odada, '+thKids()+'/4 kurtarıldı':'Tayland: dört çocuk mağarada mahsur'),el('span','small',here?'Tham Khao Mek · Mağaralar':'Havalimanı · Tayland'));
    b.onclick=()=>here?show('levels'):openPage('travel');$('places').before(b)}};
