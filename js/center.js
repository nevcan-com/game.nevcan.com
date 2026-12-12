// --- Ekranlar: giriş, kasaba (merkez), mağaralar, sayfalar (dalış merkezi, mağaza, müze, logbook, dalış hazırlığı) ---
function el(tag,cls,txt){const d=document.createElement(tag);if(cls)d.className=cls;if(txt!=null)d.textContent=txt;return d}

// Bölümler (CAVES), ülkeler ve görevler: js/world.js

// Ekran geçişi: title | hub | levels | page | dive. Sayfa içeriği S.page ile seçilir.
function show(s){S.scr=s;for(const id of ['title','hub','levels','page'])$(id).style.display=id===s?'flex':'none';
  document.body.classList.toggle('diving',s==='dive');
  for(const b of document.querySelectorAll('.bank'))b.textContent=money(S.bank);
  for(const b of document.querySelectorAll('.xp'))b.textContent=kp();
  if(s==='hub')renderHub();if(s==='levels')renderLevels();if(s==='page')render()}
const openPage=pg=>{S.page=pg;show('page')};
$('start').onclick=()=>show('hub');
$('toTitle').onclick=()=>show('title');
for(const b of document.querySelectorAll('.toHub'))b.onclick=()=>show('hub');
$('back').onclick=()=>S.page==='prep'?show('levels'):S.page==='logd'?openPage('log'):show('hub');

// --- Kasaba: dalış merkezi, mağaralar, müze, mağaza, logbook ---
const PLACES=[['caves','Mağaralar','Dalış yerleri'],['shop','Mağaza','Ekipman'],['center','Dalış merkezi','Kurslar ve sertifikalar'],
  ['uni','Üniversite','Görev panosu'],['museum','Müze','Bulduklarının vitrini']];
// Logbook kasabanın başlığında, banka yanında
$('toLog').append(gearCanvas('p_log',40),el('span','','Logbook'));$('toLog').onclick=()=>openPage('log');
// Sertifikalarım da başlıkta, Logbook'un yanında. Havalimanı haritada: kasabanın arkasında terminal, kule ve kalkış pisti
$('toCerts').append(gearCanvas('p_cert',40),el('span','','Sertifikalarım'));$('toCerts').onclick=()=>openPage('certs');
function renderHub(){const box=$('places');box.innerHTML='';$('hubSub').textContent=CTY[S.country].n+' · '+CAVES.filter(c=>c.cty===S.country&&c.cave).map(c=>c.n).join(', ');
  townBuild(box,[...PLACES,['travel','Havalimanı',CTY[S.country].n+' · uçak bileti']],k=>k==='caves'?show('levels'):openPage(k)); // izometrik harita: js/town.js
  hubSide()}
// Sağ sütun: son dalışın özeti (yer, derinlik, süre, sonuç; altında dönüş mesajı) ve bu ülkedeki açık görevler
function hubSide(){const L=S.log[S.log.length-1],d=$('lastD');d.innerHTML='';$('lastT').textContent=L?'Son dalış · #'+L.no:'Hoş geldin';
  if(L){const dl=el('dl','cstats');for(const [a,b] of [['Yer',L.where],['En derin',Math.round(L.maxD)+' m'],['Süre',Math.round(L.min)+' dk'],['Sonuç',L.res]])dl.append(el('dt','',a),el('dd','',b));
    d.append(dl);if(L.dead)dl.lastChild.classList.add('bad')}
  const q=$('hsQuest');q.innerHTML='';const op=qOpen(S.country);
  if(!op.length)q.append(el('div','small dim','Bu ülkede şimdilik görev yok.'));
  op.forEach((o,i)=>{const b=el('button','hq'),pr=qProg(o),u=o.m.sv?' m':'';b.title='Üniversite: görev panosu';
    b.append(el('span','l',(i?'YAN':'ANA')+' · '+GIV[o.who].n),el('b','',o.t),el('div','prog'),el('span','small',pr+u+' / '+o.n+u+' · +'+o.xp+' KP'));
    b.children[2].append(el('div'));b.children[2].firstChild.style.width=pr/o.n*100+'%';b.onclick=()=>openPage('uni');q.append(b)})}

