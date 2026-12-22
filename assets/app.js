const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const API='https://skd45-api.houseartbase.workers.dev';
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800)}
/* countdown */
const target=new Date('2027-02-02T00:00:00+07:00');
function tickCd(){let d=Math.max(0,target-Date.now());
 $('#cd-d').textContent=Math.floor(d/864e5);
 $('#cd-h').textContent=String(Math.floor(d/36e5)%24).padStart(2,'0');
 $('#cd-m').textContent=String(Math.floor(d/6e4)%60).padStart(2,'0');
 $('#cd-s').textContent=String(Math.floor(d/1e3)%60).padStart(2,'0');}
tickCd();setInterval(tickCd,1000);
/* ===== CAT engine 110 soal ===== */
function rotate(arr,start,count){const out=[];for(let i=0;i<count;i++)out.push(arr[(start+i)%arr.length]);return out}
function buildPackage(pkg){
 const twk=rotate(window.TWK,(pkg-1)*9,30).map(x=>({sub:'TWK',topic:x.topic,q:x.q,options:x.options,answer:x.answer,explain:x.explain}));
 const tiu=window.makeTIU(pkg);
 const tkp=rotate(window.TKP,(pkg-1)*9,45).map(x=>({sub:'TKP',topic:x.topic,q:x.q,options:x.options,scores:x.scores,answer:x.scores.indexOf(5),explain:x.explain}));
 return [...twk,...tiu,...tkp];
}
let pkg=+(localStorage.getItem('skd45-pkg')||1);
let QS=buildPackage(pkg),cur=0,answers={},flags=new Set(),secs=100*60,finished=false;
try{const saved=JSON.parse(localStorage.getItem('skd45-progress-'+pkg)||'null');
 if(saved){answers=saved.answers||{};flags=new Set(saved.flags||[]);secs=saved.secs||secs;cur=saved.cur||0}}catch(e){}
