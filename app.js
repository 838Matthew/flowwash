'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* ---------- Data ---------- */
const CATS=FW.cats,F=FW.items,NF=F.length,CID=CATS.map(c=>c[0]);
const IMG=(f,lv)=>f[4]?`img/d/${f[0]}-${lv+1}.webp`:`img/figs/${f[0]}-${lv+1}.jpg`;
const TH=f=>`img/t/${f[0]}.webp`;
const gcd=(a,b)=>b?gcd(b,a%b):a;const MULT=(()=>{let m=Math.round(NF*.618)|1;while(gcd(m,NF)!=1)m+=2;return m})();
const PERM=i=>(i*MULT)%NF;
const LV=['Study','Sketch','Gesture','Spark'];
const LD=['Features, hatching, three or four washes.','No face. Light and shadow carry it.','Broken outline, a few structure lines, two washes.','About 12 to 15 lines and one wash.'];
const START=new Date(2026,11,18);
const I={check:'<svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',lock:'<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
 brush:'<svg class="i" viewBox="0 0 24 24"><path d="M20 4L10 14M9 15c-2 0-3 1-3 3s-1 2-2 2c3 1 7 0 7-3 0-1-.7-2-2-2z"/></svg>',dl:'<svg class="i" viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
 expand:'<svg class="i" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',arrow:'<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',link:'<svg class="i" viewBox="0 0 24 24"><path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V8a1 1 0 011-1h4"/></svg>'};
function load(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const THEMES={grey:'#111113',chalk:'#f5f5f7'};
function applyTheme(){const t=load('fw.theme','grey'),r=t=='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'grey':'chalk'):t;document.documentElement.dataset.theme=r;const m=document.querySelector('meta[name=theme-color]');m&&m.setAttribute('content',THEMES[r])}
applyTheme();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
const SHELL=FW.shell||'fw-shell',IMGC='fw-img';
let done=load('fw.done',{}),drawn=load('fw.drawn',{}),course=load('fw.course',{});
const PH0={mode:'3',blur:0,bal:0,mir:false,grid:'2',paper:'A5',ori:'P',cw:15,ch:20,z:1,cx:.5,cy:.5,src:null};
let S={scr:'today',cat:null,q:'',fig:0,lv:load('fw.lv',0),seq:[0],pos:0,dir:0,tm:0,left:0,run:false,flash:false,reveal:false,hid:false,tip:false,dayKey:null,cmp:false,pendLv:null,
 sprint:0,sleft:0,grid:load('fw.grid',false),lvSeq:null,lsn:null,cv:{mode:'side',val:'3',op:.5,z:1,cx:.5,cy:.5},ph:Object.assign({},PH0,load('fw.ph',{}),{src:null})};
let tid=null,fid=null,sid=null,img=new Image(),imgOK=false;
const savePh=()=>save('fw.ph',{...S.ph,src:null});
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const todayD=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const figFor=d=>{const n=Math.round((d-START)/864e5);return PERM(((n%NF)+NF)%NF)};
const wkKey=d=>dk(addD(d,-((d.getDay()+6)%7)));
let FROZEN=new Set();
function streak(){let d=todayD(),n=0;const used=new Set();FROZEN=new Set();if(!done[dk(d)])d=addD(d,-1);
for(let g=0;g<800;g++){const k=dk(d);if(done[k]){n++;d=addD(d,-1);continue}const w=wkKey(d),prev=addD(d,-1);if(n==0||used.has(w)||!done[dk(prev)])break;used.add(w);FROZEN.add(k);d=prev}return n}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const longD=d=>d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const catIdx=c=>{const ci=typeof c=='string'?CID.indexOf(c):c;return F.map((f,i)=>f[3]==ci?i:-1).filter(i=>i>=0)};
const catsIdx=ids=>ids.split(',').flatMap(c=>catIdx(c));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* liquid segmented control */
const seg=(key,opts,cur,act,cls='')=>`<div class="seg ${cls}" data-seg="${key}"><span class="blob"></span>${opts.map(o=>`<button class="sg" data-act="${act}" data-i="${o[0]}" ${o[2]||''} aria-pressed="${String(o[0])==String(cur)}">${o[1]}</button>`).join('')}</div>`;
function blobState(){const o={};$$('.seg').forEach(s=>{const on=s.querySelector('.sg[aria-pressed=true]');if(on)o[s.dataset.seg]={L:on.offsetLeft,W:on.offsetWidth}});return o}
function blobs(old){$$('.seg').forEach(s=>{const b=s.querySelector('.blob'),on=s.querySelector('.sg[aria-pressed=true]');if(!b)return;if(!on){b.style.opacity=0;return}b.style.opacity=1;
 const L=on.offsetLeft,W=on.offsetWidth;b.style.width=W+'px';b.style.transform=`translateX(${L}px)`;const o=old&&old[s.dataset.seg];
 if(o&&(o.L!=L||o.W!=W)&&b.animate){const l=Math.min(o.L,L),r=Math.max(o.L+o.W,L+W);
  b.animate([{transform:`translateX(${o.L}px) scaleY(1)`,width:o.W+'px'},{transform:`translateX(${l}px) scaleY(.84)`,width:(r-l)+'px',offset:.42},{transform:`translateX(${L}px) scaleY(1.04)`,width:W+'px',offset:.8},{transform:`translateX(${L}px) scaleY(1)`,width:W+'px'}],{duration:700,easing:'cubic-bezier(.22,1,.36,1)'})}})}
function pick(btn){const s=btn.closest('.seg');if(!s)return;const old=blobState();s.querySelectorAll('.sg').forEach(b=>b.setAttribute('aria-pressed',b===btn));blobs(old)}

/* ---------- Course: 30 days, 4 weeks ---------- */
const WEEKS=['See simply','Line with life','Water and wash','Put it together'];
const PEOPLE='mp,fr';
/* [title, teacher idea, why, steps, action] action: p:cats:level:minutes:count | ph:mode | sp:seconds:cats | lad | sw | none */
const L=[
['Squint and see three values','Shari Blaukopf','Before any line, decide where the lights, middles and darks are.',['Open the photo tool and tap Try a sample, or load your own photo.','Set it to 3 values. Half close your eyes and compare.','Draw three small boxes, 6 by 4 cm. Copy just the three shapes of value, no detail.','Ask: is white the biggest shape, or dark? One must win.'],'ph:3'],
['Shapes, not things','Alvaro Castagnet','Paint the big shape a whole street makes, not each window.',['Photo tool, Big shapes mode. Everything turns into two values.','Find the one big dark shape that links several things together.','Paint that shape in one go with your biggest brush.','Stop. Add nothing else for this one.'],'ph:2'],
['The 5-minute thumbnail','Shari Blaukopf','A tiny plan saves a big painting.',['Pick a drawing at Study level.','In 5 minutes, draw it 8 by 6 cm with pencil only.','Shade only two tones: mid and dark. Leave the paper as your light.','Do three. Choose the best layout before you paint anything.'],'p:mm,ms:0:5:3'],
['The water ladder','Joseph Zbukvic','How much water is on your brush decides everything.',['Mix one colour at five strengths, 1 to 5.','1 is mostly water, a whisper of colour. 5 is almost straight from the pan.','Paint a strip of each, left to right, on scrap paper.','Label them. Keep this strip beside you for the next week.'],'sw'],
['One wash sky','Joseph Zbukvic','A whole sky in one pass. Never go back in.',['Tilt your board slightly.','Wet the sky area with strength 1 paint, not plain water.','Drop in strength 3 colour near the top. Let it run.','Walk away. Touch it while damp and you get blooms.'],'p:mm:3:5:4'],
['Save your whites','Charles Reid','White paper is the brightest thing you own. Plan where it stays.',['Before painting, circle the whitest bits with a light pencil.','Paint around them. Never fill them in.','Boats and sails are perfect for this.','Count the whites you saved at the end.'],'p:bt:1:10:3'],
['Review the week','Self-marking','Look back, not to judge, but to pick one thing.',['Photograph two of this week\'s paintings.','Use Compare against the reference, in 3 values.','Mark yourself on the three checks.','Write one thing to change next week.'],'p:mp:1:10:2'],
['30-second gestures','Kimon Nicolaides','Draw what the figure is doing, not what it looks like.',['Sprint mode: a new person every 30 seconds.','Pen only. One long line for the spine first.','Never lift to check. Keep moving.','Fill a whole page. Bad ones are the point.'],'sp:30:'+PEOPLE],
['One-minute people','Kimon Nicolaides','A little longer: add weight and the ground under the feet.',['A new person every minute.','Spine, then the tilt of shoulders and hips.','Show which foot carries the weight.','Add the shadow under them in the last ten seconds.'],'sp:60:'+PEOPLE],
['Slow contour','Kimon Nicolaides','Eyes on the object, pen follows. Slow as a snail.',['Pick something on the café table, or use the drawing.','Look at the edge, not the paper, for most of the time.','Move the pen as slowly as your eye moves.','Wobbly is good. It shows you were looking.'],'p:mo:0:5:3'],
['The line that wanders','Charles Reid','One continuous line, broken where light hits it.',['Start at the head or the top edge.','Keep the pen on the paper. Let the line leave and come back.','Break the line where the light is strongest.','Add one wash. Let it run past the lines.'],'p:fr:1:10:3'],
['Ink first, no pencil','Marc Taro Holmes','Commit. No rubbing out. It makes you look harder.',['Put the pencil away.','Start with the biggest, simplest shape.','A wrong line stays. Draw the right one next to it.','Ten minutes, then one wash.'],'p:ms:1:10:3'],
['Lost and found edges','Charles Reid','Not every edge needs a line. Let some melt away.',['Find the edges that touch something the same value.','Leave those open. The eye fills them in.','Keep the hardest edge where you want people to look.','Gesture level drawings show this well.'],'p:mp:2:5:4'],
['The level ladder','Flow & Wash','Same subject, four levels, faster each time.',['Study for 10 minutes.','Sketch for 5 minutes.','Gesture for 2 minutes.','Spark for 1 minute. Compare all four. Which feels most alive?'],'lad'],
['Light, middle, dark','Marc Taro Holmes','Three passes: thin and light, then medium, then thick darks.',['Pass one: a pale wash over almost everything, wet into wet.','Let it dry. Pass two: the middle shapes, a little thicker.','Pass three: small, thick, dark accents. Few of them.','Stop at three passes. Really.'],'p:ms:1:15:2'],
['Wet into wet','Joseph Zbukvic','Timing is the skill: paint into paint at the right moment.',['Wet a sky with strength 1 colour.','Wait until the shine just starts to go.','Drop in strength 4 colour for distant hills.','Soft edges mean it worked.'],'p:mm:2:5:4'],
['Charge the colour','Alvaro Castagnet','Drop a second colour into a wet wash and let them mix on the paper.',['Paint a boat hull in one colour.','While wet, touch a second colour into one end.','Do not stir. Let the water do it.','Leave a white gap at the waterline.'],'p:bt:2:10:3'],
['Connect the shadows','Alvaro Castagnet','Link the shadows into one shape that runs through the picture.',['Find every shadow in a street scene.','Paint them as one joined shape, top to bottom.','Leave the sunlit side white.','It should read as a single dark path.'],'p:ms:2:10:3'],
['The figure in one wash','Joseph Zbukvic','A person as one wet shape with a dark head.',['A new person every 2 minutes.','Mix strength 4 colour. Paint the figure in one stroke, head to toe.','Touch a darker drop into the head while wet.','Legs taper to nothing. No feet needed.'],'sp:120:'+PEOPLE],
['Darks last, darks few','Joseph Zbukvic','The final small darks bring a painting to life.',['Do a full painting at Gesture level.','Let it dry completely.','Add only five strength 5 dark touches.','Doorways, heads, under boats, window gaps.'],'p:mp:2:10:2'],
['Review the week','Self-marking','Compare, mark, choose one thing.',['Photograph your best painting from this week.','Compare it in Big shapes mode.','Mark yourself on the three checks.','Pick one thing for next week.'],'p:ms:2:10:1'],
['Street with people','Marc Taro Holmes','Buildings first, people dropped in last.',['Sketch level, 15 minutes.','Draw the street lightly, then two or three figures.','Figures\' heads sit on the same eye line.','Three passes for the washes: light, middle, dark.'],'p:ms:1:15:2'],
['Boats and reflections','Alvaro Castagnet','The reflection is a looser, darker copy.',['Paint the boat.','While wet, pull the colour straight down into the water.','Add a few horizontal breaks.','Keep the brightest white on the boat, not the water.'],'p:bt:2:10:3'],
['Mountains in three planes','Joseph Zbukvic','Far is pale and cool. Near is dark and warm.',['Three layers: far, middle, near.','Far ridge at strength 1. Let it dry.','Middle at strength 3. Near at strength 4, with a dark accent.','Mist between them is just white paper.'],'p:mm:1:10:3'],
['Café table','Charles Reid','Cups, glasses and bread. Shapes and shadows.',['Sketch level, ten minutes.','Draw the ellipses lightly and loosely.','One wash for the shadows, connect them.','Leave the highlight on the glass white.'],'p:mo:1:10:3'],
['Lisbon in ten minutes','Marc Taro Holmes','Trams, the bridge and Cristo Rei, fast and loose.',['Gesture level.','Ten minutes for each drawing.','Lines first, then one wash.','No fixing.'],'p:lx:2:10:3'],
['From your own photo','Shari Blaukopf','Turn your own photo into a plan.',['Take a photo from today.','Photo tool: crop for your paper, 3 values, grid on.','Draw the big shapes using the grid.','Paint it in three passes.'],'ph:3'],
['Loose on purpose','Alvaro Castagnet','Spark level only. Less is the whole point.',['A new drawing every 2 minutes.','Big brush, few strokes.','Stop before you want to.','Six in a row.'],'sp:120:mp,ms,bt,mm'],
['Paint from life','Kimon Nicolaides','Go outside. Fifteen minutes. Whatever is in front of you.',['Sit somewhere comfortable with a view.','Thumbnail first, 3 minutes.','Draw for 7 minutes. Paint for 5.','Photograph it and Compare against your first painting.'],''],
['Your best one','Self-marking','Repeat the subject you liked most, and see how far you have come.',['Pick your favourite drawing from the month.','Paint it again at the same level.','Compare the two side by side.','Choose next month\'s level and subject.'],'p:mp,ms:1:15:1']];
const WK=i=>Math.min(3,Math.floor(i/7));
const DR=[
['Gesture sprint','Nicolaides','A new person every 30 seconds, 1 minute or 2 minutes. Auto-advances.','sprint'],
['The water ladder','Zbukvic','Five strengths, 1 to 5. Learn your water.',3],
['Light, middle, dark','Holmes','Three passes, light to dark, thin to thick.',14],
['Shapes, not things','Castagnet','Two values only. Find the one big shape.',1],
['Value thumbnail','Blaukopf','A 5-minute plan before you paint.',2],
['The level ladder','Flow & Wash','One subject at all four levels, faster each time.',13]];
const TEACH=[
['Joseph Zbukvic','Mood, light and water control. His water ladder: five strengths from whisper-pale to rich. Big shapes, few darks.','https://principlegallery.com/gallery/joseph-zbukvic/'],
['Alvaro Castagnet','Shapes, not things. Bold darks, charged colour, fearless big brushes.','https://mymodernmet.com/alvaro-castagnet-paintings/'],
['Marc Taro Holmes','Three passes from thin to thick. Ink first, no fixing.','https://artistsnetwork.com/art-mediums/watercolor/holmes-demo'],
['Charles Reid','A wandering contour line, lost and found edges, colours mixing on the paper.',''],
['Kimon Nicolaides','The Natural Way to Draw: fast gesture for action, slow contour for looking.',''],
['Shari Blaukopf','Value sketches first, simple plans, loose urban sketching in pen and wash.','https://shariblaukopf.com/']];
const nextL=()=>{for(let i=0;i<L.length;i++)if(!course[i])return i;return -1};
const nDone=()=>Object.keys(course).length;

/* ---------- Screens ---------- */
const itemCard=(i,j)=>{const f=F[i];return `<button class="bcard citem" data-act="open" data-fig="${i}" style="--j:${Math.min(j,24)}"><span class="bimg"><img src="${TH(f)}" alt="" loading="lazy">${drawn[f[0]]?`<i class="bok">${I.check}</i>`:''}</span><b>${esc(f[1])}</b><small>${esc(f[2])}</small></button>`};
function results(){const q=S.q.trim().toLowerCase();if(!q)return '';const r=[];for(let i=0;i<NF&&r.length<60;i++){const f=F[i];if((f[1]+' '+f[2]+' '+CATS[f[3]][1]).toLowerCase().includes(q))r.push(i)}
return r.length?`<p class="note" style="margin:14px 0 0">${r.length==60?'First 60 matches':r.length+' found'}</p><div class="lib figs">${r.map(itemCard).join('')}</div>`:`<p class="note" style="margin-top:14px">Nothing found for “${esc(S.q)}”.</p>`}
function lib(){if(S.cat==null)return `<div class="scr"><h1 class="big">Library</h1><p class="lead">${NF.toLocaleString()} drawings, each at four levels.</p>
<input class="search" type="search" placeholder="Search: boat, café, Lisbon, dancer…" data-act="q" value="${esc(S.q)}" autocomplete="off">
<div id="res">${results()}</div>
<div class="row" style="margin-top:16px"><button class="btn" data-act="pall">Practise everything, shuffled</button></div>
<div class="lib cats">${CATS.map((c,i)=>{const ix=catIdx(i);if(!ix.length)return '';return `<button class="bcard ccat" data-act="cat" data-i="${i}" style="--j:${i}"><span class="bimg"><img src="${TH(F[ix[0]])}" alt="" loading="lazy"></span><em>${ix.length} drawings</em><b>${c[1]}</b><small>${c[2]}</small></button>`}).join('')}</div>
${myList().length?`<h2 class="sub">Your paintings</h2><div class="mine">${myList().map(([id,m])=>`<button class="cat" data-act="cmpopen" data-fig="${F.findIndex(f=>f[0]==id)}"><img class="sheet" data-my="${id}" alt=""><h3 style="margin-top:2px">${esc((F.find(f=>f[0]==id)||[,''])[1])}</h3><span>${LV[m.lv]} · ${m.d.slice(8)}/${m.d.slice(5,7)}${m.sc!=null?' · '+m.sc+' of 3':''}</span></button>`).join('')}</div>`:''}
<div class="card dl"><div style="flex:1;min-width:200px"><div class="eyebrow">Offline</div><div id="offl" class="note">Checking…</div><div class="bar" style="margin-top:10px"><i id="dlbar" style="width:0"></i></div></div><button class="btn sm" data-act="dlall" id="dlbtn">${I.dl}Download all</button></div></div>`;
const c=CATS[S.cat],ix=catIdx(S.cat);return `<div class="scr"><button class="back" data-act="cat" data-i="-1">‹ Library</button><h1 class="big">${c[1]}</h1><p class="lead" style="margin-bottom:14px">${c[2]}. ${ix.length} drawings.</p>
<div class="row"><button class="btn" data-act="pcat" data-s="0">Practise all in order</button><button class="btn ghost" data-act="pcat" data-s="1">Shuffle</button></div>
<div class="lib figs">${ix.map(itemCard).join('')}</div></div>`}

const SWC=[['1 Whisper',.12],['2 Pale',.3],['3 Middle',.5],['4 Strong',.72],['5 Rich',.95]];
function lesson(){const i=S.lsn,l=L[i],a=l[4]||'',isSp=a.startsWith('sp');
const act=a.startsWith('p')?(()=>{const [,c,lv,tm,n]=a.split(':');return `<button class="btn full" data-act="lgo" data-i="${i}">Start: ${n} ${n==1?'drawing':'drawings'} at ${LV[+lv]}, ${tm} min each</button>`})()
:a.startsWith('ph')?`<button class="btn full" data-act="lgo" data-i="${i}">Open the photo tool</button>`
:isSp?`${seg('spr',[['30','30 sec'],['60','1 min'],['120','2 min']],a.split(':')[1],'sprsel','wide')}<button class="btn full" style="margin-top:10px" data-act="lgo" data-i="${i}">Start the sprint</button>`
:a=='lad'?`<button class="btn full" data-act="lgo" data-i="${i}">Start the ladder</button>`:'';
return `<div class="scr lsn"><button class="back" data-act="lback">‹ Learn</button>
<div class="ex"><div class="exL"><div class="eyebrow">Day ${i+1} · Week ${WK(i)+1}: ${WEEKS[WK(i)]}</div><h1 class="big exT" style="margin-top:8px">${l[0]}</h1><p class="lead">${l[2]}</p>
${a=='sw'?`<div class="swatches">${SWC.map(s=>`<div class="swatch" style="background:rgba(84,58,38,${s[1]})"><span style="${s[1]<.4?"color:#3a2a1c;text-shadow:none":""}">${s[0]}</span></div>`).join('')}</div>`:''}
<ol class="steps">${l[3].map(s=>`<li>${s}</li>`).join('')}</ol></div>
<div class="exR"><div class="card panel"><div class="eyebrow">From</div><h3 style="font-size:22px;margin:4px 0 14px">${l[1]}</h3>${act}
<button class="btn ${act?'ghost':''} full" style="margin-top:10px" data-act="ldone" data-i="${i}">${course[i]?I.check+'Done. Mark again':'Mark this day done'}</button>
<div class="row" style="margin-top:14px;justify-content:space-between">${i>0?`<button class="chip" data-act="lsn" data-i="${i-1}">‹ Day ${i}</button>`:'<span></span>'}${i<29?`<button class="chip" data-act="lsn" data-i="${i+1}">Day ${i+2} ›</button>`:''}</div></div></div></div></div>`}

function ex(){const f=F[S.fig],lv=S.lvSeq?S.lvSeq[S.pos]:S.lv,n=S.seq.length,nav=n>1,sl=S.dir>0?'slideL':S.dir<0?'slideR':'';S.dir=0;
const tms=[[0,'Off'],[1,'1'],[2,'2'],[5,'5'],[10,'10'],[15,'15']];
return `<div class="scr exs"><div class="exhead"><button class="ib" data-act="close" aria-label="Close">${IC.x}</button>${nav?`<span class="count">${S.lvSeq?LV[lv]+' · ':''}${S.pos+1} of ${n}</span>`:''}</div>
<div class="ex"><div class="exL"><div class="stagebox ${S.hid&&!S.reveal?'hide':''}" id="sb"><img class="sheet ${sl}" src="${IMG(f,lv)}" alt="${esc(f[1])}, ${LV[lv]}" draggable="false">${S.grid?'<div class="g3" id="g3"></div>':''}
<button class="fsbtn" data-act="fs" aria-label="Full screen">${I.expand}</button>
${S.sprint?`<div class="sprint"><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="24" stroke-dasharray="150.8" id="spc" style="stroke-dashoffset:${150.8*(1-S.sleft/S.sprint)}"/></svg><span id="spv">${S.sleft}</span></div>`:''}</div>
<div class="exbar">${nav?`<button class="rb" data-act="prev" aria-label="Previous drawing">${IC.back}</button>`:'<i></i>'}<div class="exmid"><button class="pill" id="peek" style="${S.hid&&!S.reveal?'':'display:none'}">Hold to peek</button><button class="pill sqb">${IC.eye}<span>Hold to squint</span></button></div>${nav?`<button class="rb fw" data-act="next" aria-label="Next drawing">${IC.back}</button>`:'<i></i>'}</div></div>
<div class="exR"><div class="eyebrow">${CATS[f[3]][1]}</div><h1 class="big exT">${esc(f[1])}</h1><p class="note" style="margin:4px 0 16px">${esc(f[2])}</p>
${S.lvSeq?'':seg('lv',LV.map((l,i)=>[i,l]),lv,'lv','wide')}
<p class="note" style="margin:10px 0 16px"><b style="color:var(--ink)">${LV[lv]}.</b> ${LD[lv]}</p>
${S.sprint?`<div class="card panel"><div class="eyebrow">Sprint</div><p class="note" style="margin:4px 0 10px">A new drawing every ${S.sprint<60?S.sprint+' seconds':S.sprint/60+' min'}. Keep the pen moving.</p><button class="btn full" data-act="spstop">${S.run?'Pause':'Resume'}</button><div class="sw" style="padding-bottom:0;margin-top:12px"><span>Thirds grid</span><input class="tg" type="checkbox" data-act="grid" ${S.grid?'checked':''} aria-label="Thirds grid"></div></div>`
:`<div class="card panel exset"><div class="tmhead"><div><div class="eyebrow">Timer</div>${S.tm?`<div class="timer" id="tmv">${fmt(S.run?S.left:S.tm*60)}</div>`:`<p class="note" style="margin:4px 0 0">Pick minutes to time yourself.</p>`}</div>${S.tm?`<button class="btn sm tmgo" data-act="go">${S.run?'Stop':IC.play+'Start'}</button>`:''}</div>
<div style="margin:12px 0 4px">${seg('tm',tms,S.tm,'tm','wide')}</div>
<div class="sw"><span>Flash and hide<br><span class="note">Shows 5s, hides 8s. Stops you tracing.</span></span><input class="tg" type="checkbox" data-act="flash" ${S.flash?'checked':''} aria-label="Flash and hide"></div>
<div class="sw"><span>Thirds grid<br><span class="note">Lines over the drawing to place the big shapes.</span></span><input class="tg" type="checkbox" data-act="grid" ${S.grid?'checked':''} aria-label="Thirds grid"></div>
<div class="sw" style="padding-bottom:0"><span>Always reveal<br><span class="note">Keep it visible, no hiding.</span></span><input class="tg" type="checkbox" data-act="rev" ${S.reveal?'checked':''} aria-label="Always reveal"></div></div>`}
<button class="btn full" style="margin-top:14px" data-act="done">${drawn[f[0]]==dk(todayD())?I.check+'Drawn today':'Mark as drawn'}</button>
<div class="rate"><div class="eyebrow" style="margin-bottom:8px">How did it feel?</div>${seg('rate',[[0,'Easy'],[1,'About right'],[2,'Hard']],rated(f[0]),'rate','wide')}<p class="note" id="rmsg" style="margin:8px 0 0">${S.pendLv!=null?pendMsg():'Easy moves you looser next time. Hard steps you back.'}</p></div>
<label class="btn ghost full" style="margin-top:14px;cursor:pointer">Compare with my painting<input type="file" accept="image/*" data-act="mine" style="display:none"></label>
${attOf(f[0]).length?attStrip(f[0],null,'Your attempts at this one'):MY[f[0]]?`<button class="chip" style="width:100%;margin-top:8px" data-act="cmpopen" data-fig="${S.fig}">See my last one, ${ddmm(MY[f[0]].d)}</button>`:''}
<button class="chip" style="width:100%;margin:12px 0 0;text-align:left" data-act="tip">Tape and hatching tips ${S.tip?'−':'+'}</button>
${S.tip?`<div class="card tip" style="margin-top:8px">Tape a 1 cm border on your sheet for a clean white edge.<br>Hatch the shadow side at about 45 degrees, lines 2 mm apart. Light comes from the upper left.<br>Wash the pale colour first, the darker shadow second.</div>`:''}</div></div></div>`}

/* ---------- You: progress wall, insights, backup ---------- */
function bestStreak(){const ks=Object.keys(done).filter(k=>done[k]).sort();let best=0,run=0,prev=null;for(const k of ks){const d=new Date(k+'T12:00:00');run=prev&&Math.round((d-prev)/864e5)==1?run+1:1;best=Math.max(best,run);prev=d}return best}
const FIX=[[19,'Darks','Save a few strength 5 darks for the very end.'],[5,'Whites','Circle your whites in pencil first and paint around them.'],[1,'Big shapes','Squint, then paint the one big shape before any detail.']];
function insight(){const ms=Object.values(MY).filter(m=>m.ck&&m.ck.length).sort((a,b)=>b.t-a.t).slice(0,12);if(ms.length<1)return null;
 const hit=[0,1,2].map(i=>ms.filter(m=>m.ck[i]).length/ms.length);const w=hit.indexOf(Math.min(...hit));return{n:ms.length,hit,w}}
function hardest(){const c={};Object.entries(RATE).forEach(([id,r])=>{const f=F.find(x=>x[0]==id);if(!f)return;const k=f[3];c[k]=c[k]||[0,0];c[k][0]++;if(r.r==2)c[k][1]++});
 let best=null;Object.entries(c).forEach(([k,v])=>{if(v[0]>=2&&v[1]/v[0]>=.4&&(!best||v[1]/v[0]>best[1]))best=[+k,v[1]/v[0]]});return best}
function heat(){const t=todayD(),start=addD(t,-7*12-((t.getDay()+6)%7));let h='';for(let i=0;i<7*13;i++){const d=addD(start,i);if(d>t)break;const k=dk(d);h+=`<i class="${done[k]?'on':''} ${k==dk(t)?'now':''}" title="${k}"></i>`}return h}
function you(){const st=streak(),bs=bestStreak(),cnt=Object.keys(drawn).length,ml=myList(),aa=attAll(),ins=insight(),hd=hardest(),lb=load('fw.backup',null);
const first=ml[ml.length-1],last=ml[0],fresh=!st&&!bs&&!cnt&&!aa.length&&!ml.length;
const percat=CATS.map((c,i)=>{const ix=catIdx(i);const n=ix.filter(j=>drawn[F[j][0]]).length;return [c,ix.length,n,i]}).filter(x=>x[1]);
return `<div class="scr"><h1 class="big">You</h1><p class="lead">Every drawing you make, and what to work on next.</p>
${fresh?`<div class="hero2 yhero"><div class="hpic"><img src="img/lsn/qsea-4.webp" alt=""></div><div class="hbody2"><div class="eyebrow acc">Your wall</div><h2>Your first painting goes here</h2><p>Every drawing and painting you finish lands on this page, beside the picture you painted from.</p><button class="btn full big2" data-act="bgo">${IC.play}Start painting</button></div></div>`
:`<div class="ysum">${[[st,st==1?'day streak':'day streak'],[bs,'best streak'],[cnt,cnt==1?'drawing':'drawings'],[aa.length||ml.length,(aa.length||ml.length)==1?'painting':'paintings']].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
<div class="card panel yheat"><div class="shead"><div class="eyebrow">Last 13 weeks</div><span class="note">Level: <b style="color:var(--ink)">${LV[S.lv]}</b></span></div><div class="heat">${heat()}</div></div>`}
${keepCard()}
<div class="shead ysh"><h2 class="sub">Postcard albums</h2><span class="note">${albums().reduce((t,a)=>t+aStats(a).n,0)} collected</span></div><p class="note" style="margin:0 0 4px">Every drawing you mark as drawn becomes a postcard.</p>${shelf()}
${aa.length>1?`<h2 class="sub">Day one and now</h2><div class="pair ba"><figure><img class="sheet" data-att="${esc(aa[aa.length-1].k)}" alt=""><figcaption>First · ${ddmm(aa[aa.length-1].d)}</figcaption></figure><figure><img class="sheet" data-att="${esc(aa[0].k)}" alt=""><figcaption>Latest · ${ddmm(aa[0].d)}</figcaption></figure></div>`:''}
${!aa.length&&first&&last&&first[0]!=last[0]?`<h2 class="sub">Day one and now</h2><div class="pair ba"><figure><img class="sheet" data-my="${first[0]}" alt=""><figcaption>First · ${first[1].d.slice(8)}/${first[1].d.slice(5,7)}</figcaption></figure><figure><img class="sheet" data-my="${last[0]}" alt=""><figcaption>Latest · ${last[1].d.slice(8)}/${last[1].d.slice(5,7)}</figcaption></figure></div>`:''}
${fresh?'':`<h2 class="sub">What to work on</h2>`}
${fresh?'':ins?`<div class="card panel">${['Darks in the right places','Whites kept','Big shape right'].map((q,i)=>`<div class="hb"><span>${q}</span><div class="bar"><i style="width:${Math.round(ins.hit[i]*100)}%"></i></div><b>${Math.round(ins.hit[i]*100)}%</b></div>`).join('')}
<p class="note" style="margin:12px 0 12px">From your last ${ins.n} marked ${ins.n==1?'painting':'paintings'}. Your weak spot is <b style="color:var(--ink)">${FIX[ins.w][1].toLowerCase()}</b>. ${FIX[ins.w][2]}</p><button class="btn sm" data-act="lsn" data-i="${FIX[ins.w][0]}">Practise ${FIX[ins.w][1].toLowerCase()}</button></div>`
:`<div class="card panel"><p class="note" style="margin:0">Photograph a painting with <b style="color:var(--ink)">Compare</b> and tick the three checks. After one or two, this shows your weak spot and the lesson that fixes it.</p></div>`}
${hd?`<div class="card more" style="margin-top:12px"><div><h3>${CATS[hd[0]][1]} feel hard</h3><span class="note">You rated ${Math.round(hd[1]*100)}% of them hard. Try a few one level looser.</span></div><button class="btn ghost sm" data-act="hardgo" data-i="${hd[0]}">Practise 5</button></div>`:''}
${aa.length?attWall(aa):ml.length?`<h2 class="sub">All your paintings</h2><div class="lib figs">${ml.map(([id,m],j)=>`<button class="cat" data-act="cmpopen" data-fig="${F.findIndex(f=>f[0]==id)}" style="--j:${Math.min(j,20)}"><img class="sheet" data-my="${id}" alt=""><h3 style="margin-top:2px">${esc((F.find(f=>f[0]==id)||[,''])[1])}</h3><span>${LV[m.lv]} · ${ddmm(m.d)}</span></button>`).join('')}</div>`:''}
<h2 class="sub">I paint with</h2><div class="card panel"><p class="note" style="margin:0 0 12px">Today and Learn lead with this.</p>${seg('med',[['wc','Watercolour'],['op','Oil pastels']],MED||'wc','medset','wide')}</div>
<h2 class="sub">Appearance</h2><div class="card panel"><p class="note" style="margin:0 0 12px">Gallery dark, chalk, or follow your device.</p>${seg('theme',[['grey','Dark'],['chalk','Chalk'],['auto','Auto']],load('fw.theme','grey'),'theme','wide')}</div>
<h2 class="sub">Backup</h2><div class="card panel"><p class="note" style="margin:0 0 12px">Saves your streak, course, ratings, settings and painting photos to one file. Keep it in Files or iCloud Drive. If anything goes wrong, Restore puts it all back.</p>
<div class="row"><button class="btn sm" data-act="bk">Back up now</button><label class="btn ghost sm" style="cursor:pointer">Restore from file<input type="file" accept=".json,application/json" data-act="rs" style="display:none"></label></div>
<p class="note" id="bkmsg" style="margin:12px 0 0">${lb?'Last backup: '+lb.slice(8)+'/'+lb.slice(5,7)+'/'+lb.slice(0,4)+'.':'No backup yet.'} <span id="pst"></span></p></div></div>`}
function attWall(aa){const by={};aa.forEach(x=>{const m=x.d.slice(0,7);(by[m]=by[m]||[]).push(x)});let j=0;
 return `<h2 class="sub">Your paintings over time</h2><p class="note" style="margin:0 0 6px">Every photo you take, next to what you painted from. Tap one to compare it again.</p>`+Object.entries(by).map(([m,xs])=>`<div class="eyebrow attmon">${new Date(m+'-01T12:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'})} · ${xs.length}</div><div class="attwall">${xs.map(x=>{const r=refInfo(x.ref),src=r.kind=='d'?IMG(F[r.fi],x.lv!=null?x.lv:S.lv):r.img,n=attOf(x.ref).length;
  return `<button class="card tap attc" data-act="attopen" data-ref="${esc(x.ref)}" data-k="${esc(x.k)}" style="--j:${Math.min(j++,20)}"><div class="attpair"><img src="${src}" alt="" loading="lazy"><img data-att="${esc(x.k)}" alt=""></div><h3>${esc(r.title)}</h3><span>${ddmm(x.d)} · ${r.kind=='d'&&x.lv!=null?LV[x.lv]:esc(r.sub)}${x.sc!=null?' · '+x.sc+' of 3':''}${n>1?' · '+n+' attempts':''}</span></button>`}).join('')}</div>`).join('')}
function needBackup(){const lb=load('fw.backup',null),has=Object.keys(drawn).length||Object.keys(MY).length||Object.keys(ATT).length||nDone();if(!has)return false;if(!lb)return true;return (todayD()-new Date(lb+'T00:00:00'))/864e5>=7}
const b64=blob=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(blob)});
async function backup(){const m=$('#bkmsg');m&&(m.textContent='Preparing…');const ls={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('fw.'))ls[k]=localStorage.getItem(k)}
 const pics={},keys=new Set(Object.keys(MY));Object.entries(ATT).forEach(([ref,a])=>{if(ref.startsWith('L:'))keys.add(ref);a.forEach(x=>keys.add(x.k))});for(const id of keys){const b=await IDB.get(id);if(b)pics[id]=await b64(b)}
 const data={app:'Flow & Wash',v:1,date:new Date().toISOString(),ls,pics};const name=`flow-and-wash-backup-${dk(todayD())}.json`;
 const blob=new Blob([JSON.stringify(data)],{type:'application/json'}),file=new File([blob],name,{type:'application/json'});
 let ok=false;try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});ok=true}}catch(e){if(e&&e.name=='AbortError'){m&&(m.textContent='Backup cancelled.');return}}
 if(!ok){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
 save('fw.backup',dk(todayD()));const m2=$('#bkmsg');m2&&(m2.textContent=`Backed up today (${Math.max(1,Math.round(blob.size/1024))} KB). Save it to Files or iCloud Drive.`)}
