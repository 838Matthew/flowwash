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
const I={check:'<svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',lock:'<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',brush:'<svg class="i" viewBox="0 0 24 24"><path d="M20 4L10 14M9 15c-2 0-3 1-3 3s-1 2-2 2c3 1 7 0 7-3 0-1-.7-2-2-2z"/></svg>'};
function load(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}
const CV='fw-v5',NFILES=474;
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let done=load('fw.done',{});
const PH0={mode:'3',blur:0,bal:0,mir:false,grid:'2',paper:'A5',ori:'P',cw:15,ch:20,z:1,cx:.5,cy:.5,src:null};
let S={scr:'today',cat:null,fig:0,lv:load('fw.lv',0),seq:[0],pos:0,dir:0,tm:0,left:0,run:false,flash:false,reveal:false,hid:false,tip:false,dayKey:null,cmp:false,pendLv:null,cv:{mode:'side',val:'3',op:.5,z:1,cx:.5,cy:.5},
 ph:Object.assign({},PH0,load('fw.ph',{}),{src:null})};
let tid=null,fid=null,img=new Image(),imgOK=false;
const savePh=()=>save('fw.ph',{...S.ph,src:null});
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const todayD=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const figFor=d=>{const n=Math.round((d-START)/864e5);return PERM(((n%NF)+NF)%NF)};
function streak(){let d=todayD(),n=0;if(!done[dk(d)])d=addD(d,-1);while(done[dk(d)]){n++;d=addD(d,-1)}return n}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const longD=d=>d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const catIdx=c=>F.map((f,i)=>f[3]==c?i:-1).filter(i=>i>=0);

function today(){const t=todayD(),f=F[figFor(t)],st=streak(),cnt=Object.keys(done).length;
const days=[-3,-2,-1,0,1,2,3].map(o=>{const d=addD(t,o),k=dk(d),cls=o==0?'now':o>0?'lock':done[k]?'done':'';
return `<button class="day ${cls}" ${o>0?'disabled':''} data-act="day" data-o="${o}" aria-label="${DN[d.getDay()]} ${d.getDate()}${o>0?', locked':''}">${DN[d.getDay()]}<b>${d.getDate()}</b>${o>0?I.lock:''}</button>`}).join('');
const B=[['First study',cnt>=1],['Three in a row',st>=3],['Ten drawings',cnt>=10],['Seven days',st>=7]].map(b=>`<div class="badge ${b[1]?'':'off'}">${b[1]?I.brush:I.lock}${b[0]}</div>`).join('');
return `<div class="scr today"><div class="thead"><div class="eyebrow">${longD(t)}</div><h1 class="big">Today's study</h1><p class="note" style="margin:0">One exercise a day. Yesterday is open, tomorrow is not.</p></div>
<div class="hero glass"><img class="sheet" src="img/figs/${f[0]}-1.jpg" alt="${f[1]}"><div class="herobar"><div><h3>${f[1]}</h3><span class="note">${f[2]} · ${CATS[f[3]][0]}</span></div><button class="btn" data-act="day" data-o="0">${done[dk(t)]?'Again':'Begin'}</button></div></div>
<div class="trest"><div class="days">${days}</div><div class="eyebrow" style="margin-bottom:8px">Streak ${st} ${st==1?'day':'days'} · Badges</div><div class="badges">${B}</div>
<div class="glass more"><div><h3>Want more?</h3><span class="note">Flick through the whole library, one after another.</span></div><button class="btn ghost" data-act="pall">Practise freely</button></div></div></div>`}

function lib(){if(S.cat==null)return `<div class="scr"><h1 class="big">Library</h1><p class="note" style="margin:0">${NF} exercises, each at four levels.</p>
<div class="row" style="margin-top:14px"><button class="btn" data-act="pall">Practise everything, shuffled</button></div>
<div class="lib cats">${CATS.map((c,i)=>{const f0=F.find(f=>f[3]==i);return `<button class="cat" data-act="cat" data-i="${i}"><img class="sheet" src="img/figs/${f0[0]}-2.jpg" alt="" loading="lazy"><h3>${c[0]}</h3><span>${c[2].length} exercises</span></button>`}).join('')}</div>
${myList().length?`<h2 class="sub">Your paintings</h2><div class="mine">${myList().map(([id,m])=>`<button class="cat" data-act="cmpopen" data-fig="${F.findIndex(f=>f[0]==id)}"><img class="sheet" data-my="${id}" alt=""><h3 style="font-size:18px;margin-top:8px">${(F.find(f=>f[0]==id)||[,''])[1]}</h3><span>${LV[m.lv]} · ${m.d.slice(8)}/${m.d.slice(5,7)}${m.r!=null?' · '+['easy','right','hard'][m.r]:''}</span></button>`).join('')}</div>`:''}
<p class="note offl" id="offl">Checking offline storage…</p></div>`;
const c=CATS[S.cat];return `<div class="scr"><button class="back" data-act="cat" data-i="-1">‹ Library</button><h1 class="big">${c[0]}</h1><p class="note" style="margin:0 0 14px">${c[1]}. ${c[2].length} exercises.</p>
<div class="row"><button class="btn" data-act="pcat" data-s="0">Practise all ${c[2].length} in order</button><button class="btn ghost" data-act="pcat" data-s="1">Shuffle</button></div>
<div class="lib figs">${F.map((f,i)=>f[3]==S.cat?`<button class="cat" data-act="open" data-fig="${i}"><img class="sheet" src="img/figs/${f[0]}-2.jpg" alt="${f[1]}" loading="lazy"><h3 style="font-size:19px;margin-top:8px">${f[1]}</h3><span>${f[2]}</span></button>`:'').join('')}</div></div>`}

