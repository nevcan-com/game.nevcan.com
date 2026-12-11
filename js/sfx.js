// --- Sesler: Web Audio ile üretilir (dosya yok). sfx(tür): photo, coin, item, sample, buoy, deny ---
let AC=null;
function sfx(kind){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const t=AC.currentTime,out=AC.createGain();out.gain.value=.35;out.connect(AC.destination);
  // ton: frekans f0→f1, süre d, dalga biçimi w, başlangıç gecikmesi at
  const tone=(f0,f1,d,w,vol,at=0)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=w;o.frequency.setValueAtTime(f0,t+at);o.frequency.exponentialRampToValueAtTime(f1,t+at+d);
    gn.gain.setValueAtTime(0,t+at);gn.gain.linearRampToValueAtTime(vol,t+at+.005);gn.gain.exponentialRampToValueAtTime(.001,t+at+d);o.connect(gn);gn.connect(out);o.start(t+at);o.stop(t+at+d+.02)};
  // gürültü patlaması (deklanşör, tıkırtı); fq: filtre frekansı
  const noise=(d,fq,vol,at=0)=>{const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fq;gn.gain.value=vol;s.connect(f);f.connect(gn);gn.connect(out);s.start(t+at)};
  if(kind==='photo'){noise(.03,3000,1.2);noise(.05,1800,.9,.07);tone(1400,1400,.06,'square',.04,.13)}   // deklanşör: açıl-kapan + bip
  else if(kind==='coin'){tone(1320,1320,.35,'sine',.3);tone(1980,1980,.45,'sine',.18,.06)}                 // metal çınlaması
  else if(kind==='sample'){tone(2600,2500,.25,'sine',.22);noise(.02,5000,.6,.02);tone(500,900,.08,'sine',.2,.12)} // tüp şıngırtısı + kapak
  else if(kind==='buoy'){tone(880,880,.5,'sine',.25);tone(660,660,.6,'sine',.12,.18)}                      // şamandıra: sonar benzeri
  else if(kind==='splash'){noise(.5,700,1.5);noise(.35,2400,.7,.04);for(let i=0;i<5;i++)tone(400+i*150,800+i*170,.07,'sine',.07,.2+i*.08)} // suya giriş/çıkış
  else if(kind==='deny'){tone(220,200,.12,'square',.12);tone(180,160,.16,'square',.12,.14)}
  else{tone(180,80,.22,'sine',.5);noise(.12,600,.7);for(let i=0;i<3;i++)tone(500+i*180,900+i*200,.06,'sine',.08,.1+i*.07)} // eşya: tok ses + kabarcık
}catch(e){}}