// --- Mağaralar ---
// Önizleme: yalnızca Cave Survey ile ölçülen tüneller, sabit eğik 3B görünüm (js/map3d.js). Ölçüm varsa tıklayınca döndürülebilir 3B harita açılır.
function cavePreview(c,cave,w,h){const x=c.getContext('2d'),r=map3dDraw(x,w,h,cave,{yaw:-.6,pitch:.75,ex:3,zoom:1});
  if(r){const nm=(CAVES.find(q=>q.cave===cave)||{}).n||'Mağara';c.classList.add('m3pv');c.title='3B haritayı aç';c.onclick=()=>map3dOpen(cave,nm);
    x.fillStyle='rgba(6,16,30,.75)';x.beginPath();x.roundRect(w-118,h-34,108,24,12);x.fill();x.fillStyle='#ffd23f';x.font='bold 12px Nunito,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('3B · tıkla, döndür',w-64,h-22)}
  else{x.fillStyle='#ffd23f';x.beginPath();x.arc(w/2,h/2-10,5,0,7);x.fill();x.fillStyle='#a9c4e6';x.font='13px Nunito,system-ui';x.textAlign='center';
    x.fillText('Henüz ölçülmedi',w/2,h/2+24);x.fillText('Cave Survey kursu ve pusulayla dalarak haritala',w/2,h/2+44)}}
{const c=$('levelsIcon'),g=gearCanvas('p_caves',88);c.getContext('2d').drawImage(g,0,0,88,88)}
function renderLevels(){const L0=$('caveList');L0.innerHTML='';$('levelsTitle').textContent='Mağaralar';
  $('levelsSub').textContent=CTY[S.country].n+' · dalış yerleri';
  CAVES.forEach((cv0,i)=>{if(cv0.cty!==S.country||(cv0.hide&&cv0.hide()))return; // hide: kurtarma bitene kadar gizli (Tayland)
    const on=!!cv0.cave,card=el('div','cave'+(on||cv0.final?'':' off'));
    const pv=document.createElement('canvas');pv.width=520;pv.height=260;pv.className='pv';
    if(on)cavePreview(pv,cv0.cave,520,260);else if(cv0.final)drawKara(pv.getContext('2d'),520,260);else{const x=pv.getContext('2d');x.fillStyle='#03070b';x.fillRect(0,0,520,260);
      x.fillStyle='#2f6fb0';x.font='bold 64px Nunito,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('?',260,130)}
    const meta=el('div','meta');meta.append(el('div','l',CTY[cv0.cty].n.toLocaleUpperCase('tr-TR')+' · '+cv0.info),el('h2','',cv0.n),el('p','dim',cv0.d));
    if(on){const fx=cv0.cave.items.filter(it=>!it.rnd&&!it.goal),got=fx.filter(it=>it.banked).length,cards=fx.filter(it=>it.card),
        cg=cards.filter(it=>it.banked).length,seen=cv0.cave.E.filter(e=>e.vis).length,
        sm=Math.round(cv0.cave.E.reduce((s,e)=>s+Math.min(e.len,e.sv||0),0)),tot=Math.round(cv0.cave.E.reduce((s,e)=>s+e.len,0));
      const cs=el('dl','cstats');for(const [a,b] of [['Buluntu',got+' / '+fx.length],['Keşif kartı',cg+' / '+cards.length],['Ziyaret edilen tünel',seen+' / '+cv0.cave.E.length],['Haritalanan',svDone(cv0)?'Tamamı ölçüldü ✓':sm?sm+' m':'Ölçülmedi']])cs.append(el('dt','',a),el('dd','',b));
      meta.append(cs);
      const b=el('button','','Dalışa hazırlan');b.onclick=()=>{S.cave=i;S.resc=null;use(cv0.cave);openPage('prep')};meta.append(b)}
    else if(cv0.final)finalCard(card,meta,pv);
    else meta.append(el('div','lock','Kilitli · yakında'));
    card.append(pv,meta);L0.append(card)})}

// --- Dalış merkezi ---
const SHOPCAT=[['Elbiseler',['w3s','w5','semi','dry','hood']],['Paletler',['f0','f1']],['Bilgisayarlar',['c1','c2','c3']],['Işıklar',['l0','l1','l2']],
  ['Aksesuarlar',['cam','compass','bag1','bag2','dpv','sonar','wetnote','gopro']],['Tüpler',['single','s15','twin','side','stage','ccr','cmccr']],['Makaralar (kılavuz hat)',['reel200','reel500','reel1k']]];
const usable=k=>!need(k,0)||!!cert[need(k,0)];
// Sayfalar: başlık, alt başlık, ikon, içerik. Dalış hazırlığında gaz seçimi ve "Dalışa başla" görünür.
const PAGES={center:['Dalış merkezi','Kurslar','p_center',renderCourses],certs:['Sertifikalarım','Kazandığın kartlar ve açtıkları','p_cert',renderCerts],shop:['Mağaza','Ekipman','p_shop',renderShop],
  uni:['Üniversite','Görev panosu: araştırma ve keşif','p_uni',renderUni],museum:['Müze','Bulduklarının vitrini ve keşif kartları','p_museum',renderMuseum],logd:['Dalış kaydı',null,'p_log',renderDive],travel:['Havalimanı','Ülkeler ve uçak bileti','p_travel',renderTravel],log:['Logbook','Dalış kayıtları ve başarımlar','p_log',renderLog],
  prep:['Dalış hazırlığı',null,'p_caves',renderInv]};
function render(){const [t,sub,ic,f]=PAGES[S.page],prep=S.page==='prep';
  for(const b of document.querySelectorAll('.bank'))b.textContent=money(S.bank);
  for(const b of document.querySelectorAll('.xp'))b.textContent=kp();
  $('pageTitle').textContent=t;$('pageSub').textContent=sub||(S.resc?rsSub():CAVES[S.cave].n+' · donanımını kur, gazını seç');
  if(S.page==='logd'){const d=S.log.find(q=>q.no===S.logNo);$('pageTitle').textContent='Dalış #'+S.logNo;$('pageSub').textContent=d?d.where+(d.cty?' · '+CTY[d.cty].n:d.at?' · '+CTY[d.at].n:''):''}
  gearIcon($('pageIcon').getContext('2d'),ic,88,88);
  $('back').title=prep?'Mağaralara dön':S.page==='logd'?'Logbook’a dön':'Kasabaya dön';$('back').setAttribute('aria-label',$('back').title);
  $('page').querySelector('.actions').style.display=prep?'':'none';
  $('page').querySelector('.box').classList.toggle('prep',prep);
  const v=$('view');v.innerHTML='';v.className='v-'+S.page;f(v)}

// --- Dalış öncesi gaz seçimi: her dalışın bir dolum ücreti var ---
// Mağaranın en derin noktası (info: '~320 m · 3–44 m · 16 °C')
const caveMax=cv=>{const m=/–(\d+) m/.exec(cv.info||'');return m?+m[1]:0};
function renderMix(box){
  const g=el('div','mixes');
  for(const k in MIX){const m=MIX[k],locked=m.need&&!cert[m.need],c=fillCost(k),b=el('button','mx'+(S.mix===k?' on':''));
    const lim=m.he?m.max+' m’ye kadar':m.o2>.21?'MOD '+modOf(m)+' m · tüketim −%'+Math.round((1-m.scr)*100):'O₂ %21';
    b.append(el('i'),el('b','',m.n),el('span','small',locked?TR[m.need].n+' gerekli':lim),el('span','pr',locked?'🔒':c?money(c):'ücretsiz'));
    b.disabled=!!locked;b.onclick=()=>{S.mix=k;render()};g.append(b)}
  box.append(g);
  if(isCCR(A()))box.append(el('div','small note','CCR’de seçtiğin karışım diluent olur; ppO₂ 1,3’te sabit.'));
  else{const m=MIX[S.mix],lim=m.he?m.max:m.o2>.21?modOf(m):0,mx=caveMax(CAVES[S.cave]);
    if(lim&&mx>lim)box.append(el('div','small warn','⚠ '+m.n+' en çok '+lim+' m. Bu mağara '+mx+' m’ye iniyor: daha derine inme.'))}
  const c=fillCost(S.mix);
  $('dive').textContent='Dalışa başla · '+MIX[S.mix].n+(c?' dolumu '+money(c):' (ücretsiz)')+(c>S.bank?' · para yetmiyor':'')}

function renderShop(v){v.className='v-shop';
  for(const [title,ks] of SHOPCAT){v.append(el('h3','shelf-title',title));const row=el('div','shelf');
    for(const k of ks){const c=CAT[k],n=own[k]||0,nd=need(k,n),card=el('div','item');
      card.append(gearCanvas(k,64),el('b','',c.n+(c.max&&n?' ('+n+'/'+c.max+')':'')),el('div','small',c.d));
      if(need(k,0))card.append(el('span','badge','Sertifika: '+(c.needs?c.needs.map(t=>TR[t].n).join(' + '):TR[need(k,0)].n+(k==='stage'?' (2. adet: Tech 3)':''))));
      const b=el('button','tag');
      if(c.soon){card.classList.add('soon');card.append(el('span','badge soon','Pek yakında'));b.textContent='Pek yakında';b.disabled=true}
      else if(c.m){card.append(el('span','badge stock','Stokta: '+lineTxt()));
        if(!cert.survey){b.textContent='Önce Cave Survey kursu';b.disabled=true}
        else{b.textContent=money(c.c);b.disabled=S.bank<c.c;b.onclick=()=>{S.bank-=c.c;S.line+=c.m;toast(c.n+' alındı · hat stoğu '+lineTxt());save();render()}}}
      else if(!c.c){card.append(el('span','badge stock','Zaten elinde var'));b.textContent='Elinde';b.disabled=true;card.classList.add('owned')} // başlangıç donanımı
      else if(n>=(c.max||1)){b.textContent='Alındı';b.disabled=true;card.classList.add('owned')}
      else if(nd&&!cert[nd]){b.textContent='Önce '+TR[nd].n+' kursu';b.disabled=true}
      else{b.textContent=money(c.c);b.disabled=S.bank<c.c;
        b.onclick=()=>{S.bank-=c.c;own[k]=n+1;eq(k);toast(c.n+' alındı'+(HANDK.includes(k)?(autoHand(k)?': el slotuna kondu':': dalış hazırlığında el slotuna koy'):c.slot==='acc'?': her zaman yanında':' ve takıldı'));storyBuy(k);render()}}
      card.append(b);row.append(card)}
    v.append(row)}}

// --- Kurslar: ayrı satılır. Ödeyince eğitim dalışı başlar; kalınırsa ücretsiz tekrar edilir.
// Her kurs bir sertifika kartıdır: geçilince kart açılır (altın çerçeve).
// Kurslar ülkeye bağlı (TR[k].cty; Homeland'de hepsi) ve katkı puanı eşiği ister (TR[k].xp). Kurs XP vermez.
const crsHere=k=>S.country==='hm'||TR[k].cty.split(' ').includes(S.country);
const crsIn=c=>Object.keys(TR).filter(k=>TR[k].cty.split(' ').includes(c)).map(k=>TR[k].n);
function certCard(n,sub,icon,has){const c=el('div','cert'+(has?' has':''));
  c.append(el('div','l',has?'SERTİFİKA':'KURS'),gearCanvas(icon,56),el('b','',n),el('div','small',sub));return c}
// Dalış merkezi: iç mekan (ülkenin eğitmeni ve odası, js/rooms.js) ve kurs panosu: yalnız alınabilecek kurslar (kazanılanlar Sertifikalarım'da)
function renderCourses(v){v.className='v-center';const list=[];
  const note=(n,d,icon,badge,btn)=>{const c=el('div','cnote');const h=el('div','cn-h');h.append(gearCanvas(icon,44),el('b','',n));c.append(h,el('div','small',d));
    if(badge)c.append(el('div','creq',badge));c.append(btn);list.push(c)};
  if(!S.seen.trial){const tb=el('button','','Başla (ücretsiz)');tb.onclick=()=>brief('trial');note('Deneme dalışı','Tuşları öğren: yüzme, hızlı yüzme, görünüm, alma','single',null,tb)}
  let open=0;for(const k in TR){const c=TR[k];
    if(cert[k]||!crsHere(k))continue; // kazanılmış ya da bu ülkede verilmeyen kurs panoda yok
    const b=el('button');
    if((c.pre&&!cert[c.pre])||kp()<c.xp){b.textContent='🔒 '+money(c.c);b.disabled=true;b.title='Ön gereklilik sağlanmadı'} // koşul kartta yazılı, düğmede tekrar etmez
    else if(paid[k]){b.textContent='Kursa gir (ücretsiz tekrar)';b.onclick=()=>brief(k);open++}
    else{b.textContent='Katıl · '+money(c.c);b.disabled=S.bank<c.c;b.onclick=()=>{S.bank-=c.c;paid[k]=1;brief(k)};open++}
    note(c.n,c.d,c.icon,'Ön gereklilik: '+c.xp+' katkı puanı'+(c.pre?' ve '+TR[c.pre].n:''),b)}
  const elsewhere=Object.keys(TR).filter(k=>!cert[k]&&!crsHere(k)).map(k=>(TR[k].cty||'').split(' ')).flat().filter((c,i,a)=>c&&CTY[c]&&a.indexOf(c)===i&&c!==S.country);
  const line=!S.seen.trial?'Hoş geldin! Önce ücretsiz bir deneme dalışı yapalım: tuşları orada öğrenirsin.'
    :!list.length?(elsewhere.length?'Burada verebileceğim bütün kursları aldın. Kalan kurslar şu ülkelerin dalış merkezlerinde: '+elsewhere.map(c=>CTY[c].n).join(', ')+'.':'Bütün kartların tamam. Seninle gurur duyuyorum!')
    :open?'Hangi kursa katılmak istersin? Her kurs bir eğitim dalışı: geçersen kartın açılır, kalırsan ücretsiz tekrar.'
    :'Panodaki kurslar için biraz daha katkı puanı ya da para lazım. Dalmaya devam!';
  centerRoom(v,line);
  const board=el('div','board');board.append(el('h3','shelf-title','Kurs panosu'));const g=el('div','cnotes');
  if(list.length)g.append(...list);else g.append(el('div','small','Bu ülkede alınacak kurs kalmadı.'));
  const go=el('button','t linkbtn','Sertifikalarım →');go.onclick=()=>openPage('certs');
  const f=el('div','small certnote');f.append(el('span','',Object.keys(cert).length+1+'/'+(Object.keys(TR).length+1)+' sertifika · kazandıkların: '),go);
  board.append(g,f);v.append(board)}

// --- Sertifikalarım: kazanılan kartlar (C-card) ve açtıkları; kilitliler soluk, ne gerektiği yazar ---
function renderCerts(v){const n=Object.keys(cert).length+1,N=Object.keys(TR).length+1;
  v.append(el('h3','shelf-title','Kartların · '+n+' / '+N));const g=el('div','ccards');
  const card=(name,icon,desc,foot,has)=>{const c=el('div','ccard'+(has?' has':' off')),top=el('div','cc-top');
    top.append(el('span','cc-flag'),el('span','l',has?'MAĞARA KAŞİFİ · SERTİFİKA':'KİLİTLİ'));
    const body=el('div','cc-body'),tx=el('div');tx.append(el('b','',name),el('div','small',desc));body.append(gearCanvas(icon,56),tx);
    c.append(top,body,el('div','cc-foot',foot));return c};
  g.append(card('Mağara Dalgıcı','single','Temel mağara sertifikası. Mağaralara girmeni, hat takibini ve ilk ekipmanı açar.','Başlangıç kartı',true));
  const ctyN=k=>(TR[k].cty||'').split(' ').filter(Boolean).map(c=>CTY[c].n).join(', ');
  const lock=[];for(const k in TR){const c=TR[k];
    if(cert[k]){const L=S.log.find(d=>d.ck===k&&d.res==='Sertifika');g.append(card(c.n,c.icon,c.d,L?'Dalış #'+L.no+(L.at?' · '+CTY[L.at].n:''):'Kazanıldı',true))}
    else lock.push(card(c.n,c.icon,c.d,[crsHere(k)?'Dalış merkezinde':'Kurs: '+ctyN(k),c.xp+' katkı puanı',c.pre&&!cert[c.pre]?'önce '+TR[c.pre].n:null].filter(Boolean).join(' · '),false))}
  v.append(g);if(lock.length){v.append(el('h3','shelf-title','Henüz alınmadı'));const g2=el('div','ccards');g2.append(...lock);v.append(g2)}}

// --- Envanter: soldaki çantadan parçaları dalgıcın yuvalarına sürükle (ya da tıkla) ---
const REQ=new Set(['tank','light','fins']); // boş kalamayan yuvalar
const slotType=s=>SLOTS.find(x=>x[0]===s)[2];
// El slotları 'hand0'..'hand2': yalnız DPV, kamera, makara; kilitli slot (katkı puanı) almaz
const isHand=s=>!!s&&s.startsWith('hand'),HANDI={dpv:'dpv',cam:'cam',reel:'reel200',bag1:'bag1',bag2:'bag2'}; // el eşyasının ikonu
const fits=(k,s)=>isHand(s)?HANDK.includes(k)&&+s[4]<handN():!HANDK.includes(k)&&slotType(s)===CAT[k].slot&&slotOpen(s);
// El slotunu değiştir: eşya başka slottaysa yer değiştirirler. Seçim L.hs'de saklanır (kilitli slotların tercihi korunur).
function setHand(i,v){const n=handSlots(),j=v?n.indexOf(v):-1;if(j>=0)n[j]=n[i];n[i]=v;L.hs=[...n,...(L.hs||[]).slice(n.length)];save();render()}
// Yeni alınan el eşyası boş bir el slotu varsa oraya girer (true döner)
function autoHand(k){if(!handHas(k))return false;const n=handSlots();if(n.includes(k))return true;const i=n.indexOf(null);if(i<0)return false;
  n[i]=k;L.hs=[...n,...(L.hs||[]).slice(n.length)];return true}
const handFree=()=>HANDK.filter(k=>handHas(k)&&!handSlots().includes(k)); // dolapta duran el eşyaları
let DRAG=null; // {k, from}: sürüklenen parça ve geldiği yuva (çantadan geliyorsa null)
function bagItems(){const out=[];
  for(const k in own){if(CAT[k].slot==='acc')continue;
    const n=own[k]-SLOTS.filter(([s])=>L[s]===k).length;for(let i=0;i<n;i++)out.push(k)}
  return out}
function equip(k,s,from){
  if(HANDK.includes(k)){const n=handSlots(),i=isHand(s)?+s[4]:n.indexOf(null);
    if(i<0)return toast('El slotların dolu: önce birini boşalt'+(handN()<HAND_KP.length?' (yeni slot '+HAND_KP[handN()]+' katkı puanıyla açılır)':''));
    if(i>=n.length)return;return setHand(i,k)}
  if(!usable(k))return toast(CAT[k].n+': önce kursu tamamla');
  s=s||(CAT[k].slot==='stage'?(STS.find(x=>slotOpen(x)&&!L[x])||'st1'):CAT[k].slot);
  if(!fits(k,s))return;
  if(from&&from!==s){const prev=L[s];if(REQ.has(from)&&!prev)return;L[from]=prev}
  L[s]=k;render()}
function unequip(s){if(isHand(s))return setHand(+s[4],null);if(REQ.has(s))return toast('Bu yuva boş kalamaz: yerine aynı türden başka bir parça sürükle');L[s]=null;render()}
function dragStart(e,k,from){DRAG={k,from};e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',k);
  for(const d of document.querySelectorAll('.slot,.wires [data-s]'))if(fits(k,d.dataset?d.dataset.s:d.getAttribute('data-s')))d.classList.add('can')}
function dragEnd(){DRAG=null;for(const d of document.querySelectorAll('.slot.can,.slot.over,.wires .can'))d.classList.remove('can','over')}

// Boş yuvada soluk siluet: o yuvaya ne takılacağını gösterir
const GHOST={tank:'single',st1:'stage',st2:'stage',comp:'c1',light:'l0',fins:'f0',hood:'hood',suit:'w5'};
// Yuva → figürdeki yeri: soldaki yuvalar sağ kenarından, sağdakiler sol kenarından kırık bir çizgiyle bağlanır
function wires(fig,cv,svg){const F=fig.getBoundingClientRect(),C=cv.getBoundingClientRect();if(!F.width||!C.width)return;
  const k=Math.min(C.width/DOLL_W,C.height/DOLL_H),ox=C.left-F.left+(C.width-DOLL_W*k)/2,oy=C.top-F.top+(C.height-DOLL_H*k)/2,at=dollAt(L);
  svg.setAttribute('viewBox','0 0 '+F.width+' '+F.height);svg.replaceChildren();
  const mk=(t,o)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const q in o)e.setAttribute(q,o[q]);svg.append(e);return e};
  for(const d of fig.querySelectorAll('.slot')){const s=d.dataset.s,R=d.getBoundingClientRect(),left=R.left+R.width/2<C.left+C.width/2;
    const x0=(left?R.right:R.left)-F.left,y0=R.top+R.height/2-F.top,ax=ox+at[s][0]*k,ay=oy+at[s][1]*k,x1=x0+(left?14:-14);
    const cls='w'+(L[s]?' on':'')+(d.classList.contains('locked')?' off':'');
    mk('polyline',{points:[x0,y0,x1,y0,ax,ay].join(' '),class:cls,'data-s':s});mk('circle',{cx:ax,cy:ay,r:3.5,class:cls+' dot','data-s':s})}}
