// --- İç mekanlar: ülkeye göre dalış okulu (eğitmen, pencereden manzara, raflar). Mekanik her ülkede aynı ---
// Eğitmen ülkeye göre: Türkiye Selin, Meksika Ana, Fransa Luc, Tayland Kanya
const INSTR={tr:'selin',mx:'ana',fr:'luc',th:'kanya',hm:'selin'};
// Tayland dalış okulunun eğitmeni (özgün karakter)
CHAR.kanya={n:'Kanya Srisuk',r:'Dalış eğitmeni'};LOOK.kanya={skin:'#c99a6e',hair:'#141010',st:'bun',top:'wet',col:'#1b222c',acc:'#ff9a3a'};
const ROOM={
  tr:{wall:['#dcf0f6','#b4d4e4'],floor:'#8a6a4a',counter:'#2f6fb0',top:'#eef5f8',view:'tr'},
  mx:{wall:['#f4cfa6','#e2a676'],floor:'#c8643a',counter:'#1f9e8f',top:'#f6efe0',view:'mx'},
  fr:{wall:['#ebe3d3','#cdc1a9'],floor:'#7a6a5a',counter:'#5b6e3a',top:'#e8e0cc',view:'fr'},
  th:{wall:['#cfa572','#a47c4c'],floor:'#6a4a2a',counter:'#a33a2a',top:'#e8c890',view:'th'}};
ROOM.hm=ROOM.tr;
const RM={raf:0};
// Havalimanı terminali: her ülkede aynı kırmızı-beyaz havayolu stili (beyaz duvar, kırmızı bant ve tezgah, gri parlak zemin)
const AIR={wall:['#fbfbfc','#e9ebee'],floor:'#cfd3d9',counter:'#c8102e',top:'#ffffff',red:'#c8102e',dark:'#2b2f36'};
const roomPal=(cty,kind)=>kind==='travel'?Object.assign({},ROOM[cty]||ROOM.tr,AIR):ROOM[cty]||ROOM.tr;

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

// Odadaki kişi: her ülkede ve her mekanda yerel biri (özgün karakterler, gerçek kişilere dayanmaz)
const HOST={center:INSTR,shop:{tr:'tolga',mx:'mateo',fr:'claire',th:'somchai',hm:'tolga'},
  uni:{tr:'leyla',mx:'diego',fr:'aline',hm:'leyla'},museum:{tr:'mudur',mx:'lucia',fr:'henri',hm:'mudur'},travel:{tr:'gizem',mx:'sofia',fr:'julien',th:'nok',hm:'gizem'}};
Object.assign(CHAR,{mateo:{n:'Mateo Canul',r:'Mağaza sahibi'},claire:{n:'Claire Bonnet',r:'Mağaza sahibi'},somchai:{n:'Somchai Wongsa',r:'Mağaza sahibi'},
  // Üniversite ve müze sahipleri aynı zamanda görev verenlerdir (GIV, js/world.js): diego, aline, lucia, henri
  gizem:{n:'Gizem Yalçın',r:'Bilet görevlisi'},sofia:{n:'Sofía Ek',r:'Bilet görevlisi'},julien:{n:'Julien Marchand',r:'Bilet görevlisi'},nok:{n:'Nok Pattana',r:'Bilet görevlisi'}});
