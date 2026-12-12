// --- Dalış öncesi ve sonrası kısa sahneler (hikaye sahneleriyle aynı çizgi film dili) ---
// Giriş: dalgıç kıyıda kuşanır: maskeyi indirir, regülatörü ağzına alır, feneri yakar, "tamam" işareti verir. Sonra oyundaki dev adım (animStart 'in').
// Çıkış: oyunda yüzeye yükselişten sonra; maske alında, regülatör göğüste, saçından, çenesinden, elbisesinden damlalar damlar, başını silkeler.
// Görünüm ekipmandan: elbise rengi ve şeridi (draw.js SUITC/SUITA), başlık, tüp düzeni, eldiven (kuru elbisede).
// Çıkışın sonunda dalış defteri kartı (ekipman ve yaşanan sorunlar, game.js note) açılır ve oyuncu tıklayana kadar bekler.
// Tıklama ya da herhangi bir tuş: girişte sahneyi atlar; çıkışta önce karta geçer, kartta devam eder. Sahne sürerken oyun durur (main.js).
const CUT_D={in:3.2},CUT_LOG=1.9; // çıkışta defter kartının açıldığı an (sn); çıkış kendiliğinden bitmez
const CUT={k:null,t:0,done:null,drops:[],bg:null,bgk:null};
const ME={skin:'#e5b38e',hair:'#3a2418'}; // oyuncunun dalgıcı
function cutStart(k,done){S.cut=k;CUT.k=k;CUT.t=0;CUT.done=done||null;CUT.drops=[];for(const q in keys)keys[q]=false;
  const c=$('cutCv');c.width=innerWidth;c.height=innerHeight;CUT.bg=null;$('cut').style.display='block';$('cutCap').textContent='';$('cutLog').style.display='none';CUT.log=false}
function cutEnd(){if(!S.cut)return;if(CUT.k==='out'&&!CUT.log){CUT.t=Math.max(CUT.t,CUT_LOG);return} /* önce defter kartı */S.cut=null;CUT.k=null;$('cut').style.display='none';const f=CUT.done;CUT.done=null;if(f)f()}
$('cut').onclick=()=>cutEnd();
// arka plan: ülkeye göre (Meksika cenote, Fransa kaynak; diğerleri kireçtaşı göl kıyısı)
function cutBg(w,h){const k=S.country==='mx'?'mx':S.country==='fr'?'fr':'site';if(CUT.bg&&CUT.bgk===k+w+'x'+h)return CUT.bg;
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  if(k!=='site')sceneBg(x,w,h,k);
  else{const gr=(y0,y1,...cs)=>{const g0=x.createLinearGradient(0,y0,0,y1);cs.forEach((cc,i)=>g0.addColorStop(i/(cs.length-1),cc));return g0};
    x.fillStyle=gr(0,h*.6,'#4fa8e8','#bfe6f8');x.fillRect(0,0,w,h);
    x.fillStyle='#fff';for(const [a,b,s] of [[.15,.14,1],[.62,.1,1.3],[.85,.2,.8]])for(const [dx,dy,r] of [[0,0,1],[1.1,.2,.8],[-1.1,.25,.75]]){x.beginPath();x.arc(w*a+dx*40*s,h*b+dy*40*s,34*r*s,0,7);x.fill()}
    x.fillStyle='#9aa79a';x.beginPath();x.moveTo(0,h*.5);for(let i=0;i<=10;i++)x.lineTo(w*i/10,h*(.36+.08*Math.sin(i*1.7+.5)));x.lineTo(w,h*.56);x.lineTo(0,h*.56);x.fill(); // kireçtaşı tepeler
    x.fillStyle='#d6d2c2';x.fillRect(0,h*.5,w,h*.1);x.strokeStyle='rgba(90,80,60,.3)';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,h*(.52+i*.022));x.lineTo(w,h*(.525+i*.022));x.stroke()}
    x.fillStyle='#4c9a3f';x.fillRect(0,h*.58,w,h*.42);
    x.fillStyle=gr(h*.62,h,'#2ec4c8','#0d5a8a');x.beginPath();x.ellipse(w*.5,h*.86,w*.46,h*.22,0,0,7);x.fill(); // göl (mavi kuyu)
    x.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<4;i++){x.beginPath();x.ellipse(w*(.3+i*.14),h*(.8+.03*(i%2)),w*.05,h*.008,0,0,7);x.fill()}
    for(const [a,s] of [[.08,1.2],[.2,.9],[.82,1.1],[.94,1.3]]){const tx=w*a,ty=h*.6;x.fillStyle='#7a5230';x.fillRect(tx-8*s,ty-90*s,16*s,90*s);
      x.fillStyle='#2f7f3a';for(const [dx,dy,r] of [[0,-120,48],[-34,-92,36],[34,-92,36]]){x.beginPath();x.arc(tx+dx*s,ty+dy*s,r*s,0,7);x.fill()}}
    x.fillStyle=gr(h*.55,h,'rgba(4,8,20,0)','rgba(4,8,20,.55)');x.fillRect(0,h*.55,w,h*.45)}
  CUT.bg=c;CUT.bgk=k+w+'x'+h;return c}