// Üç sütun: DOLAP | DALGIÇ (kuşandıkları) | DALIŞ PLANI (gaz, görüş, hız, ısı)
const panel=(cls,no,t,sub)=>{const p=el('section','pn '+cls),h=el('header');h.append(el('span','no',no),el('div'));
  h.lastChild.append(el('b','',t),el('div','small',sub));p.append(h);return p};
function renderInv(v){v.className='v-inv';
  // 1. Dolap
  const bag=panel('bag','1','Dolap','Sürükle ya da tıkla: takılır'),grid=el('div','grid');bag.append(grid);
  const items=bagItems();
  for(const k of items){const cell=el('div','cell'+(usable(k)?'':' need'));cell.title=CAT[k].n;cell.append(gearCanvas(k,52),el('span','',CAT[k].n));
    if(usable(k)){cell.draggable=true;cell.ondragstart=e=>dragStart(e,k,null);cell.ondragend=dragEnd;cell.onclick=()=>equip(k)}
    else{cell.append(el('em','','Kurs bekliyor'));cell.onclick=()=>train(k)}
    grid.append(cell)}
  // El eşyaları (DPV, kamera, makara, çantalar): bir el slotunda değilse dolapta durur
  const hf=handFree();
  for(const k of hf){const cell=el('div','cell hand');cell.title=HANDN[k]+': el slotuna sürükle';
    cell.append(el('span','tagh','ELDE'),gearCanvas(HANDI[k],52),el('span','',HANDN[k]+(k==='reel'?' · '+lineTxt():'')));
    cell.draggable=true;cell.ondragstart=e=>dragStart(e,k,null);cell.ondragend=dragEnd;cell.onclick=()=>equip(k);grid.append(cell)}
  if(own.dpv&&!handHas('dpv')){const cell=el('div','cell need');cell.title=CAT.dpv.n;cell.append(gearCanvas('dpv',52),el('span','',CAT.dpv.n),el('em','','Kurs bekliyor'));cell.onclick=()=>train('dpv');grid.append(cell)}
  for(let i=items.length+hf.length+(own.dpv&&!handHas('dpv')?1:0);i<12;i++)grid.append(el('div','cell empty'));
  grid.ondragover=e=>{if(DRAG&&DRAG.from)e.preventDefault()};
  grid.ondrop=e=>{e.preventDefault();if(DRAG&&DRAG.from){const f=DRAG.from;dragEnd();unequip(f)}};
  bag.append(el('div','small tip','Takılı parçayı geri çıkarmak için tıkla ya da dolaba sürükle.'));

  // 2. Konfigürasyon: önden dalgıç figürü, yuvalar iki yanda; ince çizgiler yuvayı figürdeki yerine bağlar
  const rig=panel('rig','2','Konfigürasyon','Kuşandığın donanım'),fig=el('div','fig');
  const pv=document.createElement('canvas');pv.width=DOLL_W*2;pv.height=DOLL_H*2;pv.className='doll';
  gearDoll(pv.getContext('2d'),L,pv.width,pv.height,handSlots()[0]);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('wires');
  fig.append(pv,svg);
  for(const [s,lab] of SLOTS){const k=L[s],d=el('div','slot s-'+s);d.dataset.s=s;
    d.append(el('div','l',lab));
    if(!slotOpen(s)){d.classList.add('locked');d.append(gearCanvas(GHOST[s],40),el('div','sn dim',s==='st1'?'Tech 1 gerekli':'Tech 2 gerekli'));fig.append(d);continue}
    if(k){d.append(gearCanvas(k,44),el('div','sn',CAT[k].n));d.draggable=true;d.ondragstart=e=>dragStart(e,k,s);d.ondragend=dragEnd;
      d.onclick=()=>unequip(s);d.title='Çıkarmak için tıkla'}
    else{d.classList.add('free');d.append(gearCanvas(GHOST[s],44),el('div','sn dim','Boş'))}
    d.ondragover=e=>{if(DRAG&&fits(DRAG.k,s)){e.preventDefault();d.classList.add('over')}};
    d.ondragleave=()=>d.classList.remove('over');
    d.ondrop=e=>{e.preventDefault();const D=DRAG;dragEnd();if(D)equip(D.k,s,D.from)};
    fig.append(d)}
  rig.append(fig);
  // Çizgiler yerleşimden sonra (ve pencere boyu değişince) yeniden çizilir
  const wire=()=>{if(!fig.isConnected)return ro.disconnect();wires(fig,pv,svg)},ro=new ResizeObserver(wire);ro.observe(fig);

  // El slotları: dalışta 1-2-3 tuşları. Elde aynı anda tek eşya olur; diğerleri klipsli yanında durur ama çalışmaz.
  const hd=el('div','hands');hd.append(el('div','l','ELDE · DALIŞTA 1-2-3 TUŞLARI'));const hrow=el('div','hrow'),sl=handSlots();
  for(let i=0;i<HAND_KP.length;i++){const s='hand'+i,k=sl[i],d=el('div','slot hs');d.dataset.s=s;d.append(el('kbd','',(i+1)+''));
    if(i>=sl.length){d.classList.add('locked');d.append(el('div','sn dim','🔒 '+HAND_KP[i]+' katkı puanı'));hrow.append(d);continue}
    if(k){d.append(gearCanvas(HANDI[k],36),el('div','sn',HANDN[k]+(k==='reel'?' · '+lineTxt():'')));d.draggable=true;
      d.ondragstart=e=>dragStart(e,k,s);d.ondragend=dragEnd;d.onclick=()=>unequip(s);d.title='Çıkarmak için tıkla'}
    else{d.classList.add('free');d.append(el('div','sn dim','Boş'))}
    if(i===0)d.append(el('div','first','dalışa elinde başlar'));
    d.ondragover=e=>{if(DRAG&&fits(DRAG.k,s)){e.preventDefault();d.classList.add('over')}};
    d.ondragleave=()=>d.classList.remove('over');
    d.ondrop=e=>{e.preventDefault();const D=DRAG;dragEnd();if(D)equip(D.k,s,D.from)};
    hrow.append(d)}
  hd.append(hrow,el('div','small','DPV, kamera, makara ve çantalar buraya. Elde aynı anda tek şey olur: DPV sürmek, fotoğraf çekmek, hat çekmek ve buluntuyu çantaya koymak için o eşya elinde olmalı. Çanta elde değilse buluntu cebe girer (2 birim).'));
  rig.append(hd);

  // Hep aktif aksesuarlar: pusula
  const acc=el('div','acc');acc.append(el('div','l','HER ZAMAN YANINDA'));
  const ak=['compass'].filter(k=>own[k]);
  if(!ak.length)acc.append(el('div','small','Henüz yok: pusula Mağaza’da.'));
  for(const k of ak){const a=el('div','cell sm');a.append(gearCanvas(k,36),el('span','',CAT[k].n));acc.append(a)}
  rig.append(acc);

  // 3. Dalış planı: dalgıcın yazı tahtası. Değerler gerçek dalış diliyle, stage sürtünmesi dahil (çanta boş başlar).
  const cv=CAVES[S.cave],dg=DRAG_ST*nStage(L),spd=Math.round(SWIM*(CAT[L.fins].spd||1)*(1-dg)*10)/10,gu=scr()*(1+dg),G=Math.round(cap()),third=G/3,
    range=d=>Math.round(third/(gu*(d/10+1)/spd)), // üçte bir kuralıyla gidilebilecek mesafe (m)
    L10=heatLoss(waterT(null,10),L),ns=nStage(L),fmt=n=>n.toLocaleString('tr-TR');
  const plan=panel('plan','3','Dalış planı',cv.n+(cv.info?' · '+cv.info:''));
  const sec=(t,rows,note)=>{const s=el('div','ps');s.append(el('div','l',t));
    for(const [a,b,c] of rows){const r=el('div','row'+(c?' '+c:''));r.append(el('span','',a),el('i'),el('b','',b));s.append(r)}
    if(note)s.append(el('div','small note',note));plan.append(s)};
  const gs=el('div','ps');gs.append(el('div','l','GAZ · KARIŞIM'));renderMix(gs);plan.append(gs);
  sec('GAZ PLANI',[['Toplam',fmt(G)+' L'],['Tüpler',CAT[L.tank].n+(ns?' + '+ns+' stage':'')],['Üçte bir (dönüş)',fmt(Math.round(third))+' L'],
    ['10 m’de süre','~'+Math.round(G/(gu*2))+' dk'],['Menzil 10 m','~'+range(10)+' m'],['Menzil 30 m','~'+range(30)+' m']],
    'Menzil üçte bir kuralıyla: gazın üçte biri gidiş, üçte biri dönüş, üçte biri yedek.');
  sec('GÖRÜŞ VE HIZ',[['Görüş (fener)',LR()+' m'],['Hız',String(spd).replace('.',',')+' m/dk'+(dg?' (−%'+Math.round(dg*100)+')':'')],['Taşıma',bagCap()+' birim ('+['cep '+POCKET,...bagsOn().map(k=>HANDN[k].toLowerCase()+' '+capOf(k))].join(' + ')+')']],
    'Her stage %5, taşınan her birim %1 sürtünme: hız düşer, gaz tüketimi artar. Buluntu, o an elinde olan çantaya girer.');
  sec('ISI',[['Su (10 m)',waterT(null,10)+' °C'],...(CAVE.E.some(e=>e.cold)?[['Soğuk kol',CAVE.cold+' °C','cold']]:[]),['Yalıtım','%'+Math.round(insul(L)*100)+(L.suit?'':' (elbise yok)'),L.suit?'':'bad'],
    ['Üşümeden (10 m)','~'+Math.round(50/L10)+' dk'],['Hipotermi','~'+Math.round(100/L10)+' dk']]);
  v.append(bag,rig,plan)}

