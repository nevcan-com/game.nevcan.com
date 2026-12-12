// --- Çizim ---
const BLUE='#5ad1ff',GREY='rgba(170,175,190,',INK='#1a1430',ROCK='#05070c',FONT='13px Nunito,system-ui';let TM=0,BUB=[];
const rnd=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
// Palet (referans: cenote ve derin kireçtaşı mağara fotoğrafları). Derinliğe göre durak noktaları [m, [r,g,b]].
// Su: girişte cenote turkuazı → mavi → derinde lacivert-siyah.
const DCOL=[[0,[40,200,196]],[12,[26,156,186]],[30,[22,100,164]],[60,[13,52,116]],[100,[8,24,64]],[130,[5,11,32]]];
// Kaya duvarı: sığda ışık alan yosunlu yeşil-sarı → soluk gri-mavi kireçtaşı → derinde koyu gri.
const RCOL=[[0,[122,150,62]],[12,[108,140,104]],[28,[150,168,178]],[70,[126,140,156]],[130,[84,94,110]]];
// Zemin (yan kesit): sığda yosunlu kum → bej-gri kum.
const SCOL=[[0,[140,150,84]],[20,[190,182,160]],[60,[160,154,138]],[130,[98,96,90]]];
const ICE=[150,214,236],ICER=[214,234,242];
function stop(T,z,cold,mix,ice){let i=0;while(i<T.length-2&&z>T[i+1][0])i++;const [z0,a]=T[i],[z1,b]=T[i+1],f=Math.max(0,Math.min(1,(z-z0)/(z1-z0)));
  let c=a.map((v,j)=>v+(b[j]-v)*f);if(cold)c=c.map((v,j)=>v+(ice[j]-v)*mix);return`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`}
const dcol=(z,cold)=>stop(DCOL,z,cold,.42,ICE),rcol=(z,cold)=>stop(RCOL,z,cold,.55,ICER),scol=(z,cold)=>stop(SCOL,z,cold,.5,ICER);
const RB=1.8; // kaya bandının kalınlığı (m): fenerle aydınlanan duvar
function band(c,e,f,x0,y0,x1,y1){const gr=c.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,f(e.A[2],e.cold));gr.addColorStop(1,f(e.B[2],e.cold));return gr}
// tünel boyunca A'dan B'ye derinlik gradyanı (x0,y0 → x1,y1 ekran)
function wgrad(c,e,x0,y0,x1,y1){const gr=c.createLinearGradient(x0,y0,x1,y1);
  gr.addColorStop(0,dcol(e.A[2],e.cold));gr.addColorStop(1,dcol(e.B[2],e.cold));return gr}
const wcol=e=>dcol((e.A[2]+e.B[2])/2,e.cold);
const wall=e=>e.cold?'#d6f6ff':BLUE;
function rock(){g.fillStyle=ROCK;g.fillRect(0,0,W,H)}
// --- Kaya dokusu ---
// Bir kez üretilen, kenarları birbirine uyan 512 px dokular (dünyaya sabit kayar). 0: kireçtaşı duvar (lekeler, katman çizgileri,
// akıntı oyukları/scallop, çatlaklar, tane). 1: taban (tortu lekeleri, çakıl, ince tane). Renk alttaki derinlik gradyanından gelir.
const TEX=512,TEXC=[null,null];
function makeTex(kind){const cv=document.createElement('canvas');cv.width=cv.height=TEX;const c=cv.getContext('2d');
  let sd=kind?99991:12345;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const wrap=(f)=>{for(const dx of [-TEX,0,TEX])for(const dy of [-TEX,0,TEX]){c.save();c.translate(dx,dy);f();c.restore()}};
  const blot=(x,y,r,col)=>wrap(()=>{const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,7);c.fill()});
  if(!kind){
    for(let i=0;i<60;i++)blot(R()*TEX,R()*TEX,25+R()*80,R()<.55?'rgba(0,0,0,.26)':'rgba(255,255,255,.13)');
    for(let i=0;i<5;i++){const y0=R()*TEX,am=4+R()*8,ph=R()*7,fr=1+Math.floor(R()*3); // katman (strata) çizgileri
      wrap(()=>{c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=2;c.beginPath();for(let x=0;x<=TEX;x+=8)c.lineTo(x,y0+Math.sin(x/TEX*Math.PI*2*fr+ph)*am);c.stroke();
        c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=1.5;c.beginPath();for(let x=0;x<=TEX;x+=8)c.lineTo(x,y0+3+Math.sin(x/TEX*Math.PI*2*fr+ph)*am);c.stroke()})}
    for(let i=0;i<120;i++){const x=R()*TEX,y=R()*TEX,r=6+R()*12,an=R()*.8-.4; // scallop: suyun oyduğu kaşık biçimli çukurlar
      wrap(()=>{c.save();c.translate(x,y);c.rotate(an);c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(0,0,r,r*.62,0,0,7);c.fill();
        c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=1.4;c.beginPath();c.ellipse(0,0,r,r*.62,0,.15,Math.PI-.15);c.stroke();c.restore()})}
    for(let i=0;i<16;i++){let x=R()*TEX,y=R()*TEX,an=R()*7;const pts=[[x,y]];for(let j=0;j<8;j++){an+=(R()-.5)*1.3;const l=8+R()*18;x+=Math.cos(an)*l;y+=Math.sin(an)*l;pts.push([x,y])}
      wrap(()=>{for(const [col,o,w] of [['rgba(255,255,255,.12)',1.5,1.2],['rgba(0,0,0,.42)',0,1.6]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(const [px,py] of pts)c.lineTo(px+o,py+o);c.stroke()}})}
    for(let i=0;i<4000;i++){c.fillStyle=R()<.5?'rgba(0,0,0,.16)':'rgba(255,255,255,.1)';const z=1+R()*1.6;c.fillRect(R()*TEX,R()*TEX,z,z)}}
  else{
    for(let i=0;i<50;i++)blot(R()*TEX,R()*TEX,30+R()*90,R()<.5?'rgba(0,0,0,.2)':'rgba(255,240,210,.1)');
    for(let i=0;i<70;i++){const x=R()*TEX,y=R()*TEX,rx=2+R()*6,ry=rx*(.6+R()*.3),an=R()*3; // çakıl: gölge + açık üst
      wrap(()=>{c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x+1.5,y+2,rx,ry,an,0,7);c.fill();c.fillStyle='rgba(255,250,235,.16)';c.beginPath();c.ellipse(x,y,rx,ry,an,0,7);c.fill()})}
    for(let i=0;i<5000;i++){c.fillStyle=R()<.5?'rgba(0,0,0,.14)':'rgba(255,245,220,.09)';c.fillRect(R()*TEX,R()*TEX,1.3,1.3)}}
  return cv}
function texFill(c,kind,ox,oy,al){const pt=c.createPattern(TEXC[kind]||(TEXC[kind]=makeTex(kind)),'repeat');
  pt.setTransform(new DOMMatrix([1,0,0,1,Math.round(ox),Math.round(oy)]));c.globalAlpha=al;c.fillStyle=pt;c.fillRect(0,0,W,H);c.globalAlpha=1}
// Duvar pürüzü (m, + dışa doğru): iki ölçekli yumuşak gürültü. sg: duvar (üstten ±1, yandan ±2). Tünel uçlarında 0: kavşaklar düzgün birleşir.
function wob(e,t,sg){const sm=(sc,sd)=>{const a=t/sc,i=Math.floor(a),f=a-i,u=f*f*(3-2*f);return rnd(e.i*13+sd,i)*(1-u)+rnd(e.i*13+sd,i+1)*u-.5};
  const amp=Math.min(.55,.12*e.r+.12),end=Math.min(1,Math.min(t,e.len-t)/1.5);return (sm(2.6,sg*5)*1.5+sm(.8,sg*7+3)*.5)*amp*end}
// Üstten görünümde pürüzlü tünel çokgeni (ext: duvardan dışa ek, wk: pürüz çarpanı) ve iki uçta düğüm dairesi
function tubeTop(c,e,X,Y,ext,wk){const n=Math.max(2,Math.ceil(e.len/.5)),nx=-e.uy,ny=e.ux,P=(t,sg)=>{const o=(e.r+ext+wob(e,t,sg)*wk)*sg;return [X(e.A[0]+e.ux*t+nx*o),Y(e.A[1]+e.uy*t+ny*o)]};
  c.beginPath();for(let i=0;i<=n;i++)c.lineTo(...P(e.len*i/n,1));for(let i=n;i>=0;i--)c.lineTo(...P(e.len*i/n,-1));c.closePath();c.fill();
  const r=(e.r+ext)*30;for(const N of [e.A,e.B]){c.beginPath();c.arc(X(N[0]),Y(N[1]),r,0,7);c.fill()}}
