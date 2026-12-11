// --- 3B mağara haritası: yalnızca hat çekilmiş tüneller (Cave Survey ile döşenen e.sv, Tayland'da e.rl), derinlikle birlikte ---
// Kütüphane yok: Canvas 2D üstünde ortografik izdüşüm. Görünüm: yaw (dikey eksen etrafında dönüş), pitch (0: yandan, π/2: üstten),
// ex: derinlik büyütmesi (mağaralar yatayda yüzlerce, düşeyde onlarca metre), zoom.
// Derinlik algısı için: derinliğe göre renk, yüzeyde (0 m) 50 m'lik ızgara ve tünellerin yüzeydeki gölgesi, en derin noktadan yüzeye kesikli çizgi.
// Kullanım: Mağaralar kartındaki önizleme (cavePreview, sabit eğik görünüm) ve tıklayınca açılan döndürülebilir görüntüleyici (map3dOpen).

// Ölçülen parçalar: her tünelde ölçülen uzunluk kadar, başı ve sonu derinliğiyle
function map3dSegs(cave){const out=[];
  for(const e of cave.E){const s=Math.min(e.len,Math.max(e.sv||0,e.rl||0));if(s<.5)continue;const f=s/e.len; // yalnız hat çekilmiş yer
    out.push({a:[e.A[0],e.A[1],e.A[2]],b:[e.A[0]+e.ux*s,e.A[1]+e.uy*s,e.A[2]+(e.B[2]-e.A[2])*f],r:e.r})}
  return out}
// Derinlik rengi: sığ açık turkuaz → derin mor
const map3dCol=(z,mz,l)=>'hsl('+Math.round(188+80*Math.min(1,z/Math.max(mz,1)))+',80%,'+((l||64)-22*Math.min(1,z/Math.max(mz,1)))+'%)';

function map3dDraw(x,w,h,cave,v){x.fillStyle='#050d12';x.fillRect(0,0,w,h);const S0=map3dSegs(cave);if(!S0.length)return null;
  const P=S0.flatMap(s=>[s.a,s.b]).concat([[0,0,0]]),mz=Math.max(...P.map(q=>q[2]));
  const cx=(Math.min(...P.map(q=>q[0]))+Math.max(...P.map(q=>q[0])))/2,cy=(Math.min(...P.map(q=>q[1]))+Math.max(...P.map(q=>q[1])))/2,cz=mz/2;
  const cyw=Math.cos(v.yaw),syw=Math.sin(v.yaw),cp=Math.cos(v.pitch),sp=Math.sin(v.pitch);
  const R=Math.max(20,...P.map(q=>Math.hypot(q[0]-cx,q[1]-cy,(q[2]-cz)*v.ex))),k=Math.min(w,h)*.45/R*v.zoom,ox=w/2,oy=h/2+(v.dy||0);
  // izdüşüm: ekran x, ekran y, kameraya uzaklık (büyük: uzak)
  const pr=q=>{const dx=q[0]-cx,dy=q[1]-cy,dz=(q[2]-cz)*v.ex,rx=dx*cyw-dy*syw,ry=dx*syw+dy*cyw;
    return [ox+rx*k,oy+(ry*sp+dz*cp)*k,-ry*cp+dz*sp]};
  const line=(a,b,c,wd)=>{x.strokeStyle=c;x.lineWidth=wd;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()};
  x.lineCap='round';
  // yüzey ızgarası (0 m) ve gölgeler
  const gx0=Math.floor((cx-R)/50)*50,gx1=Math.ceil((cx+R)/50)*50,gy0=Math.floor((cy-R)/50)*50,gy1=Math.ceil((cy+R)/50)*50;
  for(let gx=gx0;gx<=gx1;gx+=50)line(pr([gx,gy0,0]),pr([gx,gy1,0]),'rgba(125,200,255,.09)',1);
  for(let gy=gy0;gy<=gy1;gy+=50)line(pr([gx0,gy,0]),pr([gx1,gy,0]),'rgba(125,200,255,.09)',1);
  for(const s of S0)line(pr([s.a[0],s.a[1],0]),pr([s.b[0],s.b[1],0]),'rgba(125,200,255,.16)',Math.max(1.5,s.r*k*.8));
  // en derin nokta: yüzeye kesikli çizgi ve etiket
  const dp=P.reduce((m,q)=>q[2]>m[2]?q:m,P[0]),d0=pr([dp[0],dp[1],0]),d1=pr(dp);
  x.setLineDash([5,5]);line(d0,d1,'rgba(255,210,63,.5)',1.5);x.setLineDash([]);
  // tüneller: uzaktan yakına, kenar çizgisi ve derinlik rengi
  const segs=S0.map(s=>{const a=pr(s.a),b=pr(s.b);return {s,a,b,d:(a[2]+b[2])/2}}).sort((p,q)=>q.d-p.d);
  for(const g of segs){const wd=Math.max(v.big?4:2.5,g.s.r*k*(v.big?2.4:1.6)),z=(g.s.a[2]+g.s.b[2])/2,grd=x.createLinearGradient(g.a[0],g.a[1],g.b[0],g.b[1]);
    grd.addColorStop(0,map3dCol(g.s.a[2],mz));grd.addColorStop(1,map3dCol(g.s.b[2],mz));
    line(g.a,g.b,'rgba(2,8,16,.9)',wd+3);line(g.a,g.b,grd,wd);line(g.a,g.b,'rgba(255,255,255,.18)',Math.max(1,wd*.3))}
  // giriş ve en derin nokta
  const en=pr([0,0,0]);x.fillStyle='#ffd23f';x.beginPath();x.arc(en[0],en[1],Math.max(4,v.big?7:5),0,7);x.fill();
  x.fillStyle='#ffd23f';x.beginPath();x.arc(d1[0],d1[1],3,0,7);x.fill();
  if(v.big){x.font='bold 13px Nunito,system-ui';x.textAlign='left';x.textBaseline='middle';x.fillStyle='#ffe58a';x.fillText('Giriş',en[0]+10,en[1]);
    x.fillText(Math.round(dp[2])+' m',d1[0]+8,d1[1])}
  return {mz,len:S0.reduce((t,s)=>t+Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]),0),deep:dp[2]}}

