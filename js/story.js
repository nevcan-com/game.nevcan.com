// --- Hikaye: görsel roman sahneleri, onboarding, gazete, katkı puanı ve Karadüden hedefi ---
// Sahne: {bg, lines}. Satır: [kim, metin] (kim null: anlatıcı) ya da {news}. Her sahnenin bir kimliği var; S.seen'de işaretlenir, bir kez oynar.
// Tetikler: ekran geçişi (show), satın alma (storyBuy), seyahat (storyArrive), yüzeye çıkış (storySurface), dalış başı (storyBegin).

// Karakterler: görev verenler GIV'den; diğerleri burada. Hepsi özgün, gerçek kişilere dayanmaz.
const CHAR={selin:{n:'Selin Ateş',r:'Dalış eğitmeni'},tolga:{n:'Tolga Bilgin',r:'Mağaza sahibi'},
  ana:{n:'Ana Pech',r:'Cenote rehberi'},luc:{n:'Luc Morel',r:'Mağara rehberi'}};
const who=k=>CHAR[k]||GIV[k];
// Portre görünümü: ten, saç rengi ve biçimi, üst (wet: dalış elbisesi, suit, shirt, coat: önlük, apron, fleece), aksesuarlar
const LOOK={
  ece:{skin:'#e9b896',hair:'#b5562a',st:'pony',top:'fleece',col:'#d8532a',acc:'#f2a679',helmet:1},
  selin:{skin:'#e8b48f',hair:'#3a2418',st:'pony',top:'wet',col:'#1b222c',acc:'#5ad1ff',mask:1},
  tolga:{skin:'#d29a74',hair:'#1e1a18',st:'short',top:'apron',col:'#e0773c',acc:'#2f6fb0',beard:1},
  mudur:{skin:'#e3b090',hair:'#c4c4c4',st:'bald',top:'suit',col:'#3b3f5c',acc:'#c0392b',glasses:1},
  leyla:{skin:'#e0a982',hair:'#5a3a22',st:'bun',top:'shirt',col:'#9c8a55',glasses:1},
  deniz:{skin:'#c98d66',hair:'#2a1a10',st:'curly',top:'shirt',col:'#4f8a3c'},
  mert:{skin:'#e5b38e',hair:'#4a3020',st:'short',top:'shirt',col:'#2f5f8f',cap:'#1f3c5c',beard:2},
  asli:{skin:'#efc19d',hair:'#7a3a2a',st:'long',top:'coat',col:'#7a5cc4'},
  ana:{skin:'#b47a52',hair:'#151010',st:'braid',top:'shirt',col:'#1f9e8f'},
  luc:{skin:'#efc6a6',hair:'#c9b27a',st:'short',top:'fleece',col:'#5b6e3a',acc:'#c9d2b0',beard:2}};

// Portre: 300x360'lık kutuya çizilir. t: zaman, talk: konuşuyor mu (ağız oynar), blink: göz kırpma
function portrait(x,k,t,talk,blink){const o=LOOK[k],cx=150,hy=150;x.clearRect(0,0,300,360);x.save();x.translate(0,Math.sin(t*1.8)*2.5);
  const P=(c,f)=>{x.fillStyle=c;x.beginPath();f();x.fill()};
  // arka saç
  if(o.st==='long')P(o.hair,()=>x.roundRect(cx-64,hy-50,128,180,46));
  if(o.st==='pony')P(o.hair,()=>x.ellipse(cx+62,hy+14,16,48,-.5,0,7));
  // gövde
  const torso=c=>P(c,()=>{x.moveTo(36,360);x.bezierCurveTo(36,262,80,236,cx,234);x.bezierCurveTo(220,236,264,262,264,360)});
  torso(o.top==='coat'?'#eef2f6':o.col);
  P(o.skin,()=>x.rect(cx-20,hy+40,40,52));
  if(o.st==='braid'){P(o.hair,()=>x.ellipse(cx-48,hy+96,13,64,.25,0,7));P('#e0773c',()=>x.roundRect(cx-68,hy+152,20,10,4))} // örgü omuzdan öneP('rgba(0,0,0,.12)',()=>x.rect(cx-20,hy+58,40,12));
  if(o.top==='wet'){P(o.col,()=>x.roundRect(cx-26,hy+72,52,28,12));x.strokeStyle=o.acc;x.lineWidth=6;x.beginPath();x.moveTo(cx,hy+96);x.lineTo(cx,360);
    x.moveTo(64,300);x.quadraticCurveTo(80,262,112,250);x.moveTo(236,300);x.quadraticCurveTo(220,262,188,250);x.stroke()}
  if(o.top==='suit'){P('#f2f2f2',()=>{x.moveTo(cx-30,236);x.lineTo(cx+30,236);x.lineTo(cx,312)});P(o.acc,()=>{x.moveTo(cx-8,240);x.lineTo(cx+8,240);x.lineTo(cx+10,300);x.lineTo(cx,314);x.lineTo(cx-10,300)});
    P('rgba(0,0,0,.25)',()=>{x.moveTo(cx-30,236);x.lineTo(cx-4,320);x.lineTo(cx-48,262)});P('rgba(0,0,0,.25)',()=>{x.moveTo(cx+30,236);x.lineTo(cx+4,320);x.lineTo(cx+48,262)})}
  if(o.top==='shirt'||o.top==='fleece'){const lc=o.top==='fleece'?o.acc:'rgba(255,255,255,.35)';
    P(lc,()=>{x.moveTo(cx-24,230);x.lineTo(cx,262);x.lineTo(cx-34,256)});P(lc,()=>{x.moveTo(cx+24,230);x.lineTo(cx,262);x.lineTo(cx+34,256)});
    for(let i=0;i<3;i++)P('rgba(0,0,0,.3)',()=>x.arc(cx,280+i*26,3,0,7))}
  if(o.top==='coat'){P(o.col,()=>{x.moveTo(cx-26,236);x.lineTo(cx+26,236);x.lineTo(cx,300)});
    x.strokeStyle='#c4ccd6';x.lineWidth=3;x.beginPath();x.moveTo(cx-26,236);x.lineTo(cx-6,330);x.moveTo(cx+26,236);x.lineTo(cx+6,330);x.stroke();
    P('#c4ccd6',()=>x.rect(196,300,30,4))}
  if(o.top==='apron'){P(o.acc,()=>x.roundRect(cx-62,276,124,90,10));x.strokeStyle=o.acc;x.lineWidth=7;x.beginPath();x.moveTo(cx-50,280);x.lineTo(cx-34,240);x.moveTo(cx+50,280);x.lineTo(cx+34,240);x.stroke();
    P('#ffd23f',()=>x.roundRect(cx-16,300,32,18,4))}
  // baş
  P(o.skin,()=>x.ellipse(cx-52,hy+6,11,16,0,0,7));P(o.skin,()=>x.ellipse(cx+52,hy+6,11,16,0,0,7));
  P(o.skin,()=>x.ellipse(cx,hy,52,62,0,0,7));
  if(o.beard)P(o.beard===2?'rgba(60,40,25,.28)':o.hair,()=>{x.moveTo(cx-50,hy+8);x.quadraticCurveTo(cx-46,hy+66,cx,hy+66);x.quadraticCurveTo(cx+46,hy+66,cx+50,hy+8);
    x.quadraticCurveTo(cx+30,hy+30,cx,hy+24);x.quadraticCurveTo(cx-30,hy+30,cx-50,hy+8)});
  // ön saç
  const cap=()=>P(o.hair,()=>{x.moveTo(cx-55,hy-2);x.bezierCurveTo(cx-60,hy-80,cx+60,hy-80,cx+55,hy-2);x.quadraticCurveTo(cx+40,hy-36,cx+6,hy-40);x.quadraticCurveTo(cx-34,hy-40,cx-55,hy-2)});
  if(o.st==='bald'){P(o.hair,()=>x.ellipse(cx-50,hy-12,9,20,0,0,7));P(o.hair,()=>x.ellipse(cx+50,hy-12,9,20,0,0,7))}
  else if(o.st==='curly'){for(let i=0;i<=10;i++){const a=Math.PI*(1.02+i*.096);P(o.hair,()=>x.arc(cx+Math.cos(a)*50,hy-8+Math.sin(a)*58,15,0,7))}}
  else cap();
  if(o.st==='bun')P(o.hair,()=>x.arc(cx,hy-66,22,0,7));
  if(o.helmet){P('#ffd23f',()=>{x.moveTo(cx-58,hy-18);x.bezierCurveTo(cx-58,hy-92,cx+58,hy-92,cx+58,hy-18);x.closePath()});P('#e0b020',()=>x.rect(cx-62,hy-22,124,7));
    P('#333',()=>x.roundRect(cx-14,hy-66,28,18,5));P('#fff8c0',()=>x.arc(cx,hy-57,6,0,7))} // mağaracı kaskı ve kafa lambası
  if(o.cap){P(o.cap,()=>{x.moveTo(cx-56,hy-20);x.bezierCurveTo(cx-56,hy-86,cx+56,hy-86,cx+56,hy-20);x.closePath()});P(o.cap,()=>x.ellipse(cx+30,hy-20,44,9,0,0,7))}
  if(o.mask){x.strokeStyle='#111';x.lineWidth=5;x.beginPath();x.moveTo(cx-56,hy-34);x.lineTo(cx+56,hy-34);x.stroke();
    P('#111',()=>x.roundRect(cx-38,hy-62,76,30,12));P('rgba(125,240,255,.75)',()=>x.roundRect(cx-32,hy-57,64,20,8));P('rgba(255,255,255,.6)',()=>x.rect(cx-24,hy-54,10,4))}
  // yüz
  const ey=hy+4,up=talk?-2:0;x.strokeStyle=o.st==='bald'?'#8a8a8a':o.hair;x.lineWidth=4;x.lineCap='round';
  for(const s of [-1,1]){x.beginPath();x.moveTo(cx+s*12,ey-16+up);x.quadraticCurveTo(cx+s*22,ey-22+up,cx+s*31,ey-16+up);x.stroke()}
  for(const s of [-1,1]){const ex=cx+s*21;
    if(blink){x.strokeStyle='#2a1d14';x.lineWidth=3;x.beginPath();x.moveTo(ex-8,ey);x.quadraticCurveTo(ex,ey+3,ex+8,ey);x.stroke()}
    else{P('#fff',()=>x.ellipse(ex,ey,9,6.5,0,0,7));P('#2a1d14',()=>x.arc(ex+1,ey,4.5,0,7));P('#fff',()=>x.arc(ex+2.5,ey-2,1.4,0,7))}}
  x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2.5;x.beginPath();x.moveTo(cx-2,ey+8);x.quadraticCurveTo(cx-8,ey+20,cx+2,ey+22);x.stroke();
  P('rgba(230,110,110,.22)',()=>x.arc(cx-32,ey+20,9,0,7));P('rgba(230,110,110,.22)',()=>x.arc(cx+32,ey+20,9,0,7));
  const a=talk?Math.abs(Math.sin(t*14))*(.6+.4*Math.sin(t*5.3)):0,my=hy+36;
  if(a>.12){P('#5a1f1f',()=>x.ellipse(cx,my,12,2+9*a,0,0,7));P('#e88',()=>x.ellipse(cx,my+5*a,7,3*a,0,0,7))}
  else{x.strokeStyle='#7a3a30';x.lineWidth=3;x.beginPath();x.moveTo(cx-12,my-2);x.quadraticCurveTo(cx,my+6,cx+12,my-2);x.stroke()}
  if(o.glasses){x.strokeStyle='#222';x.lineWidth=3;for(const s of [-1,1]){x.beginPath();x.arc(cx+s*21,ey,13,0,7);x.stroke()}
    x.beginPath();x.moveTo(cx-8,ey-2);x.lineTo(cx+8,ey-2);x.stroke()}
  x.restore()}