async function restore(file){let d;try{d=JSON.parse(await file.text())}catch(e){toast('That file is not a Flow & Wash backup.');return}
 if(!d||d.app!='Flow & Wash'||!d.ls){toast('That file is not a Flow & Wash backup.');return}
 toast(`Restore the backup from ${d.date.slice(8,10)}/${d.date.slice(5,7)}? It replaces your progress here. Tap to confirm.`,async()=>{
  Object.keys(localStorage).filter(k=>k.startsWith('fw.')).forEach(k=>localStorage.removeItem(k));Object.entries(d.ls).forEach(([k,v])=>localStorage.setItem(k,v));
  for(const [id,u] of Object.entries(d.pics||{})){try{const b=await (await fetch(u)).blob();await IDB.set(id,b)}catch(e){}}
  location.reload()})}
async function persist(){try{if(navigator.storage&&navigator.storage.persist){const p=await navigator.storage.persisted()||await navigator.storage.persist();const el=$('#pst');el&&(el.textContent=p?'Storage is set to keep.':'');return p}}catch(e){}return false}

/* ---------- Postcard folio ---------- */
let SEEN=load('fw.seen',{}),MAST=load('fw.masters',{}),swipeT=0;
const PER=6,haptic=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const COV=['blue','terra','green','ochre'];
const PLATE={blue:[.30,.25,.73,.41],terra:[.33,.28,.70,.40],green:[.30,.25,.77,.40],ochre:[.36,.26,.64,.37]};
/* [cover, css filter] per category; Masters and the course get their own */
const CSTY=[['blue',''],['terra',''],['green',''],['ochre','hue-rotate(-14deg) saturate(.65) brightness(.88)'],['blue','hue-rotate(-26deg) saturate(.9)'],['terra','hue-rotate(-22deg) saturate(.85)'],['blue','hue-rotate(38deg) saturate(.8)'],['green','hue-rotate(-34deg) saturate(.8)'],['ochre','hue-rotate(-22deg)'],['terra','brightness(.72) saturate(.9)'],['green','hue-rotate(42deg) saturate(.85)'],['blue','saturate(.18) brightness(.82)']];
const CHUE=['#3c5f8f','#b8543a','#5f7a3c','#9a7a50','#2f6e7e','#b04a63','#5a4f93','#8a8a3a','#c07a2a','#7a3328','#3f7f68','#5d6168'];
const courseThumb=i=>{const h=(LS[i]||{}).hero||'';if(h)return limg(h);const a=(L[i][4]||'').split(':');let g=a[0]=='p'?a[1]:a[0]=='sp'?a[2]:'mp';const ix=catsIdx((g||'mp').split(',')[0]);return TH(F[ix[i%Math.max(1,ix.length)]||0])};
function albums(){const out=[{key:'M',name:'Masters',sub:'Ten great painters',cov:'ochre',fl:'saturate(1.2) brightness(1.04)',hue:'#b8902e',items:MS.map(m=>({id:'M:'+m.k,title:m.n+': '+m.t,th:`img/lsn/${m.k}-4.webp`,got:MAST[m.k],note:'Learned from '+m.n+'. '+m.t+'.'}))},
 {key:'C',name:'The course',sub:'30 days',cov:'blue',fl:'saturate(.35) brightness(.7)',hue:'#4a5160',items:L.map((l,i)=>({id:'C:'+i,title:'Day '+(i+1)+': '+l[0],th:courseThumb(i),got:course[i],note:'Learned from '+l[1]+'.'}))}];
 CATS.forEach((c,i)=>{const ix=catIdx(i);if(!ix.length)return;const st=CSTY[i%CSTY.length];out.push({key:i,name:c[1],sub:c[2]||'',cov:st[0],fl:st[1],hue:CHUE[i%CHUE.length],items:ix.map(j=>{const f=F[j];return{id:f[0],title:f[1],th:TH(f),got:drawn[f[0]],f}})})});return out}
const albBy=k=>albums().find(a=>a.key==k);
const aStats=a=>{const n=a.items.filter(x=>x.got).length;return{n,N:a.items.length}};
function coverHTML(a,big){const p=PLATE[a.cov];const s=aStats(a),full=s.n==s.N&&s.N>0;
 return `<div class="pcover ${big?'big':''}"><img src="img/alb/cover-${a.cov}.webp" alt="" style="filter:${a.fl||'none'}" draggable="false"><div class="plabel" style="left:${p[0]*100}%;top:${p[1]*100}%;width:${(p[2]-p[0])*100}%;height:${(p[3]-p[1])*100}%"><span>${a.key=='M'?'The':'Postcards'}</span><b>${esc(a.name)}</b></div>${full?`<div class="seal">${I.check}</div>`:''}</div>`}
function shelf(){return `<div class="shelf">${albums().map((a,j)=>{const s=aStats(a);
 return `<button class="alb" data-act="alb" data-i="${a.key}" style="--j:${j}">${coverHTML(a)}<div class="albline"><i style="width:${s.N?s.n/s.N*100:0}%;background:${a.hue}"></i></div><div class="albmeta"><b>${s.n}</b> of ${s.N}</div></button>`}).join('')}</div>`}
function note(it){const f=it.f;if(!f)return it.note;const m=MY[f[0]],r=RATE[f[0]];if(m&&m.sc==3)return 'All three checks. Go looser next time.';if(m&&m.ck&&m.ck.length){const k=[0,1,2].find(x=>!m.ck[x]);if(k!=null)return 'Next time, watch the '+['darks','whites','big shape'][k]+'.'}
 if(r)return ['Felt easy. Try a looser level.','Felt about right.','A hard one. Worth another go.'][r.r];return 'Drawn, and kept.'}
function card(it){const g=it.got,d=typeof g=='string'?g:dk(todayD()),f=it.f,m=f&&MY[f[0]];
 return `<div class="pc" data-act="pc" data-id="${esc(it.id)}"><div class="pci"><div class="pf pfr"><img ${m?`data-my="${f[0]}"`:''} src="${it.th}" alt="${esc(it.title)}" draggable="false"></div>
<div class="pf pb"><div class="pbm"><p class="pt">${esc(it.title)}</p><p class="hand">${note(it)}</p><p class="hand sig">Flow &amp; Wash</p></div><div class="pbr"><div class="pst"><img src="${it.th}" alt=""></div><div class="pmeta">${d.slice(8)} · ${d.slice(5,7)} · ${d.slice(0,4)}${m?'<br>'+LV[m.lv]:''}</div><div class="addr"><i></i><i></i><i></i></div></div></div></div></div>`}
function leafHTML(a,pg){const its=a.items.slice(pg*PER,pg*PER+PER);
 return `<div class="leaf2"><div class="pgno">${pg+1}</div>${its.map(it=>`<div class="pk ${it.got?'got':''}" data-id="${esc(it.id)}">${it.got?card(it):`<div class="pghost"><img src="${it.th}" alt="" draggable="false"><span>${esc(it.title)}</span></div>`}<div class="slv"></div></div>`).join('')}${'<div class="pk blank"><div class="slv"></div></div>'.repeat(PER-its.length)}</div>`}
function album(){const a=albBy(S.alb)||albums()[0],s=aStats(a),pages=Math.max(1,Math.ceil(s.N/PER)),pg=Math.min(S.apg||0,pages-1),pc=s.N?s.n/s.N*100:0;
 return `<div class="scr albs"><div class="exhead"><button class="back" data-act="albx">‹ You</button></div>
<div class="albhead"><div><div class="eyebrow">${a.key=='M'?'Masters course':'Postcard album'}</div><h1 class="big title" style="font-weight:500">${esc(a.name)}</h1><p class="note" style="margin:0">${s.n} of ${s.N} collected. ${a.key=='M'?'Finish a Masters lesson to earn its postcard.':a.key=='C'?'Finish a lesson to earn its postcard.':'Mark a drawing as drawn to earn its postcard.'} Tap a card to lift it out. Drag the corner to turn.</p></div><div class="ring ringbig" style="--p:${pc};--h:${a.hue}"><span>${Math.round(pc)}%</span></div></div>
<div class="folio2" id="folio" style="--c:${a.hue}"><div class="leafbox" id="leafbox">${leafHTML(a,pg)}</div>${S.albOpen?`<div class="acover" id="acover"><div class="acv" style="background-image:url(img/alb/cover-${a.cov}.webp);filter:${a.fl||'none'}"></div><div class="aplate"><span>${a.key=='M'?'The':'Postcards'}</span><b>${esc(a.name)}</b></div></div>`:''}<div class="curlhint"></div></div>
<div class="pgnav"><button class="chip" data-act="apg" data-i="-1" aria-label="Previous page">‹</button><span class="count" id="pgc">Page ${pg+1} of ${pages}</span><button class="chip" data-act="apg" data-i="1" aria-label="Next page">›</button></div><button class="tlink" data-act="albdemo">${IC.play}See how a postcard is earned</button></div>`}
function openCover(){const c=$('#acover');S.albOpen=false;if(!c){arrive();return}
 const a=albBy(S.alb),P=PLATE[a.cov],W=c.clientWidth,H=c.clientHeight,r=a.cov=='ochre'?721/600:731/600,bh=W*r,oy=H-bh,pl=c.querySelector('.aplate');
 let y=oy+bh*(P[1]+P[3])/2;if(y<H*.18)y=H*.36;else{pl.style.width=W*(P[2]-P[0])+'px';pl.style.minWidth='0';pl.style.height=bh*(P[3]-P[1])+'px';pl.style.padding='0';pl.style.display='flex';pl.style.flexDirection='column';pl.style.justifyContent='center'}pl.style.top=y+'px';pl.style.left=W*(P[0]+P[2])/2+'px';
 c.animate([{transform:'rotateY(0deg)',filter:'brightness(1)'},{transform:'rotateY(-24deg)',offset:.25},{transform:'rotateY(-178deg)',filter:'brightness(.55)',opacity:1,offset:.92},{transform:'rotateY(-180deg)',opacity:0}],{duration:1150,easing:'cubic-bezier(.55,.05,.25,1)',fill:'forwards'}).onfinish=()=>{c.remove();arrive()};haptic(8)}
function slipIn(p,delay){const c=p.querySelector('.pc'),s=p.querySelector('.slv');if(!c)return;
 c.animate([{transform:'translateY(-150%) rotate(-4deg) scale(1.04)',opacity:0,filter:'drop-shadow(0 26px 22px rgba(0,0,0,.35))'},{transform:'translateY(-118%) rotate(-3deg) scale(1.03)',opacity:1,offset:.22},{transform:'translateY(-62%) rotate(-.6deg) scale(1.01)',offset:.55,filter:'drop-shadow(0 12px 12px rgba(0,0,0,.28))'},{transform:'translateY(1.5%) rotate(0) scale(1)',offset:.86,filter:'drop-shadow(0 2px 3px rgba(0,0,0,.2))'},{transform:'none',opacity:1,filter:'none'}],{duration:1250,delay,easing:'cubic-bezier(.33,.0,.2,1)',fill:'backwards'});
 s&&s.animate([{transform:'none'},{transform:'scaleY(1.04) translateY(-1%)',offset:.5},{transform:'none'}],{duration:420,delay:delay+960,easing:'ease-out'});
 const sh=document.createElement('i');sh.className='slvshine';s&&s.appendChild(sh);sh.animate([{transform:'translateX(-120%)',opacity:0},{opacity:1,offset:.2},{transform:'translateX(260%)',opacity:0}],{duration:900,delay:delay+1050,easing:'ease-out',fill:'both'}).onfinish=()=>sh.remove();
 setTimeout(()=>haptic(9),delay+1080)}
function arrive(){const box=$('#leafbox');if(!box)return;const list=[...box.querySelectorAll('.leaf2 .pk.got')].filter(p=>!SEEN[p.dataset.id]);
 list.forEach((p,k)=>{slipIn(p,200+k*240);SEEN[p.dataset.id]=1});if(list.length)save('fw.seen',SEEN)}
/* page curl: the page is cut into strips, each hinged on the last, so it bends like paper */
let turning=false,TN=null;
function curlBuild(html){const box=$('#leafbox'),W=box.clientWidth,H=box.clientHeight,N=W<500?16:24,w=W/N;
 const root=document.createElement('div');root.className='curl';let par=root,strips=[];
 for(let i=0;i<N;i++){const s=document.createElement('div');s.className='strip';Object.assign(s.style,{width:w+.6+'px',height:H+'px',left:(i?w:0)+'px'});
  s.innerHTML=`<div class="sf"><div class="sfi" style="width:${W}px;left:${-i*w}px">${html}</div><b class="sh"></b></div><div class="sb"><b class="sh"></b></div>`;par.appendChild(s);strips.push(s);par=s}
 box.appendChild(root);return{root,strips,N,W}}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function curlSet(T,p){const c=.6;let prev=0;T.p=p;
 T.strips.forEach((s,i)=>{const x=(i+.5)/T.N,th=180*ease(Math.min(1,Math.max(0,p*(1+c)-c*(1-x))));s.style.transform=`rotateY(${-(th-prev)}deg)`;prev=th;
  const k=Math.sin(th*Math.PI/180);s.children[0].lastElementChild.style.opacity=(k*.32+(th>90?.2:0)).toFixed(3);s.children[1].lastElementChild.style.opacity=(.12+k*.25).toFixed(3)});
 const sh=$('#leafbox .under-sh');sh&&(sh.style.opacity=Math.sin(Math.PI*p).toFixed(3))}
function turnStart(d){const a=albBy(S.alb),pages=Math.ceil(a.items.length/PER),np=(S.apg||0)+d,box=$('#leafbox');if(!box||np<0||np>=pages)return null;
 const cur=box.querySelector('.leaf2');let T;
 if(d>0){const t=document.createElement('div');t.innerHTML=leafHTML(a,np);box.insertBefore(t.firstElementChild,cur);T=curlBuild(cur.outerHTML);cur.remove()}
 else{T=curlBuild(leafHTML(a,np))}
 const u=document.createElement('i');u.className='under-sh';box.appendChild(u);
 T.d=d;T.np=np;T.pages=pages;curlSet(T,d>0?0:1);box.querySelectorAll('img[data-my]').forEach(el=>IDB.get(el.dataset.my).then(b=>{if(b)el.src=URL.createObjectURL(b)}));return T}
function turnEnd(T,commit){const box=$('#leafbox');T.root.remove();const u=box.querySelector('.under-sh');u&&u.remove();const a=albBy(S.alb);
 if(commit){S.apg=T.np;box.innerHTML=leafHTML(a,T.np);fillMine();const pc=$('#pgc');pc&&(pc.textContent=`Page ${T.np+1} of ${T.pages}`);haptic(8);arrive()}
 else{box.innerHTML=leafHTML(a,S.apg||0);fillMine()}turning=false;TN=null}
function curlTo(T,to,ms){const from=T.p,t0=performance.now();return new Promise(r=>{const f=now=>{const k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,3);curlSet(T,from+(to-from)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)})}
async function turnPage(d){if(turning)return;const T=turnStart(d);if(!T){const l=$('#leafbox .leaf2');l&&l.animate([{transform:'none'},{transform:`translateX(${-d*12}px) rotateY(${d*4}deg)`},{transform:'none'}],{duration:460,easing:'cubic-bezier(.3,1.4,.5,1)'});return}
 turning=true;await curlTo(T,d>0?1:0,950);turnEnd(T,true)}