// --- Başarımlar: topladıkların ve dalış geçmişin ---
const caveLen=()=>MAIN.E.reduce((s,e)=>s+e.len,0),surveyedIn=c=>c.E.reduce((s,e)=>s+(e.sv||0),0);
const surveyed=()=>CAVES.reduce((s,c)=>s+(c.cave?surveyedIn(c.cave):0),0);
const allItems=()=>CAVES.flatMap(c=>c.cave?c.cave.items.filter(it=>!it.rnd):[]);
const banked=ty=>allItems().filter(it=>it.banked&&it.ty!=='species'&&(!ty||it.ty===ty)).length;
const ACH=[
  ['İlk dalış','Mağaraya dal ve yüzeye dön',()=>S.st.dives,1],
  ['Düzenli dalgıç','10 dalış yap',()=>S.st.dives,10],
  ['30 metre','30 metrenin altına in ve dön',()=>Math.floor(S.st.maxD),30],
  ['40 metre','40 metrenin altına in ve dön',()=>Math.floor(S.st.maxD),40],
  ['Müze dostu','Müzeye 10 eser teslim et',()=>banked(),10],
  ['Altın maske','En derindeki maskeyi bul',()=>banked('mask'),1],
  ['Fotoğrafçı','Beş keşfin hepsini fotoğrafla',()=>MAIN.items.filter(it=>it.card&&it.banked).length,5],
  ['Haritacı','200 m tünel ölç (Cave Survey)',()=>Math.round(surveyed()),200],
  ['Tam harita','Mavi Kuyu’nun tamamını ölç',()=>svDone(CAVES[0])?1:0,1], // yüzde gösterilmez: ne kadarının kaldığı ancak bitince anlaşılır
  ['Son nefes','Gaz bittikten sonra 5 saniye içinde tüp değiştir',()=>S.st.saves,1],
  ['Bulucu','Toplam $10.000 kazan',()=>S.st.earned,10000,'$'],
  ['Tam donanım','Bütün sertifikaları topla',()=>Object.keys(cert).length,Object.keys(TR).length],
  ['Gezgin','Üç ülkede de dal',()=>new Set(S.log.filter(d=>!d.course).map(d=>d.cty)).size,3],
  ['Görev adamı','10 görev tamamla',()=>Object.keys(S.qd).length,10]];