// Kasaba binaları: oyuncunun birazdan gezeceği yerler (Müze, Üniversite, Dalış okulu, Mağaza, Havalimanı), tabelalarıyla
function townBuildings(x,w,h,R){const g=h*.6,fs=Math.max(10,Math.round(Math.min(w*.014,h*.024)));
  const tri=(c,a,b,ww,hh)=>{x.fillStyle=c;x.beginPath();x.moveTo(a,b);x.lineTo(a+ww/2,b-hh);x.lineTo(a+ww,b);x.fill()};
  const win=(a,b,ww,hh,c)=>{R(c||'#2b3f58',a,b,ww,hh,2);R('rgba(255,255,255,.18)',a+2,b+2,ww*.35,hh-4)};
  const sign=(t,cx,b,bg,fg)=>{x.font='800 '+fs+'px Nunito,system-ui';const tw=x.measureText(t).width+fs;R(bg,cx-tw/2,b,tw,fs*1.6,4);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(t,cx,b+fs*.85);x.textAlign='left'};
  // Müze: sütunlu, alınlıklı
  {const a=w*.03,ww=w*.18,b=g-h*.2;R('#e9e0cc',a,b,ww,h*.2);tri('#d8cdb4',a-8,b,ww+16,h*.07);R('#cfc3a8',a-8,b-4,ww+16,8);
    for(let i=0;i<5;i++)R('#f6f0e2',a+ww*(.07+i*.2),b+h*.04,ww*.08,h*.15);R('#8a7a5a',a-6,g-8,ww+12,8);R('#5a4632',a+ww*.44,g-h*.09,ww*.12,h*.09-8);
    sign('MÜZE',a+ww/2,b+h*.008,'#5a4632','#f6e7c4')}
  // Üniversite: beyaz, mavi kubbeli (Kasaba ekranındaki simgeyle aynı)
  {const a=w*.23,ww=w*.18,b=g-h*.17;R('#eef2f6',a,b,ww,h*.17);R('#c8d2dc',a,b,ww,8);R('#eef2f6',a+ww*.36,b-h*.05,ww*.28,h*.05);
    x.fillStyle='#2f6fb0';x.beginPath();x.arc(a+ww*.5,b-h*.05,ww*.14,Math.PI,0);x.fill();R('#d8322a',a+ww*.5-1,b-h*.05-ww*.14-h*.03,3,h*.03);
    for(let r=0;r<2;r++)for(let i=0;i<4;i++)win(a+ww*(.08+i*.235),b+h*(.06+r*.055),ww*.13,h*.04,['#7fd4ee','#ffd23f'][(r+i)%2]);
    sign('ÜNİVERSİTE',a+ww/2,b+h*.012,'#2c3e50','#e8f0f8')}
  // Dalış okulu: geniş, mavi, iskelede tüpler, dalgıç bayrağı
  {const a=w*.44,ww=w*.21,b=g-h*.19;R('#e8f2f6',a,b,ww,h*.19);R('#2f8fb8',a-6,b-h*.035,ww+12,h*.04,4);
    win(a+ww*.08,b+h*.07,ww*.3,h*.08,'#7fd4ee');win(a+ww*.62,b+h*.07,ww*.3,h*.08,'#7fd4ee');R('#1f6f94',a+ww*.42,b+h*.08,ww*.16,h*.11);
    for(let i=0;i<4;i++){const tx=a+ww*(.1+i*.07);R(i%2?'#e0c040':'#c8ccd2',tx,g-h*.06,ww*.06,h*.06,5);R('#333',tx+ww*.02,g-h*.068,ww*.02,6)}
    R('#8a6a4a',a+ww+8,b-h*.12,5,h*.31);R('#d8322a',a+ww+13,b-h*.12,w*.04,h*.045);x.strokeStyle='#fff';x.lineWidth=Math.max(4,h*.008);x.beginPath();x.moveTo(a+ww+14,b-h*.118);x.lineTo(a+ww+13+w*.04,b-h*.077);x.stroke();
    sign('DALIŞ OKULU',a+ww/2,b-h*.03,'#0f4d6a','#fff')}
  // Mağaza: tenteli vitrin, palet tabelası
  {const a=w*.69,ww=w*.15,b=g-h*.15;R('#efe2c4',a,b,ww,h*.15);
    for(let i=0;i<6;i++)R(i%2?'#fff':'#e0702a',a-6+i*(ww+12)/6,b+h*.04,(ww+12)/6,h*.03);
    win(a+ww*.08,b+h*.08,ww*.5,h*.06,'#9fc8de');R('#6a4a32',a+ww*.68,b+h*.08,ww*.22,h*.07);
    x.save();x.translate(a+ww*.33,b+h*.11);x.fillStyle='#ffd23f';x.beginPath();x.moveTo(-ww*.12,-h*.012);x.lineTo(ww*.12,-h*.02);x.lineTo(ww*.12,h*.02);x.lineTo(-ww*.12,h*.012);x.fill();x.restore();
    sign('MAĞAZA',a+ww/2,b+h*.006,'#e0702a','#fff')}
  // Havalimanı: kontrol kulesi ve kalkan uçak
  {const a=w*.9,b=g-h*.24;R('#c8d0da',a,b+h*.05,w*.025,h*.19);R('#8fb8d8',a-w*.012,b,w*.05,h*.05,4);R('#556',a-w*.016,b-6,w*.058,8,3);
    // Kalkan uçak, yandan: kasabadakiyle aynı kırmızı-beyaz havayolu stili (logo yok). Burun sağda, tırmanıyor.
    {const L=Math.min(w*.045,70),t=L*.11;x.save();x.translate(w*.83,h*.16);x.rotate(-.18);
      x.fillStyle='#cfd4da';x.beginPath();x.moveTo(-L*.62,-t*.6);x.lineTo(-L*.98,-t*1.5);x.lineTo(-L*.86,-t*1.5);x.lineTo(-L*.5,-t*.6);x.fill(); // uzak yatay stabilize
      x.fillStyle='#f7f8fa';x.beginPath();x.moveTo(L*.98,t*.15);x.quadraticCurveTo(L*.98,-t,L*.7,-t);x.lineTo(-L*.62,-t);x.lineTo(-L,-t*1.35);x.lineTo(-L*.98,-t*.3);x.quadraticCurveTo(-L*.7,t,-L*.4,t);x.lineTo(L*.72,t);x.quadraticCurveTo(L*.96,t,L*.98,t*.15);x.fill();
      x.fillStyle='rgba(0,0,0,.1)';x.fillRect(-L*.4,t*.35,L*1.1,t*.65);
      x.fillStyle='#c8102e';x.beginPath();x.moveTo(-L*.62,-t);x.lineTo(-L*.9,-t-L*.34);x.lineTo(-L*.76,-t-L*.34);x.lineTo(-L*.42,-t);x.fill(); // kırmızı dikey kuyruk
      x.fillStyle='#2b2f36';x.beginPath();x.moveTo(L*.84,-t*.75);x.lineTo(L*.93,-t*.35);x.lineTo(L*.8,-t*.35);x.fill(); // kokpit camı
      x.fillStyle='#5a6474';for(let i=0;i<11;i++){x.beginPath();x.arc(L*(.66-i*.11),-t*.3,Math.max(1,t*.16),0,7);x.fill()} // pencereler
      x.fillStyle='#dfe3e8';x.beginPath();x.moveTo(L*.22,t*.4);x.lineTo(-L*.2,t+L*.16);x.lineTo(-L*.3,t+L*.16);x.lineTo(-L*.04,t*.4);x.fill(); // geriye açılı kanat
      x.fillStyle='#9aa2ad';x.beginPath();x.ellipse(L*.12,t*1.35,L*.13,t*.5,0,0,7);x.fill();x.fillStyle='#4a525e';x.beginPath();x.ellipse(L*.245,t*1.35,t*.12,t*.42,0,0,7);x.fill(); // motor
      x.restore()}
    sign('HAVALİMANI',a+w*.0125,b+h*.11,'#ffd23f','#1a2238')}}