function save(){localStorage.setItem('skd45-progress-'+pkg,JSON.stringify({answers,flags:[...flags],secs,cur}))}
function renderQ(){
 const q=QS[cur];
 $$('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===q.sub));
 $('#q-pos').textContent='SOAL '+(cur+1)+' / 110';
 $('#q-cat').textContent=q.sub+' · '+q.topic;
 $('#q-text').textContent=q.q;
 const box=$('#options');box.innerHTML='';
 q.options.forEach((opt,i)=>{
  const b=document.createElement('button');b.className='opt';
  b.innerHTML='<span class="key">'+'ABCDE'[i]+'</span>'+opt;
  if(answers[cur]!==undefined){
   if(finished){if(i===q.answer)b.classList.add('correct');else if(i===answers[cur])b.classList.add('wrong')}
   else if(i===answers[cur])b.classList.add('correct');
  }
  b.onclick=()=>{if(finished)return;answers[cur]=i;save();renderQ()};
  box.appendChild(b);
 });
 const ex=$('#explain');
 if(finished&&answers[cur]!==undefined){ex.innerHTML='<b>Pembahasan:</b> '+q.explain;ex.classList.add('show')}
 else{ex.classList.remove('show');ex.innerHTML=''}
 renderNav();
}
function renderNav(){
 const g=$('#navgrid');g.innerHTML='';
 for(let n=0;n<110;n++){
  const b=document.createElement('button');b.className='sample';b.textContent=n+1;b.title='Soal '+(n+1);
  if(answers[n]!==undefined)b.classList.add('done');
  else if(flags.has(n))b.classList.add('ragu');
  if(n===cur)b.classList.add('now');
  b.onclick=()=>{cur=n;save();renderQ()};
  g.appendChild(b);
 }
 const answered=Object.keys(answers).length;
 const ragu=[...flags].filter(i=>answers[i]===undefined).length;
 $('#lg-done').textContent='Terjawab '+answered;
 $('#lg-ragu').textContent='Ragu '+ragu;
 $('#lg-left').textContent='Belum '+(110-answered-ragu);
 const pct=Math.round(answered/110*100);
 $('#prog-bar').style.width=pct+'%';$('#prog-pct').textContent=pct+'%';
}
$('#prev-btn').onclick=()=>{cur=(cur+109)%110;save();renderQ()};
$('#next-btn').onclick=()=>{cur=(cur+1)%110;save();renderQ()};
$('#flag-btn').onclick=()=>{flags.has(cur)?flags.delete(cur):flags.add(cur);save();renderNav();
 toast(flags.has(cur)?'Soal ditandai ragu. Kembali lagi di menit 85 sampai 100.':'Tanda ragu dilepas.')};
$$('.tab').forEach(t=>t.onclick=()=>{const i=QS.findIndex(q=>q.sub===t.dataset.tab);if(i>=0){cur=i;save();renderQ()}});
document.addEventListener('keydown',e=>{
 if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 const k=e.key.toUpperCase();
 if('ABCDE'.includes(k)&&k.length===1&&!finished){answers[cur]='ABCDE'.indexOf(k);save();renderQ()}
 if(e.key==='ArrowRight')$('#next-btn').click();
 if(e.key==='ArrowLeft')$('#prev-btn').click();
});
setInterval(()=>{if(finished)return;secs=Math.max(0,secs-1);
 $('#timer').textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
 if(secs%10===0)save();
 if(secs===0)finish(true);
},1000);
$('#timer').textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
/* pemilih paket */
const pkgSel=$('#pkg-select');
if(pkgSel){pkgSel.value=String(pkg);
 pkgSel.onchange=()=>{save();pkg=+pkgSel.value;localStorage.setItem('skd45-pkg',pkg);
  QS=buildPackage(pkg);cur=0;answers={};flags=new Set();secs=100*60;finished=false;
  try{const s=JSON.parse(localStorage.getItem('skd45-progress-'+pkg)||'null');
   if(s){answers=s.answers||{};flags=new Set(s.flags||[]);secs=s.secs||secs;cur=s.cur||0}}catch(e){}
  $('#console-title').textContent='CAT SKD · PAKET '+String(pkg).padStart(2,'0');
  $('#timer').textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
  renderQ();toast('Paket '+pkg+' dimuat. 110 soal, 100 menit.');};
 $('#console-title').textContent='CAT SKD · PAKET '+String(pkg).padStart(2,'0');
}
function scoreAll(){
 let twk=0,tiu=0,tkp=0;
 QS.forEach((q,i)=>{const a=answers[i];if(a===undefined)return;
  if(q.sub==='TKP')tkp+=q.scores[a];
  else if(a===q.answer){if(q.sub==='TWK')twk+=5;else tiu+=5}});
 return{twk,tiu,tkp,total:twk+tiu+tkp};
}
async function finish(auto){
 if(finished)return;finished=true;save();renderQ();
 const s=scoreAll();const answered=Object.keys(answers).length;
 const pass=s.twk>=65&&s.tiu>=80&&s.tkp>=166;
 $('#modal-kicker').textContent='HASIL PAKET '+String(pkg).padStart(2,'0')+(auto?' · WAKTU HABIS':'');
 $('#modal-score').innerHTML=s.total+'<small> / 550</small>';
 $('#modal-note').textContent=(pass?'Semua subtes melewati ambang resmi. ':'Ada subtes di bawah ambang resmi. ')
  +answered+' dari 110 soal terjawab. Pembahasan tiap soal kini terbuka di konsol, klik nomor soal untuk review.';
 const rows=[['TWK',s.twk,150,65],['TIU',s.tiu,175,80],['TKP',s.tkp,225,166]];
 $('#modal-rows').innerHTML=rows.map(r=>
  '<div class="bar-row"><div class="lab">'+r[0]+' <span>'+r[1]+' / '+r[2]+' · ambang '+r[3]+(r[1]>=r[3]?' · lulus':' · belum')+'</span></div>'+
  '<div class="bar"><i style="width:'+(r[1]/r[2]*100)+'%;background:'+(r[1]>=r[3]?'var(--green)':'var(--red)')+'"></i>'+
  '<span class="thresh" data-l="'+r[3]+'" style="left:'+(r[3]/r[2]*100)+'%"></span></div></div>').join('');
 $('#modal-bg').classList.add('show');
 updateAnalysis(s);
 const name=($('#player-name')?.value||'').trim();
 if(name&&answered>=30){
  try{const r=await fetch(API+'/leaderboard',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({name,score:s.total,package:pkg,twk:s.twk,tiu:s.tiu,tkp:s.tkp})});
   const j=await r.json();if(j.ok){toast('Skor masuk ranking nasional. Peringkat '+j.rank+'.');loadRanking()}
  }catch(e){}
 }
}
$('#finish-btn').onclick=()=>finish(false);
$('#modal-close').onclick=()=>$('#modal-bg').classList.remove('show');
$('#modal-bg').onclick=e=>{if(e.target.id==='modal-bg')e.target.classList.remove('show')};
const resetBtn=$('#reset-btn');
if(resetBtn)resetBtn.onclick=()=>{answers={};flags=new Set();secs=100*60;cur=0;finished=false;save();renderQ();toast('Paket diulang dari awal.')};
renderQ();
/* analisis dari hasil nyata + contoh awal */
let trend=JSON.parse(localStorage.getItem('skd45-trend')||'[311,328,342,359,371,388,394,408]');
function updateAnalysis(s){
 trend.push(s.total);trend=trend.slice(-8);localStorage.setItem('skd45-trend',JSON.stringify(trend));drawTrend();
 const el=$('#last-score');if(el)el.innerHTML=s.total+'<small> / 550</small>';
 const setBar=(id,v,max)=>{const e=$(id);if(e)e.style.width=(v/max*100)+'%'};
 setBar('#bar-twk',s.twk,150);setBar('#bar-tiu',s.tiu,175);setBar('#bar-tkp',s.tkp,225);
 const setLab=(id,t)=>{const e=$(id);if(e)e.textContent=t};
 setLab('#lab-twk',s.twk+' / 150');setLab('#lab-tiu',s.tiu+' / 175');setLab('#lab-tkp',s.tkp+' / 225');
}
function drawTrend(hover=-1){
 const cv=$('#trend');if(!cv)return;const ctx=cv.getContext('2d');
 const W=cv.width,H=cv.height,pad={l:44,r:16,t:18,b:30};
 ctx.clearRect(0,0,W,H);const min=260,max=560;
 const X=i=>pad.l+i*(W-pad.l-pad.r)/Math.max(1,trend.length-1);
 const Y=v=>H-pad.b-(v-min)/(max-min)*(H-pad.t-pad.b);
 ctx.font='11px Inter';ctx.fillStyle='#94a3b8';
 [300,400,500].forEach(v=>{ctx.strokeStyle='#eef2f8';ctx.beginPath();ctx.moveTo(pad.l,Y(v));ctx.lineTo(W-pad.r,Y(v));ctx.stroke();ctx.fillText(v,10,Y(v)+4)});
 ctx.strokeStyle='#f59e0b';ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(pad.l,Y(311));ctx.lineTo(W-pad.r,Y(311));ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle='#d97706';ctx.fillText('ambang total 311',W-128,Y(311)-7);
 const grad=ctx.createLinearGradient(0,pad.t,0,H-pad.b);
 grad.addColorStop(0,'rgba(37,99,235,.28)');grad.addColorStop(1,'rgba(37,99,235,0)');
 ctx.beginPath();trend.forEach((v,i)=>i?ctx.lineTo(X(i),Y(v)):ctx.moveTo(X(i),Y(v)));
 ctx.lineTo(X(trend.length-1),H-pad.b);ctx.lineTo(X(0),H-pad.b);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
 ctx.beginPath();trend.forEach((v,i)=>i?ctx.lineTo(X(i),Y(v)):ctx.moveTo(X(i),Y(v)));
 ctx.strokeStyle='#2563eb';ctx.lineWidth=3;ctx.lineJoin='round';ctx.stroke();
 trend.forEach((v,i)=>{ctx.beginPath();ctx.arc(X(i),Y(v),i===hover?7:4.5,0,7);
  ctx.fillStyle=i===hover?'#06b6d4':'#fff';ctx.fill();ctx.strokeStyle='#2563eb';ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle='#5b6b82';ctx.fillText('S'+(i+1),X(i)-7,H-10);
  if(i===hover||i===trend.length-1){ctx.fillStyle='#0b1220';ctx.font='bold 13px Inter';ctx.fillText(v,X(i)-11,Y(v)-14);ctx.font='11px Inter'}});
}
drawTrend();
$('#trend')?.addEventListener('mousemove',e=>{const r=e.target.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width*760;let best=0,bd=1e9;
 trend.forEach((v,i)=>{const px=44+i*(760-60)/Math.max(1,trend.length-1);const d=Math.abs(px-x);if(d<bd){bd=d;best=i}});
 drawTrend(best)});