const achHave=()=>ACH.filter(([n,d,f,goal])=>f()>=goal).map(a=>a[0]);
function renderAch(v){
  v.append(el('h3','shelf-title','Başarımlar'));const grid=el('div','cards');
  for(const [n,d,f,goal,u] of ACH){const val=f(),has=val>=goal,c=el('div','card'+(has?' has':''));
    const fmt=x=>u==='$'?money(x):x+(u||'');
    c.append(el('div','l',has?'KAZANILDI':'BAŞARIM'),el('b','',n),el('div','small',d),el('div','prog'));
    c.lastChild.append(el('div'));c.lastChild.firstChild.style.width=Math.min(100,val/goal*100)+'%';
    c.append(el('div','small',fmt(Math.min(val,goal))+' / '+fmt(goal)));grid.append(c)}
  v.append(grid)}

// --- Müze: görevler (yakında), eser vitrini, keşif kartları ---
function itemCanvas(it,size){const c=document.createElement('canvas');c.width=c.height=size*2;c.style.width=c.style.height=size+'px';
  const x=c.getContext('2d');withCtx(x,()=>{x.scale(2,2);icon({...it,got:false,goal:1},size/2,size/2+2)});return c}
// --- Üniversite: bütün görevlerin panosu (müze, üniversite bölümleri, mağaracılık kulübü). Kartta kurum yazar. ---
function avatar(k,size){const c=document.createElement('canvas');c.width=c.height=size*2;c.className='av';c.style.background=GIV[k].col;
  const x=c.getContext('2d');x.scale(size*2/300,size*2/300);x.translate(0,20);x.scale(1,1);portrait(x,k,0,false,false);return c}