// Arka planlar: yer başına basit bir illüstrasyon
function sceneBg(x,w,h,kind){
  const grad=(y0,y1,...c)=>{const gg=x.createLinearGradient(0,y0,0,y1);c.forEach((col,i)=>gg.addColorStop(i/(c.length-1),col));return gg};
  const R=(c,a,b,ww,hh,r)=>{x.fillStyle=c;x.beginPath();r?x.roundRect(a,b,ww,hh,r):x.rect(a,b,ww,hh);x.fill()};
  const img=(k,a,b,s)=>x.drawImage(gearCanvas(k,s),a,b,s,s);
  const flag=(a,b)=>{R('#8a6a4a',a,b,6,160);R('#d8322a',a+6,b,70,48);x.strokeStyle='#fff';x.lineWidth=9;x.beginPath();x.moveTo(a+8,b+2);x.lineTo(a+74,b+46);x.stroke()};
  x.clearRect(0,0,w,h);
  // Mekan sahneleri, sayfadaki iç mekanın aynısı önünde geçer (js/rooms.js); havalimanı terminali dahil
  const RK={center:'center',shop:'shop',uni:'uni',museum:'museum',airport:'travel'}[kind];if(RK&&typeof roomScene==='function'&&hasPlace(RK)){roomScene(x,w,h,RK);return}
  if(kind==='town'||kind==='kara'){const night=kind==='kara';
    x.fillStyle=grad(0,h*.6,...(night?['#03060f','#0b1a33','#1a2a44']:['#1b4a7a','#6b7fa8','#f2a65a']));x.fillRect(0,0,w,h);
    if(night){x.fillStyle='#e8eef8';x.beginPath();x.arc(w*.8,h*.16,30,0,7);x.fill()}
    x.fillStyle=night?'#070d18':'#2d3a5a';x.beginPath();x.moveTo(0,h*.55);for(let i=0;i<=8;i++)x.lineTo(w*i/8,h*(.32+.12*Math.sin(i*1.9+1)));x.lineTo(w,h*.62);x.lineTo(0,h*.62);x.fill();
    x.fillStyle=night?'#0b1424':'#3f5a4a';x.fillRect(0,h*.58,w,h*.42);
    if(night){x.fillStyle='#000';x.beginPath();x.ellipse(w*.5,h*.72,w*.2,h*.1,0,0,7);x.fill();
      for(let i=0;i<6;i++){x.fillStyle='rgba(200,220,255,.05)';x.beginPath();x.ellipse(w*(.3+i*.08),h*(.66+.02*Math.sin(i)),w*.12,h*.03,0,0,7);x.fill()}}
    else{x.fillStyle=grad(h*.62,h,'#1f7a9a','#0a3a5a');x.beginPath();x.ellipse(w*.5,h*.8,w*.55,h*.2,0,0,7);x.fill();
      townBuildings(x,w,h,R);R('#7a5a3a',w*.6,h*.72,w*.3,14)}}
  else if(kind==='shop'){x.fillStyle=grad(0,h,'#2a3550','#1a2238');x.fillRect(0,0,w,h);
    R('#c9a77a',w*.08,h*.08,w*.84,h*.56,12);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<w*.84;i+=22)for(let j=0;j<h*.56;j+=22){x.beginPath();x.arc(w*.08+i+11,h*.08+j+11,2.5,0,7);x.fill()}
    const ks=['twin','bag1','compass','cam','l1','f1','c2','w5','dpv','hood','stage','l2'],s=Math.min(90,w*.84/7);
    ks.forEach((k,i)=>img(k,w*.1+(i%6)*w*.135,h*.12+Math.floor(i/6)*h*.24,s));
    R('#5a3d28',0,h*.7,w,h*.3);R('#7a5434',0,h*.7,w,12)}
  else if(kind==='museum'){x.fillStyle=grad(0,h,'#3a3242','#1e1a26');x.fillRect(0,0,w,h);
    for(let i=0;i<5;i++){const a=w*(.04+i*.235);R('#d8cbb5',a,h*.06,w*.05,h*.62);R('#efe4cf',a-8,h*.04,w*.05+16,18);R('#efe4cf',a-8,h*.66,w*.05+16,18)}
    const its=[{ty:'amph'},{ty:'mask'},{ty:'pot'},{ty:'coin'}];
    its.forEach((it,i)=>{const a=w*(.12+i*.235),b=h*.36;const rg0=x.createRadialGradient(a+40,b,5,a+40,b,140);rg0.addColorStop(0,'rgba(255,230,170,.3)');rg0.addColorStop(1,'rgba(255,230,170,0)');x.fillStyle=rg0;x.fillRect(a-100,b-140,280,280);
      R('rgba(180,220,255,.12)',a,b-40,80,90,6);x.strokeStyle='rgba(200,230,255,.4)';x.lineWidth=2;x.strokeRect(a,b-40,80,90);x.drawImage(itemCanvas(it,60),a+10,b-25,60,60);R('#5a4a3a',a-6,b+50,92,30)});
    R('#2a2230',0,h*.72,w,h*.28)}
  else if(kind==='uni'){x.fillStyle=grad(0,h,'#2c3e50','#1a2533');x.fillRect(0,0,w,h);
    R('#f4f6f8',w*.06,h*.08,w*.5,h*.46,6);x.strokeStyle='#2f6fb0';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(w*.1,h*.3);x.lineTo(w*.2,h*.26);x.lineTo(w*.3,h*.34);x.lineTo(w*.42,h*.22);x.moveTo(w*.3,h*.34);x.lineTo(w*.34,h*.46);x.stroke();
    x.fillStyle='#ffd23f';x.beginPath();x.arc(w*.1,h*.3,7,0,7);x.fill();
    for(let i=0;i<4;i++){R(['#ffd58a','#a8ecff','#d4c4ff','#c9f2b0'][i],w*.62+i*w*.085,h*.12,w*.07,h*.09,3);R('#c0392b',w*.62+i*w*.085+w*.03,h*.115,8,8,4)} // panoya iğneli kartlar
    R('#6a4a32',w*.6,h*.36,w*.36,10);for(let i=0;i<6;i++){const a=w*(.62+i*.055);R('rgba(200,240,255,.5)',a,h*.27,w*.03,h*.09,4);R(i%2?'#7df0ff':'#b08a5a',a,h*.31,w*.03,h*.05,3)} // numune şişeleri
    R('#4a5a6a',0,h*.64,w,h*.36)}
  else if(kind==='center'){x.fillStyle=grad(0,h,'#1d5a6a','#123a4a');x.fillRect(0,0,w,h);
    R('#e8eef2',0,h*.62,w,h*.38);x.fillStyle=grad(h*.66,h,'#4ac0e0','#1a7ab0');x.fillRect(w*.1,h*.68,w*.8,h*.32);
    x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;for(let i=0;i<w*.8;i+=30){x.beginPath();x.moveTo(w*.1+i,h*.68);x.lineTo(w*.1+i,h);x.stroke()}
    flag(w*.08,h*.2);for(let i=0;i<5;i++)img(i%2?'single':'twin',w*.55+i*w*.07,h*.4,w*.07);R('#5a3d28',w*.53,h*.58,w*.38,10)}
  else if(kind==='airport'){x.fillStyle=grad(0,h,'#506a8a','#2a3a52');x.fillRect(0,0,w,h);
    x.fillStyle=grad(h*.08,h*.6,'#7ac0f0','#d8ecf8');x.fillRect(w*.06,h*.08,w*.6,h*.52);x.strokeStyle='#2a3a52';x.lineWidth=8;for(let i=0;i<=3;i++){x.beginPath();x.moveTo(w*.06+i*w*.2,h*.08);x.lineTo(w*.06+i*w*.2,h*.6);x.stroke()}
    x.fillStyle='#eef2f8';x.save();x.translate(w*.36,h*.3);x.rotate(-.12);x.beginPath();x.ellipse(0,0,w*.16,h*.03,0,0,7);x.fill();x.beginPath();x.moveTo(-w*.02,0);x.lineTo(w*.04,h*.1);x.lineTo(w*.07,h*.1);x.lineTo(w*.04,0);x.fill();
    x.beginPath();x.moveTo(-w*.13,0);x.lineTo(-w*.16,-h*.07);x.lineTo(-w*.13,-h*.07);x.lineTo(-w*.09,0);x.fill();x.restore();
    R('#10131c',w*.7,h*.1,w*.26,h*.32,8);x.fillStyle='#ffd23f';x.font='bold '+Math.round(h*.03)+'px Nunito,system-ui';x.textBaseline='top';
    ['KALKIŞ','CANCÚN   10:40','LYON       12:15','İSTANBUL 14:05'].forEach((s,i)=>x.fillText(s,w*.72,h*(.13+i*.07)));R('#3a4a62',0,h*.66,w,h*.34)}
  else if(kind==='mx'){x.fillStyle=grad(0,h,'#2a6a3a','#0d2a18');x.fillRect(0,0,w,h);
    for(let i=0;i<14;i++){x.fillStyle=i%2?'#1e5a2c':'#2f7a3a';x.beginPath();x.ellipse(w*(i/13),h*.12+20*Math.sin(i),w*.09,h*.14,0,0,7);x.fill()}
    x.fillStyle='#1a120a';x.beginPath();x.ellipse(w*.5,h*.66,w*.34,h*.22,0,0,7);x.fill();
    x.fillStyle=grad(h*.55,h*.85,'#3ee0d0','#0a6a8a');x.beginPath();x.ellipse(w*.5,h*.72,w*.28,h*.13,0,0,7);x.fill();
    for(let i=0;i<4;i++){x.fillStyle='rgba(255,255,220,.08)';x.beginPath();x.moveTo(w*(.4+i*.06),0);x.lineTo(w*(.44+i*.06),0);x.lineTo(w*(.48+i*.04),h*.7);x.lineTo(w*(.42+i*.04),h*.7);x.fill()}
    x.strokeStyle='#2a5a20';x.lineWidth=4;for(let i=0;i<7;i++){x.beginPath();x.moveTo(w*(.2+i*.1),0);x.quadraticCurveTo(w*(.22+i*.1),h*.25,w*(.2+i*.1),h*(.35+.1*Math.sin(i)));x.stroke()}}
  else if(kind==='fr'){x.fillStyle=grad(0,h*.6,'#8ab8e0','#e0ecf4');x.fillRect(0,0,w,h);
    x.fillStyle='#d8d0bc';x.beginPath();x.moveTo(0,0);x.lineTo(w*.34,0);x.lineTo(w*.3,h*.3);x.lineTo(w*.36,h*.62);x.lineTo(0,h*.7);x.fill();
    x.beginPath();x.moveTo(w,0);x.lineTo(w*.66,0);x.lineTo(w*.7,h*.35);x.lineTo(w*.62,h*.62);x.lineTo(w,h*.7);x.fill();
    x.strokeStyle='rgba(120,110,90,.35)';x.lineWidth=2;for(let i=0;i<9;i++){x.beginPath();x.moveTo(0,h*.08*i);x.lineTo(w*.3,h*.08*i+10);x.moveTo(w,h*.08*i);x.lineTo(w*.68,h*.08*i+12);x.stroke()}
    x.fillStyle='#5a8a3a';x.fillRect(0,h*.6,w,h*.4);x.fillStyle=grad(h*.6,h,'#3a7a9a','#1a4a6a');x.beginPath();x.moveTo(w*.42,h*.6);x.lineTo(w*.58,h*.6);x.lineTo(w*.75,h);x.lineTo(w*.25,h);x.fill();
    x.fillStyle='#0a1418';x.beginPath();x.ellipse(w*.5,h*.6,w*.06,h*.05,0,Math.PI,0);x.fill()}
  // alt kısım: diyalog kutusu okunaklı kalsın
  x.fillStyle=grad(h*.5,h,'rgba(4,8,20,0)','rgba(4,8,20,.8)');x.fillRect(0,h*.5,w,h*.5)}