function wireAlbum(){const box=$('#leafbox'),fo=$('#folio');if(!box)return;let st=null;
 box.addEventListener('pointerdown',e=>{if(turning)return;st={x:e.clientX,y:e.clientY,t:performance.now(),T:null}});
 box.addEventListener('pointermove',e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;
  if(!st.T){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.2)return;const T=turnStart(dx<0?1:-1);if(!T){st=null;return}turning=true;st.T=T;try{box.setPointerCapture(e.pointerId)}catch(_){}}
  const W=st.T.W*.92,q=Math.min(1,Math.max(0,st.T.d>0?-dx/W:1-dx/W));curlSet(st.T,q);st.vx=dx/(performance.now()-st.t)});
 const up=async e=>{if(!st)return;const T=st.T,s=st;st=null;if(!T)return;swipeT=Date.now();const v=(e.clientX-s.x)/Math.max(1,performance.now()-s.t);
  const commit=T.d>0?(T.p>.33||v<-.45):(T.p<.67||v>.45);await curlTo(T,commit?(T.d>0?1:0):(T.d>0?0:1),commit?520:380);turnEnd(T,commit)};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 fo.addEventListener('pointermove',e=>{const r=fo.getBoundingClientRect();fo.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');fo.style.setProperty('--my',((e.clientY-r.top)/r.height*100-30)+'%')},{passive:true})}
function openCard(el){const r=el.getBoundingClientRect(),ov=document.createElement('div');ov.className='pcov';
 const W=Math.min(innerWidth*.88,760,(innerHeight-160)*1.42),H=W/1.42,x=(innerWidth-W)/2,y=(innerHeight-H)/2-20;
 ov.innerHTML=`<div class="pcbig" style="left:${x}px;top:${y}px;width:${W}px;height:${H}px">${el.outerHTML}</div><p class="pchint">Tap the card to turn it over. Tap outside to slip it back.</p>`;document.body.appendChild(ov);
 const big=ov.querySelector('.pcbig'),inner=big.querySelector('.pci');el.style.visibility='hidden';haptic(8);
 big.querySelectorAll('img[data-my]').forEach(im=>IDB.get(im.dataset.my).then(b=>{if(b)im.src=URL.createObjectURL(b)}));
 ov.animate([{backgroundColor:'rgba(10,10,12,0)',backdropFilter:'blur(0px)'},{backgroundColor:'rgba(10,10,12,.62)',backdropFilter:'blur(14px)'}],{duration:500,fill:'forwards'});
 big.animate([{transform:`translate(${r.left-x}px,${r.top-y}px) scale(${r.width/W})`},{transform:`translate(${(r.left-x)*.9}px,${(r.top-y)*.9-50}px) scale(${r.width/W*1.05}) rotate(-2deg)`,offset:.2},{transform:'translate(0,-10px) scale(1.015) rotate(-.6deg)',offset:.75},{transform:'none'}],{duration:820,easing:'cubic-bezier(.22,1,.36,1)'});
 let flipped=false,closing=false;
 big.onclick=e=>{e.stopPropagation();flipped=!flipped;inner.style.transform=flipped?'rotateY(180deg)':'';haptic(6)};
 ov.onclick=()=>{if(closing)return;closing=true;const close=()=>{const r2=el.getBoundingClientRect();
  big.animate([{transform:'none'},{transform:`translate(${r2.left-x}px,${r2.top-y-r2.height*.9}px) scale(${r2.width/W}) rotate(-1deg)`,offset:.62},{transform:`translate(${r2.left-x}px,${r2.top-y}px) scale(${r2.width/W})`}],{duration:760,easing:'cubic-bezier(.45,0,.2,1)',fill:'forwards'}).onfinish=()=>{el.style.visibility='';ov.remove();haptic(8)};
  ov.animate([{opacity:1},{opacity:1,offset:.6},{opacity:0}],{duration:760,fill:'forwards'})};
  if(flipped){flipped=false;inner.style.transform='';setTimeout(close,520)}else close()}}
function flyTo(th,src,label,open){const r=src?src.getBoundingClientRect():{left:innerWidth/2-120,top:innerHeight/2-90,width:240,height:180};
 const c=document.createElement('div');c.className='fly';c.innerHTML=`<img src="${th}" alt="">`;document.body.appendChild(c);
 Object.assign(c.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.width/1.42+'px'});
 const tw=150,s=tw/r.width,tx=innerWidth-tw-26-r.left,ty=innerHeight-tw/1.42-110-r.top;
 c.animate([{transform:'none',opacity:1},{transform:`translate(${tx*.25}px,${Math.min(-60,ty*.15-90)}px) scale(${(1+s)/2}) rotate(-7deg)`,offset:.42},{transform:`translate(${tx}px,${ty}px) scale(${s}) rotate(3deg)`,opacity:1,offset:.82},{transform:`translate(${tx}px,${ty+26}px) scale(${s*.92}) rotate(3deg)`,opacity:0}],{duration:1400,easing:'cubic-bezier(.55,0,.2,1)',fill:'forwards'}).onfinish=()=>c.remove();
 setTimeout(()=>{haptic(12);toast(label,open)},1150)}
function openAlbumAt(key,id){const a=albBy(key);S.alb=key;S.apg=Math.max(0,Math.floor(a.items.findIndex(x=>x.id==id)/PER));S.albOpen=true;S.scr='alb';stop();S.full=false;render()}
function earn(f,from){const src=$('#sb img')||$('#fsi');let el=src;const r=src&&src.getBoundingClientRect();if(!r||r.bottom<80||r.top>innerHeight-80)el=from;
 const a=albBy(f[3]),st=aStats(a);flyTo(TH(f),el,`+1 postcard · ${CATS[f[3]][1]} ${st.n} of ${st.N}. Tap to open the album.`,()=>openAlbumAt(f[3],f[0]));
 if(st.n==st.N)setTimeout(()=>celebrate(f[3]),1700)}
function earnKey(key,id,th,src,label){const a=albBy(key),st=aStats(a);flyTo(th,src,`+1 postcard · ${label}. ${a.name} ${st.n} of ${st.N}. Tap to open.`,()=>openAlbumAt(key,id));if(st.n==st.N)setTimeout(()=>celebrate(key),1700)}
function celebrate(key,demo){const a=albBy(key),ov=document.createElement('div');ov.className='cel';
 ov.innerHTML=`<div class="celbox"><div class="celalb">${coverHTML(Object.assign({},a,{items:[]}),true)}<div class="foil"></div><div class="seal s2">${I.check}</div></div><h2>${esc(a.name)}, complete</h2><p>${a.items.length} postcards collected${demo?'. This was a preview':''}.</p><button class="btn" data-x>Lovely</button></div>`;
 document.body.appendChild(ov);setTimeout(()=>haptic([20,50,20,50,90]),900);flecks(ov);
 ov.querySelector('[data-x]').onclick=()=>{ov.animate([{opacity:1},{opacity:0}],{duration:420,fill:'forwards'}).onfinish=()=>ov.remove()}}
function flecks(ov){const cols=['#2b3f9e','#f6d300','#d8322a','#5a8a2c','#f07a1a','#e0457b','#3f8fc4','#f2f2ef','#c9952f','#0b7f86'];
 for(let k=0;k<60;k++){const s=document.createElement('i');s.className='fleck';const z=5+Math.random()*14;Object.assign(s.style,{width:z+'px',height:z*(.55+Math.random()*.6)+'px',background:cols[k%cols.length]});ov.appendChild(s);
  const an=Math.random()*Math.PI*2,d=160+Math.random()*340,x=Math.cos(an)*d,y=Math.sin(an)*d*.7,rot=Math.random()*720-360;
  s.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:`translate(calc(-50% + ${x*.65}px),calc(-50% + ${y*.65-70}px)) scale(1) rotate(${rot/3}deg)`,opacity:.95,offset:.3},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y+300}px)) scale(.85) rotate(${rot}deg)`,opacity:0}],{duration:1900+Math.random()*900,delay:1150+Math.random()*200,easing:'cubic-bezier(.15,.75,.35,1)',fill:'forwards'})}}
function demo(){const box=$('#leafbox');if(!box||turning)return;const a=albBy(S.alb);const ps=[...box.querySelectorAll('.leaf2 .pk:not(.got):not(.blank)')].slice(0,3);
 ps.forEach((p,k)=>{const it=a.items.find(x=>x.id==p.dataset.id);const g=p.querySelector('.pghost');if(g)g.animate([{opacity:1},{opacity:0}],{duration:300,delay:k*240,fill:'forwards'}).onfinish=()=>g.remove();p.insertAdjacentHTML('afterbegin',card(Object.assign({},it,{got:dk(todayD())})));p.classList.add('got');slipIn(p,250+k*260)});
 if(!ps.length){const p=box.querySelector('.pk.got');if(p)slipIn(p,100)}
 setTimeout(()=>celebrate(S.alb,true),ps.length?2300:1500)}

/* ---------- Follow-along lessons ---------- */
const PAINT={"Cadmium-Free Yellow Pale":'#f7e15a',"Winsor Yellow":'#f6d300',"Winsor Orange":'#f07a1a',"Cadmium-Free Red":'#d8322a',"Permanent Carmine":'#a3172e',"Permanent Rose":'#e0457b',"French Ultramarine":'#2b3f9e',"Ultramarine":'#2b3f9e',"Prussian Blue":'#1d3b5c',"Winsor Blue":'#0f4c8a',"Cerulean":'#3f8fc4',"Phthalo Turquoise":'#0b7f86',"Hooker's Green":'#2f5d2e',"Sap Green":'#5a8a2c',"Yellow Ochre":'#c9952f',"Raw Umber":'#6f5232',"Burnt Sienna":'#a0482a',"Payne's Gray":'#3b4250',"Ivory Black":'#1f1f1f'};
/* "How do I mix this?": nearest recipe from his own 18-pan tin (Kubelka-Munk style mixing, CIEDE2000 distance) */
const TIN=[['Winsor Yellow',[242,203,0]],['Cadmium-Free Yellow Pale',[246,218,80]],['Winsor Orange',[236,112,22]],['Cadmium-Free Red',[212,42,36]],['Permanent Carmine',[150,22,48]],['Permanent Rose',[218,60,116]],['French Ultramarine',[38,48,152]],['Prussian Blue',[22,46,82]],['Winsor Blue (Green Shade)',[12,62,140]],['Cerulean Blue',[44,132,190]],['Phthalo Turquoise',[0,112,122]],["Hooker's Green",[36,86,46]],['Permanent Sap Green',[88,128,38]],['Yellow Ochre',[202,147,52]],['Raw Umber',[108,82,52]],['Burnt Sienna',[158,72,40]],["Payne's Gray",[56,63,76]],['Ivory Black',[32,32,32]]];
const MSTR=[['Whisper',.015,'6 brushfuls of water to 1 of paint'],['Pale',.05,'4 of water to 1 of paint'],['Middle',.16,'3 of water to 2 of paint'],['Strong',.42,'2 of water to 3 of paint'],['Rich',1,'almost no water, paint straight from the pan']],MPAP=[246,243,234],MSV=[...Array(9)].map((_,k)=>k%2?Math.sqrt(MSTR[k-1>>1][1]*MSTR[k+1>>1][1]):MSTR[k>>1][1]);
const mKS=r=>{r=Math.min(.995,Math.max(.005,r));return(1-r)*(1-r)/(2*r)},mRK=k=>1+k-Math.sqrt(k*k+2*k),TINK=TIN.map(t=>t[1].map(v=>mKS(v/255))),PAPK=MPAP;
function mixOf(ws,sv){const tot=ws.reduce((a,w)=>a+w[1],0),o=[0,0,0];for(let c=0;c<3;c++){let k=0;for(const[i,n]of ws)k+=n/tot*TINK[i][c];o[c]=Math.round(mRK(k*sv)*MPAP[c])}return o}
function mLab(c){let[r,g,b]=c.map(v=>{v/=255;return v>.04045?Math.pow((v+.055)/1.055,2.4):v/12.92});let x=(r*.4124+g*.3576+b*.1805)/.95047,y=r*.2126+g*.7152+b*.0722,z=(r*.0193+g*.1192+b*.9505)/1.08883;const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;x=f(x);y=f(y);z=f(z);return[116*y-16,500*(x-y),200*(y-z)]}
function mDE(A,B){const[L1,a1,b1]=A,[L2,a2,b2]=B,rad=Math.PI/180,C1=Math.hypot(a1,b1),C2=Math.hypot(a2,b2),Cb=(C1+C2)/2,G=.5*(1-Math.sqrt(Cb**7/(Cb**7+25**7))),a1p=a1*(1+G),a2p=a2*(1+G),C1p=Math.hypot(a1p,b1),C2p=Math.hypot(a2p,b2),h=(x,y)=>{const t=Math.atan2(y,x)/rad;return t<0?t+360:t},h1=h(a1p,b1),h2=h(a2p,b2),dL=L2-L1,dC=C2p-C1p;let dh=h2-h1;if(C1p*C2p==0)dh=0;else if(dh>180)dh-=360;else if(dh<-180)dh+=360;const dH=2*Math.sqrt(C1p*C2p)*Math.sin(dh/2*rad),Lb=(L1+L2)/2,Cbp=(C1p+C2p)/2;let hb=h1+h2;if(C1p*C2p!=0)hb=Math.abs(h1-h2)>180?(h1+h2+360)/2:(h1+h2)/2;const T=1-.17*Math.cos((hb-30)*rad)+.24*Math.cos(2*hb*rad)+.32*Math.cos((3*hb+6)*rad)-.2*Math.cos((4*hb-63)*rad),dt=30*Math.exp(-(((hb-275)/25)**2)),Rc=2*Math.sqrt(Cbp**7/(Cbp**7+25**7)),SL=1+.015*(Lb-50)**2/Math.sqrt(20+(Lb-50)**2),SC=1+.045*Cbp,SH=1+.015*Cbp*T,RT=-Math.sin(2*dt*rad)*Rc;return Math.sqrt((dL/SL)**2+(dC/SC)**2+(dH/SH)**2+RT*(dC/SC)*(dH/SH))}
const MIXC=new Map();
const MFAV=new Set(['6,15','6,14','12,13','13,15','9,13']);const TINH=TIN.map(t=>{const l=mLab(t[1]);return Math.atan2(l[2],l[1])*180/Math.PI});
function mixFor(rgb){const key=rgb.map(v=>v>>2).join(),hit=MIXC.get(key);if(hit)return hit;const T=mLab(rgb),Ct=Math.hypot(T[1],T[2]),pen=i=>i==17?3:0,far=(i,j)=>{let d=Math.abs(TINH[i]-TINH[j]);if(d>180)d=360-d;return Ct>22&&d>95?3:0};let best=null;const tryW=(ws,extra)=>{for(let s=0;s<9;s++){const c=mixOf(ws,MSV[s]),d=mDE(T,mLab(c))+extra;if(!best||d<best.sc)best={ws,s,c,sc:d}}};
 for(let i=0;i<18;i++)tryW([[i,1]],pen(i));const R=[[3,1],[2,1],[1,1],[1,2],[1,3]],top=[];
 for(let i=0;i<18;i++)for(let j=i+1;j<18;j++)for(const[a,b]of R){const ws=[[i,a],[j,b]],ex=1.6+pen(i)+pen(j)+far(i,j)-(MFAV.has(i+','+j)?1.2:0);for(let s=0;s<9;s++){const c=mixOf(ws,MSV[s]),d=mDE(T,mLab(c))+ex;top.push([d,ws]);if(!best||d<best.sc)best={ws,s,c,sc:d}}}
 if(best.sc-1.6>4){top.sort((a,b)=>a[0]-b[0]);const seen=new Set();for(const[,ws]of top){const k=ws.map(w=>w[0]).join();if(seen.has(k))continue;seen.add(k);if(seen.size>6)break;for(let t=0;t<18;t++){if(ws.some(w=>w[0]==t))continue;const base=ws.map(w=>[w[0],w[1]*3]);tryW([...base,[t,1]],4+pen(t)+ws.reduce((a,w)=>a+pen(w[0]),0))}}}
 best.de=mDE(T,mLab(best.c));best.white=T[0]>90&&Ct<14;best.dark=T[0]<mLab(mixOf([[17,1]],1))[0]-2;best.half=best.s%2==1;best.lo=best.s>>1;if(MIXC.size>400)MIXC.clear();MIXC.set(key,best);return best}
function mixWords(m){const n=m.ws.length,nm=i=>TIN[i][0],parts=n==1?[nm(m.ws[0][0])]:n==2?(m.ws[0][1]==m.ws[1][1]?[`${nm(m.ws[0][0])} and ${nm(m.ws[1][0])}, equal amounts`]:(()=>{const[a,b]=m.ws[0][1]>m.ws[1][1]?m.ws:[m.ws[1],m.ws[0]];return[`${a[1]==2&&b[1]==1?'2 parts':a[1]+' parts'} ${nm(a[0])}`,`1 part ${nm(b[0])}`]})()):[`${nm(m.ws[0][0])} and ${nm(m.ws[1][0])}${m.ws[0][1]==m.ws[1][1]?'':', more '+nm(m.ws[0][1]>m.ws[1][1]?m.ws[0][0]:m.ws[1][0])}`,`a touch of ${nm(m.ws[2][0])}`];return parts}
function mStr(m){return m.half?MSTR[m.lo][0]+' to '+MSTR[m.lo+1][0]:MSTR[m.lo][0]}
function mixShort(m){return m.ws.map(w=>TIN[w[0]][0].replace('Cadmium-Free ','CF ').replace(' (Green Shade)','')).join(' + ')}
function paintChips(s){const seen=new Set(),out=[];for(const [k,v] of Object.entries(PAINT)){if(s.includes(k)){const nm=k=='Ultramarine'?'French Ultramarine':k=='Cerulean'?'Cerulean Blue':k=='Sap Green'?'Permanent Sap Green':k;if(seen.has(v))continue;if(k=='Ultramarine'&&s.includes('French Ultramarine'))continue;seen.add(v);out.push(`<span class="pchip"><i style="background:${v}"></i>${nm}</span>`)}}return out.length?`<div class="pchips">${out.join('')}</div>`:''}
function limg(sp){if(!sp)return '';if(sp.startsWith('b:'))return `img/bas/${sp.slice(2)}.webp`;if(sp.startsWith('f:')){const [,id,lv]=sp.split(':');const f=F.find(x=>x[0]==id);return f?IMG(f,+lv):''}return `img/lsn/${sp}.webp`}
const LK=()=>S.lk=='m'?MS[S.li]:S.lk=='b'?BX[S.li]:S.lk=='q'?QX[S.li]:S.lk=='w'?WX[S.li]:S.lk=='o'?OX[S.li]:LS[S.li];
const stepsOf=(k,i)=>k=='m'?MS[i].steps.map((s,n)=>auto([`${MS[i].k}-${n+1}`].concat(s))):k=='b'?BX[i].steps:k=='q'?QX[i].steps:k=='w'?WX[i].steps:k=='o'?OX[i].steps:LS[i].steps.map(auto);
/* Paper / Brush / Strength chips for course and Masters steps, read from the step's own words */
const TAGC=new Map();function auto(st){if(st[5])return st;if(TAGC.has(st[2]))return st.concat([TAGC.get(st[2])]);const t=st[2].toLowerCase(),o={};
 if(/\b(wash|paint|brush|water|colour|strength|puddle|wet|ultramarine|sienna|ochre|cerulean|rose|gray|grey|green|yellow|orange)\b/.test(t)&&!/^(draw|sketch|with a pencil|in pencil)/.test(t)){
 if(/wet the (whole )?(paper|sky|sheet)|wet paper|while (it is |still )?wet|still wet|into the wet|wet.in.wet/.test(t))o.p='wet';else if(/shine (just )?(starts to )?go|sheen|loses its shine/.test(t))o.p='sheen';else if(/still damp|damp paper/.test(t))o.p='damp';else if(/when (it is |completely |fully )?dry|once (it is )?dry|dry paper|bone dry|on dry/.test(t))o.p='dry';
 if(/creamy|thick paint/.test(t))o.b='creamy';else if(/damp brush|thirsty brush|dry brush|drybrush|\blift (it|the|out|off)/.test(t))o.b='damp';else if(/juicy|loaded|full brush|float in|flood|drop in/.test(t))o.b='juicy';
 const m=t.match(/strength (\d)/);if(m)o.s=+m[1];else if(/\bwhisper\b/.test(t))o.s=1;else if(/\bpale\b/.test(t))o.s=2;else if(/\brich\b/.test(t))o.s=5}
 const r=Object.keys(o).length?o:null;TAGC.set(st[2],r);return st.concat([r])}
const isDone=(k,i)=>k=='m'?!!MAST[MS[i].k]:k=='b'?!!BAS[BX[i].k]:k=='q'?!!BAS[QX[i].k]:k=='w'?!!BAS[WX[i].k]:k=='o'?!!BAS[OX[i].k]:!!course[i];
const ttl=(k,i)=>k=='m'?MS[i].n:k=='b'?BX[i].t:k=='q'?QX[i].t:k=='w'?WX[i].t:k=='o'?OX[i].t:L[i][0];
function lintro(){const k=S.lk,i=S.li,o=LK(),st=stepsOf(k,i),hero=heroOf(k,i,o),bq=BQ(k),qn=k=='q'?qNeed(o.k):0;
 const tot=st.reduce((a,s)=>a+(+s[3]||0),0);
 return `<div class="scr lsn lin"><button class="back" data-act="lback">‹ ${S.lfrom=='you'?'You':S.lfrom=='today'?'Today':'Learn'}</button>
<div class="lgrid"><div class="lhero">${hero?`<img class="sheet" src="${hero}" alt="">`:`<div class="lblank">${k=='m'?'':'Day '+(i+1)}</div>`}</div>
<div class="ltext"><div class="eyebrow acc">${bq?kindLbl(k,i,o)+(k=='b'?' · '+o.st:''):k=='m'?'Masters course · '+o.d:'Day '+(i+1)+' · Week '+(WK(i)+1)+': '+WEEKS[WK(i)]+' · from '+o.by}</div>
<h1 class="big title" style="font-weight:500;margin-top:8px">${k=='m'?esc(o.n):esc(o.t)}</h1>${k=='m'?`<h2 class="ltag">${esc(o.t)}</h2>`:''}
<p class="lead">${esc(k=='m'?o.idea:o.why)}</p>
${needCard(k=='m'?o.paints:o.need)}
<div class="lsteps">${st.map((s,n)=>`<button class="lstp" data-act="lstep" data-i="${n}"><span class="n">${n+1}</span>${s[0]?`<img src="${limg(s[0])}" alt="" loading="lazy">`:''}<span class="lst"><b>${esc(s[1])}</b>${+s[3]?`<em>${fmtT(+s[3])}</em>`:''}</span></button>`).join('')}</div>
${S.keep?`<p class="qwarn keepn">${I.check}This week's Sunday keeper. Take your time, then photograph it so it goes beside last week's.</p>`:qn?`<p class="qwarn">${I.lock}Best after ${(BASICS.unlock[o.k]||[]).filter(b=>!BAS[b]).map(b=>'Basics '+(BX.findIndex(x=>x.k==b)+1)).join(' and ')}. You can try it anyway.</p>`:''}<button class="btn full big2" data-act="lstep" data-i="0">${IC.play}${S.keep?'Start your keeper':isDone(k,i)?'Paint it again':qn?'Try it anyway':'Start painting'}${tot?` · about ${Math.max(1,Math.round(tot/60))} min`:''}</button>
${bq?(k=='b'?`<div class="row" style="margin-top:14px;justify-content:space-between">${i>0?`<button class="chip" data-act="bsn" data-i="${i-1}">‹ Basics ${i}</button>`:'<span></span>'}${i<15?`<button class="chip" data-act="bsn" data-i="${i+1}">Basics ${i+2} ›</button>`:''}</div>`:k=='o'?`<div class="row" style="margin-top:14px;justify-content:space-between">${i>0?`<button class="chip" data-act="osn" data-i="${i-1}">‹ Lesson ${i}</button>`:'<span></span>'}${i<OX.length-1?`<button class="chip" data-act="osn" data-i="${i+1}">Lesson ${i+2} ›</button>`:''}</div>`:k=='w'?`<div class="row" style="margin-top:14px;justify-content:space-between">${i>0?`<button class="chip" data-act="wsn" data-i="${i-1}">‹ Day ${16+i}</button>`:'<span></span>'}${i<WX.length-1?`<button class="chip" data-act="wsn" data-i="${i+1}">Day ${18+i} ›</button>`:''}</div>`:''):k=='c'?`<div class="row" style="margin-top:14px;justify-content:space-between">${i>0?`<button class="chip" data-act="lsn" data-i="${i-1}">‹ Day ${i}</button>`:'<span></span>'}${i<29?`<button class="chip" data-act="lsn" data-i="${i+1}">Day ${i+2} ›</button>`:''}</div>`:`<div class="row" style="margin-top:14px;justify-content:space-between">${i>0?`<button class="chip" data-act="msn" data-i="${i-1}">‹ ${MS[i-1].n.split(' ').pop()}</button>`:'<span></span>'}${i<MS.length-1?`<button class="chip" data-act="msn" data-i="${i+1}">${MS[i+1].n.split(' ').pop()} ›</button>`:''}</div>`}
</div></div></div>`}
const fmtT=s=>s>=60?(s%60?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):s/60+' min'):s+' sec';
let LT={id:null,left:0,run:false,tot:0};
function lTick(){const b=$('#ltimer'),t=$('#ltl'),v=$('#ltv');if(!LT.run)return;LT.left--;if(b){b.style.setProperty('--p',(1-LT.left/LT.tot)*100);b.classList.add('on')}if(v)v.textContent=LT.left>0?fmt(LT.left):'Done';
 if(t)t.textContent=LT.left>0?`${Math.floor(LT.left/60)}:${String(LT.left%60).padStart(2,'0')} · tap to pause`:'Time. Well drawn';
 if(LT.left<=0){clearInterval(LT.id);LT.run=false;haptic([30,60,30]);b&&b.classList.add('end');const nx=$('[data-act="lnext"]');nx&&nx.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:600,iterations:2});const at=S.ls;setTimeout(()=>{if(S.scr=='lstep'&&S.ls==at)lGo(1)},2200)}}
function lTimer(sec){const b=$('#ltimer'),t=$('#ltl');if(LT.run){clearInterval(LT.id);LT.run=false;t&&(t.textContent=`Paused · ${Math.floor(LT.left/60)}:${String(LT.left%60).padStart(2,'0')}`);return}
 if(!LT.left||LT.tot!=sec||LT.step!=S.ls){LT.left=sec;LT.tot=sec;LT.step=S.ls}LT.run=true;const v=$('#ltv');v&&(v.textContent=fmt(LT.left));LT.id=setInterval(lTick,1000);t&&(t.textContent=`${Math.floor(LT.left/60)}:${String(LT.left%60).padStart(2,'0')} · tap to pause`);b&&b.classList.add('on');haptic(8)}
function lStop(){clearInterval(LT.id);LT={id:null,left:0,run:false,tot:0}}
function lGo(d){const st=stepsOf(S.lk,S.li);const n=S.ls+d;if(n<0){S.scr='lintro';lStop();render();return}if(n>st.length)return;lStop();S.ls=n;S.ldir=d;render(true);const sc=$('.scr');sc&&(sc.scrollTop=0)}
function wireStep(){const w=$('#lsw');if(w){let x0=null,y0=0;w.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});w.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.3)lGo(dx<0?1:-1)})}
 $$('img[data-lk]').forEach(im=>{const lk=im.dataset.lk,ak=S.lattK&&attGet(lk,S.lattK)?S.lattK:null;IDB.get(ak||lk).then(b=>{if(b){im.src=URL.createObjectURL(b);im.hidden=false;im.parentElement.classList.add('has')}})});fillAtt()}
function nextBtn(k,i){const n=i+1;if(k=='m'){if(!MS[n])return '';return `<button class="btn ghost full lnx" style="margin-top:10px" data-act="msn" data-i="${n}" ${isDone(k,i)?'':'hidden'}>Next: ${esc(MS[n].n)} ${I.arrow}</button>`}
 if(n>=L.length)return '';return `<button class="btn ghost full lnx" style="margin-top:10px" data-act="lsn" data-i="${n}" ${isDone(k,i)?'':'hidden'}>Next: Day ${n+1} · ${esc(L[n][0])} ${I.arrow}</button>`}
function lFinish(btn){const k=S.lk,i=S.li;kRec();setTimeout(()=>{const nx=$('.lnx');if(nx){nx.hidden=false;nx.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.2,1.3,.4,1)'})}},400);if(k=='m'){const o=MS[i],was=!!MAST[o.k];MAST[o.k]=dk(todayD());save('fw.masters',MAST);done[dk(todayD())]=true;save('fw.done',done);btn.innerHTML=I.check+'Finished';if(!was)earnKey('M','M:'+o.k,`img/lsn/${o.k}-4.webp`,$('.lpair img'),o.n)}
 else{const was=!!course[i];course[i]=dk(todayD());save('fw.course',course);done[dk(todayD())]=true;save('fw.done',done);btn.innerHTML=I.check+'Finished';if(!was)earnKey('C','C:'+i,courseThumb(i),$('.lpair img'),'Day '+(i+1))}}
function zoomImg(im){const r=im.getBoundingClientRect(),ov=document.createElement('div');ov.className='pcov zoomov';const W=Math.min(innerWidth*.96,(innerHeight-40)*im.naturalWidth/im.naturalHeight),H=W*im.naturalHeight/im.naturalWidth,x=(innerWidth-W)/2,y=(innerHeight-H)/2;
 ov.innerHTML=`<img class="sheet" src="${im.src}" style="position:absolute;left:${x}px;top:${y}px;width:${W}px;height:${H}px;transform-origin:0 0">`;document.body.appendChild(ov);const z=ov.firstChild;
 ov.animate([{backgroundColor:'rgba(10,10,12,0)'},{backgroundColor:'rgba(10,10,12,.86)'}],{duration:400,fill:'forwards'});z.animate([{transform:`translate(${r.left-x}px,${r.top-y}px) scale(${r.width/W})`},{transform:'none'}],{duration:560,easing:'cubic-bezier(.22,1,.36,1)'});
 ov.onclick=()=>{ov.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=()=>ov.remove()}}
function mastersRow(){return `<h2 class="sub">Masters course</h2><p class="note" style="margin:0">Ten great painters, one big idea each, taught step by step on Madeira subjects. Each one you finish earns a postcard.</p>
<div class="masters">${MS.map((m,j)=>`<button class="card tap mcard ${MAST[m.k]?'done':''}" data-act="msn" data-i="${j}" style="--j:${j}"><img src="img/lsn/${m.k}-4.webp" alt="" loading="lazy"><div class="mct"><div class="eyebrow">${MAST[m.k]?I.check+' Done':m.d.split(',')[0]}</div><h3 class="title">${esc(m.n)}</h3><p>${esc(m.t)}</p></div></button>`).join('')}</div>`}

/* ---------- Basics path + Painting mode (v2 gallery studio) ---------- */
const BX=BASICS.stages.flatMap((st,si)=>st.days.map(d=>Object.assign({stage:si,st:st.t},d))),QX=BASICS.quick;
const WX=BASICS.three||[],OX=BASICS.pastel||[],BQ=k=>k=='b'||k=='q'||k=='w'||k=='o',PRN=['','Feather','Light','Medium','Firm','Heavy'];let MED=load('fw.med',null);const oNext=()=>OX.findIndex(x=>!BAS[x.k]),
WAYS={wc:'Watercolour only',pw:'Pen and wash',sk:'Sketch only'};let WAY=load('fw.way',null);const WAYDO={wc:['Paint it in colour only, no lines · 15 min',2,15],pw:['Pen first, then two washes · 20 min',0,20],sk:['Sketch it with hatching, no paint · 10 min',1,10]};
let BAS=load('fw.basics',{});
const bNext=()=>BX.findIndex(x=>!BAS[x.k]),bCount=()=>BX.filter(x=>BAS[x.k]).length;
const qNeed=k=>(BASICS.unlock[k]||[]).filter(b=>!BAS[b]).length;
const STR=['','Whisper','Pale','Middle','Strong','Rich'],SALPHA=[0,.14,.32,.52,.74,.95],SWATER=[0,6,4,3,2,0];
const TAGN={p:['paper','Paper'],b:['loads','Brush'],s:['strength','Strength'],r:['press','Pressure']},cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const IC={x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',spk:'<svg class="i" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/></svg>',
 q:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 014.8.9c0 1.7-2.4 2.1-2.4 3.6M12 17h.01"/></svg>',eye:'<svg class="i" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 back:'<svg class="i" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',play:'<svg class="i" viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>',
 today:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>',
 lib:'<svg class="i" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
 learn:'<svg class="i" viewBox="0 0 24 24"><path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5v13"/></svg>',
 photo:'<svg class="i" viewBox="0 0 24 24"><path d="M3.5 8.5a2 2 0 012-2h2.5l1.5-2h5l1.5 2h2.5a2 2 0 012 2v9a2 2 0 01-2 2h-13a2 2 0 01-2-2z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 you:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1-3.5 3.8-5.5 7-5.5s6 2 7 5.5"/></svg>'};
function tabbar(){const pop=S._tab&&S._tab!=S.scr;S._tab=S.scr;return `<nav class="tabbar" aria-label="Tabs">${TABS.map(t=>`<button class="tab ${S.scr==t[0]?'on'+(pop?' pop':''):''}" data-act="scr" data-i="${t[0]}" ${S.scr==t[0]?'aria-current="page"':''}>${IC[t[0]]}<span>${t[1]}</span></button>`).join('')}</nav>`}
/* Sunday keeper: one 30-minute painting a week, chosen from what he has learned, kept side by side */
const KPOOL=[['q',1],['m',0],['q',0],['m',1],['m',5],['m',4],['m',2],['m',9],['m',3],['m',6],['m',8],['m',7]];let KEEP=load('fw.keep',{});
const kSun=d=>addD(d,(7-d.getDay())%7),kWeek=d=>Math.round((kSun(d)-new Date(2026,11,27))/864e5/7),kOf=w=>{const n=KPOOL.length,[k,i]=KPOOL[((w%n)+n)%n],o=k=='m'?MS[i]:QX[i];return{k,i,o,w,key:'L:'+k+':'+o.k,sun:dk(addD(new Date(2026,11,27),w*7)),t:k=='m'?MS[i].n.split(' ').pop()+': '+MS[i].t:o.t}};
const kRec=()=>{if(!S.keep)return;const c=kThis();if(S.keep==c.sun&&S.lk==c.k&&S.li==c.i){KEEP[c.sun]={k:c.k,i:c.i,t:Date.now()};save('fw.keep',KEEP)}S.keep=null},kThis=()=>kOf(kWeek(todayD())),kMine=c=>{const s=new Date(c.sun+'T00:00:00').getTime(),a=attOf(c.key).filter(x=>x.t>=s-6*864e5&&x.t<s+2*864e5);return a[0]};
function keepCard(){const c=kThis(),dn=KEEP[c.sun],sd=todayD().getDay(),when=sd==0?'Today':sd==6?'Tomorrow':'This Sunday',past=[];for(let w=c.w;w>=Math.max(0,c.w-11);w--){const x=kOf(w),m=kMine(x);if(m||KEEP[x.sun])past.push([x,m])}
 return `<div class="shead ysh"><h2 class="sub">Sunday keepers</h2><span class="note">${Object.keys(KEEP).length} kept</span></div><p class="note" style="margin:0 0 12px">One unhurried painting a week, chosen from what you have learned. They line up here so you can see yourself improve.</p>