// ekranda mı (m: kenar payı, px)
const onScr=(e,X,Y,m)=>Math.max(X(e.A[0]),X(e.B[0]))>-m&&Math.min(X(e.A[0]),X(e.B[0]))<W+m&&Math.max(Y(e.A[1]),Y(e.B[1]))>-m&&Math.min(Y(e.A[1]),Y(e.B[1]))<H+m;
// Yandan görünümde tavan (sg -1) ve taban (sg +1) derinliği
const wallZ=(q,t,sg)=>zc(q,t)+sg*(q.r+wob(q,t,sg*2));
// Girişe yakınken gün ışığı: 0 (mağara içi) .. 1 (giriş ağzı)
const daylight=()=>Math.max(0,1-Math.hypot(p.x,p.y)/14);
// Fenerin dairesel ışığı: merkez dalgıcın biraz önünde (bakış yönünde LR*LAMP_F), R*.75'e kadar tam, R*1.3'te karanlık.
// ex: karartılmayacak dış ortamı (kara, gökyüzü, giriş havuzu) yola ekler (evenodd ile kırpılır).
const LAMP_F=.25;
function lampC(k,dx,dy){const R=LR()*k*LAMP_F,l=Math.hypot(dx,dy)||1;return [W/2+dx/l*R,H/2+dy/l*R]}
// yumuşak düşüş (smoothstep): [konum, ışık]
const EASE=[[0,1],[.2,.9],[.4,.68],[.6,.38],[.8,.12],[1,0]];
function lamp(k,lc,ex){const R=LR()*k,[cx,cy]=lc,gr=g.createRadialGradient(cx,cy,R*.7,cx,cy,R*1.4);g.save();
  if(ex){g.beginPath();g.rect(0,0,W,H);ex();g.clip('evenodd')}
  const dk=Math.min(.95,.8*(1-daylight())+.15*Math.min(1,depth()/80));for(const [t,v] of EASE)gr.addColorStop(t,'rgba(2,4,10,'+dk*(1-v)+')');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const gl=g.createRadialGradient(cx,cy,0,cx,cy,R);gl.addColorStop(0,'rgba(190,235,255,.16)');gl.addColorStop(1,'rgba(190,235,255,0)');
  g.globalCompositeOperation='lighter';g.fillStyle=gl;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';silt(k);g.restore()}
// Görüş maskesi: hiç görülmemiş yer simsiyah (game.js see()). Görülen parçalar (bellek) kaya bandıyla birlikte açılır;
// fenerin şu an ulaştığı yer, fener ışığıyla aynı dairesel geçişle açılır (fogLit). Giriş çevresi gün ışığıyla açık.
// Maske lamp()'tan önce çizilir: görülen ama ışıksız yer loş kalır.
function fogBegin(){mg.globalCompositeOperation='source-over';mg.clearRect(0,0,W,H);mg.fillStyle=ROCK;mg.fillRect(0,0,W,H);mg.globalCompositeOperation='destination-out';mg.fillStyle=mg.strokeStyle='#000'}
const FOG_F=2; // bellekteki yerin ucu: 2 m'de karanlığa yumuşak geçiş
function fogEdge(c,[x0,y0],[x1,y1],lw){const gr=c.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');
  c.strokeStyle=gr;c.lineWidth=lw;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle='#000'}
// kavşak/uç dairesi: ışık düğümü geçtikçe yavaşça belirir (n: düğümden itibaren görülen uzunluk)
function fogNode(c,x,y,w,n){c.globalAlpha=Math.min(1,n/FOG_F);c.beginPath();c.arc(x,y,w,0,7);c.fill();c.globalAlpha=1}
// fenerin şu an aydınlattığı aralıklar, dairesel geçişle kırpılıp maskeden çıkarılır
function fogLit(runs,lc,k){const R=LR()*k;tg.globalCompositeOperation='source-over';tg.clearRect(0,0,W,H);tg.fillStyle=tg.strokeStyle='#000';runs(tg);
  tg.globalCompositeOperation='destination-in';const gr=tg.createRadialGradient(lc[0],lc[1],R*.7,lc[0],lc[1],R*1.45);for(const [t,v] of EASE)gr.addColorStop(t,'rgba(0,0,0,'+v+')');
  tg.fillStyle=gr;tg.fillRect(0,0,W,H);tg.globalCompositeOperation='source-over';mg.drawImage(TC,0,0)}
function runsTop(c,key,X,Y,k,soft){c.lineCap='butt';
  for(const e of E){const v=e[key];if(!v)continue;const w=(e.r+RB+.6)*k+4,P=t=>[X(e.A[0]+e.ux*t),Y(e.A[1]+e.uy*t)];
    for(const [a,b] of v){c.lineWidth=w*2;c.beginPath();c.moveTo(...P(a));c.lineTo(...P(b));c.stroke();
      if(a<=0)fogNode(c,X(e.A[0]),Y(e.A[1]),w,soft?b:9);else if(soft)fogEdge(c,P(a),P(a-FOG_F),w*2);
      if(b>=e.len-.01)fogNode(c,X(e.B[0]),Y(e.B[1]),w,soft?e.len-a:9);else if(soft)fogEdge(c,P(b),P(b+FOG_F),w*2)}}}
function runsSide(c,key,list,X,Y,k,soft){
  for(const q of list){const v=q[key];if(!v)continue;const h=q.r+RB+.6;
    for(const [a,b] of v){const za=zc(q,a),zb=zc(q,b);
      c.beginPath();c.moveTo(X(q.s0+a),Y(za-h)-4);c.lineTo(X(q.s0+b),Y(zb-h)-4);c.lineTo(X(q.s0+b),Y(zb+h)+4);c.lineTo(X(q.s0+a),Y(za+h)+4);c.fill();
      if(a>0&&soft)fogEdge(c,[X(q.s0+a),Y(za)],[X(q.s0+a-FOG_F),Y(za)],(h*2)*k+8);
      if(b>=q.len-.01)fogNode(c,X(q.s0+q.len),Y(q.B[2]),h*k+4,soft?q.len-a:9);else if(soft)fogEdge(c,[X(q.s0+b),Y(zb)],[X(q.s0+b+FOG_F),Y(zb)],(h*2)*k+8)}}}
function fogTop(X,Y,k,lc){if(S.scr!=='dive')return;fogBegin();runsTop(mg,'kv',X,Y,k,1);fogLit(c=>runsTop(c,'cl',X,Y,k,0),lc,k);
  const R=14*k,dg=mg.createRadialGradient(X(0),Y(0),R*.5,X(0),Y(0),R);dg.addColorStop(0,'#000');dg.addColorStop(1,'rgba(0,0,0,0)');
  mg.fillStyle=dg;mg.fillRect(0,0,W,H);g.drawImage(MC,0,0)}
function fogSide(list,X,Y,k,zb0,lc){if(S.scr!=='dive')return;fogBegin();runsSide(mg,'kv',list,X,Y,k,1);fogLit(c=>runsSide(c,'cl',list,X,Y,k,0),lc,k);
  if(Y(-1.2)>0){mg.fillRect(0,0,W,Y(GL)+10);const x1=X(14),gr=mg.createLinearGradient(X(7),0,x1,0);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');
    mg.fillStyle=gr;mg.fillRect(0,0,Math.max(0,x1),Y(zb0+2))}
  g.drawImage(MC,0,0)}
// Silt ve çamurlu su: kahverengi örtü; silt yoğunlaştıkça fenerin ışığında asılı parçacıklar
function silt(k){const m=S.train?0:CAVE.mud||0,s=S.sk||0,a=Math.min(.92,m+Math.sqrt(s)*.9);if(a<=0)return;
  g.fillStyle='rgba(88,62,34,'+a+')';g.fillRect(0,0,W,H);
  const n=Math.round(40+520*s+80*m),R=Math.max(W,H)*.6;
  for(let i=0;i<n;i++){const r1=(Math.sin(i*12.9898)*43758.5453)%1,r2=(Math.sin(i*78.233)*12345.678)%1,r3=(Math.sin(i*3.7)*9876.5)%1;
    const ang=Math.abs(r1)*7,dist=Math.abs(r2)*R,x=W/2+Math.cos(ang+TM*.05)*dist+Math.sin(TM*.7+i)*6,y=H/2+Math.sin(ang+TM*.05)*dist+((TM*(4+Math.abs(r3)*8)+i*37)%60-30);
    const lit=Math.max(0,1-dist/(LR()*k*1.4));
    const z=1.5+Math.abs(r3)*3;g.fillStyle='rgba(215,178,125,'+(.2+.7*lit)*(.4+.6*Math.max(s,m))+')';g.fillRect(x,y,z,z)}}
function label(s,x,y,c){g.font=FONT;const w=g.measureText(s).width+16;
  g.beginPath();g.roundRect(x-w/2,y-12,w,24,12);g.fillStyle='rgba(10,24,52,.92)';g.fill();g.strokeStyle=c||'#2f6fb0';g.lineWidth=2;g.stroke();
  g.fillStyle='#eaf6ff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+1)}
function shape(fill,f){g.beginPath();f();g.fillStyle=fill;g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke()}
function cap2(x,y,w,h,c){shape(c,()=>g.roundRect(x,y,w,h,Math.min(w,h)/2))}
// düz dipli tüp (11 L tek, stage, sidemount): vana +x ucunda yuvarlak, dip (-x) düz
function cap2f(x,y,w,h,c){const r=Math.min(w,h)/2;shape(c,()=>g.roundRect(x,y,w,h,[1.5,r,r,1.5]))}
function icon(it,x,y){if(it.resc||it.fn)return;const t=it.ty;if(it.photo){if(it.got)g.globalAlpha=.5}else y+=Math.sin(TM*2+x*.05)*2;
  if(t==='species'){g.strokeStyle='rgba(180,240,255,'+(.4+.3*Math.sin(TM*3+x))+')';g.lineWidth=2;g.beginPath();g.arc(x,y,14,0,7);g.stroke();
    shape('#eef6ff',()=>{g.moveTo(x-5,y);g.lineTo(x-12,y-5);g.lineTo(x-12,y+5);g.closePath()});shape('#eef6ff',()=>g.ellipse(x+1,y,8,4,0,0,7))}
  else if(t==='sample'){const c=it.n.startsWith('Tortu')?'#b08a5a':'#7df0ff';shape('#eef6ff',()=>g.roundRect(x-5,y-11,10,22,4));
    g.fillStyle=c;g.fillRect(x-3,y-1,6,10);shape('#ff6b3d',()=>g.rect(x-6,y-14,12,5))}
  else if(t==='fossil'){shape('#d9c9a3',()=>g.arc(x,y,10,0,7));g.beginPath();g.arc(x+1,y,5,0,5);g.stroke()}
  else if(t==='tablet'){shape('#aeb6c4',()=>g.roundRect(x-11,y-9,22,18,2));g.fillStyle=INK;for(let i=0;i<3;i++)g.fillRect(x-7,y-5+i*5,14,2)}
  else if(t==='paint'){shape('#c98a4a',()=>g.roundRect(x-13,y-10,26,20,4));g.fillStyle='#b5332a';g.beginPath();g.arc(x-3,y+1,4,0,7);g.fill();for(let i=0;i<4;i++)g.fillRect(x-7+i*3,y-7,2,5)}
  else if(t==='mask'){shape('#ffd23f',()=>g.ellipse(x,y,9,11,0,0,7));g.fillStyle=INK;g.fillRect(x-6,y-4,4,3);g.fillRect(x+2,y-4,4,3);g.fillRect(x-3,y+4,6,2)}
  else 
  if(t==='coin'){shape('#ffd23f',()=>g.arc(x,y,7,0,7));g.fillStyle='#fff3b0';g.fillRect(x-2,y-4,2,5)}
  else if(t==='chest'){shape('#9a5530',()=>g.roundRect(x-12,y-8,24,16,3));g.fillStyle='#ffd23f';g.fillRect(x-12,y-3,24,3);g.fillRect(x-2,y-3,4,7)}
  else if(t==='skull'){shape('#f3efe0',()=>g.arc(x,y-2,9,0,7));shape('#f3efe0',()=>g.rect(x-5,y+4,10,6));g.fillStyle=INK;g.fillRect(x-5,y-4,3,4);g.fillRect(x+2,y-4,3,4)}
  else if(t==='reel'){shape('#c9a24a',()=>g.arc(x,y,11,0,7));shape('#8a6a2a',()=>g.arc(x,y,4,0,7));g.strokeStyle='#f3efe0';g.lineWidth=1.5;g.beginPath();g.arc(x,y,7.5,0,7);g.stroke();shape('#5b6478',()=>g.roundRect(x+8,y-14,4,12,2))} // eski hat makarası
  else if(t==='buoy'){shape('#ff5a4d',()=>g.arc(x,y,10,0,7));g.fillStyle='#fff';g.fillRect(x-9,y-2,18,4)}
  else if(t==='gem'){g.strokeStyle='#dfe6f0';g.lineWidth=3;g.beginPath();g.arc(x,y+2,6,0,7);g.stroke();
    shape('#7df0ff',()=>{g.moveTo(x,y-10);g.lineTo(x+5,y-5);g.lineTo(x,y);g.lineTo(x-5,y-5);g.closePath()})}
  else{const c=t==='amph'?'#e0773c':'#c9953f';shape(c,()=>g.ellipse(x,y+2,7,10,0,0,7));shape(c,()=>g.rect(x-3,y-13,6,6))}
  if(!it.goal&&!it.got){g.fillStyle='rgba(255,255,255,'+(.5+.5*Math.sin(TM*5+x))+')';g.fillRect(x+11,y-14,2,6);g.fillRect(x+9,y-12,6,2)}
  g.globalAlpha=1}
const FC=['#ff8a5c','#ffd23f','#9be564','#ff6fa3'];
function fish(x,y,ang,dir,col){g.save();g.translate(x,y);g.rotate(ang);g.scale(dir,1);
  shape(col,()=>{g.moveTo(-6,0);g.lineTo(-13,-5);g.lineTo(-13,5);g.closePath()});shape(col,()=>g.ellipse(0,0,8,4.5,0,0,7));
  g.fillStyle=INK;g.fillRect(3,-2,2,2);g.restore()}
function fishes(cb){for(const e of E){if(!e.seen)continue;const n=Math.floor(e.len/10);
  const zm=(e.A[2]+e.B[2])/2,keep=e.cold?.35:zm>90?0:zm>60?.3:zm>40?.6:1;
  for(let j=0;j<n;j++){if(rnd(j,e.i+40)>keep)continue;const u=((rnd(e.i,j)*2+TM*.5/e.len*(1+rnd(j,e.i)))%2+2)%2,t=(u<1?u:2-u)*e.len,
    off=(rnd(j+3,e.i)-.5)*e.r*1.1+Math.sin(TM*2+j)*.15;
    if(Math.hypot(e.A[0]+e.ux*t-p.x,e.A[1]+e.uy*t-p.y)<LR()*1.1)cb(e,t,off,u<1?1:-1,FC[(e.i+j)%4])}}}
// --- Dalgıç ---
// Sağa bakar, merkez gövdede. Mağara trimi: yatay gövde, dizler bükük, paletler yukarıda; hareket ederken kurbağa vuruşu.
// Fener sol elde (huzme oradan çıkar), sağ elde eldeki eşya (kamera / makara / DPV). Tüpler, stage, elbise ve başlık ekipmandan.
const SUITC={w3s:'#3a4f66',w5:'#34465a',semi:'#2e3c4e',dry:'#22252b'},SUITA={w3s:'#7df0ff',w5:'#ffd23f',semi:'#ff6b3d',dry:'#e2312a'},SKIN='#f0c098';
const LAMP_TOP=[44,-8],LAMP_SIDE=[44,5]; // fener başı (huzmenin çıktığı yer)
function limb(x0,y0,x1,y1,w,c){g.lineCap='round';g.strokeStyle=INK;g.lineWidth=w+4;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
function fin(x,y,an,sp,c,L){g.save();g.translate(x,y);g.rotate(an);if(L!=null)g.scale(L,1);
  shape(c,()=>{g.moveTo(0,-3);g.lineTo(-20,-6-sp);g.quadraticCurveTo(-24,0,-20,6+sp);g.lineTo(0,3);g.closePath()});
  g.strokeStyle='rgba(26,20,48,.5)';g.lineWidth=1.2;g.beginPath();g.moveTo(-4,0);g.lineTo(-19,0);g.stroke();g.restore()}
// --- Bacak pozları: GUE vuruşları (game.js S.kick). Her bacak: s yana açıklık (0 kapalı, 1 açık), e uzanma (0 diz ~90° bükük, 1 uzun),
// fo paletin dışa dönüşü (0 geriye, ~1,3 yana), fl bacağın yukarı/aşağı açısı (flutter). Duruşta frog pozisyonu: dizler bükük, paletler yukarıda ve yatay.
// frog: toparla (paletler dışa) → it (paletler geriye ve birleşir) → süzül. back: bacakları uzat → paletleri yana çevir → dizleri çekerek geri it.
// heli: tek palet bilekten süpürür (yerinde dönüş). flutter: bacaklar sırayla yukarı/aşağı. dpv: bacaklar uzun ve sabit.
const KF={frog:[[0,.3,.2,.15],[.22,.9,.1,.95],[.45,.12,.75,.08],[.8,.12,.6,.08],[1,.3,.2,.15]],
  back:[[0,.3,.2,.2],[.3,.35,.85,.2],[.45,.4,.85,1.3],[.82,.32,.1,1.2],[1,.3,.2,.2]]},KPER={frog:1.5,back:1.6,heli:.42,flutter:.55};
function kf(tab,u){for(let i=1;i<tab.length;i++)if(u<=tab[i][0]){const a=tab[i-1],b=tab[i],k=(u-a[0])/(b[0]-a[0]),q=k*k*(3-2*k);return [1,2,3].map(j=>a[j]+(b[j]-a[j])*q)}return tab[0].slice(1)}
const LEG={t:null,l:[{s:.3,e:.2,fo:.15,fl:0},{s:.3,e:.2,fo:.15,fl:0}]};
function legPose(){const m=S.scr==='dive'?S.kick||'':'',u=m&&KPER[m]?(TM/KPER[m])%1:0,rest={s:.3,e:.2,fo:.15,fl:0};
  const tg=[0,1].map(i=>{
    if(m==='frog'||m==='back'){const [s,e,fo]=kf(KF[m],u);return {s,e,fo,fl:0}}
    if(m==='heli')return i===(S.tn>0?0:1)?{s:.4+.15*Math.sin(u*6.283),e:.25,fo:.15+.75*(.5+.5*Math.sin(u*6.283)),fl:0}:rest;
    if(m==='flutter'){const a=u*6.283+i*Math.PI;return {s:.08,e:.82+.14*Math.cos(a),fo:0,fl:.24*Math.sin(a)}}
    if(m==='dpv')return {s:.06,e:1,fo:0,fl:0};
    return rest});
  const dt=LEG.t==null?1:Math.max(0,Math.min(.1,TM-LEG.t));LEG.t=TM;const k=dt>=1?1:1-Math.exp(-dt*(m==='flutter'?30:16));
  LEG.l.forEach((P,i)=>{for(const q in P)P[q]+=(tg[i][q]-P[q])*k});return LEG.l}
// Yandan bacak: kalça (hx,hy) → diz → bilek, palet açısı ve boyu
function legSide(hx,hy,P){const th=P.fl+.05,ph=(1-P.e)*1.6,kx=hx-14*Math.cos(th),ky=hy+14*Math.sin(th),
  ax=kx-13*Math.cos(th-ph),ay=ky+13*Math.sin(th-ph);return {kx,ky,ax,ay,fa:.12+.25*P.s-.1*P.e-1.1*P.fl,L:.45+.55*Math.cos(Math.min(P.fo,1.4))}}
// DPV (Suex XJoy 7'yi andırır, beyaz, kapalı pervane): x arka (pervane kafesi) ucu, burun +x yönünde, ~32x14
function dpvMini(x,y){shape('#2a2f3a',()=>g.roundRect(x,y-7,6,14,2));
  g.strokeStyle='#5b6478';g.lineWidth=1;g.beginPath();for(const dy of [-3,0,3]){g.moveTo(x+1,y+dy);g.lineTo(x+5,y+dy)}g.stroke();
  shape('#f4f6fa',()=>g.roundRect(x+5,y-6,27,12,[2,6,6,2]));g.fillStyle='#e2312a';g.fillRect(x+19,y-6,2,12);
  g.fillStyle='rgba(26,20,48,.18)';g.fillRect(x+7,y+2,22,3)}
function heldItem(it,x,y){
  if(it==='dpv'){g.save();g.translate(x-2,y+3);g.scale(.7,.7);dpvMini(0,0);g.restore();return}
  if(it==='bag1'||it==='bag2'){shape(it==='bag2'?'#ff8a3d':'#ffd23f',()=>g.ellipse(x+3,y+8,it==='bag2'?7:6,it==='bag2'?9:8,0,0,7));return}
  if(it==='cam'){shape('#2a2f3a',()=>g.roundRect(x-2,y-7,14,12,3));shape('#9fd8ff',()=>g.arc(x+12,y-1,4,0,7));
    g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(x+4,y-7);g.lineTo(x+4,y-13);g.stroke();shape('#f4f1e6',()=>g.roundRect(x+1,y-17,7,5,2))}
  else if(it==='reel'){shape('#ff8a3d',()=>g.arc(x+4,y,7,0,7));shape('#f4f1e6',()=>g.arc(x+4,y,3,0,7));
    g.strokeStyle='#f4f1e6';g.lineWidth=1.2;g.beginPath();g.moveTo(x+4,y+7);g.lineTo(x-30,y+12);g.stroke()}}
function diver(top){const a=A(),LP=legPose(),
  nst=nStage(a),suit=SUITC[a.suit]||'#3a7bd5',limbC=a.suit==='w3s'||!a.suit?SKIN:suit,legC=a.suit&&a.suit!=='w3s'?suit:SKIN,
  finC=a.fins==='f1'?'#4a5670':'#ffd23f',acc=SUITA[a.suit],finS=a.fins==='f1'?2:0,hand=S.scr==='dive'?S.hand:(typeof handSlots==='function'?handSlots()[0]:null),dpv=dpvOn();
  if(top){
    // bacaklar: vuruşa göre (legPose); flutter'da yukarı inen palet üstten kısa görünür
    [-1,1].forEach((sg,i)=>{const P=LP[i],kx=-32-3*P.e,ky=sg*(8+4*P.s),ax=-40-9*P.e+12*P.fl,ay=sg*(6+13*P.s);
      limb(-18,sg*5,kx,ky,9,suit);limb(kx,ky,ax,ay,7,legC);fin(ax,ay,-sg*P.fo,finS,finC,Math.max(.35,.85-1.6*P.fl))})
    if(isSM(a))for(const sg of [-1,1])cap2f(-18,sg*14-4,34,8,'#b8c4d0');
    for(let i=0;i<nst;i++)cap2f(-6,[-23,17,-30][i]-3,26,7,'#6fdc8c');
    shape(suit,()=>g.ellipse(-4,0,22,13,0,0,7)); // gövde
    g.fillStyle='#2a2f3a';g.beginPath();g.ellipse(-6,0,16,11,0,0,7);g.fill(); // kanat (BCD)
    if(a.tank==='single')cap2f(-20,-4.5,30,9,'#b8c4d0');
    if(a.tank==='s15')cap2(-22,-5.5,34,11,'#b8c4d0');
    if(a.tank==='twin'){cap2(-20,-9,30,8,'#b8c4d0');cap2(-20,1,30,8,'#b8c4d0');g.fillStyle=INK;g.fillRect(8,-3,4,6)}
    if(a.tank==='ccr'){for(const sg of [-1,1])shape('#b8c4d0',()=>g.roundRect(-18,sg*8-2.5,20,5,[2.5,1,1,2.5])); // O2 ve diluent, vanalar ayak tarafında
      shape('#3a404c',()=>g.roundRect(-20,-5,24,10,3));shape('#23272e',()=>g.roundRect(2,-6,7,12,2)); // kanister ve kafa
      g.strokeStyle='#23272e';g.lineWidth=3;for(const sg of [-1,1]){g.beginPath();g.moveTo(8,sg*4);g.quadraticCurveTo(14,sg*9,26,sg*1.5);g.stroke()}}
    if(a.light==='l2')cap2(-24,8,14,7,'#2a2f3a'); // kanister
    if(a.tank==='cmccr'){g.strokeStyle='#23272e';g.lineWidth=3;g.beginPath();g.moveTo(10,4);g.quadraticCurveTo(18,7,26,1);g.stroke()} // göğüsten ağızlığa hortum
    if(acc){g.fillStyle=acc;g.fillRect(11,-10,3,20)} // elbisenin omuz şeridi
    // kollar: sol el fener, sağ el eşya (DPV'de iki el kola)
    const lh=dpv?[38,-4]:[40,-8],rh=dpv?[38,4]:[34,9];
    for(const [h,sg] of [[lh,-1],[rh,1]]){const ex=22,ey=sg*16;limb(8,sg*10,ex,ey,7,limbC);limb(ex,ey,h[0]-4,h[1],6,limbC)}
    if(dpv)dpvMini(34,0);
    else{shape('#3a4250',()=>g.roundRect(lh[0]-6,lh[1]-3,10,6,2));g.fillStyle='#fff7c8';g.fillRect(lh[0]+3,lh[1]-3,2,6);heldItem(hand,rh[0],rh[1])}
    // baş: başlık ya da saç, maske kayışı, maske camı
    shape(a.hood?'#1d2530':'#5a3a24',()=>g.arc(18,0,8,0,7));
    g.strokeStyle='#2a2f3a';g.lineWidth=2.5;g.beginPath();g.arc(18,0,8,-1.2,1.2,true);g.stroke();
    shape('#7df0ff',()=>g.roundRect(24,-6,5,12,2))}
  else{
    // uzak bacak (koyu), tüpler, gövde, yakın bacak; pozlar legPose'tan (frog duruşunda paletler yukarıda ve yatay)
    const nl=legSide(-22,2,LP[1]),fl=legSide(-19,1,LP[0]);
    g.globalAlpha=.75;limb(-19,1,fl.kx,fl.ky,8,suit);limb(fl.kx,fl.ky,fl.ax,fl.ay,6,legC);fin(fl.ax,fl.ay,fl.fa+.08,finS,finC,fl.L);g.globalAlpha=1;
    if(a.tank==='single')cap2f(-22,-19,36,10,'#b8c4d0');
    if(a.tank==='s15')cap2(-24,-21,40,12,'#b8c4d0');
    if(a.tank==='twin'){cap2(-22,-22,36,9,'#b8c4d0');cap2(-19,-16,36,8,'#9aa8b6')}
    if(a.tank==='ccr'){shape('#b8c4d0',()=>g.roundRect(-21,-16,22,6,[3,1,1,3])); // yan tüp, vanası ayak tarafında
      shape('#3a404c',()=>g.roundRect(-18,-23,24,10,3));shape('#23272e',()=>g.roundRect(4,-24,8,11,3)); // kanister ve kafa
      g.strokeStyle='#23272e';g.lineWidth=3.5;g.beginPath();g.moveTo(10,-20);g.quadraticCurveTo(26,-22,34,-3);g.stroke()} // solunum hortumu
    shape('#2a2f3a',()=>g.roundRect(-24,-12,38,8,4)); // kanat (BCD)
    shape(suit,()=>g.roundRect(-26,-9,48,19,9)); // gövde
    if(acc){g.fillStyle=acc;g.fillRect(8,-8,4,14)}
    g.fillStyle='#2a2f3a';g.fillRect(-26,6,48,3); // kemer
    if(a.light==='l2')cap2(-20,7,14,7,'#2a2f3a');
    if(isSM(a))cap2f(-18,4,34,8,'#b8c4d0');
    if(a.tank==='cmccr'){shape('#2b2f36',()=>g.roundRect(-2,7,18,8,3)); // göğüsteki CCR gövdesi
      g.strokeStyle='#23272e';g.lineWidth=3.5;g.beginPath();g.moveTo(15,9);g.quadraticCurveTo(30,8,34,-3);g.stroke()}
    for(let i=0;i<nst;i++)cap2f(-10+i*8,10+i*4,26,7,'#6fdc8c');
    limb(-22,2,nl.kx,nl.ky,9,suit);limb(nl.kx,nl.ky,nl.ax,nl.ay,7,legC);fin(nl.ax,nl.ay,nl.fa,finS,finC,nl.L);
    // baş
    shape(a.hood?'#1d2530':'#5a3a24',()=>g.arc(28,-6,8.5,0,7));
    if(!a.hood){shape(SKIN,()=>g.arc(31,-4,6.5,-.9,2.2))}
    shape('#7df0ff',()=>g.roundRect(31,-11,8,8,2));g.strokeStyle='#2a2f3a';g.lineWidth=2;g.beginPath();g.moveTo(31,-8);g.lineTo(21,-9);g.stroke();
    shape('#2a2f3a',()=>g.roundRect(33,-2,6,5,2)); // regülatör
    // kol: fener ya da DPV
    if(dpv){limb(14,-2,36,4,7,limbC);dpvMini(32,5.5)}
    else{limb(14,-1,27,7,7,limbC);limb(27,7,36,5,6,limbC);shape('#3a4250',()=>g.roundRect(36,2,9,6,2));g.fillStyle='#fff7c8';g.fillRect(44,2,2,6);
      if(hand==='cam'||hand==='reel')heldItem(hand,30,12)}
    if(a.comp){shape(a.comp==='c3'?'#7df0ff':'#2a2f3a',()=>g.roundRect(22,3,6,5,1.5))}}}
// fener huzmesi: fener başından çıkan, ucu dairesel ve solarak biten koni (düz uç bırakmaz)
function cone(c,k,top){const o=dpvOn()?(top?[66,0]:[66,5]):top?LAMP_TOP:LAMP_SIDE,R=LR()*k*1.3,an=.38,
  gr=c.createRadialGradient(o[0],o[1],0,o[0],o[1],R);gr.addColorStop(0,'rgba(255,240,180,.22)');gr.addColorStop(.55,'rgba(255,240,180,.12)');gr.addColorStop(1,'rgba(255,240,180,0)');
  c.fillStyle=gr;c.beginPath();c.moveTo(o[0],o[1]);c.arc(o[0],o[1],R,-an,an);c.closePath();c.fill()}
// --- Suya giriş / sudan çıkış animasyonu (game.js animStep) ---
const ease=v=>v<.5?2*v*v:1-2*(1-v)*(1-v);
// dalgıcın animasyondaki konumu: dx, dy (px), dönüş, ölçek (üstten: yukarıdan düşer/yükselir), saydamlık. pz: yandan gerçek derinlik.
function diverFx(top,pz){const a=S.anim,F={dx:0,dy:0,rot:0,sc:1,al:1};if(!a)return F;const u=Math.min(1,a.t/ANIM_D[a.k]),k=30,sp=ANIM_SP[a.k],up=-Math.PI/2;
  if(a.k==='in'){if(u<sp){const v=u/sp;return top?{...F,sc:1.6-.6*v*v}:{...F,dx:-1.2*k,dy:(-2.2+2.2*v*v-pz)*k,rot:up}}
    const e=ease((u-sp)/(1-sp));return top?F:{...F,dx:-1.2*(1-e)*k,dy:(pz*e-pz)*k,rot:up*(1-e)}}
  if(u<sp){const e=ease(u/sp);return top?{...F,sc:1+.15*e}:{...F,dy:(-.3-pz)*e*k,rot:up*e}}
  const w=(u-sp)/(1-sp);return top?{...F,sc:1.15+.3*w,al:1-w}:{...F,dy:(-.3-2*w-pz)*k,rot:up,al:1-w}}
// su sıçraması: üstten genişleyen halkalar ve damlalar; yandan yüzeyde köpük ve havaya sıçrayan damlalar
function animFx(top,Y,fx){const a=S.anim;if(!a||!a.sp)return;const t=a.t-a.sp;if(t>1.4)return;const f=1-t/1.4;
  if(top){g.strokeStyle='rgba(235,252,255,'+.8*f+')';
    for(let i=0;i<3;i++){const r=28+t*(110+i*45);g.lineWidth=4-i;g.beginPath();g.ellipse(W/2,H/2,r,r*.9,0,0,7);g.stroke()}
    g.fillStyle='rgba(235,252,255,'+f+')';for(let i=0;i<14;i++){const an=i/14*7+rnd(i,3),d=30+t*(140+rnd(i,5)*90);g.beginPath();g.arc(W/2+Math.cos(an)*d,H/2+Math.sin(an)*d,3+rnd(i,7)*3,0,7);g.fill()}
    return}
  const sx=W/2+(a.k==='in'?-.5*30:0),sy=Y(0);
  g.fillStyle='rgba(235,252,255,'+.85*f+')';g.beginPath();g.ellipse(sx,sy,20+t*90,6+t*4,0,0,7);g.fill();
  for(let i=0;i<16;i++){const vx=(rnd(i,1)-.5)*240,vy=-(160+rnd(i,2)*220),x=sx+vx*t,y=sy+vy*t+600*t*t;if(y>sy)continue;
    g.beginPath();g.arc(x,y,2.5+rnd(i,4)*3,0,7);g.fill()}}
// --- Giriş çevresi (yüzey): çimen, yol, ağaçlar ---
const ROAD=[[-60,-10],[-34,-12],[-18,-6],[-8,-2]];
const segD=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L));
  return Math.hypot(a[0]+dx*t-x,a[1]+dy*t-y)};
