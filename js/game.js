// --- Oyun döngüsü: hareket, keşif, toplama, gaz, dalış sonu ---
function toast(s){const t=$('toast');t.textContent=s;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',2600)}
function locate(x,y){let best=null,bd=1e9,bt=0;
  for(const e of E){if(!ok(e))continue;
    let t=(x-e.A[0])*e.ux+(y-e.A[1])*e.uy;t=Math.max(0,Math.min(e.len,t));
    const d=Math.hypot(x-e.A[0]-e.ux*t,y-e.A[1]-e.uy*t);
    if(d<=e.r&&d<bd){bd=d;best=e;bt=t}}
  return best&&{e:best,t:bt}}
function place(e,t){p.e=e;p.t=t;p.x=e.A[0]+e.ux*t;p.y=e.A[1]+e.uy*t}

function update(dt){const ox0=p.x,oy0=p.y;
  const dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),
        dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0),
        run=!!keys.shift&&!dpvOn()&&!!(dx||dy),sp=SWIM*KT/60*(CAT[A().fins].spd||1)*(dpvOn()?4:run?2:1)*(1-drag());S.run=run;
  if(S.side){
    let e=p.e,t=p.t+dx*sp*dt;
    if(t>e.len){const q=next(e);if(q&&ok(q)){t-=e.len;e=q}else{t=e.len;if(q&&dx)toast(LK[q.lock]+' gerekli')}}
    if(t<0){if(e.par){e=e.par;t+=e.len}else t=0}
    place(e,t);p.v+=dy*1*dt;
    if(dx){p.hx=e.ux*dx;p.hy=e.uy*dx}
  }else if(dx||dy){
    const m=Math.hypot(dx,dy),sx=dx/m*sp*dt,sy=dy/m*sp*dt,ox=p.x,oy=p.y;
    if(locate(p.x+sx,p.y+sy)){p.x+=sx;p.y+=sy}else if(locate(p.x+sx,p.y))p.x+=sx;else if(locate(p.x,p.y+sy))p.y+=sy;
    const M=locate(p.x,p.y);if(M){p.e=M.e;p.t=M.t}
    const h=Math.hypot(p.x-ox,p.y-oy);if(h){p.hx=(p.x-ox)/h;p.hy=(p.y-oy)/h}
  }
  // Akıntı: tünel boyunca girişe doğru iter (yüzerken de, dururken de)
  if(p.e.flow){const c=CUR*(CAVE.curK??1)*KT/60*dt; // curK: mağaraya özgü akıntı katsayısı (Tayland: su seviyesi)
    if(S.side){let e=p.e,t=p.t-c;if(t<0){if(e.par){e=e.par;t+=e.len}else t=0}place(e,t)}
    else{const sx=-p.e.ux*c,sy=-p.e.uy*c;if(locate(p.x+sx,p.y+sy)){p.x+=sx;p.y+=sy}else if(locate(p.x+sx,p.y))p.x+=sx;else if(locate(p.x,p.y+sy))p.y+=sy;
      const M=locate(p.x,p.y);if(M){p.e=M.e;p.t=M.t}}}
  S.mv=!!(dx||dy);S.bt=(S.bt||0)-dt;if(S.bt<=0){S.bt=.55;BUB.push({x:p.x,y:p.y,s:p.e.d0+p.t,z:zc(p.e,p.t)+p.v,a:0})}
  for(const b of BUB)b.a+=dt;BUB=BUB.filter(b=>b.a<2);
  const lim=p.e.r-.4;p.v=Math.max(-lim,Math.min(lim,p.v));
  p.e.seen=p.e.vis=true;p.e.mx=Math.max(p.e.mx||0,p.t); // mx: bu tünelde ulaşılan en uzak nokta (ölçüm için)
  for(const q of E)if(Math.hypot(p.x-q.A[0],p.y-q.A[1])<LR()+1)q.seen=true;
  // Buluntular: şamandıra ve ölçüm istasyonu dokununca; diğerleri üstündeyken C HOLD sn basılı tutulunca alınır / fotoğraflanır
  let near=null,nd=1.2;for(const it of items)if(!it.got&&E[it.e]===p.e&&Math.abs(it.t-p.t)<nd){near=it;nd=Math.abs(it.t-p.t)}
  if(near&&near.ty==='buoy'){take(near);near=null}
  if(near!==S.near)S.hold=0;S.near=near;
  if(near&&keys.c&&canTake(near)===true){S.hold+=dt;if(S.hold>=HOLD){S.hold=0;keys.c=false;take(near)}}else S.hold=0;
  rsUpdate(dt);thUpdate(dt); // kurtarma: hava cebi süresi, takip ve gaz (bkz. rescue.js)
  // Gaz: yalnızca nefes alınan tüpten (S.cur) tüketilir. Tüp biterse OUT_SEC saniyelik geri sayım başlar.
  const T=S.tanks[S.cur];
  if(T.gas>0){T.gas-=scr()*(depth()/10+1)*KT/60*dt*(run?2.5:1)*(1+drag())*shiver();
    if(T.gas<=0){T.gas=0;S.out=OUT_SEC;toast(T.n+' boşaldı! G ile gazı olan tüpe geç')}}
  else if(S.out==null)S.out=OUT_SEC;
  // Isı kaybı (kurslarda yok). Soğuk kola girerken uyar.
  if(!S.train){if(p.e.cold!==S.inCold){S.inCold=p.e.cold;if(p.e.cold)toast('Soğuk su: '+waterT(p.e,depth())+' °C')}const h0=S.heat;S.heat-=heatLoss(waterT(p.e,depth()))*KT/60*dt;
    if(h0>=50&&S.heat<50)toast('Üşüyorsun: titreme gaz tüketimini artırıyor');
    if(h0>=25&&S.heat<25)toast('Çok üşüdün: yüzeye dön!');
    if(S.heat<=0){S.heat=0;return surface(true,'Hipotermi: vücut ısın tehlikeli düştü.')}}
  // Oksijen toksisitesi şimdilik yok (kullanıcı kararı): MOD aşılınca yalnızca bilgisayar uyarır.
  S.time+=dt;S.dive.maxD=Math.max(S.dive.maxD,depth());S.dive.dsum+=depth()*dt; // ortalama derinlik: derinlik×zaman
  S.dive.dist+=S.side?Math.abs(p.e.d0+p.t-S.dive.s):Math.hypot(p.x-ox0,p.y-oy0);S.dive.s=p.e.d0+p.t; // logbook: yüzülen mesafe
  if(S.timed){S.tl-=dt;if(S.tl<=0)return surface(true,'Süre doldu.')}
  if(S.out!=null){S.out-=dt;if(S.out<=0)return surface(true,'Gazın bitti.')}}