// --- Sahne oynatıcı ---
const SC={q:[],cur:null,i:0,ch:0,t:0,slots:[null,null],last:null};
// sc: sahneyi kuyruğa ekle (id daha önce oynadıysa eklenmez). Gazeteler kuyruğa girerken kaydedilir: sahne atlansa da kupür kalır.
function sc(id,bg,lines){if(id){if(S.seen[id])return;S.seen[id]=1}
  lines=lines.filter(Boolean);if(!lines.length)return;
  for(const l of lines)if(l.news&&!l.news.kept){l.news.kept=1;S.news.push({h:l.news.h,s:l.news.s,cty:l.news.cty||S.country,no:S.news.length+1,ic:l.news.ic||null,dv:S.log.length})}
  const last=SC.q[SC.q.length-1];if(last&&last.bg===bg&&!SC.cur)last.lines.push(...lines);else SC.q.push({bg,lines})}
const sceneOn=()=>!!SC.cur;
function playScenes(){if(SC.cur||!SC.q.length||S.scr==='dive'||S.scr==='title')return;
  SC.cur=SC.q.shift();SC.i=0;SC.slots=[null,null];SC.last=null;
  // İç mekan sahnesi: konuşanlar tezgahın arkasında (RM.cast). Sayfanın kendi odasındaysak sahne o odada oynar:
  // sağ panel gizlenir, oda tüm genişliği alır; sahne bitince panel sağdan kayarak gelir.
  const RK={center:'center',shop:'shop',uni:'uni',museum:'museum',airport:'travel'}[SC.cur.bg];
  SC.room=RK&&hasPlace(RK)?RK:null;SC.inroom=!!(SC.room&&S.scr==='page'&&S.page===SC.room&&document.querySelector('#view .room'));
  RM.cast=SC.room?(SC.inroom?[(HOST[RK]||INSTR)[S.country]||HOST[RK].tr]:[]):null;RM.who=RM.talk=null;
  $('scene').classList.toggle('inroom',SC.inroom);document.body.classList.toggle('inroom',SC.inroom);
  const sb=$('sceneBg');sb.width=innerWidth;sb.height=innerHeight;if(!SC.inroom)sceneBg(sb.getContext('2d'),sb.width,sb.height,SC.cur.bg);
  $('scene').style.display='block';for(const c of ['porL','porR'])$(c).className='por off';
  lineStart();requestAnimationFrame(sceneTick)}
function lineStart(){const l=SC.cur.lines[SC.i];SC.ch=0;SC.t=0;
  const paper=$('paper'),box=$('scbox');
  if(l.news){paper.style.display='block';box.style.display='none';for(const c of ['porL','porR'])$(c).classList.add('off');renderPaper(l.news);return}
  paper.style.display='none';box.style.display='block';
  const [k,txt]=l,nm=$('scname');
  if(k){const w0=who(k);nm.style.display='';nm.innerHTML='';nm.append(el('b','',w0.n),el('span','r',w0.r));
    // konuşan bir yuvaya: zaten sahnedeyse orada kalır, yoksa bir önceki konuşanın olmadığı yuvaya girer
    let s=SC.slots.indexOf(k);if(s<0){s=!SC.slots[0]?0:!SC.slots[1]?1:SC.slots[0]===SC.last?1:0;SC.slots[s]=k}
    // Odada en çok iki kişi: yeni gelen, bir önceki konuşanın olmadığı yere geçer
    if(SC.room&&!RM.cast.includes(k)){if(RM.cast.length<2)RM.cast.push(k);else RM.cast[RM.cast[0]===SC.last?1:0]=k}
    SC.last=k}else nm.style.display='none';
  if(SC.room)RM.who=k||null;
  ['porL','porR'].forEach((id,i)=>{const c=$(id);c.className='por'+(SC.slots[i]&&!SC.room?'':' off')+(SC.slots[i]&&SC.slots[i]!==k?' dim':'')});
  $('sctext').className='sctext'+(k?'':' nar');$('sctext').textContent='';SC.full=txt}
function renderPaper(n){const p=$('paper');p.innerHTML='';
  p.append(el('div','mast','KIYI POSTASI'),el('div','issue','Sayı '+(100+S.news.findIndex(x=>x.h===n.h)+1)+' · Bilim ve Keşif · '+(CTY[n.cty||S.country]||CTY.tr).n),el('h2','',n.h));
  const row=el('div','prow');if(n.ic){const c=itemCanvas(n.ic,40);c.style.width=c.style.height='96px';row.append(c)}row.append(el('p','',n.s));p.append(row,el('div','small','Devam etmek için tıkla'))}
function sceneTick(now){if(!SC.cur)return;const dt=1/60;SC.t+=dt;const l=SC.cur.lines[SC.i];
  if(l&&!l.news){if(SC.ch<SC.full.length){SC.ch=Math.min(SC.full.length,SC.ch+dt*48);$('sctext').textContent=SC.full.slice(0,Math.floor(SC.ch))}
    $('scnext').style.visibility=SC.ch>=SC.full.length?'visible':'hidden'}
  const talking=l&&!l.news&&SC.ch<SC.full.length;
  if(SC.room){RM.talk=talking?l[0]:null;
    if(!SC.inroom&&now-(SC.drawn||0)>33){SC.drawn=now;const sb=$('sceneBg');roomScene(sb.getContext('2d'),sb.width,sb.height,SC.room,now/1000)}
    return requestAnimationFrame(sceneTick)}
  ['porL','porR'].forEach((id,i)=>{const k=SC.slots[i];if(!k)return;const c=$(id),x=c.getContext('2d');x.setTransform(2,0,0,2,0,0);
    const tt=now/1000+i*1.7,bl=(tt%3.6)<.12;portrait(x,k,tt,talking&&l[0]===k,bl)});
  requestAnimationFrame(sceneTick)}
function sceneNext(){if(!SC.cur)return;const l=SC.cur.lines[SC.i];
  if(l&&!l.news&&SC.ch<SC.full.length){SC.ch=SC.full.length;$('sctext').textContent=SC.full;return}
  SC.i++;if(SC.i<SC.cur.lines.length)return lineStart();sceneEnd()}
function sceneEnd(){SC.cur=null;$('scene').style.display='none';RM.cast=RM.who=RM.talk=null;$('scene').classList.remove('inroom');
  if(SC.inroom){SC.inroom=false;const b=document.body;b.classList.remove('inroom');b.classList.add('slidein');clearTimeout(SC.st);SC.st=setTimeout(()=>b.classList.remove('slidein'),900)}save();if(SC.q.length)playScenes();else if(S.scr==='hub'){renderHub();storyDecorate('hub')}}
$('scene').onclick=e=>{if(e.target.id!=='scSkip')sceneNext()};
$('scSkip').onclick=()=>sceneEnd();
addEventListener('keydown',e=>{if(!SC.cur)return;const k=e.key;e.stopImmediatePropagation();e.preventDefault();
  if(k===' '||k==='Enter'||k==='ArrowRight'||k==='ArrowDown')sceneNext();if(k==='Escape')sceneEnd()},true);

// --- Katkı puanı (XP): her zaman kayıttan hesaplanır, ayrıca saklanmaz ---
// Görev: q.xp · kurtarma: r.kp · Tayland: çocuk başına 10 + tamamlama 60 · her 100 m yeni ölçülen tünel 1 ·
// her başarılı dalış 1 (kurs ve kurtarılarak çıkış sayılmaz) · başarım 2 (zor olanlar 3). Kurs, sertifika ve gazete XP vermez.
const KP_SURVEY=100,KP_DIVE=1,KP_ACH=2,KP_ACH_HARD=3,KP_KID=10,KP_TH=60;
const ACH_HARD=['Altın maske','Fotoğrafçı','Tam harita','Tam donanım','Gezgin','Görev adamı']; // zor başarımlar 3 puan
const qKP=q=>q.xp||0;
function kpRaw(){const s=S.seen;
  return QUESTS.filter(q=>S.qd[q.id]).reduce((a,q)=>a+qKP(q),0)
    +RESCUES.filter(r=>s[r.id+'_done']).reduce((a,r)=>a+r.kp,0)
    +(s.th_kids||0)*KP_KID+(s.th_done?KP_TH:0)
    +surveyed()/KP_SURVEY+svCaves().filter(c=>s['svd_'+c.id]).length*KP_SVDONE
    +S.log.filter(d=>!d.course&&!d.dead).length*KP_DIVE
    +achHave().reduce((a,n)=>a+(ACH_HARD.includes(n)?KP_ACH_HARD:KP_ACH),0)
    +(s.xpB||0)} // xpB: test kolaylığı (banka kutusuna 5 tıklama)