let TREES=null,TREES_E=null;
function trees(){if(TREES_E===E)return TREES;TREES_E=E;TREES=[];
  for(let i=0;i<120&&TREES.length<30;i++){const r=7+rnd(i,1)*24,a=rnd(i,2)*6.283,x=Math.cos(a)*r,y=Math.sin(a)*r;
    if(E.some(e=>segD(x,y,e.A,e.B)<e.r+3.5))continue;
    if(ROAD.some((q,j)=>j&&segD(x,y,ROAD[j-1],q)<4))continue;
    if(TREES.some(t=>Math.hypot(t.x-x,t.y-y)<3.2))continue;
    TREES.push({x,y,s:1.3+rnd(i,3)*1.1,bush:rnd(i,4)<.3})}
  return TREES}
function tree(x,y,s,bush){const R=s*30;
  if(bush){shape('#3d9a46',()=>{g.arc(x,y,R*.55,0,7)});return}
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+R*.25,y+R*.3,R,R*.85,0,0,7);g.fill();
  shape('#2f7f3a',()=>{g.arc(x,y,R,0,7)});
  g.fillStyle='#4cae55';g.beginPath();g.arc(x-R*.3,y-R*.3,R*.5,0,7);g.fill()}
// yüzey katmanı girişten uzaklaştıkça solar: mağaranın içinden çimen görünmez
const surfA=()=>Math.min(1,Math.max(0,(9-Math.hypot(p.x,p.y))/5)); // 4 m'ye kadar tam, 9 m'de kaybolur
function surfaceTop(X,Y,k){const a=surfA();if(!a)return;g.globalAlpha=a;
  const gr=g.createRadialGradient(X(-4),Y(-2),0,X(-4),Y(-2),34*k);
  gr.addColorStop(0,'#4f9a43');gr.addColorStop(.65,'#3c7a35');gr.addColorStop(1,'rgba(30,60,28,0)');
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  // toprak yol ve park alanı
  g.lineCap='round';g.lineJoin='round';
  for(const [w,c] of [[3.6,'#6b5a44'],[3,'#9c8b6c']]){g.strokeStyle=c;g.lineWidth=w*k;g.beginPath();
    ROAD.forEach((q,j)=>j?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.stroke()}
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;g.setLineDash([14,14]);g.beginPath();
  ROAD.forEach((q,j)=>j?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.stroke();g.setLineDash([]);
  g.globalAlpha=1}
// Giriş havuzu (cenote): tünel katmanlarının üstüne çizilir, böylece tünel uçları havuzu kapatmaz; girişten uzaklaştıkça solar
function poolTop(X,Y,k){const a=surfA();if(!a)return;g.globalAlpha=a;
  g.fillStyle='#8a7a5e';g.beginPath();g.ellipse(X(-1.5),Y(0),5.6*k,4.8*k,0,0,7);g.fill();
  const wg=g.createRadialGradient(X(-1),Y(0),0,X(-1),Y(0),5*k);wg.addColorStop(0,dcol(0));wg.addColorStop(1,dcol(14));
  g.fillStyle=wg;g.beginPath();g.ellipse(X(-1.5),Y(0),5*k,4.2*k,0,0,7);g.fill();
  g.strokeStyle='rgba(230,255,255,.5)';g.lineWidth=2;
  for(let i=0;i<3;i++){const t=(TM*.4+i/3)%1;g.globalAlpha=(1-t)*a;g.beginPath();g.ellipse(X(-1.5),Y(0),(1+t*3.5)*k,(.8+t*3)*k,0,0,7);g.stroke()}
  g.globalAlpha=1}
function treesTop(X,Y,k){const a=surfA();if(!a)return;g.globalAlpha=a;for(const t of trees())tree(X(t.x),Y(t.y),t.s,t.bush);g.globalAlpha=1}
function drawTop(){
  const k=30,X=x=>W/2+(x-p.x)*k,Y=y=>H/2+(y-p.y)*k,lc=lampC(k,p.hx,p.hy);rock();
  og.globalCompositeOperation='source-over';og.clearRect(0,0,W,H);withCtx(og,()=>surfaceTop(X,Y,k)); // kara ayrı katmanda: fener karartması onu örtmez
  rg.globalCompositeOperation='source-over';rg.clearRect(0,0,W,H);rg.lineCap='round';
  const vis=E.filter(e=>known(e)&&onScr(e,X,Y,(e.r+RB+1)*k)); // kaya bandı yalnız görülen tünellerde
  for(const e of vis){rg.fillStyle=band(rg,e,rcol,X(e.A[0]),Y(e.A[1]),X(e.B[0]),Y(e.B[1]));tubeTop(rg,e,X,Y,RB,1.8)}
  rg.globalCompositeOperation='source-atop';texFill(rg,0,W/2-p.x*k,H/2-p.y*k,1);
  g.drawImage(RC,0,0);
  og.globalCompositeOperation='destination-out';og.drawImage(RC,0,0);og.fillStyle='#000';og.beginPath();og.ellipse(X(-1.5),Y(0),5.6*k,4.8*k,0,0,7);og.fill();og.globalCompositeOperation='source-over';
  lg.globalCompositeOperation='source-over';lg.clearRect(0,0,W,H);
  for(const pass of [0,1])for(const e of vis){const c=pass?lg:g;
    c.fillStyle=pass?wgrad(c,e,X(e.A[0]),Y(e.A[1]),X(e.B[0]),Y(e.B[1])):wall(e);tubeTop(c,e,X,Y,pass?0:.1,1)}
  lg.globalCompositeOperation='source-atop';texFill(lg,1,W/2-p.x*k+211,H/2-p.y*k+97,.9);
  lg.save();lg.translate(W/2,H/2);lg.rotate(Math.atan2(p.hy,p.hx));cone(lg,k,1);lg.restore();g.drawImage(LC,0,0);
  const eg=g.createRadialGradient(X(0),Y(0),0,X(0),Y(0),E[0].r*k*1.5);eg.addColorStop(0,'rgba(150,235,255,.45)');eg.addColorStop(1,'rgba(150,235,255,0)');
  poolTop(X,Y,k);g.fillStyle=eg;g.beginPath();g.arc(X(0),Y(0),E[0].r*k*1.5,0,7);g.fill();
  for(const e of E)if(e.seen&&!ok(e)){const mx=X(e.A[0]+e.ux*1.5),my=Y(e.A[1]+e.uy*1.5),bl=e.r*k+10;
    g.strokeStyle='#ff5a4d';g.lineWidth=6;g.beginPath();g.moveTo(mx-e.uy*bl,my+e.ux*bl);g.lineTo(mx+e.uy*bl,my-e.ux*bl);g.stroke();
    label(LK[e.lock],mx,my-bl-18,'#ff5a4d')}
  fishes((e,t,off,dir,col)=>fish(X(e.A[0]+e.ux*t-e.uy*off),Y(e.A[1]+e.uy*t+e.ux*off),Math.atan2(e.uy,e.ux),dir,col));
  for(const it of items)if((!it.got||it.photo)&&lit(it)){const q=ipos(it);icon(it,X(q[0]),Y(q[1]))}
  rsDrawTop(X,Y,k);
  for(const b of BUB){g.strokeStyle='rgba(220,245,255,'+(1-b.a/2)*.7+')';g.lineWidth=2;g.beginPath();g.arc(X(b.x),Y(b.y),3+b.a*7,0,7);g.stroke()}
  envTop(X,Y,k);phantomsTop(X,Y,k);guideTop(X,Y);fogTop(X,Y,k,lc);
  {const fx=diverFx(1,0);animFx(1,null,fx);g.save();g.globalAlpha=fx.al;g.translate(W/2+shake(),H/2+shake(1));g.rotate(Math.atan2(p.hy,p.hx));g.scale(fx.sc,fx.sc);diver(1);g.restore()}
  lamp(k,lc);g.drawImage(OC,0,0);treesTop(X,Y,k);
  entTop(X,Y,k)}
// Entrance: giriş/çıkışın yapılabildiği bölge (şekli mağara verisinde: CAVE.ent)
const entExt=s=>s.r||Math.max(s.rx||0,s.ry||0,(s.w||0)/2,(s.h||0)/2);
function entTop(X,Y,k){const s=CAVE.ent,ex=atExit()&&S.scr==='dive'&&!S.anim;
  g.save();g.translate(X(0),Y(0));g.rotate(s.a||0);g.beginPath();
  if(s.shape==='ellipse')g.ellipse(0,0,s.rx*k,s.ry*k,0,0,7);else if(s.shape==='rect')g.rect(-s.w/2*k,-s.h/2*k,s.w*k,s.h*k);else g.arc(0,0,s.r*k,0,7);
  g.fillStyle=ex?'rgba(255,210,63,.16)':'rgba(255,210,63,.07)';g.fill();
  g.setLineDash([10,8]);g.lineDashOffset=-TM*12;g.strokeStyle=ex?'#ffd23f':'rgba(255,210,63,.75)';g.lineWidth=3;g.stroke();g.setLineDash([]);g.restore();
  label(ex?'E: yüzeye çık':'Entrance',X(0),Y(0)-entExt(s)*k-18,'#ffd23f')}
// --- Ortam: akıntı, soğuk su, derinlik ---
// Üşüyünce dalgıç titrer
const shake=o=>S.scr==='dive'&&S.heat<50?Math.sin(TM*55+(o?1.7:0))*(50-S.heat)/50*2.5:0;
// Yan kesitte tünel duvarında her 10 m'de bir derinlik çizgisi (yalnız tünelin içinde görünür)
function depthLines(c,Y){c.font="700 11px Nunito,sans-serif";c.textAlign='left';c.textBaseline='bottom';
  for(let z=10;z<=200;z+=10){const y=Y(z);if(y<-10||y>H+10)continue;
    c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1;c.setLineDash([6,10]);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();c.setLineDash([]);
    c.fillStyle='rgba(255,255,255,.35)';for(let x=24;x<W;x+=320)c.fillText(z+' m',x,y-2)}}
// akıntı çizgileri: tünel boyunca girişe doğru (t azalarak) akar
function streaks(e,cb){const n=Math.floor(e.len*1.2*e.flow);
  for(let j=0;j<n;j++){const sp=4+rnd(j,e.i+9)*3,t=((rnd(e.i+5,j)*e.len-TM*sp)%e.len+e.len)%e.len,off=(rnd(j,e.i+3)-.5)*1.6*e.r;cb(t,off,.8+rnd(j,7)*.9)}}
// buz kristalleri: yavaş süzülen küçük yıldızlar
function crystals(e,cb){const n=Math.floor(e.len/1.4);
  for(let j=0;j<n;j++){const t=((rnd(e.i,j+11)*e.len+TM*.25*(rnd(j,1)-.5))%e.len+e.len)%e.len,off=(rnd(j+2,e.i)-.5)*1.7*e.r+Math.sin(TM*.7+j)*.15;cb(t,off,.5+.5*Math.sin(TM*2+j*1.3))}}
function star(x,y,r,a){g.strokeStyle='rgba(235,250,255,'+a+')';g.lineWidth=2.2;g.beginPath();
  for(let i=0;i<3;i++){const an=i*Math.PI/3;g.moveTo(x-Math.cos(an)*r,y-Math.sin(an)*r);g.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r)}g.stroke()}
const near=(x,y)=>Math.hypot(x-p.x,y-p.y)<LR()*1.6+4;
function envTop(X,Y,k){
  for(const e of E){if(!e.seen)continue;const P=(t,o)=>[e.A[0]+e.ux*t-e.uy*o,e.A[1]+e.uy*t+e.ux*o];
    if(e.flow){g.lineCap='round';streaks(e,(t,o,l)=>{const [x,y]=P(t,o);if(!near(x,y))return;
      g.strokeStyle='rgba(220,245,255,'+(.25+.3*e.flow)+')';g.lineWidth=2;g.beginPath();g.moveTo(X(x),Y(y));g.lineTo(X(x+e.ux*l),Y(y+e.uy*l));g.stroke()})}
    if(e.cold){crystals(e,(t,o,a)=>{const [x,y]=P(t,o);if(near(x,y))star(X(x),Y(y),6.5,.4+.4*a)});
      // buz saçağı: duvar boyunca küçük beyaz dişler
      g.fillStyle='rgba(225,248,255,.75)';for(let t=1;t<e.len;t+=1.6)for(const sg of [-1,1]){const [x,y]=P(t,sg*e.r);if(!near(x,y))continue;const h=.25+rnd(t*3,sg+e.i)*.35;
        const [x2,y2]=P(t+.35,sg*(e.r-h)),[x3,y3]=P(t+.7,sg*e.r);g.beginPath();g.moveTo(X(x),Y(y));g.lineTo(X(x2),Y(y2));g.lineTo(X(x3),Y(y3));g.fill()}}}}
function envSide(list,X,Y,k){
  for(const q of list){const Z=t=>zc(q,t);
    if(q.flow){g.lineCap='round';streaks(q,(t,o,l)=>{const s=q.s0+t;
      g.strokeStyle='rgba(220,245,255,'+(.25+.3*q.flow)+')';g.lineWidth=2;const z=Z(t)+o*.9+Math.sin(TM*3+t)*.08;
      g.beginPath();g.moveTo(X(s),Y(z));g.lineTo(X(s+l),Y(z));g.stroke()})}
    if(q.cold)crystals(q,(t,o,a)=>star(X(q.s0+t),Y(Z(t)+o*.9),6.5,.4+.4*a))}}
// Yan kesitte yüzey: gökyüzü, iki yakada çimenli kıyı, havuz, ağaçlar, yol ve dalış aracı
const GL=-1.2,BANK=-18;
function surfaceSide(X,Y,k,zb0){
  const sk=g.createLinearGradient(0,Y(-30),0,Y(GL));sk.addColorStop(0,'#4fb8ff');sk.addColorStop(1,'#d4f3ff');
  g.fillStyle=sk;g.fillRect(0,Y(-60),W,Y(GL)-Y(-60)+1.2*k);
  g.fillStyle='#fff6c8';g.beginPath();g.arc(X(-30),Y(-17),1.6*k,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.85)';
  for(const [cx,cz,s] of [[-40,-15,1],[-12,-19,1.3],[14,-16,.9],[42,-18,1.2],[70,-15,1]]){const x=cx+((TM*.3)%140);
    for(const [dx,dz,r] of [[0,0,1.4],[1.4,.3,1.1],[-1.4,.3,1],[.6,-.7,1]]){g.beginPath();g.arc(X(x-70+dx*s),Y(cz+dz*s),r*s*k,0,7);g.fill()}}
  // havuz suyu ve gün ışığı huzmeleri
  {const pw=g.createLinearGradient(0,Y(0),0,Y(zb0));pw.addColorStop(0,dcol(0));pw.addColorStop(1,dcol(10));g.fillStyle=pw}g.fillRect(X(BANK),Y(0),(.6-BANK+.9)*k,zb0*k);
  g.fillStyle='rgba(255,255,220,.13)';
  for(const x0 of [-12,-8,-4]){g.beginPath();g.moveTo(X(x0),Y(0));g.lineTo(X(x0+1.4),Y(0));g.lineTo(X(x0+3.6),Y(zb0));g.lineTo(X(x0+.8),Y(zb0));g.fill()}
  // kıyılar: toprak + çimen; sağ kıyı mağaranın tavanı
  const soil=g.createLinearGradient(0,Y(GL),0,Y(zb0));soil.addColorStop(0,'#6b4a2b');soil.addColorStop(.35,'#3a2a1c');soil.addColorStop(1,ROCK);
  g.fillStyle=soil;
  g.beginPath();g.moveTo(X(.6),Y(GL));g.lineTo(X(.6)>W?X(.6):W,Y(GL));g.lineTo(W,Y(zb0+2));g.lineTo(X(.6),Y(zb0+2));g.fill();
  g.beginPath();g.moveTo(0,Y(GL));g.lineTo(X(BANK),Y(GL));g.lineTo(X(BANK+4),Y(zb0));g.lineTo(X(BANK+4),Y(zb0+2));g.lineTo(0,Y(zb0+2));g.fill();
  g.fillStyle='#4c9a3f';g.fillRect(X(.6),Y(GL)-6,Math.max(0,W-X(.6)),10);g.fillRect(0,Y(GL)-6,Math.max(0,X(BANK)),10);
  g.strokeStyle='#eaffff';g.lineWidth=3;g.beginPath();g.moveTo(X(BANK+.2),Y(0));g.lineTo(X(.6),Y(0));g.stroke();
  // toprak yol ve dalış aracı
  g.fillStyle='#8f8068';g.fillRect(X(20),Y(GL)-5,60*k,6);
  const vx=X(26),vy=Y(GL)-5;g.save();g.translate(vx,vy);
  shape('#f4f1e8',()=>{g.roundRect(0,-58,130,48,10)});shape('#ff8a3d',()=>{g.rect(0,-34,130,8)});
  shape('#9fd8ff',()=>{g.roundRect(96,-52,26,18,4)});
  for(const wx of [26,104])shape('#2a2a36',()=>{g.arc(wx,-10,11,0,7)});
  g.fillStyle=INK;g.font="700 13px 'Baloo 2',Nunito,sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('DALIŞ',50,-46);g.restore();
  // giriş tabelası
  g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(X(2.4),Y(GL));g.lineTo(X(2.4),Y(GL-2.2));g.stroke();
  shape('#ffd23f',()=>{g.roundRect(X(2.4)-38,Y(GL-2.2)-30,76,26,6)});
  g.fillStyle=INK;g.font="700 13px 'Baloo 2',Nunito,sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('MAĞARA ⇣',X(2.4),Y(GL-2.2)-16);
  // ağaçlar ve çalılar
  for(const [x,s,b] of [[6,1,0],[11,1.3,0],[17,.9,1],[44,1.2,0],[52,1,0],[63,1.4,0],[-21,1.1,0],[-26,1.4,0],[-31,.8,1],[-37,1.2,0],[-47,1.3,0],[-56,1,0]]){
    const tx=X(x),ty=Y(GL);if(tx<-120||tx>W+120)continue;
    if(b){shape('#3d9a46',()=>{g.arc(tx,ty-10,18*s,Math.PI,0)});continue}
    shape('#7a5230',()=>{g.rect(tx-6*s,ty-70*s,12*s,70*s)});
    for(const [dx,dy,r] of [[0,-100,38],[-26,-78,28],[26,-78,28]])shape('#2f7f3a',()=>{g.arc(tx+dx*s,ty+dy*s,r*s,0,7)});
    g.fillStyle='#4cae55';g.beginPath();g.arc(tx-10*s,ty-112*s,14*s,0,7);g.fill()}}
function drawSide(){
  const k=30,list=[];for(let q=p.e;q;q=q.par)list.unshift(q);
  for(let q=next(p.e);q&&known(q);q=next(q))list.push(q);
  let s=0,ps=0;for(const q of list){q.s0=s;if(q===p.e)ps=s+p.t;s+=q.len}
  const pz=zc(p.e,p.t)+p.v,X=x=>W/2+(x-ps)*k,Y=z=>H/2+(z-pz)*k,zb0=E[0].A[2]+E[0].r;
  rock();if(Y(-1.2)>0)surfaceSide(X,Y,k,zb0);
  rg.globalCompositeOperation='source-over';rg.clearRect(0,0,W,H);
  // t boyunca örnekler (pürüzlü tavan/taban için)
  const TS=q=>{const n=Math.max(2,Math.ceil(q.len/.5)),a=[];for(let i=0;i<=n;i++)a.push(q.len*i/n);return a};
  const strip=(c,q,za,zb)=>{const ts=TS(q);c.beginPath();for(const t of ts)c.lineTo(X(q.s0+t),Y(za(t)));for(let i=ts.length-1;i>=0;i--)c.lineTo(X(q.s0+ts[i]),Y(zb(ts[i])));c.closePath();c.fill()};
  for(const q of list){const x0=X(q.s0),x1=X(q.s0+q.len),ct=z=>Math.max(z,-.9); // tavan bandı girişte çimenin altında kalır
    rg.fillStyle=band(rg,q,rcol,x0,0,x1,0);strip(rg,q,t=>ct(wallZ(q,t,-1)-RB-wob(q,t,-4)*.8),t=>wallZ(q,t,-1)+.2);
    rg.fillStyle=band(rg,q,scol,x0,0,x1,0);strip(rg,q,t=>wallZ(q,t,1)-.2,t=>wallZ(q,t,1)+RB*.8+wob(q,t,4)*.8);
    rg.fillStyle=rcol(q.B[2],q.cold);rg.beginPath();rg.arc(x1,Y(q.B[2]),(q.r+RB*.9)*k,-Math.PI/2,Math.PI/2);rg.fill()}
  rg.globalCompositeOperation='source-atop';texFill(rg,0,W/2-ps*k,H/2-pz*k,1);g.drawImage(RC,0,0);
  lg.globalCompositeOperation='source-over';lg.clearRect(0,0,W,H);
  for(const q of list){lg.fillStyle=wgrad(lg,q,X(q.s0),0,X(q.s0+q.len),0);strip(lg,q,t=>wallZ(q,t,-1),t=>wallZ(q,t,1));
    lg.beginPath();lg.arc(X(q.s0+q.len),Y(q.B[2]),q.r*k,0,7);lg.fill()}
  lg.globalCompositeOperation='source-atop';texFill(lg,0,W/2-ps*k*.85+157,H/2-pz*k*.85+61,.45);depthLines(lg,Y);
  const f=(p.hx*p.e.ux+p.hy*p.e.uy)<0?-1:1;lg.save();lg.translate(W/2,H/2);lg.rotate(-(p.pi||0)*f);lg.scale(f,1);cone(lg,k,0);lg.restore();g.drawImage(LC,0,0);
  g.lineWidth=4;g.lineCap='round';
  for(const q of list){g.strokeStyle=wall(q);
    for(const sg of [-1,1]){g.beginPath();for(const t of TS(q))g.lineTo(X(q.s0+t),Y(wallZ(q,t,sg)));g.stroke()}}
  // sarkıt, dikit ve yosunlar
  for(const q of list){const n=Math.floor(q.len/2),m=Math.min(1,q.r/2.6);
    for(let i=1;i<n;i++){const sx=q.s0+i*2;
      for(const sg of [-1,1]){const r=rnd(q.i*5+i,sg);if(r<.45)continue;const zb=wallZ(q,i*2,sg)-sg*.05,h=(.4+r*.8)*m;
        g.beginPath();g.moveTo(X(sx-.35),Y(zb));g.lineTo(X(sx),Y(zb-sg*h));g.lineTo(X(sx+.35),Y(zb));g.fillStyle=rcol(zc(q,i*2),q.cold);g.fill();g.strokeStyle=wall(q);g.lineWidth=3;g.stroke()}
      const r2=rnd(q.i*3+i,7);if(r2>.6&&!q.cold&&zc(q,i*2)<35){ // yosun yalnız sığda (ışık), soğukta yok
        const lean=-q.flow*(.6+.2*Math.sin(TM*6+i));const zf=wallZ(q,i*2+.9,1);g.strokeStyle='#1f8f66';g.lineWidth=3;
        for(let w=0;w<3;w++){const x0=sx+.7+w*.22,hh=(.6+r2*.7-w*.12)*m;g.beginPath();g.moveTo(X(x0),Y(zf));
          g.quadraticCurveTo(X(x0-.2+lean*.4),Y(zf-hh/2),X(x0+Math.sin(TM*2+i+w)*.3*(1-q.flow*.6)+lean),Y(zf-hh*(1-q.flow*.25)));g.stroke()}}}}
  envSide(list,X,Y,k);
  // tünelin ucu: devam ediyorsa açık ve solarak, bitiyorsa kapalı
  const last=list[list.length-1],nx=next(last),se=last.s0+last.len,ze=last.B[2];g.lineCap='butt';
  if(nx){const gr=g.createLinearGradient(X(se),0,X(se+5),0);gr.addColorStop(0,'#222a3c');gr.addColorStop(1,'rgba(34,42,60,0)');
    g.fillStyle=gr;g.fillRect(X(se),Y(ze-nx.r),5*k,nx.r*2*k);
    const g2=g.createLinearGradient(X(se),0,X(se+5),0);g2.addColorStop(0,GREY+'.6)');g2.addColorStop(1,GREY+'0)');g.strokeStyle=g2;g.lineWidth=4;
    for(const sg of [-1,1]){g.beginPath();g.moveTo(X(se),Y(ze+sg*nx.r));g.lineTo(X(se+5),Y(ze+sg*nx.r));g.stroke()}}
  else{g.strokeStyle=wall(last);g.lineWidth=4;g.beginPath();g.arc(X(se),Y(ze),last.r*k,-Math.PI/2,Math.PI/2);g.stroke()}
  fishes((e,t,off,dir,col)=>{if(list.includes(e))fish(X(e.s0+t),Y(zc(e,t)+off),0,dir,col)});
  for(const q of list){
    if(!ok(q)){g.strokeStyle='#ff5a4d';g.lineWidth=6;g.beginPath();g.moveTo(X(q.s0+1),Y(q.A[2]-q.r-.3));g.lineTo(X(q.s0+1),Y(q.A[2]+q.r+.3));g.stroke();
      label(LK[q.lock],X(q.s0+1),Y(q.A[2]-q.r)-48,'#ff5a4d')} // 'Yan kol' etiketiyle çakışmasın diye daha yukarıda
    if(E.some(o=>o.a===q.b&&!list.includes(o)&&o!==nx))label('Yan kol · haritaya geç',X(q.s0+q.len),Y(q.B[2]-q.r)-20,'#ffd23f');
    for(const it of items)if((!it.got||it.photo)&&E[it.e]===q&&lit(it))icon(it,X(q.s0+it.t),Y(zc(q,it.t)+q.r-.45))}
  for(const b of BUB){g.strokeStyle='rgba(220,245,255,'+(1-b.a/2)*.8+')';g.lineWidth=2;g.beginPath();g.arc(X(b.s+Math.sin(b.a*5)*.08),Y(b.z-b.a*.8),2+b.a*2,0,7);g.stroke()}
  if(narc()>.15)for(const q of list){const j=Math.floor(q.len/14);for(let i=0;i<j;i++)if(rnd(q.i+70,i)<.4){const sx=q.s0+i*14+7;
    if(Math.abs(sx-ps)<LR()*1.5&&Math.abs(sx-ps)>2){g.globalAlpha=narc()*(.5+.5*Math.sin(TM+i));label('Yan kol · haritaya geç',X(sx),Y(zc(q,i*14+7)-q.r)-20,'#ffd23f');g.globalAlpha=1}}}
  rsDrawSide(list,X,Y,k);guideSide(list,X,Y);fogSide(list,X,Y,k,zb0,lampC(k,f,0));
  {const fx=diverFx(0,pz);animFx(0,Y,fx);g.save();g.globalAlpha=fx.al;g.translate(W/2+fx.dx+shake(),H/2+fx.dy+shake(1));g.rotate((fx.rot-(p.pi||0))*f);g.scale(f,1);diver(0);g.restore()}
  // dış ortam (gökyüzü, kara, giriş havuzu) karartılmaz
  lamp(k,lampC(k,f,0),Y(-1.2)>0?()=>{g.rect(0,0,W,Y(GL)+4);g.rect(X(BANK),Y(GL)+4,X(1.5)-X(BANK),Y(zb0)-Y(GL)-4)}:null);
  if(Y(-1.2)>0){const r=entExt(CAVE.ent),ex=atExit()&&S.scr==='dive'&&!S.anim;g.setLineDash([10,8]);g.strokeStyle='#ffd23f';g.lineWidth=4;
    g.beginPath();g.moveTo(X(-r),Y(0));g.lineTo(X(r),Y(0));g.stroke();g.setLineDash([]);
    label(ex?'E: yüzeye çık':'Entrance',X(0),Y(-1.2),'#ffd23f')}}
// --- Kılavuz hat (Cave Survey) ---
// Ölçüm yapılırken hat kendiliğinden çekilir: her tünelde ulaşılan en uzak noktaya kadar. Kalıcı kısım e.sv.
// Hat üzerinde 12 m'de bir çıkış oku (girişi gösterir), her kolun başında çıkış makarası (kavşak bağlantısı).
const lineOn=()=>S.train==='survey'||surveyable();
const lineLen=e=>e.rl?Math.min(e.len,e.rl):Math.min( // e.rl: kurtarma hattı (Tayland, arama sonrası)
  e.len,lineOn()?Math.max(e.mx||0,e.sv||0):(e.sv||0));
function reel(x,y){g.fillStyle='#ff8a3d';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.arc(x,y,6,0,7);g.fill();g.stroke();
  g.fillStyle='#f4f1e6';g.beginPath();g.arc(x,y,2.5,0,7);g.fill();g.strokeStyle=INK;g.beginPath();g.moveTo(x+5,y+3);g.lineTo(x+10,y+8);g.stroke()}
function lineArrow(x,y,dx,dy){const l=7,nx=-dy,ny=dx;g.fillStyle='#f4f1e6';g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();
  g.moveTo(x+dx*l,y+dy*l);g.lineTo(x-dx*l+nx*5,y-dy*l+ny*5);g.lineTo(x-dx*l-nx*5,y-dy*l-ny*5);g.closePath();g.fill();g.stroke()}
function guideTop(X,Y){
  for(const e of E){const ll=lineLen(e);if(ll<=0)continue;
    g.strokeStyle='#f4f1e6';g.lineWidth=2;g.beginPath();g.moveTo(X(e.A[0]),Y(e.A[1]));g.lineTo(X(e.A[0]+e.ux*ll),Y(e.A[1]+e.uy*ll));g.stroke();
    for(let t=6;t<ll;t+=12)lineArrow(X(e.A[0]+e.ux*t),Y(e.A[1]+e.uy*t),-e.ux,-e.uy);
    if(e.par||e===E[0])reel(X(e.A[0]+e.ux*1.2),Y(e.A[1]+e.uy*1.2))}}
function guideSide(list,X,Y){
  for(const q of list){const ll=lineLen(q);if(ll<=0)continue;
    g.strokeStyle='#f4f1e6';g.lineWidth=2;g.beginPath();g.moveTo(X(q.s0),Y(q.A[2]));g.lineTo(X(q.s0+ll),Y(zc(q,ll)));g.stroke();
    for(let t=6;t<ll;t+=12){const z0=zc(q,t),dz=(q.B[2]-q.A[2])/q.len,m=Math.hypot(1,dz);lineArrow(X(q.s0+t),Y(z0),-1/m,-dz/m)}
    if(q.par||q===E[0])reel(X(q.s0+1.2),Y(zc(q,1.2)))}}

// --- Narkoz: olmayan çıkışlar ---
// Görülmüş tünellerde, belirli noktalarda sahte yan kollar belirir (içine girilemez). Dalgıç yaklaştıkça kaybolur.
function phantomsTop(X,Y,k){const n=narc();if(!n)return;g.lineCap='butt';
  for(const e of E){if(!e.seen)continue;
    for(let j=0;j*14+7<e.len;j++){if(rnd(e.i+50,j)>.45)continue;
      const t=j*14+7,sg=rnd(j,e.i+9)<.5?-1:1,ang=sg*(1.1+rnd(e.i,j+3)*.5),dx=e.ux*Math.cos(ang)-e.uy*Math.sin(ang),dy=e.ux*Math.sin(ang)+e.uy*Math.cos(ang),
        x0=e.A[0]+e.ux*t+dx*e.r*.6,y0=e.A[1]+e.uy*t+dy*e.r*.6,d=Math.hypot(x0-p.x,y0-p.y);
      if(d>LR()*1.6)continue;
      const al=n*Math.min(1,Math.max(0,(d-2)/4))*(.55+.45*Math.sin(TM*.8+j+e.i));if(al<=.02)continue;
      const L=5+rnd(j,e.i)*4,x1=x0+dx*L,y1=y0+dy*L,r=e.r*.8;
      const gw=g.createLinearGradient(X(x0),Y(y0),X(x1),Y(y1));gw.addColorStop(0,'rgba(20,70,120,'+al+')');gw.addColorStop(1,'rgba(20,70,120,0)');
      g.strokeStyle=gw;g.lineWidth=r*2*k;g.beginPath();g.moveTo(X(x0),Y(y0));g.lineTo(X(x1),Y(y1));g.stroke();
      const gr=g.createLinearGradient(X(x0),Y(y0),X(x1),Y(y1));gr.addColorStop(0,'rgba(90,209,255,'+al+')');gr.addColorStop(1,'rgba(90,209,255,0)');
      g.strokeStyle=gr;g.lineWidth=4;for(const s2 of [-1,1]){g.beginPath();g.moveTo(X(x0-dy*s2*r),Y(y0+dx*s2*r));g.lineTo(X(x1-dy*s2*r),Y(y1+dx*s2*r));g.stroke()}}}}

// --- HUD ---
// Tüp göstergeleri: her tüp ayrı satır, nefes alınan tüp vurgulu. Satırlar dalış başında kurulur.
function hudTanks(){const c=$('tanks');c.innerHTML='';
  S.tanks.forEach((t,i)=>{const r=el('div','tank');r.append(el('span','tn',t.n),el('div','bar'),el('span','tv',''));
    r.children[1].append(el('div','fill'),el('div','turnmark'));c.append(r)})}
const CARD=['K','KD','D','GD','G','GB','B','KB'];
const heading=()=>(Math.atan2(p.hx,-p.hy)*180/Math.PI+360)%360; // üstten görünümde yukarı = kuzey
// Bilgisayar seviyeleri: yok → yalnız tüp basınçları ve karışım adı · c1 → + derinlik/süre/su kutusu ·
// c2 → + ppO2, END, dönüş basıncı çizgisi (üçte bir: 1/3 gidiş, 1/3 dönüş, 1/3 rezerv) ve bu derinlikte kalınabilecek dakika ·
// c3 → + maskede pencere, dönüşe kalan dakika anlık tüketimle (yüzüş hızı, sürtünme, titreme) hesaplanır
const compLv=()=>({c1:1,c2:2,c3:3})[A().comp]||0;
const gasRate=()=>scr()*(depth()/10+1); // bu derinlikte, sakin yüzüşte L/dk
const turnGas=()=>gasLeft()-cap()*2/3;   // dönüş basıncına kadar kalan gaz (L)
// Anlık tüketim (L/dk): gerçek gaz düşüşünün yumuşatılmış ortalaması
function liveRate(){const g0=gasLeft(),t0=(S.time||0)*KT/60,R=S.rate;
  if(!R||t0<R.t){S.rate={g:g0,t:t0,r:gasRate()};return S.rate.r}
  const dt=t0-R.t;if(dt>0){const r=Math.max(0,(R.g-g0)/dt),k=Math.min(1,dt/.5);R.r+=(r-R.r)*k;R.g=g0;R.t=t0}
  return R.r}
function hud(){const lv=compLv(),c=lv>=2,rows=$('tanks').children;
  $('hud-gas').classList.toggle('tp',c);$('hud-depth').style.display=lv?'':'none';
  const nz=narc(),mis=i=>nz*28*Math.sin(TM*2.3+i*1.7)*Math.sin(TM*.9+i); // narkoz: göstergeyi yanlış okuma
  S.tanks.forEach((t,i)=>{const b=Math.max(0,Math.min(220,t.gas/t.cap*220+(t.gas>0?mis(i):0))),r=rows[i];if(!r)return;
    r.classList.toggle('on',i===S.cur);r.classList.toggle('empty',t.gas<=0);
    const col=b<73?'#ff5a4d':c&&b<147?'#ffd23f':'#5ad1ff';
    r.children[1].firstChild.style.width=b/2.2+'%';r.children[1].firstChild.style.background=col;r.children[2].textContent=Math.round(b)+' bar'});
  const T=S.tanks[S.cur]||{gas:0,cap:1,n:''},b=T.gas/T.cap*220,stage=T.n.startsWith('Stage');
  $('turn').classList.toggle('alarm',S.out!=null);
  $('turn').textContent=S.out!=null?'GAZ BİTTİ · G: tüp değiştir · '+Math.ceil(S.out)+' sn'
    :S.run?'Hızlı yüzüş: hız x2, tüketim x2,5':S.timed?'Kalan süre: '+Math.ceil(S.tl)+' sn'+(dpvOn()?' · DPV açık':'')
    :!c?(S.tanks.length>1?'G: tüp değiştir':'')
    :b<147?(stage?T.n+'’in üçte biri kullanıldı: G ile ana tüpe geç':'Dönüş basıncının altındasın, geri dön')
    :turnGas()>0?'Bu derinlikte ~'+Math.floor(turnGas()/gasRate())+' dk kalabilirsin':'Dönüş basıncı: geri dön';
  $('turn').style.display=$('turn').textContent?'':'none';
  // Karışım satırı: bilgisayarla ppO2 ve END; narkoz ve MOD uyarıları
  const po=ppO2(),gi=$('gasinfo'),nk=narc();
  gi.className='small'+((c&&po>1.4)||nk>0?' warn':'');
  gi.textContent=(isCCR(A())?CAT[A().tank].n+' · dil. ':'')+mixOf().n+(c?' · ppO2 '+po.toFixed(2)+' · END '+Math.round(END())+' m':'')
    +(c&&po>1.4?' · MOD aşıldı':'')+(nk>0?' · narkoz':'');
  // Pusula: yön ve girişin kuş uçuşu yönü
  $('hud-nav').style.display=compassOn()?'':'none';
  if(compassOn()){const h=(heading()+nz*25*Math.sin(TM*1.9)+360)%360,bx=(Math.atan2(-p.x,p.y)*180/Math.PI+360)%360,dist=Math.hypot(p.x,p.y);
    $('heading').textContent=Math.round(h)+'° '+CARD[Math.round(h/45)%8];
    $('arrow').style.transform='rotate('+(bx-90)+'deg)';
    $('exitinfo').textContent='Giriş: '+Math.round(bx)+'° · kuş uçuşu '+Math.round(dist)+' m'+(surveyable()?' · ölçüm '+Math.round(newMeters())+' m':'')}
  $('dep').textContent=Math.round(depth())+' m';$('wt').textContent=waterT(p.e,depth())+'°C';
  // Vücut ısısı teknik bilgisayardan itibaren (altında üşüme yalnız ekran kenarında ve uyarılarla hissedilir)
  const hb=$('heat');hb.style.display=c&&!S.train?'':'none';hb.textContent='Vücut ısısı %'+Math.ceil(S.heat)+(S.heat<50?' · titreme':'');
  hb.className='small'+(S.heat<25?' cold2':S.heat<50?' cold1':'');$('time').textContent=Math.floor((S.time||0)*KT/60)+' dk';$('money').textContent=money(S.carry)+' / '+money(S.bank);
  const dr=Math.round(drag()*100);$('bag').textContent=S.train?'':['pocket',...bagsOn()].map(k=>(k===cont()?'✋ ':'')+(k==='pocket'?'Cep':HANDN[k].split(' ')[0])+' '+S.ld[k]+'/'+capOf(k)).join(' · ')+(dr?' · sürtünme %'+dr:'')}
// Mini harita (yalnız pusula takılıyken). Hatlı kısım her zaman görünür (önceki dalışların hattı e.sv, Tayland e.rl,
// bu dalışta döşenen e.mx; lineLen yukarıda): mavi tünel ve beyaz hat. Hatsız kısımdan yalnız bu dalışta görülenler (e.kv) gri; yeni dalışta boştur.
function miniMap(){if(!compassOn())return;
  const w=190,h=150,x0=W-16-w,y0=128,pad=12,P=(e,t)=>[e.A[0]+e.ux*t,e.A[1]+e.uy*t],parts=[];
  for(const e of E){const L=lineLen(e);if(L>.3)parts.push([e,0,L,1]);for(const r of e.kv||[]){const a=Math.max(r[0],L);if(r[1]-a>.3)parts.push([e,a,r[1],0])}}
  let a=p.x,b=p.y,c=p.x,d=p.y;for(const [e,t0,t1] of parts)for(const q of [P(e,t0),P(e,t1)]){a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])}
  const k=Math.min((w-pad*2)/Math.max(c-a,20),(h-pad*2)/Math.max(d-b,20)),ox=x0+w/2-(a+c)/2*k,oy=y0+h/2-(b+d)/2*k,X=v=>ox+v*k,Y=v=>oy+v*k;
  g.save();g.fillStyle='rgba(6,16,30,.72)';g.strokeStyle='rgba(125,240,255,.35)';g.lineWidth=1;g.beginPath();g.roundRect(x0,y0,w,h,10);g.fill();g.stroke();g.clip();
  g.lineCap='round';
  const seg=(e,t0,t1)=>{const u=P(e,t0),v=P(e,t1);g.beginPath();g.moveTo(X(u[0]),Y(u[1]));g.lineTo(X(v[0]),Y(v[1]));g.stroke()};
  for(const pass of [0,1])for(const [e,t0,t1,ln] of parts){if(ln!==pass)continue;
    g.strokeStyle=ln?'#5ad1ff':'rgba(170,190,215,.45)';g.lineWidth=Math.max(1.5,Math.min(5,e.r*k*.8));seg(e,t0,t1)}
  g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1;for(const [e,t0,t1,ln] of parts)if(ln)seg(e,t0,t1); // kılavuz hat
  const en=E[0].A;g.fillStyle='#ffd23f';g.beginPath();g.arc(X(en[0]),Y(en[1]),4,0,7);g.fill();
  const qx=S.side?p.e.A[0]+p.e.ux*p.t:p.x,qy=S.side?p.e.A[1]+p.e.uy*p.t:p.y,px=X(qx),py=Y(qy),hl=Math.hypot(p.hx,p.hy)||1,ux=p.hx/hl,uy=p.hy/hl;
  rsMini(X,Y);g.fillStyle='#fff';g.beginPath();g.moveTo(px+ux*8,py+uy*8);g.lineTo(px-ux*4-uy*4,py-uy*4+ux*4);g.lineTo(px-ux*4+uy*4,py-uy*4-ux*4);g.closePath();g.fill();
  g.restore();
  g.font='10px Nunito,system-ui';g.fillStyle='#a9c4e6';g.textAlign='left';g.textBaseline='top';g.fillText('HARİTA · K↑',x0+8,y0+5)}