// G: sıradaki gazı olan tüpe geç. Boş tüpe geçilmez.
// Alınabilir mi: true ya da engelin açıklaması (ekranda gösterilir)
function canTake(it){if(it.resc||it.fn)return true;if(it.photo&&!own.cam)return 'Fotoğraf için kamera gerekli';
  const sz=size(it);if(S.load+sz>bagCap())return 'Çanta dolu: '+sz+' birim sığmıyor · '+S.load+'/'+bagCap();return true}
function take(it){if(it.fn)return it.fn(it);if(it.resc)return rsGive(it);const c=canTake(it);if(c!==true){toast(it.n+': '+c);sfx('deny');return}
  it.got=it.dv=true;S.load+=size(it);S.carry+=it.v||0;if(!S.train&&!it.goal)(S.dive.found[it.n]=(S.dive.found[it.n]||0)+1);
  sfx(it.photo?'photo':it.ty==='buoy'?'buoy':it.ty==='sample'?'sample':it.ty==='coin'||it.ty==='gem'?'coin':'item');
  const left=items.filter(q=>q.goal&&!q.got).length;
  toast(it.goal?(left?it.n+' tamam, '+left+' kaldı':'Hedefe ulaştın, şimdi girişe dön'):(it.photo?'Fotoğraf: ':'')+it.n+(it.v?' +'+money(it.v):'')+(it.q?' · görev eşyası':'')+(it.card?' · Keşif kartı kazanıldı':''))}
function switchTank(){const n=S.tanks.length;
  for(let i=1;i<n;i++){const j=(S.cur+i)%n;if(S.tanks[j].gas>0){if(S.out!=null&&!S.train)S.st.saves++;S.cur=j;S.out=null;toast(S.tanks[j].n+' tüpüne geçildi');return}}
  toast(n>1?'Gazı olan başka tüp yok':'Başka tüpün yok')}