// dalgıç büstü: 300x360 kutuda (story.js portrait ile aynı ölçek). st: {mask 0 alın..1 göz, reg 0 göğüs..1 ağız, lh/rh el konumları, light, ok, wet, tilt, smile}
function cutDiver(x,st,t){const a=A(),cx=150,hy=150,P=(c,f)=>{x.fillStyle=c;x.beginPath();f();x.fill()};
  const suit=SUITC[a.suit]||'#3a7bd5',acc=SUITA[a.suit],glove=a.suit==='dry'?'#1d2530':ME.skin,steel='#b8c4d0';
  x.save();x.translate(cx,hy+60);x.rotate(st.tilt||0);x.translate(-cx,-hy-60);
  // sırttaki tüpler (omuzların arkasında görünür)
  if(a.tank==='single'||a.tank==='s15'){P(steel,()=>x.roundRect(cx+30,hy+40,46,200,a.tank==='single'?[22,22,4,4]:22));P('#2a2f3a',()=>x.roundRect(cx+44,hy+22,18,24,4))}
  if(a.tank==='twin')for(const s of [-1,1]){P(steel,()=>x.roundRect(cx+s*52-23,hy+40,46,200,22));P('#2a2f3a',()=>x.roundRect(cx+s*52-9,hy+22,18,24,4))}
  if(a.tank==='ccr'){for(const s of [-1,1]){P(steel,()=>x.roundRect(cx+s*78-20,hy+46,40,190,[5,5,18,18]));P(s<0?'#f4f6fa':'#4a5260',()=>x.rect(cx+s*78-20,hy+46,40,10))} // vanası aşağıda O2 (beyaz) ve diluent
    P('#3a404c',()=>x.roundRect(cx-44,hy+30,88,210,12));P('#23272e',()=>x.roundRect(cx-52,hy+14,104,44,12));P('#7df0ff',()=>x.arc(cx-36,hy+36,4,0,7))} // kanister ve kafa
  // gövde (elbise)
  P(suit,()=>{x.moveTo(36,360);x.bezierCurveTo(36,262,80,236,cx,234);x.bezierCurveTo(220,236,264,262,264,360)});
  if(acc&&a.suit!=='dry'){x.strokeStyle=acc;x.lineWidth=10;x.beginPath();x.moveTo(70,272);x.quadraticCurveTo(cx,250,230,272);x.stroke()}
  if(a.suit==='dry'){// E.Motion Plus'ı andırır: gri omuz paneli, kırmızı biye, soldan sağa çapraz ön fermuar, göğüste şişirme valfi
    x.save();x.beginPath();x.moveTo(36,360);x.bezierCurveTo(36,262,80,236,cx,234);x.bezierCurveTo(220,236,264,262,264,360);x.clip();
    x.fillStyle='#5a606b';x.beginPath();x.moveTo(20,226);x.lineTo(280,226);x.lineTo(280,284);x.lineTo(230,272);x.quadraticCurveTo(cx,250,70,272);x.lineTo(20,284);x.closePath();x.fill();x.restore();
    x.strokeStyle=acc;x.lineWidth=4;x.beginPath();x.moveTo(70,272);x.quadraticCurveTo(cx,250,230,272);x.stroke();
    P('#1d2530',()=>x.roundRect(cx-22,236,44,24,10)); // boyun contası
    x.strokeStyle='#111';x.lineWidth=7;x.beginPath();x.moveTo(236,276);x.lineTo(92,362);x.stroke();
    x.strokeStyle='#c8ccd2';x.lineWidth=3;x.setLineDash([3,3]);x.stroke();x.setLineDash([]); // fermuar
    P('#8a909c',()=>x.arc(cx+4,322,11,0,7));P('#2a2f3a',()=>x.arc(cx+4,322,5,0,7))}
  if(isSM(a))for(const s of [-1,1])P(steel,()=>x.roundRect(cx+s*118-20,270,40,120,[18,18,4,4])); // kolların altında yan tüpler
  // kanat (BCD) kemerleri ve D-halkaları
  x.strokeStyle='#14181f';x.lineWidth=12;for(const s of [-1,1]){x.beginPath();x.moveTo(cx+s*36,238);x.lineTo(cx+s*44,360);x.stroke()}
  x.strokeStyle='#d8dde4';x.lineWidth=4;for(const s of [-1,1]){x.beginPath();x.arc(cx+s*42,300,8,0,7);x.stroke()}
  // regülatör hortumu (sağ omuzdan)
  const rg=st.reg,rx=cx+(1-rg)*30,ry=hy+36+(1-rg)*120;
  if(a.tank==='ccr')for(const s of [-1,1]){const hose=()=>{x.beginPath();x.moveTo(cx+s*70,246);x.quadraticCurveTo(cx+s*86,hy+60,rx+s*12,ry)}; // CCR: iki boğumlu solunum hortumu omuzlardan ağızlığa
    x.lineCap='butt';x.strokeStyle='#14181f';x.lineWidth=18;hose();x.stroke();x.strokeStyle='#3a404c';x.lineWidth=13;hose();x.stroke();
    x.strokeStyle='#1d2128';x.setLineDash([3,4]);hose();x.stroke();x.setLineDash([])}
  else if(a.tank==='cmccr'){for(const s of [-1,1])P('#4a5260',()=>x.ellipse(cx+s*62,252,34,20,s*.25,0,7)); // omuzlarda iki karşı akciğer
    P('#2b2f36',()=>x.roundRect(cx-46,270,92,62,16));P('rgba(255,255,255,.12)',()=>x.rect(cx-34,282,68,6));P('#1d2027',()=>x.rect(cx-46,310,92,4));P('#7df0ff',()=>x.arc(cx+30,298,4,0,7)); // göğüsteki gövde
    P('#14181f',()=>x.roundRect(cx-38,330,76,22,[11,3,3,11]));P('#f4f6fa',()=>x.roundRect(cx-35,333,70,16,[8,2,2,8]));P('#5b6478',()=>x.rect(cx+35,336,8,10)); // altında küçük O2 tüpü
    for(const s of [-1,1]){const hose=()=>{x.beginPath();x.moveTo(cx+s*84,252);x.bezierCurveTo(cx+s*100,hy+70,cx+s*40,ry+10,rx+s*12,ry)}; // döngü: iki karşı akciğerden ağızlığa
      x.lineCap='butt';x.strokeStyle='#14181f';x.lineWidth=18;hose();x.stroke();x.strokeStyle='#3a404c';x.lineWidth=13;hose();x.stroke();
      x.strokeStyle='#1d2128';x.setLineDash([3,4]);hose();x.stroke();x.setLineDash([])}}
  else{x.strokeStyle='#14181f';x.lineWidth=9;x.beginPath();x.moveTo(cx+70,246);x.quadraticCurveTo(cx+80,hy+60,rx+12,ry);x.stroke()}
  // boyun ve baş (başlık varsa neopren)
  if(a.hood){P('#1d2530',()=>x.ellipse(cx,hy+6,64,78,0,0,7));P('#1d2530',()=>x.rect(cx-30,hy+40,60,60))}
  else{P(ME.skin,()=>x.rect(cx-20,hy+40,40,52));P(ME.skin,()=>x.ellipse(cx-52,hy+6,11,16,0,0,7));P(ME.skin,()=>x.ellipse(cx+52,hy+6,11,16,0,0,7))}
  P(ME.skin,()=>x.ellipse(cx,hy+(a.hood?6:0),a.hood?44:52,a.hood?54:62,0,0,7));
  if(!a.hood){const hc=st.wet?'#24160e':ME.hair;P(hc,()=>{x.moveTo(cx-55,hy-2);x.bezierCurveTo(cx-60,hy-80,cx+60,hy-80,cx+55,hy-2);x.quadraticCurveTo(cx+40,hy-36,cx+6,hy-40);x.quadraticCurveTo(cx-34,hy-40,cx-55,hy-2)});
    if(st.wet)for(let i=0;i<6;i++)P(hc,()=>{const sx=cx-44+i*17;x.moveTo(sx-6,hy-30);x.lineTo(sx+6,hy-30);x.lineTo(sx+1,hy-12+(i%2)*6);x.closePath()})} // ıslak saç tutamları
  // yüz
  const ey=hy+4;x.lineCap='round';x.strokeStyle=a.hood?'#3a2418':ME.hair;x.lineWidth=4;
  for(const s of [-1,1]){x.beginPath();x.moveTo(cx+s*12,ey-16);x.quadraticCurveTo(cx+s*22,ey-22,cx+s*31,ey-16);x.stroke()}
  const bl=(t%3.3)<.12;
  for(const s of [-1,1]){const ex=cx+s*21;if(bl){x.strokeStyle='#2a1d14';x.lineWidth=3;x.beginPath();x.moveTo(ex-8,ey);x.quadraticCurveTo(ex,ey+3,ex+8,ey);x.stroke()}
    else{P('#fff',()=>x.ellipse(ex,ey,9,6.5,0,0,7));P('#2a1d14',()=>x.arc(ex+1,ey,4.5,0,7));P('#fff',()=>x.arc(ex+2.5,ey-2,1.4,0,7))}}
  x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2.5;x.beginPath();x.moveTo(cx-2,ey+8);x.quadraticCurveTo(cx-8,ey+20,cx+2,ey+22);x.stroke();
  P('rgba(230,110,110,.25)',()=>x.arc(cx-32,ey+20,9,0,7));P('rgba(230,110,110,.25)',()=>x.arc(cx+32,ey+20,9,0,7));
  if(rg<.85){const sm=st.smile||0;x.strokeStyle='#7a3a30';x.lineWidth=3;x.beginPath();x.moveTo(cx-12-sm*4,hy+34);x.quadraticCurveTo(cx,hy+42+sm*6,cx+12+sm*4,hy+34);x.stroke()}
  // maske: alından (0) göze (1)
  const my=hy-47+(ey-hy+47)*st.mask;x.strokeStyle='#111';x.lineWidth=5;x.beginPath();x.moveTo(cx-(a.hood?46:56),my+4);x.lineTo(cx+(a.hood?46:56),my+4);x.stroke();
  P('#111',()=>x.roundRect(cx-38,my-15,76,30,12));P('rgba(125,240,255,'+(st.mask>.9?.45:.75)+')',()=>x.roundRect(cx-32,my-10,64,20,8));P('rgba(255,255,255,.6)',()=>x.rect(cx-24,my-7,10,4));
  // regülatör (ikinci kademe)
  P('#2a2f3a',()=>x.roundRect(rx-14,ry-10,28,20,7));P('#4a5466',()=>x.arc(rx,ry,6,0,7));
  // fener (sol el)
  const lamp=(lx,ly)=>{P('#3a4250',()=>x.roundRect(lx-9,ly-34,18,30,5));P(st.light?'#fff7c8':'#8a8f98',()=>x.roundRect(lx-9,ly-38,18,6,2));
    if(st.light){const gl=x.createRadialGradient(lx,ly-40,0,lx,ly-40,70);gl.addColorStop(0,'rgba(255,247,200,.75)');gl.addColorStop(1,'rgba(255,247,200,0)');x.fillStyle=gl;x.fillRect(lx-70,ly-110,140,140)}};
  const hand=(hx,h2,ok)=>{P(glove,()=>x.ellipse(hx,h2,17,20,0,0,7));x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.beginPath();x.moveTo(hx-8,h2-6);x.lineTo(hx-8,h2+8);x.moveTo(hx,h2-8);x.lineTo(hx,h2+10);x.stroke();
    if(ok){x.strokeStyle=glove;x.lineWidth=7;x.beginPath();x.arc(hx-4,h2-22,9,0,7);x.stroke();for(const d of [4,11,18]){x.beginPath();x.moveTo(hx-8+d,h2-10);x.lineTo(hx-6+d*1.2,h2-38);x.stroke()}}};
  if(st.lh){if(st.lamp)lamp(st.lh[0],st.lh[1]);hand(st.lh[0],st.lh[1])}
  if(st.rh)hand(st.rh[0],st.rh[1],st.ok);
  // ıslaklık: elbisede parlak çizgiler, yüzde damlacıklar
  if(st.wet){x.strokeStyle='rgba(255,255,255,'+.35*st.wet+')';x.lineWidth=3;for(const [a0,b0,l] of [[70,300,30],[210,290,36],[110,330,24],[188,336,20]]){x.beginPath();x.moveTo(a0,b0);x.lineTo(a0+4,b0+l);x.stroke()}
    for(const [a0,b0] of [[cx-34,ey+30],[cx+28,ey-28],[cx+40,ey+24],[cx-10,ey-34]])P('rgba(190,240,255,'+.8*st.wet+')',()=>x.ellipse(a0,b0,2.5,3.5,0,0,7))}
  x.restore()}
