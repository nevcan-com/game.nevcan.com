// --- Kurtarma görevleri (hikâye 2. aşama): hava cebinde mahsur kalmış canlı dalgıç. Ceset çıkarma yok. ---
// Akış: şart sağlanınca kasabada acil çağrı sahnesi → Mağaralar'da kırmızı ACİL kartı → kurtarma dalışı:
//  1. Dalgıca hava cebi süresi dolmadan ulaş (süre dalış başından sayılır, oyun dakikası).
//  2. C basılı: yedek stage'i ver (o ana kadar sen taşırsın: stage kadar sürtünme).
//  3. Dalgıç izini takip eder; standart paletle yüzer, arkanda durur. Aradaki mesafe (iz boyunca) R_CONTACT'ı geçerse temas kopar: durur, bekler.
//  4. Kendi tüpünden (verilen stage) solur. Gaz paylaşımı şimdilik yok (kullanıcı kararı): tüpü biterse görev başarısız.
//  5. Girişte birlikte E ile çıkınca görev tamam: para, katkı puanı, gazete.
// Başarısızlık: hava cebi süresi dolması, kazazedenin tüpünün bitmesi, senin gazının bitmesi / hipotermi, onsuz ya da ona ulaşmadan çıkmak.
// Başarısız görev hiç yaşanmamış gibi olur: dalıştan önceki kayda dönülür; ekranda "Tekrar dene" ve "Ana menüye dön".
// Çağrı: yarı kuru ya da kuru elbise alındıktan sonra bir gerçek dalış yapılınca (soğuk kol 8 °C).
const RESCUES=[
  {id:'r1',cave:'mavi',cty:'tr',e:'OP',back:4,who:'can',t:'Soğuk kolda mahsur dalgıç',r:3000,kp:30,pocket:40,
    open:()=>suitDives()>=1,req:'Yarı kuru ya da kuru elbise (su 8 °C)',hint:'soğuk kolun sonunda',nm:['Can','Can’a','Can’ın'], // ad: yalın, yönelme, tamlayan (Türkçe ekler)
    
    d:'Can Erdem soğuk kolda tortu kalkınca hattı kaybetti; kolun sonundaki hava cebinde bekliyor. Ona yedek stage götür ve birlikte çık.',
    where:'Ana galeriden ayrılan soğuk kola (8 °C) gir ve sonuna kadar yüz.',
    news:{h:'Mavi Kuyu’da mahsur kalan dalgıç kurtarıldı',s:'Hava cebinde bekleyen dalgıç, gönüllü bir mağara dalgıcının götürdüğü yedek tüple sağ salim çıkarıldı.',ic:{ty:'reel'}}}];
const R_SCR=25,R_CONTACT=8,R_GAP=1.6; // kurtarılanın SCR'si (L/dk), temas mesafesi (m), arkanda durduğu mesafe (m)
// Elbise alındıktan sonra yapılan gerçek dalış sayısı (elbise yoksa -1). Elbisenin ilk görüldüğü andaki dalış sayısı S.seen.suit_at'te.
const realDives=()=>S.log.filter(d=>!d.course).length;
function suitDives(){if(!own.semi&&!own.dry)return -1;if(S.seen.suit_at==null)S.seen.suit_at=realDives();return realDives()-S.seen.suit_at}
const rsAvail=()=>RESCUES.filter(r=>r.cty===S.country&&!S.seen[r.id+'_done']&&r.open());
const rsOpen=()=>rsAvail().filter(r=>S.seen[r.id+'_call']);

// Karakterler
CHAR.hasan={n:'Hasan Usta',r:'Mağara kurtarma ekibi'};CHAR.can={n:'Can Erdem',r:'Ziyaretçi dalgıç'};
LOOK.hasan={skin:'#d6a07a',hair:'#9a9a9a',st:'short',top:'fleece',col:'#d8322a',acc:'#f2f2f2',beard:1,helmet:1};
LOOK.can={skin:'#e6b28c',hair:'#2a1a10',st:'curly',top:'wet',col:'#1b222c',acc:'#ffd23f'};