const atExit=()=>inEnt(p.x,p.y);
// Ölçüm: pusula takılı ve Cave Survey sertifikası varsa, ilk kez yüzülen metreler (mx - sv) yüzeyde ödenir
const surveyable=()=>!S.train&&!!cert.survey&&compassOn();
const newMeters=()=>E.reduce((s,e)=>s+Math.max(0,(e.mx||0)-(e.sv||0)),0);
function surface(dead,why){if(rsSurfaceFail(dead,why)||thSurfaceFail(dead,why))return; // kurtarma başarısız: rescue.js ekranı açar
  S.paused=true;S.out=S.ox=null;S.dive.course=S.train;let m,qs=[],sm=0;const a0=achHave();
  // logbook için bu dalışın buluntu ve fotoğrafları (gaz biterse buluntular mağarada kalır, kaydedilmez)
  const dv=!S.train&&!dead?items.filter(it=>it.dv&&it.got&&!it.goal):[],cnt=a=>Object.entries(a.reduce((o,it)=>(o[it.n]=(o[it.n]||0)+1,o),{})).map(([n,k])=>k>1?n+' ×'+k:n);
  if(S.train){const k=S.train,done=!dead&&items.filter(it=>it.goal).every(it=>it.got);S.dive.ok=done;
    if(k==='trial')m=done?(S.seen.trial=1,'Deneme dalışı tamam! Tuşları öğrendin; şimdi Mavi Kuyu’ya gerçek bir dalış yapabilirsin.')
      :(dead?why:'Hedefe ulaşmadan çıktın.')+' Deneme dalışını dalış merkezinden tekrar yapabilirsin.';
    else if(done){cert[k]=1;S.tab='courses';
      m='Sertifika kazandın: '+TR[k].n+'. Kartın dalış merkezinde açıldı. '+({side:'Sidemount takımını artık Mağaza’dan alabilirsin.',
        nitrox:'Dalış merkezinde artık Nitrox 32 dolumu seçebilirsin.',
        tech1:'İlk stage tüpünü alabilir, Trimix 18/45 dolumu seçebilirsin.',tech2:'İkinci stage tüpünü alabilir, Trimix 12/65 dolumu seçebilirsin.',tech3:'Trimix 10/90 dolumu seçebilirsin: 100 metrenin altı.',
        dpv:'DPV’yi artık Mağaza’dan alabilirsin.',ccr:'CCR’yi artık Mağaza’dan alabilirsin.',
        survey:'Pusula takılıyken ilk kez yüzdüğün her metre için ölçüm ödülü alırsın.'})[k]}
    else m=(dead?why:'Hedefe ulaşmadan çıktın.')+' Kursu dalış merkezinden ücretsiz tekrar deneyebilirsin.';
    S.train=S.TL=null;S.timed=false;use(CAVES[S.cave].cave)}
  else if(dead){S.st.dives++;m=why+' Kurtarıldın ama üzerindeki '+money(S.carry)+' değerindeki buluntular ve ölçüm notların mağarada kaldı.';
    for(const it of items)if(it.got&&!it.banked)it.got=false;
    for(const e of E)e.mx=e.sv||0}
  else{sm=surveyable()?Math.round(newMeters()):0;const pay=sm*SURVEY_RATE;
    if(sm)for(const e of E)e.sv=Math.max(e.sv||0,e.mx||0);
    S.bank+=S.carry+pay;for(const it of items)if(it.got)it.banked=true;
    // İstatistikler (başarımlar için): yalnızca başarılı dönüşte toplananlar sayılır
    const st=S.st;st.dives++;st.maxD=Math.max(st.maxD,S.dive.maxD);st.earned+=S.carry+pay;
    for(const k in S.dive.found)st.found[k]=(st.found[k]||0)+S.dive.found[k];
    m='Yüzeye çıktın.'+(S.carry?' Buluntular müzeye teslim edildi, bulucu ödülü: +'+money(S.carry)+'.':'')+(sm?' Ölçüm: '+sm+' m yeni tünel, +'+money(pay)+'.':'');
    qs=qSurface();if(qs.length)m+=' Görev: '+qs.map(q=>GIV[q.who].n+': “'+q.t+'” tamam, +'+money(q.r)).join(' · ')+'.'}
  const rr=dead?null:rsEnd(dead);if(rr)m+=rsMsg(rr);const tr=dead||S.train?null:thEnd();if(tr)m+=tr.msg;
  logDive(dead,why,{rs:rr,th:tr&&tr.log,finds:cnt(dv.filter(it=>!it.photo)),photos:cnt(dv.filter(it=>it.photo)),quests:qs.map(q=>({who:q.who,t:q.t,id:q.id})),sv:sm});
  const L=S.log[S.log.length-1];L.ach=achHave().filter(n=>!a0.includes(n)); // bu dalışta kazanılan başarımlar
  S.carry=0;S.load=0;$('msg').textContent=m;storySurface(L);show('hub')}
