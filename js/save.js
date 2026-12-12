// --- Kayıt: ilerleme tarayıcının localStorage'ında tutulur ---
// Saklananlar: banka, ekipman, sertifikalar, ödenmiş kurslar, takım, dolum seçimi, istatistik, logbook,
// ana mağaranın keşif/ölçüm durumu ve müzeye teslim edilen sabit buluntular. Dalışın kendisi (tüp, konum) saklanmaz.
const SAVE_KEY='caveDiver.v1';let wiping=false;
function save(){if(wiping)return;
  try{const caves={};for(const c of CAVES)if(c.cave)caves[c.id]={edges:c.cave.E.map(e=>[e.seen?1:0,e.vis?1:0,Math.round((e.sv||0)*10)/10]),
      items:c.cave.items.filter(it=>!it.rnd).map(it=>it.banked?1:0)};
    localStorage.setItem(SAVE_KEY,JSON.stringify({v:1,bank:S.bank,line:S.line,own,cert,paid,L,mix:S.mix,st:S.st,log:S.log,cave:S.cave,country:S.country,q:S.q,qd:S.qd,story:{seen:S.seen,news:S.news},caves}))}catch(e){}}
// Mağara durumunu yükle: kenarlar (görüldü, ziyaret, ölçülen m) ve sabit buluntular (teslim edildi). Uzunluk tutmazsa yok sayılır.
function loadCave(c,d){if(!d)return;
  if(d.edges&&d.edges.length===c.E.length)c.E.forEach((e,i)=>{const q=d.edges[i];e.seen=!!q[0];e.vis=!!q[1];e.sv=e.mx=q[2]||0});svFix(c.E);for(const e of c.E)e.mx=e.sv||0;
  const fixed=c.items.filter(it=>!it.rnd);if(d.items)fixed.forEach((it,i)=>{if(d.items[i])it.got=it.banked=true})}
function load(){let d;try{d=JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){}
  if(!d||d.v!==1)return false;
  S.bank=d.bank||0;S.line=d.line??(d.cert&&d.cert.survey?200:0); // eski kayıt: sertifikalıya başlangıç makarası
  S.mix=MIX[d.mix]?d.mix:'air';S.cave=d.cave||0;
  S.st={...S.st,...d.st};S.log=d.log||[];
  for(const o of [own,cert,paid])for(const k in o)delete o[k];
  Object.assign(own,d.own);Object.assign(cert,d.cert);Object.assign(paid,d.paid);
  for(const k in L)if(d.L&&k in d.L)L[k]=d.L[k];
  S.country=CTY[d.country]?d.country:'tr';S.q=d.q||{};S.qd=d.qd||{};
  if(d.story){S.seen=d.story.seen||{};S.news=d.story.news||[]}else S.oldSave=true; // hikayeden önceki kayıt: story.js tamamlar
  if(d.caves){for(const c of CAVES)if(c.cave)loadCave(c.cave,d.caves[c.id])}
  else loadCave(MAIN,{edges:d.edges,items:d.items}); // eski kayıt: yalnız Mavi Kuyu
  if(!CAVES[S.cave]||!CAVES[S.cave].cave||CAVES[S.cave].cty!==S.country)S.cave=CAVES.findIndex(c=>c.cty===S.country&&c.cave);
  use(CAVES[S.cave].cave);
  return true}
const hasSave=load();
// Giriş: ilerleme varsa "Devam et" ve altında "Yeni oyun"; yoksa yalnız "Başla"
{const prog=hasSave&&(S.log.length||S.bank||Object.keys(cert).length);$('start').textContent=prog?'Devam et':'Başla';$('newGame').style.display=prog?'':'none'}
// Her ekran geçişinde (yüzeye çıkış dahil), arada bir ve sayfa kapanırken kaydet
const _show=show;show=s=>{_show(s);save()};
setInterval(save,5000);addEventListener('beforeunload',save);
$('newGame').onclick=()=>{
  if(!confirm('Kayıtlı ilerleme silinir ve oyun baştan başlar.\nDeneyim puanı (XP), banka, ekipmanlar, sertifikalar ve logbook sıfırlanır.'))return;
  wiping=true;localStorage.removeItem(SAVE_KEY);location.reload()};
