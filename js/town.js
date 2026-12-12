// --- Kasaba: izometrik 2B harita (Canvas). Binalar tıklanır; üstlerindeki tabelalar DOM düğmesidir (#places .place) ---
// Izgara: i sağ-aşağı, j sol-aşağı. Arka kenarlarda falez (i=0, mağara ağzı gölde) ve tepe sırtı (j=J0). Arkada (j<0) pist ve havalimanı.
const TWN={W:960,H:630,OX:388,OY:204,A:28,B:14,GI:16,GJ:12,J0:-4,hot:null,raf:0,t0:0}; // J0: arkadaki havalimanı şeridi (j<0)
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
// Ülke teması: kasabanın malzemesi ve renkleri (mekanik aynı, görünüm farklı)
// rock: falez/sırt yüzleri, top: üst bitki örtüsü, grass: zemin karoları, water: göl, sand: kıyı, walls/roofs: binalar, dome: üniversite kubbesi
const TTH={
  tr:{rock:['#9a958a','#a8a294','#8f8a80','#9c968b'],top:'#5f8a44',top2:'#5a8440',grass:['#6aa84a','#64a046','#4f8a3a','#3f7230'],water:['#0a4a6a','#1a86b8','#4ac0d8'],sand:'#e2cf9a',
    cw:'#eef5f8',cb:'#2f8fb8',sw:'#f3e6c8',sr:['#b8541c','#a84a18','#e0702a','#c05a20'],uw:'#f1f4f7',dome:['#4a8fd0','#1f5a96'],mw:'#efe6d2',mr:['#b89a6a','#9a7c50']},
  mx:{rock:['#c9b88a','#d6c69a','#bfae80','#cdbd90'],top:'#2f7a3a',top2:'#2a6e34',grass:['#62b04a','#5ba844','#4a9a3a','#3a8030'],water:['#0a6a7a','#16b8c8','#6ae2e2'],sand:'#f0e2b0',
    cw:'#f8e2b8',cb:'#1f9e8f',sw:'#f4b0c0',sr:['#b0502c','#a04626','#d8683a','#bc5830'],uw:'#fff2d6',dome:['#f0c040','#c8901c'],mw:'#f3dcb4',mr:['#c8643a','#a8502c']},
  fr:{rock:['#d2c6a6','#ddd3b6','#c8bc9c','#d6cbad'],top:'#6a8a44',top2:'#62803e',grass:['#74ac52','#6ea44c','#5a9440','#4a7a34'],water:['#163e34','#2f7a6a','#62ae98'],sand:'#d6cdb2',
    cw:'#ece4d2',cb:'#5b6e3a',sw:'#e6dcc4',sr:['#525c68','#48525e','#6a7480','#5a6470'],uw:'#efe8d8',dome:['#7a8490','#4a5460'],mw:'#e8dcc0',mr:['#6a7480','#525c68']},
  th:{rock:['#6f7c6a','#7c8a76','#66725f','#748270'],top:'#2f6a3a',top2:'#2a6034',grass:['#4f9a42','#4a923e','#3f8434','#33702a'],water:['#3e3c26','#6e6a40','#9a925c'],sand:'#b89a6a',
    cw:'#f2e8d4',cb:'#a33a2a',sw:'#f0e2c8',sr:['#a02e22','#8e281e','#c83a2a','#b03224'],uw:'#f6eedc',dome:['#e8b838','#b8861a'],mw:'#efe2c6',mr:['#c83a2a','#a02e22']}};