function renderUni(v){
  v.append(el('h3','shelf-title','Görev panosu · '+CTY[S.country].n),el('div','small','Bu ülkede aynı anda iki görev açık: bir ana, bir yan. Biri bitince yerine sıradaki gelir. Görev yüzeye başarıyla çıkınca tamamlanır ve katkı puanı kazandırır (para değil: para buluntulardan gelir). Diğer ülkelerin görevleri Havalimanı’nda.'));
  const qg=el('div','quests');
  const op=qOpen(S.country);if(!op.length)qg.append(el('div','small','Bu ülkede şimdilik görev yok.'));
  op.forEach((q,i)=>{const G=GIV[q.who],c=el('div','quest'+(i?' side':' main'));
    const head=el('div','qh');head.append(avatar(q.who,44),el('div'));head.lastChild.append(el('div','l',i?'YAN GÖREV':'ANA GÖREV'),el('b','',G.n),el('div','small',G.r+' · '+G.in));c.append(head);
    const pr=qProg(q),u=q.m.sv?' m':'',miss=[q.cert&&!cert[q.cert]?TR[q.cert].n+' sertifikası':null,q.need&&!own[q.need]?CAT[q.need].n:null].filter(Boolean);
    c.append(el('div','l',CTY[q.cty].n.toLocaleUpperCase('tr-TR')),el('b','qt',q.t),el('div','small',q.d),el('div','prog'));
    c.lastChild.append(el('div'));c.lastChild.firstChild.style.width=pr/q.n*100+'%';
    c.append(el('div','small',pr+u+' / '+q.n+u+' · +'+q.xp+' katkı puanı'+(miss.length?' · '+miss.join(', ')+' gerekli':'')));qg.append(c)});
  const rest=(QORD[S.country]||[]).filter(id=>!S.qd[id]).length-op.length;v.append(qg);if(rest>0)v.append(el('div','small','Bu ülkede sırada '+rest+' görev daha var.'));
  const dn=QUESTS.filter(q=>S.qd[q.id]);
  if(dn.length){v.append(el('h3','shelf-title','Tamamlanan görevler'));const t=el('div','cards');
    for(const q of dn){const c=el('div','card has');c.append(el('div','l',CTY[q.cty].n.toLocaleUpperCase('tr-TR')+' · '+GIV[q.who].in.toLocaleUpperCase('tr-TR')),el('b','',q.t),el('div','small',GIV[q.who].n+' · +'+q.xp+' katkı'));t.append(c)}
    v.append(t)}}
