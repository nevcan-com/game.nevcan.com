// --- İç mekanlar: ülkeye göre dalış merkezi (eğitmen, pencereden manzara, raflar). Mekanik her ülkede aynı ---
// Eğitmen ülkeye göre: Türkiye Selin, Meksika Ana, Fransa Luc, Tayland Kanya
const INSTR={tr:'selin',mx:'ana',fr:'luc',th:'kanya',hm:'selin'};
// Tayland dalış merkezinin eğitmeni (özgün karakter)
CHAR.kanya={n:'Kanya Srisuk',r:'Dalış eğitmeni'};LOOK.kanya={skin:'#c99a6e',hair:'#141010',st:'bun',top:'wet',col:'#1b222c',acc:'#ff9a3a'};
const ROOM={
  tr:{wall:['#dcf0f6','#b4d4e4'],floor:'#8a6a4a',counter:'#2f6fb0',top:'#eef5f8',view:'tr'},
  mx:{wall:['#f4cfa6','#e2a676'],floor:'#c8643a',counter:'#1f9e8f',top:'#f6efe0',view:'mx'},
  fr:{wall:['#ebe3d3','#cdc1a9'],floor:'#7a6a5a',counter:'#5b6e3a',top:'#e8e0cc',view:'fr'},
  th:{wall:['#cfa572','#a47c4c'],floor:'#6a4a2a',counter:'#a33a2a',top:'#e8c890',view:'th'}};
ROOM.hm=ROOM.tr;
const RM={raf:0};

// Pencereden görünen manzara (ülkeye göre)
function roomView(x,a,b,w,h,k,t){x.save();x.beginPath();x.rect(a,b,w,h);x.clip();
  const g=(y0,y1,c0,c1)=>{const q=x.createLinearGradient(0,y0,0,y1);q.addColorStop(0,c0);q.addColorStop(1,c1);return q};
  const hill=(c,base,amp,f,ph)=>{x.fillStyle=c;x.beginPath();x.moveTo(a,b+h);for(let i=0;i<=24;i++){const u=i/24;x.lineTo(a+u*w,b+h*base-amp*h*Math.abs(Math.sin(u*f+ph)))}x.lineTo(a+w,b+h);x.fill()};
  if(k==='th'){x.fillStyle=g(b,b+h,'#8a98a4','#c8d0d4');x.fillRect(a,b,w,h);
    for(const [cx,ww,hh,c] of [[.2,.16,.7,'#3f6a4a'],[.45,.12,.85,'#2f5a3c'],[.7,.18,.65,'#3a6446'],[.92,.1,.75,'#2c5236']]){x.fillStyle=c;x.beginPath();
      x.moveTo(a+(cx-ww)*w,b+h);x.bezierCurveTo(a+(cx-ww)*w,b+h*(1-hh),a+(cx-ww*.3)*w,b+h*(1-hh)-10,a+cx*w,b+h*(1-hh));x.bezierCurveTo(a+(cx+ww*.4)*w,b+h*(1-hh)+6,a+(cx+ww)*w,b+h*(1-hh*.6),a+(cx+ww)*w,b+h);x.fill()}
    x.fillStyle='#7a6a48';x.fillRect(a,b+h*.82,w,h*.18);
    x.strokeStyle='rgba(230,240,250,.55)';x.lineWidth=1;for(let i=0;i<40;i++){const rx=a+((i*53+t*120)%w),ry=b+((i*37+t*300)%h);x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-3,ry+9);x.stroke()}}
  else if(k==='mx'){x.fillStyle=g(b,b+h,'#5ab8e8','#c8ecf8');x.fillRect(a,b,w,h);
    hill('#2f7a3a',.55,.18,9,0);hill('#3f9a48',.7,.12,13,1);x.fillStyle='#e8d8a8';x.beginPath();x.ellipse(a+w*.5,b+h*.86,w*.3,h*.12,0,0,7);x.fill();
    x.fillStyle='#2ad0d8';x.beginPath();x.ellipse(a+w*.5,b+h*.87,w*.24,h*.085,0,0,7);x.fill();x.fillStyle='#0a3a4a';x.beginPath();x.ellipse(a+w*.5,b+h*.88,w*.1,h*.04,0,0,7);x.fill();
    x.strokeStyle='#2f7a3a';x.lineWidth=2;for(let i=0;i<7;i++){const vx=a+w*(.25+i*.08);x.beginPath();x.moveTo(vx,b+h*.76);x.quadraticCurveTo(vx+4,b+h*.82,vx+1,b+h*.86);x.stroke()}}
  else if(k==='fr'){x.fillStyle=g(b,b+h,'#8ab8e0','#e0ecf4');x.fillRect(a,b,w,h);
    hill('#d8cba8',.45,.25,4,.4);hill('#c4b48e',.62,.16,6,1.3);x.fillStyle='#5f8a44';x.fillRect(a,b+h*.72,w,h*.1);
    x.fillStyle='#3f8a7a';x.beginPath();x.moveTo(a,b+h*.86);x.quadraticCurveTo(a+w*.5,b+h*.78,a+w,b+h*.88);x.lineTo(a+w,b+h);x.lineTo(a,b+h);x.fill();
    for(let i=0;i<5;i++){x.fillStyle='#4f8a3a';x.beginPath();x.ellipse(a+w*(.1+i*.2),b+h*.7,5,16,0,0,7);x.fill()}}
  else{x.fillStyle=g(b,b+h,'#6aaee0','#d8ecf6');x.fillRect(a,b,w,h);
    x.fillStyle='#a8a294';x.beginPath();x.moveTo(a,b+h*.25);x.lineTo(a+w*.3,b+h*.18);x.lineTo(a+w*.55,b+h*.3);x.lineTo(a+w*.55,b+h*.75);x.lineTo(a,b+h*.75);x.fill();
    x.fillStyle='#5f8a44';x.fillRect(a,b+h*.16,w*.55,8);x.fillStyle='#05070c';x.beginPath();x.ellipse(a+w*.28,b+h*.75,w*.08,h*.14,0,Math.PI,0);x.fill();
    hill('#5f8a44',.75,.08,5,2);x.fillStyle='#1a86b8';x.fillRect(a,b+h*.75,w,h*.25);
    x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<6;i++)x.fillRect(a+((i*71+t*14)%w),b+h*(.82+.03*(i%3)),12,2)}
  x.restore()}