TTH.mx.cenote=1;TTH.mx.palapa=1;TTH.th.karst=1;TTH.hm=TTH.tr;
const tTh=()=>TTH[S.country]||TTH.tr;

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
  // Dalış okulu: beyaz-mavi, düz çatı, dalgıç bayrağı, tüp rafı
  center:{d:8.4+5.2,out:()=>tOutline(5.6,2.6,8.4,5.2,52),ext:()=>[tP(8.7,2.8,118)],draw(x,t){
    const th=tTh();tBox(x,5.6,2.6,8.4,5.2,0,8,th.cb);tBox(x,5.6,2.6,8.4,5.2,8,46,th.cw);if(th.palapa){// Meksika: palapa (saz çatı)
      const e=.35,h=46,i0=5.6-e,i1=8.4+e,j0=2.6-e,j1=5.2+e,A=tP(7,3.9,h+40);
      tPoly(x,[tP(i0,j0,h),tP(i1,j0,h),A],'#a8844a');tPoly(x,[tP(i0,j0,h),tP(i0,j1,h),A],'#9a7840');tPoly(x,[tP(i0,j1,h),tP(i1,j1,h),A],'#d4ac62');tPoly(x,[tP(i1,j1,h),tP(i1,j0,h),A],'#bc9650');
      x.strokeStyle='rgba(90,60,20,.35)';x.lineWidth=1;for(let u=.15;u<1;u+=.15){x.beginPath();x.moveTo(...tP(i0+(7-i0)*u,j1+(3.9-j1)*u,h+40*u));x.lineTo(...tP(i1+(7-i1)*u,j1+(3.9-j1)*u,h+40*u));x.lineTo(...tP(i1+(7-i1)*u,j0+(3.9-j0)*u,h+40*u));x.stroke()}
      x.strokeStyle='#8a6a30';x.lineWidth=2;for(let k=0;k<12;k++){const [a,b]=tP(i0+k*(i1-i0)/11,j1,h);x.beginPath();x.moveTo(a,b);x.lineTo(a+1,b+5);x.stroke()}}
    else{tBox(x,5.5,2.5,8.5,5.3,46,52,th.cb,tShade(th.cb,1.2));
    tPoly(x,[tP(5.9,2.9,52),tP(8.1,2.9,52),tP(8.1,4.9,52),tP(5.9,4.9,52)],tShade(th.cb,.9))}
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
    const th=tTh();tBox(x,6,7.6,8.4,10,0,40,th.sw);const e=.15,h=40,r=26,i0=6-e,i1=8.4+e,j0=7.6-e,j1=10+e,jm=8.8,d=1.2;
    const R1=tP(i0+d,jm,h+r),R2=tP(i1-d,jm,h+r);
    tPoly(x,[tP(i0,j0,h),tP(i1,j0,h),R2,R1],th.sr[0]);tPoly(x,[tP(i0,j0,h),tP(i0,j1,h),R1],th.sr[1]);
    tPoly(x,[tP(i0,j1,h),tP(i1,j1,h),R2,R1],th.sr[2]);tPoly(x,[tP(i1,j1,h),tP(i1,j0,h),R2],th.sr[3]);
    tWinL(x,10,6.3,7.4,10,28,'#9fc8de');tWinL(x,10,7.7,8.1,0,28,'#6a4a32');tWinR(x,8.4,8,9.4,12,28,'#86b0c6');
    // Vitrinde sarı palet
    const [pa,pb]=tP(6.85,10,18);tPoly(x,[[pa-12,pb+3],[pa+12,pb-4],[pa+12,pb+2],[pa-12,pb+8]],'#ffd23f');
    for(let k=0;k<8;k++){const i=6+k*.3;tPoly(x,[tP(i,10,34),tP(i+.3,10,34),tP(i+.3,10.45,26),tP(i,10.45,26)],k%2?'#fff':'#e0702a')}}},
  // Üniversite: beyaz, pencere ızgarası, mavi kubbe
  uni:{d:14+4.6,out:()=>tOutline(10.4,1.2,14,4.6,64),ext:()=>[tP(12.2,2.9,128)],draw(x){
    tBox(x,10.4,1.2,14,4.6,0,6,'#c8d0da');tBox(x,10.4,1.2,14,4.6,6,58,tTh().uw);tBox(x,10.3,1.1,14.1,4.7,58,64,'#c8d2dc');
    for(let r=0;r<2;r++){for(let k=0;k<5;k++)if(!(r===0&&k===2))tWinL(x,4.6,10.7+k*.65,11.05+k*.65,14+r*22,28+r*22,['#7fd4ee','#ffd23f'][(r+k)%2]);
      for(let k=0;k<4;k++)tWinR(x,14,1.5+k*.8,1.85+k*.8,14+r*22,28+r*22,['#5fb4d0','#e0bc30'][(r+k)%2])}
    tWinL(x,4.6,11.95,12.45,6,30,'#2c3e50');tBox(x,11.7,4.6,12.7,5.2,0,4,'#d8dee6');
    // Kubbe: kasnak, yarım küre, bayrak
    const [ca,cb]=tP(12.2,2.9,64);x.fillStyle='#e6ebf1';x.fillRect(ca-24,cb-18,48,18);x.fillStyle='#c8d2dc';x.beginPath();x.ellipse(ca,cb,24,8,0,0,Math.PI);x.fill();
    for(let k=0;k<4;k++){x.fillStyle='#2c3e50';x.fillRect(ca-19+k*11,cb-14,5,9)}
    const dg=x.createLinearGradient(ca-24,0,ca+24,0);dg.addColorStop(0,tTh().dome[0]);dg.addColorStop(1,tTh().dome[1]);x.fillStyle=dg;
    x.beginPath();x.ellipse(ca,cb-18,24,30,0,Math.PI,0);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(ca-9,cb-30,5,12,-.3,0,7);x.fill();
    x.fillStyle='#8a6a4a';x.fillRect(ca-1,cb-64,2,18);tPoly(x,[[ca+1,cb-64],[ca+14,cb-60],[ca+1,cb-56]],'#d8322a')}},
  // Havalimanı: kasabanın arkasında terminal ve kontrol kulesi; arkalarında kalkış pisti (zeminde çizilir)
  travel:{d:15.5+.3,out:()=>tOutline(11.6,-1.3,15.5,.3,34),ext:()=>[tP(15.1,-.9,98)],draw(x,t){
    // Terminal: cam cephe, düz çatı, kırmızı şerit
    tBox(x,11.6,-1.3,14.4,.3,0,26,'#e8eef4');tWinL(x,.3,11.8,14.2,6,21,'#7fc4e6');for(let k=0;k<7;k++)tWinL(x,.3,12.1+k*.32,12.14+k*.32,6,21,'#e8eef4');
    tWinL(x,.3,12.75,13.15,0,17,'#2c5a7a');tWinR(x,14.4,-1.1,.1,8,20,'#5fa8cc');tBox(x,11.5,-1.4,14.5,.4,26,30,'#d8322a');
    tPoly(x,[tP(11.6,.3,30),tP(14.4,.3,30),tP(14.4,.3,34),tP(11.6,.3,34)],'#c8d2dc');
    // Kontrol kulesi
    tBox(x,14.85,-1.1,15.35,-.6,0,78,'#d8dee6');for(let z=12;z<72;z+=14)tWinL(x,-.6,14.95,15.25,z,z+6,'#8fb8d8');
    tBox(x,14.6,-1.35,15.6,-.35,78,80,'#556070');tBox(x,14.6,-1.35,15.6,-.35,80,93,'#8fd0ee','#2c3440');
    tWinL(x,-.35,14.65,15.55,82,91,'#5fb4d8');tWinR(x,15.6,-1.3,-.4,82,91,'#4a9cc0');tBox(x,14.5,-1.45,15.7,-.25,93,97,'#3a4452');
    const [ra,rb]=tP(15.1,-.85,97);x.fillStyle='#e2312a';x.beginPath();x.arc(ra,rb-4,2.5,0,7);x.fill();
    // Rüzgar tulumu (apronun yanında)
    const [wa,wb]=tP(10.9,-2);x.fillStyle='#5a6270';x.fillRect(wa-1,wb-34,2,34);
    for(let k=0;k<4;k++){const w0=k*6,sw=Math.sin(t*3-k)*1.5;x.fillStyle=k%2?'#fff':'#ff7a1a';x.beginPath();
      x.moveTo(wa+1+w0,wb-34+k*.6+sw*.3);x.lineTo(wa+7+w0,wb-33.4+k*.6+sw);x.lineTo(wa+7+w0,wb-27.6-k*.6+sw);x.lineTo(wa+1+w0,wb-28-k*.6+sw*.3);x.fill()}}},
  // Müze: alınlıklı, sütunlu revak (sol yüzde), beşik çatı
  museum:{d:14.4+11.1,out:()=>tOutline(11,7,14.4,11.1,48),ext:()=>[tP(12.7,11.1,72)],draw(x){
    const i0=11,i1=14.4,j0=7,j1=10.4,h=48,jp=11.1,im=12.7;
    const th=tTh();tBox(x,i0,j0,i1,j1,0,h,th.mw);tWinR(x,i1,7.5,8.2,14,34,'#c8b896');tWinR(x,i1,9,9.7,14,34,'#c8b896');
    // Çatı (sırt i=im boyunca j yönünde)
    tPoly(x,[tP(i0,j0,h),tP(im,j0,h+24),tP(im,jp,h+24),tP(i0,jp,h)],th.mr[0]);tPoly(x,[tP(im,j0,h+24),tP(i1,j0,h),tP(i1,jp,h),tP(im,jp,h+24)],th.mr[1]);
    // Revak: basamak, kapı, sütunlar, saçak, alınlık
    tBox(x,i0-.1,j1,i1+.1,jp,0,5,'#d8cbb0');tWinL(x,j1,12.4,13,5,32,'#5a4632');
    for(let k=0;k<6;k++){const [a,b]=tP(i0+.25+k*.58,jp-.2,5);x.fillStyle='#f8f2e4';x.fillRect(a-3.5,b-35,7,35);x.fillStyle='rgba(0,0,0,.12)';x.fillRect(a+1,b-35,2.5,35)}
    tBox(x,i0-.1,j1,i1+.1,jp,40,h,'#e8dcc2');tPoly(x,[tP(i0-.1,jp,h),tP(i1+.1,jp,h),tP(im,jp,h+24)],'#f3ead6','#cdbf9e',1.5);
    const [ma,mb]=tP(im,jp,h+9);x.fillStyle='#ffd23f';x.beginPath();x.arc(ma,mb,4,0,7);x.fill()}}};

// Mağara ağzı (falezde, gölün üstünde): j ekseninde yay
const CAVE_M={jc:4.9,rj:1.3,rz:62,i:.5};
const caveArc=(k=1,dz=0)=>{const p=[];for(let u=0;u<=1.0001;u+=.05){const an=Math.PI*u;p.push(tP(CAVE_M.i,CAVE_M.jc+Math.cos(an)*CAVE_M.rj*k,Math.sin(an)*CAVE_M.rz*k+dz))}return p};
const caveOut=()=>tTh().cenote?cenRing(1.06):caveArc(1.15).concat([tP(5.6,4.7)]);