<div class="kcard"><img src="${heroOf(c.k,c.i,c.o)}" alt=""><div class="kb"><div class="eyebrow acc">${dn?'Kept this week':when}</div><h3>${esc(c.t)}</h3><p>${esc(c.k=='m'?c.o.idea||c.o.why||'':c.o.why||'')}</p><button class="btn ${dn?'ghost':''} sm" data-act="keep">${dn?'Paint it again':'Start your keeper'}</button></div></div>
${past.length?`<div class="krow">${past.map(([x,m])=>`<figure>${m?`<img class="sheet" data-att="${esc(m.k)}" alt="">`:`<img class="sheet ex" src="${heroOf(x.k,x.i,x.o)}" alt="">`}<figcaption><b>Week ${x.w+1}</b>${new Date(x.sun+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</figcaption></figure>`).join('')}</div>`:''}`}
function heroOf(k,i,o){return k=='m'?`img/lsn/${o.k}-4.webp`:k=='b'?limg(o.see):limg(o.hero)}
/* paints become swatches; everything else stays as words, without repeating the paint names */
function needCard(nd){if(!nd)return '';const sents=nd.split(/(?<=\.)\s+/),neg=x=>/^(leave|no |don.t|do not|skip|avoid)/i.test(x),ch=paintChips(sents.filter(x=>!neg(x)).join(' '));
 let rest=nd;if(ch)rest=sents.map(x=>neg(x)?x:x.replace(/\.$/,'').split(/,\s*|\s+and\s+/).filter(it=>it.trim()&&!paintChips(it)).join(', ')).filter(Boolean).map(x=>{x=x.charAt(0).toUpperCase()+x.slice(1);return /[.!?]$/.test(x)?x:x+'.'}).join(' ');
 return `<div class="card panel need"><div class="eyebrow">You need</div>${ch}${rest?`<p class="note" style="margin:${ch?'10px':'6px'} 0 0;color:var(--ink2)">${esc(rest)}</p>`:''}</div>`}
function paintOf(txt){for(const [n,c] of Object.entries(PAINT))if(txt.includes(n))return c;return '#2b3f9e'}
/* a step with no picture gets a recipe, never an empty box */
function recipe(s,o,k,tm){const tg=s[5]||{},txt=s[1]+' '+s[2];
 if(tm)return `<button class="pmring" data-act="ltimer" data-i="${tm}" id="ltimer" style="--p:0" aria-label="Start the ${fmtT(tm)} timer"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="58" class="tr"/><circle cx="66" cy="66" r="58" class="tp"/></svg><b id="ltv">${fmtT(tm)}</b><span id="ltl">Tap to start</span></button>`;
 if(tg.s&&/puddle|mix|Mix/.test(txt)){const n=SWATER[tg.s],c=paintOf(txt+' '+(o.need||''));
  return `<div class="pmrec" role="img" aria-label="${n?n+' brushfuls of water plus a swirl of paint':'Paint with almost no water'} makes strength ${tg.s}"><div class="drops" style="grid-template-columns:repeat(${n>4?3:2},26px)">${Array.from({length:Math.max(1,n)},()=>'<svg viewBox="0 0 26 32"><path d="M13 2C8 11 4 16 4 21a9 9 0 0018 0c0-5-4-10-9-19z"/></svg>').join('')}</div><i>+</i><span class="pdot" style="background:${c}"></span><i>=</i><span class="pud" style="background:${c};opacity:${SALPHA[tg.s]}"></span><em>${n?n+' brushfuls of water + 5-second swirl':'Paint straight from the pan, a touch of water'} · Strength ${tg.s} ${STR[tg.s]}</em></div>`}
 const h=heroOf(k,S.li,o);return h?`<figure class="pmfig"><img class="sheet" src="${h}" alt="" data-act="lzoom"><figcaption>Where this is going</figcaption></figure>`:''}
function tagChips(tg){if(!tg)return '';const o=[];if(tg.p)o.push(['p',cap(tg.p)]);if(tg.b)o.push(['b',cap(tg.b)]);if(tg.s)o.push(['s',tg.s+' · '+STR[tg.s]]);if(tg.r)o.push(['r',tg.r+' · '+PRN[tg.r]]);
 return o.length?`<div class="tchips">${o.map(([k,v])=>`<button class="tchip" data-act="help" data-c="${TAGN[k][0]}" data-cur="${k=='s'||k=='r'?tg[k]:tg[k]}"><span>${TAGN[k][1]}</span>${v}</button>`).join('')}</div>`:''}
function pmTop(st,n,last){return `<div class="pmtop"><button class="ib" data-act="lclose" aria-label="Close">${IC.x}</button><div class="lbar" aria-label="${last?'Finished':'Step '+(n+1)+' of '+st.length}">${st.map((_,j)=>`<i class="${j<n?'on':j==n?'cur':''}"></i>`).join('')}</div>${last?'':`<button class="ib" data-act="speak" aria-label="Read this step aloud">${IC.spk}</button>`}<button class="ib" data-act="help" data-c="${(()=>{const t=(st[n]||[])[5]||{};return t.s?'strength':t.b?'loads':t.p?'paper':'strength'})()}" aria-label="Basics help">${IC.q}</button></div>`}
function kindLbl(k,i,o){return k=='o'?`Oil pastel · Lesson ${i+1} of ${OX.length}`:k=='w'?`Three ways · Day ${17+i} of 23`:k=='b'?`Basics · Day ${i+1} of 16`:k=='q'?`Quick loose landscapes · ${o.min} min`:k=='m'?'Masters · '+o.d.split(',')[0]:'Course · Day '+(i+1)}
function lstep(){const k=S.lk,i=S.li,o=LK(),st=stepsOf(k,i),n=S.ls,last=n>=st.length,sl=S.ldir>0?'slideL':S.ldir<0?'slideR':'';S.ldir=0;
 if(last)return lDone(k,i,o,st);
 const s=st[n],tm=+s[3]||0,vis=s[0]?`<img class="sheet" id="lsimg" src="${limg(s[0])}" alt="" data-act="lzoom">`:recipe(s,o,k,tm),tInVis=!s[0]&&tm;
 return `<div class="scr lsn lstepS pm">${pmTop(st,n,false)}<div class="lgrid ${sl}" id="lsw"><div class="lhero pmvis">${vis}</div>
<div class="ltext"><div class="eyebrow acc">Step ${n+1} of ${st.length} · ${esc(ttl(k,i))}</div><h1 class="pmh">${esc(s[1])}</h1><p class="pmt" id="pmt">${esc(s[2])}</p>
${tagChips(s[5])}${s[4]?`<div class="pmlook">${IC.eye}<p>${esc(s[4])}</p></div>`:''}
${tm&&!tInVis?`<button class="ltimer" data-act="ltimer" data-i="${tm}" id="ltimer" style="--p:0"><span class="lring"></span><span class="ltl" id="ltl">Start the timer · ${fmtT(tm)}</span></button>`:''}
<ol class="pmlist">${st.map((x,j)=>`<li class="${j<n?'on':j==n?'cur':''}"><span>${j<n?I.check:j+1}</span>${esc(x[1])}</li>`).join('')}</ol>
<div class="pmnav"><button class="pmback" data-act="lprev" aria-label="Previous step">${IC.back}</button><button class="btn pmnext" data-act="lnext">${n==st.length-1?(BQ(k)?"I've painted it":'Your turn'):'Next step'}</button></div></div></div></div>`}
function lDone(k,i,o,st){const hero=heroOf(k,i,o)||limg(st[st.length-1][0]),key='L:'+k+':'+(k=='m'?o.k:BQ(k)?o.k:i),bq=BQ(k);
 const pair=`<div class="lpair"><figure><img class="sheet" src="${hero}" alt="" data-act="lzoom"><figcaption>Example</figcaption></figure><figure><label class="lmine" id="lmine"><img class="sheet" data-lk="${key}" alt="" hidden><span>${I.cam||'<svg class="i" viewBox="0 0 24 24"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>'}${attOf(key).length?'Add another photo':'Photograph yours'}</span><input type="file" accept="image/*" capture="environment" data-lk="${key}" hidden></label><figcaption>Yours</figcaption></figure></div>`;
 if(!bq){const go=k=='m'?o.go:L[i][4]||'';
  return `<div class="scr lsn lstepS pm">${pmTop(st,st.length,true)}<div class="lgrid">${pair}<div class="ltext">${attStrip(key,S.lattK||(attOf(key)[0]||{}).k,'Your attempts')}<div class="eyebrow acc">Your turn</div><h1 class="pmh">${k=='m'?'Now paint your own':'Now practise'}</h1><p class="pmt">${esc(k=='m'?o.your:'Put it into practice with fresh subjects, at the right level and time.')}</p>
${go?`<button class="btn ghost full" data-act="lgo2">${go.startsWith('p:')?(()=>{const [,c,lv,tm,nn]=go.split(':');return `Practise: ${nn} ${nn==1?'drawing':'drawings'} at ${LV[+lv]}, ${tm} min`})():go.startsWith('ph')?'Open the photo tool':go.startsWith('sp')?'Start the sprint':go=='lad'?'Start the ladder':go=='sw'?'Back to the strips':'Practise'}</button>`:''}
<button class="btn full" style="margin-top:10px" data-act="lfin" id="lfin">${isDone(k,i)?I.check+'Finished. Finish again':'Finish lesson'}${k=='m'&&!isDone(k,i)?' · earn the postcard':''}</button>${nextBtn(k,i)}</div></div></div>`}
 const looks=st.map(s=>s[4]).filter(Boolean).slice(-3),ck=S.bck||[],fe=S.bfeel==null?-1:S.bfeel;
 const after=Object.assign({},BAS,{[o.k]:1}),q=k=='b'?QX.find(x=>(BASICS.unlock[x.k]||[]).some(b=>!BAS[b])):null,qn=q?(BASICS.unlock[q.k]||[]).filter(b=>!after[b]).length:0,qi=q?QX.indexOf(q):-1;
 const nb=k=='b'&&BX[i+1]?BX[i+1]:k=='w'&&WX[i+1]?WX[i+1]:k=='o'&&OX[i+1]?OX[i+1]:null,pk=k=='w'&&o.way=='pick';
 return `<div class="scr lsn lstepS pm pmdone">${pmTop(st,st.length,true)}<div class="lgrid">${pair}<div class="ltext">
<div class="eyebrow acc">${k=='o'?`Oil pastel · Lesson ${i+1} ${BAS[o.k]?'done':'of '+OX.length}`:k=='b'?`Basics · Day ${i+1} ${BAS[o.k]?'done':'of 16'}`:k=='w'?`Three ways · Day ${17+i}`:'Quick loose landscape'}</div><h1 class="pmh">${esc(o.t)}</h1>
${attStrip(key,S.lattK||(attOf(key)[0]||{}).k,'Your attempts')}
${pk?wayPick():''}${looks.length&&!pk?`<div class="bchk" role="group" aria-label="Check your painting">${looks.map((l,j)=>`<button class="bck" data-act="bck" data-i="${j}" aria-pressed="${!!ck[j]}"><span>${I.check}</span>${esc(l.split(/\.\s/)[0].replace(/\.$/,''))}</button>`).join('')}</div>`:''}
${pk?'':k=='w'?`<div class="eyebrow" style="margin:18px 0 8px">How much did you enjoy it?</div>${seg('feel',[[0,'Not much'],[1,'It was fine'],[2,'Loved it']],fe,'bfeel','wide')}`:`<div class="eyebrow" style="margin:18px 0 8px">How did it feel?</div>${seg('feel',[[0,'Easy'],[1,'Just right'],[2,'Hard']],fe,'bfeel','wide')}`}
${o.k=='b2'||o.k=='p2'?`<button class="ladc" data-act="ladder"><span class="ladm">${[0,1,2,3,4].map(j=>`<i style="opacity:${[.16,.32,.52,.76,1][j]}"></i>`).join('')}</span><span><b>Check your ladder</b>Photograph your five squares. The app measures each one and tells you which to fix.</span>${I.arrow}</button>`:''}
${k=='q'&&o.use?`<div class="eyebrow" style="margin:20px 0 8px">Use it on</div><div class="quse">${o.use.map(u=>`<figure><img class="sheet" src="${limg(u[0])}" alt="" loading="lazy" data-act="lzoom"><figcaption><b>${u[1]}</b>${esc(u[2])}</figcaption></figure>`).join('')}</div>`:''}
${q?`<button class="qlock" data-act="qsn" data-i="${qi}"><img src="${limg(q.hero)}" alt=""><span><b>${esc(q.t)}</b>${qn?`Opens in ${qn} more exercise${qn>1?'s':''}`:'Unlocked. Try it next'}</span>${qn?I.lock:I.arrow}</button>`:''}
<div class="pmend"><button class="btn full" data-act="bfin">${BAS[o.k]?'Done':'Done for today'}</button>${nb?`<button class="lnk" data-act="bnext">Keep going: ${esc(nb.t)}</button>`:''}</div></div></div></div>`}
/* Strength ladder checker: tap five squares on a photo; compare with an even Whisper-to-Rich ladder */
const LADF=[.14,.33,.53,.76,1];/* an even ladder in lightness: each square a clear step darker */
function ladder(){const OP=S.lk=='o',NM=OP?PRN.slice(1):MSTR.map(m=>m[0]);let ov=$('#ladov');ov&&ov.remove();ov=document.createElement('div');ov.id='ladov';ov.className='ladov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Check your strength ladder');document.body.appendChild(ov);
 const st={img:null,taps:[],W:0,H:0,px:null};
 const head=`<div class="ladh"><div><div class="eyebrow acc">${OP?'Oil pastel · Pressure ladder':'Basics · Strength ladder'}</div><h2>Check your ladder</h2></div><button class="ib" data-lad="x" aria-label="Close">${IC.x}</button></div>`;
 const pick=`<label class="btn ${st.img?'ghost sm':''}" style="cursor:pointer">${st.img?'Use another photo':'Photograph your ladder'}<input type="file" accept="image/*" capture="environment" hidden></label>`;
 const draw=()=>{const cv=ov.querySelector('canvas');if(!cv||!st.img)return;const x=cv.getContext('2d');x.drawImage(st.img,0,0,st.W,st.H);const r=Math.max(10,st.W/60);
  st.taps.forEach((t,j)=>{x.beginPath();x.arc(t.x,t.y,r*1.5,0,7);x.fillStyle='rgba(17,17,19,.78)';x.fill();x.lineWidth=r/4;x.strokeStyle='#F4F1EA';x.stroke();x.fillStyle='#F4F1EA';x.font=`600 ${r*1.5}px -apple-system,system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(j+1,t.x,t.y+1)})};
 const Lat=(cx,cy)=>{const r=Math.max(4,Math.round(st.W/90)),v=[],cs=[];for(let y=cy-r;y<=cy+r;y+=2)for(let x=cx-r;x<=cx+r;x+=2){if(x<0||y<0||x>=st.W||y>=st.H)continue;const q=(y*st.W+x)*4,c=[st.px[q],st.px[q+1],st.px[q+2]];v.push([mLab(c)[0],c])}v.sort((a,b)=>a[0]-b[0]);return v[v.length>>1]};
 const paperL=()=>{const a=[];for(let i=0;i<st.px.length;i+=4*97)a.push(mLab([st.px[i],st.px[i+1],st.px[i+2]])[0]);a.sort((p,q)=>p-q);return a[Math.floor(a.length*.92)]};
 const result=()=>{const P=paperL();let m=st.taps.map(t=>Lat(Math.round(t.x),Math.round(t.y))),d=m.map(v=>Math.max(0,P-v[0]));const rev=d[0]>d[4]+5;if(rev){m.reverse();d.reverse();st.taps.reverse();draw()}const D=d[4],tips=[],ok=[];
  const rich=D>=42;for(let j=0;j<5;j++){const want=LADF[j]*Math.max(D,52),got=d[j],off=got-want,tol=Math.max(8,.15*Math.max(D,52)),prev=j?d[j-1]:0;let t='';
   if(j&&got<prev+3)t=`Square ${j+1} is no darker than square ${j}. ${OP?'Press a little harder on it.':'Add a little more paint to it.'}`;else if(j==4&&!rich)t=OP?'Square 5 is not heavy enough. Press hard and go over it twice, until no paper shows.':'Square 5 is not rich enough. Use paint almost straight from the pan, with hardly any water.';else if(off>tol)t=OP?`Square ${j+1} is too dark. Press ${j<2?'much more':'a little more'} gently.`:`Square ${j+1} is too strong. Add ${j<2?'a lot more':'a little more'} water.`;else if(off<-tol)t=OP?`Square ${j+1} is too pale. Press a little harder.`:`Square ${j+1} is too pale. Add a little more paint.`;
   ok.push(!t);if(t)tips.push(t)}
  const n=ok.filter(Boolean).length,mx=Math.max(60,...d);
  return `<div class="ladres"><div class="ladbars">${m.map((v,j)=>`<div class="lb ${ok[j]?'ok':'off'}"><div class="lbt"><i class="w" style="bottom:${LADF[j]*Math.max(D,52)/mx*100}%"></i><i class="g" style="height:${d[j]/mx*100}%;background:rgb(${v[1]})"></i></div><b>${j+1}</b><small>${NM[j]}</small><span>${ok[j]?I.check:'!'}</span></div>`).join('')}</div>
<p class="ladkey"><i></i> where each square should sit · bar = how dark yours is</p>${rev?'<p class="ladkey">You tapped darkest first, so I turned the order round.</p>':''}
<h3>${n==5?'A lovely even ladder':n>=3?`${n} of 5 on target`:'Worth another go'}</h3>${n==5?`<p>Each step is a clear jump darker than the last. ${OP?'Your hand now knows all five pressures.':'You now know how much water makes how much colour.'}</p>`:`<ul>${tips.slice(0,3).map(t=>`<li>${t}</li>`).join('')}</ul><p class="note">${OP?'Redo just the squares that are off, on scrap, and check again.':'Paint just the squares that are off, on scrap, and check again.'}</p>`}
<div class="row"><button class="btn ghost sm" data-lad="redo">Tap again</button>${pick}</div></div>`};
 const paint=()=>{ov.innerHTML=`<div class="ladsheet">${head}${!st.img?`<div class="ladintro"><div class="ladm big">${[0,1,2,3,4].map(j=>`<i style="opacity:${[.16,.32,.52,.76,1][j]}"></i>`).join('')}</div><p>Lay your ladder flat in good light, with no shadow across it. Photograph it from straight above.</p>${pick}</div>`:
  `<div class="ladimg"><canvas width="${st.W}" height="${st.H}"></canvas></div>${st.taps.length<5?`<p class="ladtap"><b>Tap square ${st.taps.length+1}</b>${st.taps.length?'':' · start with the palest'}</p><div class="row">${st.taps.length?'<button class="btn ghost sm" data-lad="undo">Undo</button>':''}${pick}</div>`:result()}`}</div>`;draw();
  const fi=ov.querySelector('input[type=file]');fi&&fi.addEventListener('change',e=>{const f=e.target.files[0];f&&ldImg(f)});
  const cv=ov.querySelector('canvas');cv&&cv.addEventListener('click',e=>{if(st.taps.length>=5)return;const r=cv.getBoundingClientRect();st.taps.push({x:(e.clientX-r.left)*st.W/r.width,y:(e.clientY-r.top)*st.H/r.height});if(navigator.vibrate)navigator.vibrate(8);paint()})};
 const ldImg=b=>{const u=URL.createObjectURL(b),im=new Image();im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height));st.W=Math.round(im.width*k);st.H=Math.round(im.height*k);const c=document.createElement('canvas');c.width=st.W;c.height=st.H;const x=c.getContext('2d');x.drawImage(im,0,0,st.W,st.H);st.px=x.getImageData(0,0,st.W,st.H).data;st.img=im;st.taps=[];paint()};im.src=u};
 ov.addEventListener('click',e=>{const a=e.target.closest('[data-lad]');if(!a)return;const v=a.dataset.lad;if(v=='x'){ov.classList.remove('on');setTimeout(()=>ov.remove(),300)}else if(v=='undo'){st.taps.pop();paint()}else if(v=='redo'){st.taps=[];paint()}});
 ov.__load=ldImg;paint();requestAnimationFrame(()=>ov.classList.add('on'));
 const last=(attOf(OP?'L:o:p2':'L:b:b2')[0]||{}).k;if(last)IDB.get(last).then(b=>{if(b&&!st.img)ldImg(b)}).catch(()=>{})}
/* brush-load pictures: a juicy stroke that pools, an even creamy stroke, a broken damp stroke */
const LOADSVG=['<svg viewBox="0 0 58 42"><path d="M8 24c10-6 26-7 38-3" stroke="#2E4ABA" stroke-width="9" stroke-linecap="round" fill="none" opacity=".72"/><ellipse cx="47" cy="22" rx="5.5" ry="5" fill="#24399a" opacity=".9"/><circle cx="45" cy="20" r="1.6" fill="#fff" opacity=".75"/></svg>',
 '<svg viewBox="0 0 58 42"><path d="M8 23c10-5 26-6 41-3" stroke="#2E4ABA" stroke-width="8" stroke-linecap="round" fill="none" opacity=".85"/></svg>',
 '<svg viewBox="0 0 58 42"><path d="M8 23c10-5 26-6 41-3" stroke="#2E4ABA" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8" stroke-dasharray="7 2 3 3 9 2 2 4 6 2"/><path d="M10 26c9-3 22-4 36-2" stroke="#2E4ABA" stroke-width="1.6" fill="none" opacity=".55" stroke-dasharray="3 3 6 2 2 4"/></svg>'];