$('#trend')?.addEventListener('mouseleave',()=>drawTrend());
/* topik */
const TOPICS=[['TWK','Pancasila dan UUD 1945',82,'#2563eb'],['TWK','Nasionalisme dan Bela Negara',74,'#2563eb'],['TWK','Pilar Negara',68,'#2563eb'],
 ['TIU','Verbal: Analogi dan Sinonim',77,'#06b6d4'],['TIU','Numerik: Deret dan Perbandingan',48,'#dc2626'],['TIU','Logika dan Figural',63,'#06b6d4'],
 ['TKP','Pelayanan Publik',88,'#059669'],['TKP','Profesionalisme',81,'#059669'],['TKP','TI dan Anti Radikalisme',79,'#059669']];
function renderTopics(f='ALL'){$('#topics').innerHTML=TOPICS.filter(t=>f==='ALL'||t[0]===f).map(t=>
 '<div class="topic"><div class="lab"><span>'+t[0]+' · '+t[1]+'</span><b style="color:'+t[3]+'">'+t[2]+'%</b></div>'+
 '<div class="mini-bar"><i style="width:'+t[2]+'%;background:'+t[3]+'"></i></div></div>').join('')}
renderTopics();
$$('#topic-chips .chip').forEach(c=>c.onclick=()=>{$$('#topic-chips .chip').forEach(x=>x.classList.remove('active'));c.classList.add('active');renderTopics(c.dataset.f)});
/* kalkulator */
let modeMul=1;
function calc(){const t=+$('#calc-target').value,n=+$('#calc-now').value,h=+$('#calc-hours').value;
 $('#calc-target-v').textContent=t;$('#calc-now-v').textContent=n;$('#calc-hours-v').textContent=h+' jam';
 const gap=Math.max(0,t-n),days=gap===0?0:Math.ceil(gap/(2.1*h*modeMul));
 $('#calc-days').textContent=gap===0?'Target tercapai':'±'+days+' hari';
 $('#calc-note').textContent=gap===0?'Skor terakhirmu sudah di atas target. Jaga ritme dengan 2 simulasi per minggu sampai hari H.'
  :gap+' poin lagi menuju '+t+'. Dengan '+h+' jam per hari dan simulasi rutin, target tercapai dalam ±'+days+' hari.'}