Object.assign(LOOK,{mateo:{skin:'#b07a50',hair:'#1a1410',st:'short',top:'apron',col:'#1f9e8f',acc:'#ffd23f',beard:2},
  claire:{skin:'#f0c8a8',hair:'#8a4a2a',st:'bun',top:'apron',col:'#5b6e3a',acc:'#e8e0cc'},
  somchai:{skin:'#c99a6e',hair:'#141010',st:'short',top:'apron',col:'#a33a2a',acc:'#e8b838'},
  diego:{skin:'#b4805a',hair:'#1a1410',st:'curly',top:'shirt',col:'#2f6fb0',glasses:1},
  aline:{skin:'#efc6a6',hair:'#c9a24a',st:'long',top:'coat',col:'#7a5cc4',glasses:1},
  lucia:{skin:'#b47a52',hair:'#2a1810',st:'bun',top:'suit',col:'#c8643a',acc:'#e8d8b0'},
  henri:{skin:'#efc6a6',hair:'#b8b8b8',st:'bald',top:'suit',col:'#3b4a5c',acc:'#c0392b',glasses:1,beard:2},
  rafael:{skin:'#a87048',hair:'#1a1410',st:'short',top:'shirt',col:'#3f8a4a',beard:1},
  itzel:{skin:'#b47a52',hair:'#1a1010',st:'braid',top:'coat',col:'#7a5cc4',glasses:1},
  paul:{skin:'#efc6a6',hair:'#5a4030',st:'short',top:'fleece',col:'#2f5f8f',cap:'#1f3c5c'},
  camille:{skin:'#f0c8a8',hair:'#3a2418',st:'pony',top:'shirt',col:'#4f8a3c'},
  hugo:{skin:'#e8b890',hair:'#8a6a4a',st:'curly',top:'coat',col:'#c47a2a',beard:2},
  gizem:{skin:'#e8b48f',hair:'#4a2a1a',st:'bun',top:'suit',col:'#232a3a',acc:'#c8102e'},
  sofia:{skin:'#b47a52',hair:'#1a1410',st:'pony',top:'suit',col:'#232a3a',acc:'#c8102e'},
  julien:{skin:'#efc6a6',hair:'#6a4a2a',st:'short',top:'suit',col:'#232a3a',acc:'#c8102e'},
  nok:{skin:'#c99a6e',hair:'#141010',st:'bun',top:'suit',col:'#232a3a',acc:'#c8102e'}});

