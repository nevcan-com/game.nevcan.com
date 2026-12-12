// --- Test kaydı: oyun testi için olay günlüğü, aktif oyun süresi ve kısa sorular ---
// Yalnız test modunda çalışır: linke ?test=1 eklenince açılır (tarayıcı hatırlar), ?test=0 kapatır.
// Hiçbir şey sunucuya gitmez: kayıt tarayıcıda (localStorage) tutulur, oyuncu raporu kendisi indirip gönderir.
// Oyun kodunu değiştirmeden çalışır: show, begin, surface, toast, sc, storyBuy, storyArrive sarmalanır.
const TL_MAIL='dev@nevcan.com',TL_KEY='caveDiverTestLog',TL_ON='caveDiverTest',TL_VER='2026-12-12',TL_IDLE=60; // TL_IDLE: bu kadar saniye girdi yoksa süre sayılmaz
(()=>{const qp=new URLSearchParams(location.search).get('test');
  if(qp==='1')localStorage.setItem(TL_ON,'1');if(qp==='0')localStorage.removeItem(TL_ON)})();
const TL=localStorage.getItem(TL_ON)==='1'?(()=>{let d;try{d=JSON.parse(localStorage.getItem(TL_KEY))}catch(e){}
  return d&&d.v===1?d:{v:1,id:Math.random().toString(36).slice(2,8),start:new Date().toISOString(),act:0,by:{},ev:[],ans:[],asked:{},fails:{}}})():null;

// Giriş ekranındaki "Tester olarak oyna": test modunun ne olduğunu anlatır, açar ya da kapatır (sayfa yeniden yüklenir)
$('tester').textContent=TL?'🧪 Test modu açık':'🧪 Tester olarak oyna';
$('tester').onclick=()=>{if($('tl-join'))return;const pn=el('div','tl-q');pn.id='tl-join';
  pn.append(el('div','tl-h',TL?'🧪 TEST MODU AÇIK':'🧪 TESTER OL'),
    el('p','',TL?'Oyun şu an nasıl oynadığını not alıyor. Raporu sol alttaki 🧪 rozetinden indirebilirsin.':'Oyunu geliştirmemize yardım et. Test modunda oyun, nasıl oynadığını not alır:'));
  if(!TL){const ul=el('ul');for(const s of ['Sol altta 🧪 rozeti çıkar ve aktif oyun süreni sayar.','Ara sıra tek tıkla cevaplanan kısa sorular gelir; istersen yorum da yazarsın.',
    'Rozete tıklayıp istediğin an not bırakırsın: takıldığın, beğendiğin, anlamadığın yer.','Bitince rozetten "Raporu indir" ve indirdiğin dosyayı '+TL_MAIL+' adresine e-postayla gönder.'])ul.append(el('li','',s));pn.append(ul)}
  pn.append(el('p','small',TL?'Kapatırsan not alma durur; şimdiye kadarki kayıt bu tarayıcıda kalır, oyun ilerlemen değişmez.':'Kayıt yalnız bu tarayıcıda tutulur, hiçbir yere kendiliğinden gönderilmez. Oyun ilerlemen olduğu gibi kalır.'));
  const no=el('button','tl-skip',TL?'Kapat':'Vazgeç'),ok=el('button','tl-go',TL?'Test modunu kapat':'Test modunu aç');no.onclick=()=>pn.remove();
  ok.onclick=()=>{if(TL)localStorage.removeItem(TL_ON);else localStorage.setItem(TL_ON,'1');location.reload()};
  const r=el('div','tl-row');r.append(no,ok);pn.append(r);document.body.append(pn)};
$('start').addEventListener('click',()=>{const j=$('tl-join');if(j)j.remove()});