const kp=()=>Math.floor(kpRaw());
// Karadüden: XP şartı yok. Kartta yalnız koşullar; oyuncu hazır olunca kendisi girer. Keşif ekibi sahnesi Tech 3 sertifikasıyla gelir.
const kdReady=()=>!!cert.tech3;
const KD_COND=['Tahmini derinlik 100+ m','Su sıcaklığı 4 °C','Girişte yüksek akıntı, hemen ardından ani derinleşme','Dar ve soğuk bir baca','Haritası yok, hat yok'];

// --- Metinler ---
// Görev verirken (say) ve teslimde (thx); bazı görevler gazeteye çıkar (news)
const QTXT={
  e1:{say:'Selam! Ece, mağaracılık kulübünden. Haritası olmayan mağara yok sayılır. Pusulan ve Cave Survey kartın varsa Mavi Kuyu’nun ilk 150 metresini ölçelim mi?',thx:'Çizimlerin temiz! Kulüp arşivine girdi. Bundan sonrası senin: hangi mağarayı baştan sona ölçersen ölç, kulüp her biri için +'+KP_SVDONE+' katkı puanı verir.'},
  m1:{say:'İlk işin basit: Mavi Kuyu’dan üç sikke getir. Her sikke vitrinde bir hikaye anlatır.',thx:'Üç sikke! Biri Bizans dönemi gibi duruyor. Çok iyi iş.'},
  m2:{say:'Mavi Kuyu’da iki amfora var. Biri dar geçidin ardında; sidemount olmadan sığmazsın. Kursu Meksika’da veriyorlar.',thx:'İki amfora birden! Vitrin hazır, basın da yolda.',
    news:{h:'Mavi Kuyu’dan iki antik amfora çıkarıldı',s:'Gönüllü mağara dalgıcı, müze ekibiyle birlikte çalışarak iki amforayı vitrine kazandırdı.',ic:{ty:'amph'}}},
  m3:{say:'Hoş geldin, ben Lucía, Maya Müzesi’nden. Sak Ha’da bir Maya çömleği var; Kemal Bey’in müzesiyle ortak sergi açmak istiyoruz.',thx:'Çömlek sağlam geldi! Ortak sergi kesinleşti.'},
  m4:{say:'Cenotelerde yeşim boncuklar var. Beş tane toplarsan bir Maya kolyesini yeniden dizebiliriz.',thx:'Beş boncuk, tam bir dizi. Restoratörler çok sevindi.'},
  m5:{say:'Bonjour, ben Henri, Tarih Öncesi Müzesi’nin müdürü. Vadideki mağaralarda Gallo-Roma sikkeleri bulunuyor; dört tane yeter.',thx:'Dört sikke. Roma’nın ulaştığı en ıssız köşelerden birinden.'},
  m6:{say:'Fontaine Noire’ın yan kolunda Neolitik bir çanak varmış. Altı bin yıllık.',thx:'Altı bin yıllık çanak, tek parça! Gördüğüm en güzel buluntulardan.'},
  l1:{say:'Merhaba, ben Leyla. Eserleri yerinden oynatmadan belgelemek isterim. Mavi Kuyu’daki mağara resimlerini fotoğraflar mısın?',thx:'Bu fotoğraflarla resimlerin yaşını tahmin edebiliriz. Teşekkürler!'},
  l2:{say:'Akıntılı kolun ardında bir yazıt var. Akıntıya karşı yüzmek zor; teknik palet ya da DPV işini kolaylaştırır.',thx:'Yazıt okunuyor! Kasabanın eski adı geçiyor olabilir.',
    news:{h:'Mavi Kuyu’daki yazıt ilk kez belgelendi',s:'Akıntılı galerideki antik yazıtın fotoğrafları üniversiteye ulaştı. Arkeologlar metni çözmeye başladı.',ic:{ty:'paint'}}},
  l3:{say:'Ben Diego, arkeoloğum. Sak Ha’da bir Maya duvar resmi var; su altında kaldığı için hiç belgelenmedi.',thx:'Renkler hala duruyor… Bu fotoğraf makale olacak.',
    news:{h:'Cenotede Maya duvar resmi belgelendi',s:'Sak Ha’daki duvar resmi, ortak Türk-Meksika ekibinin fotoğraflarıyla ilk kez kayda geçti.',ic:{ty:'paint'}}},
  l4:{say:'Ben Aline, tarih öncesi arkeoloğuyum. Fontaine Noire’da Paleolitik el izleri var; otuz bin yıllık olabilir.',thx:'İnsanlığın en eski imzalarından biri. Elin titremedi mi?',
    news:{h:'Fransa’da su altındaki el izleri fotoğraflandı',s:'Kaynak mağarasındaki Paleolitik el izleri, gönüllü bir dalgıcın fotoğraflarıyla belgelendi.',ic:{ty:'paint'}}},
  d1:{say:'Ben Deniz, biyoloğum. Mağaralarda gözsüz, renksiz canlılar yaşar. Mavi Kuyu’da iki türü fotoğraflar mısın?',thx:'Harika kareler! Bu karidesin buradaki kaydı ilk olabilir.'},
  d2:{say:'Ben Rafael, biyoloğum. Cenotelerde Remipedia yaşar: çok eski bir kabuklu soyu. Üç tür lazım, biri o olursa çok mutlu olurum.',thx:'Remipedia! Bunu görmek için yıllarca bekledim.',
    news:{h:'Cenotede nadir Remipedia fotoğraflandı',s:'Mağaralara özgü bu kabuklunun yeni kaydı biyologları heyecanlandırdı.',ic:{ty:'species',n:'Remipedia'}}},
  d3:{say:'Ben Camille, biyoloğum. Kaynak sularımızda Niphargus amfipodu yaşar. Yılan balıkları da kaynak suyuna kadar çıkar.',thx:'İki tür daha. Avrupa kaydı için çok değerli.'},
  w1:{say:'Mavi Kuyu’nun soğuk kolundaki su başka bir kaynaktan geliyor olabilir. Oradan da numune lazım; su 8 derece, iyi giyin.',thx:'Bu su yağmurdan değil, derinden geliyor. Analiz başlıyor.'},
  w2:{say:'Mert ben, hidrojeolog. Mavi Kuyu’da iki su katmanı olduğunu düşünüyorum. 30 metrenin altından, E–F tünelinden bir numune alır mısın?',thx:'Katmanlar farklı! Mağara iki ayrı sistemi birleştiriyor.'},
  w3:{say:'Paul, hidrojeolog. Fontaine Noire’ın akıntısı bütün vadiyi besliyor. Akıntılı galeriden numune alabilir misin?',thx:'Bu numuneyle vadinin içme suyunu koruma planı yazılacak.'},
  a1:{say:'Merhaba, Aslı. Jeoloğum. Tortu katmanları mağaranın günlüğüdür. B–C tünelinden bir numune alır mısın?',thx:'Katmanlar çok net. Bu mağara sandığımızdan yaşlı.'},
  a2:{say:'Ben Itzel, jeoloğum. Yax Ch’en’in dibindeki tortu, Maya döneminin iklimini anlatıyor olabilir.',thx:'Kuraklık izleri var! Tarihçiler bunu çok tartışacak.'},
  a3:{say:'Hugo, jeolog. Gouffre de l’Ours’un dibinde, 75 metrede tortu var. Oraya kimse numune için inmedi.',thx:'75 metreden numune! Buzul çağlarının izleri bunda olabilir.',
    news:{h:'75 metreden bilim için numune',s:'Gouffre de l’Ours’un dibine inen dalgıç, jeologlar için eşsiz bir tortu örneği çıkardı.',ic:{ty:'sample',n:'Tortu numunesi'}}}};
const qSay=q=>[q.who,(QTXT[q.id]||{}).say||q.d];
// Yeni açılan görevler: o ülkede, görev veren sahnede görevi verir
function giveLines(){const out=[];for(const q of qActive())if(q.cty===S.country&&!S.seen['qg_'+q.id]){S.seen['qg_'+q.id]=1;out.push(qSay(q))}return out}

const BUY={
  bag1:'Fileli çanta: hafif, sağlam. Dolunca sürtünme artar, aklında olsun.',
  bag2:'Büyük çanta… Hırsla doldurma; dolu çanta gazını da yer.',
  cam:'Kamerayla fotoğraf görevleri artık senin. Lensi silmeyi unutma!',
  compass:'Pusula! Artık yönünü ve girişin nerede olduğunu görürsün. Köşede küçük bir harita da çıkar.',
  dpv:'DPV hızlıdır ama dikkat: hızlı gidersen dönüş yolu da uzar. Gaz planını ona göre yap.',
  ccr:'CCR… Bunu satarken hep aynı şeyi söylerim: her dalıştan önce kontrol listesi.',
  dry:'Kuru elbise: Fransa’nın 11 derecesi için şart. Ama sıcak suda pişersin.',
  stage:'Stage tüpü! Gaz değişimini dikkatli yap: yanlış derinlikte yanlış gaz olmaz.',
  side:'Sidemount takımı: dar geçitler artık senin.'};