function ex(){const f=F[S.fig],lv=S.lv,n=S.seq.length,nav=n>1,sl=S.dir>0?'slideL':S.dir<0?'slideR':'';S.dir=0;
return `<div class="scr exs"><div class="exhead"><button class="back" data-act="close">‹ Close</button>${nav?`<span class="count">${S.pos+1} of ${n}</span>`:''}</div>
<div class="ex"><div class="exL"><div class="stagebox ${S.hid&&!S.reveal?'hide':''}" id="sb"><img class="sheet ${sl}" src="img/figs/${f[0]}-${lv+1}.jpg" alt="${f[1]}, ${LV[lv]}" draggable="false"></div>
${nav?`<div class="nav"><button class="btn ghost" data-act="prev" aria-label="Previous drawing">‹ Previous</button><button class="btn" data-act="next" aria-label="Next drawing">Next ›</button></div>`:''}
<button class="btn ghost" id="peek" style="margin-top:10px;width:100%;${S.hid&&!S.reveal?'':'display:none'}">Hold to peek</button></div>
<div class="exR"><h1 class="big exT">${f[1]}</h1><p class="note" style="margin:0 0 14px">${f[2]} · ${CATS[f[3]][0]}</p>
<div class="row lvrow">${LV.map((l,i)=>`<button class="chip" aria-pressed="${lv==i}" data-act="lv" data-i="${i}">${l}</button>`).join('')}</div>
<p class="note" style="margin:8px 0 14px"><b>${LV[lv]}.</b> ${LD[lv]}</p>
<div class="glass" style="padding:16px"><div class="eyebrow">Timer</div><div class="timer" id="tmv">${S.tm?fmt(S.run?S.left:S.tm*60):'Off'}</div>
<div class="row" style="margin:10px 0">${[0,2,5,10].map(m=>`<button class="chip" aria-pressed="${S.tm==m}" data-act="tm" data-i="${m}">${m?m+' min':'Off'}</button>`).join('')}</div>
${S.tm?`<button class="btn" data-act="go">${S.run?'Stop':'Start'}</button>`:''}
<div class="sw"><span>Flash and hide<br><span class="note">Shows 5s, hides 8s. Stops you tracing.</span></span><input type="checkbox" data-act="flash" ${S.flash?'checked':''} aria-label="Flash and hide"></div>
<div class="sw"><span>Always reveal<br><span class="note">Keep it visible, no hiding.</span></span><input type="checkbox" data-act="rev" ${S.reveal?'checked':''} aria-label="Always reveal"></div></div>
<button class="chip" style="width:100%;margin:12px 0 0;text-align:left" data-act="tip">Tape and hatching tips ${S.tip?'−':'+'}</button>
${S.tip?`<div class="glass tip" style="margin-top:8px">Tape a 1 cm border on your sheet for a clean white edge.<br>Hatch the shadow side at about 45 degrees, lines 2 mm apart. Light comes from the upper left.<br>Wash the pale colour first, the darker shadow second.</div>`:''}
<button class="btn" style="width:100%;margin-top:12px" data-act="done">${done[S.dayKey||dk(todayD())]?'Drawn. Mark again':'Mark as drawn'}</button>
<div class="rate"><div class="eyebrow">How did it feel?</div><div class="row" style="margin-top:6px">${['Easy','About right','Hard'].map((l,i)=>`<button class="chip" data-act="rate" data-i="${i}" aria-pressed="${rated(f[0])==i}">${l}</button>`).join('')}</div><p class="note" id="rmsg" style="margin:6px 0 0">${S.pendLv!=null?pendMsg():'Easy moves you looser next time. Hard steps you back.'}</p></div>
<label class="btn ghost" style="display:block;text-align:center;margin-top:12px;cursor:pointer">Compare with my painting<input type="file" accept="image/*" data-act="mine" style="display:none"></label>
${MY[f[0]]?`<button class="chip" style="width:100%;margin-top:8px" data-act="cmpopen" data-fig="${S.fig}">See my last one, ${MY[f[0]].d.slice(8)}/${MY[f[0]].d.slice(5,7)}</button>`:''}</div></div></div>`}