// --- Döndürülebilir görüntüleyici ---
const M3={on:false,cave:null,v:null,auto:true,drag:null};
function map3dOpen(cave,name){let m=$('map3d');
  if(!m){m=el('div');m.id='map3d';document.body.append(m)}
  m.innerHTML='';const box=el('div','box wide'),hd=el('div','m3h'),cv=document.createElement('canvas');cv.id='m3c';
  hd.append(el('h2','',name+' · 3B harita'),el('div','small','Sürükle: döndür · tekerlek: yakınlaştır · yalnızca Cave Survey ile ölçülen tüneller'));
  const bar=el('div','m3bar'),btn=(t,f)=>{const b=el('button','t',t);b.onclick=()=>{M3.auto=false;f();map3dRender()};bar.append(b);return b};
  btn('Üstten',()=>{M3.v.pitch=Math.PI/2-.001});btn('Yandan',()=>{M3.v.pitch=.02});btn('Eğik',()=>{M3.v.pitch=.75});
  const exb=[1,3,5].map(n=>{const b=btn('Derinlik ×'+n,()=>{M3.v.ex=n;exb.forEach((q,i)=>q.classList.toggle('on',[1,3,5][i]===n))});return b});exb[1].classList.add('on');
  btn('Döndür',()=>{M3.auto=true});
  const close=el('button','','Kapat');close.onclick=map3dClose;bar.append(close);
  const info=el('div','small m3info');box.append(hd,cv,bar,info);m.append(box);m.style.display='flex';
  M3.on=true;M3.cave=cave;M3.auto=true;M3.v={yaw:-.6,pitch:.75,ex:3,zoom:1,big:1};
  const rs=()=>{const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d};rs();
  cv.onpointerdown=e=>{M3.drag=[e.clientX,e.clientY];M3.auto=false;cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!M3.drag)return;const dx=e.clientX-M3.drag[0],dy=e.clientY-M3.drag[1];M3.drag=[e.clientX,e.clientY];
    M3.v.yaw+=dx*.01;M3.v.pitch=Math.max(.02,Math.min(Math.PI/2-.001,M3.v.pitch+dy*.008));map3dRender()};
  cv.onpointerup=cv.onpointercancel=()=>{M3.drag=null};
  cv.onwheel=e=>{e.preventDefault();M3.v.zoom=Math.max(.5,Math.min(5,M3.v.zoom*Math.exp(-e.deltaY*.0015)));map3dRender()};
  map3dRender();requestAnimationFrame(map3dTick)}
function map3dRender(){const cv=$('m3c');if(!cv)return;const x=cv.getContext('2d'),d=devicePixelRatio||1;x.setTransform(d,0,0,d,0,0);
  const w=cv.width/d,h=cv.height/d,r=map3dDraw(x,w,h,M3.cave,M3.v);
  if(r){// derinlik renk çubuğu
    const bx=w-34,by=40,bh=h-100;for(let i=0;i<bh;i++){x.fillStyle=map3dCol(r.mz*i/bh,r.mz);x.fillRect(bx,by+i,14,1)}
    x.fillStyle='#cfe3ff';x.font='12px Nunito,system-ui';x.textAlign='right';x.textBaseline='middle';x.fillText('0 m',bx-6,by);x.fillText(Math.round(r.mz)+' m',bx-6,by+bh);
    const nav=Math.round(((-M3.v.yaw*180/Math.PI)%360+360)%360);
    $('map3d').querySelector('.m3info').textContent='Ölçülen: '+Math.round(r.len)+' m · En derin: '+Math.round(r.deep)+' m · Derinlik ×'+M3.v.ex+' (abartılı) · Bakış açısı '+Math.round(M3.v.pitch*180/Math.PI)+'° · Dönüş '+nav+'°'}
  else{x.fillStyle='#a9c4e6';x.font='15px Nunito,system-ui';x.textAlign='center';x.fillText('Henüz ölçülmedi',w/2,h/2)}}
function map3dTick(){if(!M3.on)return;if(M3.auto){M3.v.yaw+=.004;map3dRender()}requestAnimationFrame(map3dTick)}
function map3dClose(){M3.on=false;const m=$('map3d');if(m)m.style.display='none'}
addEventListener('keydown',e=>{if(M3.on&&e.key==='Escape'){e.stopImmediatePropagation();map3dClose()}},true);
