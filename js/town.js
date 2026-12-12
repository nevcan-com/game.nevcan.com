// --- Kasaba: izometrik 2B harita (Canvas). Binalar tıklanır; üstlerindeki tabelalar DOM düğmesidir (#places .place) ---
// Izgara: i sağ-aşağı, j sol-aşağı. Arka kenarlarda falez (i=0, mağara ağzı gölde) ve tepe sırtı (j=0).
const TWN={W:960,H:600,OX:450,OY:150,A:30,B:15,GI:16,GJ:12,hot:null,raf:0,t0:0};
const tP=(i,j,z=0)=>[TWN.OX+(i-j)*TWN.A,TWN.OY+(i+j)*TWN.B-z];
function tShade(c,f){const n=parseInt(c.slice(1),16),m=v=>Math.max(0,Math.min(255,Math.round(v*f)));
  return '#'+((1<<24)+(m(n>>16)<<16)+(m(n>>8&255)<<8)+m(n&255)).toString(16).slice(1)}
function tPoly(x,pts,fill,stroke,lw){x.beginPath();pts.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();
  if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw||1;x.stroke()}}
// Kutu: sol yüz (j=j1) aydınlık, sağ yüz (i=i1) gölgede
function tBox(x,i0,j0,i1,j1,z0,z1,c,top){
  tPoly(x,[tP(i0,j1,z0),tP(i1,j1,z0),tP(i1,j1,z1),tP(i0,j1,z1)],c);
  tPoly(x,[tP(i1,j1,z0),tP(i1,j0,z0),tP(i1,j0,z1),tP(i1,j1,z1)],tShade(c,.8));
  tPoly(x,[tP(i0,j0,z1),tP(i1,j0,z1),tP(i1,j1,z1),tP(i0,j1,z1)],top||tShade(c,1.08))}
// Yüzlerde dörtgen (pencere, kapı): sol yüzde i boyunca, sağ yüzde j boyunca
const tWinL=(x,j,ia,ib,za,zb,c)=>tPoly(x,[tP(ia,j,za),tP(ib,j,za),tP(ib,j,zb),tP(ia,j,zb)],c);
const tWinR=(x,i,ja,jb,za,zb,c)=>tPoly(x,[tP(i,ja,za),tP(i,jb,za),tP(i,jb,zb),tP(i,ja,zb)],c);
const tOutline=(i0,j0,i1,j1,h)=>[tP(i0,j0,h),tP(i1,j0,h),tP(i1,j0,0),tP(i1,j1,0),tP(i0,j1,0),tP(i0,j1,h)];
// Sabit rastgele (her çizimde aynı)
const tRnd=k=>{const s=Math.sin(k*127.1+311.7)*43758.5453;return s-Math.floor(s)};
// Göl kıyısı: i = kıyı(j)
const tShore=j=>{const e=Math.pow(Math.max(0,Math.sin(Math.PI*(j-.4)/11)),.45);return .5+(3.7+.35*Math.sin(j*1.3))*e};

// Ağaçlar ülkeye göre: çam ve zeytin (Türkiye), palmiye (Meksika, Tayland), kavak ve yuvarlak ağaç (Fransa)
function tTree(x,i,j,kind,s){const [a,b]=tP(i,j);s=s||1;
  x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(a,b,12*s,5*s,0,0,7);x.fill();
  if(kind==='palm'){x.strokeStyle='#8a6a42';x.lineWidth=4*s;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+6*s,b-22*s,a+3*s,b-40*s);x.stroke();
    for(let k=0;k<6;k++){const an=k/6*Math.PI*2+.3;x.strokeStyle=k%2?'#2f8a4a':'#3fa85a';x.lineWidth=5*s;x.beginPath();x.moveTo(a+3*s,b-40*s);
      x.quadraticCurveTo(a+3*s+Math.cos(an)*12*s,b-46*s+Math.sin(an)*4*s,a+3*s+Math.cos(an)*20*s,b-36*s+Math.abs(Math.sin(an))*6*s);x.stroke()}return}
  x.fillStyle='#6a4a32';x.fillRect(a-2*s,b-12*s,4*s,12*s);
  if(kind==='pine'){for(let k=0;k<3;k++){const y=b-10*s-k*11*s,w=(15-k*3.5)*s;
      tPoly(x,[[a-w,y],[a,y-18*s],[a+w,y]],k%2?'#2e6b45':'#28603e');tPoly(x,[[a,y],[a,y-18*s],[a+w,y]],'rgba(0,0,0,.14)')}return}
  if(kind==='poplar'){x.fillStyle='#4f8a3a';x.beginPath();x.ellipse(a,b-30*s,8*s,24*s,0,0,7);x.fill();
    x.fillStyle='rgba(0,0,0,.15)';x.beginPath();x.ellipse(a+3*s,b-28*s,5*s,22*s,0,0,7);x.fill();return}
  const g=kind==='olive'?['#7f9a62','#93ae74']:['#3f8a4a','#56a35a'];
  x.fillStyle=g[0];x.beginPath();x.arc(a,b-20*s,13*s,0,7);x.arc(a-9*s,b-15*s,9*s,0,7);x.arc(a+9*s,b-14*s,9*s,0,7);x.fill();
  x.fillStyle=g[1];x.beginPath();x.arc(a-4*s,b-24*s,8*s,0,7);x.fill()}