/* ---------- Photo tool ---------- */
const PS={A6:[10.5,14.8],A5:[14.8,21],A4:[21,29.7],S:[20,20]};
function paperDims(){const p=S.ph;let w,h;if(p.paper=='C'){w=+p.cw||10;h=+p.ch||10}else{[w,h]=PS[p.paper];if(p.paper!='S'&&p.ori=='L')[w,h]=[h,w]}return[Math.max(1,w),Math.max(1,h)]}
function photo(){const p=S.ph;const g=(l,k)=>`<button class="chip" aria-pressed="${p[k]==l[0]}" data-act="ph" data-k="${k}" data-v="${l[0]}">${l[1]}</button>`;const vm='235'.includes(p.mode);
return `<div class="scr phs"><h1 class="big">Photo tool</h1><p class="note" style="margin:0">Load a reference, see it simply, crop it and grid it for your paper.</p>
<div class="ex"><div class="exL">${p.src?`<div class="canvwrap"><canvas id="cv"></canvas><div class="gridov" id="gov"></div></div>
<div class="row" style="align-items:center;margin-top:4px"><button class="btn ghost" id="cmp">Hold to see original</button><button class="chip" data-act="rcrop">Reset crop</button></div>
<div class="eyebrow" style="margin-top:12px">Zoom: <span id="zv">${p.z.toFixed(1)}</span>×. Drag the photo to move it, pinch to zoom.</div><input type="range" min="1" max="5" step="0.05" value="${p.z}" data-act="zoom" class="rng">
<p class="note" id="cap"></p>`:`<div class="empty">No photo yet<label class="btn" style="cursor:pointer">Choose a photo<input type="file" accept="image/*" data-act="file" style="display:none"></label><button class="btn ghost" data-act="sample">Try a sample</button></div>`}</div>
<div class="exR">${p.src?`<label class="btn ghost" style="display:inline-block;margin-bottom:12px;cursor:pointer">Change photo<input type="file" accept="image/*" data-act="file" style="display:none"></label>`:''}
<div class="eyebrow">Values</div><div class="row" style="margin:6px 0 8px">${[['0','Original'],['g','Greyscale'],['2','Big shapes'],['3','3 values'],['5','5 values']].map(l=>g(l,'mode')).join('')}</div>
${vm?`<div class="eyebrow">Balance: <span id="bv">${p.bal>0?'+':''}${p.bal}</span> <span class="note" style="text-transform:none;letter-spacing:0">(left = more light, right = more dark)</span></div><input type="range" min="-20" max="20" step="1" value="${p.bal}" data-act="bal" class="rng">`:''}
<p class="note" style="margin:0 0 12px">Values are measured as true lightness (L*), the way your eye sees it, not by brightness alone.</p>
<div class="eyebrow">Paper</div><div class="row" style="margin:6px 0 8px">${[['A6','A6'],['A5','A5'],['A4','A4'],['S','20 cm square'],['C','Custom']].map(l=>g(l,'paper')).join('')}</div>
${p.paper=='C'?`<div class="row" style="margin-bottom:8px;align-items:center"><input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.cw}" data-act="cw" aria-label="Width in cm"> × <input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.ch}" data-act="ch" aria-label="Height in cm"> cm</div>`:p.paper!='S'?`<div class="row" style="margin-bottom:8px">${[['P','Portrait'],['L','Landscape']].map(l=>g(l,'ori')).join('')}</div>`:''}
<div class="eyebrow">Grid</div><div class="row" style="margin:6px 0 12px">${[['0','Off'],['3','Thirds'],['2','2 cm'],['1','1 cm']].map(l=>g(l,'grid')).join('')}</div>
<div class="eyebrow">Soften, to lose detail: <span id="bl">${p.blur}</span></div><input type="range" min="0" max="10" step="0.5" value="${p.blur}" data-act="blur" class="rng">
<div class="sw"><span>Mirror</span><input type="checkbox" data-act="mir" ${p.mir?'checked':''} aria-label="Mirror"></div></div></div></div>`}
function loadSrc(s){imgOK=false;img.onload=()=>{imgOK=true;draw()};img.src=s}
/* sRGB -> L* lookup, and L* -> sRGB grey */
const LIN=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;LIN[i]=c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}
const Lstar=Y=>Y>.008856?116*Math.cbrt(Y)-16:903.3*Y;
const greyOf=L=>{const Y=L>8?Math.pow((L+16)/116,3):L/903.3;const c=Y<=.0031308?12.92*Y:1.055*Math.pow(Y,1/2.4)-.055;return Math.round(Math.max(0,Math.min(1,c))*255)};
const GREY=new Uint8Array(1001);for(let i=0;i<=1000;i++)GREY[i]=greyOf(i/10);
function boxes(s){const n=3,wI=Math.floor(Math.sqrt(12*s*s/n+1));let wl=wI%2?wI:wI-1;const wu=wl+2,m=Math.round((12*s*s-n*wl*wl-4*n*wl-3*n)/(-4*wl-4));return[0,1,2].map(i=>((i<m?wl:wu)-1)/2)}
function boxH(a,b,w,h,r){const iar=1/(r+r+1);for(let i=0;i<h;i++){let ti=i*w,li=ti,ri=ti+r;const fv=a[ti],lv=a[ti+w-1];let v=(r+1)*fv;for(let j=0;j<r;j++)v+=a[ti+j];
for(let j=0;j<=r;j++){v+=a[ri++]-fv;b[ti++]=v*iar}for(let j=r+1;j<w-r;j++){v+=a[ri++]-a[li++];b[ti++]=v*iar}for(let j=w-r;j<w;j++){v+=lv-a[li++];b[ti++]=v*iar}}}
function boxV(a,b,w,h,r){const iar=1/(r+r+1);for(let i=0;i<w;i++){let ti=i,li=ti,ri=ti+r*w;const fv=a[ti],lv=a[ti+w*(h-1)];let v=(r+1)*fv;for(let j=0;j<r;j++)v+=a[ti+j*w];
for(let j=0;j<=r;j++){v+=a[ri]-fv;b[ti]=v*iar;ri+=w;ti+=w}for(let j=r+1;j<h-r;j++){v+=a[ri]-a[li];b[ti]=v*iar;li+=w;ri+=w;ti+=w}for(let j=h-r;j<h;j++){v+=lv-a[li];b[ti]=v*iar;li+=w;ti+=w}}}
function gauss(ch,w,h,s){if(s<.5)return ch;const t=new Float32Array(ch.length),rm=Math.floor((Math.min(w,h)-2)/2);for(const r0 of boxes(s)){const r=Math.min(rm,Math.max(0,Math.round(r0)));if(!r)continue;boxH(ch,t,w,h,r);boxV(t,ch,w,h,r)}return ch}
function procCtx(x,W,H,mode,sig,bal){const vm='235'.includes(mode)&&mode!='';if(mode=='0'&&sig<.5)return;const d=x.getImageData(0,0,W,H),a=d.data,N=W*H;
if(mode=='0'){for(let c=0;c<3;c++){const ch=new Float32Array(N);for(let i=0;i<N;i++)ch[i]=a[i*4+c];gauss(ch,W,H,sig);for(let i=0;i<N;i++)a[i*4+c]=ch[i]}}
else{const L=new Float32Array(N);for(let i=0;i<N;i++){const j=i*4;L[i]=Lstar(.2126*LIN[a[j]]+.7152*LIN[a[j+1]]+.0722*LIN[a[j+2]])}gauss(L,W,H,sig);
let th=[],cols=null;if(vm){const n=+mode,b=+bal||0;th=(n==2?[50]:n==3?[33.3,66.7]:[20,40,60,80]).map(t=>t+b);cols=(n==2?[20,96]:n==3?[20,58,96]:[15,35,55,75,96]).map(l=>GREY[Math.round(l*10)])}
for(let i=0;i<N;i++){let g;if(!vm)g=GREY[Math.max(0,Math.min(1000,Math.round(L[i]*10)))];else{let q=0;while(q<th.length&&L[i]>th[q])q++;g=cols[q]}const j=i*4;a[j]=a[j+1]=a[j+2]=g}}
x.putImageData(d,0,0)}
let drawQ=0;const drawSoon=fast=>{cancelAnimationFrame(drawQ);drawQ=requestAnimationFrame(()=>draw(fast))};
function srcRect(){const p=S.ph,[w,h]=paperDims(),ar=w/h,iw=img.naturalWidth,ih=img.naturalHeight;let sw=iw,sh=iw/ar;if(sh>ih){sh=ih;sw=ih*ar}sw/=p.z;sh/=p.z;
let sx=p.cx*iw-sw/2,sy=p.cy*ih-sh/2;sx=Math.max(0,Math.min(iw-sw,sx));sy=Math.max(0,Math.min(ih-sh,sy));p.cx=(sx+sw/2)/iw;p.cy=(sy+sh/2)/ih;return[sx,sy,sw,sh]}
function draw(fast){const cv=$('#cv');if(!cv||!imgOK)return;const p=S.ph;const [w,h]=paperDims(),ar=w/h,LONG=fast?560:1100;
const W=ar>=1?LONG:Math.round(LONG*ar),H=ar>=1?Math.round(LONG/ar):LONG;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
const x=cv.getContext('2d',{willReadFrequently:true});const [sx,sy,sw,sh]=srcRect();
x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.save();if(p.mir){x.translate(W,0);x.scale(-1,1)}x.drawImage(img,sx,sy,sw,sh,0,0,W,H);x.restore();
const sc=Math.max(W,H)/1000,vm='235'.includes(p.mode);let sig=p.blur*3*sc;if(vm)sig=Math.max(sig,1.6*sc);
if(!S.cmp)procCtx(x,W,H,p.mode,sig,p.bal);
const gv=$('#gov'),gr=p.grid;gv.style.backgroundImage='none';gv.style.boxShadow='none';
if(gr!='0'){const cm=gr=='3'?null:+gr;const bw=cm?cm/w*100:33.333,bh=cm?cm/h*100:33.333;gv.style.backgroundImage='linear-gradient(to right,rgba(255,255,255,.85) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.85) 1px,transparent 1px)';gv.style.backgroundSize=`${bw}% ${bh}%`;gv.style.boxShadow='inset 0 0 0 1px rgba(255,255,255,.85)'}
const nm=p.paper=='C'?'Custom':{A6:'A6',A5:'A5',A4:'A4',S:'Square'}[p.paper];const zv=$('#zv');zv&&(zv.textContent=p.z.toFixed(1));
$('#cap').textContent=`${nm} · ${+w.toFixed(1)} × ${+h.toFixed(1)} cm`+(gr=='0'?'':gr=='3'?' · thirds':` · each square is ${gr} cm on your paper`)}
function wirePhoto(){const cv=$('#cv');if(!cv)return;const pts=new Map();let d0=0,z0=1;
const dist=()=>{const v=[...pts.values()];return Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y)};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size==2){d0=dist();z0=S.ph.z}});
cv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o||!imgOK)return;const p=S.ph,r=cv.getBoundingClientRect();
if(pts.size==1){const [,,sw,sh]=srcRect();let dx=(e.clientX-o.x)/r.width*sw,dy=(e.clientY-o.y)/r.height*sh;if(p.mir)dx=-dx;p.cx-=dx/img.naturalWidth;p.cy-=dy/img.naturalHeight}
o.x=e.clientX;o.y=e.clientY;if(pts.size==2){const dd=dist();if(d0>0)p.z=Math.max(1,Math.min(5,z0*dd/d0))}const zr=$('[data-act=zoom]');zr&&(zr.value=p.z);drawSoon(true)});
const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size==1){d0=0}if(!pts.size){savePh();drawSoon(false)}};
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,up));
cv.addEventListener('wheel',e=>{e.preventDefault();S.ph.z=Math.max(1,Math.min(5,S.ph.z*Math.exp(-e.deltaY/400)));const zr=$('[data-act=zoom]');zr&&(zr.value=S.ph.z);drawSoon(false);savePh()},{passive:false});
const cb=$('#cmp');if(cb){const on=()=>{S.cmp=true;draw()},off=()=>{if(S.cmp){S.cmp=false;draw()}};cb.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(t=>cb.addEventListener(t,off))}}