// C ile alma: dalgıcın üstünde ipucu ve dolan halka (HOLD sn)
function holdUI(){const it=S.near;if(!it||S.paused||S.pause)return;const ok=canTake(it),x=W/2,y=H/2-58;
  g.save();g.font='bold 13px Nunito,system-ui';g.textAlign='center';g.textBaseline='middle';
  const lab=ok===true?(it.act||(it.photo?'Fotoğraf çek':'Al'))+': '+it.n:it.n+' · '+ok,w=g.measureText(lab).width+58;
  g.fillStyle='rgba(6,16,30,.8)';g.strokeStyle=ok===true?'#ffd23f':'#ff8a7a';g.lineWidth=2;g.beginPath();g.roundRect(x-w/2,y-17,w,34,17);g.fill();g.stroke();
  const cx=x-w/2+19;g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=4;g.beginPath();g.arc(cx,y,11,0,7);g.stroke();
  if(ok===true&&S.hold>0){g.strokeStyle='#ffd23f';g.beginPath();g.arc(cx,y,11,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,S.hold/HOLD));g.stroke()}
  g.fillStyle=ok===true?'#ffd23f':'#ff8a7a';g.fillText('C',cx,y+1);g.fillStyle='#eaf6ff';g.textAlign='left';g.fillText(lab,cx+18,y+1);g.restore()}
