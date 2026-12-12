// --- Ana döngü ve başlangıç (en son yüklenir) ---
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
  TM+=dt;if(S.cut)cutTick(dt);else if(!S.paused&&!S.pause){if(S.anim)animStep(dt);else update(dt)}
  // Menülerin arkasında oyun sahnesi çizilmez (giriş ekranının kendi illüstrasyonu var)
  if(S.scr!=='dive'){g.fillStyle='#040b1c';g.fillRect(0,0,W,H);requestAnimationFrame(frame);return}
  // Narkoz: sahne hafifçe salınır
  const n=narc();g.save();if(n)g.translate(Math.sin(TM*1.7)*7*n,Math.cos(TM*1.3)*5*n);
  S.side?drawSide():drawTop();g.restore();
  if(S.scr==='dive'){narcosisTint();coldTint();mask();outOfGas();hud();miniMap();holdUI();diveTips();rsHUD()}requestAnimationFrame(frame)}
// Giriş ekranındaki yosun dalgalanması (SVG animasyonu): hareketi azalt ayarında durur
if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelector('.titleart').pauseAnimations();
show('title');requestAnimationFrame(frame);