function townDraw(x,t){const W=TWN.W,H=TWN.H,G=TWN.GI,J=TWN.GJ,J0=TWN.J0,trees=TWN_TREES[S.country]||TWN_TREES.tr;
  x.clearRect(0,0,W,H);
  // Taban: toprak katmanları, çim
  const th=26;tPoly(x,[tP(0,J),tP(G,J),tP(G,J,-th),tP(0,J,-th)],'#7a5a3a');tPoly(x,[tP(G,J),tP(G,J0),tP(G,J0,-th),tP(G,J,-th)],'#5e4430');
  const T=tTh();tPoly(x,[tP(0,J),tP(G,J),tP(G,J,-6),tP(0,J,-6)],T.grass[2]);tPoly(x,[tP(G,J),tP(G,J0),tP(G,J0,-6),tP(G,J,-6)],T.grass[3]);
  for(let i=0;i<G;i++)for(let j=J0;j<J;j++)tPoly(x,[tP(i,j),tP(i+1,j),tP(i+1,j+1),tP(i,j+1)],(i+j)%2?T.grass[0]:T.grass[1]);
  // Göl: kum kıyı, su, dalgacıklar
  const lake=(k)=>{const p=[];for(let j=.3;j<=11.5;j+=.25)p.push(tP(.5,j));for(let j=11.5;j>=.3;j-=.25)p.push(tP(.5+(tShore(j)-.5)*k+(k>1?.25:0),j));return p};
  if(!T.cenote){tPoly(x,lake(1.08),T.sand);const wg=x.createLinearGradient(...tP(.5,6),...tP(4.5,6));wg.addColorStop(0,T.water[0]);wg.addColorStop(.6,T.water[1]);wg.addColorStop(1,T.water[2]);
  tPoly(x,lake(1),wg);
  x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1.5;x.lineCap='round';
  for(let k=0;k<22;k++){const j=1+tRnd(k)*9.5,i=.9+tRnd(k+40)*(tShore(j)-1.4),ph=t*1.2+k;const [a,b]=tP(i,j);const w=6+4*Math.sin(ph);
    x.globalAlpha=.3+.3*Math.sin(ph*.7);x.beginPath();x.moveTo(a-w,b);x.lineTo(a+w,b);x.stroke()}x.globalAlpha=1}
  // Arka sırt (j=0) ve falez (i=0), mağara ağzı
  {const r0=J0,r1=J0+.5;for(let k=0;k<16;k++){const h=30+tRnd(k+7)*40,i0=k,i1=k+1;tPoly(x,[tP(i0,r1),tP(i1,r1),tP(i1,r1,h*.92),tP(i0+.5,r1,h+6),tP(i0,r1,h)],k%2?T.rock[0]:T.rock[1]);
    tPoly(x,[tP(i0,r0,h),tP(i0+.5,r0,h+6),tP(i1,r0,h*.92),tP(i1,r1,h*.92),tP(i0+.5,r1,h+6),tP(i0,r1,h)],T.top)}}
  for(let k=J0;k<12;k++){const h=T.cenote?34+tRnd(k+20)*16:T.karst?(k<0?110:130)+tRnd(k+20)*80*Math.abs(Math.sin(k*1.7)):(k<0?70+(k+4)*6:96)+tRnd(k+20)*(k<0?24:40),j0=k,j1=k+1;tPoly(x,[tP(.5,j0),tP(.5,j1),tP(.5,j1,h*.94),tP(.5,j0+.5,h+8),tP(.5,j0,h)],k%2?T.rock[2]:T.rock[3]);
    tPoly(x,[tP(0,j0,h),tP(.5,j0,h),tP(.5,j0+.5,h+8),tP(.5,j1,h*.94),tP(0,j1,h*.94),tP(0,j0+.5,h+8)],T.top2);
    // Katman çizgileri (kireçtaşı)
    x.strokeStyle='rgba(60,50,40,.18)';x.lineWidth=1;for(let z=18;z<h-10;z+=22){x.beginPath();x.moveTo(...tP(.5,j0,z+tRnd(k*z)*4));x.lineTo(...tP(.5,j1,z+tRnd(k*z+1)*4));x.stroke()}
    // Karst (Tayland): dik kule gövdesinde koyu akıntı izleri, tepede gür bitki öbekleri
    if(T.karst){x.strokeStyle='rgba(30,40,30,.3)';x.lineWidth=2;for(let q=0;q<3;q++){const jj=j0+.2+q*.3;x.beginPath();x.moveTo(...tP(.5,jj,h));x.lineTo(...tP(.5,jj+.05,h*.45));x.stroke()}
      x.fillStyle=T.top;for(let q=0;q<3;q++){const [a,b]=tP(.3,j0+.2+q*.3,h+4);x.beginPath();x.arc(a,b,9,0,7);x.fill()}}
    // Cenote ülkesinde (Meksika) alçak kaya kenarı ormanla örtülü
    if(T.cenote){x.fillStyle=T.top;for(let q=0;q<3;q++){const [a,b]=tP(.25,j0+.2+q*.3,h+2);x.beginPath();x.arc(a,b,11,0,7);x.arc(a+8,b+3,8,0,7);x.fill()}}}
  tPoly(x,[tP(0,J),tP(.5,J),tP(.5,J,T.cenote?40:100),tP(0,J,T.cenote?40:100)],tShade(T.rock[2],.82));
  if(!T.cenote){tPoly(x,caveArc(1.12),tShade(T.rock[2],.75));const cg=x.createLinearGradient(...tP(.5,4.9,60),...tP(.5,4.9,0));cg.addColorStop(0,'#04070c');cg.addColorStop(1,'#0a2a3a');tPoly(x,caveArc(),cg);
    // Mağaranın içinden gölün mavisi
    x.fillStyle=T.karst?'rgba(150,140,90,.35)':'rgba(40,150,200,.35)';x.beginPath();const [ma,mb]=tP(.5,4.9);x.ellipse(ma,mb-2,34,6,-.45,0,7);x.fill()}
  // Yollar ve meydan
  const path=(i0,j0,i1,j1)=>tPoly(x,[tP(i0,j0),tP(i1,j0),tP(i1,j1),tP(i0,j1)],'#d6c9a6','#b8a982',1);
  path(T.cenote?5:4.4,5.7,16,6.6);path(9,0.5,9.9,12);path(8.4,5.2,10.6,7.1);
  for(let i=T.cenote?5.2:4.6;i<16;i+=.6){x.strokeStyle='rgba(120,100,70,.25)';x.beginPath();x.moveTo(...tP(i,5.7));x.lineTo(...tP(i,6.6));x.stroke()}
  path(6.9,5.2,7.5,5.7);path(7.6,6.6,8.1,7.6);path(11.9,4.6,12.6,5.7);path(12.4,6.6,13,7);
  path(9,-.1,9.9,.5);path(9.9,.35,14.6,1);
  // Kalkış pisti (arkada, i boyunca), apron ve taksi yolu
  tPoly(x,[tP(11.4,-2.3),tP(15.8,-2.3),tP(15.8,-1.4),tP(11.4,-1.4)],'#8a929c');tPoly(x,[tP(13.2,-2.4),tP(14,-2.4),tP(14,-2.3),tP(13.2,-2.3)],'#5a626c');
  tPoly(x,[tP(1.4,-3.4),tP(15.8,-3.4),tP(15.8,-2.4),tP(1.4,-2.4)],'#4a5058','#3a4048',1);
  x.strokeStyle='#f4f6fa';x.lineWidth=2;for(let i=3.2;i<14.4;i+=.9){x.beginPath();x.moveTo(...tP(i,-2.9));x.lineTo(...tP(i+.45,-2.9));x.stroke()}
  for(const i0 of [1.7,14.9])for(let k=0;k<5;k++){const j=-3.3+k*.2;tPoly(x,[tP(i0,j),tP(i0+.6,j),tP(i0+.6,j+.1),tP(i0,j+.1)],'#f4f6fa')}
  x.strokeStyle='#ffd23f';x.lineWidth=1.2;x.beginPath();x.moveTo(...tP(13.6,-2.4));x.lineTo(...tP(13.6,-1.85));x.lineTo(...tP(15.5,-1.85));x.stroke();
  decorGround(x,t,S.country);if(T.cenote)cenoteDraw(x,t);
  // İskele, tekne, şamandıra hattı (cenote'ta yok)
  if(!T.cenote){
  tPoly(x,[tP(1.2,4.3,3),tP(5.6,4.3,3),tP(5.6,5,3),tP(1.2,5,3)],'#a07848');tPoly(x,[tP(1.2,5,3),tP(5.6,5,3),tP(5.6,5,-1),tP(1.2,5,-1)],'#6a4a2a');
  x.strokeStyle='rgba(60,40,20,.4)';for(let i=1.5;i<5.6;i+=.3){x.beginPath();x.moveTo(...tP(i,4.3,3));x.lineTo(...tP(i,5,3));x.stroke()}
  for(const i of [1.3,2.6,3.9])for(const j of [4.3,5]){const [a,b]=tP(i,j,3);x.fillStyle='#5a3a22';x.fillRect(a-2,b,4,8)}
  decorBoat(x,t,S.country);
  x.strokeStyle='#ffd23f';x.lineWidth=1.5;x.setLineDash([4,3]);x.beginPath();x.moveTo(...tP(1.2,4.65,3));x.lineTo(...tP(.7,4.9,0));x.stroke();x.setLineDash([]);
  {const [a,b]=tP(1.6,6.2);const y=b+Math.sin(t*2)*1.5;x.fillStyle='#f4f6fa';x.beginPath();x.ellipse(a,y,6,3,0,0,7);x.fill();x.fillStyle='#8a6a4a';x.fillRect(a-.5,y-16,1.5,16);
    x.fillStyle='#e2312a';x.fillRect(a+1,y-16,11,8);x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.moveTo(a+1,y-16);x.lineTo(a+12,y-8);x.stroke()}}
  // Nesneler: derinliğe göre sıralı (binalar, ağaçlar, çeşme, lambalar)
  const obj=[];for(const k in TB)if(hasPlace(k))obj.push([TB[k].d,()=>{TB[k].draw(x,t);if(TWN.hot===k||TWN.hint===k)tHi(x,TB[k].out(),t,TWN.hot===k)}]);
  const TR=[[2,-3.9],[4.5,-3.85],[7,-3.9],[9.5,-3.85],[12,-3.9],[14.5,-3.85],[1.4,-1.6],[2.6,-.9],[4.8,-1.4],[6.4,-.7],[8,-1.5],[10.6,-.4],[2,1.6],[4,1.2],[6.5,1.3],[8.2,1.4],[15.2,3],[15.4,5],[10.2,3.4],[5.2,8.6],[5,10.4],[6.6,11.2],[8.9,10.6],[10.2,11.3],[15.2,8.2],[15.3,10.6],[14.9,11.4],[2.8,11.6],[4.6,11.5],[10.6,9],[8.6,8.8]];
  if(T.cenote)TR.push([1.2,1.6],[1.6,9.6],[3.6,10],[1,11],[3.8,2.2],[1.1,3.4],[4.6,8.6]);
  TR.forEach(([i,j],k)=>{if(inSlot(i,j,SLOT_A)||inSlot(i,j,SLOT_B))return;obj.push([i+j,()=>tTree(x,i,j,trees[k%2],.85+tRnd(k+3)*.35)])});
  decorObjs(x,t,S.country,obj);
  if(!hasPlace('uni'))thCamp(x,obj);
  if(!hasPlace('center'))thDiveCamp(x,obj);
  obj.push([9.5+6.15,()=>{const [a,b]=tP(9.5,6.15);x.fillStyle='#b8ad94';x.beginPath();x.ellipse(a,b,24,11,0,0,7);x.fill();x.fillStyle='#3aa8d0';x.beginPath();x.ellipse(a,b-3,19,8,0,0,7);x.fill();
    x.fillStyle='#cfc4aa';x.fillRect(a-3,b-18,6,15);for(let k=0;k<8;k++){const u=(t*1.4+k/8)%1,an=k/8*Math.PI*2;x.fillStyle='rgba(220,245,255,'+(1-u)+')';
      x.beginPath();x.arc(a+Math.cos(an)*u*14,b-20+u*u*18-Math.sin(u*Math.PI)*6+Math.sin(an)*u*4,1.6,0,7);x.fill()}}]);
  for(const [i,j] of [[8.3,5.1],[10.7,7.2],[4.5,6.7],[13.6,6.7]])obj.push([i+j,()=>{const [a,b]=tP(i,j);x.fillStyle='#2c3440';x.fillRect(a-1,b-26,2.5,26);
    const lg=x.createRadialGradient(a,b-28,0,a,b-28,12);lg.addColorStop(0,'rgba(255,230,140,.6)');lg.addColorStop(1,'rgba(255,230,140,0)');x.fillStyle=lg;x.fillRect(a-12,b-40,24,24);x.fillStyle='#ffe58a';x.fillRect(a-2.5,b-31,6,5)}]);
  // Uçak: apronda bekler, pistte -i yönünde hızlanır, kalkar ve falezin üstünden uzaklaşır (20 sn'de bir)
  const pl=tPlane(t);if(pl&&pl.z<30)obj.push([pl.i+pl.j-.01,()=>tPlaneDraw(x,pl)]);
  obj.sort((p,q)=>p[0]-q[0]).forEach(o=>o[1]());
  if(pl&&pl.z>=30)tPlaneDraw(x,pl);
  if(TWN.hot==='caves'||TWN.hint==='caves')tHi(x,T.cenote?cenRing(1.06):caveArc(1.12),t,TWN.hot==='caves')}