// --- Müze: yalnız bulduklarını gördüğün yer ---
function renderMuseum(v){
  for(const cv of [...CAVES].sort((a,b)=>(b.cty===S.country)-(a.cty===S.country))){if(!cv.cave)continue;const fx=cv.cave.items.filter(it=>!it.rnd&&!it.goal);if(!fx.length)continue;
    v.append(el('h3','shelf-title','Vitrin: '+cv.n+' · '+CTY[cv.cty].n));const grid=el('div','vitrine');
    for(const it of fx){const has=!!it.banked,c=el('div','case'+(has?' has':''));
      c.append(has?itemCanvas(it,44):el('div','unknown','?'),el('b','',has?it.n:'Bulunmadı'),el('div','small',has?(it.ty==='species'?'Tür · ':it.photo?'Fotoğraf · ':'')+money(it.v):'…'));grid.append(c)}
    v.append(grid)}
  v.append(el('h3','shelf-title','Keşif kartları'));const kc=el('div','cards');
  for(const it of allItems().filter(it=>it.card)){const c=el('div','card'+(it.banked?' has':''));
    c.append(el('div','l','KEŞİF KARTI'),el('b','',it.card),el('div','small',it.banked?'Fotoğraflandı':'Kilitli'));kc.append(c)}
  v.append(kc);
  const f=S.st.found;if(Object.keys(f).length){v.append(el('h3','shelf-title','Teslim edilenler'));const fl=el('div','cards');
    for(const k in f){const c=el('div','card has');c.append(el('b','',k),el('div','small','x'+f[k]));fl.append(c)}v.append(fl)}}

// --- Havalimanı: ülkeler arasında uçak bileti ---
function renderTravel(v){v.append(el('h3','shelf-title','Uçuşlar'),el('div','small','Bilet tek yön. Ekipmanın ve sertifikaların seninle gelir; her ülkenin kendi mağaraları, buluntuları ve görevleri var.'));
  const g0=el('div','cards');
  for(const k in CTY){if(CTY[k].hide&&CTY[k].hide())continue;const C=CTY[k],here=k===S.country,c=el('div','card country'+(here?' has':'')),cs=CAVES.filter(x=>x.cty===k);
    const open=qActive().filter(q=>q.cty===k).length;
    c.append(el('div','l',here?'BURADASIN':k==='th'?'SPONSORLU · ÜCRETSİZ BİLET':'BİLET '+money(ticket(S.country,k))),el('b','',C.n),el('div','small',C.d),
      el('div','small','Mağaralar: '+cs.map(x=>x.n+(x.cave?'':' (yakında)')).join(', ')),el('div','small','Açık görev: '+(open?qActive().filter(q=>q.cty===k).map(q=>GIV[q.who].r+': '+q.t).join(' · '):'yok')));
    if(!here&&!ctyOpen(k)){c.classList.add('locked');c.firstChild.textContent='KİLİTLİ';c.append(el('span','badge','🔒 '+CTY[k].kp+' katkı puanıyla davet gelir ('+kp()+')'))}
    else if(!here){const t=ticket(S.country,k),b=el('button','',(t?money(t):k==='th'||S.country==='th'?'Sponsorlu':'Ücretsiz')+' · Uç');b.disabled=S.bank<t;
      b.onclick=()=>{S.bank-=t;S.country=k;const i=CAVES.findIndex(x=>x.cty===k&&x.cave);S.cave=i;use(CAVES[i].cave);
        $('msg').textContent=C.n+'’ya indin.'+(t?' Bilet: −'+money(t)+'.':k==='th'||S.country==='th'?' Bilet sponsorlu: kurtarma ekibi karşıladı.':'');storyArrive(k);show('hub')};c.append(b)}
    g0.append(c)}
  v.append(g0)}

// --- Logbook: özet, dalış kayıtları, başarımlar ---
const hm=min=>Math.floor(min/60)+' sa '+Math.round(min%60)+' dk';
function renderLog(v){const lg=S.log,ok=lg.filter(d=>!d.dead);
  const sum=[['Toplam dalış',lg.length+' ('+lg.filter(d=>d.course).length+' kurs)'],['En derin',Math.round(Math.max(0,...lg.map(d=>d.maxD)))+' m'],
    ['Su altında',hm(lg.reduce((s,d)=>s+d.min,0))],['Yüzülen mesafe',Math.round(lg.reduce((s,d)=>s+d.dist,0))+' m'],
    ['Bulucu ödülü',money(S.st.earned)],
    ['Ölçülen tünel',Math.round(surveyed())+' m'],['Tamamlanan görev',Object.keys(S.qd).length+''],['Gazı biten dalış',lg.length-ok.length+'']];
  const st=el('div','stats');for(const [a,b] of sum){const r=el('div');r.append(el('span','l',a.toLocaleUpperCase('tr-TR')),el('b','',b));st.append(r)}
  v.append(el('h3','shelf-title','Özet'),st,el('h3','shelf-title','Dalış kayıtları'));
  if(!lg.length)v.append(el('div','small','Henüz kayıtlı dalış yok.'));
  else{const t=el('table','log'),h=el('tr'),cols=['#','Ülke','Yer','Gaz','Maks.','Süre','Sonuç',''];
    for(const c of cols)h.append(el('th','',c));t.append(h);
    // Her satır dalışın detay sayfasını açar (ortalama derinlik, tüketim, tüpler, ekipman, notlar)
    for(const d of [...lg].reverse()){const r=el('tr','row'+(d.dead?' bad':''));
      for(const c of [d.no,d.cty?CTY[d.cty].n:'—',d.where,d.mix,Math.round(d.maxD)+' m',Math.round(d.min)+' dk',d.res])r.append(el('td','',c));
      const b=el('button','t linkbtn','Ayrıntı ›');b.onclick=e=>{e.stopPropagation();openDive(d.no)};const td=el('td');td.append(b);r.append(td);
      r.onclick=()=>openDive(d.no);t.append(r)}
    v.append(t)}
  renderNews(v);renderAch(v)}