// damlalar: saç ucu, çene, maske altı, omuzlar; yerçekimiyle düşer. silk: baş silkelenirken yana savrulur
function cutDrops(dt,st){const D=CUT.drops,src=[[90,170],[210,170],[150,214],[150,120],[110,108],[190,108],[70,262],[230,262]];
  if(st.wet&&Math.random()<dt*28*st.wet){const s=src[Math.floor(Math.random()*src.length)];D.push({x:s[0]+(Math.random()-.5)*10,y:s[1],vx:(Math.random()-.5)*10,vy:0,l:0})}
  if(st.silk>0&&Math.random()<.6)for(let i=0;i<1;i++){const s=src[Math.floor(Math.random()*5)];D.push({x:s[0],y:s[1]-20,vx:(Math.random()<.5?-1:1)*(160+Math.random()*180)*st.silk,vy:-60-Math.random()*120,l:0})}
  for(const d of D){d.vy+=520*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.l+=dt}CUT.drops=D.filter(d=>d.y<420&&d.l<2)}
function cutTick(dt){if(!S.cut)return;CUT.t+=dt;const k=CUT.k,t=CUT.t,c=$('cutCv'),x=c.getContext('2d'),w=c.width,h=c.height,cl=v=>Math.max(0,Math.min(1,v)),ez=v=>v*v*(3-2*v);
  if(k==='in'&&t>=CUT_D.in)return cutEnd();
  if(k==='out'&&t>=CUT_LOG&&!CUT.log){CUT.log=true;cutLogCard()}
  let st,cap;
  if(k==='in'){const m=ez(cl(t/1)),r=ez(cl((t-1.1)/.8)),l=t>2.1;
    st={mask:m,reg:r,light:l,lamp:t>1.9,ok:t>2.25,smile:0,
      lh:t<1.1?[150-46,153-47+51*m]:t<1.9?null:[150-70,380-ez(cl((t-1.9)/.35))*150],
      rh:t<1.1?[150+46,153-47+51*m]:t<2.0?[150+30*(1-r)+16,186+120*(1-r)+14]:[150+78,170-ez(cl((t-2.0)/.3))*20]};
    cap=t<1.1?'Maskeyi indir…':t<2.0?'Regülatörü ağzına al. Nefes: tamam.':'Işık yanıyor, gaz açık. Tamam işareti: dalışa hazırsın.'}
  else{const pu=ez(cl(t/.7)),sh=t>1.1&&t<1.8?Math.sin((t-1.1)*28)*(1-(t-1.1)/.7):0;
    st={mask:1-pu,reg:Math.max(0,1-ez(cl(t/.4))),light:false,lamp:true,wet:1,tilt:sh*.12,silk:Math.abs(sh)>.3?1:0,smile:t>1.9?1:0,
      lh:[150-82,372],rh:t<.8?[150+46,153-47+51*(1-pu)]:null};
    const m=Math.round(S.time*KT/60),z=Math.round((S.dive&&S.dive.maxD)||0);
    cap=t<CUT_LOG?'Yüzeydesin. Maskeyi alnına it, derin bir nefes…':'Yüzeydesin. '+m+' dk dalış, en derin '+z+' m. Dalış defterine yazıyorsun.'}
  cutDrops(dt,st);
  x.clearRect(0,0,w,h);x.drawImage(cutBg(w,h),0,0);
  const lg=k==='out'?ez(cl((t-CUT_LOG)/.5))*(w>900?1:0):0; // defter açılınca dalgıç sola kayar
  const s=Math.min(h*.78/360,w*.9/300),ox=w/2-150*s-lg*w*.22,oy=h-150-360*s+40*s;x.save();x.translate(ox,oy);x.scale(s,s);
  x.beginPath();x.rect(-400,-400,1100,760);x.clip();cutDiver(x,st,t);
  for(const d of CUT.drops){x.fillStyle='rgba(200,242,255,.9)';x.beginPath();x.ellipse(d.x,d.y,2.6,3.6+Math.min(4,Math.abs(d.vy)/120),Math.atan2(d.vy,d.vx)-Math.PI/2,0,7);x.fill();
    x.fillStyle='rgba(255,255,255,.9)';x.fillRect(d.x-1,d.y-2,1.5,1.5)}
  x.restore();
  if($('cutCap').textContent!==cap)$('cutCap').textContent=cap}