if(TL){
  let lastIn=Date.now(),dv=null,dirty=false;const toastSeen={};
  const tlSave=()=>{try{localStorage.setItem(TL_KEY,JSON.stringify(TL))}catch(e){}dirty=false};
  const now=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,19)}; // yerel saat
  const where=()=>sceneOn()?'sahne':S.scr==='page'?'sayfa:'+S.page:S.scr;
  // ev: t = o ana kadarki aktif süre (sn), w = gerçek saat
  const log=(k,o)=>{const e={t:Math.round(TL.act),w:now(),k,...o};TL.ev.push(e);dirty=true;return e};
  const r1=x=>Math.round(x*10)/10;

  // --- Aktif süre: sekme görünür ve son TL_IDLE saniyede klavye/fare/dokunma girdisi varsa sayılır ---
  for(const ev of ['keydown','mousedown','mousemove','wheel','touchstart'])addEventListener(ev,()=>{lastIn=Date.now()},{passive:true,capture:true});
  setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastIn<TL_IDLE*1000){TL.act++;const w=where();TL.by[w]=(TL.by[w]||0)+1;dirty=true}
    // dalış izi: 2 sn'de bir konum, derinlik, nefes alınan tüpün barı, vücut ısısı
    if(dv&&S.scr==='dive'&&!S.paused&&(TL.act%2===0)){const T=S.tanks[S.cur];dv.tr.push([Math.round(p.x),Math.round(p.y),Math.round(depth()),T?Math.round(T.gas/T.cap*220):0,Math.round(S.heat)])}
    badge();if(dirty&&TL.act%10===0)tlSave();askNext()},1000);
  addEventListener('beforeunload',tlSave);
  document.addEventListener('visibilitychange',()=>{log(document.visibilityState==='visible'?'geri':'ayrıldı',{});tlSave()});

  // --- Olaylar ---
  log('açıldı',{ver:TL_VER,ekran:innerWidth+'x'+innerHeight,ua:navigator.userAgent.slice(0,120),kayıt:!!(S.log.length||S.bank)});
  let cty=S.country;
  const _show=show;show=s=>{const from=where();_show(s);
    if(s!=='dive')log('ekran',{e:s==='page'?'sayfa:'+S.page:s,önce:from});
    if(S.country!==cty){log('ülke',{e:S.country,önce:cty});cty=S.country}};
  const _begin=begin;begin=()=>{_begin();const c=S.train?(crs(S.train)||{}).n:CAVES[S.cave].n;
    dv=log('dalış',{yer:c,kurs:S.train||null,ülke:S.country,ekipman:S.dive.gear,karışım:S.dive.mix,kurtarma:S.rs?S.rs.id||1:S.th?'tayland':null,tr:[],uyarı:[]});tlSave()};
  const _surface=surface;surface=(dead,why)=>{const d=S.dive||{},k=S.train,c0=Object.keys(cert).length,q0=Object.keys(S.qd||{}).length,n0=S.log.length,kp0=kp(),b0=S.bank;
    const o={dk:r1(S.time*KT/60),maxD:Math.round(d.maxD||0),mesafe:Math.round(d.dist||0),gazL:Math.round(gasLeft()),ısı:Math.round(S.heat),öldü:!!dead,neden:why||null,son:[Math.round(p.x),Math.round(p.y)]};
    _surface(dead,why);const L0=S.log.length>n0?S.log[S.log.length-1]:null;
    Object.assign(o,{sonuç:L0?L0.res:'kurtarma başarısız',katkı:kp()-kp0,para:S.bank-b0,yeniKart:Object.keys(cert).slice(c0),görev:Object.keys(S.qd||{}).slice(q0),mesaj:($('msg')||{}).textContent?.slice(0,200)});
    if(dv){Object.assign(dv,o);dv.bitti=now()}else log('dalış sonu',o);dv=null;
    // kısa sorular
    if(k==='trial')ask('q_trial');
    else if(k){ask('q_course');if(!o.yeniKart.length){TL.fails[k]=(TL.fails[k]||0)+1;if(TL.fails[k]===2)ask('q_cfail_'+k,QS.cfail(crs(k).n))}}
    else if(L0&&!L0.course){if(!dead)ask('q_dive1');}
    if(dead)ask('q_dead1');
    tlSave()};
  const _toast=toast;toast=s=>{_toast(s);const t=Date.now();if(toastSeen[s]&&t-toastSeen[s]<10000)return;toastSeen[s]=t;
    if(dv&&S.scr==='dive')dv.uyarı.push([r1(S.time*KT/60),s]);else log('uyarı',{s})};
  const _sc=sc;sc=(id,bg,lines)=>{const n=SC.q.length,seen=id&&S.seen[id];_sc(id,bg,lines);
    if(id&&!seen&&S.seen[id]){const q=SC.q[SC.q.length-1]||SC.cur;if(q)(q.ids=q.ids||[]).push(id)}};
  $('scSkip').addEventListener('click',()=>{if(SC.cur)log('sahne atlandı',{sahne:SC.cur.ids||[],satır:SC.i+1,toplam:SC.cur.lines.length})},true);
  $('cutSkip').addEventListener('click',()=>log('ara sahne atlandı',{}),true);
  const _buy=storyBuy;storyBuy=k=>{_buy(k);log('satın aldı',{e:k,ad:CAT[k]&&CAT[k].n,banka:S.bank});ask('q_buy1')};
  const _arr=storyArrive;storyArrive=k=>{_arr(k);if(k!=='tr')ask('q_cty_'+k,QS.cty(CTY[k].n))};
  // kilitli düğmeye basma (ör. "Önce Tech 1 kursu", parası yetmeyen ürün): neyi isteyip alamadığını gösterir
  addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||!b.disabled)return;
    const c=b.closest('.item,.card,.quest');log('kilitli',{düğme:b.textContent.trim().slice(0,60),kart:c&&(c.querySelector('b,h3')||{}).textContent||null,banka:S.bank,katkı:kp()})},true);
  const _ng=$('newGame').onclick;$('newGame').onclick=()=>{log('yeni oyun',{});tlSave();_ng()};

  // --- Kısa sorular: ekran sakinken (dalış, sahne ve brifing dışında) sırayla sorulur, her biri bir kez ---
  const YN=['👍 Evet','🤔 Kısmen','👎 Hayır'];
  var QS={q_trial:['Check dive’da tuşlar ve hedef anlaşılır mıydı?',YN],
    q_dive1:['İlk gerçek dalışın nasıldı? Ne yapman gerektiğini anladın mı?',YN],
    q_course:['İlk kursunun hedefi açık mıydı?',YN],
    q_dead1:['Dalışın neden bittiğini anladın mı? Önceden fark edebilir miydin?',YN],
    q_buy1:['Mağazada neyi neden alacağına karar vermek kolay mıydı?',YN],
    cty:n=>[n+': burada ne yapacağın belli mi?',YN],
    cfail:n=>[n+' kursunda iki kez kaldın. Seni en çok ne zorladı?',['Gaz yetmedi','Yolu bulamadım','Hedefi anlamadım','Başka']],
    fun:['Şu an oyundan ne kadar keyif alıyorsun?',['😀 Çok','🙂 İyi','😐 Fena değil','🙁 Sıkıldım']]};
  const Q=[];
  function ask(id,def){if(TL.asked[id]||Q.some(q=>q.id===id))return;const d=def||QS[id];if(d)Q.push({id,d})}
  setInterval(()=>{const m=Math.floor(TL.act/1800);if(m>=1)ask('q_fun_'+m*30,QS.fun)},5000); // her 30 aktif dakikada bir
  const calm=()=>S.scr!=='dive'&&!sceneOn()&&$('cut').style.display!=='block'&&!(($('brief')||{}).style||{}).display?.match(/block|flex/)&&!$('tl-q');
  function askNext(){if(!Q.length||!calm())return;const q=Q.shift();TL.asked[q.id]=1;dirty=true;
    const [txt,opts]=q.d,bx=el('div','tl-q');bx.id='tl-q';let pick=null;
    const row=el('div','tl-opts');for(const o of opts){const b=el('button','tl-o',o);b.onclick=()=>{pick=o;for(const x of row.children)x.classList.toggle('on',x===b)};row.append(b)}
    const ta=el('textarea','');ta.placeholder='Eklemek istediğin bir şey var mı? (isteğe bağlı)';ta.rows=2;
    const ok=el('button','tl-go','Gönder'),no=el('button','tl-skip','Geç');
    const done=skip=>{TL.ans.push({id:q.id,t:Math.round(TL.act),w:now(),soru:txt,cevap:skip?null:pick,yorum:skip?'':ta.value.trim(),nerede:where(),dalış:S.log.length});tlSave();bx.remove()};
    ok.onclick=()=>done(false);no.onclick=()=>done(true);
    bx.append(el('div','tl-h','🧪 Kısa soru'),el('p','',txt),row,ta,el('div','tl-row').appendChild(no).parentNode);bx.lastChild.append(ok);document.body.append(bx)}

  // --- Rozet ve panel: süre, not ekleme, raporu indirme/kopyalama ---
  const fmt=s=>Math.floor(s/3600)+' sa '+String(Math.floor(s%3600/60)).padStart(2,'0')+' dk';
  const bd=el('button','tl-badge');bd.id='tl-badge';document.body.append(bd);
  function badge(){bd.textContent='🧪 Test · '+fmt(TL.act)}badge();
  const report=()=>JSON.stringify({oyun:'cave-diver',ver:TL_VER,id:TL.id,başladı:TL.start,indirildi:now(),aktifSn:TL.act,aktifEkran:TL.by,
    durum:{banka:S.bank,katkı:kp(),ülke:S.country,dalış:S.log.length,kart:Object.keys(cert),ekipman:Object.keys(own),görev:Object.keys(S.qd||{})},cevaplar:TL.ans,olaylar:TL.ev});
  bd.onclick=()=>{if($('tl-p')){$('tl-p').remove();return}
    const pn=el('div','tl-q');pn.id='tl-p';const dives=TL.ev.filter(e=>e.k==='dalış').length;
    pn.append(el('div','tl-h','🧪 Test kaydı · '+TL.id),el('p','','Aktif oyun süresi: '+fmt(TL.act)+' · '+dives+' dalış · '+TL.ans.length+' cevap'),
      el('p','small','Kayıt yalnız bu tarayıcıda. Bitince raporu indir ve dosyayı e-postana ekleyip gönder: '));
    {const a=document.createElement('a');a.textContent=TL_MAIL;a.className='tl-mail';a.href='mailto:'+TL_MAIL+'?subject='+encodeURIComponent('Mağara Kaşifi test raporu '+TL.id)+'&body='+encodeURIComponent('Merhaba,\n\nTest raporum ekte (magara-test-'+TL.id+'-….json).\n\n');pn.lastChild.append(a)}
    const ta=el('textarea','');ta.placeholder='Aklına gelen her şeyi yaz: takıldığın yer, hoşuna giden, anlamadığın…';ta.rows=3;
    const note=el('button','tl-go','Notu kaydet');note.onclick=()=>{if(!ta.value.trim())return;log('not',{s:ta.value.trim(),nerede:where()});tlSave();ta.value='';note.textContent='Kaydedildi ✓';setTimeout(()=>note.textContent='Notu kaydet',1500)};
    const dl=el('button','tl-go','Raporu indir');dl.onclick=()=>{tlSave();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report()],{type:'application/json'}));
      a.download='magara-test-'+TL.id+'-'+now().slice(0,10)+'.json';a.click();log('rapor indirildi',{})};
    const cp=el('button','tl-skip','Panoya kopyala');cp.onclick=()=>{tlSave();navigator.clipboard.writeText(report()).then(()=>{cp.textContent='Kopyalandı ✓'},()=>{cp.textContent='Kopyalanamadı'})};
    const cl=el('button','tl-skip','Kapat');cl.onclick=()=>pn.remove();
    const r=el('div','tl-row');r.append(cl,cp,dl);pn.append(ta,el('div','tl-row').appendChild(note).parentNode,r);document.body.append(pn)};
  tlSave()}