['calc-target','calc-now','calc-hours'].forEach(id=>$('#'+id)?.addEventListener('input',calc));
$$('#mode-chips .chip').forEach(c=>c.onclick=()=>{$$('#mode-chips .chip').forEach(x=>x.classList.remove('active'));c.classList.add('active');modeMul=+c.dataset.m;calc()});
calc();
/* rencana */
const plan=$('#plan-grid');
for(let d=1;d<=45;d++){const b=document.createElement('button');b.className='day';b.textContent=d;
 if(d<18)b.classList.add('done');if(d===18)b.classList.add('today');if(d%7===0)b.classList.add('cat');
 b.onclick=()=>{$$('.day').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');
  const focus=['TWK Pancasila','TIU Numerik','TKP Pelayanan','TIU Verbal','TWK Pilar Negara','TKP Profesionalisme','Simulasi CAT Penuh'][(d-1)%7];
  $('#mission-title').textContent='Misi Hari '+d+' · '+focus;
  toast('Hari '+d+': '+focus+(d%7===0?' · simulasi 110 soal 100 menit':' · materi, drill, dan review'))};
 plan.appendChild(b)}
const TASKS=[['Drill deret 20 soal','Target 16 benar, maksimal 18 menit',20],
 ['Review pembahasan simulasi terakhir','Catat 5 pola soal yang paling sering salah',20],
 ['Materi perbandingan dan persen','Baca ringkasan, lalu 10 soal latihan',20],
 ['Speed drill TIU 60 detik','Kejar skor di atas 80',20],
 ['Review antrean spaced repetition','12 kartu soal lama yang jatuh tempo hari ini',20]];