// --- Sahneler ---
const RTXT={r1:{
  call:[[null,'Telefon çalıyor. Ekranda: Mağara Kurtarma Ekibi.'],
    ['hasan','Hasan ben, kurtarma ekibinden. Numaranı Selin verdi. Acil bir durum var.'],
    ['hasan','Bu sabah Mavi Kuyu’ya iki dalgıç girmiş. Soğuk kolda tortu kalkmış, görüş sıfıra inmiş, hattı kaybetmişler.'],
    ['hasan','Biri çıkabildi. Diğeri, Can, kolun sonundaki hava cebinde olmalı. Gazı bitti ama cepteki hava bir süre yeter. Kırk dakika, belki biraz fazla.'],
    ['hasan','Ekibim yolda ama sen daha yakınsın ve soğuk suya uygun elbisen var. Ona yedek bir stage götür. Stage’i biz veriyoruz, sen taşıyacaksın.'],
    ['hasan','Tüpü teslim et, sonra önden yavaş yüz. Can standart paletle senin kadar hızlı değil; teması koparma, koparsa durur ve seni bekler.'],
    ['hasan','Can’ın tek gazı o stage olacak: oyalanırsan yetmez. Kendi gaz planını da dönüşün yavaş olacağına göre yap. Su 8 derece.'],
    [null,'Mağaralar sayfasında kırmızı bir ACİL kartı açıldı.']],
  ok:[['can','Işığını gördüğüm an… Hattı kaybedince aklıma ilk gelen o cep oldu. Sağ ol, gerçekten.'],
    ['hasan','Temiz iş. Önden sakin yüzdün, teması koparmadın. Kurtarma tam olarak budur.'],
    ['hasan','Kulübe söyledim: soğuk kola kalıcı hat ve yön okları çekilecek. Bir daha kimse orada kaybolmasın.']]}};
const RFAIL={late:'Hava cebine zamanında ulaşamadın.',gas:'Can’ın tüpü bitti.',none:'Can’a ulaşmadan yüzeye çıktın.',left:'Can’ı geride bırakıp çıktın.'};

function rsCall(){for(const r of rsAvail())if(!S.seen[r.id+'_call']&&RTXT[r.id])sc(r.id+'_call','town',RTXT[r.id].call)}
const _sasR=storyAfterShow;storyAfterShow=s=>{if(s==='hub')rsCall();_sasR(s)};

// --- Dalış ---
// Dalış başında (spawn'dan sonra) çağrılır: kurtarma seçildiyse mahsur dalgıcı mağaraya koy
function rsStart(){S.rs=null;const r=RESCUES.find(x=>x.id===S.resc);if(!r||CAVES[S.cave].id!==r.cave||!rsOpen().includes(r))return;
  const e=E.findIndex(x=>x.a+x.b===r.e),it={e,t:E[e].len-r.back,ty:'diver',n:who(r.who).n,act:'Yedek stage’i ver',rnd:1,resc:1,v:0};
  items.push(it);S.rs={r,it,given:false,failed:false,gas:TANK,trail:[],f:null,gap:0,lost:false,air:r.pocket,warn:-1e9,hx:1,hy:0}}
// Stage'i ver: takip başlar
function rsGive(it){const R=S.rs;it.got=true;R.given=true;const q=ipos(it);
  R.f={x:q[0],y:q[1],e:E[it.e],t:it.t,z:zc(E[it.e],it.t)-E[it.e].r+.8};R.trail=[];sfx('item');
  toast(S.rs.r.nm[0]+': “Sağ ol!” Stage’i aldı ve seni takip ediyor. Önden yavaş yüz, teması koparma.')}
