'use strict';
const $=s=>document.querySelector(s);
const CATS=[
['Figures','People in poses and gestures',[
['s0r1','The café regular','Seated, leaning in'],['s0r2','The last throw','Pétanque, one knee down'],['s0r3','Dancing in the rain','Kicked heel, closed umbrella'],['s0r4','Walking home','Back view, wicker basket'],
['s1r1','Eyes to the sky','Umbrella, mid-stride'],['s1r2','Lamppost swing','Leaning out, one hand'],['s1r3','The net mender','Seated on a crate'],['s1r4','Two under one umbrella','Walking away'],
['s2r1','Bench and newspaper','Legs crossed'],['s2r2','The flower seller','Stall and buckets'],['s2r3','Kite runner','Full stride'],['s2r4','Pouring the wine','Elbow on the table'],
['s3r1','Harbour rail','Hand shading eyes'],['s3r2','In the doorway','Pipe, foot against the wall'],['s3r3','Skipping','Rope in the air'],['s3r4','Up the steps','Basket on the back'],
['s4r1','Cards at the café','Two old friends'],['s4r2','Washing line','Arms raised'],['s4r3','The cyclist','Baguette in the basket'],['s4r4','The dancer','Skirt flaring'],
['l10r1','The waiter','Tray held high'],['l10r2','At the easel','Seen from behind'],['l10r3','Shopping bag','Walking stick, slightly bent'],['l10r4','The balloon','Child looking up']]],
['Boats','Small boats and harbours',[
['l11r1','Beached boat','Fisherman sitting on the side'],['l11r2','Dinghy','Leaning in the wind'],['l11r3','Rowing boat','Oars shipped, tied up'],['l11r4','Two at the quay','Small fishing boats'],
['l12r1','Yacht','Three-quarter front'],['l12r2','Hauling rope','Fishing boat, man at the bow'],['l12r3','Upturned hull','Man sitting beside it'],['l12r4','Canopy boat','Moored in the harbour'],
['l13r1','Two rowers','Side view'],['l13r2','Tall ship','Rigging at the harbour wall'],['l13r3','The slipway','Pushing a boat up'],['l13r4','Approaching the jetty','Small passenger boat']]],
['Cars','Vintage cars and vehicles',[
['l14r1','Cream city car','Cobbled street'],['l14r2','Open tourer','Side view'],['l14r3','Three-wheeled van','Delivery'],['l14r4','Little hatchback','Beside a white wall'],
['l15r1','Hill-road bus','Vintage, side view'],['l15r2','Café taxi','Three-quarter view'],['l15r3','Estate car','Luggage on the roof'],['l15r4','Scooter','Rider and basket']]],
['Madeira churches','Chapels, towers and facades',[
['l16r1','White chapel','Red tiles, bell gable'],['l16r2','Baroque twin towers','Across the square'],['l16r3','Clock tower','Seen from a stepped street'],['l16r4','Roadside chapel','Wooden door and cross'],
['l17r1','Pilgrimage steps','Church on the hill'],['l17r2','Palms and tower','Octagonal belfry'],['l17r3','Stone facade','Rose window and arch'],['l17r4','Cliff chapel','Cypress above the sea'],
['l18r1','Arcaded porch','Village church'],['l18r2','Dome over rooftops','Slim bell tower'],['l18r3','Through the archway','White chapel'],['l18r4','End of the street','Cobbled approach']]],
['Sea and sunsets','Skies, waves and light',[
['l19r1','Low sun','Bands of cloud'],['l19r2','Breaking waves','Dark rocks'],['l19r3','Cumulus','Open ocean'],['l19r4','Sea stack','Evening spray'],
['l20r1','Sea of clouds','Mountain viewpoint'],['l20r2','Storm and light','A shaft over the sea'],['l20r3','Pebble beach','Gentle waves'],['l20r4','Streaked sky','A tiny sail'],
['l21r1','Headland at dusk','Crescent moon'],['l21r2','Cliff edge','Green terraces below'],['l21r3','Morning mist','A faint sun'],['l21r4','Boat silhouette','Low sun behind cloud']]],
['Mountains','Ridges, valleys and slopes',[
['l22r1','Volcanic ridge','Above the clouds'],['l22r2','Terraces','Banana plants, white houses'],['l22r3','Green valley','Water channel path'],['l22r4','Laurel forest','Mist between trees'],
['l23r1','Zigzag path','Climbing a rugged peak'],['l23r2','Sea cliff','A tiny platform'],['l23r3','Eucalyptus hills','Rolling and tall'],['l23r4','Mountain village','Church tower on a slope'],
['l24r1','Ridge walk','A lone walker'],['l24r2','Cloud over the pass','Rolling mist'],['l24r3','Waterfall','Green gorge'],['l24r4','Dark crags','Heather and rocks'],
['l25r1','Vineyard terraces','A stone hut'],['l25r2','Peak at dusk','Warm light'],['l25r3','Layered ridges','Fading mist'],['l25r4','Stone steps','Between hydrangeas']]],
['Trees','Trunks, crowns and plants',[
['l26r1','Tall pine','Layered crown'],['l26r2','Laurel','Twisted trunk and roots'],['l26r3','Three palms','Different heights'],['l26r4','Jacaranda','In bloom'],
['l27r1','Old olive','Hollow trunk'],['l27r2','Eucalyptus grove','Peeling bark'],['l27r3','Banana plant','Big leaves, hanging bunch'],['l27r4','Cypress pair','Beside a wall']]],
['Iconic buildings','Houses, forts and landmarks',[
['l28r1','Thatched A-frame','Santana style'],['l28r2','Waterfront fort','Ochre walls'],['l28r3','Market hall','Arches and fruit crates'],['l28r4','Cable car','Over the rooftops'],
['l29r1','Lighthouse','On the cliff'],['l29r2','Pastel townhouse','Iron balcony'],['l29r3','Stone bridge','Over a narrow river'],['l29r4','Windmill','On a grassy hill'],
['l30r1','Tiled house','Blue door'],['l30r2','Stair between houses','A flower pot'],['l30r3','Market square tower','With a clock'],['l30r4','Seafront pavilion','Low wall and lamp']]],
['Everyday Funchal','Corners, doors and small life',[
['l31r1','Café table','Coffee and pastry'],['l31r2','Painted door','Brass handle, stone step'],['l31r3','Shuttered window','Flower pot on the sill'],['l31r4','Bird of paradise','Bloom and leaves'],
['l32r1','Hen','Pecking'],['l32r2','Cow','In the field'],['l32r3','Cat','On a doorstep'],['l32r4','Market stall','Striped awning'],
['l33r1','Washing line','Between old houses'],['l33r2','Bougainvillea','Over a white wall'],['l33r3','Lamp and bench','Quiet corner'],['l33r4','Little harbour','Moored boats']]]
];
const F=[];CATS.forEach((c,ci)=>c[2].forEach(it=>F.push([it[0],it[1],it[2],ci])));
const NF=F.length,PERM=i=>(i*37)%NF;
const LV=['Study','Sketch','Gesture','Spark'];
const LD=['Features, hatching, 3 or 4 washes.','No face. Light and shadow carry it.','Broken outline, a few structure lines, 2 washes.','About 12 to 15 lines and one wash.'];
const START=new Date(2026,11,18);
const I={lock:'<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',brush:'<svg class="i" viewBox="0 0 24 24"><path d="M20 4L10 14M9 15c-2 0-3 1-3 3s-1 2-2 2c3 1 7 0 7-3 0-1-.7-2-2-2z"/></svg>'};
function load(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let done=load('fw.done',{});
let S={scr:'today',cat:null,fig:0,lv:0,tm:0,left:0,run:false,flash:false,reveal:false,hid:false,tip:false,dayKey:null,
 ph:load('fw.ph',{mode:'3',blur:0,mir:false,grid:'2',paper:'A5',ori:'P',cw:15,ch:20,src:null})};
let tid=null,fid=null,img=new Image(),imgOK=false;
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const todayD=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const figFor=d=>{const n=Math.round((d-START)/864e5);return PERM(((n%NF)+NF)%NF)};
function streak(){let d=todayD(),n=0;if(!done[dk(d)])d=addD(d,-1);while(done[dk(d)]){n++;d=addD(d,-1)}return n}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const longD=d=>d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});