// Vurgu: üzerine gelinen (dolu sarı) ya da rehberin gösterdiği (nabız) yer
function tHi(x,pts,t,hot){x.save();x.lineJoin='round';x.strokeStyle=hot?'#ffd23f':'rgba(255,210,63,'+(.45+.45*Math.sin(t*4.5))+')';x.lineWidth=hot?3.5:3;
  x.shadowColor='rgba(255,210,63,.8)';x.shadowBlur=hot?14:8;x.beginPath();pts.forEach((p,k)=>k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.stroke();x.restore()}

const townLock=k=>!S.seen.trial&&k!=='center';
// Kasaba haritasını kurar: tuval + yer düğmeleri (tabela). Döngü yalnız kasaba açıkken döner.
function townBuild(box,places,go){box.innerHTML='';const cv=document.createElement('canvas'),dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=TWN.W*dpr;cv.height=TWN.H*dpr;cv.className='townmap';cv.setAttribute('aria-hidden','true');box.append(cv);const x=cv.getContext('2d');x.scale(dpr,dpr);
  const outs={caves:caveOut};for(const k in TB)outs[k]=()=>TB[k].out().concat(TB[k].ext());
  for(const [k,n,d] of places){const o=outs[k](),xs=o.map(p=>p[0]),ys=o.map(p=>p[1]),L=Math.min(...xs),R=Math.max(...xs),T=Math.min(...ys),Bm=Math.max(...ys);
    const b=el('button','place');b.dataset.k=k;b.title=n+': '+d;
    Object.assign(b.style,{left:L/TWN.W*100+'%',top:T/TWN.H*100+'%',width:(R-L)/TWN.W*100+'%',height:(Bm-T)/TWN.H*100+'%'});
    const pl=el('span','plate');pl.append(el('b','',n),el('span','small',d));b.append(pl);
    // Onboarding kilidi: check dive bitene kadar yalnız dalış okulu açılır
    if(townLock(k)){b.classList.add('locked');b.setAttribute('aria-disabled','true');b.title=n+': önce dalış okulunda check dive';pl.lastChild.textContent='🔒 Önce check dive';b.onclick=null;box.append(b);continue}
    b.onmouseenter=b.onfocus=()=>{TWN.hot=k};b.onmouseleave=b.onblur=()=>{if(TWN.hot===k)TWN.hot=null};b.onclick=()=>go(k);box.append(b)}
  cancelAnimationFrame(TWN.raf);const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;
  const loop=ts=>{if(S.scr!=='hub'||!cv.isConnected)return;TWN.raf=requestAnimationFrame(loop);if(ts-last<33)return;last=ts;
    const h=box.querySelector('.place.hint');TWN.hint=h?h.dataset.k:null;townDraw(x,still?0:ts/1000)};
  TWN.raf=requestAnimationFrame(loop)}

// Uçağın konumu: döngü 20 sn. 0–3 sn pist başında bekler (i=15.2), 3–9 sn hızlanır (i→6) ve i<10'da yükselir, 9–13 sn tırmanır, sonra görünmez
function tPlane(t){const u=t%20;let i,z;
  if(u<3){i=15.2;z=0}else if(u<13){const k=(u-3)/10;i=15.2-k*k*26;z=i<10?(10-i)*(10-i)*1.6:0}else return null;
  return {i,j:-2.9,z,a:Math.min(1,(13-u)*1.5),pitch:Math.min(.35,z/300)}}
function tPlaneDraw(x,p){const [a,b]=tP(p.i,p.j,p.z),sc=.75+Math.min(.5,p.z/400);x.save();x.globalAlpha=p.a;
  if(p.z>2){const [sa,sb]=tP(p.i,p.j);x.fillStyle='rgba(0,0,0,'+Math.max(0,.2-p.z/600)+')';x.beginPath();x.ellipse(sa,sb,16,5,0,0,7);x.fill()}
  // Kırmızı-beyaz havayolu stili (logo yok): beyaz gövde, açık gri ve geriye açılı kanatlar, gri motorlar, kırmızı dikey kuyruk.
  // Yerel eksende burun -x, kuyruk +x; kanat ve yatay stabilize uçları kuyruğa doğru (+x) kaçar.
  const r=.46+p.pitch;x.translate(a,b-4);x.scale(sc,sc);x.rotate(r);
  const wing=(y0,y1,x0,x1,x2,x3,c)=>{x.fillStyle=c;for(const s of [-1,1]){x.beginPath();x.moveTo(x0,y0*s);x.lineTo(x1,y1*s);x.lineTo(x2,y1*s);x.lineTo(x3,y0*s);x.closePath();x.fill()}};
  wing(0,15,-5,5,9,5,'#dfe3e8');wing(0,6.5,15,20,22.5,20,'#dfe3e8');
  x.fillStyle='#9aa2ad';for(const s of [-1,1]){x.beginPath();x.ellipse(-.5,7*s,3.4,1.5,0,0,7);x.fill()}
  x.fillStyle='#f7f8fa';x.beginPath();x.ellipse(0,0,22,3.6,0,0,7);x.fill();x.fillStyle='rgba(0,0,0,.08)';x.beginPath();x.ellipse(0,1.2,21,2.2,0,0,Math.PI);x.fill();
  x.fillStyle='#2b2f36';x.beginPath();x.ellipse(-18.6,0,1.6,1.9,0,0,7);x.fill();
  // dikey kuyruk ekranda yukarı yükselir: yerel eksende ekran yukarısı (-sin r, -cos r)
  const dx=-Math.sin(r)*9,dy=-Math.cos(r)*9;x.fillStyle='#c8102e';x.beginPath();x.moveTo(14,0);x.lineTo(19+dx,dy);x.lineTo(23+dx,dy);x.lineTo(22,0);x.closePath();x.fill();
  x.restore()}

// --- Ülkeye özgü yerler ve süsler ---
// A yuvası (çizimde i 1.4–4.6, haritada sağa kaydırılır: i 4.8–8): Türkiye çay bahçesi, Meksika agave tarlası, Fransa bağ, Tayland pirinç tarlası
// B yuvası (çizimde i 4.8–8.6, haritada sola kaydırılır: i 1.4–5.2): Türkiye cami ve minare, Meksika Maya piramidi, Fransa çan kuleli kilise, Tayland altın yatan Buda heykeli
// Meydan: Türkiye bayrak, Meksika kağıt süs ipleri (papel picado), Fransa kafe şemsiyeleri, Tayland ruh evi ve fenerler
const SLOT_A=[1.3,-2.3,4.7,0],SLOT_B=[4.7,-2.3,8.7,0];
const inSlot=(i,j,s)=>i>=s[0]&&i<=s[2]&&j>=s[1]&&j<=s[3];
// Silindir (ekranda dikey): taban noktası, yarıçap, yükseklik
function tCyl(x,a,b,r,h,c,top){x.fillStyle=c;x.fillRect(a-r,b-h,2*r,h);x.beginPath();x.ellipse(a,b,r,r*.45,0,0,Math.PI);x.fill();
  x.fillStyle='rgba(0,0,0,.15)';x.fillRect(a+r*.3,b-h,r*.7,h);x.fillStyle=top||tShade(c,1.1);x.beginPath();x.ellipse(a,b-h,r,r*.45,0,0,7);x.fill()}
function tFlag(x,a,b,h,draw){x.fillStyle='#8a8f98';x.fillRect(a-1,b-h,2,h);x.save();x.translate(a+1,b-h);draw();x.restore()}

function decorGround(x,t,c){x.save();x.translate(3.4*TWN.A,3.4*TWN.B);decorGround0(x,t,c);x.restore()}
function decorGround0(x,t,c){
  if(c==='mx'){// Agave tarlası: sıra sıra mavi-yeşil rozetler (nesne olarak çizilir), toprak zemin
    tPoly(x,[tP(1.5,-2.1),tP(4.5,-2.1),tP(4.5,-.3),tP(1.5,-.3)],'#c8a878')}
  if(c==='fr')tPoly(x,[tP(1.5,-2.1),tP(4.5,-2.1),tP(4.5,-.3),tP(1.5,-.3)],'#b89a6a');
  if(c==='th'){// Pirinç tarlası: sulu, set aralı parseller
    for(let a=0;a<3;a++)for(let b=0;b<2;b++){const i0=1.5+a,j0=-2.1+b*.95;tPoly(x,[tP(i0,j0),tP(i0+.92,j0),tP(i0+.92,j0+.85),tP(i0,j0+.85)],'#8fc87a','#6a8a4a',2);
      x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.beginPath();x.moveTo(...tP(i0+.2,j0+.3));x.lineTo(...tP(i0+.5,j0+.3));x.stroke();
      x.fillStyle='#4f9a3a';for(let k=0;k<12;k++){const [pa,pb]=tP(i0+.1+(k%4)*.22,j0+.12+Math.floor(k/4)*.25);x.fillRect(pa-1,pb-5,2,5)}}}
  if(c==='tr'){// Çay bahçesi zemini: çakıl
    tPoly(x,[tP(1.6,-2),tP(4.4,-2),tP(4.4,-.4),tP(1.6,-.4)],'#d9cfb4','#b8a982',1)}}

function decorObjs(x,t,c,obj){const P=(d,f)=>obj.push([d,f]);
  // Yuvalar yer değiştirir: simge yapı solda (B → i −3.4), tarla/bahçe sağda (A → i +3.4); kaydırma ekranda öteleme olarak uygulanır
  const sh=(di,d,f)=>obj.push([d+di,()=>{x.save();x.translate(di*TWN.A,di*TWN.B);f();x.restore()}]),PA=(d,f)=>sh(3.4,d,f),PB=(d,f)=>sh(-3.4,d,f);
  if(c==='tr'){
    // Çay bahçesi: masalar, tabureler, ince belli bardaklar, semaver
    for(const [i,j] of [[2.2,-1.6],[3.4,-1.6],[2.2,-.8],[3.4,-.8]])PA(i+j,()=>{const [a,b]=tP(i,j);x.fillStyle='#6a4a2a';x.fillRect(a-1,b-10,2,10);
      x.fillStyle='#f4f0e6';x.beginPath();x.ellipse(a,b-10,9,4,0,0,7);x.fill();x.fillStyle='#c0392b';x.fillRect(a-4,b-15,2,4);x.fillRect(a+2,b-15,2,4);
      for(const s of [-1,1]){x.fillStyle='#2f6fb0';x.fillRect(a+s*12-2,b-5,5,5)}});
    PA(4.2-1.9,()=>{const [a,b]=tP(4.2,-1.9);tCyl(x,a,b,5,16,'#c8a040');x.fillStyle='#8a6a20';x.fillRect(a-1,b-22,2,6)});
    // Cami: kubbe ve minare
    PB(8.4-.3,()=>{tBox(x,5.2,-2,7.4,-.4,0,30,'#f0eadc');tBox(x,5.1,-2.1,7.5,-.3,30,33,'#ddd4c0');
      for(let k=0;k<4;k++){const i=5.45+k*.5;const [a,b]=tP(i,-.4,10);x.fillStyle='#3a5a7a';x.beginPath();x.moveTo(a-4,b);x.lineTo(a-4,b-10);x.arc(a,b-10,4,Math.PI,0);x.lineTo(a+4,b);x.fill()}
      const [ca,cb]=tP(6.3,-1.2,33);x.fillStyle='#e6dfd0';x.fillRect(ca-20,cb-8,40,8);const dg=x.createLinearGradient(ca-22,0,ca+22,0);dg.addColorStop(0,'#a8b8c8');dg.addColorStop(1,'#6a7a8a');
      x.fillStyle=dg;x.beginPath();x.ellipse(ca,cb-8,22,22,0,Math.PI,0);x.fill();x.fillStyle='#d8b040';x.fillRect(ca-1,cb-38,2,8);
      // Minare
      const [ma,mb]=tP(7.9,-.5);x.fillStyle='#f4efe4';x.fillRect(ma-4,mb-96,8,96);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(ma+1,mb-96,3,96);
      x.fillStyle='#ddd4c0';x.fillRect(ma-7,mb-72,14,4);x.fillStyle='#8a9aaa';x.beginPath();x.moveTo(ma-5,mb-96);x.lineTo(ma,mb-118);x.lineTo(ma+5,mb-96);x.fill();
      x.fillStyle='#d8b040';x.fillRect(ma-.5,mb-124,1.5,6)});
    // Bayrak (ay yıldız)
    P(15.5+7.2,()=>{const [a,b]=tP(15.5,7.2);tFlag(x,a,b,58,()=>{const w=26+Math.sin(t*3)*1.5;x.fillStyle='#e30a17';x.fillRect(0,0,w,17);
      x.fillStyle='#fff';x.beginPath();x.arc(9,8.5,5,0,7);x.fill();x.fillStyle='#e30a17';x.beginPath();x.arc(10.5,8.5,4,0,7);x.fill();
      x.fillStyle='#fff';x.beginPath();for(let k=0;k<5;k++){const an=-Math.PI/2+k*4*Math.PI/5;x.lineTo(16+Math.cos(an)*2.4,8.5+Math.sin(an)*2.4)}x.fill()})})}
  if(c==='mx'){
    // Agave
    for(let a=0;a<4;a++)for(let b=0;b<3;b++){const i=1.8+a*.8,j=-1.9+b*.6;PA(i+j,()=>{const [pa,pb]=tP(i,j);x.fillStyle='#6a9aa0';
      for(let k=0;k<7;k++){const an=Math.PI+k*Math.PI/6;x.beginPath();x.moveTo(pa-2,pb);x.lineTo(pa+Math.cos(an)*11,pb+Math.sin(an)*9-2);x.lineTo(pa+2,pb);x.fill()}
      x.fillStyle='#82b4b8';x.beginPath();x.moveTo(pa-1.5,pb);x.lineTo(pa,pb-12);x.lineTo(pa+1.5,pb);x.fill()})}
    // Maya piramidi: basamaklı, önde merdiven, tepede tapınak
    PB(8.6-.2,()=>{const base='#d6c49a';for(let k=0;k<4;k++){const d=k*.35;tBox(x,5+d,-2.2+d,8.4-d,-.3-d,k*16,k*16+16,tShade(base,1-k*.03))}
      tPoly(x,[tP(6.3,-.3,0),tP(7.1,-.3,0),tP(7.1,-1.35,64),tP(6.3,-1.35,64)],'#c4b086');
      x.strokeStyle='rgba(90,70,40,.35)';x.lineWidth=1;for(let z=4;z<64;z+=5){x.beginPath();x.moveTo(...tP(6.3,-.3-z/64*1.05,z));x.lineTo(...tP(7.1,-.3-z/64*1.05,z));x.stroke()}
      tBox(x,6.15,-1.65,7.25,-.85,64,84,'#e2d2a8');tWinL(x,-.85,6.5,6.9,64,78,'#3a2a1a');tBox(x,6.05,-1.75,7.35,-.75,84,88,'#b89a6a')});
    // Kağıt süs ipleri meydanın üstünde
    P(99,()=>{const cols=['#ff4f8a','#ffd23f','#3fd0a0','#4aa8ff','#ff8a2a','#b06aff'];
      for(const [p0,p1] of [[tP(8.3,5.1,30),tP(10.7,7.2,30)],[tP(8.3,7.2,30),tP(10.7,5.1,30)]]){x.strokeStyle='#5a4a3a';x.lineWidth=1;x.beginPath();
        const N=10,pt=u=>[p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u+Math.sin(u*Math.PI)*12];x.moveTo(...pt(0));for(let k=1;k<=N;k++)x.lineTo(...pt(k/N));x.stroke();
        for(let k=1;k<N;k++){const [a,b]=pt(k/N),sw=Math.sin(t*2.4+k)*1.2;x.fillStyle=cols[k%cols.length];x.beginPath();x.moveTo(a-4,b);x.lineTo(a+4,b);x.lineTo(a+3+sw,b+9);x.lineTo(a-3+sw,b+9);x.fill()}}})}
  if(c==='fr'){
    // Bağ: sıra sıra asmalar
    for(let a=0;a<6;a++)PA(1.6+a*.5-1.2,()=>{for(let k=0;k<7;k++){const [pa,pb]=tP(1.7+a*.5,-2+k*.26);x.fillStyle='#6a4a2a';x.fillRect(pa-.5,pb-9,1.5,9);
      x.fillStyle=k%2?'#5a8a3a':'#4f7e34';x.beginPath();x.arc(pa,pb-10,4,0,7);x.fill()}});
    // Kilise: taş nef, arduvaz çatı, çan kulesi ve saat
    PB(8.4-.3,()=>{const i0=5,i1=7.4,j0=-1.7,j1=-.4,h=32;tBox(x,i0,j0,i1,j1,0,h,'#ddd2b8');
      tPoly(x,[tP(i0,j0,h),tP(i1,j0,h),tP(i1,(j0+j1)/2,h+22),tP(i0,(j0+j1)/2,h+22)],'#5a6470');tPoly(x,[tP(i0,(j0+j1)/2,h+22),tP(i1,(j0+j1)/2,h+22),tP(i1,j1,h),tP(i0,j1,h)],'#6a7480');
      tPoly(x,[tP(i1,j1,h),tP(i1,j0,h),tP(i1,(j0+j1)/2,h+22)],'#d2c6aa');
      for(let k=0;k<3;k++)tWinL(x,j1,i0+.4+k*.7,i0+.65+k*.7,10,24,'#4a6a8a');
      tBox(x,7.4,-1.5,8.2,-.7,0,78,'#d8ccb0');const [ka,kb]=tP(7.8,-.7,62);x.fillStyle='#f6f0e0';x.beginPath();x.arc(ka-6,kb,6,0,7);x.fill();
      x.strokeStyle='#2a2a2a';x.lineWidth=1;x.beginPath();x.moveTo(ka-6,kb);x.lineTo(ka-6,kb-4);x.moveTo(ka-6,kb);x.lineTo(ka-3,kb+1);x.stroke();
      tWinL(x,-.7,7.6,7.95,44,54,'#3a3a3a');const T0=tP(7.4,-1.5,78),T1=tP(8.2,-1.5,78),T2=tP(8.2,-.7,78),T3=tP(7.4,-.7,78),A=tP(7.8,-1.1,118);
      tPoly(x,[T3,T2,A],'#6a7480');tPoly(x,[T2,T1,A],'#525c68');x.fillStyle='#d8b040';x.fillRect(A[0]-.5,A[1]-8,1.5,8)});
    // Kafe şemsiyeleri
    for(const [i,j] of [[8.8,6.85],[10.25,5.5]])P(i+j,()=>{const [a,b]=tP(i,j);x.fillStyle='#5a4a3a';x.fillRect(a-1,b-24,2,24);
      x.fillStyle='#f4f0e6';x.beginPath();x.ellipse(a,b-4,8,3.5,0,0,7);x.fill();
      for(let k=0;k<8;k++){x.fillStyle=k%2?'#fff':'#c8322a';x.beginPath();x.moveTo(a,b-30);const a0=k/8*Math.PI*2,a1=(k+1)/8*Math.PI*2;
        x.lineTo(a+Math.cos(a0)*16,b-24+Math.sin(a0)*6);x.lineTo(a+Math.cos(a1)*16,b-24+Math.sin(a1)*6);x.fill()}})}
  if(c==='th'){
    // Yatan Buda: altın yaldızlı dev heykel, beyaz kaidede sağ yanına uzanmış; başı (sağda) eline ve mozaik yastığa dayalı, ayaklar üst üste
    PB(8.4-.3,()=>{tBox(x,4.8,-2.1,8.7,-.2,0,5,'#ece6d6','#f6f2e6');tBox(x,4.6,-2.3,8.9,0,0,1,'#c8bfa8');
      const I0=4.95,I1=8.35,jb=-.6,jt=-1.3,z0=5;
      // boy boyunca yükseklik profili (0 ayak → 1 baş): ayaklar, bacak, kalça, bel, omuz
      const H=u=>u<.05?9+u*60:u<.42?12+(u-.05)/.37*12:u<.52?24+Math.sin((u-.42)/.1*Math.PI)*3:u<.6?24-(u-.52)*40:u<.8?21+(u-.6)/.2*9:30-(u-.8)*20;
      const N=30,top=[],bot=[];for(let k=0;k<=N;k++){const u=k/N*.86,i=I0+(I1-I0)*u;top.push(tP(i,jt+(jb-jt)*.35,z0+H(u)));bot.push(tP(i,jb,z0))}
      const [ga,gb]=tP(I0,jt,z0+40),[gc,gd]=tP(I1,jb,z0),gg=x.createLinearGradient(ga,gb,gc,gd);gg.addColorStop(0,'#fff2a8');gg.addColorStop(.35,'#f0c23a');gg.addColorStop(.7,'#d49a1c');gg.addColorStop(1,'#a8740e');
      x.fillStyle=gg;x.beginPath();x.moveTo(...bot[0]);top.forEach(p=>x.lineTo(...p));for(let k=N;k>=0;k--)x.lineTo(...bot[k]);x.closePath();x.fill();
      x.strokeStyle='rgba(140,90,10,.55)';x.lineWidth=1;x.stroke();
      // cübbe kıvrımları ve ayak tabanları
      // sırtta parlak şerit (yaldız ışığı) ve altta gölge
      x.strokeStyle='rgba(255,248,200,.75)';x.lineWidth=2;x.beginPath();top.forEach((p,k)=>k?x.lineTo(p[0],p[1]+2.5):x.moveTo(p[0],p[1]+2.5));x.stroke();
      x.fillStyle='rgba(120,70,0,.28)';x.beginPath();x.moveTo(...bot[0]);bot.forEach(p=>x.lineTo(...p));for(let k=N;k>=0;k--)x.lineTo(bot[k][0],bot[k][1]-4);x.closePath();x.fill();
      {const sh=I0+(I1-I0)*.74,hp=I0+(I1-I0)*.47;x.strokeStyle='#b07a12';x.lineWidth=2.2;x.beginPath();x.moveTo(...tP(sh,jt+(jb-jt)*.4,z0+H(.74)-2));x.quadraticCurveTo(...tP((sh+hp)/2,jt+(jb-jt)*.5,z0+H(.6)+1),...tP(hp,jt+(jb-jt)*.45,z0+H(.47)-1));x.stroke();
        x.strokeStyle='rgba(255,240,170,.7)';x.lineWidth=1.2;x.beginPath();x.moveTo(...tP(I0+.1,jb,z0+1.5));x.lineTo(...tP(I1-.2,jb,z0+1.5));x.stroke()}
      {const [fa,fb]=tP(I0,jb+.02,z0+6);x.fillStyle='#ffe58a';x.beginPath();x.ellipse(fa-1,fb-1,2.6,5,.3,0,7);x.fill();x.beginPath();x.ellipse(fa+2,fb-5,2.6,5,.3,0,7);x.fill()}
      // yastık (mozaik) ve el
      tBox(x,8.0,-1.35,8.6,-.55,z0,z0+12,'#2f5fa8','#3f74c4');x.fillStyle='rgba(255,210,63,.8)';for(let k=0;k<5;k++){const [a,b]=tP(8.05+k*.11,-.55,z0+6);x.fillRect(a-1,b-1,2,2)}
      // baş: alnı ve topuzu +i yönüne (yatıyor), yüz izleyiciye dönük, gözler kapalı, uzun kulak memesi
      const [ha,hb]=tP(8.3,-.95,z0+27),hr=13;const hg=x.createRadialGradient(ha-4,hb-5,2,ha,hb,hr+3);hg.addColorStop(0,'#fff0a0');hg.addColorStop(1,'#c88e16');
      x.fillStyle=hg;x.beginPath();x.ellipse(ha,hb,hr,hr*1.12,-.5,0,7);x.fill();
      x.fillStyle='#7a5410';for(let k=0;k<9;k++){const an=-1.9+k*.28;x.beginPath();x.arc(ha+Math.cos(an)*hr*.88,hb+Math.sin(an)*hr*.95,1.6,0,7);x.fill()}
      x.fillStyle='#e8b838';x.beginPath();x.moveTo(ha+hr*.55,hb-hr*.85);x.quadraticCurveTo(ha+hr*1.5,hb-hr*1.5,ha+hr*1.75,hb-hr*1.9);x.quadraticCurveTo(ha+hr*1.1,hb-hr*.9,ha+hr*.9,hb-hr*.45);x.fill(); // alev biçimli tepe süsü
      x.strokeStyle='#6a4808';x.lineWidth=1.3;x.lineCap='round';x.beginPath();x.moveTo(ha-7,hb-1);x.quadraticCurveTo(ha-4,hb+1,ha-1,hb-1.5);x.moveTo(ha+1,hb-4);x.quadraticCurveTo(ha+4,hb-2,ha+6,hb-6);x.stroke();
      x.beginPath();x.moveTo(ha-2,hb+6);x.quadraticCurveTo(ha+1,hb+8,ha+4,hb+4);x.stroke();
      x.fillStyle='#d49a1c';x.beginPath();x.ellipse(ha-hr*.95,hb+3,3,8,-.4,0,7);x.fill();
      // altın parıltı
      const sp=x.createRadialGradient(ha,hb,4,ha,hb,46);sp.addColorStop(0,'rgba(255,236,150,.35)');sp.addColorStop(1,'rgba(255,236,150,0)');x.fillStyle=sp;x.fillRect(ha-46,hb-46,92,92)});
    // Ruh evi (san phra phum) ve fenerler
    P(15.5+7.2,()=>{const [a,b]=tP(15.5,7.2);x.fillStyle='#d8c8a8';x.fillRect(a-1.5,b-22,3,22);x.fillStyle='#e8b838';x.fillRect(a-8,b-30,16,8);
      x.fillStyle='#c83a2a';x.beginPath();x.moveTo(a-11,b-30);x.lineTo(a,b-40);x.lineTo(a+11,b-30);x.fill();x.fillStyle='#ff8ab0';x.beginPath();x.arc(a-5,b-22,2,0,7);x.arc(a+5,b-22,2,0,7);x.fill()});
    P(99,()=>{for(const [p0,p1] of [[tP(8.3,5.1,30),tP(10.7,7.2,30)]]){const pt=u=>[p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u+Math.sin(u*Math.PI)*10];
      x.strokeStyle='#3a2a1a';x.lineWidth=1;x.beginPath();x.moveTo(...pt(0));for(let k=1;k<=8;k++)x.lineTo(...pt(k/8));x.stroke();
      for(let k=1;k<8;k++){const [a,b]=pt(k/8);x.fillStyle=k%2?'#e83a2a':'#ffb020';x.beginPath();x.ellipse(a,b+6,4,5,0,0,7);x.fill();x.fillStyle='rgba(255,220,120,.35)';x.beginPath();x.arc(a,b+6,8,0,7);x.fill()}}})}}

// Göldeki tekne ülkeye göre: Türkiye kayık, Fransa kanolar, Tayland uzun kuyruklu tekne
function decorBoat(x,t,c){const bob=Math.sin(t*1.6)*1.5;
  if(c==='fr'){for(const [i,j,col] of [[2.6,7.6,'#e2312a'],[3.1,8.5,'#ffd23f'],[2.1,9.2,'#3fa04a']]){const [a,b]=tP(i,j);x.save();x.translate(a,b+bob*(j%2?1:-1));x.rotate(.46);
    x.fillStyle=col;x.beginPath();x.ellipse(0,0,18,3.5,0,0,7);x.fill();x.fillStyle='#1a1430';x.beginPath();x.ellipse(-3,0,3,1.6,0,0,7);x.fill();x.strokeStyle='#6a4a2a';x.lineWidth=1.5;x.beginPath();x.moveTo(-12,-6);x.lineTo(6,6);x.stroke();x.restore()}return}
  if(c==='th'){const [a,b]=tP(2.4,8.6);x.save();x.translate(a,b+bob);x.rotate(.46);x.fillStyle='#b8783a';x.beginPath();x.moveTo(-34,-2);x.quadraticCurveTo(0,8,30,-1);x.lineTo(34,-9);x.quadraticCurveTo(0,2,-34,-2);x.fill();
    x.fillStyle='#ff4f8a';x.fillRect(30,-14,3,6);x.fillStyle='#ffd23f';x.fillRect(33,-14,3,6);x.fillStyle='#3a3a3a';x.fillRect(-36,-6,6,5);x.strokeStyle='#5a5a5a';x.lineWidth=1.5;x.beginPath();x.moveTo(-33,-3);x.lineTo(-48,4);x.stroke();x.restore();return}
  {const [a,b]=tP(2.8,8.2);x.save();x.translate(a,b+bob);x.fillStyle='#f4f6fa';x.beginPath();x.moveTo(-26,-14);x.lineTo(22,10);x.quadraticCurveTo(28,14,20,16);x.lineTo(-24,-6);x.closePath();x.fill();
    x.fillStyle='#d8322a';x.beginPath();x.moveTo(-24,-6);x.lineTo(20,16);x.lineTo(19,18);x.lineTo(-25,-4);x.fill();x.fillStyle='#2f6fb0';x.fillRect(-6,-6,10,8);x.restore()}}

// Meksika: göl yerine cenote (yuvarlak çöküntü, dik duvarlar, turkuaz su, sarkan kökler, ahşap merdiven); mağara ağzı iç duvarda
const CEN={i:2.6,j:5.7,ri:1.9,rj:2.5,D:46};
const cenRing=(k,dz=0)=>{const p=[];for(let a=0;a<Math.PI*2;a+=Math.PI/24)p.push(tP(CEN.i+Math.cos(a)*CEN.ri*k,CEN.j+Math.sin(a)*CEN.rj*k,dz));return p};
function cenoteDraw(x,t){tPoly(x,cenRing(1.18),'#d8c9a0');tPoly(x,cenRing(1.06),'#c4b286');
  const hole=cenRing(1);x.save();x.beginPath();hole.forEach((p,k)=>k?x.lineTo(...p):x.moveTo(...p));x.closePath();x.clip();
  const [ca,cb]=tP(CEN.i,CEN.j);const g=x.createLinearGradient(0,cb-60,0,cb+40);g.addColorStop(0,'#8a7a58');g.addColorStop(1,'#4a4030');x.fillStyle=g;x.fillRect(ca-200,cb-120,400,240);
  x.strokeStyle='rgba(40,30,20,.25)';x.lineWidth=1;for(let y=cb-60;y<cb+40;y+=9){x.beginPath();x.moveTo(ca-200,y);x.lineTo(ca+200,y+3);x.stroke()}
  const wat=cenRing(.9).map(p=>[p[0],p[1]+CEN.D]);const wg=x.createRadialGradient(ca,cb+CEN.D,4,ca,cb+CEN.D,90);wg.addColorStop(0,'#0a5a6a');wg.addColorStop(.5,'#18b8c8');wg.addColorStop(1,'#6ae8e0');tPoly(x,wat,wg);
  // Mağara ağzı: arka iç duvarda, su seviyesinde
  const [ba,bb]=tP(CEN.i-.62*CEN.ri,CEN.j-.62*CEN.rj);const wy=bb+CEN.D;x.fillStyle='#05070c';x.beginPath();x.moveTo(ba-22,wy);x.quadraticCurveTo(ba-20,wy-30,ba,wy-32);x.quadraticCurveTo(ba+20,wy-30,ba+22,wy);x.fill();
  x.fillStyle='rgba(40,180,200,.4)';x.beginPath();x.ellipse(ba,wy,20,4,0,0,7);x.fill();
  // Işık huzmeleri ve dalgacıklar
  x.fillStyle='rgba(255,255,220,.08)';x.beginPath();x.moveTo(ca-60,cb-60);x.lineTo(ca-10,cb-60);x.lineTo(ca+30,cb+CEN.D+10);x.lineTo(ca-20,cb+CEN.D+10);x.fill();
  x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1.2;for(let k=0;k<8;k++){const ph=t*1.3+k;const px=ca-40+tRnd(k)*80,py=cb+CEN.D-6+tRnd(k+9)*20;x.globalAlpha=.3+.3*Math.sin(ph);x.beginPath();x.moveTo(px-5,py);x.lineTo(px+5,py);x.stroke()}x.globalAlpha=1;
  // Şamandıra
  {const [a,b]=[ba+14,wy+10+Math.sin(t*2)*1.2];x.fillStyle='#f4f6fa';x.beginPath();x.ellipse(a,b,5,2.5,0,0,7);x.fill();x.fillStyle='#8a6a4a';x.fillRect(a-.5,b-13,1.5,13);x.fillStyle='#e2312a';x.fillRect(a+1,b-13,9,6);x.strokeStyle='#fff';x.lineWidth=1.2;x.beginPath();x.moveTo(a+1,b-13);x.lineTo(a+10,b-7);x.stroke()}
  x.restore();
  // Sarkan kökler ve sarmaşıklar (arka kenardan)
  x.strokeStyle='#3f7a3a';x.lineWidth=1.5;for(let k=0;k<14;k++){const an=Math.PI+.3+k*(Math.PI-.6)/13,[a,b]=tP(CEN.i+Math.cos(an)*CEN.ri,CEN.j+Math.sin(an)*CEN.rj),L=14+tRnd(k)*26;
    x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+3+Math.sin(t+k)*2,b+L*.5,a+1,b+L);x.stroke()}
  // Ahşap merdiven: ön kenardan suya
  const [s0a,s0b]=tP(CEN.i+.75*CEN.ri,CEN.j+.62*CEN.rj);x.fillStyle='#8a6a42';for(let k=0;k<7;k++){x.fillRect(s0a-14-k*3,s0b-4+k*6.5,20,3)}
  x.strokeStyle='#6a4a2a';x.lineWidth=2;x.beginPath();x.moveTo(s0a-14,s0b-4);x.lineTo(s0a-35,s0b+40);x.moveTo(s0a+6,s0b-4);x.lineTo(s0a-15,s0b+40);x.stroke()}