function rsUpdate(dt){const R=S.rs;if(!R||R.failed)return;const n=R.r.nm[0];
  if(!R.given){R.air=R.r.pocket-S.time*KT/60;
    if(R.air<=0)rsFail('late');
    return}
  // İz: oyuncunun geçtiği noktalar (0,5 m'de bir). Geri dönülürse iz o noktadan kısalır; dalgıca kadar dönülürse sıfırlanır.
  const T=R.trail,lp=T.length?T[T.length-1]:R.f,cz=depth();
  if(Math.hypot(p.x-lp.x,p.y-lp.y)>=.5){let cut=-2;
    if(Math.hypot(p.x-R.f.x,p.y-R.f.y)<.5)cut=-1;else for(let i=T.length-2;i>=0;i--)if(Math.hypot(T[i].x-p.x,T[i].y-p.y)<.5){cut=i;break}
    if(cut>-2)T.length=cut+1;else T.push({x:p.x,y:p.y,e:p.e,t:p.t,z:cz})}
  let gap=0,q=R.f;for(const c of T){gap+=Math.hypot(c.x-q.x,c.y-q.y);q=c}gap+=Math.hypot(p.x-q.x,p.y-q.y);R.gap=gap;
  if(gap>R_CONTACT){if(!R.lost){R.lost=true;sfx('deny');toast('Temas koptu: '+n+' durdu, seni bekliyor. Geri dön.')}}
  else{if(R.lost){R.lost=false;toast(n+' ile temas yeniden kuruldu')}
    // Takip: iz boyunca, standart palet hızıyla, arkanda R_GAP kadar mesafe bırakarak
    let step=Math.min(SWIM*KT/60*dt,Math.max(0,gap-R_GAP));
    while(step>1e-6&&T.length){const c=T[0],d=Math.hypot(c.x-R.f.x,c.y-R.f.y);
      if(d>1e-6){R.hx=(c.x-R.f.x)/d;R.hy=(c.y-R.f.y)/d}
      if(d<=step){step-=d;R.f=c;T.shift()}
      else{const k=step/d,f=R.f;R.f={x:f.x+(c.x-f.x)*k,y:f.y+(c.y-f.y)*k,e:k>.5||f.e!==c.e?c.e:f.e,t:f.e===c.e?f.t+(c.t-f.t)*k:c.t,z:f.z+(c.z-f.z)*k};step=0}}}
  // Gaz: yalnızca verilen stage. Biterse görev başarısız (paylaşım yok).
  R.gas-=R_SCR*(Math.max(0,R.f.z)/10+1)*KT/60*dt;if(R.gas<=0){R.gas=0;rsFail('gas')}}
// Girişte E: kurtarılan geride kaldıysa önce uyar; 3 sn içinde tekrar E ile onsuz çıkılır
function rsExitOk(){const R=S.rs;if(!R||(R.given&&R.gap<=R_CONTACT))return true;
  if(performance.now()-R.warn<3000)return true;R.warn=performance.now();sfx('deny');
  toast((R.given?R.r.nm[0]+' geride ('+Math.round(R.gap)+' m)':R.r.nm[1]+' ulaşmadın')+'. Çıkarsan görev başarısız olur: tekrar E');return false}
// Yüzeye çıkış: sonuç. Başarıda ödül burada, katkı puanı ve sahneler storySurface'te.
// surface() başında: başarısızsa (ölüm, onsuz ya da ulaşmadan çıkış) başarısızlık ekranı açılır ve true döner (normal çıkış olmaz)
function rsSurfaceFail(dead,why){const R=S.rs;if(!R||R.failed)return !!(R&&R.failed);
  if(dead){rsFail('dead',why);return true}
  if(!R.given){rsFail('none');return true}
  if(R.gap>R_CONTACT){rsFail('left');return true}
  return false}
// Başarılı çıkış: ödül (katkı puanı ve sahneler storySurface'te)
function rsEnd(dead){const R=S.rs;S.rs=null;if(!R)return null;S.resc=null;const r=R.r;
  S.seen[r.id+'_done']=1;S.bank+=r.r;return {id:r.id,ok:true,n:R.it.n,t:r.t,r:r.r}}
const rsMsg=x=>' Kurtarma: '+x.n+' sağ salim yüzeyde, +'+money(x.r)+'.';
// --- Başarısızlık: hiç yaşanmamış gibi. Dalış öncesi kayıt (rsSnap) geri yazılır, sayfa yeniden yüklenir. ---
const RS_RETRY='caveDiver.rescueRetry';
function rsSnap(){save();S.rsSnap=localStorage.getItem(SAVE_KEY)}
function rsFail(k,why){const R=S.rs;if(!R||R.failed)return;R.failed=true;S.paused=true;for(const q in keys)keys[q]=false;sfx('deny');
  failScreen(R.r.t,k==='dead'?(why||'Dalış bitti.'):RFAIL[k],R.r.id)}
// Ortak başarısızlık ekranı (Mavi Kuyu ve Tayland): next = "Tekrar dene"nin açacağı görev kimliği
function failScreen(t,msg,next){const box=$('rfail').querySelector('.box');box.innerHTML='';
  box.append(el('div','l','KURTARMA BAŞARISIZ'),el('h1','',t),el('p','',msg),
    el('p','dim','Görev hiç yaşanmamış gibi geri alınır: bu dalıştan önceki duruma dönersin.'));
  const act=el('div','actions'),menu=el('button','t','Ana menüye dön'),again=el('button','','Tekrar dene');
  menu.onclick=()=>rsRestore('menu');again.onclick=()=>rsRestore(next);act.append(menu,again);box.append(act);$('rfail').style.display='flex'}