// --- HUD bilgisayar: dönüş planı ---
// Girişe giden yol (tünelin girişe bakan ucu A, üst tünel e.par) küçük adımlarla yüzülmüş sayılır. Her adımda:
// hız = palet × (DPV o an açıksa ×4) × (1 − sürtünme) + akıntı (hep girişe doğru iter, dönüşte yardım eder);
// tüketim = SCR × (derinlik/10 + 1) × (1 + sürtünme) × titreme; vücut ısısı yol boyunca su sıcaklığına göre düşer,
// titreme %50'nin altında tüketimi artırır. Hepsi oyun dakikası cinsinden.
const HUD_RES=10,HUD_HEAT=10; // çıkışa ~10 bar (sırttaki gazda) ve en az %10 vücut ısısıyla varılacak şekilde
function retPlan(){const a=A(),dr=drag(),v0=SWIM*(CAT[a.fins].spd||1)*(dpvOn()?4:1)*(1-dr);
  let e=p.e,t=p.t,heat=S.heat,gas=0,min=0,dist=0,dsum=0;
  while(e){const n=Math.max(1,Math.ceil(t/3)),h=t/n;
    for(let i=0;i<n;i++){const d=Math.max(0,zc(e,t-(i+.5)*h)),v=Math.max(.5,v0+(e.flow?CUR*(CAVE.curK??1)*e.flow:0)),m=h/v;
      gas+=scr()*(d/10+1)*(1+dr)*(1+.3*Math.max(0,(50-heat)/50))*m;if(!S.train)heat-=heatLoss(waterT(e,d))*m;min+=m;dsum+=d*m}
    dist+=t;e=e.par;t=e?e.len:0}
  return {gas,min,dist,avgD:min?dsum/min:0,heat}}
