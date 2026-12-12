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
    case 'p_cert':// sertifikalarım: C-card (dalış bayrağı, fotoğraf, satırlar)
      sh('#eaf6ff',()=>c.roundRect(-30,-20,60,40,6));sh('#2f6fb0',()=>c.roundRect(-30,-20,60,12,[6,6,0,0]),2);
      sh('#e2312a',()=>c.rect(-24,-2,16,12),1.5);c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(-23,-1);c.lineTo(-9,9);c.stroke();
      c.strokeStyle='#5b6478';c.lineWidth=2;c.lineCap='round';c.beginPath();for(const y of [0,6,12]){c.moveTo(-2,y);c.lineTo(y===12?14:24,y)}c.stroke();
      sh('#ffd23f',()=>c.ellipse(20,-14,3,3,0,0,7),1.5);break;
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
    case 'dpv':// Suex XJoy 7'yi andırır: beyaz gövde, yuvarlak burun, arkada kafesli kapalı pervane kanalı, üstte siyah sap, kırmızı şerit
      c.strokeStyle=GINK;c.lineWidth=5;c.beginPath();c.moveTo(-14,-10);c.lineTo(-14,-18);c.lineTo(-2,-18);c.stroke();c.strokeStyle='#2b3346';c.lineWidth=2.5;c.stroke();
      sh('#2b3346',()=>c.roundRect(-30,-14,12,28,3));c.strokeStyle='#5b6478';c.lineWidth=1.5;c.beginPath();for(const y of [-8,-3,2,7]){c.moveTo(-28,y);c.lineTo(-20,y)}c.stroke();
      sh('#f4f6fa',()=>c.roundRect(-19,-11,48,22,[3,11,11,3]));c.fillStyle='#e2312a';c.fillRect(6,-11,3,22);
      c.fillStyle='rgba(26,20,48,.15)';c.fillRect(-16,3,40,5);shine(-14,-7,26,3);break;
    case 'reel200':case 'reel500':case 'reel1k':{// hat makarası: makara gövdesi, sarılı beyaz hat, kol; altında metre
      const lab={reel200:'200',reel500:'500',reel1k:'1 km'}[k];
      sh('#5b6478',()=>c.roundRect(14,-26,6,20,3));sh('#ff8a3d',()=>c.arc(0,-4,21,0,7));sh('#f3efe0',()=>c.arc(0,-4,15,0,7),2);
      c.strokeStyle='rgba(26,20,48,.35)';c.lineWidth=1;c.beginPath();for(const r of [12,9])c.arc(0,-4,r,0,7);c.stroke();
      sh('#3a4256',()=>c.arc(0,-4,5,0,7),2);
      c.fillStyle=GINK;c.font='bold 11px Nunito,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(lab,0,26);break}
    case 'sonar':// el tipi sonar: sarı gövde, ekran, önde dönüştürücü, tabanca kabzası, ses dalgaları
      c.strokeStyle='rgba(125,240,255,.7)';c.lineWidth=2;for(const r of [8,13])(c.beginPath(),c.arc(24,-4,r,-.7,.7),c.stroke());
      sh('#3a4256',()=>c.roundRect(-10,4,10,20,3));sh('#ffd23f',()=>c.roundRect(-24,-14,40,22,6));
      sh('#0d1f12',()=>c.roundRect(-19,-10,18,14,2),2);c.strokeStyle='#9be564';c.lineWidth=1.5;c.beginPath();c.arc(-10,4,8,-2.4,-.7);c.stroke();c.beginPath();c.arc(-10,4,4,-2.4,-.7);c.stroke();
      sh('#2b3346',()=>c.roundRect(12,-15,10,24,4));sh('#5b6478',()=>c.arc(17,-3,4,0,7),1.5);break;
    case 'wetnote':// su altı not defteri: koyu kapak, spiral, su geçirmez sayfa, lastikli kalem
      sh('#2b3346',()=>c.roundRect(-18,-24,36,48,4));sh('#f6efe0',()=>c.roundRect(-13,-20,28,40,2),2);
      c.strokeStyle='#9fb8c4';c.lineWidth=1.5;c.beginPath();for(let y=-12;y<=14;y+=6){c.moveTo(-8,y);c.lineTo(11,y)}c.stroke();
      c.strokeStyle='#8a94a6';c.lineWidth=2;for(let y=-18;y<=18;y+=6)(c.beginPath(),c.arc(-17,y,3,Math.PI*.5,Math.PI*1.5,true),c.stroke());
      c.save();c.translate(4,2);c.rotate(-.6);sh('#ffd23f',()=>c.rect(-3,-20,6,30),1.5);sh('#f0c9a0',()=>{c.moveTo(-3,10);c.lineTo(3,10);c.lineTo(0,16);c.closePath()},1.5);c.restore();
      c.strokeStyle='#e2312a';c.lineWidth=2;c.beginPath();c.moveTo(18,-6);c.lineTo(22,-6);c.lineTo(22,6);c.stroke();break;
    case 'gopro':// küçük aksiyon kamerası: kutu gövde, büyük lens, kayıt ışığı, altta bağlantı ayağı
      sh('#5b6478',()=>{c.moveTo(-8,12);c.lineTo(8,12);c.lineTo(5,24);c.lineTo(-5,24);c.closePath()});
      sh('#2b3346',()=>c.roundRect(-20,-14,40,28,6));sh('#3a4256',()=>c.arc(6,0,10,0,7));sh('#7df0ff',()=>c.arc(6,0,5,0,7),1.5);
      c.fillStyle='rgba(255,255,255,.7)';c.fillRect(3,-3,2,2);sh('#0d1f12',()=>c.roundRect(-16,-9,10,8,2),1.5);
      c.fillStyle='#e2312a';c.beginPath();c.arc(-13,7,2.5,0,7);c.fill();sh('#8a94a6',()=>c.roundRect(-6,-19,10,5,2),1.5);break;
    case 'cam':c.strokeStyle=GINK;c.lineWidth=4;c.beginPath();c.moveTo(-14,-6);c.lineTo(-24,-22);c.moveTo(14,-6);c.lineTo(24,-22);c.stroke();
      sh('#fff6c8',()=>c.arc(-24,-22,5,0,7),2);sh('#fff6c8',()=>c.arc(24,-22,5,0,7),2);
      sh('#ff6b3d',()=>c.roundRect(-18,-10,36,26,5));sh('#3a4256',()=>c.arc(0,4,9,0,7));sh('#7df0ff',()=>c.arc(0,4,5,0,7),2);break;
    // Elbiseler: aynı gövde, kısa (shorty) ya da tam boy; renk ve şerit türü ayırır
    case 'w3s':case 'w5':case 'semi':case 'dry':{const sh0=k==='w3s',col={w3s:'#2f6fb0',w5:'#1d2433',semi:'#24324a',dry:'#22252b'}[k];
      const body=()=>{c.moveTo(-12,-24);c.lineTo(12,-24);
        if(sh0){c.lineTo(20,-12);c.lineTo(14,-6);c.lineTo(10,-12)}else{c.lineTo(24,0);c.lineTo(18,4);c.lineTo(10,-8)}
        c.lineTo(10,8);if(sh0){c.lineTo(11,16);c.lineTo(1,16)}else{c.lineTo(12,28);c.lineTo(2,28)}c.lineTo(0,12);
        if(sh0){c.lineTo(-1,16);c.lineTo(-11,16)}else{c.lineTo(-2,28);c.lineTo(-12,28)}c.lineTo(-10,8);
        if(sh0){c.lineTo(-10,-12);c.lineTo(-14,-6);c.lineTo(-20,-12)}else{c.lineTo(-10,-8);c.lineTo(-18,4);c.lineTo(-24,0)}c.closePath()};
      sh(col,body);
      if(k==='dry'){// E.Motion Plus'ı andırır: gri omuz ve dizler, kırmızı biye, çapraz fermuar
        c.save();c.beginPath();body();c.clip();c.fillStyle='#5a606b';c.fillRect(-26,-26,52,9);c.fillRect(-13,15,10,6);c.fillRect(3,15,10,6);c.restore();sh(null,body);
        c.strokeStyle='#e2312a';c.lineWidth=2;c.beginPath();c.moveTo(-13,-17);c.lineTo(13,-17);c.stroke();
        c.strokeStyle='#c8ccd2';c.lineWidth=2;c.setLineDash([2,1.5]);c.beginPath();c.moveTo(10,-16);c.lineTo(-8,6);c.stroke();c.setLineDash([]);sh('#1d2530',()=>c.roundRect(-6,-27,12,5,2),1.5)}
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

// --- Konfigürasyon figürü: önden, ayakta dalgıç (dalış hazırlığı). Kuşandığı her parça üstünde görünür. ---
// Çizim 240x420'lik mantıksal kutuya göre; dollAt(a) her yuvanın figürdeki bağlantı noktasını verir (yuva çizgileri için).
const DOLL_W=240,DOLL_H=420,DRY_G='#5a606b'; // kuru elbisenin gri panelleri
function dollAt(a){const sm=isSM(a)?14:0;
  return {hood:[120,24],tank:a.tank==='cmccr'?[120,150]:a.tank==='side'?[58,170]:a.tank==='ccr'?[66,90]:[70,84],
    light:[198,236],suit:[104,300],comp:a.comp==='c3'?[146,50]:[190,214],st1:[183+sm,262],st2:[57-sm,262],fins:[150,396]}}
function gearDoll(c,a,W,H,held){ // held: 1. el slotundaki eşya, sol elde
  c.clearRect(0,0,W,H);c.save();const s=Math.min(W/DOLL_W,H/DOLL_H);c.translate((W-DOLL_W*s)/2,(H-DOLL_H*s)/2);c.scale(s,s);
  c.lineJoin='round';c.lineCap='round';
  const sh=(fill,f,lw)=>{c.beginPath();f();if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=GINK;c.lineWidth=lw||2.5;c.stroke()};
  const ln=(pts,w,col)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
    c.strokeStyle=GINK;c.lineWidth=w+5;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  const shine=(x,y,ww,hh)=>{c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.roundRect(x,y,ww,hh,ww/2);c.fill()};
  const valve=(x,y)=>{sh('#5b6478',()=>c.rect(x-4,y-6,8,7),2);sh('#5b6478',()=>c.rect(x-8,y-10,16,5),2)};
  const tankV=(x,y,w,h,col,flat)=>{sh(col,()=>c.roundRect(x,y,w,h,flat?[w/2,w/2,3,3]:w/2));shine(x+4,y+10,4,h*.6);valve(x+w/2,y)};
  const hose=(pts)=>{c.beginPath();c.moveTo(pts[0],pts[1]);c.bezierCurveTo(pts[2],pts[3],pts[4],pts[5],pts[6],pts[7]);
    c.strokeStyle=GINK;c.lineWidth=11;c.stroke();c.strokeStyle='#3a404c';c.lineWidth=7;c.stroke();
    c.setLineDash([2,4]);c.strokeStyle='#5b6478';c.lineWidth=7;c.stroke();c.setLineDash([])};
  const su=a.suit,SC=su?SUITC[su]:null,AC=su?SUITA[su]:null,skin=ME.skin,full=su&&su!=='w3s',dry=su==='dry',ccr=isCCR(a);
  const glove=dry?'#1d2530':skin,limbCol=full?SC:skin;

  // 1. Sırttaki tüpler (gövdenin arkasında: omuzların üstünden ve yanlardan görünür)
  if(a.tank==='single')tankV(62,70,34,130,STEEL,1);
  else if(a.tank==='s15')tankV(58,64,40,140,STEEL);
  else if(a.tank==='twin'){tankV(60,70,34,140,STEEL);tankV(146,70,34,140,STEEL);sh('#5b6478',()=>c.rect(77,56,86,6),2)}
  else if(a.tank==='ccr'){// sırtta JJ tarzı: kasa, üstte kafa, yanlarda vanası aşağıda O2 (beyaz) ve diluent
    sh('#3a404c',()=>c.roundRect(62,64,116,70,14));sh('#23272e',()=>c.roundRect(86,52,68,18,6));
    for(const [x,col] of [[54,'#f4f6fa'],[168,'#4a5260']]){sh(STEEL,()=>c.roundRect(x,140,18,74,[3,3,9,9]));c.fillStyle=col;c.fillRect(x+2,196,14,10);sh('#5b6478',()=>c.rect(x+5,214,8,6),2)}}

  // 2. Bacaklar ve paletler
  for(const sx of [-1,1]){const hx=120+sx*22,ax=120+sx*28;
    ln([hx,232,ax,352],28,limbCol);
    if(su==='w3s')ln([hx,232,hx+sx*2,272],28,SC);// shorty: diz üstüne kadar
    const fc=a.fins==='f1'?'#2b3346':'#ffd23f';
    sh(fc,()=>{c.moveTo(ax-13,350);c.lineTo(ax+13,350);c.lineTo(ax+sx*4+22,412);c.lineTo(ax+sx*4-22,412);c.closePath()});
    if(a.fins==='f1'){c.strokeStyle='#5ad1ff';c.lineWidth=3;c.beginPath();c.moveTo(ax-8,366);c.lineTo(ax-14+sx*4,406);c.moveTo(ax+8,366);c.lineTo(ax+14+sx*4,406);c.stroke()}
    else{c.strokeStyle='rgba(26,20,48,.3)';c.lineWidth=2;c.beginPath();c.moveTo(ax+sx*2,362);c.lineTo(ax+sx*4,404);c.stroke()}
    if(dry){// uyluk kargo cebi (dışta, kapaklı) ve takviyeli diz pedi
      const px=120+sx*32;sh(DRY_G,()=>c.roundRect(px-11,252,22,32,4),2);sh('#3c414b',()=>c.roundRect(px-11,252,22,9,[4,4,0,0]),2);
      sh(DRY_G,()=>c.ellipse(120+sx*25,302,13,11,0,0,7),2)}
    sh(dry?'#1d2530':'#3a4256',()=>c.roundRect(ax-15,338,30,22,8))}// palet cebi (kuru elbisede bot)

  // 3. Gövde
  const torso=()=>{c.moveTo(104,98);c.lineTo(136,98);c.quadraticCurveTo(166,100,170,122);c.lineTo(160,200);c.lineTo(163,240);
    c.lineTo(77,240);c.lineTo(80,200);c.lineTo(70,122);c.quadraticCurveTo(74,100,104,98);c.closePath()};
  sh(su?SC:skin,torso);
  if(!su)sh('#2f6fb0',()=>c.roundRect(78,210,84,34,[4,4,10,10]));// elbise yok: mayo
  if(su==='w3s'||su==='w5'){c.strokeStyle=AC;c.lineWidth=4;c.beginPath();c.moveTo(74,150);c.lineTo(80,196);c.moveTo(166,150);c.lineTo(160,196);c.stroke()}
  if(su==='semi'){c.strokeStyle=AC;c.lineWidth=3;c.beginPath();c.moveTo(120,102);c.lineTo(120,200);c.stroke()}
  if(dry){// E.Motion Plus'ı andırır: siyah gövde, gri omuz paneli ve kırmızı biye, sol omuzdan sağ kalçaya çapraz fermuar, göğüste şişirme valfi
    c.save();c.beginPath();torso();c.clip();c.fillStyle=DRY_G;c.beginPath();c.moveTo(60,90);c.lineTo(180,90);c.lineTo(180,128);c.quadraticCurveTo(120,116,60,128);c.closePath();c.fill();
    c.strokeStyle=AC;c.lineWidth=2.5;c.beginPath();c.moveTo(60,128);c.quadraticCurveTo(120,116,180,128);c.stroke();
    c.strokeStyle='#111';c.lineWidth=5;c.beginPath();c.moveTo(166,126);c.lineTo(80,232);c.stroke();c.strokeStyle='#c8ccd2';c.lineWidth=2;c.setLineDash([2,2]);c.stroke();c.setLineDash([]);c.restore();
    sh('#1d2530',()=>c.roundRect(106,92,28,12,5),2);
    sh('#8a909c',()=>c.arc(118,146,7,0,7),2);sh('#2a2f3a',()=>c.arc(118,146,3,0,7),1.5)}

  // 4. Kuşam (harness): omuz askıları, bel kemeri, D-halkalar
  c.strokeStyle='#1d2433';c.lineWidth=7;c.beginPath();c.moveTo(94,100);c.lineTo(98,204);c.moveTo(146,100);c.lineTo(142,204);c.moveTo(120,208);c.lineTo(120,240);c.stroke();
  sh('#1d2433',()=>c.roundRect(76,198,88,11,3),2);sh(STEEL,()=>c.roundRect(114,198,12,11,2),1.5);
  for(const x of [92,148]){c.strokeStyle=STEEL;c.lineWidth=3;c.beginPath();c.arc(x,132,5,0,7);c.stroke()}

  // 5. Sidemount tüpleri (koltuk altlarından kalçaya, vana yukarıda)
  if(isSM(a))for(const x of [44,170]){tankV(x,124,26,140,STEEL,1);c.strokeStyle=GINK;c.lineWidth=2;c.beginPath();c.moveTo(x+13,170);c.lineTo(x<100?84:156,176);c.stroke()}
  // 6. Stage tüpleri: dalgıcın solunda (bakana göre sağda), göğüs D-halkasından kalçaya
  // Stage 1 dalgıcın solunda (bakana göre sağda), stage 2 sağında: aynı hizada, göğüs D-halkalarından
  STS.forEach((k,i)=>{if(!a[k])return;const x0=172+(isSM(a)?14:0),x=i?DOLL_W-x0-22:x0,y=136;
    c.strokeStyle=GINK;c.lineWidth=2;c.beginPath();c.moveTo(x+11,y+4);c.lineTo(i?90:150,134);c.stroke();
    tankV(x,y,22,132,STAGEG,1);sh('#fff',()=>c.rect(x,y+44,22,12),2);c.fillStyle=GINK;c.font='bold 7px Nunito,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('MOD',x+11,y+50.5)});
  // 7. Işık kanisteri sağ kalçada (bakana göre solda); kablo belin önünden sol eldeki kafaya
  if(a.light==='l2'){sh('#3a4256',()=>c.roundRect(80,196,18,44,8));shine(84,202,4,28)}

  // 8. Kollar ve eller
  const arms=[[-1,[78,120,60,180,46,234]],[1,[162,120,180,180,194,234]]];
  for(const [sx,P] of arms){ln(P,20,limbCol);if(su==='w3s')ln([P[0],P[1],P[0]+(P[2]-P[0])*.6,P[1]+(P[3]-P[1])*.6],21,SC);
    if(su==='semi'||su==='w5'){c.strokeStyle=AC;c.lineWidth=3;c.beginPath();c.moveTo(P[4]-6,P[5]-14);c.lineTo(P[4]+8,P[5]-10);c.stroke()}
    if(dry){sh(DRY_G,()=>c.arc(P[2],P[3],9,0,7),2);if(sx>0){sh('#8a909c',()=>c.arc(168,140,6,0,7),2);sh('#2a2f3a',()=>c.arc(168,140,2.5,0,7),1)}} // dirsek pedi; sol kolda tahliye valfi
    sh(glove,()=>c.arc(P[4],P[5]+4,10,0,7))}
  // Bilgisayar sol bilekte (bakana göre sağda); HUD maskede
  if(a.comp==='c1'){sh('#3a4256',()=>c.arc(190,214,9,0,7),2);sh('#0d1f12',()=>c.arc(190,214,6,0,7),1.5);c.fillStyle='#9be564';c.fillRect(187,212,6,3)}
  if(a.comp==='c2'){sh('#2b3346',()=>c.roundRect(178,203,24,20,4),2);c.fillStyle='#0d1f12';c.fillRect(181,206,18,14);c.fillStyle='#9be564';c.fillRect(183,209,10,2);c.fillRect(183,213,14,2);c.fillStyle='#ffd23f';c.fillRect(183,217,7,2)}
  if(own.compass){sh('#ffd23f',()=>c.arc(52,212,7,0,7),2);c.fillStyle='#ff5a4d';c.fillRect(51,207,2,5)}
  // Işık sol elde (mağara dalışında birincil ışık sol elde tutulur): sağ el çizimi aynalanır
  if(a.light==='l2'){c.strokeStyle=GINK;c.lineWidth=3;c.beginPath();c.moveTo(89,240);c.bezierCurveTo(118,264,168,264,194,250);c.stroke()}
  c.save();c.translate(DOLL_W,0);c.scale(-1,1);
  const glow=(x,y)=>{const g0=c.createRadialGradient(x,y,0,x,y,46);g0.addColorStop(0,'rgba(255,244,190,.75)');g0.addColorStop(1,'rgba(255,244,190,0)');c.fillStyle=g0;c.fillRect(x-46,y-46,92,92)};
  if(a.light==='l0'){glow(46,262);sh('#ffd23f',()=>c.roundRect(39,226,14,30,6),2);sh('#fff6c8',()=>c.roundRect(40,253,12,6,2),1.5)}
  if(a.light==='l1'){glow(46,268);sh('#3a4256',()=>c.roundRect(36,218,20,34,8),2);sh('#ff6b3d',()=>c.roundRect(33,248,26,16,5));sh('#fff6c8',()=>c.roundRect(37,260,18,5,2),1.5)}
  if(a.light==='l2'){glow(46,266);sh('#ff6b3d',()=>c.roundRect(34,244,24,18,5));sh('#fff6c8',()=>c.roundRect(37,258,18,5,2),1.5)}

  c.restore();
  // Sağ elde (bakana göre solda) 1. el slotundaki eşya; sol el çizimi aynalanır
  c.save();c.translate(DOLL_W,0);c.scale(-1,1);
  if(held==='dpv'){// sapından tutulur, yatay: arkada kafesli pervane kanalı, beyaz gövde, yuvarlak burun, kırmızı şerit
    c.strokeStyle=GINK;c.lineWidth=6;c.beginPath();c.moveTo(196,240);c.lineTo(196,262);c.stroke();c.strokeStyle='#2b3346';c.lineWidth=3;c.stroke();
    sh('#2b3346',()=>c.roundRect(166,258,12,26,3),2);c.strokeStyle='#5b6478';c.lineWidth=1.5;c.beginPath();for(const y of [263,268,273,278]){c.moveTo(168,y);c.lineTo(176,y)}c.stroke();
    sh('#f4f6fa',()=>c.roundRect(177,260,52,22,[3,11,11,3]));c.fillStyle='#e2312a';c.fillRect(204,260,3,22);
    c.fillStyle='rgba(26,20,48,.15)';c.fillRect(180,273,46,5);shine(182,264,28,3);sh(glove,()=>c.arc(196,238,10,0,7))}
  if(held==='cam'){c.strokeStyle=GINK;c.lineWidth=3;c.beginPath();c.moveTo(188,252);c.lineTo(178,236);c.moveTo(220,252);c.lineTo(230,236);c.stroke();
    sh('#fff6c8',()=>c.arc(178,234,4,0,7),1.5);sh('#fff6c8',()=>c.arc(230,234,4,0,7),1.5);
    sh('#ff6b3d',()=>c.roundRect(186,246,36,26,5));sh('#3a4256',()=>c.arc(204,259,8,0,7),2);sh('#7df0ff',()=>c.arc(204,259,4,0,7),1.5);sh(glove,()=>c.arc(192,244,9,0,7))}
  if(held==='bag1'||held==='bag2'){const big=held==='bag2',col=big?'#ff8a3d':'#ffd23f',w=big?34:28,h=big?44:36,x0=204,y0=246;// fileli çanta elden sarkar
    const bp=()=>{c.moveTo(x0-w/2+3,y0);c.lineTo(x0+w/2-3,y0);c.quadraticCurveTo(x0+w/2+4,y0+h,x0,y0+h+4);c.quadraticCurveTo(x0-w/2-4,y0+h,x0-w/2+3,y0)};
    sh('#5b6478',()=>c.roundRect(x0-9,y0-6,18,7,3),2);c.beginPath();bp();c.fillStyle=col;c.fill();
    c.save();c.clip();c.strokeStyle='rgba(26,20,48,.45)';c.lineWidth=1.5;c.beginPath();
    for(let i=-6;i<=6;i++){c.moveTo(x0+i*7-24,y0);c.lineTo(x0+i*7+24,y0+h+6);c.moveTo(x0+i*7+24,y0);c.lineTo(x0+i*7-24,y0+h+6)}c.stroke();c.restore();
    sh(null,bp);sh(glove,()=>c.arc(196,240,10,0,7))}
  if(held==='reel'){sh('#5b6478',()=>c.roundRect(190,232,6,20,3),2);sh('#ff8a3d',()=>c.arc(204,258,15,0,7));sh('#f3efe0',()=>c.arc(204,258,10,0,7),2);sh('#3a4256',()=>c.arc(204,258,3.5,0,7),1.5);sh(glove,()=>c.arc(194,238,10,0,7))}

  c.restore();

  // 9. Göğüste CM-CCR: kasa, altında yatay O2 tüpü, omuzlarda karşı akciğerler
  if(a.tank==='cmccr'){for(const sx of [-1,1])sh('#4a5260',()=>c.ellipse(120+sx*30,114,20,11,sx*.25,0,7));
    sh('#f4f6fa',()=>c.roundRect(96,190,48,12,[6,2,2,6]),2);sh('#5b6478',()=>c.rect(144,193,6,6),1.5);
    sh('#2b2f36',()=>c.roundRect(96,128,48,58,12));c.fillStyle='rgba(255,255,255,.14)';c.fillRect(102,134,36,4);c.fillStyle='#7df0ff';c.fillRect(132,150,4,4)}

  // 10. Boyun, baş, başlık, maske
  sh(dry?'#1d2530':full?SC:skin,()=>c.roundRect(110,82,20,20,6),2);
  if(a.hood){sh('#1d2433',()=>c.ellipse(120,60,34,40,0,0,7));sh(skin,()=>c.ellipse(120,64,22,25,0,0,7),2)}
  else{sh(skin,()=>c.ellipse(120,58,28,32,0,0,7));
    sh(ME.hair,()=>{c.moveTo(92,56);c.bezierCurveTo(88,18,152,18,148,56);c.quadraticCurveTo(140,38,122,36);c.quadraticCurveTo(100,38,92,56)})}
  c.strokeStyle='#1d2433';c.lineWidth=4;c.beginPath();c.moveTo(a.hood?88:92,54);c.lineTo(148+(a.hood?4:0),54);c.stroke();// maske kayışı
  sh('#1d2433',()=>c.roundRect(98,44,44,20,8));sh('#9fe0ff',()=>c.roundRect(101,47,17,14,5),1.5);sh('#9fe0ff',()=>c.roundRect(122,47,17,14,5),1.5);
  c.fillStyle='rgba(255,255,255,.7)';c.fillRect(104,49,3,8);
  if(a.comp==='c3'){sh('#2b3346',()=>c.roundRect(140,44,12,10,2),1.5);c.fillStyle='#9be564';c.fillRect(142,47,8,2)}
  // Ağızlık: açık devrede ikinci kademe ve hortum, CCR'de iki hortumlu döngü ve DSV
  if(ccr){const L0=a.tank==='cmccr'?[96,112]:[84,84],R0=a.tank==='cmccr'?[144,112]:[156,84];
    hose([L0[0],L0[1],86,96,94,82,108,79]);hose([R0[0],R0[1],154,96,146,82,132,79]);
    sh('#23272e',()=>c.roundRect(106,72,28,12,4),2);c.fillStyle='#ffd23f';c.fillRect(118,74,4,8)}
  else{c.strokeStyle=GINK;c.lineWidth=5;c.beginPath();c.moveTo(130,80);c.bezierCurveTo(146,86,150,96,150,108);c.stroke();
    c.strokeStyle='#3a4256';c.lineWidth=2.5;c.stroke();sh('#3a4256',()=>c.roundRect(110,72,22,12,4),2)}
  c.restore()}