// Dalış defteri kartı: yer, süre, derinlik, gaz, mesafe; kullanılan ekipman; bu dalışta yaşanan sorunlar (S.dive.notes)
function cutLogCard(){const d=S.dive,c=$('cutLog');c.replaceChildren();
  const where=S.train?crs(S.train).n+(S.train==='trial'?'':' kursu'):CAVES[S.cave].n,cty=S.train?'':' · '+CTY[CAVES[S.cave].cty].n;
  const gas=Math.round(S.tanks.reduce((s,t)=>s+t.cap-t.gas,0));
  c.append(el('div','lh','DALIŞ DEFTERİ · #'+(S.log.length+1)),el('h3','',where+cty));
  const g=el('div','lg');for(const [a,b] of [['Süre',Math.round(S.time*KT/60)+' dk'],['En derin',Math.round(d.maxD)+' m'],['Gaz',d.mix],['Kullanılan',gas.toLocaleString('en-US')+' L'],['Mesafe',Math.round(d.dist)+' m']])
    g.append(el('span','k',a),el('b','',b));
  c.append(g,el('div','ls','EKİPMAN'));const eq=el('div','chips');for(const x of d.gear||[])eq.append(el('span','chip',x));c.append(eq);
  c.append(el('div','ls','NOTLAR'));const n=d.notes||[];
  if(n.length){const u=el('ul');for(const x of n)u.append(el('li','',x.t));c.append(u)}else c.append(el('p','ok','Sorunsuz bir dalış.'));
  c.append(el('div','nx','Devam etmek için tıkla ▼'));c.style.display='block'}