function rsRestore(next){wiping=true;if(S.rsSnap)localStorage.setItem(SAVE_KEY,S.rsSnap);sessionStorage.setItem(RS_RETRY,next);location.reload()}
// Yeniden yüklemeden sonra: "Tekrar dene" kurtarmanın dalış hazırlığını açar (ana menü: giriş ekranı kalır)
addEventListener('load',()=>{const nx=sessionStorage.getItem(RS_RETRY);sessionStorage.removeItem(RS_RETRY);const r=RESCUES.find(x=>x.id===nx);
  if(r&&rsOpen().includes(r)){S.cave=caveIdx(r.cave);S.resc=r.id;use(CAVES[S.cave].cave);openPage('prep')}
  else if(nx==='th'&&thOpen())thPrep()});
// Dalış hazırlığı alt başlığı
const rsSub=()=>S.resc==='th'?thSub():'ACİL · Kurtarma dalışı · '+CAVES[S.cave].n+' · kazazedenin tek gazı verdiğin stage: dönüşü planla';
const _ssR=storySurface;storySurface=L=>{const x=L.rs;
  if(x&&x.ok){const r=RESCUES.find(q=>q.id===x.id);S.kp+=r.kp;$('msg').textContent+=' Katkı puanı +'+r.kp+'.';
    sc(null,'town',[...RTXT[x.id].ok.map((l,i)=>i===RTXT[x.id].ok.length-1?[l[0],l[1]+' (+'+r.kp+' katkı)']:l),{news:{...r.news,cty:r.cty}}])}
  _ssR(L)};

// --- HUD ---
function rsHUD(){const h=$('hud-rescue'),R=S.rs;if(S.th&&S.scr==='dive'){h.style.display='';return thHUD(h)}if(!R||S.scr!=='dive'){h.style.display='none';return}h.style.display='';
  const n=R.r.nm[0];let t,w=false;
  if(!R.given){t='ACİL · '+n+' '+R.r.hint+' · hava cebi ~'+Math.max(0,Math.ceil(R.air))+' dk';w=R.air<10}
  else{t=n+' · '+Math.round(R.gas/TANK*220)+' bar'+' · '+(R.lost?'TEMAS YOK · '+Math.round(R.gap)+' m':'temas '+Math.round(R.gap)+' m');w=R.lost||R.gas<TANK/4}
  h.textContent=t;h.classList.toggle('warn',w)}

// --- Çizim ---
// Kurtarılan dalgıç: mavi elbise, tek tüp, verilen stage (yeşil). top: üstten görünüm. dir: yandan görünümde yön.
function buddy(x,y,ang,top,st,dir){g.save();g.translate(x,y);g.rotate(ang);if(dir<0)g.scale(-1,1);const fl=Math.sin(TM*10)*.3;
  for(const sg of top?[-1,1]:[1]){g.save();g.translate(-22,top?sg*4:2);g.rotate(fl*sg);shape('#ffd23f',()=>{g.moveTo(0,-3);g.lineTo(-17,-7);g.lineTo(-17,7);g.lineTo(0,3);g.closePath()});g.restore()}
  if(!top)cap2(-14,-16,28,8,'#b8c4d0');
  cap2(-24,-9,46,18,'#3a7bd5');
  if(top)cap2(-14,-4,26,8,'#b8c4d0');
  if(st)cap2(-6,top?11:8,20,5,'#6fdc8c');
  shape(INK,()=>g.arc(24,top?0:-3,7,0,7));g.fillStyle='#7df0ff';g.fillRect(26,top?-4:-7,3,7);g.restore()}
// Hava cebi: tavanda gümüş bir ayna (yandan), dalgıcın feneri (üstten de görünür)
function pocketGlow(x,y,k){const r=(1.2+.15*Math.sin(TM*3))*k,gr=g.createRadialGradient(x,y,0,x,y,r*2.2);
  gr.addColorStop(0,'rgba(255,240,180,.5)');gr.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.2,0,7);g.fill()}