// --- Dalış detayı: tek dalışın kaydı (Logbook'tan açılır). Tüketimi kendi hesaplamak isteyen için ham sayılar ---
const openDive=no=>{S.logNo=no;openPage('logd')};
function diveChips(d){return [['find','Buluntu',d.finds],['photo','Fotoğraf',d.photos],['quest','Görev',(d.quests||[]).map(q=>GIV[q.who].n+' ('+GIV[q.who].r.toLowerCase()+'): '+q.t)],
  ['resc','Kurtarma',d.rs?[d.rs.n+(d.rs.ok?': sağ salim çıkarıldı':': başarısız')]:d.th&&(d.th.kid||d.th.found)?[d.th.kid?d.th.kid+' kurtarıldı':'Dört çocuk bulundu']:null],
  ['ach','Başarım',d.ach]].filter(x=>x[2]&&x[2].length)}
function renderDive(v){const lg=S.log,i=lg.findIndex(d=>d.no===S.logNo),d=lg[i];if(!d){v.append(el('div','small','Kayıt bulunamadı.'));return}
  const nav=el('div','dnav'),pv=el('button','t','‹ Önceki dalış'),nx=el('button','t','Sonraki dalış ›');
  pv.disabled=i<=0;nx.disabled=i>=lg.length-1;pv.onclick=()=>openDive(lg[i-1].no);nx.onclick=()=>openDive(lg[i+1].no);
  nav.append(el('div','dres'+(d.dead?' bad':''),d.res),pv,nx);v.append(nav);
  const row=(a,b)=>{const r=el('div');r.append(el('span','l',a.toLocaleUpperCase('tr-TR')),el('b','',b));return r};
  const st=el('div','stats');
  for(const [a,b] of [['Gaz',d.mix||'—'],['En derin',Math.round(d.maxD)+' m'],['Ortalama derinlik',d.avgD!=null?(Math.round(d.avgD*10)/10).toLocaleString('tr-TR')+' m':'—'],
    ['Süre',Math.round(d.min)+' dk'],['Mesafe',Math.round(d.dist)+' m'],['Kullanılan gaz',Math.round(d.gas||0).toLocaleString('en-US')+' L'],
    ...(d.sv?[['Ölçülen yeni tünel',d.sv+' m']]:[]),...(d.xp?[['Katkı puanı','+'+d.xp]]:[])])st.append(row(a,b));
  v.append(el('h3','shelf-title','Profil ve gaz'),st);
  if(d.tk&&d.tk.length){const tt=el('div','stats');for(const [n,cap,g] of d.tk)tt.append(row(n,Math.round(cap).toLocaleString('en-US')+' L · 220 → '+Math.max(0,Math.round(g/cap*220))+' bar ('+Math.round(cap-g).toLocaleString('en-US')+' L)'));
    v.append(el('h3','shelf-title','Tüpler'),tt)}
  if(d.gear&&d.gear.length){const g=el('div','chips');for(const x of d.gear)g.append(el('span','chip c-gear',x));v.append(el('h3','shelf-title','Ekipman'),g)}
  v.append(el('h3','shelf-title','Notlar'));if(d.notes&&d.notes.length){const u=el('ul','dnotes');for(const x of d.notes)u.append(el('li','',x));v.append(u)}else v.append(el('div','small','Sorunsuz bir dalış.'));
  for(const [k,l,a] of diveChips(d)){const g=el('div','chips');for(const x of a)g.append(el('span','chip c-'+k,x));v.append(el('h3','shelf-title',l),g)}}

// --- Görünüm ve klavye ---
function toggle(){S.side=!S.side;if(S.side)place(p.e,p.t);$('mode').textContent=S.side?'Yandan görünüm':'Üstten görünüm'}
$('tog').onclick=toggle;
// El: 1-2-3 slottaki eşyayı anında ele alır; aynı tuş eli boşaltır. Çocuk taşırken el dolu.
function handKey(i){if(S.hand==='kid'){toast('Elin dolu: '+S.th.kid.n+' sana tutunuyor.');sfx('deny');return}
  if(i>=handN()){toast((i+1)+'. el slotu '+HAND_KP[i]+' katkı puanıyla açılır.');sfx('deny');return}
  const k=handSlots()[i];if(!k){toast((i+1)+'. slot boş. Dalış hazırlığında doldurabilirsin.');return}
  S.hand=S.hand===k?null:k;handHUD()}
function handHUD(){const h=$('hud-hand');if(!h)return;h.replaceChildren();
  if(S.hand==='kid'){h.append(el('span','on','✋ '+S.th.kid.n));return}
  handSlots().forEach((k,i)=>{if(k)h.append(el('span',S.hand===k?'on':'',(i+1)+' '+HANDN[k]+(k==='reel'&&!S.train?' '+lineTxt():'')))});
  if(!h.children.length)return;h.prepend(el('span','l',S.hand?'ELİNDE':'ELİN BOŞ'))}
// Duraklatma: dalışta Esc ya da P
function pauseToggle(){S.pause=!S.pause;for(const k in keys)keys[k]=false;$('pause').style.display=S.pause?'flex':'none'}
$('resume').onclick=pauseToggle;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();
  if(S.cut){e.preventDefault();if(!e.repeat)cutEnd();return} // kısa sahne: herhangi bir tuş atlar
  if((k==='escape'||k==='p')&&S.scr==='dive'&&!S.paused){e.preventDefault();if(!e.repeat)pauseToggle();return}
  if(S.pause)return;
  if(k==='tab'||k===' '){if(!S.paused){e.preventDefault();if(!e.repeat)toggle()}return}
  if(k==='enter'&&S.scr==='title')return show('hub');
  if(k==='g'&&!S.paused&&!e.repeat)return switchTank();
  if('123'.includes(k)&&k&&S.scr==='dive'&&!S.paused){if(!e.repeat)handKey(+k-1);return}
  if(k.startsWith('arrow'))e.preventDefault();
  if(k==='e'&&!S.paused&&!S.anim&&atExit()&&rsExitOk())animStart('out');keys[k]=true});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

// Test kolaylığı: herhangi bir banka kutusuna 3 sn içinde 5 kez tıklayınca +$50.000, +100 katkı puanı ve Homeland (test ülkesi) açılır
for(const c of document.querySelectorAll('.till.bk'))c.onclick=()=>{const t=performance.now();c.clicks=(c.clicks||[]).filter(x=>t-x<3000);c.clicks.push(t);
  if(c.clicks.length>=5){c.clicks=[];S.bank+=50000;S.seen.xpB=(S.seen.xpB||0)+100;const hm=!S.seen.hm,th=!S.seen.th_call;S.seen.hm=1;S.seen.th_call=1; // test: Tayland da açılır (acil çağrı sahnesi atlanır)
    save();toast('Test: +'+money(50000)+' · +100 katkı puanı'+(hm?' · Homeland açıldı (Havalimanı)':'')+(th?' · Tayland açıldı (Havalimanı)':''));show(S.scr)}};