/* a short, quiet moment when a day is finished for the first time: a wash blooms, the day is stamped */
function celebrate(k,i,o){const st=streak(),nb=k=='b'?bCount():k=='w'?WX.filter(x=>BAS[x.k]).length:k=='o'?OX.filter(x=>BAS[x.k]).length:0;
 const big=k=='b'?`Day ${i+1} done`:k=='w'?`Day ${17+i} done`:k=='o'?`Lesson ${i+1} done`:esc(o.t),sub=k=='o'&&nb>=OX.length?'Oil pastel basics complete':k=='b'&&nb>=16?'Basics complete':k=='w'&&o.way=='pick'?'Three ways complete':[st>1?`${st}-day streak`:'',k=='o'?`${OX.length-nb} to go`:k=='b'?`${16-nb} basics to go`:k=='w'?`${WX.length-nb} to go this week`:'Saved'].filter(Boolean).join(' · ');
 const el=document.createElement('div');el.className='celeb';el.innerHTML=`<div class="cwash"></div><div class="cbox"><div class="cstamp">${I.check}</div><b>${big}</b><span>${sub}</span></div>`;
 document.body.appendChild(el);haptic([10,60,20]);const end=()=>{if(el.dataset.out)return;el.dataset.out=1;el.classList.add('out');setTimeout(()=>el.remove(),500)};el.addEventListener('click',end);setTimeout(end,2200)}
function wayPick(){const sc={wc:[],pw:[],sk:[]};WX.forEach(x=>{const r=BAS[x.k];if(r&&r.f!=null&&sc[x.way])sc[x.way].push(r.f)});const av=w=>sc[w].length?sc[w].reduce((a,b)=>a+b,0)/sc[w].length:-1,best=Object.keys(sc).sort((a,b)=>av(b)-av(a))[0],has=av(best)>=0;
 return `<div class="wayp">${Object.entries(WAYS).map(([w,n])=>`<button class="wayc ${WAY==w?'on':''}" data-act="way" data-i="${w}" aria-pressed="${WAY==w}"><img src="${limg(w=='wc'?'f:bt03r1:1':w=='pw'?'f:bt03r1:0':'f:bt03r1:2')}" alt="" loading="lazy"><b>${n}</b><small>${sc[w].length?['Not much','It was fine','Loved it'][Math.round(av(w))]+(has&&w==best?' · your favourite so far':''):'Not rated yet'}</small></button>`).join('')}</div><p class="note" style="margin:10px 0 0">${WAY?'Today now leads with '+WAYS[WAY].toLowerCase()+': a daily drawing set up for it.':'Tap the way you want to keep doing.'}</p>`}
function bFinish(){const k=S.lk,o=LK();if(!BQ(k))return;BAS[o.k]={d:dk(todayD()),f:S.bfeel,ck:S.bck||[]};save('fw.basics',BAS);done[dk(todayD())]=true;save('fw.done',done);haptic([12,40,12])}
function bStart(k,i,at){lStop();S.lk=k;S.li=i;S.ls=at||0;S.ldir=1;S.bck=[];S.bfeel=null;S.lattK=null;S.lfrom=S.scr=='lintro'?S.lfrom:S.scr;S.scr=at==null?'lintro':'lstep';render();$('.scr')&&($('.scr').scrollTop=0)}
/* help sheet: Strength / Brush / Paper / Basics */
const HTABS=[['strength','Strength'],['loads','Brush'],['paper','Paper'],['more','Basics']],PTABS=[['press','Pressure'],['blend','Blending'],['ptips','Tips']],pMode=()=>S.lk=='o'&&['lstep','lintro'].includes(S.scr)||MED=='op'&&!['lstep','lintro'].includes(S.scr);
function helpBody(c,cur){const C=BASICS.cards;
 if(c=='press')return `<h2>How hard to press?</h2><p class="hint">Sennelier pastels are very soft and creamy, so a little pressure goes a long way.</p><ol class="hrows">${[1,2,3,4,5].map(n=>`<li class="${n==cur?'cur':''}"><span class="hpr" style="background-position:${-Math.round((99+(n-1)*170)*.314)}px ${-Math.round(262*.314)}px"></span><span><b>${n} · ${PRN[n]}</b><em>${['','Barely touching, like stroking a cat. The paper sparkles through.','Like shading with a pencil. Use it for first layers and anything you will blend.','Like writing your name. Most of the paper is covered.','Firm. Only tiny dots of paper are left.','Press hard and go over it twice. Thick and shiny. Always last.'][n]}</em></span>${n==cur?'<small>THIS STEP</small>':''}</li>`).join('')}</ol><p class="htip">${IC.q}Light pressure first, heavy last. Nothing sticks on top of a heavy, shiny patch.</p>`;
 if(c=='blend')return `<h2>Blending</h2><ul class="plist"><li><b>Finger.</b> Wipe it dry, rub small circles across the join, then long strokes from the light colour into the dark. Wipe it between colours.</li><li><b>Lighter colour on top.</b> Going over a join with the lighter of the two colours pulls them together.</li><li><b>Kitchen roll.</b> Wrapped round a finger, it gives a softer, smoky blend.</li><li><b>White.</b> White over any colour blends it and makes it paler at the same time.</li><li><b>Not everywhere.</b> Leave some strokes unblended. The texture is what makes it look like pastel.</li></ul>`;
 if(c=='ptips')return `<h2>Oil pastel tips</h2><ul class="plist"><li>Wipe the tip on kitchen roll before every new colour.</li><li>Peel back a little of the paper sleeve to use the side for wide areas.</li><li>Too slippery or muddy? Scrape the patch gently with an old card, then go over it lightly.</li><li>Warm hands make the pastel even softer: hold it gently and near the tip.</li><li>Oil pastel never dries. Keep a sheet of baking paper over finished pictures.</li><li>Keep baby wipes nearby for your fingers.</li></ul>`;
 if(c=='strength')return `<h2>How strong?</h2><p class="hint">Count brushfuls of clean water into the lid, then add paint. Test on scrap first.</p><ol class="hrows">${C.strength.rows.map(r=>`<li class="${r[0]==cur?'cur':''}"><span class="hsw"><i style="opacity:${SALPHA[r[0]]}"></i></span><span><b>${r[0]} · ${r[1]}</b><em>${r[2]=='4 : 1'||r[2].includes(':')?r[2].replace(/^(\d) : (\d)$/,'$1 water : $2 paint'):r[2]} · ${r[3]}</em></span>${r[0]==cur?'<small>THIS STEP</small>':''}</li>`).join('')}</ol><p class="htip">${IC.q}${C.strength.note}</p>`;
 if(c=='loads')return `<h2>How much on the brush?</h2><ol class="hrows">${C.loads.rows.map((r,j)=>`<li class="${r[0]==cur?'cur':''}"><span class="hld">${LOADSVG[j]||''}</span><span><b>${cap(r[0])}</b><em>${r[1]} ${r[2]}</em></span>${r[0]==cur?'<small>THIS STEP</small>':''}</li>`).join('')}</ol><p class="htip">${IC.q}Your brush must be drier than the paper, or you get blooms.</p>`;
 if(c=='paper')return `<h2>How wet is the paper?</h2><p class="hint">${C.paper.note}</p><ol class="hrows">${C.paper.rows.map((r,j)=>`<li class="${r[0]==cur?'cur':''}"><span class="hpp w${j}"><i></i></span><span><b>${r[1]}</b><em>${r[2]}</em></span>${r[0]==cur?'<small>THIS STEP</small>':''}</li>`).join('')}</ol>`;
 return `<h2>The basics</h2>${['setup','puddle','dry','rules'].map(x=>`<details ${x=='setup'?'open':''}><summary>${C[x].t}</summary><ul>${C[x].lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></details>`).join('')}<details><summary>${C.fix.t}</summary><ul>${C.fix.rows.map(r=>`<li><b>${r[0]}.</b> ${esc(r[1])}</li>`).join('')}</ul></details>`}
function openHelp(c,cur){let ov=$('.hov');const fresh=!ov;if(fresh){ov=document.createElement('div');ov.className='hov';document.body.appendChild(ov)}
 const PM=pMode();if(PM&&!PTABS.some(t=>t[0]==c))c='press';if(!PM&&PTABS.some(t=>t[0]==c))c='strength';
 ov.innerHTML=`<section class="hsheet" role="dialog" aria-modal="true" aria-label="Help"><span class="grab"></span><div class="hhead">${seg('htab',PM?PTABS:HTABS,c,'hcard','wide')}<button class="ib hclose" data-act="hx" aria-label="Close help">${IC.x}</button></div><div class="hbody" data-cur="${esc(cur||'')}">${helpBody(c,cur)}</div></section>`;
 blobs();if(fresh&&!RM.matches){ov.animate([{backgroundColor:'rgba(0,0,0,0)'},{backgroundColor:'rgba(0,0,0,.55)'}],{duration:320,fill:'forwards'});ov.firstChild.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.22,1.12,.36,1)'})}else ov.style.backgroundColor='rgba(0,0,0,.55)';
 ov.onclick=e=>{if(e.target===ov)closeHelp()};haptic(6)}
function closeHelp(){const ov=$('.hov');if(!ov)return;if(RM.matches){ov.remove();return}ov.firstChild.animate([{transform:'none'},{transform:'translateY(100%)'}],{duration:300,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});ov.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=()=>ov.remove()}
/* painting mode: screen awake, read aloud */
let WL=null;async function wake(on){try{if(on&&!WL&&navigator.wakeLock&&document.visibilityState=='visible'){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}else if(!on&&WL){await WL.release();WL=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&S.scr=='lstep')wake(true)});
function speak(){if(!window.speechSynthesis)return toastT('Read aloud is not available on this device.');const s=stepsOf(S.lk,S.li)[S.ls];if(!s)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s[1]+'. '+s[2]+(s[4]?' Look for: '+s[4]:''));u.lang='en-GB';u.rate=.95;speechSynthesis.speak(u)}
/* ---------- Today and Learn (v2) ---------- */
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<18?'Good afternoon':'Good evening'};
function pathBar(){const nb=bCount(),qo=QX.filter(x=>!qNeed(x.k)).length,no=OX.filter(x=>BAS[x.k]).length,dn=Object.keys(drawn).length,P=MED=='op'?[['Oil pastel',no/OX.length,no>=OX.length?`All ${OX.length} done`:`Lesson ${no+1} of ${OX.length}`],['Sketching',Math.min(1,dn/30),`${dn} drawing${dn==1?'':'s'}`]]:[['Basics',nb/16,nb>=16?'All 16 done':`Day ${nb+1} of 16`],['3 ways',WX.filter(x=>BAS[x.k]).length/Math.max(1,WX.length),WX.some(x=>BAS[x.k])?`${WX.filter(x=>BAS[x.k]).length} of ${WX.length} done`:'After Basics'],['Quick wins',qo/QX.length,`${qo} of ${QX.length} open`],['Your way',WAY?1:0,WAY?WAYS[WAY]:'Day 24 on']];
 return `<div class="path" aria-label="Your path">${P.map((p,j)=>`<div class="pseg ${j==0||p[1]>0?'live':''}"><span class="pbar"><i style="width:${Math.max(p[1]>0||j==0?6:0,p[1]*100)}%"></i></span><b>${p[0]}</b><em>${p[2]}</em></div>`).join('')}</div>`}