/* ---------- Your paintings, rating and Compare ---------- */
let MY=load('fw.my',{}),RATE=load('fw.rate',{});
const myList=()=>Object.entries(MY).filter(([id])=>F.some(f=>f[0]==id)).sort((a,b)=>b[1].t-a[1].t);
const rated=id=>RATE[id]&&RATE[id].d==dk(todayD())?RATE[id].r:-1;
const pendMsg=()=>S.pendLv>S.lv?`Nice. The next drawing moves looser, to ${LV[S.pendLv]}.`:S.pendLv<S.lv?`The next drawing steps back to ${LV[S.pendLv]}. That's how it sticks.`:`Staying at ${LV[S.lv]}. Keep going.`;
const IDB=(()=>{let p;const db=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('fw',1);r.onupgradeneeded=()=>r.result.createObjectStore('my');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const run=(m,f)=>db().then(d=>new Promise(res=>{const t=d.transaction('my',m),q=f(t.objectStore('my'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>res(null)})).catch(()=>null);
return{get:k=>run('readonly',s=>s.get(k)),set:(k,v)=>run('readwrite',s=>s.put(v,k))}})();
function applyPend(){if(S.pendLv!=null){S.lv=S.pendLv;save('fw.lv',S.lv);S.pendLv=null}}
let myImg=new Image(),myOK=false,refImg=new Image();
function rectFor(im,ar,v){const iw=im.naturalWidth,ih=im.naturalHeight;let sw=iw,sh=iw/ar;if(sh>ih){sh=ih;sw=ih*ar}sw/=v.z;sh/=v.z;let sx=v.cx*iw-sw/2,sy=v.cy*ih-sh/2;sx=Math.max(0,Math.min(iw-sw,sx));sy=Math.max(0,Math.min(ih-sh,sy));v.cx=(sx+sw/2)/iw;v.cy=(sy+sh/2)/ih;return[sx,sy,sw,sh]}
function cmp(){const f=F[S.fig],c=S.cv;const t=(k,v,l)=>`<button class="chip" aria-pressed="${c[k]==v}" data-act="cv" data-k="${k}" data-v="${v}">${l}</button>`;
return `<div class="scr cmps"><div class="exhead"><button class="back" data-act="cmpclose">‹ Back to the drawing</button><span class="count">${f[1]} · ${LV[S.lv]}</span></div>
<h1 class="big">Compare</h1><p class="note" style="margin:0 0 12px">Drag and pinch your photo to line it up with the reference.</p>
<div class="row" style="margin-bottom:12px">${t('mode','side','Side by side')}${t('mode','over','Overlay')}<span style="width:10px"></span>${t('val','0','Colour')}${t('val','3','3 values')}${t('val','2','Big shapes')}</div>
${c.mode=='side'?`<div class="pair"><figure><canvas id="cr" width="800" height="600"></canvas><figcaption>Reference</figcaption></figure><figure><canvas id="cm" width="800" height="600" class="pan"></canvas><figcaption>Yours</figcaption></figure></div>`
:`<div class="pair one"><figure><canvas id="co" width="1000" height="750" class="pan"></canvas><figcaption>Reference with yours on top</figcaption></figure></div><div class="eyebrow" style="margin-top:8px">Yours: <span id="opv">${Math.round(c.op*100)}</span>%</div><input type="range" class="rng" min="0" max="1" step="0.01" value="${c.op}" data-act="op">`}
<div class="glass tip" style="margin-top:14px"><b>Squint and check, in this order.</b><br>1. Are your darkest darks in the same places?<br>2. Did you keep the whites of the paper?<br>3. Is the biggest shape the right size and angle?<br>Pick just one thing to change next time.</div>
<div class="row" style="margin-top:12px"><label class="btn ghost" style="cursor:pointer">Retake photo<input type="file" accept="image/*" data-act="mine" style="display:none"></label><button class="chip" data-act="cvreset">Reset position</button></div></div>`}
function drawCmp(fast){if(!myOK)return;const c=S.cv,sig=c.val=='0'?0:1.4;
const paint=(cv,im,v,alpha)=>{const x=cv.getContext('2d',{willReadFrequently:true});const r=v?rectFor(im,cv.width/cv.height,v):[0,0,im.naturalWidth,im.naturalHeight];x.globalAlpha=alpha==null?1:alpha;x.imageSmoothingQuality='high';x.drawImage(im,...r,0,0,cv.width,cv.height);x.globalAlpha=1;return x};
if(c.mode=='side'){const a=$('#cr'),b=$('#cm');if(!a||!b)return;if(refImg.complete&&refImg.naturalWidth){const x=paint(a,refImg,null);procCtx(x,a.width,a.height,c.val,sig,0)}const y=paint(b,myImg,c);procCtx(y,b.width,b.height,c.val,sig,0)}
else{const o=$('#co');if(!o)return;const x=o.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);if(refImg.naturalWidth)paint(o,refImg,null);paint(o,myImg,c,c.op);procCtx(x,o.width,o.height,c.val,sig,0)}}
let cmpQ=0;const cmpSoon=()=>{cancelAnimationFrame(cmpQ);cmpQ=requestAnimationFrame(()=>drawCmp())};
function panZoom(cv,v,im,onMove,onEnd){const pts=new Map();let d0=0,z0=1;const dist=()=>{const q=[...pts.values()];return Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y)};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size==2){d0=dist();z0=v.z}});
cv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o||!im.naturalWidth)return;const r=cv.getBoundingClientRect();
if(pts.size==1){const [,,sw,sh]=rectFor(im,cv.width/cv.height,v);v.cx-=(e.clientX-o.x)/r.width*sw/im.naturalWidth;v.cy-=(e.clientY-o.y)/r.height*sh/im.naturalHeight}
o.x=e.clientX;o.y=e.clientY;if(pts.size==2&&d0>0)v.z=Math.max(1,Math.min(5,z0*dist()/d0));onMove()});
const up=e=>{if(!pts.delete(e.pointerId))return;d0=0;if(pts.size==2){d0=dist();z0=v.z}if(!pts.size)onEnd&&onEnd()};['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,up));
cv.addEventListener('wheel',e=>{e.preventDefault();v.z=Math.max(1,Math.min(5,v.z*Math.exp(-e.deltaY/400)));onMove();onEnd&&onEnd()},{passive:false})}
function wireCmp(){const f=F[S.fig];refImg.onload=()=>drawCmp();refImg.src=`img/figs/${f[0]}-${S.lv+1}.jpg`;const cv=$('#cm')||$('#co');if(cv)panZoom(cv,S.cv,myImg,cmpSoon,()=>{MY[f[0]]&&(MY[f[0]].v={z:S.cv.z,cx:S.cv.cx,cy:S.cv.cy},save('fw.my',MY))});drawCmp()}
function openMine(fi,blob,fresh){const f=F[fi];S.fig=fi;if(!S.seq.includes(fi)){S.seq=[fi];S.pos=0}const url=URL.createObjectURL(blob);myOK=false;
const m=MY[f[0]];Object.assign(S.cv,{z:1,cx:.5,cy:.5},!fresh&&m&&m.v?m.v:{});if(!fresh&&m)S.lv=m.lv;
myImg.onload=()=>{myOK=true;drawCmp()};myImg.src=url;stop();S.scr='cmp';render()}
function addMine(file){const f=F[S.fig],u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
c.toBlob(b=>{if(!b)return;IDB.set(f[0],b);MY[f[0]]={d:dk(todayD()),t:Date.now(),lv:S.lv,r:RATE[f[0]]?RATE[f[0]].r:null};save('fw.my',MY);openMine(S.fig,b,true)},'image/jpeg',.82)};im.src=u}
function fillMine(){document.querySelectorAll('img[data-my]').forEach(el=>IDB.get(el.dataset.my).then(b=>{if(b)el.src=URL.createObjectURL(b)}))}