const CERT={side:'Sidemount kartın hayırlı olsun! Dar geçitler artık seni durdurmaz. Takımını Mağaza’dan alabilirsin.',
  nitrox:'Nitrox tamam. Unutma: MOD 33 metre. Daha derinde oksijen dosttan düşmana döner.',
  tech1:'Tech 1! Sırtında çiftli tüp, karışımın trimix. 60 metre seni bekliyor.',
  tech2:'Tech 2: ilk stage ve gaz değişimi, 90 metre. Gaz planın artık bir sayfa değil, bir defter.',
  tech3:'Tech 3! 100 metrenin altına inen çok az dalgıç var. Karadüden’in de 100 metreyi geçtiği söyleniyor.',
  dpv:'DPV kartın hazır. Akıntıya karşı bile ilerlersin; yeter ki dönüş gazını unutma.',
  ccr:'CCR! Kapalı devre gazını uzatır, ama cihazına hep güvenme, kontrol et. Uzun dalışların kapısı bu.',
  survey:'Cave Survey tamam. Pusulayla yüzdüğün her yeni metre artık haritaya ve bilime geçiyor.'};

// --- Tetikler ---
function storyAfterShow(s){
  if(s==='hub'){
    if(!S.seen.intro&&!S.log.length)sc('intro','town',[[null,'Mavi Kuyu’nun kıyısındaki küçük kasaba. Dalış okulunun önünde biri el sallıyor.'],
      ['selin','Hoş geldin! Ben Selin, buranın eğitmeniyim. Mağara dalgıcı kartın elinde; gerisini birlikte öğreneceğiz.'],
      ['selin','Kasabada her şey birkaç adım ötede: Mağaralar, Mağaza, dalış okulu, Üniversite ve Müze. Havalimanı Üniversite’nin arkasında, pistin önünde; Logbook ve sertifikaların yukarıda.'],
      ['selin','Burada bilim insanlarıyla çalışırız. Bulduğun eserler müzeye, numuneler üniversiteye gider; sen de bulucu ödülü alırsın.'],
      ['selin','Önce dalış okulunda kısa bir check dive yapalım; tuşları orada öğrenirsin. Sonra ilk gerçek dalışın Mavi Kuyu.'],
      ['selin','Kuralı biliyorsun: gazın üçte biri içeri, üçte biri dışarı, üçte biri rezerv.']]);
    obCheck();kpCheck()}
  if(s==='page'){const pg=S.page,c=S.country,loc=c!=='tr'&&c!=='hm';
    // Yurt dışında mekanın ilk ziyareti: o ülkenin yerel kişisi kısaca karşılar (Türkiye tanıtımları Türkiye'de kalır)
    if(loc&&HOST[pg]&&HOST[pg][c]&&pg!=='center'){const h=HOST[pg][c],n=who(h).n.replace(/^(Doç\. )?Dr\. /,'').split(' ')[0];
      const L={shop:'Hoş geldin! '+n+' ben. Raflarda dalış için her şey var; sertifika isteyen ekipmanı kursu bitirince satarım.',
        uni:'Hoş geldin! Ben '+n+'. Burası görev panosu: bu ülkedeki araştırmacıların istekleri burada. Görevleri biz veriyoruz.',
        museum:'Hoş geldin! Ben '+n+', müze müdürü. Bulduğun her şey burada sergilenir; Kemal Bey’in müzesiyle ortak çalışıyoruz.',
        travel:'Nereye uçmak istersin? Bilet tek yön; ekipmanın ve sertifikaların seninle gelir.'}[pg];
      if(L)sc('v_'+pg+'_'+c,pg==='travel'?'airport':pg,[[h,L]])}
    if(pg==='prep')sc('v_prep','center',[['selin','Burası dalış hazırlığı. Soldaki dolaptan ekipmanı dalgıcın üstüne sürükle ya da tıkla.'],
      ['selin','Tüp, ışık ve palet her zaman takılı olmalı. Hava dolumu ücretsiz; Nitrox ve trimix için önce kurs gerekiyor.'],
      ['selin','Sağdaki dalış planına bak: gazın, üçte bir kuralıyla menzilin ve ne kadar üşümeden kalacağın orada. Hazırsan “Dalışa başla”. Ben girişte bekliyorum.']]);
    if(pg==='shop'&&!loc)sc('v_shop','shop',[['tolga','Hoş geldin! Tolga ben. Bu raflardaki her şeyi kendim denedim, için rahat olsun.'],
      ['tolga','Çantasız dalarsan cebine ancak iki küçük şey sığar. İlk paranla fileli çanta al derim.'],
      ['tolga','Kamera da iyi yatırım: arkeolog da biyolog da fotoğraf istiyor. Sertifika isteyen ekipmanı kursu bitirince satarım.']]);
    if(pg==='center'&&!S.seen.trial)sc('v_trial','center',[['selin','Check dive ücretsiz. Kısa ve sığ bir tünel: yüzmeyi, hızlı yüzmeyi, görünümü ve bir şey almayı deneyeceksin.'],
      ['selin','Başlamadan önce sana yapacaklarını ve tuşları özetleyeceğim. Her kurstan önce de böyle bir özet var.']]);
    else if(pg==='center'&&!loc)sc('v_center','center',[['selin','Kurslar burada. Her kurs bir eğitim dalışı: geçersen kartın açılır, kalırsan ücretsiz tekrar.'],
      ['selin','Burada Nitrox, Tech 1, Tech 2, DPV ve Cave Survey veriyoruz. Sidemount, CCR ve Tech 3 gibi kursları başka ülkelerin dalış okullarında bulursun.'],
      ['selin','Karadüden’i soracaksın, biliyorum. Ne alman gerektiğini söylemeyeceğim: kartındaki koşullara bak, kararı sen ver. Kursların her biri deneyim ister: kartında kaç deneyim puanı (XP) gerektiği yazar. XP dalışlar, görevler ve ölçümle kazanılır; kursun kendisi XP vermez.']]);
    if(pg==='travel'&&!loc)sc('v_travel','airport',[[HOST.travel.tr,'Hoş geldin! Kalkış tablosunda açık rotalar ve kapılar yazıyor; kapalı ülkelere davet, deneyimin (XP) arttıkça gelir.'],
      [null,'Ekipmanın ve kartların seninle gelir. Her ülkenin kendi mağaraları, buluntuları ve görevleri var.']]);
    if(pg==='museum'&&!loc)sc('v_museum','museum',[['mudur','Ah, dalgıcımız! Kemal Aydın, müze müdürü. Bulduğun her şey burada sergileniyor; adın da vitrinin altında.'],
      ['mudur','Keşif kartları da burada: fotoğrafladığın büyük keşifler. Benim isteklerimi Üniversite’deki panoya bırakıyorum.']]);
    if(pg==='uni'){
      if(!S.seen.v_uni&&!loc)sc('v_uni','uni',[['leyla','Hoş geldin! Ben Leyla. Burası görev panosu: müze, üniversitenin bölümleri ve mağaracılık kulübü isteklerini buraya asar.'],
        ['mudur','Ben de buradayım: Kemal Aydın, müze müdürü. Eser isteklerim panoda; bulduklarını müzede sergileriz.'],
        ['mudur','Bir de Karadüden var… Dağın eteğindeki o kara kuyu. Efsaneye göre dibi yokmuş. Bugüne kadar kimse girişteki bacayı geçemedi.'],
        ['mudur','Bir gün biri geçecek. Belki sen. Ama önce eğitim, ekipman ve deneyim. Bize yardım ettikçe deneyim puanın (XP) birikir.']]);
      sc(null,'uni',giveLines())}}
  playScenes()}
const _show2=show;show=s=>{_show2(s);if(S.scr===s)storyDecorate(s);if(s!=='dive'&&s!=='title')storyAfterShow(s)};

function storyBuy(k){const first=!S.seen.buy_any;
  if(BUY[k])sc('buy_'+k,'shop',[['tolga',(first?'İlk alışverişin hayırlı olsun! ':'')+BUY[k]]]);
  else if(first)sc(null,'shop',[['tolga','İlk alışverişin hayırlı olsun! Yeni ekipmanı dalış hazırlığında takarsın.']]);
  S.seen.buy_any=1;playScenes()}
// Yeni ülkede rehber: buradaki dalış okulunun kursları (kurslar ülkeye bağlı)
const crsTalk=c=>{const l=crsIn(c);return 'Dalış okulumuza de uğra: burada '+l.slice(0,-1).join(', ')+(l.length>1?' ve ':'')+l[l.length-1]+' kursları var. Her ülkenin dalış okulu farklı kurslar verir; yenilerini orada bulursun.'};
function storyArrive(k){
  if(k==='mx')sc('arr_mx','mx',[['ana','¡Bienvenido! Ben Ana, cenote rehberiyim. Yucatán’da su 25 derece; kuru elbiseyi bavulda bırakabilirsin.'],
    ['ana','Sak Ha uzun ve sığ; Yax Ch’en ise derin bir kuyu. Cenoteler bizim için kutsaldır, buluntulara saygılı ol.'],
    ['ana','Görevler üniversitede: Diego ve ekibi seni bekliyor. Bulduklarını Lucía’nın Maya Müzesi’ne götür; Kemal Bey’in müzesiyle ortak çalışıyorlar.'],
    ['ana',crsTalk('mx')]]);
  if(k==='fr')sc('arr_fr','fr',[['luc','Bonjour ! Ben Luc, mağara rehberi. Burada su 11–12 derece, akıntı da güçlü.'],
    ['luc','Fontaine Noire’ın ana galerisi DPV’siz zor geçilir. Gouffre de l’Ours’un bacası 70 metreye iner: trimixsiz düşünme bile.'],
    ['luc','Ama karşılığında Paleolitik el izleri var. Dünyada çok az kişi gördü.'],
    ['luc','Üniversitede Aline ve ekibinin görevleri var; buluntular Henri’nin Tarih Öncesi Müzesi’ne gider.'],
    ['luc',crsTalk('fr')]]);
  if(k==='tr')sc('arr_tr','town',[['selin','Döndün! Yolculuk nasıldı? Mavi Kuyu seni bekliyordu.']])}