function today(){const oi=oNext(),ox=oi<0?null:OX[oi],t=todayD(),fi=figFor(t),f=F[fi],bi=bNext(),bx=bi<0?null:BX[bi],wi=WX.findIndex(x=>!BAS[x.k]),wx=wi<0?null:WX[wi],nl=nextL(),st=streak(),cnt=Object.keys(drawn).length;
 const wk=addD(t,-((t.getDay()+6)%7)),dots=[0,1,2,3,4,5,6].map(o=>{const d=addD(wk,o),k=dk(d);return `<i class="${done[k]?'on':''} ${k==dk(t)?'now':''}"></i>`}).join(''),nw=[0,1,2,3,4,5,6].filter(o=>done[dk(addD(wk,o))]).length;
 const days=[-3,-2,-1,0,1,2,3].map(o=>{const d=addD(t,o),k=dk(d),cls=o==0?'now':o>0?'lock':done[k]?'done':FROZEN.has(k)?'frz':'';
  return `<button class="day ${cls}" ${o>0?'disabled':''} data-act="day" data-o="${o}" aria-label="${DN[d.getDay()]} ${d.getDate()}${o>0?', locked':''}">${DN[d.getDay()]}<b>${d.getDate()}</b></button>`}).join('');
 const B=[['First drawing',cnt>=1],['Three in a row',st>=3],['Ten drawings',cnt>=10],['Week one',nDone()>=7],['Seven days',st>=7],['Fifty drawings',cnt>=50],['Course done',nDone()>=30],['Basics done',bi<0]].filter(b=>b[1]).map(b=>`<div class="badge">${I.brush}${b[0]}</div>`).join('');
 const ohero=ox?`<article class="hero2"><button class="hpic" data-act="osn" data-i="${oi}" aria-label="About ${esc(ox.t)}"><img src="${limg(ox.hero)}" alt=""></button><div class="hbody2"><div class="eyebrow acc">Oil pastel · Lesson ${oi+1} of ${OX.length}</div><h2 class="title">${esc(ox.t)}</h2><p>${esc(ox.why)}</p><p class="meta">${ox.min} min · ${esc(ox.need)}</p>
<button class="btn full big2" data-act="ogo" data-i="${oi}">${IC.play}Start</button></div></article>`:'';
 const hero=MED=='op'&&ohero?ohero:bx?`<article class="hero2"><button class="hpic" data-act="bsn" data-i="${bi}" aria-label="About ${esc(bx.t)}"><img src="${limg(bx.see)}" alt=""></button><div class="hbody2"><div class="eyebrow acc">Basics · Day ${bi+1} of 16</div><h2 class="title">${esc(bx.t)}</h2><p>${esc(bx.why)}</p><p class="meta">${bx.min} min · ${esc(bx.need)}</p>
<button class="btn full big2" data-act="bgo" data-i="${bi}">${IC.play}Start painting</button></div></article>`
 :wx?`<article class="hero2"><button class="hpic" data-act="wsn" data-i="${wi}" aria-label="About ${esc(wx.t)}"><img src="${limg(wx.hero)}" alt=""></button><div class="hbody2"><div class="eyebrow acc">Three ways · Day ${17+wi} of 23</div><h2 class="title">${esc(wx.t)}</h2><p>${esc(wx.why)}</p><p class="meta">${wx.min} min · ${esc(wx.need)}</p>
<button class="btn full big2" data-act="wgo" data-i="${wi}">${IC.play}Start painting</button></div></article>`
 :nl>=0?`<article class="hero2"><button class="hpic" data-act="lsn" data-i="${nl}"><img src="${courseThumb(nl)}" alt=""></button><div class="hbody2"><div class="eyebrow acc">Course · Day ${nl+1} of 30</div><h2 class="title">${esc(L[nl][0])}</h2><p>${esc(L[nl][2])}</p><button class="btn full big2" data-act="lsn" data-i="${nl}">${IC.play}Start</button></div></article>`:'';
 return `<div class="scr today2"><header class="thead2"><div><div class="eyebrow">${longD(t)}</div><h1 class="big">${greet()}</h1></div><div class="wdots" aria-label="This week: ${nw} of 7 days painted">${dots}</div></header>${!STANDALONE&&!load('fw.inst',0)?`<div class="instc" role="region" aria-label="Put Flow and Wash on your Home Screen"><div class="eyebrow acc">Before you start</div><h2>Put it on your Home Screen</h2><p>It then opens like an app and keeps working without wifi.</p><ol><li><span>1</span><div>Tap <b>Share</b> <svg class="i shr" viewBox="0 0 24 24" aria-label="the Share button"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg> in Safari: at the bottom on iPhone, at the top on iPad.</div></li><li><span>2</span><div>Scroll down, tap <b>Add to Home Screen</b>, then <b>Add</b>.</div></li><li><span>3</span><div>Open Flow &amp; Wash from the <b>new icon</b>, on wifi. It saves itself for offline the first time.</div></li></ol><button class="lnk" data-act="instx">I'll use it in the browser for now</button></div>`:MED?'':`<div class="medc" role="region" aria-label="What are you painting with?"><div class="eyebrow acc">Welcome</div><h2>What are you painting with?</h2><p>You can change this any time in You.</p><div class="medrow"><button class="medb" data-act="med" data-i="wc"><img src="img/lsn/qsea-4.webp" alt=""><b>Watercolour</b><span>16 basics, then easy landscapes</span></button><button class="medb" data-act="med" data-i="op"><img src="img/lsn/op-85.webp" alt=""><b>Oil pastels</b><span>8 short lessons, then your first picture</span></button></div></div>`}${load('fw.new19',0)||MED!='wc'||!(bCount()||streak()||cnt)?'':`<div class="newc" role="region" aria-label="New in Flow and Wash"><div class="newh"><div><div class="eyebrow acc">New this Christmas</div><h2>Four new ways to practise</h2></div><button class="ib" data-act="newx" aria-label="Dismiss">${IC.x}</button></div>${[['img/t/'+(WX[0]?WX[0].hero.split(':')[1]:'bt03r1')+'.webp','Three ways week','Days 17 to 23: one scene as colour, pen and wash, or sketch'],['img/lsn/qsun-4.webp','How to mix this','In Photo, press and hold a colour'],['','Ladder checker','Photograph your strength squares; see which to fix'],['img/lsn/qsea-4.webp','Sunday keepers','One unhurried painting a week, side by side']].map(([im,t,d],j)=>`<button class="newr" data-act="newgo" data-i="${j}">${im?`<img src="${im}" alt="">`:`<span class="ladm">${[.16,.32,.52,.76,1].map(o=>`<i style="opacity:${o}"></i>`).join('')}</span>`}<span><b>${t}</b>${d}</span>${I.arrow}</button>`).join('')}</div>`}
${hero}${pathBar()}
${(()=>{const d=todayD().getDay(),c=kThis();if(MED=='op'||!(d==0||d==5||d==6)||KEEP[c.sun])return '';return `<button class="drow" data-act="keep"><img src="${heroOf(c.k,c.i,c.o)}" alt=""><span><em class="eyebrow acc">${d==0?"Today's keeper":"Sunday keeper"}</em><b class="title">${esc(c.t)}</b><small>Take your time with it. It goes beside last week's.</small></span>${I.arrow}</button>`})()}${WAY&&MED!='op'?`<button class="drow" data-act="wayday"><img src="${TH(f)}" alt=""><span><em class="eyebrow acc">Your way</em><b class="title">${esc(f[1])}</b><small>${WAYS[WAY]}: ${WAYDO[WAY][0].toLowerCase()}</small></span>${I.arrow}</button>`:''}
<button class="drow" data-act="warm"><img src="${TH(f)}" alt=""><span><em class="eyebrow">Today's drawing</em><b class="title">${esc(f[1])}</b><small>2-minute line warm-up · Spark</small></span>${I.arrow}</button>
${needBackup()?`<div class="card more"><div><h3>Back up your progress</h3><span class="note">${load('fw.backup',null)?'It has been over a week.':'You have not made a backup yet.'} Takes a few seconds.</span></div><button class="btn sm" data-act="bkgo">Back up</button></div>`:''}
<section class="tsec"><h2 class="sub">Daily drawing</h2><p class="note">One drawing a day at your level, <b>${LV[S.lv]}</b>. You can go back, not forward.</p><div class="days">${days}</div>
<button class="btn ghost full" style="margin-top:12px" data-act="day" data-o="0">${done[dk(t)]?'Draw today\'s again':'Draw today\'s at '+LV[S.lv]}</button></section>
${bx&&nl>=0?`<button class="lrow card tap" data-act="lsn" data-i="${nl}"><span><em class="eyebrow">Course · Day ${nl+1} of 30</em><b>${esc(L[nl][0])}</b><small>${esc(L[nl][1])}</small></span>${I.arrow}</button>`:''}
${B?`<div class="badges">${B}</div>`:''}
<div class="card more"><div><h3>Want more?</h3><span class="note">${NF.toLocaleString()} drawings, one after another.</span></div><button class="btn ghost sm" data-act="pall">Practise freely</button></div>
</div>`}
function bThumb(x,j){return `<button class="bcard ${BAS[x.k]?'done':''} ${j==bNext()?'next':''}" data-act="bsn" data-i="${j}" style="--j:${j%8}"><span class="bimg"><img src="${limg(x.see)}" alt="" loading="lazy">${BAS[x.k]?`<i class="bok">${I.check}</i>`:''}</span><em>${j+1} · ${j==bNext()?'Up next · ':''}${x.min} min</em><b>${esc(x.t)}</b></button>`}
function pastelSec(){const on=oNext(),dn=OX.filter(x=>BAS[x.k]).length;return `<div class="shead"><h2 class="sub">Oil pastel basics</h2><span class="note">${OX.length} lessons · ${dn?dn+' done':'5 to 15 min each'}</span></div><p class="note" style="margin:0">For the Sennelier box of 12. Press, blend, layer, scratch, then your first picture.</p><div class="hscroll q">${OX.map((x,j)=>`<button class="qcard ${j==on?'next':''}" data-act="osn" data-i="${j}"><span class="qimg"><img src="${limg(x.hero)}" alt="" loading="lazy"><i>${j+1} · ${x.min} MIN</i>${BAS[x.k]?`<span class="bok">${I.check}</span>`:''}</span><b>${esc(x.t)}</b><em>${BAS[x.k]?'Done':j==on?'Up next':x.why.split('. ')[0].slice(0,60)}</em></button>`).join('')}</div>`}
function learn(){const nl=nextL(),bi=bNext();
 return `<div class="scr learn2"><h1 class="big">Learn</h1>
<div class="pathcard"><div class="row" style="justify-content:space-between"><span class="eyebrow acc">Your path</span><span class="note">${MED=='op'?'A few minutes a day':'15 min a day · a 30-min keeper on Sundays'}</span></div>${pathBar()}</div>
${MED=='op'?pastelSec():''}<div class="shead"><h2 class="sub">${MED=='op'?'Watercolour basics':'Basics'}</h2><span class="note">16 exercises · ${bi<0?'all done':'start here'}</span></div>
${BASICS.stages.map((s,si)=>`<div class="eyebrow stg">${si+1} · ${s.t}</div><div class="hscroll">${BX.map((x,j)=>x.stage==si?bThumb(x,j):'').join('')}</div>`).join('')}
${MED!='op'?pastelSec():''}<div class="shead"><h2 class="sub">Three ways</h2><span class="note">Days 17 to 23 · ${WX.filter(x=>BAS[x.k]).length} of ${WX.length}</span></div><p class="note" style="margin:0">One boat and one house, each painted three ways. Then pick the way you enjoy most.</p>
<div class="hscroll q">${WX.map((x,j)=>`<button class="qcard" data-act="wsn" data-i="${j}"><span class="qimg wimg"><img src="${x.hero.startsWith('f:')?'img/t/'+x.hero.split(':')[1]+'.webp':limg(x.hero)}" alt="" loading="lazy"><i>DAY ${17+j}</i>${BAS[x.k]?`<span class="bok">${I.check}</span>`:''}</span><b>${esc(x.t)}</b><em>${x.min} min${x.way!='pick'?' · '+WAYS[x.way]:''}</em></button>`).join('')}</div>
<div class="shead"><h2 class="sub">Quick loose landscapes</h2><span class="note">Unlock as you go</span></div>
<div class="hscroll q">${QX.map((x,j)=>{const n=qNeed(x.k);return `<button class="qcard" data-act="qsn" data-i="${j}"><span class="qimg"><img src="${limg(x.hero)}" alt="" loading="lazy"><i>${x.min} MIN</i></span><b>${esc(x.t)}</b><em>${BAS[x.k]?'Done':n?I.lock+' After '+n+' more basics':'Ready to paint'}</em></button>`}).join('')}</div>
<div class="shead"><h2 class="sub">The 30-day course</h2><span class="note">${nDone()} of 30 done</span></div>
${nl<0?'':`<button class="lrow card tap" data-act="lsn" data-i="${nl}"><span><em class="eyebrow">${nDone()?'Up next':'Start here'} · Day ${nl+1}</em><b>${esc(L[nl][0])}</b><small>${esc(L[nl][2])}</small></span>${I.arrow}</button>`}
<div class="weeks">${WEEKS.map((w,wi)=>{const ix=L.map((l,i)=>i).filter(i=>WK(i)==wi),nd=ix.filter(i=>course[i]).length,cur=WK(nl<0?0:nl)==wi;return `<details class="week" ${cur?'open':''}><summary><span><em class="eyebrow">Week ${wi+1} · ${nd?nd+' of '+ix.length+' done':ix.length+' days'}</em><b>${w}</b></span><svg class="i chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></summary><div class="lessons">${L.map((l,i)=>WK(i)!=wi?'':`<button class="card tap lesson ${course[i]?'done':''} ${i==nl?'next':''}" data-act="lsn" data-i="${i}" style="--j:${i%8}"><span class="n">${course[i]?I.check:i+1}</span><div><div class="eyebrow">Day ${i+1}${course[i]?' · done':i==nl?' · up next':''}</div><h3>${l[0]}</h3><p>${l[1]}</p></div></button>`).join('')}</div></details>`}).join('')}</div>
${mastersRow()}
<h2 class="sub">Drills</h2><p class="note" style="margin:0">Short, repeatable warm-ups.</p>
<div class="drills">${DR.map((d,j)=>`<button class="card tap drill" data-act="drill" data-i="${j}" style="--j:${j}"><div class="eyebrow">${d[1]}</div><h3>${d[0]}</h3><p>${d[2]}</p></button>`).join('')}</div>
<h2 class="sub">The teachers</h2><p class="note" style="margin:0">Where these ideas come from.</p>
<div class="teachers">${TEACH.map(t=>`<div class="card teacher"><h3>${t[0]}</h3><p>${t[1]}</p>${t[2]?`<a class="btn ghost sm" style="margin-top:12px" href="${t[2]}" target="_blank" rel="noopener">${I.link}Read more</a>`:''}</div>`).join('')}</div></div>`}

/* ---------- Opening ---------- */
function splash(){if(sessionStorage.getItem('fw.splash')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;sessionStorage.setItem('fw.splash','1');
 const P=window.SPLASH;if(!P)return;const el=document.createElement('div');el.className='splash';
 const S0=P.S,tot=P.paths.reduce((a,p)=>a+p.L,0);let acc=0;const D=1500;
 const paths=P.paths.map(p=>{const d0=acc/tot*D,du=Math.max(60,p.L/tot*D*1.15);acc+=p.L;return `<path d="${p.d}" pathLength="1" style="animation-delay:${(420+d0).toFixed(0)}ms;animation-duration:${du.toFixed(0)}ms"/>`}).join('');
 el.innerHTML=`<div class="spc"><div class="spart"><img class="spw" src="img/splash-wash.webp" alt=""><svg viewBox="0 0 ${S0} ${S0}" class="spsvg"><defs><mask id="spm" maskUnits="userSpaceOnUse" x="0" y="0" width="${S0}" height="${S0}"><g fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">${paths}</g></mask></defs><image href="img/splash-ink.webp" width="${S0}" height="${S0}" mask="url(#spm)"/></svg></div>
<h1 class="spt">${[...'Flow & Wash'].map((c,i)=>`<span style="--k:${i}">${c==' '?'&nbsp;':esc(c)}</span>`).join('')}</h1><p class="sps">Paint a little every day</p></div>`;
 document.body.appendChild(el);const end=()=>{if(el.dataset.out)return;el.dataset.out=1;el.classList.add('out');setTimeout(()=>el.remove(),900)};
 el.addEventListener('click',end);setTimeout(end,3900)}

/* ---------- Full screen drawing ---------- */
function fs(){const f=F[S.fig],lv=S.lvSeq?S.lvSeq[S.pos]:S.lv,n=S.seq.length,sl=S.dir>0?'slideL':S.dir<0?'slideR':'';S.dir=0;const hid=S.hid&&!S.reveal;
return `<div class="fs ${S.bare?'bare':''}"><div class="fsimg ${hid?'hide':''}" id="sb"><div class="fsw ${S.actual?'act':''}" id="fsw">${S.actual?actBox(f,lv,sl):`<img class="${sl}" id="fsi" src="${IMG(f,lv)}" alt="${esc(f[1])}, ${LV[lv]}" draggable="false">${S.grid?'<div class="g3" id="g3"></div>':''}`}</div></div>
<div class="fstop glass"><button class="back" data-act="fsx">‹ Exit</button><button class="chip fst" data-act="gridt" aria-pressed="${!!S.grid}">Thirds</button><button class="chip fst" data-act="actt" aria-pressed="${!!S.actual}">Actual size</button><button class="chip fst sqb">Squint</button><span class="count">${esc(f[1])}${n>1?` · ${S.pos+1} of ${n}`:''}</span>${!S.sprint&&S.tm?`<button class="chip fst" data-act="go"><span id="tmv">${fmt(S.run?S.left:S.tm*60)}</span> ${S.run?'■':'▶'}</button>`:''}</div>
${S.sprint?`<div class="sprint fsspr"><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="24" stroke-dasharray="150.8" id="spc" style="stroke-dashoffset:${150.8*(1-S.sleft/S.sprint)}"/></svg><span id="spv">${S.sleft}</span></div>`:''}
${n>1?`<button class="fsnav l glass" data-act="prev" aria-label="Previous">‹</button><button class="fsnav r glass" data-act="next" aria-label="Next">›</button>`:''}
<div class="fsbot">${S.lvSeq?`<span class="glass fslab">${LV[lv]}</span>`:`<div class="glass fsseg">${seg('fslv',LV.map((l,i)=>[i,l]),lv,'lv')}</div>`}${hid||S.flash?`<button class="btn ghost sm glass" id="peek" style="${hid?'':'display:none'}">Hold to peek</button>`:''}</div>
${S.actual?`<div class="actnote glass">${(()=>{const d=actDims();return `Actual size on ${+d.w.toFixed(1)} × ${+d.h.toFixed(1)} cm paper, 1 cm tape border`})()} · <button class="linkb" data-act="calo">Calibrate</button></div>`:''}${S.cal?calib():''}
<p class="fshint"><span class="rot">Turn your phone sideways for a bigger view. </span>Tap to hide the controls. Double-tap or pinch to zoom.</p></div>`}
function wireFs(){const box=$('#sb'),im=$('#fsw'),pic=$('#fsi');placeGrid();if(pic&&!pic.complete)pic.onload=placeGrid;if(!box||!im)return;const v={s:1,x:0,y:0};const pts=new Map();let d0=0,s0=1,m0=null,moved=false,t0=0,lastTap=0,tapT=0,sx=0,sy=0;
const apply=()=>{im.style.transform=v.s==1?'':`translate(${v.x}px,${v.y}px) scale(${v.s})`};
const clamp=()=>{const r=box.getBoundingClientRect();v.s=Math.max(1,Math.min(5,v.s));const W=r.width,H=r.height;v.x=Math.min(0,Math.max(W-W*v.s,v.x));v.y=Math.min(0,Math.max(H-H*v.s,v.y));if(v.s==1){v.x=0;v.y=0}};
const zoomAt=(cx,cy,ns)=>{const r=box.getBoundingClientRect(),px=cx-r.left,py=cy-r.top,k=ns/v.s;v.x=px-(px-v.x)*k;v.y=py-(py-v.y)*k;v.s=ns;clamp();apply()};
im.style.transformOrigin='0 0';
box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;t0=Date.now();sx=e.clientX;sy=e.clientY;im.style.transition='none';
 if(pts.size==2){const q=[...pts.values()];d0=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);s0=v.s;m0={x:(q[0].x+q[1].x)/2,y:(q[0].y+q[1].y)/2}}});
box.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o.x,dy=e.clientY-o.y;if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>8)moved=true;o.x=e.clientX;o.y=e.clientY;
 if(pts.size==2&&d0>0){const q=[...pts.values()],d=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y),m={x:(q[0].x+q[1].x)/2,y:(q[0].y+q[1].y)/2};zoomAt(m.x,m.y,s0*d/d0);v.x+=m.x-m0.x;v.y+=m.y-m0.y;m0=m;clamp();apply()}
 else if(pts.size==1&&v.s>1){v.x+=dx;v.y+=dy;clamp();apply()}});
const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size)return;d0=0;im.style.transition='';const dx=e.clientX-sx,dy=e.clientY-sy;
 if(!moved&&Date.now()-t0<300){const now=Date.now();if(now-lastTap<320){clearTimeout(tapT);lastTap=0;im.style.transition='transform .45s cubic-bezier(.22,1,.36,1)';zoomAt(e.clientX,e.clientY,v.s>1?1:2.5)}
  else{lastTap=now;tapT=setTimeout(()=>{S.bare=!S.bare;const f=$('.fs');f&&f.classList.toggle('bare',S.bare)},330)}}
 else if(v.s==1&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.3&&S.seq.length>1)step(dx<0?1:-1,!!S.sprint)};
['pointerup','pointercancel'].forEach(t=>box.addEventListener(t,up));
box.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,v.s*Math.exp(-e.deltaY/300))},{passive:false})}
const pxcm=()=>load('fw.pxcm',Math.min(screen.width,screen.height)>=700?52:60);
function actDims(){let [w,h]=paperDims();if(S.ph.paper!='C'&&S.ph.paper!='S'&&h>w)[w,h]=[h,w];const iw=Math.max(1,w-2),ih=Math.max(1,h-2);let a=iw,b=iw*3/4;if(b>ih){b=ih;a=ih*4/3}return{w,h,a,b}}
function actBox(f,lv,sl){const d=actDims(),k=pxcm();return `<div class="paperA" style="width:${d.w*k}px;height:${d.h*k}px;--tape:${k}px"><div class="actimg" style="width:${d.a*k}px;height:${d.b*k}px"><img class="${sl}" id="fsi" src="${IMG(f,lv)}" alt="${esc(f[1])}" draggable="false">${S.grid?'<div class="g3" style="inset:0"></div>':''}</div></div>`}
function calib(){const k=pxcm();return `<div class="calib glass"><div class="ruler" style="width:${10*k}px"></div><p>This bar should be exactly 10 cm. Hold a ruler to the screen and adjust.</p><div class="row" style="justify-content:center"><button class="chip" data-act="cal" data-i="-1">Smaller</button><button class="chip" data-act="cal" data-i="1">Bigger</button><button class="chip" data-act="calx">Done</button></div></div>`}
function placeGrid(){if(S.actual)return;const g=$('.fs #g3'),box=$('#sb'),pic=$('#fsi');if(!g||!box)return;const W=box.clientWidth,H=box.clientHeight,r=pic&&pic.naturalWidth?pic.naturalWidth/pic.naturalHeight:4/3;let w,h;if(W/H>r){h=H;w=H*r}else{w=W;h=W/r}Object.assign(g.style,{left:(W-w)/2+'px',top:(H-h)/2+'px',width:w+'px',height:h+'px'})}
function fsEnter(){S.full=true;S.bare=false;const d=document.documentElement;try{(d.requestFullscreen||d.webkitRequestFullscreen||(()=>{})).call(d)}catch(e){}render()}
function fsExit(){S.full=false;try{if(document.fullscreenElement||document.webkitFullscreenElement)(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}render()}

/* ---------- Photo tool ---------- */
const PS={A6:[10.5,14.8],A5:[14.8,21],A4:[21,29.7],S:[20,20]};
function paperDims(){const p=S.ph;let w,h;if(p.paper=='C'){w=+p.cw||10;h=+p.ch||10}else{[w,h]=PS[p.paper];if(p.paper!='S'&&p.ori=='L')[w,h]=[h,w]}return[Math.max(1,w),Math.max(1,h)]}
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
function srcRect(){const p=S.ph,[w,h]=paperDims(),ar=w/h,iw=img.naturalWidth,ih=img.naturalHeight;let sw=iw,sh=iw/ar;if(sh>ih){sh=ih;sw=ih*ar}sw/=p.z;sh/=p.z;
let sx=p.cx*iw-sw/2,sy=p.cy*ih-sh/2;sx=Math.max(0,Math.min(iw-sw,sx));sy=Math.max(0,Math.min(ih-sh,sy));p.cx=(sx+sw/2)/iw;p.cy=(sy+sh/2)/ih;return[sx,sy,sw,sh]}
/* ---------- Value study: photo -> clear value plan for line and wash ---------- */
const VNAMES={2:['Paper','Dark'],3:['Paper','Middle','Dark'],4:['Paper','Pale','Strong','Rich'],5:['Paper','Pale','Middle','Strong','Rich']};
const VTIP={Paper:'leave the paper white',Pale:'a pale first wash',Middle:'a middle-strength wash',Strong:'strong colour, less water',Rich:'rich, nearly neat paint',Dark:'your darks, one confident pass'};
const VDISP={2:[95,32],3:[95,60,24],4:[95,72,46,20],5:[95,78,58,38,16]};
const PAPER=[247,243,234],SEPIA=[74,53,36];
let VS={key:'',lkey:'',W:0,H:0,rgb:null,L:null,lab:null,cnt:null,hist:null,iso:-1,vz:1,vx:0,vy:0,crop:false,loupe:false};
function phInit(){const p=S.ph;if(!p.view){p.view=p.mode=='0'?'c':p.mode=='g'?'g':'v';p.n=['2','3','4','5'].includes(String(p.mode))?String(p.mode):'3'}if(p.simp==null||p.simpV!=2){p.simp=4;p.simpV=2}if(!p.th)p.th={};if(p.lw==null)p.lw=true;if(!p.ws)p.ws='1'}
const vN=()=>Math.max(2,Math.min(5,+S.ph.n||3));
function photo(){phInit();const p=S.ph,n=vN();const g=(k,l)=>seg('ph'+k,l,p[k],'ph','').replace(/data-act="ph"/g,`data-act="ph" data-k="${k}"`);const vv='vlw'.includes(p.view);
const views=[['c','Colour'],['g','Grey'],['v','Values'],['l','Lines'],['w','Washes']];
const fsbar=S.phfs?`<div class="vsfs">${g('view',views)}${vv?g('n',[['2','2'],['3','3'],['4','4'],['5','5']]):''}<button class="chip" data-act="phfs">Done</button></div>`:'';
return `<div class="scr phs ${p.src?'':'nophoto'}"><h1 class="big">Photo</h1><p class="lead">Turn any photo into a clear value plan for line and wash.</p>
<div class="ex"><div class="exL">${p.src?`<div class="${S.phfs?'phfs':''}" id="phwrap">${fsbar}
<div class="vsview" id="vsv"><div class="vsstage" id="vss"><canvas id="cv"></canvas><div class="gridov" id="gov"></div></div>
<div class="loupe" id="loupe"><canvas id="lc" width="300" height="300"></canvas><div class="lt" id="lt"></div></div>
<div class="vsz" id="vsz"></div>${VS.crop?'<div class="vscrop">Crop for paper: drag and pinch the photo</div>':''}</div>
<div class="vleg" id="vleg"></div>
<div class="row phrow" style="justify-content:center;margin-top:6px"><button class="btn ghost sm" id="cmp">Hold for original</button><button class="chip ${VS.crop?'on':''}" data-vs="crop">${VS.crop?'Done cropping':'Crop for paper'}</button>${S.phfs?'':`<button class="chip" data-act="phfs">${I.expand} Full screen</button>`}</div></div>
<p class="note" id="cap"></p><p class="note vshelp">Pinch or double-tap to zoom in. Press and hold anywhere to read its value and see how to mix that colour from your tin. Tap a shape, or a value below, to see every part with that value.</p>`
:`<div class="phempty"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="fv3" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="discrete" tableValues=".2 .58 .95"/><feFuncG type="discrete" tableValues=".2 .56 .93"/><feFuncB type="discrete" tableValues=".21 .54 .89"/></feComponentTransfer></filter></svg>
<div class="phdemo"><img src="img/lsn/qsun-4.webp" alt=""><img class="v3" src="img/lsn/qsun-4.webp" alt=""><i></i><span class="l">Photo</span><span class="r">3 values</span></div>
<h3>See the lights, middles and darks</h3><p class="note">Pick any photo. It becomes three to five simple values you can paint from.</p>
<div class="row"><label class="btn" style="cursor:pointer">Choose a photo<input type="file" accept="image/*" data-act="file" style="display:none"></label><button class="btn ghost" data-act="sample">Try a sample</button></div></div>`}</div>
<div class="exR">${p.src?`<label class="btn ghost sm" style="margin-bottom:14px;cursor:pointer">Change photo<input type="file" accept="image/*" data-act="file" style="display:none"></label>`:''}
<div class="ctl"><div class="eyebrow">View</div>${g('view',views)}</div>
${vv?`<div class="ctl"><div class="eyebrow">How many values</div>${g('n',[['2','2'],['3','3'],['4','4'],['5','5']])}</div>
<div class="ctl"><div class="eyebrow" style="display:flex;justify-content:space-between;align-items:center">Where the values split<button class="chip sm" data-vs="auto">Auto</button></div>
<div class="vbar" id="vbar"><canvas id="vhist"></canvas><div class="vgrad"></div><div class="vsegs" id="vsegs"></div>${Array.from({length:n-1},(_,k)=>`<div class="vh" data-h="${k}"><span></span></div>`).join('')}</div>
<p class="note" style="margin:6px 0 0">Light on the left, dark on the right. Drag a handle to move a split. Auto finds the natural breaks in this photo.</p></div>`:''}
${p.view=='w'?`<div class="ctl"><div class="eyebrow">Wash</div>${g('ws',Array.from({length:n-1},(_,k)=>[String(k+1),String(k+1)]).concat([['all','All']]))}<p class="note" id="wtip" style="margin:8px 0 0"></p></div>`:''}
${p.view=='l'?`<div class="sw"><span>Light washes under the lines</span><input class="tg" type="checkbox" data-vs="lw" ${p.lw?'checked':''} aria-label="Washes under lines"></div>`:''}
${p.view!='c'?`<div class="ctl"><div class="eyebrow">Simplify <span id="smv">${p.simp}</span> <span class="note" style="text-transform:none;letter-spacing:0">(right = bigger, simpler shapes)</span></div><input type="range" min="0" max="10" step="1" value="${p.simp}" data-vs="simp" class="rng"></div>`:''}
<div class="ctl"><div class="eyebrow">Paper</div>${g('paper',[['A6','A6'],['A5','A5'],['A4','A4'],['S','Square'],['C','Custom']])}</div>
${p.paper=='C'?`<div class="row" style="margin-bottom:14px"><input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.cw}" data-act="cw" aria-label="Width in cm"> × <input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.ch}" data-act="ch" aria-label="Height in cm"> cm</div>`:p.paper!='S'?`<div class="ctl">${g('ori',[['P','Portrait'],['L','Landscape']])}</div>`:''}
<div class="ctl"><div class="eyebrow">Grid</div>${g('grid',[['0','Off'],['3','Thirds'],['2','2 cm'],['1','1 cm']])}</div>
<div class="sw"><span>Mirror</span><input class="tg" type="checkbox" data-act="mir" ${p.mir?'checked':''} aria-label="Mirror"></div></div></div></div>`}
function loadSrc(s){imgOK=false;img.onload=()=>{imgOK=true;VS.key='';draw()};img.src=s}
/* multi-level Otsu on a 101-bin L* histogram: the natural breaks of this photo */
function otsu(h,k){const B=h.length,P=new Float64Array(B+1),Q=new Float64Array(B+1);for(let i=0;i<B;i++){P[i+1]=P[i]+h[i];Q[i+1]=Q[i]+h[i]*i}
 const cost=(a,b)=>{const w=P[b]-P[a];if(w<=0)return 0;const m=Q[b]-Q[a];return m*m/w};
 const dp=Array.from({length:k+1},()=>new Float64Array(B+1).fill(-1)),bk=Array.from({length:k+1},()=>new Int32Array(B+1));
 for(let b=1;b<=B;b++)dp[1][b]=cost(0,b);
 for(let c=2;c<=k;c++)for(let b=c;b<=B;b++){let best=-1,bi=c-1;for(let a=c-1;a<b;a++){const v=dp[c-1][a]+cost(a,b);if(v>best){best=v;bi=a}}dp[c][b]=best;bk[c][b]=bi}
 const cuts=[];let b=B;for(let c=k;c>1;c--){b=bk[c][b];cuts.unshift(b)}return cuts}
function vThresh(){const p=S.ph,n=vN();let t=p.th[n];if(!t||t.length!=n-1){t=VS.hist?otsu(VS.hist,n).map(c=>c-.5):Array.from({length:n-1},(_,k)=>100-(k+1)*100/n)}
 // thresholds are stored in L* (0 dark .. 100 light); values count from light (1) to dark (n)
 return t.slice().sort((a,b)=>a-b)}
/* majority filter for small label counts, using an integral image per label */
function modeFilter(lab,W,H,n,r){if(r<1)return lab;const I=new Int32Array((W+1)*(H+1)),best=new Int32Array(W*H),bl=new Uint8Array(W*H),W1=W+1;
 for(let v=0;v<n;v++){I.fill(0);for(let y=0;y<H;y++){let row=0;const o=y*W;for(let x=0;x<W;x++){row+=lab[o+x]==v?1:0;I[(y+1)*W1+x+1]=I[y*W1+x+1]+row}}
  for(let y=0;y<H;y++){const y0=Math.max(0,y-r),y1=Math.min(H,y+r+1);for(let x=0;x<W;x++){const x0=Math.max(0,x-r),x1=Math.min(W,x+r+1),c=I[y1*W1+x1]-I[y0*W1+x1]-I[y1*W1+x0]+I[y0*W1+x0],i=y*W+x;if(c>best[i]){best[i]=c;bl[i]=v}}}}
 return bl}
/* merge specks smaller than minA into their most common neighbour */
function despeckle(lab,W,H,n,minA){if(minA<2)return lab;const N=W*H,comp=new Int32Array(N).fill(-1),order=new Int32Array(N),st=[],start=[],len=[],val=[];let o=0,c=0;
 for(let i=0;i<N;i++){if(comp[i]>=0)continue;const v=lab[i];start.push(o);val.push(v);comp[i]=c;st.push(i);let l=0;
  while(st.length){const j=st.pop();order[o++]=j;l++;const x=j%W;if(x>0&&comp[j-1]<0&&lab[j-1]==v){comp[j-1]=c;st.push(j-1)}if(x<W-1&&comp[j+1]<0&&lab[j+1]==v){comp[j+1]=c;st.push(j+1)}if(j>=W&&comp[j-W]<0&&lab[j-W]==v){comp[j-W]=c;st.push(j-W)}if(j<N-W&&comp[j+W]<0&&lab[j+W]==v){comp[j+W]=c;st.push(j+W)}}
  len.push(l);c++}
 const idx=[...Array(c).keys()].filter(k=>len[k]<minA).sort((a,b)=>len[a]-len[b]),cnt=new Int32Array(n);
 for(const k of idx){cnt.fill(0);for(let q=start[k];q<start[k]+len[k];q++){const j=order[q],x=j%W,nb=[x>0?j-1:-1,x<W-1?j+1:-1,j>=W?j-W:-1,j<N-W?j+W:-1];for(const m of nb)if(m>=0&&comp[m]!=k)cnt[lab[m]]++}
  let bv=-1,bc=0;for(let v=0;v<n;v++)if(cnt[v]>bc){bc=cnt[v];bv=v}if(bv<0)continue;for(let q=start[k];q<start[k]+len[k];q++){const j=order[q];lab[j]=bv;comp[j]=-2}}
 return lab}
/* stage 1: crop + lightness + smoothing (cached); stage 2: values (fast, re-run when splits move) */
function vsPrep(fast){const p=S.ph,[w,h]=paperDims(),ar=w/h,LONG=fast?520:1000,W=ar>=1?LONG:Math.round(LONG*ar),H=ar>=1?Math.round(LONG/ar):LONG;
 const [sx,sy,sw,sh]=srcRect(),key=[W,H,sx|0,sy|0,sw|0,sh|0,p.mir,p.simp,img.src.slice(-40)].join();
 if(VS.key==key)return false;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';
 x.save();if(p.mir){x.translate(W,0);x.scale(-1,1)}x.drawImage(img,sx,sy,sw,sh,0,0,W,H);x.restore();const d=x.getImageData(0,0,W,H).data,N=W*H,L=new Float32Array(N);
 for(let i=0;i<N;i++){const j=i*4;L[i]=Lstar(.2126*LIN[d[j]]+.7152*LIN[d[j+1]]+.0722*LIN[d[j+2]])}
 const sc=Math.max(W,H)/1000,L0=L.slice();gauss(L0,W,H,.7*sc);gauss(L,W,H,.9*sc);const s=+p.simp,gr=Math.max(1,Math.round((2+s*2)*sc)),ge=(4+s*2.5)**2;let G=guided(L,W,H,gr,ge);if(s>0)G=guided(G,W,H,gr,ge);L.set(G);const hist=new Float64Array(101);for(let i=0;i<N;i++)hist[Math.max(0,Math.min(100,Math.round(L[i])))]++;
 Object.assign(VS,{key,lkey:'',W,H,rgb:d,L,L0,hist,sc});return true}
/* edge-preserving smoothing (guided filter): flattens texture, keeps real edges such as roofs, walls, skylines */
function bmean(a,W,H,r){const t=new Float32Array(a.length),o=new Float32Array(a.length);boxH(a,t,W,H,r);boxV(t,o,W,H,r);return o}
function guided(I,W,H,r,eps){const N=I.length,II=new Float32Array(N);for(let i=0;i<N;i++)II[i]=I[i]*I[i];const m=bmean(I,W,H,r),m2=bmean(II,W,H,r),A=new Float32Array(N),B=new Float32Array(N);
 for(let i=0;i<N;i++){const v=m2[i]-m[i]*m[i],a=v/(v+eps);A[i]=a;B[i]=m[i]-a*m[i]}const mA=bmean(A,W,H,r),mB=bmean(B,W,H,r),q=new Float32Array(N);for(let i=0;i<N;i++)q[i]=mA[i]*I[i]+mB[i];return q}
function vsValues(){const p=S.ph,n=vN(),th=vThresh(),key=VS.key+'|'+n+'|'+th.map(t=>t.toFixed(1)).join(',');if(VS.lkey==key)return;
 const {W,H,L,sc}=VS,N=W*H;let lab=new Uint8Array(N);for(let i=0;i<N;i++){let q=0;while(q<th.length&&L[i]>th[q])q++;lab[i]=n-1-q}  // 0 = lightest
 const s=+p.simp;lab=modeFilter(lab,W,H,n,Math.round((1+s*.3)*sc));lab=despeckle(lab,W,H,n,Math.round((8+s*s*9)*sc*sc));lab=modeFilter(lab,W,H,n,Math.max(1,Math.round(1.5*sc)));
 const cnt=new Int32Array(n);for(let i=0;i<N;i++)cnt[lab[i]]++;Object.assign(VS,{lab,cnt,lkey:key,th})}
function grey(Lv){const g=GREY[Math.max(0,Math.min(1000,Math.round(Lv*10)))];return[g,g,g]}
function vsRender(){const cv=$('#cv');if(!cv)return;const p=S.ph,{W,H,rgb,L0,lab}=VS,n=vN();if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
 const x=cv.getContext('2d'),out=x.createImageData(W,H),o=out.data,N=W*H,view=S.cmp?'c':p.view,iso=VS.iso;
 const pal=VDISP[n].map(grey),wsN=p.ws=='all'?n-1:+p.ws;
 for(let i=0;i<N;i++){const j=i*4;let r,g,b;
  if(view=='c'){r=rgb[j];g=rgb[j+1];b=rgb[j+2]}
  else if(view=='g'){[r,g,b]=grey(L0[i])}
  else{const v=lab[i];
   if(view=='v'){[r,g,b]=pal[v]}
   else if(view=='w'){// washes build up from light to dark: wash k covers every value >= k
    const k=Math.min(v,wsN),c=k==0?PAPER:grey(VDISP[n][k]);const t=v>wsN&&k==wsN?1:1;[r,g,b]=[c[0]*t,c[1]*t,c[2]*t];if(k==wsN&&k>0){r=r*.92+SEPIA[0]*.08;g=g*.92+SEPIA[1]*.08;b=b*.92+SEPIA[2]*.08}}
   else{const c=p.lw?pal[v].map((q,m)=>PAPER[m]+(q-PAPER[m])*.35):PAPER;[r,g,b]=c}
   if(iso>=0&&v!=iso){r=r*.25+PAPER[0]*.75;g=g*.25+PAPER[1]*.75;b=b*.25+PAPER[2]*.75}}
  o[j]=r;o[j+1]=g;o[j+2]=b;o[j+3]=255}
 if(view=='l'||(view!='c'&&view!='g'&&iso>=0)){// outlines between value shapes: the drawing for line and wash
  const lw=Math.max(1,Math.round(1.2*VS.sc));for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){const i=y*W+xx,v=lab[i];const e=(xx<W-1&&lab[i+1]!=v)||(y<H-1&&lab[i+W]!=v);if(!e)continue;
   if(view!='l'&&!(v==iso||(xx<W-1&&lab[i+1]==iso)||(y<H-1&&lab[i+W]==iso)))continue;
   for(let dy=0;dy<lw;dy++)for(let dx=0;dx<lw;dx++){const q=((Math.min(H-1,y+dy))*W+Math.min(W-1,xx+dx))*4;if(view=='l'){o[q]=SEPIA[0];o[q+1]=SEPIA[1];o[q+2]=SEPIA[2]}else{o[q]=176;o[q+1]=74;o[q+2]=48}}}}
 x.putImageData(out,0,0)}
function vsLegend(){const el=$('#vleg');if(!el)return;const p=S.ph;if('vlw'.indexOf(p.view)<0||!VS.cnt){el.innerHTML='';return}const n=vN(),N=VS.W*VS.H,nm=VNAMES[n];
 el.innerHTML=nm.map((m,v)=>{const g=grey(VDISP[n][v]);return `<button class="vchip ${VS.iso==v?'on':''}" data-vs="iso" data-v="${v}"><i style="background:rgb(${g})"></i><b>${v+1}</b><span>${m}</span><small>${Math.round(VS.cnt[v]/N*100)}%</small></button>`}).join('');
 const wt=$('#wtip');if(wt){const k=p.ws=='all'?n-1:+p.ws;wt.textContent=p.ws=='all'?'All washes together: this is your finished value plan.':`Wash ${k}: paint everything shown at value ${k+1} and darker with ${VTIP[nm[k]]}. ${k==1?'Keep the paper white where it shows.':'Let the wash before it dry first.'}`}}
function vsBar(){const bar=$('#vbar');if(!bar||!VS.hist)return;const n=vN(),th=vThresh(),hc=$('#vhist'),wd=bar.clientWidth,ht=46,d=Math.min(2,devicePixelRatio||1);
 hc.width=wd*d;hc.height=ht*d;hc.style.width=wd+'px';hc.style.height=ht+'px';const x=hc.getContext('2d');x.scale(d,d);const h=VS.hist;let mx=0;for(let i=0;i<101;i++)mx=Math.max(mx,h[i]);
 x.fillStyle='rgba(242,242,239,.55)';x.beginPath();x.moveTo(0,ht);for(let i=0;i<=100;i++){const L=100-i,y=ht-Math.sqrt(h[L]/mx)*ht*.95;x.lineTo(i/100*wd,y)}x.lineTo(wd,ht);x.fill();
 const segs=$('#vsegs'),N=VS.W*VS.H,edges=[100].concat(th.slice().reverse()).concat([0]);segs.innerHTML=VNAMES[n].map((m,v)=>{const a=(100-edges[v])/100*100,b=(100-edges[v+1])/100*100;return `<span style="left:${a}%;width:${b-a}%">${v+1}</span>`}).join('');
 $$('#vbar .vh').forEach(hd=>{const k=+hd.dataset.h,t=th.slice().reverse()[k];hd.style.left=(100-t)+'%'})}
let vsQ=0;
function draw(fast){const cv=$('#cv');if(!cv||!imgOK)return;phInit();vsPrep(fast);if('vlw'.includes(S.ph.view))vsValues();vsRender();vsLegend();vsBar();vsGrid();vsFit();vsApplyView()}
const drawSoon=fast=>{cancelAnimationFrame(vsQ);vsQ=requestAnimationFrame(()=>draw(fast))};
function vsGrid(){const p=S.ph,[w,h]=paperDims(),gv=$('#gov'),gr=p.grid;if(!gv)return;gv.style.backgroundImage='none';gv.style.boxShadow='none';
 if(gr!='0'){const cm=gr=='3'?null:+gr;const bw=cm?cm/w*100:33.333,bh=cm?cm/h*100:33.333;gv.style.backgroundImage='linear-gradient(to right,rgba(176,74,48,.36) 1px,transparent 1px),linear-gradient(to bottom,rgba(176,74,48,.36) 1px,transparent 1px)';gv.style.backgroundSize=`${bw}% ${bh}%`;gv.style.boxShadow='inset 0 0 0 1px rgba(176,74,48,.36)'}
 const nm=p.paper=='C'?'Custom':{A6:'A6',A5:'A5',A4:'A4',S:'Square'}[p.paper];$('#cap').textContent=`${nm} · ${+w.toFixed(1)} × ${+h.toFixed(1)} cm`+(gr=='0'?'':gr=='3'?' · thirds':` · each square is ${gr} cm on your paper`)}
function vsFit(){const v=$('#vsv'),cv=$('#cv');if(!v||!cv||!VS.W)return;if(!v.closest('.phfs')){const mh=Math.max(320,innerHeight-330),want=Math.max(240,Math.min(mh,v.clientWidth*VS.H/VS.W+16));if(Math.abs(v.clientHeight-want)>2)v.style.height=want+'px'}else v.style.height='';const sc=Math.min(v.clientWidth/VS.W,v.clientHeight/VS.H);cv.style.width=Math.floor(VS.W*sc)+'px';cv.style.height=Math.floor(VS.H*sc)+'px'}
addEventListener('resize',()=>{if(S.scr=='photo'){vsFit();vsApplyView();vsBar()}});
/* view zoom and pan, independent of the paper crop */
function vsClamp(){const v=$('#vsv'),s=$('#vss');if(!v||!s)return;const vw=v.clientWidth,vh=v.clientHeight,sw=s.offsetWidth*VS.vz,sh=s.offsetHeight*VS.vz;
 const mx=Math.max(0,(sw-vw)/2),my=Math.max(0,(sh-vh)/2);VS.vx=Math.max(-mx,Math.min(mx,VS.vx));VS.vy=Math.max(-my,Math.min(my,VS.vy))}
function vsApplyView(anim){const s=$('#vss');if(!s)return;vsClamp();s.style.transition=anim?'transform .45s cubic-bezier(.22,1,.36,1)':'none';s.style.transform=`translate(${VS.vx}px,${VS.vy}px) scale(${VS.vz})`;const z=$('#vsz');if(z){z.textContent=VS.vz>1.05?VS.vz.toFixed(1)+'×':'';z.classList.toggle('on',VS.vz>1.05)}}
function vsPoint(e){const cv=$('#cv'),r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*VS.W,y:(e.clientY-r.top)/r.height*VS.H,in:e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}}
function vsLoupe(e){const lp=$('#loupe'),cv=$('#cv');if(!lp||!VS.L)return;const v=$('#vsv').getBoundingClientRect(),pt=vsPoint(e);if(!pt.in){lp.classList.remove('on');return}
 const lc=$('#lc'),x=lc.getContext('2d'),R=150,span=150/3*VS.W/cv.getBoundingClientRect().width;
 x.imageSmoothingEnabled=false;x.clearRect(0,0,300,300);x.save();x.beginPath();x.arc(R,R,R,0,7);x.clip();x.fillStyle='#fff';x.fillRect(0,0,300,300);x.drawImage(cv,pt.x-span/2,pt.y-span/2,span,span,0,0,300,300);x.restore();
 x.strokeStyle='rgba(176,74,48,.9)';x.lineWidth=2;x.beginPath();x.moveTo(R-14,R);x.lineTo(R+14,R);x.moveTo(R,R-14);x.lineTo(R,R+14);x.stroke();
 const i=Math.max(0,Math.min(VS.W*VS.H-1,(Math.floor(pt.y)*VS.W+Math.floor(pt.x)))),Lv=VS.L0[i],j=i*4,n=vN();let rr=0,gg=0,bb=0,c=0;
 for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const xx=Math.floor(pt.x)+dx,yy=Math.floor(pt.y)+dy;if(xx<0||yy<0||xx>=VS.W||yy>=VS.H)continue;const q=(yy*VS.W+xx)*4;rr+=VS.rgb[q];gg+=VS.rgb[q+1];bb+=VS.rgb[q+2];c++}
 const col=`rgb(${rr/c|0},${gg/c|0},${bb/c|0})`;let txt;
 if(VS.lab&&'vlw'.includes(S.ph.view)){const vv=VS.lab[i],nm=VNAMES[n][vv];txt=`<i style="background:${col}"></i><i style="background:rgb(${grey(VDISP[n][vv])})"></i><div><b>Value ${vv+1} of ${n} · ${nm}</b><span>${VTIP[nm][0].toUpperCase()+VTIP[nm].slice(1)} · lightness ${Math.round(Lv)}</span></div>`}
 else{const q=Math.round((100-Lv)/10);txt=`<i style="background:${col}"></i><i style="background:rgb(${grey(Lv)})"></i><div><b>Lightness ${Math.round(Lv)} of 100</b><span>${Lv>85?'Near paper white':Lv>62?'Light':Lv>40?'Middle':Lv>22?'Dark':'Darkest'} · step ${Math.min(10,Math.max(1,q))} on a 10-step scale</span></div>`}
 VS.mcol=[rr/c|0,gg/c|0,bb/c|0];{const m=mixFor(VS.mcol);txt+=`<div class="lmix">${m.white?'Leave the paper white':'Mix · '+mixShort(m)+' · '+mStr(m)}</div>`}$('#lt').innerHTML=txt;const lx=e.clientX-v.left,ly=e.clientY-v.top;const LX=Math.max(80,Math.min(v.width-80,lx));lp.style.left=LX+'px';{const sx=v.left+LX,lo=sx-135,hi=sx+135,dx=lo<8?8-lo:hi>innerWidth-8?innerWidth-8-hi:0;$('#lt').style.transform=`translateX(${dx}px)`}lp.style.top=(ly-170<0?ly+40:ly-170)+'px';lp.classList.add('on')}
function showMix(rgb){let el=$('#mixc');if(!el){el=document.createElement('div');el.className='mixc';el.id='mixc';el.setAttribute('role','dialog');el.setAttribute('aria-label','How to mix this');document.body.appendChild(el);el.getBoundingClientRect()}const m=mixFor(rgb),st=MSTR[m.lo],cl=m.de<4?'Very close':m.de<9?'Close':'As near as your tin gets',chips=m.ws.map(w=>`<span class="mxp"><i style="background:rgb(${TIN[w[0]][1]})"></i>${TIN[w[0]][0]}</span>`).join('');
 if(m.white){el.innerHTML=`<div class="mxsw"><i style="background:rgb(${rgb})"></i><i style="background:rgb(${MPAP})"></i><small>Photo</small><small>Paper</small></div><div class="mxt"><div class="eyebrow">How to mix this</div><b>Leave the paper white</b><span>This is a near-white light. Paint around it and let the paper do the work. That is how watercolour shows its brightest lights.</span></div><button class="ib mxx" data-act="mixx" aria-label="Close">${IC.x}</button>`;el.classList.add('on');return}
 el.innerHTML=`<div class="mxsw"><i style="background:rgb(${rgb})"></i><i style="background:rgb(${m.c})"></i><small>Photo</small><small>Your mix</small></div><div class="mxt"><div class="eyebrow">How to mix this</div><b>${mixWords(m).join(' + ')}</b><div class="mxc">${chips}</div><span>${m.half?`Between Strength ${m.lo+1} and ${m.lo+2} (${st[0]} and ${MSTR[m.lo+1][0]}): a little more water than ${MSTR[m.lo+1][2]}.`:`Strength ${m.lo+1} · ${st[0]}: ${st[2]}.`} ${cl}.${m.dark?' Watercolour cannot go this dark: use Strength 5 and keep it small.':''}${m.ws.length>1?' Mix in the lid, test on scrap.':''}</span></div><button class="ib mxx" data-act="mixx" aria-label="Close">${IC.x}</button>`;
 el.classList.add('on')}
function wirePhoto(){const vv=$('#vsv'),cv=$('#cv');if(!vv||!cv)return;{const mc=$('#mixc');mc&&mc.remove()}phInit();const pts=new Map();let d0=0,z0=1,c0=null,hold=0,moved=false,lastTap=0,downAt=null,mid0=null,v0=null;
 const dist=()=>{const v=[...pts.values()];return Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y)},mid=()=>{const v=[...pts.values()];return{x:(v[0].x+v[1].x)/2,y:(v[0].y+v[1].y)/2}};
 vv.addEventListener('pointerdown',e=>{vv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;downAt={x:e.clientX,y:e.clientY,t:performance.now()};
  if(pts.size==2){clearTimeout(hold);VS.loupe=false;$('#loupe').classList.remove('on');d0=dist();z0=VS.crop?S.ph.z:VS.vz;mid0=mid();v0={x:VS.vx,y:VS.vy}}
  else if(!VS.crop){hold=setTimeout(()=>{VS.loupe=true;vsLoupe(e)},320)}});
 vv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o||!imgOK)return;if(Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y)>8){moved=true;if(!VS.loupe)clearTimeout(hold)}
  if(VS.loupe&&pts.size==1){vsLoupe(e);o.x=e.clientX;o.y=e.clientY;return}
  const p=S.ph,r=cv.getBoundingClientRect();
  if(VS.crop){if(pts.size==1){const [,,sw,sh]=srcRect();let dx=(e.clientX-o.x)/r.width*sw,dy=(e.clientY-o.y)/r.height*sh;if(p.mir)dx=-dx;p.cx-=dx/img.naturalWidth;p.cy-=dy/img.naturalHeight}
   o.x=e.clientX;o.y=e.clientY;if(pts.size==2){const dd=dist();if(d0>0)p.z=Math.max(1,Math.min(5,z0*dd/d0))}drawSoon(true);return}
  if(pts.size==1&&VS.vz>1){VS.vx+=e.clientX-o.x;VS.vy+=e.clientY-o.y;vsApplyView()}
  o.x=e.clientX;o.y=e.clientY;
  if(pts.size==2){const dd=dist(),m=mid(),nz=Math.max(1,Math.min(10,z0*dd/d0)),vr=vv.getBoundingClientRect(),cx=mid0.x-vr.left-vr.width/2,cy=mid0.y-vr.top-vr.height/2;
   VS.vx=(v0.x-cx)*nz/z0+cx+(m.x-mid0.x);VS.vy=(v0.y-cy)*nz/z0+cy+(m.y-mid0.y);VS.vz=nz;vsApplyView()}});
 const up=e=>{if(!pts.delete(e.pointerId))return;clearTimeout(hold);if(VS.loupe&&!pts.size){VS.loupe=false;$('#loupe').classList.remove('on');if(VS.mcol)showMix(VS.mcol);return}
  if(pts.size==1){d0=0;const v=[...pts.values()][0];downAt={x:v.x,y:v.y,t:0};moved=true}
  if(!pts.size){if(VS.crop){savePh();drawSoon(false);return}
   if(!moved&&performance.now()-downAt.t<300){const now=performance.now();
    if(now-lastTap<300){clearTimeout(VS.tapT);const vr=vv.getBoundingClientRect(),cx=e.clientX-vr.left-vr.width/2,cy=e.clientY-vr.top-vr.height/2;if(VS.vz>1.2){VS.vz=1;VS.vx=VS.vy=0}else{const nz=3;VS.vx=(VS.vx-cx)*nz/VS.vz;VS.vy=(VS.vy-cy)*nz/VS.vz;VS.vz=nz}vsApplyView(true);lastTap=0}
    else{lastTap=now;const ev={clientX:e.clientX,clientY:e.clientY};VS.tapT=setTimeout(()=>{if(!VS.lab||!'vlw'.includes(S.ph.view))return;const pt=vsPoint(ev);if(!pt.in)return;const v=VS.lab[Math.floor(pt.y)*VS.W+Math.floor(pt.x)];VS.iso=VS.iso==v?-1:v;vsRender();vsLegend()},300)}}}};
 ['pointerup','pointercancel'].forEach(t=>vv.addEventListener(t,up));
 vv.addEventListener('wheel',e=>{e.preventDefault();if(VS.crop){S.ph.z=Math.max(1,Math.min(5,S.ph.z*Math.exp(-e.deltaY/400)));drawSoon(false);savePh();return}const vr=vv.getBoundingClientRect(),cx=e.clientX-vr.left-vr.width/2,cy=e.clientY-vr.top-vr.height/2,nz=Math.max(1,Math.min(10,VS.vz*Math.exp(-e.deltaY/300)));VS.vx=(VS.vx-cx)*nz/VS.vz+cx;VS.vy=(VS.vy-cy)*nz/VS.vz+cy;VS.vz=nz;vsApplyView()},{passive:false});
 vv.addEventListener('mousemove',e=>{if(e.altKey)vsLoupe(e)});
 const cb=$('#cmp');if(cb){const on=()=>{S.cmp=true;vsRender()},off=()=>{if(S.cmp){S.cmp=false;vsRender()}};cb.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(t=>cb.addEventListener(t,off))}
 // split handles
 $$('#vbar .vh').forEach(hd=>{hd.addEventListener('pointerdown',e=>{e.preventDefault();hd.setPointerCapture(e.pointerId);hd.classList.add('drag');const bar=$('#vbar').getBoundingClientRect(),n=vN(),k=+hd.dataset.h;
  const mv=ev=>{let t=vThresh().slice().reverse();const L=100-Math.max(0,Math.min(100,(ev.clientX-bar.left)/bar.width*100));const hi=k>0?t[k-1]-2:99,lo=k<t.length-1?t[k+1]+2:1;t[k]=Math.max(lo,Math.min(hi,L));S.ph.th[n]=t.slice().reverse();drawSoon(false)};
  const end=()=>{hd.classList.remove('drag');hd.removeEventListener('pointermove',mv);savePh()};hd.addEventListener('pointermove',mv);hd.addEventListener('pointerup',end,{once:true});hd.addEventListener('pointercancel',end,{once:true})})});
 // value-study controls
 $('.phs').addEventListener('click',e=>{const t=e.target.closest('[data-vs]');if(!t)return;const a=t.dataset.vs;
  if(a=='auto'){delete S.ph.th[vN()];savePh();VS.lkey='';draw()}
  if(a=='iso'){const v=+t.dataset.v;VS.iso=VS.iso==v?-1:v;vsRender();vsLegend()}
  if(a=='crop'){VS.crop=!VS.crop;if(VS.crop){VS.vz=1;VS.vx=VS.vy=0}render(true)}});
 $('.phs').addEventListener('input',e=>{const t=e.target;if(t.dataset.vs=='simp'){S.ph.simp=+t.value;$('#smv').textContent=t.value;drawSoon(true)}});
 $('.phs').addEventListener('change',e=>{const t=e.target;if(t.dataset.vs=='simp'){savePh();drawSoon(false)}if(t.dataset.vs=='lw'){S.ph.lw=t.checked;savePh();vsRender()}});
 VS.iso=-1;if(VS.crop){VS.vz=1;VS.vx=VS.vy=0}}


/* ---------- Your paintings, rating, self-marking and Compare ---------- */
let MY=load('fw.my',{}),RATE=load('fw.rate',{});
const myList=()=>Object.entries(MY).filter(([id])=>F.some(f=>f[0]==id)).sort((a,b)=>b[1].t-a[1].t);
const rated=id=>RATE[id]&&RATE[id].d==dk(todayD())?RATE[id].r:-1;
const pendMsg=()=>S.pendLv>S.lv?`Nice. The next drawing moves looser, to ${LV[S.pendLv]}.`:S.pendLv<S.lv?`The next drawing steps back to ${LV[S.pendLv]}. That's how it sticks.`:`Staying at ${LV[S.lv]}. Keep going.`;
const IDB=(()=>{let p;const db=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('fw',1);r.onupgradeneeded=()=>r.result.createObjectStore('my');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const run=(m,f)=>db().then(d=>new Promise(res=>{const t=d.transaction('my',m),q=f(t.objectStore('my'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>res(null)})).catch(()=>null);
return{get:k=>run('readonly',s=>s.get(k)),set:(k,v)=>run('readwrite',s=>s.put(v,k)),del:k=>run('readwrite',s=>s.delete(k)),keys:()=>run('readonly',s=>s.getAllKeys())}})();
/* ---------- Attempts: every photo of your painting, kept beside its reference ---------- */
let ATT=load('fw.att',{});const attSave=()=>save('fw.att',ATT);
async function attAdd(ref,blob,meta){const t=Date.now(),k='A:'+ref+':'+t;await IDB.set(k,blob);(ATT[ref]=ATT[ref]||[]).push(Object.assign({k,t,d:dk(todayD())},meta||{}));attSave();return k}
const attOf=ref=>(ATT[ref]||[]).slice().sort((a,b)=>b.t-a.t);
const attGet=(ref,k)=>(ATT[ref]||[]).find(x=>x.k==k);
function refInfo(ref){if(ref.startsWith('L:')){const [,k,x]=ref.split(':');if(BQ(k)){const A=k=='b'?BX:k=='w'?WX:k=='o'?OX:QX,i=A.findIndex(o=>o.k==x);if(i<0)return null;return{kind:'l',k,i,title:A[i].t,sub:k=='b'?'Basics '+(i+1):k=='w'?'Three ways':'Quick landscape',img:heroOf(k,i,A[i])}}if(k=='m'){const i=MS.findIndex(m=>m.k==x);if(i<0)return null;return{kind:'l',k,i,title:MS[i].n,sub:'Masters lesson',img:`img/lsn/${x}-4.webp`}}
  const i=+x;if(!LS[i]||!L[i])return null;const st=LS[i].steps;return{kind:'l',k,i,title:L[i][0],sub:'Course day '+(i+1),img:limg(LS[i].hero)||limg(st[st.length-1][0])}}
 const fi=F.findIndex(f=>f[0]==ref);if(fi<0)return null;return{kind:'d',fi,title:F[fi][1],sub:CATS[F[fi][3]][1],img:null}}
const attAll=()=>Object.entries(ATT).flatMap(([ref,a])=>a.map(x=>Object.assign({ref},x))).filter(x=>refInfo(x.ref)).sort((a,b)=>b.t-a.t);
const ddmm=d=>d.slice(8)+'/'+d.slice(5,7);
const attLbl=x=>x.d==dk(todayD())?new Date(x.t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}):ddmm(x.d);
const STANDALONE=!!(navigator.standalone||matchMedia('(display-mode: standalone)').matches);
const toastT=m=>{toast(m);setTimeout(()=>{const t=$('.toast');t&&t.textContent==m&&t.remove()},2600)};
function attStrip(ref,cur,title){const a=attOf(ref);if(!a.length)return '';return `<div class="atts"><div class="eyebrow">${title||'Your attempts'} · ${a.length}</div><div class="attrow">${a.map((x,j)=>`<button class="att ${x.k==cur?'on':''}" data-act="attopen" data-ref="${esc(ref)}" data-k="${esc(x.k)}"><img data-att="${esc(x.k)}" alt=""><span>${j==0?'Latest':attLbl(x)}</span></button>`).join('')}</div></div>`}
function fillAtt(){$$('img[data-att]').forEach(el=>IDB.get(el.dataset.att).then(b=>{if(b)el.src=URL.createObjectURL(b)}))}
function shrink(file){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>res(b||file),'image/jpeg',.82)};im.onerror=()=>res(file);im.src=u})}
(async()=>{if(load('fw.attmig',0))return;try{for(const [id,m] of Object.entries(MY)){if(ATT[id]&&ATT[id].length)continue;const b=await IDB.get(id);if(b){const t=m.t||Date.now(),k='A:'+id+':'+t;await IDB.set(k,b);ATT[id]=[{k,t,d:m.d||dk(todayD()),lv:m.lv,sc:m.sc,ck:m.ck}]}}
 for(const k of (await IDB.keys())||[]){if(typeof k=='string'&&k.startsWith('L:')&&!(ATT[k]&&ATT[k].length)){const b=await IDB.get(k);if(b){const t=Date.now(),ak='A:'+k+':'+t;await IDB.set(ak,b);ATT[k]=[{k:ak,t,d:dk(todayD())}]}}}
 attSave();save('fw.attmig',1);if(S.scr=='you'||S.scr=='ex'||S.scr=='lstep')render(true)}catch(e){}})();
