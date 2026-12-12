// --- Ekipman ikonları: dükkan ve envanter için çizgi film stili (kalın kontur, canlı renk) ---
// gearIcon(c,k,w,h): k katalog anahtarı. Çizim 64x64'lük bir kutuya göre yapılır ve tuvale ölçeklenir.
const GINK='#1a1430',STEEL='#b8c4d0',STAGEG='#6fdc8c';
function gearIcon(c,k,w,h){
  c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);const s=Math.min(w,h)/64;c.scale(s,s);
  c.lineJoin='round';c.lineCap='round';
  const sh=(fill,f,lw)=>{c.beginPath();f();if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=GINK;c.lineWidth=lw||2.5;c.stroke()};
  const pill=(x,y,ww,hh,col)=>sh(col,()=>c.roundRect(x,y,ww,hh,Math.min(ww,hh)/2));
  const shine=(x,y,ww,hh)=>{c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.roundRect(x,y,ww,hh,ww/2);c.fill()};
  const valve=(x,y)=>{sh('#5b6478',()=>c.rect(x-3,y-5,6,6));sh('#5b6478',()=>c.rect(x-6,y-8,12,4))};
  // dikey tüp: üstte vana
  const tank=(x,ww,col)=>{pill(x-ww/2,-20,ww,44,col);shine(x-ww/2+3,-14,3,26);valve(x,-21)};
  // düz dipli tüp (11 L tek, stage, sidemount): üstü yuvarlak, dibi düz
  const flat=(x,y,ww,hh,col)=>sh(col,()=>c.roundRect(x,y,ww,hh,[ww/2,ww/2,2,2]));
  switch(k){
    case 'single':flat(-9,-20,18,44,STEEL);shine(-6,-14,3,26);valve(0,-21);break;
    case 's15':pill(-11,-24,22,48,STEEL);shine(-8,-18,3,30);valve(0,-25);break;
    case 'twin':tank(-9,16,STEEL);tank(9,16,STEEL);sh('#5b6478',()=>c.rect(-11,-29,22,4));break;
    case 'side':// iki yan tüp, yatay asılı
      for(const y of [-14,4]){sh(STEEL,()=>c.roundRect(-26,y,48,12,[2,6,6,2]));shine(-20,y+2,24,3);sh('#5b6478',()=>c.rect(22,y+3,6,6))}
      c.strokeStyle=GINK;c.lineWidth=2;c.beginPath();c.moveTo(-14,-2);c.lineTo(-14,4);c.moveTo(10,-2);c.lineTo(10,4);c.stroke();break;
    case 'cmccr':// göğse takılan CCR (Symbios'u andırır): kompakt gövde, omuzlarda iki karşı akciğer, ağızlığa iki hortumlu döngü, altında küçük O2 tüpü
      for(const s of [-1,1])sh('#4a5260',()=>c.ellipse(s*13,-16,10,6,s*.35,0,7));
      sh('#f4f6fa',()=>c.roundRect(-14,17,28,8,[4,1.5,1.5,4]));c.fillStyle='#e8eef4';c.fillRect(-12,19,3,4);sh('#5b6478',()=>c.rect(14,19,4,4),2); // O2 tüpü (yatay, beyaz)
      sh('#2b2f36',()=>c.roundRect(-15,-12,30,28,8));c.fillStyle='rgba(255,255,255,.14)';c.fillRect(-11,-8,22,3);
      c.fillStyle='#1d2027';c.fillRect(-15,4,30,2);c.fillStyle='#7df0ff';c.fillRect(7,-5,3,3);
      for(const s of [-1,1]){c.strokeStyle=GINK;c.lineWidth=6;c.beginPath();c.moveTo(s*21,-14);c.bezierCurveTo(s*27,-24,s*16,-30,s*6,-29);c.stroke();c.strokeStyle='#3a404c';c.lineWidth=3;c.stroke()}
      sh('#23272e',()=>c.roundRect(-6,-32,12,6,2),2);c.fillStyle='#ffd23f';c.fillRect(-1,-31,2,4);break;
    case 'ccr':// sırta takılan eCCR: ortada scrubber kanisteri ve üstte kafa, yanlarda vanası aşağıda O2 (beyaz omuz) ve diluent tüpleri
      for(const s of [-1,1]){const x0=s*18-6;sh(STEEL,()=>c.roundRect(x0,-14,12,32,[2,2,6,6]));c.fillStyle=s<0?'#f4f6fa':'#4a5260';c.fillRect(x0+1.5,10,9,5);
        sh('#5b6478',()=>c.rect(s*18-3,18,6,4),2);sh('#5b6478',()=>c.rect(s*18-5,22,10,3),2)}
      sh('#3a404c',()=>c.roundRect(-11,-12,22,36,4));c.fillStyle='rgba(255,255,255,.18)';c.fillRect(-8,-8,3,28);
      c.fillStyle='#262a32';c.fillRect(-11,2,22,3);c.fillRect(-11,14,22,3);
      sh('#23272e',()=>c.roundRect(-13,-21,26,11,4));c.fillStyle='#7df0ff';c.fillRect(-8,-18,3,3);c.fillStyle='#6fdc8c';c.fillRect(-3,-18,3,3);
      break;
    // --- Kasaba yerleri ---
    case 'p_center':// dalış merkezi: bayraklı küçük bina
      sh('#2f6fb0',()=>c.rect(-22,-4,44,28));sh('#ffd23f',()=>{c.moveTo(-26,-4);c.lineTo(0,-20);c.lineTo(26,-4);c.closePath()});
      sh('#0d1f3a',()=>c.roundRect(-6,8,12,16,2),2);sh('#7df0ff',()=>c.rect(-18,4,8,8),2);sh('#7df0ff',()=>c.rect(10,4,8,8),2);
      c.strokeStyle=GINK;c.lineWidth=2.5;c.beginPath();c.moveTo(18,-12);c.lineTo(18,-32);c.stroke();
      sh('#e2312a',()=>c.rect(18,-32,14,10),2);c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(19,-31);c.lineTo(31,-23);c.stroke();break;
    case 'p_caves':// mağara ağzı ve su
      sh('#5b6478',()=>{c.moveTo(-30,24);c.quadraticCurveTo(-28,-26,0,-26);c.quadraticCurveTo(28,-26,30,24);c.closePath()});
      sh('#05070c',()=>{c.moveTo(-16,24);c.quadraticCurveTo(-14,-8,0,-8);c.quadraticCurveTo(14,-8,16,24);c.closePath()},2);
      sh('#1a86b8',()=>c.rect(-30,12,60,12),2);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-24,15,10,2);c.fillRect(6,18,12,2);break;
    case 'p_museum':// müze: sütunlu yapı
      sh('#eadfc8',()=>{c.moveTo(-28,-10);c.lineTo(0,-26);c.lineTo(28,-10);c.closePath()});
      sh('#eadfc8',()=>c.rect(-26,-10,52,6));for(const x of [-20,-8,4,16])sh('#f6efe0',()=>c.rect(x,-4,6,22),2);
      sh('#eadfc8',()=>c.rect(-28,18,56,6));sh('#ffd23f',()=>c.ellipse(0,-15,4,4,0,0,7),1.5);break;
    case 'p_uni':// üniversite: kubbeli bina, bayrak
      sh('#2f6fb0',()=>{c.arc(0,-8,14,Math.PI,0);c.closePath()});sh('#dfe8f0',()=>c.rect(-28,-8,56,30));
      for(const x of [-22,-10,10])sh('#7df0ff',()=>c.rect(x,-2,8,9),1.5);sh('#12305c',()=>c.rect(-4,6,8,16),2);
      sh('#ffd23f',()=>c.rect(-22,10,8,8),1.5);sh('#ffd23f',()=>c.rect(14,10,8,8),1.5);
      c.strokeStyle=GINK;c.lineWidth=2;c.beginPath();c.moveTo(0,-22);c.lineTo(0,-30);c.stroke();sh('#ff6b3d',()=>{c.moveTo(0,-30);c.lineTo(10,-27);c.lineTo(0,-24);c.closePath()},1.5);break;
    case 'p_shop':// shop: tenteli dükkan, vitrinde tüp
      sh('#12305c',()=>c.rect(-24,-6,48,30));
      for(let i=0;i<6;i++)sh(i%2?'#fff':'#ff6b3d',()=>{c.moveTo(-26+i*8.7,-18);c.lineTo(-17.3+i*8.7,-18);c.lineTo(-17.3+i*8.7,-6);c.quadraticCurveTo(-21.6+i*8.7,-1,-26+i*8.7,-6);c.closePath()},1.5);
      sh('#7df0ff',()=>c.rect(-18,2,22,16),2);pill(-12,4,7,13,STEEL);sh('#0d1f3a',()=>c.rect(8,4,10,20),2);break;
    case 'p_travel':// havalimanı: uçak
      sh('#eef3fa',()=>{c.moveTo(-28,2);c.lineTo(20,-4);c.quadraticCurveTo(30,-3,30,1);c.quadraticCurveTo(30,5,20,6);c.lineTo(-28,6);c.closePath()});
      sh('#2f6fb0',()=>{c.moveTo(-4,0);c.lineTo(-14,-22);c.lineTo(-6,-22);c.lineTo(10,-1);c.closePath()});
      sh('#2f6fb0',()=>{c.moveTo(-4,6);c.lineTo(-12,26);c.lineTo(-4,26);c.lineTo(10,6);c.closePath()});
      sh('#ff6b3d',()=>{c.moveTo(-28,2);c.lineTo(-30,-14);c.lineTo(-22,-14);c.lineTo(-18,2);c.closePath()});
      c.fillStyle='#5ad1ff';for(let i=0;i<4;i++)c.fillRect(-10+i*7,0,4,3);break;
    case 'p_log':// logbook: açık defter
      sh('#2f6fb0',()=>{c.moveTo(-28,-18);c.lineTo(0,-14);c.lineTo(28,-18);c.lineTo(28,20);c.lineTo(0,24);c.lineTo(-28,20);c.closePath()});
      sh('#f6efe0',()=>{c.moveTo(-24,-15);c.lineTo(-1,-11);c.lineTo(-1,20);c.lineTo(-24,16);c.closePath()},2);
      sh('#f6efe0',()=>{c.moveTo(24,-15);c.lineTo(1,-11);c.lineTo(1,20);c.lineTo(24,16);c.closePath()},2);
      c.strokeStyle='#5b6478';c.lineWidth=1.5;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-20,-6+i*6);c.lineTo(-5,-3+i*6);c.moveTo(5,-3+i*6);c.lineTo(20,-6+i*6);c.stroke()}break;
    case 'nx':// nitrox tüpü: yeşil-sarı EAN bandı
      tank(0,18,'#ffd23f');sh('#3fbf6a',()=>c.rect(-9,-6,18,10),2);c.fillStyle='#fff';c.font='bold 7px Nunito,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('EAN',0,-1);break;
    case 'stage':flat(-10,-22,20,46,STAGEG);shine(-6,-16,3,28);valve(0,-23);
      sh('#fff',()=>c.rect(-10,-2,20,8),2);c.fillStyle=GINK;c.font='bold 7px Nunito,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('MOD',0,2);
      sh('#5b6478',()=>c.roundRect(10,-14,5,10,2),2);break;
    case 'c1':sh('#3a4256',()=>c.roundRect(-6,-28,12,56,4));sh('#3a4256',()=>c.arc(0,0,15,0,7));sh('#0d1f12',()=>c.arc(0,0,10,0,7),2);
      c.fillStyle='#9be564';c.font='bold 9px Nunito,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('21m',0,1);break;
    case 'c2':sh('#3a4256',()=>c.roundRect(-6,-28,12,56,4));sh('#2b3346',()=>c.roundRect(-20,-16,40,32,6));
      sh('#0d1f12',()=>c.roundRect(-15,-11,30,22,3),2);c.fillStyle='#9be564';c.fillRect(-11,-7,14,3);c.fillRect(-11,-1,22,3);
      c.fillStyle='#ffd23f';c.fillRect(-11,5,10,3);break;
    case 'c3':// HUD bilgisayar: maske ve camın köşesinde küçük ekran
      sh('#3a4256',()=>c.roundRect(-28,-6,56,6,3),2);
      sh('#7df0ff',()=>c.roundRect(-24,-14,22,22,7));sh('#7df0ff',()=>c.roundRect(2,-14,22,22,7));
      sh('#2b3346',()=>c.roundRect(10,6,20,14,3));c.fillStyle='#9be564';c.fillRect(14,10,12,3);c.fillRect(14,15,8,2);
      c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-20,-10,4,10);break;
    case 'bag1':case 'bag2':{const big=k==='bag2',col=big?'#ff8a3d':'#ffd23f',ww=big?40:32,hh=big?40:34;
      const bp=()=>{c.moveTo(-ww/2+4,-hh/2);c.lineTo(ww/2-4,-hh/2);c.quadraticCurveTo(ww/2+4,hh/2+4,0,hh/2+6);c.quadraticCurveTo(-ww/2-4,hh/2+4,-ww/2+4,-hh/2)};
      sh('#5b6478',()=>c.roundRect(-8,-hh/2-10,16,8,3));c.beginPath();bp();c.fillStyle=col;c.fill();
      c.save();c.clip();c.strokeStyle='rgba(26,20,48,.45)';c.lineWidth=1.5;c.beginPath();
      for(let i=-5;i<=5;i++){c.moveTo(i*7-20,-hh/2);c.lineTo(i*7+20,hh/2+8);c.moveTo(i*7+20,-hh/2);c.lineTo(i*7-20,hh/2+8)}c.stroke();c.restore();
      sh(null,bp);break}
    case 'compass':sh('#3a4256',()=>c.roundRect(-6,-28,12,56,4));sh('#ffd23f',()=>c.arc(0,0,18,0,7));sh('#0d1f3a',()=>c.arc(0,0,13,0,7),2);
      sh('#ff5a4d',()=>{c.moveTo(0,-11);c.lineTo(4,0);c.lineTo(-4,0);c.closePath()},1.5);
      sh('#eaf6ff',()=>{c.moveTo(0,11);c.lineTo(4,0);c.lineTo(-4,0);c.closePath()},1.5);
      c.fillStyle='#eaf6ff';c.font='bold 7px Nunito,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('K',0,-15);break;
    case 'l0':// küçük yedek fener
      c.fillStyle='rgba(255,240,170,.35)';c.beginPath();c.moveTo(12,-4);c.lineTo(30,-12);c.lineTo(30,12);c.lineTo(12,4);c.fill();
      pill(-16,-6,22,12,'#ffd23f');sh('#3a4256',()=>c.roundRect(4,-8,10,16,3));break;
    case 'l1':c.fillStyle='rgba(255,240,170,.35)';c.beginPath();c.moveTo(16,-7);c.lineTo(32,-18);c.lineTo(32,18);c.lineTo(16,7);c.fill();
      pill(-24,-8,30,16,'#3a4256');sh('#ff6b3d',()=>c.roundRect(4,-11,14,22,4));sh('#fff6c8',()=>c.roundRect(14,-7,4,14,2),2);break;
    case 'l2':// kanister: pil gövdesi + kablo + kafa
      pill(-28,4,26,18,'#3a4256');shine(-24,7,14,3);
      c.strokeStyle=GINK;c.lineWidth=3;c.beginPath();c.moveTo(-2,12);c.bezierCurveTo(10,14,0,-10,10,-12);c.stroke();
      c.fillStyle='rgba(255,240,170,.4)';c.beginPath();c.moveTo(22,-14);c.lineTo(32,-26);c.lineTo(32,4);c.lineTo(22,-6);c.fill();
      sh('#ff6b3d',()=>c.roundRect(8,-18,16,16,4));sh('#fff6c8',()=>c.roundRect(20,-15,4,10,2),2);break;
    case 'f0':sh('#ffd23f',()=>{c.moveTo(-6,-26);c.lineTo(6,-26);c.lineTo(16,24);c.lineTo(-16,24);c.closePath()});
      sh('#3a4256',()=>c.roundRect(-8,-28,16,14,5));break;
    case 'f1':sh('#2b3346',()=>{c.moveTo(-7,-24);c.lineTo(7,-24);c.lineTo(18,24);c.lineTo(-18,24);c.closePath()});
      c.strokeStyle='#5ad1ff';c.lineWidth=3;c.beginPath();c.moveTo(-6,-12);c.lineTo(-14,22);c.moveTo(6,-12);c.lineTo(14,22);c.stroke();
      sh('#3a4256',()=>c.roundRect(-9,-28,18,16,5));sh('#b8c4d0',()=>c.rect(-11,-18,22,3),1.5);break;
    case 'dpv':sh('#ffd23f',()=>c.ellipse(-2,0,24,11,0,0,7));sh('#8a94a6',()=>c.roundRect(18,-13,10,26,3));
      c.strokeStyle=GINK;c.lineWidth=2;c.beginPath();c.moveTo(23,-9);c.lineTo(23,9);c.stroke();
      sh('#3a4256',()=>c.roundRect(-20,-18,14,8,3));shine(-16,-6,18,3);break;
    case 'reel200':case 'reel500':case 'reel1k':{// hat makarası: makara gövdesi, sarılı beyaz hat, kol; altında metre
      const lab={reel200:'200',reel500:'500',reel1k:'1 km'}[k];
      sh('#5b6478',()=>c.roundRect(14,-26,6,20,3));sh('#ff8a3d',()=>c.arc(0,-4,21,0,7));sh('#f3efe0',()=>c.arc(0,-4,15,0,7),2);
      c.strokeStyle='rgba(26,20,48,.35)';c.lineWidth=1;c.beginPath();for(const r of [12,9])c.arc(0,-4,r,0,7);c.stroke();
      sh('#3a4256',()=>c.arc(0,-4,5,0,7),2);
      c.fillStyle=GINK;c.font='bold 11px Nunito,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(lab,0,26);break}
    case 'cam':c.strokeStyle=GINK;c.lineWidth=4;c.beginPath();c.moveTo(-14,-6);c.lineTo(-24,-22);c.moveTo(14,-6);c.lineTo(24,-22);c.stroke();
      sh('#fff6c8',()=>c.arc(-24,-22,5,0,7),2);sh('#fff6c8',()=>c.arc(24,-22,5,0,7),2);
      sh('#ff6b3d',()=>c.roundRect(-18,-10,36,26,5));sh('#3a4256',()=>c.arc(0,4,9,0,7));sh('#7df0ff',()=>c.arc(0,4,5,0,7),2);break;
    // Elbiseler: aynı gövde, kısa (shorty) ya da tam boy; renk ve şerit türü ayırır
    case 'w3s':case 'w5':case 'semi':case 'dry':{const sh0=k==='w3s',col={w3s:'#2f6fb0',w5:'#1d2433',semi:'#24324a',dry:'#2b3346'}[k];
      const body=()=>{c.moveTo(-12,-24);c.lineTo(12,-24);
        if(sh0){c.lineTo(20,-12);c.lineTo(14,-6);c.lineTo(10,-12)}else{c.lineTo(24,0);c.lineTo(18,4);c.lineTo(10,-8)}
        c.lineTo(10,8);if(sh0){c.lineTo(11,16);c.lineTo(1,16)}else{c.lineTo(12,28);c.lineTo(2,28)}c.lineTo(0,12);
        if(sh0){c.lineTo(-1,16);c.lineTo(-11,16)}else{c.lineTo(-2,28);c.lineTo(-12,28)}c.lineTo(-10,8);
        if(sh0){c.lineTo(-10,-12);c.lineTo(-14,-6);c.lineTo(-20,-12)}else{c.lineTo(-10,-8);c.lineTo(-18,4);c.lineTo(-24,0)}c.closePath()};
      sh(col,body);
      if(k==='dry'){c.strokeStyle='#ffd23f';c.lineWidth=2.5;c.beginPath();c.moveTo(-10,-20);c.lineTo(10,-4);c.stroke();sh('#ff6b3d',()=>c.roundRect(-8,-28,16,6,3),2)}
      else if(k==='semi'){c.strokeStyle='#5ad1ff';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-24);c.lineTo(0,6);c.stroke();
        sh('#5ad1ff',()=>c.rect(19,-1,6,4),1.5);sh('#5ad1ff',()=>c.rect(-25,-1,6,4),1.5)}
      else{c.strokeStyle=k==='w5'?'#ff8a3d':'#9fe0ff';c.lineWidth=3;c.beginPath();c.moveTo(-10,-6);c.lineTo(10,-6);c.stroke();
        c.fillStyle='#fff';c.font='bold 10px Nunito,sans-serif';c.textAlign='center';c.fillText(k==='w5'?'5':'3',0,6)}
      break}
    case 'hood':sh('#1d2433',()=>{c.moveTo(-18,24);c.quadraticCurveTo(-24,-26,0,-26);c.quadraticCurveTo(24,-26,18,24);c.lineTo(10,24);c.lineTo(10,8);c.lineTo(-10,8);c.lineTo(-10,24);c.closePath()});
      sh('#f0c9a0',()=>c.roundRect(-11,-12,22,20,8));sh('#9fe0ff',()=>c.roundRect(-9,-9,18,8,3),1.5);break;
  }
  c.restore()}
// Bir ikonu yeni bir <canvas> olarak üretir (retina ekranlar için 2x çizilir)
function gearCanvas(k,size){const c=document.createElement('canvas'),r=2;c.width=c.height=size*r;c.style.width=c.style.height=size+'px';
  if(k)gearIcon(c.getContext('2d'),k,size*r,size*r);return c}