// Yüzeye çıkış: kurs, görev teslimi, gazete, kilometre taşları, katkı puanı
function storySurface(L){
  if(L.ck==='trial'&&L.res==='Tamamlandı')sc('trial_done','center',[['selin','Harika! Tuşlar elinde. Unutma: C’yi basılı tutmazsan hiçbir şey kendiliğinden çantana girmez; gözün açık olsun.'],
    ['selin','Şimdi gerçek dalış: Mağaralar’dan Mavi Kuyu’yu seç.']]);
  if(L.ck&&L.res==='Sertifika'){if(CERT[L.ck])sc('cert_'+L.ck,'center',[['selin',CERT[L.ck]]]);
    if(L.ck==='survey')sc('ece_intro','uni',[['ece','Selam! Ece, mağaracılık kulübünden. Cave Survey kartını duydum, hoş geldin aramıza.'],
      ['ece','Bizim için haritası olmayan mağara yok sayılır. Hangi mağarayı baştan sona ölçersen ölç, kulüp her biri için +'+KP_SVDONE+' XP verir; ölçtüğün her 100 metre de ayrıca 1 XP. Kulüp para ödemez, ama haritalar senin adınla arşive girer.'],
      ['ece','Panoda yazmaz, ama hepsi açık bir iş: her ülkede, her mağarada. Ne zaman bittiğini ancak son tüneli ölçünce anlarsın.']])}
  if(L.dead&&!L.course)sc('ms_dead','town',[['selin','Kurtarma ekibi seni çıkardı, iyisin. Bu sefer şanslıydın.'],
    ['selin','Dönüş basıncını hep aklında tut. Gazın üçte ikisine inince dön; soğuk suda daha da erken.']]);
  else if(!L.course&&!L.dead){
    if(S.log.filter(d=>!d.course&&!d.dead).length===1)sc('ms_first','town',[['selin','Tekrar hoş geldin! İlk dalış hep en uzun gelir.'],
      ['selin','Bulduklarını Müze’ye teslim ettik, vitrinde görebilirsin. Görevler için Üniversite’ye uğra; araştırmacılar seni bekliyor.']]);
    if(L.sv){sc('ms_survey','center',[['selin','İlk ölçüm notların üniversitede! Haritalar artık senin çizdiğin çizgilerle büyüyecek.']])}
    const lines=[];
    for(const q0 of L.quests||[]){const q=QUESTS.find(x=>x.id===q0.id);if(!q)continue;S.seen['qd_'+q.id]=1;
      const T=QTXT[q.id]||{};lines.push([q.who,(T.thx||'Teşekkürler, görev tamam!')+' (+'+qKP(q)+' XP)']);
      if(T.news)lines.push({news:{...T.news,cty:q.cty}});
    }
    lines.push(...giveLines()); // yerine gelen yeni görevler
    for(const c of svCaves())if(!S.seen['svd_'+c.id]&&svDone(c)){S.seen['svd_'+c.id]=1;L.xp=(L.xp||0)+KP_SVDONE; // mağaranın ölçümü tamam
      lines.push(['ece',c.n+': son tünel de ölçüldü, haritası eksiksiz! Kulüp arşivine giriyor. (+'+KP_SVDONE+' katkı)'],
        {news:{h:'Haritası tamamlandı: '+c.n,s:'Gönüllü dalgıç ve mağaracılık kulübü, mağaranın bütün tünellerini ölçerek ilk eksiksiz haritayı çıkardı.',ic:{ty:'reel'},cty:c.cty}})}
    if(lines.length)sc(null,'uni',lines);
    const d=L.maxD;
    if(d>=30)sc('ms_30','town',[['selin','Otuz metrenin altı! Havayla narkoz yavaş yavaş başlar; gözüne bir şeyler görünürse sakin kal.']]);
    if(d>=60)sc('ms_60','town',[['selin','Altmış metre. Burası trimix dünyası; her dalış artık ciddi bir plan ister.']]);
    if(d>=100)sc('ms_100','town',[['selin','Yüz metreyi geçtin! Kasabada bundan başka bir şey konuşulmuyor.'],
      {news:{h:'Yerel dalgıç 100 metreyi geçti',s:'Trimixle inen mağara dalgıcı, ülkede çok az kişinin ulaştığı derinliğe ulaştı ve güvenle döndü.',cty:L.cty}}])}
  if(L.xp)$('msg').textContent+=' +'+L.xp+' XP (toplam '+kp()+' XP).'}
function kpCheck(){
  // Ülke davetleri: katkı puanı yetince oradaki rehber arar
  if(ctyOpen('mx'))sc('inv_mx','town',[[null,'Telefon çalıyor. Ekranda Meksika kodu.'],
    ['ana','¡Hola! Ben Ana, Yucatán’da cenote rehberiyim. Kemal Bey’in müzesinden adını duydum.'],
    ['ana','Cenotelerde belgelenmeyi bekleyen çok şey var. Gelirsen dalış okulumuz seni bekliyor. Havalimanından bilet alabilirsin.']]);
  if(ctyOpen('fr'))sc('inv_fr','town',[[null,'Bir e-posta: Lyon’dan, mağara rehberi Luc.'],
    ['luc','Bonjour ! Fontaine Noire ve Gouffre de l’Ours’ta çalışan bir ekibiz. Senin gibi deneyimli bir dalgıca ihtiyacımız var.'],
    ['luc','Sular soğuk ve derin; teknik dalış kurslarımız da burada. Havalimanında seni bekliyoruz.']]);
  if(kp()>=50)sc('kp_50','museum',[['mudur','Deneyimin 50 XP’yi geçti. Üniversitede adını konuşmaya başladılar.']]);
  if(kp()>=150)sc('kp_150','museum',[['mudur','Artık ciddi bir dalgıçsın. Karadüden’den bahsederken kimse gülmüyor.']]);
  if(kdReady())sc('kd_ready','kara',[[null,'Akşam, kasaba meydanı. Müze, üniversite, mağaracılık kulübü ve dalış okulu aynı masada.'],
    ['mudur','Karar verdik: Karadüden keşif ekibi kuruluyor. Ve ekibin dalgıcı sensin.'],
    ['leyla','Kimsenin görmediği bir mağara… Ne bulursan bulalım, yerinde belgeleyeceğiz.'],
    ['ece','Kulüp hazır: hattı ve haritayı biz taşıyacağız. İlk metreleri sen çizeceksin.'],
    ['selin','Gaz planını birlikte yapacağız. Acele yok; o kuyu yüzyıllardır bekliyor, biraz daha bekler.'],
    {news:{h:'Karadüden keşif ekibi kuruldu',s:'Hiç dalınmamış düdene ilk dalış için müze, üniversite, mağaracılık kulübü ve dalış okulu ortak bir ekip kurdu.',cty:'tr'}},
    [null,'Karadüden dalışı yakında.']])}

// --- Onboarding: Selin kasabada sıradaki adımı gösterir. Atlanabilir; her adım bir kez. ---
function obStep(){if(S.seen.ob_off||S.seen.ob_done)return null;
  if(!S.seen.trial)return {k:'center',t:'Önce dalış okulunda ücretsiz bir check dive: tuşları orada öğrenirsin.'};
  if(!S.log.some(d=>!d.course))return {k:'caves',t:'İlk dalışın: Mağaralar → Mavi Kuyu. Sığ ve güvenli bir girişi var.'};
  if(!S.seen.v_uni)return {k:'uni',t:'Görevler Üniversite’deki panoda. Araştırmacılar ve Kemal Bey seni bekliyor.'};
  if(!S.seen.v_shop)return {k:'shop',t:'Kazandığınla Mağaza’dan ilk ekipmanını al: fileli çanta ya da kamera.'};
  if(!S.seen.v_center)return {k:'center',t:'Dalış okulunda kurslar var. Karadüden’e giden yol buradan geçer.'};
  return null}
function obCheck(){if(!S.seen.ob_done&&!S.seen.ob_off&&S.seen.v_uni&&S.seen.v_shop&&S.seen.v_center&&S.log.length){S.seen.ob_done=1;
  sc('ob_end','town',[['selin','Artık kasabayı biliyorsun. Bundan sonrası senin.'],
    ['selin','Hedefin Mağaralar sayfasında: Karadüden. Koşullarını orada görürsün. İyi dalışlar!']])}}
// Kasaba: rehber ve vurgulanan yer; Mağaralar: vurgulanan mağara
function storyDecorate(s){const st=obStep();
  if(s==='hub'){const box=$('places');for(const o of document.querySelectorAll('#hub .guide'))o.remove();
    if(st){const gd=el('div','guide'),av=document.createElement('canvas');av.width=av.height=120;av.className='gav';
      const x=av.getContext('2d');x.scale(.4,.4);x.translate(0,-30);portrait(x,'selin',0,false,false);
      // Sıradaki yere götüren düğme; rehberi kapatmak sağ üstteki ×
      const go=el('button','',{center:'Dalış okuluna git',caves:'Mağaralar’a git',uni:'Üniversite’ye git',shop:'Mağaza’ya git'}[st.k]||'Git');
      go.onclick=()=>st.k==='caves'?show('levels'):openPage(st.k);
      const off=el('button','t gx','×');if(!S.seen.trial)off.style.display='none'; /* check dive'dan önce rehber kapatılamaz */off.title='Rehberi kapat';off.setAttribute('aria-label','Rehberi kapat');off.onclick=()=>{S.seen.ob_off=1;save();renderHub();storyDecorate('hub')};
      gd.append(av,el('div','gt'),go,off);gd.children[1].append(el('b','','Selin'),el('div','',st.t));$('hsGuide').append(gd);
      const b=box.querySelector('.place[data-k="'+st.k+'"]');if(b)b.classList.add('hint')}}
  if(s==='page'&&S.page==='center'&&st&&!S.seen.trial){const b=document.querySelector('#view .cnote button');if(b)b.classList.add('hint')}
  if(s==='levels'&&st&&st.k==='caves'){const b=document.querySelector('#caveList .cave button');if(b)b.classList.add('hint')}}