function applyPend(){if(S.pendLv!=null){S.lv=S.pendLv;save('fw.lv',S.lv);S.pendLv=null}}
let myImg=new Image(),myOK=false,refImg=new Image();
function rectFor(im,ar,v){const iw=im.naturalWidth,ih=im.naturalHeight;let sw=iw,sh=iw/ar;if(sh>ih){sh=ih;sw=ih*ar}sw/=v.z;sh/=v.z;let sx=v.cx*iw-sw/2,sy=v.cy*ih-sh/2;sx=Math.max(0,Math.min(iw-sw,sx));sy=Math.max(0,Math.min(ih-sh,sy));v.cx=(sx+sw/2)/iw;v.cy=(sy+sh/2)/ih;return[sx,sy,sw,sh]}
const CHECKS=['Darkest darks in the same places','Whites of the paper kept','Biggest shape the right size and angle'];
function cmp(){const f=F[S.fig],c=S.cv,m=MY[f[0]]||{},at=attGet(f[0],S.attK),ck=(at&&at.ck)||m.ck||[],na=attOf(f[0]).length;
return `<div class="scr cmps"><div class="exhead"><button class="back" data-act="cmpclose">‹ Drawing</button><span class="count">${esc(f[1])} · ${LV[S.lv]}</span></div>
<h1 class="big">Compare</h1><p class="lead" style="margin-bottom:14px">Drag and pinch your photo to line it up with the reference.</p>
<div class="row" style="margin-bottom:14px">${seg('cvm',[['side','Side by side'],['over','Overlay']],c.mode,'cv').replace(/data-act="cv"/g,'data-act="cv" data-k="mode"')}${seg('cvv',[['0','Colour'],['3','3 values'],['2','Shapes']],c.val,'cv').replace(/data-act="cv"/g,'data-act="cv" data-k="val"')}</div>
${c.mode=='side'?`<div class="pair"><figure><canvas id="cr" width="800" height="600"></canvas><figcaption>Reference</figcaption></figure><figure><canvas id="cm" width="800" height="600" class="pan"></canvas><figcaption>Yours</figcaption></figure></div>`
:`<div class="pair one"><figure><canvas id="co" width="1000" height="750" class="pan"></canvas><figcaption>Reference with yours on top</figcaption></figure></div><div class="eyebrow" style="margin-top:8px">Yours: <span id="opv">${Math.round(c.op*100)}</span>%</div><input type="range" class="rng" min="0" max="1" step="0.01" value="${c.op}" data-act="op">`}
${na?`<div class="cmpatt">${attStrip(f[0],S.attK,at?`Showing ${at.k==attOf(f[0])[0].k?'your latest':'the one from '+attLbl(at)}. Your attempts`:'Your attempts')}</div>`:''}
<div class="card panel" style="margin-top:16px"><div class="eyebrow">Mark yourself. Squint first.</div>
${CHECKS.map((q,i)=>`<div class="sw"><span>${i+1}. ${q}</span><input class="tg" type="checkbox" data-act="ck" data-i="${i}" ${ck[i]?'checked':''} aria-label="${q}"></div>`).join('')}
<p class="note" id="ckmsg" style="margin:10px 0 0">${ckMsg(ck)}</p></div>
<div class="row" style="margin-top:14px"><label class="btn ghost" style="cursor:pointer">Add another photo<input type="file" accept="image/*" data-act="mine" style="display:none"></label><button class="chip" data-act="cvreset">Reset position</button>${at?'<button class="chip" data-act="attdel">Remove this photo</button>':''}</div></div>`}
function ckMsg(ck){const n=ck.filter(Boolean).length,miss=CHECKS.findIndex((q,i)=>!ck[i]);return n==0?'Squint at both, then tick what matches.':n==3?'3 of 3. Try the next level looser.':`${n} of 3. Next time, just work on: ${CHECKS[miss].toLowerCase()}.`}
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
function wireCmp(){const f=F[S.fig];refImg.onload=()=>drawCmp();refImg.src=IMG(f,S.lv);const cv=$('#cm')||$('#co');if(cv)panZoom(cv,S.cv,myImg,cmpSoon,()=>{MY[f[0]]&&(MY[f[0]].v={z:S.cv.z,cx:S.cv.cx,cy:S.cv.cy},save('fw.my',MY))});drawCmp()}
function openMine(fi,blob,fresh){const f=F[fi];S.fig=fi;if(!S.attK||!attGet(f[0],S.attK)){const a=attOf(f[0]);S.attK=a.length?a[0].k:null}const at=attGet(f[0],S.attK);if(at&&at.lv!=null&&!fresh)S.lv=at.lv;if(!S.seq.includes(fi)){S.seq=[fi];S.pos=0}const url=URL.createObjectURL(blob);myOK=false;
const m=MY[f[0]];Object.assign(S.cv,{z:1,cx:.5,cy:.5},!fresh&&m&&m.v?m.v:{});if(!fresh&&m)S.lv=m.lv;
myImg.onload=()=>{myOK=true;drawCmp()};myImg.src=url;stop();S.scr='cmp';render()}
function addMine(file){const f=F[S.fig],u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
c.toBlob(async b=>{if(!b)return;IDB.set(f[0],b);MY[f[0]]={d:dk(todayD()),t:Date.now(),lv:S.lv,r:RATE[f[0]]?RATE[f[0]].r:null,ck:[]};save('fw.my',MY);S.attK=await attAdd(f[0],b,{lv:S.lv,ck:[]});openMine(S.fig,b,true);toastT('Saved beside the reference. Find it later under You.')},'image/jpeg',.82)};im.src=u}
function fillMine(){$$('img[data-my]').forEach(el=>IDB.get(el.dataset.my).then(b=>{if(b)el.src=URL.createObjectURL(b)}))}