// Oda: duvar ve zemin ülkeden; mekana göre pencere, raflar, eşyalar ve öndeki tezgah/masa/vitrin
function roomDraw(x,W,H,cty,t,talk,blink,kind,solo){kind=kind||'center';const R=roomPal(cty,kind),air=kind==='travel',who=(HOST[kind]||INSTR)[cty]||HOST[kind].tr;
  const wg=x.createLinearGradient(0,0,0,H*.72);wg.addColorStop(0,R.wall[0]);wg.addColorStop(1,R.wall[1]);x.fillStyle=wg;x.fillRect(0,0,W,H);
  if(kind==='museum'){x.fillStyle='rgba(20,16,30,.55)';x.fillRect(0,0,W,H*.72)}
  if(cty==='th'&&!air){x.strokeStyle='rgba(60,40,20,.25)';x.lineWidth=2;for(let y=24;y<H*.72;y+=28){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}}
  if(cty==='fr'&&!air){x.strokeStyle='rgba(90,80,60,.18)';x.lineWidth=1.5;for(let y=30;y<H*.72;y+=30)for(let i=0;i<W;i+=60){x.strokeRect(i+(y/30%2)*30,y-30,60,30)}}
  if(cty==='mx'&&!air){x.fillStyle='rgba(31,158,143,.35)';x.fillRect(0,H*.6,W,10)}
  const win=()=>{const wa=W*.05,wb=H*.08,ww=W*.42,wh=H*.36;roomView(x,wa,wb,ww,wh,R.view,t);
    x.strokeStyle='#f6f2ea';x.lineWidth=8;x.strokeRect(wa,wb,ww,wh);x.lineWidth=4;x.beginPath();x.moveTo(wa+ww/2,wb);x.lineTo(wa+ww/2,wb+wh);x.stroke()};
  const shelf=(a,b,w)=>{x.fillStyle='#5a3d28';x.fillRect(a,b,w,7)};
  const img=(k,a,b,s)=>x.drawImage(gearCanvas(k,64),a,b,s,s);
  if(kind==='center'){win();
    x.fillStyle='#e2312a';x.fillRect(W*.56,H*.1,W*.13,H*.12);x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(W*.56,H*.1);x.lineTo(W*.69,H*.22);x.stroke();
    x.strokeStyle='#1a1430';x.lineWidth=2;x.strokeRect(W*.56,H*.1,W*.13,H*.12);
    shelf(W*.74,H*.42,W*.24);['twin','single','stage','s15'].forEach((k,i)=>img(k,W*.74+i*W*.06,H*.42-56,52));
    ['w5','dry','semi'].forEach((k,i)=>x.drawImage(gearCanvas(k,72),W*.75+i*W*.075,H*.08,60,60));x.fillStyle='#5a3d28';x.fillRect(W*.74,H*.08,W*.24,4)}
  if(kind==='shop'){// Delikli pano üzerinde ekipman, iki raf, indirim tabelası
    x.fillStyle='#c9a77a';x.fillRect(W*.04,H*.06,W*.92,H*.5);x.fillStyle='rgba(0,0,0,.2)';for(let i=W*.05;i<W*.95;i+=16)for(let j=H*.08;j<H*.55;j+=16){x.beginPath();x.arc(i,j,1.6,0,7);x.fill()}
    ['twin','bag1','compass','cam','l1','f1','c2','dpv'].forEach((k,i)=>img(k,W*(.06+(i%4)*.11),H*(.09+Math.floor(i/4)*.22),58));
    ['hood','w5','reel500','l2','stage','f0'].forEach((k,i)=>img(k,W*(.56+(i%3)*.13),H*(.09+Math.floor(i/3)*.22),58));
    shelf(W*.04,H*.31,W*.92);shelf(W*.04,H*.53,W*.92);
    x.save();x.translate(W*.47,H*.12);x.rotate(-.08);x.fillStyle='#ffd23f';x.fillRect(-34,-14,68,30);x.fillStyle='#1a1430';x.font='bold 15px Nunito,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('YENİ',0,1);x.restore()}
  if(kind==='uni'){win();// Kitaplık, beyaz tahtada mağara haritası taslağı
    x.fillStyle='#6a4a2a';x.fillRect(W*.74,H*.06,W*.23,H*.62);for(let r=0;r<4;r++){x.fillStyle='#4a3420';x.fillRect(W*.74,H*(.2+r*.13),W*.23,5);
      for(let b=0;b<9;b++){x.fillStyle=['#c0392b','#2f6fb0','#e0a030','#3f8a4a','#7a5cc4'][(b+r*2)%5];x.fillRect(W*.75+b*W*.024,H*(.2+r*.13)-H*(.08+((b*7+r)%3)*.012),W*.02,H*(.08+((b*7+r)%3)*.012))}}
    x.fillStyle='#f6f8fa';x.fillRect(W*.5,H*.08,W*.22,H*.3);x.strokeStyle='#8a9098';x.lineWidth=3;x.strokeRect(W*.5,H*.08,W*.22,H*.3);
    x.strokeStyle='#2f6fb0';x.lineWidth=2.5;x.lineCap='round';x.beginPath();x.moveTo(W*.53,H*.3);x.lineTo(W*.57,H*.2);x.lineTo(W*.62,H*.27);x.lineTo(W*.68,H*.15);x.moveTo(W*.62,H*.27);x.lineTo(W*.66,H*.33);x.stroke();
    x.fillStyle='#e2312a';x.beginPath();x.arc(W*.68,H*.15,4,0,7);x.fill()}
  if(kind==='museum'){// Spot ışıklı nişlerde eserler, sütunlar
    const its=[{ty:'amph'},{ty:'mask'},{ty:'pot'},{ty:'coin'}];
    its.forEach((it,i)=>{const a=W*(.06+i*.235),b=H*.12;const sp=x.createRadialGradient(a+50,b+20,4,a+50,b+40,110);sp.addColorStop(0,'rgba(255,230,170,.45)');sp.addColorStop(1,'rgba(255,230,170,0)');
      x.fillStyle=sp;x.fillRect(a-40,b-20,180,200);x.fillStyle='rgba(180,220,255,.12)';x.fillRect(a+10,b+10,80,90);x.strokeStyle='rgba(200,230,255,.45)';x.lineWidth=2;x.strokeRect(a+10,b+10,80,90);
      x.drawImage(itemCanvas(it,60),a+20,b+25,60,60);x.fillStyle='#d8cbb5';x.fillRect(a+4,b+100,92,14)});
    for(const c of [.03,.97]){x.fillStyle='#e8dcc2';x.fillRect(W*c-12,0,24,H*.72)}}
  if(kind==='travel'){// Pist görünen geniş cam, kırmızı bant, yön tabelası, kalkış tablosu
    x.fillStyle=R.red;x.fillRect(0,H*.5,W,H*.035);x.fillStyle='#fff';x.fillRect(0,H*.535,W,H*.008);
    const sa=W*.6,sb0=H*.02,sw=W*.37,sh=H*.06;x.fillStyle=R.red;x.fillRect(sa,sb0,sw,sh);x.fillStyle='#fff';x.font='bold 13px Nunito,system-ui';x.textBaseline='middle';x.textAlign='left';
    x.fillText('✈  DIŞ HATLAR · GİDİŞ',sa+10,sb0+sh/2+1);x.textAlign='right';x.fillText('A1–A9 →',sa+sw-10,sb0+sh/2+1);
    const wa=W*.04,wb=H*.08,ww=W*.5,wh=H*.38;x.save();x.beginPath();x.rect(wa,wb,ww,wh);x.clip();
    const sg=x.createLinearGradient(0,wb,0,wb+wh);sg.addColorStop(0,'#5aa8e0');sg.addColorStop(1,'#d8ecf6');x.fillStyle=sg;x.fillRect(wa,wb,ww,wh);
    x.fillStyle='#8aa86a';x.fillRect(wa,wb+wh*.66,ww,wh*.34);x.fillStyle='#4a4e58';x.fillRect(wa,wb+wh*.74,ww,wh*.14);
    x.strokeStyle='#f2f2f2';x.lineWidth=2;x.setLineDash([10,8]);x.beginPath();x.moveTo(wa,wb+wh*.81);x.lineTo(wa+ww,wb+wh*.81);x.stroke();x.setLineDash([]);
    const px=wa+((t*40)%(ww+160))-80,py=wb+wh*.74;x.fillStyle='#f6f8fa';x.beginPath();x.ellipse(px,py,46,7,0,0,7);x.fill();
    x.fillStyle='#d0d6de';x.beginPath();x.moveTo(px-8,py);x.lineTo(px-22,py+12);x.lineTo(px+4,py+2);x.fill();x.fillStyle=R.counter;x.beginPath();x.moveTo(px-30,py-3);x.lineTo(px-44,py-22);x.lineTo(px-36,py-22);x.lineTo(px-20,py-3);x.fill();
    x.fillStyle='#2f3a4a';for(let i=0;i<7;i++)x.fillRect(px-10+i*7,py-3,3,2);x.restore();
    x.strokeStyle=R.dark;x.lineWidth=6;x.strokeRect(wa,wb,ww,wh);x.lineWidth=3;for(const u of [.33,.66]){x.beginPath();x.moveTo(wa+ww*u,wb);x.lineTo(wa+ww*u,wb+wh);x.stroke()}
    const ba=W*.6,bb=H*.1,bw=W*.37,bh=H*.33;x.fillStyle='#10141c';x.fillRect(ba,bb,bw,bh);x.strokeStyle='#3a404c';x.lineWidth=4;x.strokeRect(ba,bb,bw,bh);
    x.font='bold 13px Nunito,system-ui';x.textBaseline='middle';x.fillStyle='#ffd23f';x.textAlign='left';x.fillText('KALKIŞ',ba+10,bb+16);x.textAlign='right';x.fillText('KAPI',ba+bw-10,bb+16);
    x.fillStyle='#2a3040';x.fillRect(ba+8,bb+27,bw-16,1);
    Object.keys(CTY).filter(k=>k!==cty&&!(CTY[k].hide&&CTY[k].hide())).slice(0,5).forEach((k,i)=>{const y=bb+44+i*24;x.fillStyle='#f2e6b8';x.textAlign='left';x.fillText(CTY[k].n.toLocaleUpperCase('tr'),ba+10,y);
      x.fillStyle=ctyOpen(k)?'#9be564':'#ff8a6a';x.textAlign='right';x.fillText(ctyOpen(k)?flight(cty,k).gate:'KAPALI',ba+bw-10,y)})}
  // Zemin
  x.fillStyle=kind==='museum'?'#3a3242':R.floor;x.fillRect(0,H*.72,W,H*.28);
  if(air){x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<W;i+=80)x.fillRect(i,H*.72,1.5,H*.28);x.fillRect(0,H*.86,W,1.5);const rf=x.createLinearGradient(0,H*.72,0,H);rf.addColorStop(0,'rgba(255,255,255,.35)');rf.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rf;x.fillRect(0,H*.72,W,H*.28)}
  else{x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<W;i+=48)x.fillRect(i,H*.72,2,H*.28)}
  // Kişi (solo: ara sahne arka planında kişi çizilmez; karakterler sahnenin kendi portreleriyle gelir)
  // Ara sahne sürerken (RM.cast) konuşanlar tezgahın arkasında durur: tek kişi ortada, iki kişi yan yana ve birbirine dönük
  const live=RM.cast&&typeof SC!=='undefined'&&SC.cur,cast=live?RM.cast:solo?[]:[who]; // sahne bitmiş ya da kesilmişse eski kadro çizilmez
  cast.forEach((k,i)=>{const pc=(RM.pcs||(RM.pcs={}))[k]||(RM.pcs[k]=document.createElement('canvas'));pc.width=300;pc.height=360;
    const tt=t+i*1.7,sp=live?RM.talk===k:talk,bl=live?(tt%3.6)<.12:blink;portrait(pc.getContext('2d'),k,tt,sp,bl);
    const two=cast.length>1,sw=two?W*.36:W*.42,a=two?(i?W*.5:W*.14):W*.3,b=two?H*.25:H*.2;
    x.save();if(live&&RM.who&&RM.who!==k)x.filter='brightness(.55) saturate(.7)';
    if(two&&i){x.translate(a+sw,b);x.scale(-1,1);x.drawImage(pc,0,0,sw,sw*1.2)}else x.drawImage(pc,a,b,sw,sw*1.2);x.restore()})
  // Önde: tezgah (dalış okulu, mağaza), masa (üniversite), vitrin (müze)
  if(kind==='uni'){x.fillStyle='#8a6a4a';x.fillRect(W*.14,H*.7,W*.72,H*.06);x.fillStyle='#6a4a2a';x.fillRect(W*.18,H*.76,W*.05,H*.24);x.fillRect(W*.77,H*.76,W*.05,H*.24);
    img('p_log',W*.2,H*.6,48);x.fillStyle='#3a404c';x.fillRect(W*.66,H*.6,10,28);x.fillRect(W*.64,H*.68,28,6);x.fillStyle='#7df0ff';x.beginPath();x.arc(W*.66+5,H*.6,6,0,7);x.fill();return}
  if(kind==='museum'){x.fillStyle='rgba(180,220,255,.16)';x.fillRect(W*.16,H*.66,W*.68,H*.2);x.strokeStyle='rgba(200,230,255,.5)';x.lineWidth=2;x.strokeRect(W*.16,H*.66,W*.68,H*.2);
    x.fillStyle='#5a4a3a';x.fillRect(W*.14,H*.86,W*.72,H*.14);x.drawImage(itemCanvas({ty:'gem'},40),W*.3,H*.7,40,40);x.drawImage(itemCanvas({ty:'coin'},40),W*.6,H*.7,40,40);return}
  x.fillStyle=kind==='shop'?'#6a4a32':R.counter;x.fillRect(W*.18,H*.7,W*.66,H*.3);x.fillStyle=R.top;x.fillRect(W*.16,H*.68,W*.7,H*.04);
  x.fillStyle='rgba(255,255,255,.12)';x.fillRect(W*.18,H*.78,W*.66,3);
  if(kind==='shop'){x.fillStyle='#3a404c';x.fillRect(W*.66,H*.58,W*.1,H*.1);x.fillStyle='#9be564';x.fillRect(W*.675,H*.6,W*.07,H*.03);img('bag1',W*.22,H*.58,48);return}
  if(kind==='travel'){// Kırmızı tezgah: beyaz üst, beyaz ince şerit, gri süpürgelik; ekran ve biniş kartı
    x.fillStyle='#fff';x.fillRect(W*.18,H*.78,W*.66,4);x.fillStyle=R.dark;x.fillRect(W*.18,H*.95,W*.66,H*.05);
    x.fillStyle='#fff';x.font='bold 12px Nunito,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText('CHECK-IN · BİLET',W*.51,H*.86);
    x.fillStyle=R.dark;x.fillRect(W*.66,H*.58,W*.11,H*.1);x.fillStyle='#e9f1fb';x.fillRect(W*.67,H*.595,W*.09,H*.065);x.fillStyle=R.red;x.fillRect(W*.67,H*.595,W*.09,H*.015);
    x.save();x.translate(W*.25,H*.66);x.rotate(-.12);x.fillStyle='#fff';x.fillRect(-26,-12,52,22);x.fillStyle=R.red;x.fillRect(-26,-12,14,22);x.fillStyle='#8a9098';x.fillRect(-8,-6,28,2);x.fillRect(-8,0,20,2);x.restore();return}
  img('p_cert',W*.22,H*.6,44);img('compass',W*.68,H*.6,40)}