const backCap=()=>S.tanks.filter(t=>!t.n.startsWith('Stage')).reduce((s,t)=>s+t.cap,0)||TANK;
// Varışta sırttaki gaz (bar): dönüşte önce stage'ler solunur, kalan ihtiyaç sırttan karşılanır
const arrBar=need=>{const st=S.tanks.filter(t=>t.n.startsWith('Stage')).reduce((s,t)=>s+t.gas,0),bk=gasLeft()-st;return (bk-Math.max(0,need-st))/backCap()*220};
// Kritik dönüşe kalan süre (oyun dakikası): (kalan gaz − dönüş gazı − 10 bar) / anlık tüketim. 0 olduğunda dönen, ~10 barla çıkar.
function hudCalc(){const now=performance.now();if(S.hc&&now-S.hc.at<200)return S.hc;
  const P=retPlan(),bc=backCap(),res=bc*HUD_RES/220,left=gasLeft()-P.gas-res,d=S.dive;
  d.rdMax=Math.max(d.rdMax||0,P.dist);
  const hl=S.train?0:heatLoss(waterT(p.e,depth())),hc=hl>0?(P.heat-HUD_HEAT)/hl:1e9; // ısı: burada kalınan her dakika dönüşteki ısı payından düşer
  const gc=left/Math.max(.1,liveRate());
  S.hc={at:now,P,crit:Math.min(gc,hc),why:hc<gc?'heat':'gas',arr:arrBar(P.gas),back:P.dist<d.rdMax-15};
  if(S.hc.crit<=0&&!d.crit&&!S.train){d.crit=1;toast('HUD: KRİTİK DÖNÜŞ · hemen çıkışa dön');sfx('deny');
    note('crit','HUD kritik dönüş uyarısı verdi ('+(S.hc.why==='heat'?'soğuk':'gaz')+'): '+Math.round(depth())+' m, çıkışa '+Math.round(P.dist)+' m')}
  return S.hc}