// Dalış merkezi odası: duvar, pencere, raf ve tüpler, bayrak, eğitmen tezgahın arkasında
function roomDraw(x,W,H,cty,t,talk,blink){const R=ROOM[cty]||ROOM.tr,who=INSTR[cty]||'selin';
  const wg=x.createLinearGradient(0,0,0,H*.72);wg.addColorStop(0,R.wall[0]);wg.addColorStop(1,R.wall[1]);x.fillStyle=wg;x.fillRect(0,0,W,H);
  if(cty==='th'){x.strokeStyle='rgba(60,40,20,.25)';x.lineWidth=2;for(let y=24;y<H*.72;y+=28){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}}
  if(cty==='fr'){x.strokeStyle='rgba(90,80,60,.18)';x.lineWidth=1.5;for(let y=30;y<H*.72;y+=30)for(let i=0;i<W;i+=60){x.strokeRect(i+(y/30%2)*30,y-30,60,30)}}
  if(cty==='mx'){x.fillStyle='rgba(31,158,143,.35)';x.fillRect(0,H*.6,W,10)}
  // Pencere
  const wa=W*.05,wb=H*.08,ww=W*.42,wh=H*.36;roomView(x,wa,wb,ww,wh,R.view,t);
  x.strokeStyle='#f6f2ea';x.lineWidth=8;x.strokeRect(wa,wb,ww,wh);x.lineWidth=4;x.beginPath();x.moveTo(wa+ww/2,wb);x.lineTo(wa+ww/2,wb+wh);x.stroke();
  // Dalış bayrağı posteri
  x.fillStyle='#e2312a';x.fillRect(W*.56,H*.1,W*.13,H*.12);x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(W*.56,H*.1);x.lineTo(W*.69,H*.22);x.stroke();
  x.strokeStyle='#1a1430';x.lineWidth=2;x.strokeRect(W*.56,H*.1,W*.13,H*.12);
  // Raf ve tüpler, askıda elbiseler
  x.fillStyle='#5a3d28';x.fillRect(W*.74,H*.42,W*.24,8);
  ['twin','single','stage','s15'].forEach((k,i)=>x.drawImage(gearCanvas(k,64),W*.74+i*W*.06,H*.42-56,52,52));
  ['w5','dry','semi'].forEach((k,i)=>x.drawImage(gearCanvas(k,72),W*.75+i*W*.075,H*.08,60,60));x.fillStyle='#5a3d28';x.fillRect(W*.74,H*.08,W*.24,4);
  // Zemin
  x.fillStyle=R.floor;x.fillRect(0,H*.72,W,H*.28);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<W;i+=48)x.fillRect(i,H*.72,2,H*.28);
  // Eğitmen
  const pc=RM.pc||(RM.pc=document.createElement('canvas'));pc.width=300;pc.height=360;portrait(pc.getContext('2d'),who,t,talk,blink);
  x.drawImage(pc,W*.3,H*.2,W*.42,W*.42*1.2);
  // Tezgah
  x.fillStyle=R.counter;x.fillRect(W*.18,H*.7,W*.66,H*.3);x.fillStyle=R.top;x.fillRect(W*.16,H*.68,W*.7,H*.04);
  x.fillStyle='rgba(255,255,255,.12)';x.fillRect(W*.18,H*.78,W*.66,3);
  x.drawImage(gearCanvas('p_cert',64),W*.22,H*.6,44,44);x.drawImage(gearCanvas('compass',64),W*.68,H*.6,40,40)}

// Dalış merkezi sayfası: solda oda ve eğitmenin sorusu, sağda kurs panosu
function centerRoom(v,line){const cty=S.country,who=INSTR[cty]||'selin',ch=who==='selin'||!CHAR[who]?CHAR.selin:CHAR[who];
  const room=el('div','room'),cv=document.createElement('canvas'),dpr=Math.min(2,window.devicePixelRatio||1);cv.width=640*dpr;cv.height=480*dpr;cv.className='roomc';cv.setAttribute('aria-hidden','true');
  const bub=el('div','bubble');bub.append(el('b','',ch.n),el('span','small',ch.r),el('p','',line));room.append(cv,bub);v.append(room);
  const x=cv.getContext('2d');x.scale(dpr,dpr);cancelAnimationFrame(RM.raf);const t0=performance.now(),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;
  const loop=ts=>{if(S.scr!=='page'||S.page!=='center'||!cv.isConnected)return;RM.raf=requestAnimationFrame(loop);if(ts-last<40)return;last=ts;
    const t=(ts-t0)/1000;roomDraw(x,640,480,cty,still?0:t,!still&&t<2.4,!still&&t%3.6<.13)};
  RM.raf=requestAnimationFrame(loop)}