// Mekan sayfası: solda oda ve kişinin sözü (sayfa kayarken yerinde kalır)
function roomPanel(v,kind,line){const cty=S.country,who=(HOST[kind]||INSTR)[cty]||HOST[kind].tr,ch=CHAR[who]||GIV[who]||CHAR.selin;
  const room=el('div','room'),cv=document.createElement('canvas');cv.className='roomc';cv.setAttribute('aria-hidden','true');
  const bub=el('div','bubble');bub.append(el('b','',ch.n),el('span','small',ch.r),el('p','',line));room.append(cv,bub);v.append(room);
  const x=cv.getContext('2d');cancelAnimationFrame(RM.raf);const t0=performance.now(),still=matchMedia('(prefers-reduced-motion: reduce)').matches,pg=S.page;let last=0,cw=0,chh=0;
  // Geniş ekranda oda, kayan alanın tüm yüksekliğini kaplar; sahne 640x480 kalır, fazlası tavan ve zemin olarak uzar
  const loop=ts=>{if(S.scr!=='page'||S.page!==pg||!cv.isConnected)return;RM.raf=requestAnimationFrame(loop);if(ts-last<40)return;last=ts;
    const r=cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);if(r.width<10)return;
    if(r.width!==cw||r.height!==chh){cw=r.width;chh=r.height;cv.width=Math.round(cw*dpr);cv.height=Math.round(chh*dpr)}
    const k=Math.min(cw/640,chh/480),LW=cw/k,LH=chh/k,ox=(LW-640)/2,oy=(LH-480)*.35;x.setTransform(k*dpr,0,0,k*dpr,0,0);
    const t=(ts-t0)/1000;roomShell(x,LW,LH,ox,oy,cty,kind);x.save();x.translate(ox,oy);roomDraw(x,640,480,cty,still?0:t,!still&&t<2.4,!still&&t%3.6<.13,kind);x.restore();roomTrim(x,LW,LH,ox,oy,kind)};
  RM.raf=requestAnimationFrame(loop)}