// Tüp tavsiyesi: stage önce kullanılır (147 bar'a kadar), dönüşte yine stage'den solunur; sidemount'ta (ve CM-CCR'de bailout'a geçince) her üçte birde taraf değiştirilir
function hudTip(back){const T=S.tanks[S.cur],bar=t=>t.gas/t.cap*220,isSt=t=>t.n.startsWith('Stage'),st=S.tanks.filter(isSt);
  if(!isSt(T)){
    if(!back){const s=st.find(x=>bar(x)>147);if(s)return 'G: önce '+s.n+'’i kullan (147 bar’a kadar)'}
    else{const s=st.find(x=>bar(x)>HUD_RES+5);if(s)return 'Dönüş: G ile '+s.n+'’e geç'}
    if(A().tank==='side'||(A().tank==='cmccr'&&T.n!=='CCR')){const o=S.tanks.find(x=>x!==T&&!isSt(x)&&x.n!=='CCR'),lv=b=>Math.ceil(b/(220/3)-1e-6);
      if(o&&o.gas>0&&(lv(bar(T))<lv(bar(o))||(lv(bar(T))===lv(bar(o))&&bar(o)-bar(T)>15)))return 'G: '+o.n.toLocaleLowerCase('tr-TR')+'e geç (üçte birde taraf değiştir)'}}
  else if(!back&&bar(T)<147)return T.n+'’in üçte biri bitti: G ile ana tüpe geç';
  return null}
