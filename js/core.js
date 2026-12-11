// Temel: canvas, ışık katmanı, kısa DOM yardımcıları
const cv=document.getElementById('c'),$=id=>document.getElementById(id);
// g: çizim bağlamı. Envanterdeki dalgıç önizlemesi aynı çizim kodunu kullanmak için onu geçici olarak başka tuvale yönlendirir (withCtx).
let g=cv.getContext('2d');
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
function withCtx(c,f){const keep=g;g=c;try{f()}finally{g=keep}}
const LC=document.createElement('canvas'),lg=LC.getContext('2d');
const RC=document.createElement('canvas'),rg=RC.getContext('2d'); // kaya bandı katmanı (tünel duvarı)
const MC=document.createElement('canvas'),mg=MC.getContext('2d'); // görüş maskesi: hiç görülmemiş yer simsiyah
let W,H;function rs(){W=cv.width=LC.width=RC.width=MC.width=innerWidth;H=cv.height=LC.height=RC.height=MC.height=innerHeight}rs();addEventListener('resize',rs);