// Sahnenin dışında kalan alan: üstte tavan ve duvar, altta uzayan zemin
function roomShell(x,LW,LH,ox,oy,cty,kind){const R=roomPal(cty,kind),fy=oy+480*.72,dark=kind==='museum';
  const wg=x.createLinearGradient(0,oy,0,fy);wg.addColorStop(0,R.wall[0]);wg.addColorStop(1,R.wall[1]);x.fillStyle=wg;x.fillRect(0,0,LW,fy);if(dark){x.fillStyle='rgba(20,16,30,.55)';x.fillRect(0,0,LW,fy)}x.fillStyle=dark?'#3a3242':R.floor;x.fillRect(0,fy,LW,LH-fy);
  if(kind==='travel'){x.fillStyle='rgba(255,255,255,.5)';for(let i=ox%80;i<LW;i+=80)x.fillRect(i,fy,1.5,LH-fy);for(let y=fy+67;y<LH;y+=67)x.fillRect(0,y,LW,1.5);
    const rf=x.createLinearGradient(0,fy,0,oy+480);rf.addColorStop(0,'rgba(255,255,255,.35)');rf.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rf;x.fillRect(0,fy,LW,480*.28);
    for(const [a0,b0] of [[0,ox],[ox+640,LW]]){x.fillStyle=R.red;x.fillRect(a0,oy+480*.5,b0-a0,480*.035);x.fillStyle='#fff';x.fillRect(a0,oy+480*.535,b0-a0,480*.008)}return}
  x.fillStyle='rgba(0,0,0,.12)';for(let i=ox%48;i<LW;i+=48)x.fillRect(i,fy,2,LH-fy);
  for(let y=fy+40;y<LH;y+=40){x.fillRect(0,y,LW,2)}}