// Tayland: üniversite ve müze yerine kurtarma kampı. Çadırlar (sırt i yönünde), pompa ve jeneratör, tüp yığını, komuta çadırı
function tTent(x,i0,j0,i1,j1,h,c){const jm=(j0+j1)/2;
  tPoly(x,[tP(i0,j0,0),tP(i1,j0,0),tP(i1,jm,h),tP(i0,jm,h)],tShade(c,.75));
  tPoly(x,[tP(i0,j1,0),tP(i1,j1,0),tP(i1,jm,h),tP(i0,jm,h)],c,'rgba(0,0,0,.18)',1);
  tPoly(x,[tP(i1,j0,0),tP(i1,j1,0),tP(i1,jm,h)],tShade(c,.62));
  tPoly(x,[tP(i1,jm-.18,0),tP(i1,jm+.18,0),tP(i1,jm,h*.55)],'rgba(20,20,30,.55)')}
function thCamp(x,obj){
  const tent=(i0,j0,i1,j1,h,c,deco)=>obj.push([i1+j1,()=>{tTent(x,i0,j0,i1,j1,h,c);if(deco)deco()}]);
  tent(10.6,1.4,11.9,2.6,22,'#2f6fb0');
  tent(12.4,1.4,13.9,2.8,26,'#f2f2f2',()=>{const [a,b]=tP(13.15,2.8,12);x.fillStyle='#d8322a';x.fillRect(a-5,b-2,10,4);x.fillRect(a-2,b-5,4,10)}); // sağlık çadırı
  tent(10.8,3.2,12.4,4.4,22,'#e8833a');
  // komuta çadırı ve araçlar (eski müze yeri)
  tent(11.2,7.4,13.6,9.2,30,'#e9e2cc',()=>{const [a,b]=tP(12.4,9.2,16);x.fillStyle='#1a1430';x.font='bold 9px Nunito,system-ui';x.textAlign='center';x.fillText('KURTARMA',a,b)});
  obj.push([14.2+10.4,()=>{tBox(x,12.6,9.6,14.2,10.4,0,14,'#c8c2b0','#d8d2c0');tBox(x,12.6,9.6,13.1,10.4,14,22,'#c8c2b0','#e8e2d0')}]); // kamyonet
  obj.push([12.2+10.6,()=>{tBox(x,11.4,9.9,12.2,10.6,0,10,'#3a404c');const [a,b]=tP(11.8,10.6,6);x.fillStyle='#ffd23f';x.fillRect(a-4,b-2,8,3)}]); // jeneratör
  // tüp yığını
  for(const [i,j] of [[13.7,3.6],[13.95,3.75],[13.5,3.9],[13.75,4.05]])obj.push([i+j,()=>{const [a,b]=tP(i,j);x.fillStyle='#c8ccd4';x.fillRect(a-2.5,b-14,5,14);x.fillStyle='#ffd23f';x.fillRect(a-2.5,b-16,5,3)}]);
  // pompa hortumu mağaraya doğru
  obj.push([6,()=>{x.strokeStyle='#2a2a2a';x.lineWidth=2;x.beginPath();x.moveTo(...tP(11.4,10.2,2));x.bezierCurveTo(...tP(9,9,0),...tP(6,6,0),...tP(3.4,4.6,0));x.stroke()}])}