/* ---------- Offline status and updates ---------- */
async function offline(){const el=$('#offl');if(!el)return;if(!('caches' in window)||!navigator.serviceWorker){el.textContent='This browser cannot save Flowwash for offline use.';return}
try{const c=await caches.open(CV),n=(await c.keys()).length;const e2=$('#offl');if(!e2)return;
if(n>=NFILES){e2.innerHTML=`${I.check}Saved for offline: all ${NFILES} files. Works with no signal.`;e2.classList.add('ok')}else{e2.textContent=`Saving for offline: ${n} of ${NFILES} files. Keep the app open on Wi-Fi.`;setTimeout(offline,2500)}}catch(err){el.textContent='Could not check offline storage.'}}
function toast(msg,fn){let t=$('.toast');if(t)t.remove();t=document.createElement('button');t.className='toast glass';t.textContent=msg;t.onclick=()=>{t.remove();fn&&fn()};document.body.appendChild(t)}

function render(still){let b;switch(S.scr){case'today':b=today();break;case'lib':b=lib();break;case'photo':b=photo();break;case'cmp':b=cmp();break;default:b=ex()}
const tb=S.scr!='ex'&&S.scr!='cmp';const TB=['today','lib','photo'];const pi=Math.max(0,TB.indexOf(S.scr)),pp=S.prevTab==null?pi:S.prevTab;
$('#app').innerHTML=b+(tb?`<nav class="tabbar glass" style="--p:${pp}"><span class="ind"></span>${[['today','Today'],['lib','Library'],['photo','Photo']].map(t=>`<button data-act="scr" data-i="${t[0]}" aria-current="${S.scr==t[0]}">${t[1]}</button>`).join('')}</nav>`:'');
const sc=$('.scr');if(sc){if(still)sc.classList.add('still');[...sc.children].forEach((el,n)=>el.style.setProperty('--i',n));sc.querySelectorAll('.day').forEach((el,n)=>el.style.setProperty('--j',n))}
if(tb){S.prevTab=pi;requestAnimationFrame(()=>requestAnimationFrame(()=>{const n=$('.tabbar');n&&n.style.setProperty('--p',pi)}))}
if(S.scr=='photo'&&S.ph.src){wirePhoto();if(img.src&&imgOK&&img.src.endsWith(S.ph.src.replace(/^\.?\//,'')))draw();else loadSrc(S.ph.src)}
if(S.scr=='lib'&&S.cat==null){offline();fillMine()}
if(S.scr=='cmp')wireCmp();
if(S.scr=='ex'){const nx=S.seq[(S.pos+1)%S.seq.length];if(S.seq.length>1){const pre=new Image();pre.src=`img/figs/${F[nx][0]}-${S.lv+1}.jpg`}wireSwipe()}
const pk=$('#peek');if(pk){const dn=()=>{$('#sb').classList.remove('hide')},up=()=>{if(S.hid&&!S.reveal)$('#sb').classList.add('hide')};pk.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(e=>pk.addEventListener(e,up))}}
function wireSwipe(){const sb=$('#sb');if(!sb||S.seq.length<2)return;let x0=null,y0=0;
sb.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
sb.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)step(dx<0?1:-1)});
sb.addEventListener('pointercancel',()=>{x0=null})}
function stop(){clearInterval(tid);clearInterval(fid);S.run=false;S.hid=false}
function flashOn(){clearInterval(fid);const upd=()=>{const b=$('#sb'),pk=$('#peek');if(b)b.classList.toggle('hide',S.hid&&!S.reveal);if(pk)pk.style.display=S.hid&&!S.reveal?'':'none'};
if(!S.flash||S.reveal){S.hid=false;upd();return}let c=0;S.hid=false;fid=setInterval(()=>{c=(c+1)%13;S.hid=c>=5;upd()},1000)}
function practise(seq,pos,key){stop();applyPend();S.seq=seq;S.pos=pos||0;S.fig=seq[S.pos];S.dayKey=key||null;S.tip=false;S.from=S.scr;S.scr='ex';render();flashOn()}
function step(d){const n=S.seq.length;if(n<2)return;stop();applyPend();S.pos=(S.pos+d+n)%n;S.fig=S.seq[S.pos];S.dir=d;render(true);flashOn()}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(b){b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}},{passive:true});
document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.btn');if(b){const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')}},{passive:true});
document.addEventListener('keydown',e=>{if(S.scr=='cmp'&&e.key=='Escape'){S.scr='ex';render();return}if(S.scr!='ex'||e.target.tagName=='INPUT')return;if(e.key=='ArrowRight')step(1);else if(e.key=='ArrowLeft')step(-1);else if(e.key=='Escape'){stop();S.scr=S.from||'today';render()}});
document.addEventListener('click',e=>{if(e.target.closest('.btn,.chip,.cat,.day,.tabbar button')&&navigator.vibrate)navigator.vibrate(8);const t=e.target.closest('[data-act]');if(!t||t.tagName=='INPUT')return;const a=t.dataset.act,i=t.dataset.i;
if(a=='scr'){stop();S.scr=i;S.cat=null;render()}
else if(a=='cat'){S.cat=+i<0?null:+i;render()}
else if(a=='open'){const fi=+t.dataset.fig,seq=catIdx(F[fi][3]);practise(seq,seq.indexOf(fi))}
else if(a=='pcat'){const seq=catIdx(S.cat);practise(t.dataset.s=='1'?shuffle(seq):seq,0)}
else if(a=='pall'){practise(shuffle(F.map((f,i)=>i)),0)}
else if(a=='day'){const o=+t.dataset.o;if(o>0)return;const d=addD(todayD(),o);practise([figFor(d)],0,dk(d))}
else if(a=='close'){stop();S.scr=S.from||'today';render()}
else if(a=='next')step(1);
else if(a=='rate'){const f=F[S.fig],r=+i;RATE[f[0]]={r,lv:S.lv,d:dk(todayD())};save('fw.rate',RATE);if(MY[f[0]]&&MY[f[0]].d==dk(todayD())){MY[f[0]].r=r;save('fw.my',MY)}S.pendLv=r==0?Math.min(3,S.lv+1):r==2?Math.max(0,S.lv-1):S.lv;document.querySelectorAll('[data-act=rate]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==i));$('#rmsg').textContent=pendMsg()}
else if(a=='cmpopen'){const fi=+t.dataset.fig;IDB.get(F[fi][0]).then(b=>{if(b){if(S.scr!='ex')S.from=S.scr;openMine(fi,b,false)}else toast('That photo is no longer saved on this device.')})}
else if(a=='cmpclose'){S.scr='ex';render();flashOn()}
else if(a=='cv'){S.cv[t.dataset.k]=t.dataset.v;render(true)}
else if(a=='cvreset'){Object.assign(S.cv,{z:1,cx:.5,cy:.5});drawCmp()}
else if(a=='prev')step(-1);
else if(a=='lv'){S.lv=+i;save('fw.lv',S.lv);render(true);const im=$('#sb img');im&&im.classList.add('fade');flashOn()}
else if(a=='tm'){stop();S.tm=+i;render(true);flashOn()}
else if(a=='go'){if(S.run){stop();render(true);return}S.run=true;S.left=S.tm*60;render(true);tid=setInterval(()=>{S.left--;const v=$('#tmv');if(S.left<=0){stop();render(true);const v2=$('#tmv');v2&&(v2.textContent='Pens down');return}v&&(v.textContent=fmt(S.left))},1000);flashOn()}
else if(a=='tip'){S.tip=!S.tip;render(true);flashOn()}
else if(a=='done'){done[S.dayKey||dk(todayD())]=true;save('fw.done',done);t.textContent='Drawn. Streak '+streak()}
else if(a=='ph'){S.ph[t.dataset.k]=t.dataset.v;savePh();render(true)}
else if(a=='rcrop'){Object.assign(S.ph,{z:1,cx:.5,cy:.5});savePh();const zr=$('[data-act=zoom]');zr&&(zr.value=1);draw()}
else if(a=='sample'){S.ph.src='img/figs/s2r3-1.jpg';Object.assign(S.ph,{z:1,cx:.5,cy:.5});render()}
});
document.addEventListener('change',e=>{const t=e.target,a=t.dataset.act;
if(a=='flash'){S.flash=t.checked;flashOn()}
if(a=='rev'){S.reveal=t.checked;flashOn()}
if(a=='mir'){S.ph.mir=t.checked;savePh();draw()}
if(a=='file'&&t.files[0]){S.ph.src=URL.createObjectURL(t.files[0]);Object.assign(S.ph,{z:1,cx:.5,cy:.5});render()}
if(a=='cw'||a=='ch'||a=='blur'||a=='bal'||a=='zoom'){savePh();draw()}
if(a=='mine'&&t.files[0])addMine(t.files[0]);});
document.addEventListener('input',e=>{const t=e.target,a=t.dataset.act;
if(a=='blur'){S.ph.blur=+t.value;$('#bl').textContent=S.ph.blur;drawSoon(true)}
if(a=='bal'){S.ph.bal=+t.value;$('#bv').textContent=(S.ph.bal>0?'+':'')+S.ph.bal;drawSoon(true)}
if(a=='zoom'){S.ph.z=+t.value;drawSoon(true)}
if(a=='op'){S.cv.op=+t.value;$('#opv').textContent=Math.round(S.cv.op*100);cmpSoon()}
if(a=='cw'||a=='ch'){S.ph[a]=+t.value;drawSoon(true)}});
(function(){const h=location.hash.slice(1);if(h=='lib')S.scr='lib';else if(h.startsWith('cat')){S.scr='lib';S.cat=+h.slice(3)}else if(h=='photo')S.scr='photo';else if(h=='sample'){S.scr='photo';S.ph.src='img/figs/s2r3-1.jpg'}else if(h=='ex'){S.scr='ex';S.seq=catIdx(0);S.pos=3;S.fig=S.seq[3]}})();
render();
if('serviceWorker' in navigator){let had=!!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('A new version of Flowwash is ready. Tap to update.',()=>location.reload());had=true;offline()});
addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(r=>{r.update&&r.update()}).catch(()=>{}))}