// Logbook kaydı: her dalış (kurslar dahil) bir satır
function logDive(dead,why,x){const d=S.dive;
  S.log.push({...x,avgD:S.time?d.dsum/S.time:0,no:S.log.length+1,where:d.course?crs(d.course).n+(d.course==='trial'?'':' kursu'):CAVES[S.cave].n,cty:d.course?null:CAVES[S.cave].cty,course:!!d.course,ck:d.course||null,mix:d.mix,maxD:d.maxD,
    min:S.time*KT/60,dist:d.dist,gas:S.tanks.reduce((s,t)=>s+t.cap-t.gas,0),dead,res:dead?why.replace(/\.$/,''):d.course?(d.ok?(d.course==='trial'?'Tamamlandı':'Sertifika'):'Hedef tamamlanmadı'):'Yüzeye çıktı'})}
// Dalış başında tüpler: ana tüp (ya da CCR), sidemount'ta iki bağımsız yan tüp; takılı her stage ayrı tüp. Her biri 220 bar
function begin(){place(E[0],0);p.v=0;p.hx=1;p.hy=0;const a=A();
  const back=a.tank==='side'?[{n:'Sağ tüp',cap:TANK},{n:'Sol tüp',cap:TANK}]:[{n:a.tank==='ccr'?'CCR':'Ana tüp',cap:TANK*CAT[a.tank].cap}];
  S.tanks=[...back,...STS.filter(s=>a[s]).map((s,i)=>({n:'Stage '+(i+1),cap:TANK*.5}))];
  for(const t of S.tanks)t.gas=t.cap;S.cur=0;S.out=S.ox=null;S.dive={maxD:0,dsum:0,found:{},dist:0,s:0,mix:(a.tank==='ccr'?'CCR · ':'')+mixOf().n};
  for(const it of items)it.dv=false;S.time=0;S.load=0;S.full=null;S.heat=100;S.inCold=false;S.paused=false;show('dive');hudTanks();
  S.pause=false;S.hold=0;S.near=null;$('goal').textContent=S.train?'Kurs: '+crs(S.train).goal:'';storyBegin()}
function train(k){const c=crs(k);S.train=k;S.TL={...L,...c.load};S.timed=!!c.tl;S.tl=c.tl||0;use(c.cave());begin();toast(c.goal)}
// Dalış başı: önceki dalışın rastgele eşyaları silinir, ülkeye özgü 4 rastgele buluntu ve açık görevlerin eşyaları konur
function spawn(){CAVE.items=items=CAVE.items.filter(it=>!it.rnd);const R=CTY[CAVES[S.cave].cty].rnd;
  for(let i=0;i<4;i++){const e=Math.floor(Math.random()*E.length),q=E[e],t=3+Math.random()*(q.len-6);
    items.push({e,t,rnd:1,ty:R.ty,n:R.n,v:100+Math.round((q.d0+t)*1.2/50)*50})}
  qSpawn();
  for(const e of E)e.mx=e.sv||0}
// Dalışa başla: seçili karışımın dolum ücreti ödenir. Hava ücretsiz (oyuncu hiç takılı kalmaz), borç yok.
$('dive').onclick=()=>{const c=fillCost(S.mix);
  if(c>S.bank)return toast(MIX[S.mix].n+' dolumu için para yetmiyor');
  if(S.resc)rsSnap(); // kurtarma başarısız olursa bu kayda dönülür
  S.bank-=c;S.train=S.TL=null;use(CAVES[S.cave].cave);spawn();rsStart();thStart();begin();
  toast(MIX[S.mix].n+(c?' dolumu: −'+money(c):' · ücretsiz dolum'))};