// Tayland: dalış okulu yerine kurtarma dalış ekibinin çadırı, tüp rafı, kompresör ve dalış bayrağı
function thDiveCamp(x,obj){
  obj.push([8.2+4.6,()=>{tTent(x,5.8,2.8,8.2,4.6,34,'#1f5f9a');const [a,b]=tP(7,4.6,24);x.fillStyle='#fff';x.font='bold 8px Nunito,system-ui';x.textAlign='center';x.fillText('DALIŞ EKİBİ',a,b)}]);
  obj.push([7.9+5.3,()=>{tBox(x,6,4.9,7.9,5.3,0,3,'#5a3d28');for(let k=0;k<7;k++){const [a,b]=tP(6.2+k*.25,5.1,3);x.fillStyle=k%3?'#c8ccd4':'#9be564';x.fillRect(a-2.5,b-15,5,15);x.fillStyle='#2a2f38';x.fillRect(a-1.5,b-18,3,3)}}]); // tüp rafı
  obj.push([5.6+5.1,()=>{tBox(x,5,4.5,5.6,5.1,0,12,'#c0392b');const [a,b]=tP(5.3,5.1,8);x.fillStyle='#ffd23f';x.fillRect(a-3,b-2,6,3)}]); // kompresör
  obj.push([8.7+2.8,()=>{const [a,b]=tP(8.7,2.8);x.fillStyle='#8a6a4a';x.fillRect(a-1,b-70,2.5,70);x.fillStyle='#e2312a';x.fillRect(a+1.5,b-70,24,16);x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(a+1.5,b-70);x.lineTo(a+25.5,b-54);x.stroke()}])}