/* ---------- Offline: app + previews precached, full drawings saved as you go or all at once ---------- */
const ALLIMG=()=>F.flatMap(f=>[0,1,2,3].map(l=>IMG(f,l)));
let dlRun=false;
async function offline(){const el=$('#offl');if(!el)return;if(!('caches' in window)||!navigator.serviceWorker){el.textContent='This browser cannot save Flow &amp; Wash for offline use.';return}
try{const sh=(await (await caches.open(SHELL)).keys()).length,im=(await (await caches.open(IMGC)).keys()).length,tot=NF*4,need=FW.shellN||0;const e2=$('#offl');if(!e2)return;
const appOK=sh>=need;const bar=$('#dlbar');bar&&(bar.style.width=Math.min(100,im/tot*100)+'%');
e2.innerHTML=(appOK?`${I.check}App and all ${NF.toLocaleString()} previews saved. `:`Saving the app: ${sh} of ${need} files. `)+`Full drawings saved: <b>${im.toLocaleString()} of ${tot.toLocaleString()}</b>. ${im>=tot?'Everything works with no signal.':'Drawings you open save themselves.'}`;
const b=$('#dlbtn');if(b&&im>=tot){b.disabled=true;b.innerHTML=I.check+'All saved'}if(!appOK)setTimeout(offline,2500)}catch(err){el.textContent='Could not check offline storage.'}}
async function dlAll(){if(dlRun)return;dlRun=true;const b=$('#dlbtn');b&&(b.disabled=true,b.textContent='Saving…');
try{const c=await caches.open(IMGC),have=new Set((await c.keys()).map(r=>new URL(r.url).pathname.split('/').slice(-3).join('/'))),todo=ALLIMG().filter(u=>!have.has(u));let k=0,n=todo.length,base=NF*4-n;
const work=async()=>{while(todo.length){const u=todo.shift();try{await c.add(u)}catch(e){}k++;if(k%12==0||!todo.length){const bar=$('#dlbar');bar&&(bar.style.width=((base+k)/(NF*4)*100)+'%');const bt=$('#dlbtn');bt&&(bt.textContent=`Saving ${Math.round((base+k)/(NF*4)*100)}%`)}}};
await Promise.all([1,2,3,4,5,6].map(work))}catch(e){}dlRun=false;offline();const bt=$('#dlbtn');if(bt&&!bt.innerHTML.includes('All saved')){bt.disabled=false;bt.innerHTML=I.dl+'Download all'}}
function toast(msg,fn){let t=$('.toast');if(t)t.remove();t=document.createElement('button');t.className='toast glass';t.textContent=msg;t.onclick=()=>{t.remove();fn&&fn()};document.body.appendChild(t)}

/* ---------- Render ---------- */
const TABS=[['today','Today'],['lib','Library'],['learn','Learn'],['photo','Photo'],['you','You']];
function paint(still){let b;switch(S.scr){case'today':b=today();break;case'lib':b=lib();break;case'learn':b=learn();break;case'you':b=you();break;case'lsn':S.lk='c';S.li=S.lsn;S.scr='lintro';b=lintro();break;case'lintro':b=lintro();break;case'lstep':b=lstep();break;case'photo':b=photo();break;case'cmp':b=cmp();break;case'alb':b=album();break;default:b=S.full?fs():ex()}
const tb=['today','lib','learn','photo','you'].includes(S.scr);
$('#app').innerHTML=b+(tb?tabbar():'');wake(S.scr=='lstep');if(S.scr!='lstep'&&window.speechSynthesis)speechSynthesis.cancel();if(!['lstep','lintro'].includes(S.scr))closeHelp();
const sc=$('.scr');if(sc){if(still)sc.classList.add('still');[...sc.children].forEach((el,n)=>el.style.setProperty('--i',Math.min(n,8)))}
if(S.scr=='photo'&&!S.ph.src&&!S.phTried){S.phTried=1;IDB.get('PH:last').then(b=>{if(b&&!S.ph.src){S.ph.src=URL.createObjectURL(b);render(true)}})}
if(S.scr=='photo'&&S.ph.src){wirePhoto();if(img.src&&imgOK&&img.src.endsWith(S.ph.src.replace(/^\.?\//,'')))draw();else loadSrc(S.ph.src)}
if(S.scr=='lib'&&S.cat==null){offline();fillMine()}
if(S.scr=='you'){fillMine();fillAtt();persist()}
if(S.scr=='ex'||S.scr=='cmp')fillAtt();
if(S.scr=='cmp')wireCmp();
if(S.scr=='alb'){fillMine();wireAlbum();S.albOpen?setTimeout(openCover,380):arrive()}
if(S.scr=='lstep'||S.scr=='lintro')wireStep();
if(S.scr=='ex'){const nx=S.seq[(S.pos+1)%S.seq.length];if(S.seq.length>1){const pre=new Image();pre.src=IMG(F[nx],S.lvSeq?S.lvSeq[(S.pos+1)%S.seq.length]:S.lv)}if(S.full)wireFs();else wireSwipe()}
$$('.sqb').forEach(b=>{const on=()=>{const x=$('#sb');x&&x.classList.add('sq')},off=()=>{const x=$('#sb');x&&x.classList.remove('sq')};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(e=>b.addEventListener(e,off))});
const pk=$('#peek');if(pk){const dn=()=>{$('#sb').classList.remove('hide')},up=()=>{if(S.hid&&!S.reveal)$('#sb').classList.add('hide')};pk.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(e=>pk.addEventListener(e,up))}}
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function render(still){{const mc=document.getElementById('mixc');if(mc&&S.scr!='photo')mc.remove()}const old=blobState();const go=()=>{paint(still);blobs(old)};
if(!still&&document.startViewTransition&&!RM.matches){try{const vt=document.startViewTransition(go);[vt.ready,vt.finished,vt.updateCallbackDone].forEach(x=>x&&x.catch(()=>{}));return}catch(e){}}go()}
function wireSwipe(){const sb=$('#sb');if(!sb||S.seq.length<2)return;let x0=null,y0=0;
sb.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
sb.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)step(dx<0?1:-1)});
sb.addEventListener('pointercancel',()=>{x0=null})}
function stop(){clearInterval(tid);clearInterval(fid);clearInterval(sid);S.run=false;S.hid=false}
function flashOn(){clearInterval(fid);const upd=()=>{const b=$('#sb'),pk=$('#peek');if(b)b.classList.toggle('hide',S.hid&&!S.reveal);if(pk)pk.style.display=S.hid&&!S.reveal?'':'none'};
if(!S.flash||S.reveal||S.sprint){S.hid=false;upd();return}let c=0;S.hid=false;fid=setInterval(()=>{c=(c+1)%13;S.hid=c>=5;upd()},1000)}
function sprintGo(){clearInterval(sid);S.run=true;sid=setInterval(()=>{S.sleft--;if(S.sleft<=0){S.sleft=S.sprint;if(navigator.vibrate)navigator.vibrate(30);step(1,true);return}
const c=$('#spc'),v=$('#spv');c&&(c.style.strokeDashoffset=150.8*(1-S.sleft/S.sprint));v&&(v.textContent=S.sleft)},1000)}
function practise(seq,pos,opt={}){stop();applyPend();S.seq=seq;S.pos=pos||0;S.fig=seq[S.pos];S.dayKey=opt.key||null;S.tip=false;S.sprint=opt.sprint||0;S.sleft=S.sprint;S.lvSeq=opt.lvSeq||null;
if(opt.lv!=null){S.lv=opt.lv}if(opt.tm!=null)S.tm=opt.tm;if(!['ex','cmp'].includes(S.scr))S.from=S.scr;S.scr='ex';render();flashOn();if(S.sprint)sprintGo()}
function step(d,keep){const n=S.seq.length;if(n<2)return;if(!keep){stop()}else{clearInterval(tid);clearInterval(fid)}applyPend();S.pos=(S.pos+d+n)%n;S.fig=S.seq[S.pos];S.dir=d;
if(S.lvSeq){S.tm=[10,5,2,1][S.pos]}if(S.sprint)S.sleft=S.sprint;render(true);flashOn()}
function lessonGo(i,aa){const a=aa||L[i][4]||'';S.lsnFrom=i;
if(a.startsWith('p:')){const [,c,lv,tm,n]=a.split(':');practise(shuffle(catsIdx(c)).slice(0,+n),0,{lv:+lv,tm:+tm})}
else if(a.startsWith('ph:')){S.ph.mode=a.split(':')[1];savePh();S.scr='photo';render()}
else if(a.startsWith('sp:')){const p=a.split(':'),sec=+(S.sprSel||p[1]);practise(shuffle(catsIdx(p[2])).slice(0,40),0,{sprint:sec,lv:sec<=60?2:3})}
else if(a=='lad'){const pool=catsIdx('mp,fr,bt,ms'),fi=pool[Math.random()*pool.length|0];practise([fi,fi,fi,fi],0,{lvSeq:[0,1,2,3],tm:10})}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--x',(e.clientX-r.left)+'px');b.style.setProperty('--y',(e.clientY-r.top)+'px');b.classList.remove('drop');void b.offsetWidth;b.classList.add('drop')},{passive:true});
const leave=()=>{stop();S.full=false;S.sprint=0;S.lvSeq=null;S.lv=load("fw.lv",S.lv);S.scr=S.from||'today';if(S.scr=='ex')S.scr='today';render()};
document.addEventListener('keydown',e=>{if(S.scr=='cmp'&&e.key=='Escape'){S.scr='ex';render();return}if(S.scr=='photo'&&S.phfs&&e.key=='Escape'){S.phfs=false;render(true);return}if(S.scr!='ex'||e.target.tagName=='INPUT')return;if(S.full&&e.key=='Escape'){fsExit();return}if(e.key=='ArrowRight')step(1,!!S.sprint);else if(e.key=='ArrowLeft')step(-1,!!S.sprint);else if(e.key=='Escape')leave()});
document.addEventListener('change',async e=>{const t=e.target;if(!t.matches||!t.matches('input[data-lk]')||!t.files||!t.files[0])return;const lk=t.dataset.lk,b=await shrink(t.files[0]);await IDB.set(lk,b);S.lattK=await attAdd(lk,b);haptic(8);render(true);toastT('Saved beside the example. Find it later under You.')});
document.addEventListener('click',e=>{if(e.target.closest('.btn,.chip,.cat,.day,.sg,.lesson,.drill,.mcard,.lstp')&&navigator.vibrate)navigator.vibrate(8);const t=e.target.closest('[data-act]');if(!t||t.tagName=='INPUT')return;const a=t.dataset.act,i=t.dataset.i;
{const im=t.matches('.bcard,.qcard,.hpic,.mcard,.citem,.drow')&&t.querySelector('img');if(im&&!RM.matches){document.querySelectorAll('img[style*=view-transition-name]').forEach(x=>{if(x!=im)x.style.viewTransitionName=''});im.style.viewTransitionName=t.matches('.citem,.drow')?'stage':'hero'}}
if(a=='scr'){if(i==S.scr&&S.cat==null)return;stop();S.scr=i;S.cat=null;render()}
else if(a=='cat'){S.cat=+i<0?null:+i;render()}
else if(a=='open'){const fi=+t.dataset.fig,seq=S.cat==null&&S.q?[fi]:catIdx(F[fi][3]);practise(seq,Math.max(0,seq.indexOf(fi)))}
else if(a=='pcat'){const seq=catIdx(S.cat);practise(t.dataset.s=='1'?shuffle(seq):seq,0)}
else if(a=='pall'){practise(shuffle(F.map((f,i)=>i)),0)}
else if(a=='day'){const o=+t.dataset.o;if(o>0)return;const d=addD(todayD(),o);practise([figFor(d)],0,{key:dk(d)})}
else if(a=='close')leave();
else if(a=='next')step(1,!!S.sprint);
else if(a=='prev')step(-1,!!S.sprint);
else if(a=='spstop'){if(S.run){clearInterval(sid);S.run=false}else sprintGo();t.textContent=S.run?'Pause':'Resume'}
else if(a=='rate'){pick(t);const f=F[S.fig],r=+i;RATE[f[0]]={r,lv:S.lv,d:dk(todayD())};save('fw.rate',RATE);if(MY[f[0]]&&MY[f[0]].d==dk(todayD())){MY[f[0]].r=r;save('fw.my',MY)}S.pendLv=r==0?Math.min(3,S.lv+1):r==2?Math.max(0,S.lv-1):S.lv;$('#rmsg').textContent=pendMsg()}
else if(a=='cmpopen'){const fi=+t.dataset.fig;IDB.get(F[fi][0]).then(b=>{if(b){if(S.scr!='ex')S.from=S.scr;openMine(fi,b,false)}else toast('That photo is no longer saved on this device.')})}
else if(a=='cmpclose'){S.scr='ex';render();flashOn()}
else if(a=='attopen'){const ref=t.dataset.ref,k=t.dataset.k,r=refInfo(ref);if(!r)return;
 if(r.kind=='l'){if(S.scr=='lstep'&&S.lk==r.k&&S.li==r.i){S.lattK=k;const im=$('img[data-lk]');IDB.get(k).then(b=>{if(b&&im){im.src=URL.createObjectURL(b);im.hidden=false;im.parentElement.classList.add('has')}});$$('.att').forEach(el=>el.classList.toggle('on',el.dataset.k==k));haptic(6)}
  else{lStop();S.lk=r.k;S.li=r.i;if(r.k=='c')S.lsn=r.i;S.ls=stepsOf(r.k,r.i).length;S.lattK=k;S.ldir=0;S.scr='lstep';render();$('.scr')&&($('.scr').scrollTop=0)}}
 else IDB.get(k).then(b=>{if(!b){toast('That photo is no longer saved on this device.');return}if(S.scr!='ex'&&S.scr!='cmp')S.from=S.scr;S.attK=k;openMine(r.fi,b,false)})}
else if(a=='attdel'){const f=F[S.fig],k=S.attK;toast('Remove this photo of your painting? Tap to confirm.',async()=>{ATT[f[0]]=(ATT[f[0]]||[]).filter(x=>x.k!=k);if(!ATT[f[0]].length)delete ATT[f[0]];attSave();await IDB.del(k);const a=attOf(f[0]);if(a.length){S.attK=a[0].k;const b=await IDB.get(a[0].k);if(b){openMine(S.fig,b,false);return}}S.attK=null;S.scr='ex';render()})}
else if(a=='cv'){pick(t);S.cv[t.dataset.k]=i;if(t.dataset.k=='mode')setTimeout(()=>render(true),260);else drawCmp()}
else if(a=='cvreset'){Object.assign(S.cv,{z:1,cx:.5,cy:.5});drawCmp()}
else if(a=='lv'){if(S.lvSeq)return;S.lv=+i;save('fw.lv',S.lv);S.pendLv=null;render(true);const im=$('#sb img');im&&im.classList.add('fade');flashOn()}
else if(a=='tm'){stop();S.tm=+i;render(true);flashOn()}
else if(a=='go'){if(S.run){stop();render(true);return}S.run=true;S.left=S.tm*60;render(true);tid=setInterval(()=>{S.left--;const v=$('#tmv');if(S.left<=0){stop();render(true);const v2=$('#tmv');v2&&(v2.textContent='Pens down');if(navigator.vibrate)navigator.vibrate([40,60,40]);return}v&&(v.textContent=fmt(S.left))},1000);flashOn()}
else if(a=='tip'){S.tip=!S.tip;render(true);flashOn()}
else if(a=='done'){const f=F[S.fig],wasNew=!drawn[f[0]];done[S.dayKey||dk(todayD())]=true;save('fw.done',done);drawn[f[0]]=dk(todayD());save('fw.drawn',drawn);t.innerHTML=I.check+'Drawn · streak '+streak();if(wasNew)earn(f,t)}
else if(a=='ph'){pick(t);S.ph[t.dataset.k]=i;savePh();setTimeout(()=>render(true),t.dataset.k=='paper'||t.dataset.k=='mode'?220:0)}
else if(a=='rcrop'){Object.assign(S.ph,{z:1,cx:.5,cy:.5});savePh();const zr=$('[data-act=zoom]');zr&&(zr.value=1);draw()}
else if(a=='sample'){S.ph.src='img/figs/s2r3-1.jpg';VS.key='';S.ph.th={};Object.assign(S.ph,{z:1,cx:.5,cy:.5});render(true)}
else if(a=='dlall')dlAll();
else if(a=='bk')backup();
else if(a=='bkgo'){S.scr='you';render();setTimeout(()=>{const sc=$('.scr');sc&&sc.scrollTo({top:sc.scrollHeight,behavior:'smooth'})},700)}
else if(a=='hardgo'){const ix=shuffle(catIdx(+i)).slice(0,5);practise(ix,0,{lv:Math.min(3,S.lv+1)})}
else if(a=='cat2'){S.scr='lib';S.cat=+i;render()}
else if(a=='alb'){S.alb=isNaN(i)?i:+i;S.apg=0;S.albOpen=true;S.scr='alb';render()}
else if(a=='albx'){S.scr='you';render()}
else if(a=='apg')turnPage(+i)
else if(a=='albdemo')demo()
else if(a=='pc'){if(Date.now()-swipeT<350)return;openCard(t)}
else if(a=='fs')fsEnter();
else if(a=='fsx')fsExit();
else if(a=='actt'){S.actual=!S.actual;render(true)}
else if(a=='calo'){S.cal=true;render(true)}
else if(a=='calx'){S.cal=false;render(true)}
else if(a=='cal'){save('fw.pxcm',Math.max(30,Math.min(90,pxcm()+(+i)*.5)));render(true)}
else if(a=='gridt'){S.grid=!S.grid;save('fw.grid',S.grid);render(true)}
else if(a=='phfs'){S.phfs=!S.phfs;render(true)}
else if(a=='ladder'){ladder()}
else if(a=='keep'){const c=kThis();S.keep=c.sun;if(c.k=='m'){lStop();S.lk='m';S.li=c.i;S.lfrom=S.scr;S.scr='lintro';render();$('.scr')&&($('.scr').scrollTop=0)}else bStart(c.k,c.i)}
else if(a=='newx'){save('fw.new19',1);const c=$('.newc');if(c){c.animate([{opacity:1},{opacity:0,transform:'scale(.97)'}],{duration:220,easing:'ease-out'}).onfinish=()=>render(true)}else render(true)}
else if(a=='newgo'){save('fw.new19',1);const j=+i;if(j==0)bStart('w',0);else if(j==2)bStart('b',1);else{S.scr=j==1?'photo':'you';render();if(j==3)setTimeout(()=>{const k=$('.kcard');k&&k.scrollIntoView({block:'center',behavior:'smooth'})},450)}}
else if(a=='mixx'){const m=$('#mixc');m&&m.classList.remove('on')}
else if(a=='instx'){save('fw.inst',1);render(true)}
else if(a=='medset'){pick(t);MED=i;save('fw.med',i)}
else if(a=='theme'){pick(t);save('fw.theme',i);setTimeout(applyTheme,120)}
else if(a=='bgo')bStart('b',+i,0)
else if(a=='bsn')bStart('b',+i)
else if(a=='qsn')bStart('q',+i)
else if(a=='warm'){const d=todayD();practise([figFor(d)],0,{lv:3,tm:2,key:dk(d)})}
else if(a=='help'){openHelp(t.dataset.c||'strength',t.dataset.cur)}
else if(a=='hcard'){pick(t);const bd=$('.hbody');if(bd){bd.innerHTML=helpBody(i,bd.dataset.cur);bd.animate&&!RM.matches&&bd.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.22,1,.36,1)'})}}
else if(a=='hx')closeHelp()
else if(a=='speak')speak()
else if(a=='bck'){const j=+i;S.bck=S.bck||[];S.bck[j]=!S.bck[j];t.setAttribute('aria-pressed',!!S.bck[j]);haptic(6)}
else if(a=='bfeel'){pick(t);S.bfeel=+i}
else if(a=='bfin'){const k0=S.lk,i0=S.li,o0=LK(),was=!!BAS[o0.k];kRec();bFinish();lStop();S.scr=S.lfrom&&['today','learn'].includes(S.lfrom)?S.lfrom:'today';render();if(!was&&!RM.matches)celebrate(k0,i0,o0);else setTimeout(()=>toastT('Saved. See you tomorrow.'),500)}
else if(a=='bnext'){bFinish();bStart(S.lk,S.li+1,0)}
else if(a=='wsn')bStart('w',+i)
else if(a=='osn')bStart('o',+i)
else if(a=='ogo')bStart('o',+i,0)
else if(a=='med'){MED=i;save('fw.med',i);const c=$('.medc');const go=()=>{render(true);if(i=='op')toastT('Oil pastels first. Watercolour is still in Learn.')};if(c&&!RM.matches)c.animate([{opacity:1},{opacity:0,transform:'scale(.97)'}],{duration:220,easing:'ease-out'}).onfinish=go;else go()}
else if(a=='wayday'&&WAY){const t0=todayD(),w=WAYDO[WAY];S.from='today';practise([figFor(t0)],0,{lv:w[1],tm:w[2],key:dk(t0)})}
else if(a=='wgo')bStart('w',+i,0)
else if(a=='way'){WAY=t.dataset.i;save('fw.way',WAY);const sc=$('.scr'),y=sc?sc.scrollTop:0;render(true);const s2=$('.scr');s2&&(s2.scrollTop=y);haptic(10)}
else if(a=='lclose'){lStop();if((BQ(S.lk))&&S.lfrom=='today'){S.scr='today';render()}else{S.scr='lintro';render()}}
else if(a=='lsn'){lStop();S.lfrom=S.scr;S.lk='c';S.li=+i;S.lsn=+i;S.scr='lintro';render();$('.scr')&&($('.scr').scrollTop=0)}
else if(a=='msn'){lStop();if(S.scr!='lintro'&&S.scr!='lstep')S.lfrom=S.scr;S.lk='m';S.li=+i;S.scr='lintro';render();$('.scr')&&($('.scr').scrollTop=0)}
else if(a=='lstep'){S.ls=+i;S.ldir=1;S.scr='lstep';render();$('.scr')&&($('.scr').scrollTop=0)}
else if(a=='lintro'){lStop();S.scr='lintro';render()}
else if(a=='lnext')lGo(1)
else if(a=='lprev')lGo(-1)
else if(a=='ltimer')lTimer(+i)
else if(a=='lzoom')zoomImg(t)
else if(a=='lfin')lFinish(t)
else if(a=='lgo2'){lStop();const g=S.lk=='m'?MS[S.li].go:L[S.li][4]||'';if(g=='sw'){S.ls=0;render()}else lessonGo(S.lk=='c'?S.li:-1,g)}
else if(a=='lback'){lStop();S.keep=null;S.scr=S.scr=='lintro'&&['you','today'].includes(S.lfrom)?S.lfrom:'learn';render()}
else if(a=='lgo')lessonGo(+i);
else if(a=='sprsel'){pick(t);S.sprSel=+i}
else if(a=='ldone'){course[+i]=dk(todayD());save('fw.course',course);done[dk(todayD())]=true;save('fw.done',done);t.innerHTML=I.check+'Done. Nice work';setTimeout(()=>{if(+i<29){S.lsn=+i+1;render()}},900)}
else if(a=='drill'){const d=DR[+i];if(d[3]=='sprint'){S.sprSel=null;S.lsn=7;S.scr='lsn';render()}else{S.lsn=d[3];S.scr='lsn';render()}}
});
document.addEventListener('change',e=>{const t=e.target,a=t.dataset.act;
if(a=='flash'){S.flash=t.checked;flashOn()}
if(a=='rev'){S.reveal=t.checked;flashOn()}
if(a=='grid'){S.grid=t.checked;save('fw.grid',S.grid);render(true);flashOn()}
if(a=='mir'){S.ph.mir=t.checked;savePh();draw()}
if(a=='ck'){const f=F[S.fig],m=MY[f[0]],at=attGet(f[0],S.attK),lat=attOf(f[0])[0];if(at){at.ck=at.ck||[];at.ck[+t.dataset.i]=t.checked;at.sc=at.ck.filter(Boolean).length;attSave()}if(m&&(!at||!lat||lat.k==at.k)){m.ck=m.ck||[];m.ck[+t.dataset.i]=t.checked;m.sc=m.ck.filter(Boolean).length;save('fw.my',MY)}const ck=(at||m||{}).ck||[];$('#ckmsg').textContent=ckMsg(ck)}
if(a=='file'&&t.files[0]){IDB.set('PH:last',t.files[0]);VS.key='';S.ph.th={};S.ph.src=URL.createObjectURL(t.files[0]);Object.assign(S.ph,{z:1,cx:.5,cy:.5});render(true)}
if(a=='cw'||a=='ch'||a=='blur'||a=='bal'||a=='zoom'){savePh();draw()}
if(a=='mine'&&t.files[0])addMine(t.files[0]);
if(a=='rs'&&t.files[0])restore(t.files[0]);});
let qT=0;
document.addEventListener('input',e=>{const t=e.target,a=t.dataset.act;
if(a=='q'){S.q=t.value;clearTimeout(qT);qT=setTimeout(()=>{const r=$('#res');if(r)r.innerHTML=results()},180)}
if(a=='blur'){S.ph.blur=+t.value;$('#bl').textContent=S.ph.blur;drawSoon(true)}
if(a=='bal'){S.ph.bal=+t.value;$('#bv').textContent=(S.ph.bal>0?'+':'')+S.ph.bal;drawSoon(true)}
if(a=='zoom'){S.ph.z=+t.value;drawSoon(true)}
if(a=='op'){S.cv.op=+t.value;$('#opv').textContent=Math.round(S.cv.op*100);cmpSoon()}
if(a=='cw'||a=='ch'){S.ph[a]=+t.value;drawSoon(true)}});
addEventListener('resize',()=>{blobs();placeGrid()});
(function(){const h=location.hash.slice(1);if(h=='lib')S.scr='lib';else if(h.startsWith('cat')){S.scr='lib';S.cat=+h.slice(3)}else if(h=='photo')S.scr='photo';else if(h=='learn')S.scr='learn';else if(h=='you')S.scr='you';else if(h.startsWith('lsn')){S.scr='lsn';S.lsn=+h.slice(3)}
else if(h=='sample'){S.scr='photo';S.ph.src='img/figs/s2r3-1.jpg'}else if(h=='ex'){S.scr='ex';S.seq=catIdx(0);S.pos=3;S.fig=S.seq[3]}else if(h=='sprint'){S.from='today';setTimeout(()=>practise(catsIdx(PEOPLE).slice(0,9),0,{sprint:30,lv:2}),0)}})();
splash();render(true);persist();
if('serviceWorker' in navigator){let had=!!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('A new version of Flow & Wash is ready. Tap to update.',()=>location.reload());else if(STANDALONE&&!load('fw.offok',0)){save('fw.offok',1);setTimeout(()=>toastT('Saved for offline. Every lesson now works without wifi.'),800)}had=true;offline()});
addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(r=>{r.update&&r.update()}).catch(()=>{}))}