const TWN_TREES={tr:['pine','olive'],mx:['palm','round'],fr:['poplar','round'],th:['palm','round'],hm:['round','pine']};

// --- Binalar: her biri çizer ve tıklama alanı için dış hattını verir ---
const TB={
  // Dalış merkezi: beyaz-mavi, düz çatı, dalgıç bayrağı, tüp rafı
  center:{d:8.4+5.2,out:()=>tOutline(5.6,2.6,8.4,5.2,52),ext:()=>[tP(8.7,2.8,118)],draw(x,t){
    tBox(x,5.6,2.6,8.4,5.2,0,8,'#2f8fb8');tBox(x,5.6,2.6,8.4,5.2,8,46,'#eef5f8');tBox(x,5.5,2.5,8.5,5.3,46,52,'#2f8fb8','#3fa6d0');
    tPoly(x,[tP(5.9,2.9,52),tP(8.1,2.9,52),tP(8.1,4.9,52),tP(5.9,4.9,52)],'#2a82a8');
    tWinL(x,5.2,5.9,6.9,18,38,'#7fd4ee');tWinL(x,5.2,7.6,8.1,18,38,'#7fd4ee');tWinL(x,5.2,7.05,7.45,8,34,'#1f6f94');
    tWinR(x,8.4,2.9,4.9,20,36,'#5fb4d0');
    // Tente (sağ yüz)
    tPoly(x,[tP(8.4,2.8,42),tP(8.4,5,42),tP(8.85,5,32),tP(8.85,2.8,32)],'#ffd23f');
    // Tüp rafı
    for(let k=0;k<5;k++){const [a,b]=tP(6.1+k*.4,5.7);x.fillStyle=k%2?'#e0c040':'#c8ccd2';x.beginPath();x.roundRect(a-3.5,b-20,7,20,3);x.fill();
      x.fillStyle='#333';x.fillRect(a-1.5,b-23,3,4)}
    // Bayrak direği ve dalgalanan dalgıç bayrağı
    const [fa,fb]=tP(8.7,2.8);x.fillStyle='#8a6a4a';x.fillRect(fa-1.5,fb-118,3,118);
    const fw=(u,v)=>[fa+1.5+u*34,fb-118+v*24+Math.sin(t*3-u*4)*3*u];
    const fl=[];for(let u=0;u<=1;u+=.1)fl.push(fw(u,0));for(let u=1;u>=0;u-=.1)fl.push(fw(u,1));tPoly(x,fl,'#e2312a');
    x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();for(let u=0;u<=1.001;u+=.1){const p=fw(u,u);u?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.stroke()}},
  // Mağaza: krem duvar, turuncu kırma çatı, çizgili tente
  shop:{d:8.4+10,out:()=>tOutline(6,7.6,8.4,10,40),ext:()=>[tP(7.2,8.8,66)],draw(x){
    tBox(x,6,7.6,8.4,10,0,40,'#f3e6c8');const e=.15,h=40,r=26,i0=6-e,i1=8.4+e,j0=7.6-e,j1=10+e,jm=8.8,d=1.2;
    const R1=tP(i0+d,jm,h+r),R2=tP(i1-d,jm,h+r);
    tPoly(x,[tP(i0,j0,h),tP(i1,j0,h),R2,R1],'#b8541c');tPoly(x,[tP(i0,j0,h),tP(i0,j1,h),R1],'#a84a18');
    tPoly(x,[tP(i0,j1,h),tP(i1,j1,h),R2,R1],'#e0702a');tPoly(x,[tP(i1,j1,h),tP(i1,j0,h),R2],'#c05a20');
    tWinL(x,10,6.3,7.4,10,28,'#9fc8de');tWinL(x,10,7.7,8.1,0,28,'#6a4a32');tWinR(x,8.4,8,9.4,12,28,'#86b0c6');
    // Vitrinde sarı palet
    const [pa,pb]=tP(6.85,10,18);tPoly(x,[[pa-12,pb+3],[pa+12,pb-4],[pa+12,pb+2],[pa-12,pb+8]],'#ffd23f');
    for(let k=0;k<8;k++){const i=6+k*.3;tPoly(x,[tP(i,10,34),tP(i+.3,10,34),tP(i+.3,10.45,26),tP(i,10.45,26)],k%2?'#fff':'#e0702a')}}},
  // Üniversite: beyaz, pencere ızgarası, mavi kubbe
  uni:{d:14+4.6,out:()=>tOutline(10.4,1.2,14,4.6,64),ext:()=>[tP(12.2,2.9,128)],draw(x){
    tBox(x,10.4,1.2,14,4.6,0,6,'#c8d0da');tBox(x,10.4,1.2,14,4.6,6,58,'#f1f4f7');tBox(x,10.3,1.1,14.1,4.7,58,64,'#c8d2dc');
    for(let r=0;r<2;r++){for(let k=0;k<5;k++)if(!(r===0&&k===2))tWinL(x,4.6,10.7+k*.65,11.05+k*.65,14+r*22,28+r*22,['#7fd4ee','#ffd23f'][(r+k)%2]);
      for(let k=0;k<4;k++)tWinR(x,14,1.5+k*.8,1.85+k*.8,14+r*22,28+r*22,['#5fb4d0','#e0bc30'][(r+k)%2])}
    tWinL(x,4.6,11.95,12.45,6,30,'#2c3e50');tBox(x,11.7,4.6,12.7,5.2,0,4,'#d8dee6');
    // Kubbe: kasnak, yarım küre, bayrak
    const [ca,cb]=tP(12.2,2.9,64);x.fillStyle='#e6ebf1';x.fillRect(ca-24,cb-18,48,18);x.fillStyle='#c8d2dc';x.beginPath();x.ellipse(ca,cb,24,8,0,0,Math.PI);x.fill();
    for(let k=0;k<4;k++){x.fillStyle='#2c3e50';x.fillRect(ca-19+k*11,cb-14,5,9)}
    const dg=x.createLinearGradient(ca-24,0,ca+24,0);dg.addColorStop(0,'#4a8fd0');dg.addColorStop(1,'#1f5a96');x.fillStyle=dg;
    x.beginPath();x.ellipse(ca,cb-18,24,30,0,Math.PI,0);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(ca-9,cb-30,5,12,-.3,0,7);x.fill();
    x.fillStyle='#8a6a4a';x.fillRect(ca-1,cb-64,2,18);tPoly(x,[[ca+1,cb-64],[ca+14,cb-60],[ca+1,cb-56]],'#d8322a')}},
  // Müze: alınlıklı, sütunlu revak (sol yüzde), beşik çatı
  museum:{d:14.4+11.1,out:()=>tOutline(11,7,14.4,11.1,48),ext:()=>[tP(12.7,11.1,72)],draw(x){
    const i0=11,i1=14.4,j0=7,j1=10.4,h=48,jp=11.1,im=12.7;
    tBox(x,i0,j0,i1,j1,0,h,'#efe6d2');tWinR(x,i1,7.5,8.2,14,34,'#c8b896');tWinR(x,i1,9,9.7,14,34,'#c8b896');
    // Çatı (sırt i=im boyunca j yönünde)
    tPoly(x,[tP(i0,j0,h),tP(im,j0,h+24),tP(im,jp,h+24),tP(i0,jp,h)],'#b89a6a');tPoly(x,[tP(im,j0,h+24),tP(i1,j0,h),tP(i1,jp,h),tP(im,jp,h+24)],'#9a7c50');
    // Revak: basamak, kapı, sütunlar, saçak, alınlık
    tBox(x,i0-.1,j1,i1+.1,jp,0,5,'#d8cbb0');tWinL(x,j1,12.4,13,5,32,'#5a4632');
    for(let k=0;k<6;k++){const [a,b]=tP(i0+.25+k*.58,jp-.2,5);x.fillStyle='#f8f2e4';x.fillRect(a-3.5,b-35,7,35);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(a+1,b-35,2.5,35)}
    tBox(x,i0-.1,j1,i1+.1,jp,40,h,'#e8dcc2');tPoly(x,[tP(i0-.1,jp,h),tP(i1+.1,jp,h),tP(im,jp,h+24)],'#f3ead6','#cdbf9e',1.5);
    const [ma,mb]=tP(im,jp,h+9);x.fillStyle='#ffd23f';x.beginPath();x.arc(ma,mb,4,0,7);x.fill()}}};

// Mağara ağzı (falezde, gölün üstünde): j ekseninde yay
const CAVE_M={jc:4.9,rj:1.3,rz:62,i:.5};
const caveArc=(k=1,dz=0)=>{const p=[];for(let u=0;u<=1.0001;u+=.05){const an=Math.PI*u;p.push(tP(CAVE_M.i,CAVE_M.jc+Math.cos(an)*CAVE_M.rj*k,Math.sin(an)*CAVE_M.rz*k+dz))}return p};
const caveOut=()=>caveArc(1.15).concat([tP(5.6,4.7)]);

function townDraw(x,t){const W=TWN.W,H=TWN.H,G=TWN.GI,J=TWN.GJ,trees=TWN_TREES[S.country]||TWN_TREES.tr;
  x.clearRect(0,0,W,H);
  // Taban: toprak katmanları, çim
  const th=26;tPoly(x,[tP(0,J),tP(G,J),tP(G,J,-th),tP(0,J,-th)],'#7a5a3a');tPoly(x,[tP(G,J),tP(G,0),tP(G,0,-th),tP(G,J,-th)],'#5e4430');
  tPoly(x,[tP(0,J),tP(G,J),tP(G,J,-6),tP(0,J,-6)],'#4f8a3a');tPoly(x,[tP(G,J),tP(G,0),tP(G,0,-6),tP(G,J,-6)],'#3f7230');
  for(let i=0;i<G;i++)for(let j=0;j<J;j++)tPoly(x,[tP(i,j),tP(i+1,j),tP(i+1,j+1),tP(i,j+1)],(i+j)%2?'#6aa84a':'#64a046');
  // Göl: kum kıyı, su, dalgacıklar
  const lake=(k)=>{const p=[];for(let j=.3;j<=11.5;j+=.25)p.push(tP(.5,j));for(let j=11.5;j>=.3;j-=.25)p.push(tP(.5+(tShore(j)-.5)*k+(k>1?.25:0),j));return p};
  tPoly(x,lake(1.08),'#e2cf9a');const wg=x.createLinearGradient(...tP(.5,6),...tP(4.5,6));wg.addColorStop(0,'#0a4a6a');wg.addColorStop(.6,'#1a86b8');wg.addColorStop(1,'#4ac0d8');
  tPoly(x,lake(1),wg);
  x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1.5;x.lineCap='round';
  for(let k=0;k<22;k++){const j=1+tRnd(k)*9.5,i=.9+tRnd(k+40)*(tShore(j)-1.4),ph=t*1.2+k;const [a,b]=tP(i,j);const w=6+4*Math.sin(ph);
    x.globalAlpha=.3+.3*Math.sin(ph*.7);x.beginPath();x.moveTo(a-w,b);x.lineTo(a+w,b);x.stroke()}x.globalAlpha=1;
  // Arka sırt (j=0) ve falez (i=0), mağara ağzı
  for(let k=0;k<16;k++){const h=34+tRnd(k+7)*46,i0=k,i1=k+1;tPoly(x,[tP(i0,.5),tP(i1,.5),tP(i1,.5,h*.92),tP(i0+.5,.5,h+6),tP(i0,.5,h)],k%2?'#9a958a':'#a8a294');
    tPoly(x,[tP(i0,0,h),tP(i0+.5,0,h+6),tP(i1,0,h*.92),tP(i1,.5,h*.92),tP(i0+.5,.5,h+6),tP(i0,.5,h)],'#5f8a44')}
  for(let k=0;k<12;k++){const h=96+tRnd(k+20)*40,j0=k,j1=k+1;tPoly(x,[tP(.5,j0),tP(.5,j1),tP(.5,j1,h*.94),tP(.5,j0+.5,h+8),tP(.5,j0,h)],k%2?'#8f8a80':'#9c968b');
    tPoly(x,[tP(0,j0,h),tP(.5,j0,h),tP(.5,j0+.5,h+8),tP(.5,j1,h*.94),tP(0,j1,h*.94),tP(0,j0+.5,h+8)],'#5a8440');
    // Katman çizgileri (kireçtaşı)
    x.strokeStyle='rgba(60,50,40,.18)';x.lineWidth=1;for(let z=18;z<h-10;z+=22){x.beginPath();x.moveTo(...tP(.5,j0,z+tRnd(k*z)*4));x.lineTo(...tP(.5,j1,z+tRnd(k*z+1)*4));x.stroke()}}
  tPoly(x,[tP(0,J),tP(.5,J),tP(.5,J,100),tP(0,J,100)],'#77726a');
  tPoly(x,caveArc(1.12),'#6f6a60');const cg=x.createLinearGradient(...tP(.5,4.9,60),...tP(.5,4.9,0));cg.addColorStop(0,'#04070c');cg.addColorStop(1,'#0a2a3a');tPoly(x,caveArc(),cg);
  // Mağaranın içinden gölün mavisi
  x.fillStyle='rgba(40,150,200,.35)';x.beginPath();const [ma,mb]=tP(.5,4.9);x.ellipse(ma,mb-2,34,6,-.45,0,7);x.fill();
  // Yollar ve meydan
  const path=(i0,j0,i1,j1)=>tPoly(x,[tP(i0,j0),tP(i1,j0),tP(i1,j1),tP(i0,j1)],'#d6c9a6','#b8a982',1);
  path(4.4,5.7,16,6.6);path(9,0.5,9.9,12);path(8.4,5.2,10.6,7.1);
  for(let i=4.6;i<16;i+=.6){x.strokeStyle='rgba(120,100,70,.25)';x.beginPath();x.moveTo(...tP(i,5.7));x.lineTo(...tP(i,6.6));x.stroke()}
  path(6.9,5.2,7.5,5.7);path(7.6,6.6,8.1,7.6);path(11.9,4.6,12.6,5.7);path(12.4,6.6,13,7);
  // İskele, tekne, şamandıra hattı
  tPoly(x,[tP(1.2,4.3,3),tP(5.6,4.3,3),tP(5.6,5,3),tP(1.2,5,3)],'#a07848');tPoly(x,[tP(1.2,5,3),tP(5.6,5,3),tP(5.6,5,-1),tP(1.2,5,-1)],'#6a4a2a');
  x.strokeStyle='rgba(60,40,20,.4)';for(let i=1.5;i<5.6;i+=.3){x.beginPath();x.moveTo(...tP(i,4.3,3));x.lineTo(...tP(i,5,3));x.stroke()}
  for(const i of [1.3,2.6,3.9])for(const j of [4.3,5]){const [a,b]=tP(i,j,3);x.fillStyle='#5a3a22';x.fillRect(a-2,b,4,8)}
  const bob=Math.sin(t*1.6)*1.5;{const [a,b]=tP(3.2,5.6);x.save();x.translate(a,b+bob);x.fillStyle='#f4f6fa';x.beginPath();x.moveTo(-26,-14);x.lineTo(22,10);x.quadraticCurveTo(28,14,20,16);x.lineTo(-24,-6);x.closePath();x.fill();
    x.fillStyle='#d8322a';x.beginPath();x.moveTo(-24,-6);x.lineTo(20,16);x.lineTo(19,18);x.lineTo(-25,-4);x.fill();x.fillStyle='#2f6fb0';x.fillRect(-6,-6,10,8);x.restore()}
  x.strokeStyle='#ffd23f';x.lineWidth=1.5;x.setLineDash([4,3]);x.beginPath();x.moveTo(...tP(1.2,4.65,3));x.lineTo(...tP(.7,4.9,0));x.stroke();x.setLineDash([]);
  {const [a,b]=tP(1.6,6.2);const y=b+Math.sin(t*2)*1.5;x.fillStyle='#f4f6fa';x.beginPath();x.ellipse(a,y,6,3,0,0,7);x.fill();x.fillStyle='#8a6a4a';x.fillRect(a-.5,y-16,1.5,16);
    x.fillStyle='#e2312a';x.fillRect(a+1,y-16,11,8);x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(a+1,y-16);x.lineTo(a+12,y-8);x.stroke()}
  // Nesneler: derinliğe göre sıralı (binalar, ağaçlar, çeşme, lambalar)
  const obj=[];for(const k in TB)obj.push([TB[k].d,()=>{TB[k].draw(x,t);if(TWN.hot===k||TWN.hint===k)tHi(x,TB[k].out(),t,TWN.hot===k)}]);
  const TR=[[2,1.6],[4,1.2],[6.5,1.3],[8.2,1.4],[14.8,1.4],[15.2,3],[15.4,5],[10.2,3.4],[5.2,8.6],[5,10.4],[6.6,11.2],[8.9,10.6],[10.2,11.3],[15.2,8.2],[15.3,10.6],[14.9,11.4],[2.8,11.6],[4.6,11.5],[10.6,9],[8.6,8.8]];
  TR.forEach(([i,j],k)=>obj.push([i+j,()=>tTree(x,i,j,trees[k%2],.85+tRnd(k+3)*.35)]));
  obj.push([9.5+6.15,()=>{const [a,b]=tP(9.5,6.15);x.fillStyle='#b8ad94';x.beginPath();x.ellipse(a,b,24,11,0,0,7);x.fill();x.fillStyle='#3aa8d0';x.beginPath();x.ellipse(a,b-3,19,8,0,0,7);x.fill();
    x.fillStyle='#cfc4aa';x.fillRect(a-3,b-18,6,15);for(let k=0;k<8;k++){const u=(t*1.4+k/8)%1,an=k/8*Math.PI*2;x.fillStyle='rgba(220,245,255,'+(1-u)+')';
      x.beginPath();x.arc(a+Math.cos(an)*u*14,b-20+u*u*18-Math.sin(u*Math.PI)*6+Math.sin(an)*u*4,1.6,0,7);x.fill()}}]);
  for(const [i,j] of [[8.3,5.1],[10.7,7.2],[4.5,6.7],[13.6,6.7]])obj.push([i+j,()=>{const [a,b]=tP(i,j);x.fillStyle='#2c3440';x.fillRect(a-1,b-26,2.5,26);
    const lg=x.createRadialGradient(a,b-28,0,a,b-28,12);lg.addColorStop(0,'rgba(255,230,140,.6)');lg.addColorStop(1,'rgba(255,230,140,0)');x.fillStyle=lg;x.fillRect(a-12,b-40,24,24);x.fillStyle='#ffe58a';x.fillRect(a-2.5,b-31,6,5)}]);
  obj.sort((p,q)=>p[0]-q[0]).forEach(o=>o[1]());
  if(TWN.hot==='caves'||TWN.hint==='caves')tHi(x,caveArc(1.12),t,TWN.hot==='caves')}
// Vurgu: üzerine gelinen (dolu sarı) ya da rehberin gösterdiği (nabız) yer
function tHi(x,pts,t,hot){x.save();x.lineJoin='round';x.strokeStyle=hot?'#ffd23f':'rgba(255,210,63,'+(.45+.45*Math.sin(t*4.5))+')';x.lineWidth=hot?3.5:3;
  x.shadowColor='rgba(255,210,63,.8)';x.shadowBlur=hot?14:8;x.beginPath();pts.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.stroke();x.restore()}

// Kasaba haritasını kurar: tuval + yer düğmeleri (tabela). Döngü yalnız kasaba açıkken döner.
function townBuild(box,places,go){box.innerHTML='';const cv=document.createElement('canvas'),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=TWN.W*dpr;cv.height=TWN.H*dpr;cv.className='townmap';cv.setAttribute('aria-hidden','true');box.append(cv);const x=cv.getContext('2d');x.scale(dpr,dpr);
  const outs={caves:caveOut};for(const k in TB)outs[k]=()=>TB[k].out().concat(TB[k].ext());
  for(const [k,n,d] of places){const o=outs[k](),xs=o.map(p=>p[0]),ys=o.map(p=>p[1]),L=Math.min(...xs),R=Math.max(...xs),T=Math.min(...ys),Bm=Math.max(...ys);
    const b=el('button','place');b.dataset.k=k;b.title=n+': '+d;
    Object.assign(b.style,{left:L/TWN.W*100+'%',top:T/TWN.H*100+'%',width:(R-L)/TWN.W*100+'%',height:(Bm-T)/TWN.H*100+'%'});
    const pl=el('span','plate');pl.append(el('b','',n),el('span','small',d));b.append(pl);
    b.onmouseenter=b.onfocus=()=>{TWN.hot=k};b.onmouseleave=b.onblur=()=>{if(TWN.hot===k)TWN.hot=null};b.onclick=()=>go(k);box.append(b)}
  cancelAnimationFrame(TWN.raf);const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;
  const loop=ts=>{if(S.scr!=='hub'||!cv.isConnected)return;TWN.raf=requestAnimationFrame(loop);if(ts-last<33)return;last=ts;
    const h=box.querySelector('.place.hint');TWN.hint=h?h.dataset.k:null;townDraw(x,still?0:ts/1000)};
  TWN.raf=requestAnimationFrame(loop)}