const mmss=m=>{m=Math.max(0,m);const s=Math.floor(m*60);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// HUD bilgisayar: bilgiler maskede, dalgıcın hemen yanında
function mask(){if(compLv()<3)return;const T=S.tanks[S.cur];if(!T)return;
  const H0=hudCalc(),tip=hudTip(H0.back),x=W/2+70,y=H/2-110,b=T.gas/T.cap*220,h=tip?104:86,crit=H0.crit<=0,
    l4='Çıkışa '+Math.round(H0.P.dist)+' m · ~'+Math.ceil(H0.P.min)+' dk · varışta ~'+Math.max(0,Math.round(H0.arr))+' bar';
  g.font='12px Nunito,system-ui';const w=Math.max(230,g.measureText(l4).width+22,tip?g.measureText(tip).width+22:0);
  g.fillStyle='rgba(6,16,30,.78)';g.strokeStyle=crit?'#ff5a4d':'#7df0ff';g.lineWidth=2;g.beginPath();g.roundRect(x,y,w,h,10);g.fill();g.stroke();
  g.font='bold 13px Nunito,system-ui';g.textAlign='left';g.textBaseline='top';g.fillStyle='#7df0ff';
  g.fillText(Math.round(depth())+' m · '+T.n+' · '+Math.round(b)+' bar',x+10,y+8);
  g.fillStyle='#0a1838';g.fillRect(x+10,y+28,w-20,7);g.fillStyle=b<73?'#ff5a4d':b<147?'#ffd23f':'#7df0ff';g.fillRect(x+10,y+28,(w-20)*b/220,7);
  g.font='bold 13px Nunito,system-ui';
  const why=H0.why==='heat'?' (soğuk)':'';
  if(crit){g.fillStyle=(TM*2|0)%2?'#ff5a4d':'#ffb0a6';g.fillText('KRİTİK DÖNÜŞ'+why+': çıkışa dön',x+10,y+42)}
  else{g.fillStyle=H0.crit<5?'#ffd23f':'#eaf6ff';g.fillText('Kritik dönüşe '+mmss(H0.crit)+why,x+10,y+42)}
  g.font='12px Nunito,system-ui';g.fillStyle='#a9c4e6';
  g.fillText(l4,x+10,y+62);
  if(tip){g.fillStyle='#ffd23f';g.fillText(tip,x+10,y+82)}}
// Gaz bitince ekran OUT_SEC saniyede kararır; büyük geri sayım
function outOfGas(){const t=S.out;if(t==null)return;
  const a=Math.min(1,1-t/OUT_SEC),ox=false;
  g.fillStyle='rgba(0,0,0,'+a*.95+')';g.fillRect(0,0,W,H);
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ff5a4d';g.font='bold 96px Nunito,system-ui';g.fillText(Math.ceil(t),W/2,H/2-30);
  g.font='bold 20px Nunito,system-ui';g.fillStyle='#eaf6ff';
  g.fillText(ox?'Oksijen toksisitesi · ppO2 '+ppO2().toFixed(2)+' · hemen yüksel':'Gaz bitti · G ile gazı olan tüpe geç',W/2,H/2+40)}
// Narkoz: görüntü hafifçe dalgalanır, kenarlar morumsu kararır (yoğunluk narc() ile)
// Üşüme: kenarlarda soğuk mavi buz halkası (vücut ısısı 50'nin altında)
function coldTint(){if(S.heat>=50)return;const n=(50-S.heat)/50;
  const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.7);
  gr.addColorStop(0,'rgba(190,230,255,0)');gr.addColorStop(1,'rgba(190,230,255,'+.4*n+')');g.fillStyle=gr;g.fillRect(0,0,W,H)}
function narcosisTint(){const n=narc();if(!n)return;
  const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.7);
  gr.addColorStop(0,'rgba(60,20,80,0)');gr.addColorStop(1,'rgba(60,20,80,'+.45*n+')');g.fillStyle=gr;g.fillRect(0,0,W,H)}