function today(){const t=todayD(),f=F[figFor(t)],st=streak(),cnt=Object.keys(done).length;
const days=[-3,-2,-1,0,1,2,3].map(o=>{const d=addD(t,o),k=dk(d),cls=o==0?'now':o>0?'lock':done[k]?'done':'';
return `<button class="day ${cls}" ${o>0?'disabled':''} data-act="day" data-o="${o}" aria-label="${DN[d.getDay()]} ${d.getDate()}${o>0?', locked':''}">${DN[d.getDay()]}<b>${d.getDate()}</b>${o>0?I.lock:''}</button>`}).join('');
const B=[['First study',cnt>=1],['Three in a row',st>=3],['Ten figures',cnt>=10],['Seven days',st>=7]].map(b=>`<div class="badge ${b[1]?'':'off'}">${b[1]?I.brush:I.lock}${b[0]}</div>`).join('');
return `<div class="scr"><div class="eyebrow">${longD(t)}</div><h1 class="big">Today's study</h1><p class="note" style="margin:0 0 14px">One exercise a day. Yesterday is open, tomorrow is not.</p>
<div class="glass" style="padding:14px;max-width:560px"><img class="sheet" src="img/figs/${f[0]}-1.jpg" alt="${f[1]}"><div style="display:flex;justify-content:space-between;align-items:end;margin-top:12px;gap:10px"><div><h3 style="font-size:28px">${f[1]}</h3><span class="note">${f[2]}</span></div><button class="btn" data-act="day" data-o="0">${done[dk(t)]?'Again':'Begin'}</button></div></div>
<div class="days" style="max-width:560px">${days}</div><div class="eyebrow" style="margin-bottom:8px">Streak ${st} ${st==1?'day':'days'} · Badges</div><div class="badges">${B}</div></div>`}
function lib(){if(S.cat==null)return `<div class="scr"><h1 class="big">Library</h1><p class="note" style="margin:0">${NF} exercises, each at four levels. Works offline.</p><div class="lib">${CATS.map((c,i)=>`<button class="cat" data-act="cat" data-i="${i}"><h3>${c[0]}</h3><span>${c[2].length} exercises</span></button>`).join('')}</div></div>`;
const c=CATS[S.cat];return `<div class="scr"><button class="back" data-act="cat" data-i="-1">Library</button><h1 class="big">${c[0]}</h1><p class="note" style="margin:0 0 14px">${c[1]}. ${c[2].length} exercises.</p><div class="lib figs">${F.map((f,i)=>f[3]==S.cat?`<button class="cat" data-act="open" data-fig="${i}" style="padding:10px"><img class="sheet" src="img/figs/${f[0]}-2.jpg" alt="${f[1]}" loading="lazy"><h3 style="font-size:19px;margin-top:8px">${f[1]}</h3><span>${f[2]}</span></button>`:'').join('')}</div></div>`}
function ex(){const f=F[S.fig],lv=S.lv;
return `<div class="scr exs"><button class="back" data-act="close">Back</button><h1 class="big" style="font-size:34px">${f[1]}</h1><div class="ex"><div><div class="stagebox ${S.hid&&!S.reveal?'hide':''}" id="sb"><img class="sheet" src="img/figs/${f[0]}-${lv+1}.jpg" alt="${f[1]}, ${LV[lv]}"></div>
<p class="note" style="margin:10px 0 0"><b>${LV[lv]}.</b> ${LD[lv]}</p><button class="btn ghost" id="peek" style="margin-top:10px;${S.hid&&!S.reveal?'':'display:none'}">Hold to peek</button></div>
<div><div class="row" style="margin:0 0 14px">${LV.map((l,i)=>`<button class="chip" aria-pressed="${lv==i}" data-act="lv" data-i="${i}">${l}</button>`).join('')}</div>
<div class="glass" style="padding:16px"><div class="eyebrow">Timer</div><div class="timer" id="tmv">${S.tm?fmt(S.run?S.left:S.tm*60):'Off'}</div>
<div class="row" style="margin:10px 0">${[0,2,5,10].map(m=>`<button class="chip" aria-pressed="${S.tm==m}" data-act="tm" data-i="${m}">${m?m+' min':'Off'}</button>`).join('')}</div>
${S.tm?`<button class="btn" data-act="go">${S.run?'Stop':'Start'}</button>`:''}
<div class="sw" style="margin-top:12px"><span>Flash and hide<br><span class="note">Shows 5s, hides 8s. Stops you tracing.</span></span><input type="checkbox" data-act="flash" ${S.flash?'checked':''} aria-label="Flash and hide"></div>
<div class="sw"><span>Always reveal<br><span class="note">Keep it visible, no hiding.</span></span><input type="checkbox" data-act="rev" ${S.reveal?'checked':''} aria-label="Always reveal"></div></div>
<button class="chip" style="width:100%;margin:12px 0 0;text-align:left" data-act="tip">Tape and hatching tips ${S.tip?'−':'+'}</button>
${S.tip?`<div class="glass tip" style="margin-top:8px">Tape a 1 cm border on your sheet for a clean white edge.<br>Hatch the shadow side at about 45 degrees, lines 2 mm apart. Light comes from the upper left.<br>Wash the pale colour first, the darker shadow second.</div>`:''}
<button class="btn" style="width:100%;margin-top:12px" data-act="done">${done[S.dayKey||dk(todayD())]?'Drawn. Mark again':'Mark as drawn'}</button></div></div></div>`}
const PS={A6:[10.5,14.8],A5:[14.8,21],A4:[21,29.7],S:[20,20]};
function paperDims(){const p=S.ph;let w,h;if(p.paper=='C'){w=+p.cw||10;h=+p.ch||10}else{[w,h]=PS[p.paper];if(p.paper!='S'&&p.ori=='L')[w,h]=[h,w]}return[Math.max(1,w),Math.max(1,h)]}
function photo(){const p=S.ph;const g=(l,k)=>`<button class="chip" aria-pressed="${p[k]==l[0]}" data-act="ph" data-k="${k}" data-v="${l[0]}">${l[1]}</button>`;
return `<div class="scr"><h1 class="big" style="font-size:34px">Photo tool</h1><p class="note" style="margin:0">Load a reference, see it simply, grid it for your paper.</p>
<div class="ex"><div>${S.ph.src?`<div class="canvwrap"><canvas id="cv"></canvas><div class="gridov" id="gov"></div></div><p class="note" id="cap"></p>`:`<div class="empty">No photo yet<label class="btn" style="cursor:pointer">Choose a photo<input type="file" accept="image/*" data-act="file" style="display:none"></label><button class="btn ghost" data-act="sample">Try a sample</button></div>`}</div>
<div>${S.ph.src?`<label class="btn ghost" style="display:inline-block;margin-bottom:12px;cursor:pointer">Change photo<input type="file" accept="image/*" data-act="file" style="display:none"></label>`:''}
<div class="eyebrow">Values</div><div class="row" style="margin:6px 0 12px">${[['0','Original'],['g','Greyscale'],['3','3 values'],['5','5 values']].map(l=>g(l,'mode')).join('')}</div>
<div class="eyebrow">Paper</div><div class="row" style="margin:6px 0 8px">${[['A6','A6'],['A5','A5'],['A4','A4'],['S','20 cm square'],['C','Custom']].map(l=>g(l,'paper')).join('')}</div>
${p.paper=='C'?`<div class="row" style="margin-bottom:8px;align-items:center"><input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.cw}" data-act="cw" aria-label="Width in cm"> × <input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.ch}" data-act="ch" aria-label="Height in cm"> cm</div>`:p.paper!='S'?`<div class="row" style="margin-bottom:8px">${[['P','Portrait'],['L','Landscape']].map(l=>g(l,'ori')).join('')}</div>`:''}
<div class="eyebrow">Grid</div><div class="row" style="margin:6px 0 12px">${[['0','Off'],['3','Thirds'],['2','2 cm'],['1','1 cm']].map(l=>g(l,'grid')).join('')}</div>
<div class="eyebrow">Blur, to lose detail: <span id="bl">${p.blur}</span></div><input type="range" min="0" max="6" value="${p.blur}" data-act="blur" style="width:100%;accent-color:#3f6b82;height:44px">
<div class="sw"><span>Mirror</span><input type="checkbox" data-act="mir" ${p.mir?'checked':''} aria-label="Mirror"></div></div></div></div>`}
function loadSrc(s){imgOK=false;img.onload=()=>{imgOK=true;draw()};img.src=s}
function draw(){const cv=$('#cv');if(!cv||!imgOK)return;const p=S.ph;const [w,h]=paperDims();
const W=640,H=Math.round(W*h/w);cv.width=W;cv.height=H;const x=cv.getContext('2d',{willReadFrequently:true});
const ar=w/h,iw=img.naturalWidth,ih=img.naturalHeight;let sw=iw,sh=iw/ar;if(sh>ih){sh=ih;sw=ih*ar}const sx=(iw-sw)/2,sy=(ih-sh)/2;
const k=1+p.blur*2,t=document.createElement('canvas');t.width=Math.max(8,W/k);t.height=Math.max(8,H/k);const tx=t.getContext('2d');tx.imageSmoothingQuality='high';tx.drawImage(img,sx,sy,sw,sh,0,0,t.width,t.height);
x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.save();if(p.mir){x.translate(W,0);x.scale(-1,1)}x.drawImage(t,0,0,W,H);x.restore();
if(p.mode!='0'){const d=x.getImageData(0,0,W,H),a=d.data,L=new Uint8Array(W*H),hs=new Array(256).fill(0);
for(let i=0;i<W*H;i++){const v=.299*a[i*4]+.587*a[i*4+1]+.114*a[i*4+2]|0;L[i]=v;hs[v]++}
const n=p.mode=='g'?0:+p.mode;let th=[],cols;
if(n){const fr=n==3?[.3,.68]:[.12,.34,.6,.84];let c=0,j=0;for(let v=0;v<256&&j<fr.length;v++){c+=hs[v];if(c/(W*H)>=fr[j]){th.push(v);j++}}
while(th.length<fr.length)th.push(255);
cols=(n==3?['#2e2723','#8f8579','#f1ece2']:['#2e2723','#5f554c','#8f8579','#c3bbaf','#f1ece2']).map(h=>[1,3,5].map(o=>parseInt(h.substr(o,2),16)))}
for(let i=0;i<W*H;i++){let r,g,b;if(!n){r=g=b=L[i]}else{let q=0;while(q<th.length&&L[i]>th[q])q++;[r,g,b]=cols[q]}a[i*4]=r;a[i*4+1]=g;a[i*4+2]=b}x.putImageData(d,0,0)}
const gv=$('#gov'),gr=p.grid;gv.style.backgroundImage='none';gv.style.boxShadow='none';
if(gr!='0'){const cm=gr=='3'?null:+gr;const bw=cm?cm/w*100:33.333,bh=cm?cm/h*100:33.333;gv.style.backgroundImage='linear-gradient(to right,rgba(255,255,255,.85) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.85) 1px,transparent 1px)';gv.style.backgroundSize=`${bw}% ${bh}%`;gv.style.boxShadow='inset 0 0 0 1px rgba(255,255,255,.85)'}
const nm=p.paper=='C'?'Custom':{A6:'A6',A5:'A5',A4:'A4',S:'Square'}[p.paper];
$('#cap').textContent=`${nm} · ${+w.toFixed(1)} × ${+h.toFixed(1)} cm`+(gr=='0'?'':gr=='3'?' · thirds':` · each square is ${gr} cm on your paper`)+' · cropped to paper shape'}
function render(still){let b;switch(S.scr){case'today':b=today();break;case'lib':b=lib();break;case'photo':b=photo();break;default:b=ex()}
const tb=S.scr!='ex';const TB=['today','lib','photo'];const pi=Math.max(0,TB.indexOf(S.scr)),pp=S.prevTab==null?pi:S.prevTab;
$('#app').innerHTML=b+(tb?`<nav class="tabbar glass" style="--p:${pp}"><span class="ind"></span>${[['today','Today'],['lib','Library'],['photo','Photo']].map(t=>`<button data-act="scr" data-i="${t[0]}" aria-current="${S.scr==t[0]}">${t[1]}</button>`).join('')}</nav>`:'');
const sc=$('.scr');if(sc){if(still)sc.classList.add('still');[...sc.children].forEach((el,n)=>el.style.setProperty('--i',n));sc.querySelectorAll('.day').forEach((el,n)=>el.style.setProperty('--j',n))}
if(tb){S.prevTab=pi;requestAnimationFrame(()=>requestAnimationFrame(()=>{const n=$('.tabbar');n&&n.style.setProperty('--p',pi)}))}
if(S.scr=='photo'&&S.ph.src){S.ph.src.startsWith('blob:')?loadSrc(S.ph.src):loadSrc(S.ph.src)}
const pk=$('#peek');if(pk){const dn=()=>{$('#sb').classList.remove('hide')},up=()=>{if(S.hid&&!S.reveal)$('#sb').classList.add('hide')};pk.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(e=>pk.addEventListener(e,up))}}
function stop(){clearInterval(tid);clearInterval(fid);S.run=false;S.hid=false}
function flashOn(){clearInterval(fid);const upd=()=>{const b=$('#sb'),pk=$('#peek');if(b)b.classList.toggle('hide',S.hid&&!S.reveal);if(pk)pk.style.display=S.hid&&!S.reveal?'':'none'};
if(!S.flash||S.reveal){S.hid=false;upd();return}let c=0;S.hid=false;fid=setInterval(()=>{c=(c+1)%13;S.hid=c>=5;upd()},1000)}
function openFig(i,key){stop();S.fig=i;S.lv=0;S.dayKey=key||null;S.tip=false;S.scr='ex';render();flashOn()}
document.addEventListener('pointerdown',e=>{const s=document.createElement('span');s.className='ring';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),1700);const b=e.target.closest('.btn');if(b){b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}},{passive:true});
document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.btn');if(b){const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')}},{passive:true});
document.addEventListener('click',e=>{if(e.target.closest('.btn,.chip,.cat,.day,.tabbar button')&&navigator.vibrate)navigator.vibrate(8);const t=e.target.closest('[data-act]');if(!t||t.tagName=='INPUT')return;const a=t.dataset.act,i=t.dataset.i;
if(a=='scr'){stop();S.scr=i;S.cat=null;render()}
else if(a=='cat'){S.cat=+i<0?null:+i;render()}
else if(a=='open'){openFig(+t.dataset.fig,null)}
else if(a=='day'){const o=+t.dataset.o;if(o>0)return;const d=addD(todayD(),o);openFig(figFor(d),dk(d))}
else if(a=='close'){stop();S.scr='today';render()}
else if(a=='lv'){S.lv=+i;render(true);const im=$('#sb img');im&&im.classList.add('fade');flashOn()}
else if(a=='tm'){stop();S.tm=+i;render(true);flashOn()}
else if(a=='go'){if(S.run){stop();render();return}S.run=true;S.left=S.tm*60;render();tid=setInterval(()=>{S.left--;const v=$('#tmv');if(S.left<=0){stop();render();const v2=$('#tmv');v2&&(v2.textContent='Pens down');return}v&&(v.textContent=fmt(S.left))},1000);flashOn()}
else if(a=='tip'){S.tip=!S.tip;render(true);flashOn()}
else if(a=='done'){done[S.dayKey||dk(todayD())]=true;save('fw.done',done);t.textContent='Drawn. Streak '+streak()}
else if(a=='ph'){S.ph[t.dataset.k]=t.dataset.v;save('fw.ph',{...S.ph,src:null});render(true)}
else if(a=='sample'){S.ph.src='img/figs/s2r3-1.jpg';render()}
});
document.addEventListener('change',e=>{const t=e.target,a=t.dataset.act;
if(a=='flash'){S.flash=t.checked;flashOn()}
if(a=='rev'){S.reveal=t.checked;flashOn()}
if(a=='mir'){S.ph.mir=t.checked;save('fw.ph',{...S.ph,src:null});draw()}
if(a=='file'&&t.files[0]){S.ph.src=URL.createObjectURL(t.files[0]);render()}
if(a=='cw'||a=='ch'){S.ph[a]=+t.value;save('fw.ph',{...S.ph,src:null});draw()}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.act=='blur'){S.ph.blur=+t.value;$('#bl').textContent=S.ph.blur;draw()}
if(t.dataset.act=='cw'||t.dataset.act=='ch'){S.ph[t.dataset.act]=+t.value;draw()}});
(function(){const h=location.hash.slice(1);if(h=='lib')S.scr='lib';else if(h.startsWith('cat')){S.scr='lib';S.cat=+h.slice(3)}else if(h=='photo')S.scr='photo';else if(h=='sample'){S.scr='photo';S.ph.src='img/figs/s2r3-1.jpg'}else if(h=='ex'){S.scr='ex';S.fig=3}})();
render();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