// --- Dalış ipuçları: check dive’da Selin adım adım tuşları öğretir (ekranın altında) ---
const TIP={n:-1,s0:false,run:0,mv:0};
const TIPS=['W / ↑ ile ileri yüz, A-D / ←→ ile dön. S / ↓ yavaşça geri götürür.','Shift’i basılı tut: hızlı yüzersin ama gaz tüketimin 2,5 katına çıkar.',
  'Boşluk ya da Tab: görünüm değişir. Yandan görünümde derinliği, tavanı ve tabanı görürsün.',
  'Eğitim sikkesine yaklaş ve C’yi basılı tut: halka dolunca alınır. Fotoğraflar da böyle çekilir.',
  'Şamandıraya dokun: kurs hedefleri dokununca tamamlanır.',
  'Şimdi girişe dön. Sarı kesikli çizginin içinde E ile yüzeye çık.'];
function storyBegin(){TIP.n=S.train==='trial'?0:-1;TIP.s0=S.side;TIP.run=TIP.mv=0;
  // Dalıştaki tuş satırı: temel tuşlar hep; DPV, 1-2-3 ve tüp değiştirme yalnız o dalışta işe yarıyorsa
  const hs=handSlots(),n=hs.map((k,i)=>k?i+1:0).filter(Boolean),ex=[];
  if(hs.includes('dpv'))ex.push('Shift (DPV elindeyken): DPV');
  if(n.length)ex.push(n.join('-')+': eline al ('+hs.filter(Boolean).map(k=>HANDN[k]).join(', ')+')');
  if(S.tanks.length>1)ex.push('G: tüp değiştir');
  $('keyHelp').textContent=[...KEYS_HUD,...ex].join(' · ')}
function diveTips(){const t=$('tip');if(TIP.n<0||S.paused||S.pause){t.style.display='none';return}
  const got=n=>items.some(it=>it.n===n&&it.got);
  if(TIP.n===0){if(S.mv)TIP.mv+=1/60;if(TIP.mv>1.2)TIP.n=1}
  if(TIP.n===1){if(S.run)TIP.run+=1/60;if(TIP.run>1.2)TIP.n=2}
  if(TIP.n===2&&S.side!==TIP.s0)TIP.n=3;
  if(TIP.n<=3&&got('Eğitim sikkesi'))TIP.n=4;
  if(TIP.n===4&&got('Şamandıra'))TIP.n=5;
  t.style.display='block';t.textContent='Selin: '+TIPS[TIP.n]}

// --- Eğitim özeti: her kurstan (ve check dive’dan) önce ne yapılacağı ve tuşlar ---
// Sıra: ileri, geri, dön, hızlı yüz, al, görünüm, çık. DPV, 1-2-3 ve G ilgili kursun özetinde (B.k) ve o dalışın tuş satırında çıkar; duraklatma öğretilmez.
// Üçüncü öğe: dalışta karşılığı olan teknik (gri, noktalı çizgiyle)
const KEYS0=[['W / ↑','ileri yüz','frog kick'],['S / ↓','yavaşça geri yüz','back kick'],['A-D / ←→','sola-sağa dön (yandan görünümde trim yukarı/aşağı)','helicopter turn'],['Shift (basılı)','hızlı yüz','flutter kick'],['C (basılı)','yerden al / fotoğraf çek'],['Boşluk / Tab','görünüm değiştir: üstten ↔ yandan'],['E','yüzeye çık (girişte)']];
const KEYS_HUD=['W / ↑: ileri yüz','S / ↓: yavaşça geri yüz','A-D / ←→: sola-sağa dön (yandan görünümde trim yukarı/aşağı)','Shift: hızlı yüz','C (basılı): yerden al / fotoğraf çek','Boşluk / Tab: görünüm değiştir','E: yüzeye çık (girişte)'];
const BRIEF={
  trial:{s:['Girişten tünele yüz; Shift ile bir süre hızlı yüz.','Boşluk ya da Tab ile yandan görünüme geç, derinliğe bak.','Eğitim sikkesinin üstünde C’yi basılı tut: halka dolunca alınır.','Şamandıraya dokun, girişe dön ve E ile çık.'],
    k:[]},
  side:{s:['İki yan tüple dalarsın: sağ ve sol tüp ayrı ayrı.','Tüpleri dengeli kullan: birinden biraz kullanınca G ile diğerine geç.','Yalnızca sidemount ile geçilen dar geçitten geç.','Şamandıraya dokun ve girişe dön.'],k:[['G','diğer yan tüpe geç']]},
  nitrox:{s:['Nitrox 32 ile dalarsın: MOD 33 metre.','Bilgisayarda ppO2’yi izle; 1,4’ü geçme.','30 metredeki şamandıraya in ve dön. Daha derine inme.'],k:[]},
  tech1:{s:['Çiftli tüple dalarsın; karışım Trimix 18/45.','Tek tüp bu mesafeye yetmezdi: çiftli tüpün iki katı gazı var.','60 metredeki şamandıraya ulaş ve girişe dön.'],k:[]},
  tech2:{s:['Çiftli tüp ve bir stage; karışım Trimix 12/65.','Çiftli tüp tek başına yetmez: G ile stage’e geç. Bir tüp biterse 5 saniye içinde gazı olan tüpe geç.','Stage sürtünme yapar, yavaşlarsın: gaz planını ona göre yap.','90 metredeki şamandıraya ulaş ve dön.'],k:[['G','sıradaki tüpe geç']]},
  tech3:{s:['Çiftli tüp ve iki stage; karışım Trimix 10/90.','Tüpler arasında G ile geç; bir stage yetmez, ikisi yeter.','110 metredeki şamandıraya ulaş ve dön.'],k:[['G','sıradaki tüpe geç']]},
  dpv:{s:['Shift’i basılı tuttuğun sürece DPV çalışır: dört kat hız.','Süren 70 saniye: şamandıraya ulaş ve girişe dön.','DPV’yi bırakınca palete dönersin; hız düşer.'],k:[['Shift (basılı)','DPV’yi çalıştır']]},
  ccr:{s:['CCR ile dalarsın: kapalı devre, gaz çok daha uzun yeter.','50 metredeki şamandıraya in ve girişe dön.'],k:[]},
  survey:{s:['Pusula takılı: yüzdüğün tüneller ölçülür, hat kendiliğinden çekilir.','Üç ayrı koldaki üç ölçüm istasyonuna dokun.','Kollar arasında üstten görünümde geçilir.','Girişe dön ve E ile çık.'],k:[]}};
function brief(k){const c=crs(k),B=BRIEF[k]||{s:[c.goal],k:[]};let bx=$('brief');
  if(!bx){bx=el('div');bx.id='brief';document.body.append(bx)}
  bx.innerHTML='';const box=el('div','box'),hd=el('div','bh'),av=document.createElement('canvas');av.width=av.height=144;
  const x=av.getContext('2d');x.scale(.48,.48);x.translate(0,-40);portrait(x,'selin',0,false,false);
  hd.append(av,el('div'));hd.lastChild.append(el('div','l','EĞİTİM ÖZETİ'),el('h2','',c.n),el('div','small','Selin: '+c.goal));
  const ol=el('ol');for(const t of B.s)ol.append(el('li','',t));
  const tb=el('table');for(const [a,b,t] of [...KEYS0,...B.k]){const r=el('tr'),k0=el('td'),d=el('td','kd');k0.append(el('kbd','',a));d.append(el('span','',b));if(t)d.append(el('span','lead'),el('span','tech',t));r.append(k0,d);tb.append(r)}
  const act=el('div','actions'),no=el('button','t','Vazgeç'),go=el('button','','Dalışa başla');
  no.onclick=()=>{bx.style.display='none';render()};go.onclick=()=>{bx.style.display='none';train(k)};
  act.append(no,go);box.append(hd,el('h3','shelf-title','Yapman gerekenler'),ol,el('h3','shelf-title','Tuşlar'),tb,act);bx.append(box);bx.style.display='flex'}

// --- Mağaralar: Karadüden kartı (final) ---
function drawKara(x,w,h){const sb=document.createElement('canvas');sb.width=w;sb.height=h;sceneBg(sb.getContext('2d'),w,h,'kara');x.drawImage(sb,0,0);
  x.fillStyle='rgba(255,255,255,.85)';x.font='bold 18px Nunito,system-ui';x.textAlign='center';x.fillText(kdReady()?'Keşif ekibi hazır':'Hiç dalınmadı',w/2,h-24)}
function finalCard(card,meta,pv){card.classList.add('final');const cl=el('ul','req cond');
  for(const n of KD_COND)cl.append(el('li','','• '+n));
  const ok=kdReady();
  meta.append(el('div','l','KOŞULLAR'),cl,
    el('div','lock',ok?'Keşif ekibi kuruldu · dalış yakında':'Hazır olduğunda kendin girersin · dalış yakında'))}

// --- Logbook: gazete kupürleri ---
function renderNews(v){if(!S.news.length)return;v.append(el('h3','shelf-title','Gazete kupürleri'));const g0=el('div','clips');
  for(const n of [...S.news].reverse()){const c=el('div','clip');c.append(el('div','mast','KIYI POSTASI'),el('b','',n.h),el('div','',n.s),el('div','small',(CTY[n.cty]||CTY.tr).n));g0.append(c)}
  v.append(g0)}

// --- Hikayeden önceki kayıt: katkı puanını geriye dönük hesapla, oynanmış yerlerin sahnelerini atla ---
if(S.oldSave){delete S.oldSave;
  if(S.log.length)for(const k of ['intro','v_prep','ms_first','trial','v_trial','ob_done'])S.seen[k]=1;
  for(const q of QUESTS)if(S.qd[q.id])S.seen['qd_'+q.id]=S.seen['qg_'+q.id]=1}