let xp=60;
function renderTasks(){$('#tasks').innerHTML='';
 TASKS.forEach((t,i)=>{const d=document.createElement('div');d.className='task'+(i<3?' done':'');
  d.innerHTML='<span class="box">'+(i<3?'✓':'')+'</span><div><div class="t">'+t[0]+'</div><div class="d">'+t[1]+' · +'+t[2]+' XP</div></div>';
  d.onclick=()=>{const done=d.classList.toggle('done');d.querySelector('.box').textContent=done?'✓':'';
   xp=Math.max(0,Math.min(100,xp+(done?t[2]:-t[2])));
   $('#xp-bar').style.width=xp+'%';$('#xp-pill').textContent='XP '+xp+' / 100';
   if(xp>=100)toast('Misi hari ini tuntas. Streak naik.')};
  $('#tasks').appendChild(d)})}
renderTasks();
/* drill */
let drillOn=false,drillScore=0,drillStreak=0,drillTime=60,drillInt=null,drillAns=0;
function drillQ(){const a=6+Math.floor(Math.random()*40),b=3+Math.floor(Math.random()*30);
 const ops=[['+',a+b,a],['−',a-b,a],['×',Math.floor(a/3)*b,Math.floor(a/3)]];
 const op=ops[Math.floor(Math.random()*3)];drillAns=op[1];
 $('#drill-q').textContent=op[2]+' '+op[0]+' '+b+' = ?';
 const opts=new Set([drillAns]);
 while(opts.size<4)opts.add(drillAns+[-12,-7,-3,3,6,11][Math.floor(Math.random()*6)]);
 $('#drill-opts').innerHTML=[...opts].sort(()=>Math.random()-.5).map(v=>'<button data-v="'+v+'">'+v+'</button>').join('');
 $$('#drill-opts button').forEach(btn=>btn.onclick=()=>{if(!drillOn)return;
  if(+btn.dataset.v===drillAns){drillScore+=10;drillStreak++;if(drillStreak%5===0){drillScore+=25;toast('Streak '+drillStreak+'! Bonus +25 poin.')}}
  else{drillScore=Math.max(0,drillScore-5);drillStreak=0}
  $('#drill-meta').textContent='Skor '+drillScore+' · streak '+drillStreak;drillQ()})}
$('#drill-start').onclick=()=>{if(drillOn)return;drillOn=true;drillScore=0;drillStreak=0;drillTime=60;
 $('#drill-meta').textContent='Skor 0 · streak 0';$('#drill-start').textContent='Drill Berjalan…';drillQ();
 drillInt=setInterval(()=>{drillTime--;$('#drill-timer').textContent=drillTime+'s';
  if(drillTime<=0){clearInterval(drillInt);drillOn=false;$('#drill-q').textContent='Skor '+drillScore;
   $('#drill-opts').innerHTML='';$('#drill-start').textContent='Mulai Drill Lagi';$('#drill-timer').textContent='60s'}},1000)};
/* ranking nyata dari backend */
async function loadRanking(){
 const box=$('#ranking');if(!box)return;
 try{const r=await fetch(API+'/leaderboard');const j=await r.json();const rows=j.rows||[];
  if(!rows.length){box.innerHTML='<p class="sub">Belum ada skor masuk. Selesaikan satu paket penuh, isi nama, dan jadi peringkat pertama.</p>';return}
  box.innerHTML=rows.slice(0,10).map((x,i)=>
   '<div class="rank-row"><span class="rank-no">'+(i+1)+'</span><span class="rank-name">'+x.name.replace(/</g,'&lt;')+'</span>'+
   '<span class="sub">Paket '+x.package+'</span><b>'+x.score+'</b></div>').join('');
 }catch(e){box.innerHTML='<p class="sub">Ranking sedang tidak terhubung. Coba muat ulang halaman.</p>'}
}
loadRanking();
$('#rank-sim')?.addEventListener('click',loadRanking);
/* waitlist pembayaran */
$$('.buy-btn').forEach(b=>b.onclick=()=>{
 const plan=b.dataset.plan||'Lengkap';
 const contact=prompt('Paket '+plan+' dibuka bertahap. Masukkan nomor WhatsApp atau email untuk info pembayaran QRIS:');
 if(!contact)return;
 fetch(API+'/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contact,plan})})
  .then(r=>r.json()).then(j=>toast(j.ok?'Terdaftar. Info pembayaran dikirim ke kontakmu.':(j.error||'Gagal mendaftar.')))
  .catch(()=>toast('Koneksi gagal. Coba lagi sebentar.'));
});
/* faq + reveal */
$$('.faq button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