function roomTrim(x,LW,LH,ox,oy,kind){if(oy<8)return;const dark=kind==='museum';
  if(kind==='travel'){// Terminal tavanı: beyaz panel, şerit LED'ler, kırmızı kenar
    x.fillStyle='#f4f5f7';x.fillRect(0,0,LW,oy-4);x.fillStyle=AIR.red;x.fillRect(0,oy-6,LW,6);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,oy,LW,3);
    for(let i=0;i<4;i++){const ly=oy*(.2+i*.18);x.fillStyle='rgba(220,226,234,1)';x.fillRect(0,ly+8,LW,1)}
    for(const u of [.1,.4,.7]){const lx=ox+640*u,ly=oy*.35;x.fillStyle='#fffdf4';x.shadowColor='rgba(255,246,220,.9)';x.shadowBlur=14;x.fillRect(lx,ly,120,5);x.shadowBlur=0}
    return}
  // Tavan: kartonpiyer ve sarkan lambalar
  x.fillStyle=dark?'#1c1826':'#f6f2ea';x.fillRect(0,0,LW,oy-6);x.fillStyle=dark?'#4a4058':'#d8cfbe';x.fillRect(0,oy-8,LW,8);
  x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,oy,LW,4);
  for(const u of [.22,.78]){const lx=ox+640*u;x.strokeStyle='#3a3a44';x.lineWidth=2;x.beginPath();x.moveTo(lx,0);x.lineTo(lx,oy*.55);x.stroke();
    x.fillStyle=dark?'#6a5a40':'#2f3a4a';x.beginPath();x.moveTo(lx-22,oy*.55+18);x.lineTo(lx-9,oy*.55);x.lineTo(lx+9,oy*.55);x.lineTo(lx+22,oy*.55+18);x.fill();
    const g=x.createRadialGradient(lx,oy*.55+18,2,lx,oy*.55+30,90);g.addColorStop(0,'rgba(255,236,180,.55)');g.addColorStop(1,'rgba(255,236,180,0)');x.fillStyle=g;x.fillRect(lx-90,oy*.55+10,180,120)}}
// Ara sahne arka planı: mekanın iç mekanı (sayfadakiyle aynı oda, ülkeye göre), kişisiz, ekranı kaplar
function roomScene(x,w,h,kind,t){const cty=S.country,k=Math.min(w/640,h/480),LW=w/k,LH=h/k,ox=(LW-640)/2,oy=(LH-480)*.35;
  x.save();x.setTransform(k,0,0,k,0,0);roomShell(x,LW,LH,ox,oy,cty,kind);x.save();x.translate(ox,oy);roomDraw(x,640,480,cty,t||0,false,false,kind,true);x.restore();roomTrim(x,LW,LH,ox,oy,kind);x.restore()}
const centerRoom=(v,line)=>roomPanel(v,'center',line);
// Mağaza, Üniversite, Müze: solda oda, sağda sayfanın asıl içeriği
function roomWrap(v,kind,inner,line){v.className='';{const w=el('div','v-room');v.append(w);v=w}roomPanel(v,kind,line);const r=el('div');inner(r);r.classList.add('rcol');v.append(r)}