const rsSeen=(x,y)=>Math.hypot(x-p.x,y-p.y)<LR()*1.1+8; // fenerinin ışığı biraz daha uzaktan görünür
function rsDrawTop(X,Y,k){thDrawTop(X,Y,k);const R=S.rs;if(!R)return;
  if(!R.given){const q=ipos(R.it);if(!rsSeen(q[0],q[1]))return;pocketGlow(X(q[0]),Y(q[1]),k);
    const e=E[R.it.e];buddy(X(q[0]),Y(q[1]),Math.atan2(-e.uy,-e.ux)+Math.sin(TM*1.5)*.2,1,false)}
  else if(R.given)buddy(X(R.f.x),Y(R.f.y),Math.atan2(R.hy,R.hx),1,true)}
function rsDrawSide(list,X,Y,k){thDrawSide(list,X,Y,k);const R=S.rs;if(!R)return;
  if(!R.given){const e=E[R.it.e];if(!list.includes(e))return;const q=ipos(R.it);if(!rsSeen(q[0],q[1]))return;
    const s=e.s0+R.it.t,zt=zc(e,R.it.t)-e.r;
    g.fillStyle='rgba(220,240,255,.45)';g.beginPath();g.ellipse(X(s),Y(zt)+3,2.2*k,.35*k,0,0,7);g.fill(); // tavandaki hava cebi
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.moveTo(X(s-2),Y(zt)+3+Math.sin(TM*2)*2);g.lineTo(X(s+2),Y(zt)+3+Math.sin(TM*2+1)*2);g.stroke();
    pocketGlow(X(s),Y(zt+.8),k);buddy(X(s),Y(zt+.8),-.5,false,false,-1)}
  else if(R.given&&list.includes(R.f.e))buddy(X(R.f.e.s0+R.f.t),Y(R.f.z),0,false,true,(R.hx*R.f.e.ux+R.hy*R.f.e.uy)<0?-1:1)}
function rsMini(X,Y){thMini(X,Y);const R=S.rs;if(!R)return;
  if(!R.given){const q=ipos(R.it);g.fillStyle='rgba(255,90,77,'+(.6+.4*Math.sin(TM*5))+')';g.beginPath();g.arc(X(q[0]),Y(q[1]),5,0,7);g.fill()}
  else if(R.given){g.fillStyle='#3a7bd5';g.beginPath();g.arc(X(R.f.x),Y(R.f.y),3.5,0,7);g.fill()}}

// --- Mağaralar: ACİL kartı (listenin başında) ---
function rsCards(L0){for(const r of rsOpen()){const i=caveIdx(r.cave),cv0=CAVES[i],card=el('div','cave rescue');
  const pv=document.createElement('canvas');pv.width=520;pv.height=260;pv.className='pv';cavePreview(pv,cv0.cave,520,260);
  const x=pv.getContext('2d');x.fillStyle='rgba(216,50,42,.85)';x.fillRect(0,0,520,40);x.fillStyle='#fff';x.font='bold 22px Nunito,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('ACİL · KURTARMA',260,21);
  const meta=el('div','meta');meta.append(el('div','l','ACİL · '+cv0.n.toLocaleUpperCase('tr-TR')),el('h2','',r.t),el('p','dim',r.d));
  const cs=el('dl','cstats');for(const [a,b] of [['Nerede',r.where],['Hava cebi','~'+r.pocket+' dk (dalış başından)'],['Ödül',money(r.r)+' · +'+r.kp+' katkı puanı'],['Gereken',r.req+' · yedek stage ekipten']])cs.append(el('dt','',a),el('dd','',b));
  const b=el('button','','Kurtarmaya hazırlan');b.onclick=()=>{S.cave=i;S.resc=r.id;use(cv0.cave);openPage('prep')};
  meta.append(cs,b);card.append(pv,meta);L0.append(card)}}
const _rlR=renderLevels;renderLevels=()=>{_rlR();const L0=$('caveList');if(!rsOpen().length)return;
  const tmp=el('div');rsCards(tmp);L0.prepend(...tmp.children)};
// Kasaba: ACİL çubuğu
const _sdR=storyDecorate;storyDecorate=s=>{_sdR(s);
  if(s==='hub'){for(const o of document.querySelectorAll('#hub .rbar'))o.remove();const r=rsOpen()[0];
    if(r){const b=el('button','rbar');b.append(el('span','l','ACİL'),el('b','',r.t),el('span','small',CAVES[caveIdx(r.cave)].n+' · Mağaralar'));b.onclick=()=>show('levels');$('places').before(b)}}};
