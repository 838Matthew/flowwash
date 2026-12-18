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
const THEMES={grey:'#1a1a1c',chalk:'#f5f5f7'};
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
function today(){const t=todayD(),fi=figFor(t),f=F[fi],st=streak(),cnt=Object.keys(drawn).length,nl=nextL(),lv=S.lv;
const days=[-3,-2,-1,0,1,2,3].map(o=>{const d=addD(t,o),k=dk(d),cls=o==0?'now':o>0?'lock':done[k]?'done':FROZEN.has(k)?'frz':'';
return `<button class="day ${cls}" ${o>0?'disabled':''} data-act="day" data-o="${o}" aria-label="${DN[d.getDay()]} ${d.getDate()}${o>0?', locked':''}">${DN[d.getDay()]}<b>${d.getDate()}</b></button>`}).join('');
const B=[['First drawing',cnt>=1],['Three in a row',st>=3],['Ten drawings',cnt>=10],['Week one',nDone()>=7],['Seven days',st>=7],['Fifty drawings',cnt>=50],['Course done',nDone()>=30]].map(b=>`<div class="badge ${b[1]?'':'off'}">${b[1]?I.brush:I.lock}${b[0]}</div>`).join('');
const nlC=nl<0?`<div class="card more"><div><div class="eyebrow">Course</div><h3>All 30 days done</h3><span class="note">Start again at a looser level.</span></div><button class="btn ghost sm" data-act="scr" data-i="learn">Learn</button></div>`
:`<button class="card tap more" data-act="lsn" data-i="${nl}" style="text-align:left;border:0;width:100%;font:inherit;color:inherit;cursor:pointer"><div><div class="eyebrow">Course · Day ${nl+1} of 30</div><h3>${L[nl][0]}</h3><span class="note">${L[nl][1]} · ${L[nl][2]}</span></div>${I.arrow}</button>`;
return `<div class="scr today"><div class="thead"><div class="eyebrow">${longD(t)}</div><h1 class="big">Today</h1><p class="lead">One drawing a day, at your level: <b>${LV[lv]}</b>.</p></div>
<div class="hero card"><img class="sheet" src="${IMG(f,lv)}" alt="${esc(f[1])}"><div class="herobar"><div><h3 class="title">${esc(f[1])}</h3><span class="note">${esc(f[2])} · ${CATS[f[3]][1]}</span></div><button class="btn" data-act="day" data-o="0">${done[dk(t)]?'Again':'Begin'}</button></div></div>
<div class="trest">${needBackup()?`<div class="card more"><div><h3>Back up your progress</h3><span class="note">${load('fw.backup',null)?'It has been over a week.':'You have not made a backup yet.'} Takes a few seconds.</span></div><button class="btn sm" data-act="bkgo">Back up</button></div>`:''}${nlC}
<div class="stats"><div class="card stat"><b>${st}</b><span>day streak</span></div><div class="card stat"><b>${cnt}</b><span>drawn</span></div><div class="card stat"><b>${nDone()}<small style="font-size:16px;color:var(--mute)">/30</small></b><span>course days</span></div></div>
<div class="days">${days}</div>
<div class="badges">${B}</div>
<div class="card more"><div><h3>Want more?</h3><span class="note">${NF.toLocaleString()} drawings, one after another.</span></div><button class="btn ghost sm" data-act="pall">Practise freely</button></div>
<div class="card more" style="flex-direction:column;align-items:stretch"><div><h3>Appearance</h3><span class="note">Space grey, chalk, or follow your device.</span></div>${seg('theme',[['grey','Space grey'],['chalk','Chalk'],['auto','Auto']],load('fw.theme','grey'),'theme','wide')}</div></div></div>`}

const itemCard=(i,j)=>{const f=F[i];return `<button class="cat item" data-act="open" data-fig="${i}" style="--j:${Math.min(j,24)}"><img class="sheet" src="${TH(f)}" alt="" loading="lazy"><h3>${esc(f[1])}</h3><span>${esc(f[2])}</span></button>`};
function results(){const q=S.q.trim().toLowerCase();if(!q)return '';const r=[];for(let i=0;i<NF&&r.length<60;i++){const f=F[i];if((f[1]+' '+f[2]+' '+CATS[f[3]][1]).toLowerCase().includes(q))r.push(i)}
return r.length?`<p class="note" style="margin:14px 0 0">${r.length==60?'First 60 matches':r.length+' found'}</p><div class="lib figs">${r.map(itemCard).join('')}</div>`:`<p class="note" style="margin-top:14px">Nothing found for “${esc(S.q)}”.</p>`}
function lib(){if(S.cat==null)return `<div class="scr"><h1 class="big">Library</h1><p class="lead">${NF.toLocaleString()} drawings, each at four levels.</p>
<input class="search" type="search" placeholder="Search: boat, café, Lisbon, dancer…" data-act="q" value="${esc(S.q)}" autocomplete="off">
<div id="res">${results()}</div>
<div class="row" style="margin-top:16px"><button class="btn" data-act="pall">Practise everything, shuffled</button></div>
<div class="lib cats">${CATS.map((c,i)=>{const ix=catIdx(i);if(!ix.length)return '';return `<button class="cat" data-act="cat" data-i="${i}" style="--j:${i}"><img class="sheet" src="${TH(F[ix[0]])}" alt="" loading="lazy"><h3>${c[1]}</h3><span>${ix.length} drawings · ${c[2]}</span></button>`}).join('')}</div>
${myList().length?`<h2 class="sub">Your paintings</h2><div class="mine">${myList().map(([id,m])=>`<button class="cat" data-act="cmpopen" data-fig="${F.findIndex(f=>f[0]==id)}"><img class="sheet" data-my="${id}" alt=""><h3 style="margin-top:2px">${esc((F.find(f=>f[0]==id)||[,''])[1])}</h3><span>${LV[m.lv]} · ${m.d.slice(8)}/${m.d.slice(5,7)}${m.sc!=null?' · '+m.sc+' of 3':''}</span></button>`).join('')}</div>`:''}
<div class="card dl"><div style="flex:1;min-width:200px"><div class="eyebrow">Offline</div><div id="offl" class="note">Checking…</div><div class="bar" style="margin-top:10px"><i id="dlbar" style="width:0"></i></div></div><button class="btn sm" data-act="dlall" id="dlbtn">${I.dl}Download all</button></div></div>`;
const c=CATS[S.cat],ix=catIdx(S.cat);return `<div class="scr"><button class="back" data-act="cat" data-i="-1">‹ Library</button><h1 class="big">${c[1]}</h1><p class="lead" style="margin-bottom:14px">${c[2]}. ${ix.length} drawings.</p>
<div class="row"><button class="btn" data-act="pcat" data-s="0">Practise all in order</button><button class="btn ghost" data-act="pcat" data-s="1">Shuffle</button></div>
<div class="lib figs">${ix.map(itemCard).join('')}</div></div>`}

function learn(){const nl=nextL();
return `<div class="scr"><h1 class="big">Learn</h1><p class="lead">A 30-day course built from the best loose pen and wash teachers. Every day is open: skip, repeat, go in any order.</p>
<div class="row" style="margin-top:16px"><div class="bar" style="max-width:360px"><i style="width:${nDone()/30*100}%"></i></div><span class="note">${nDone()} of 30 done</span></div>
<h2 class="sub">Drills</h2><p class="note" style="margin:0">Short, repeatable warm-ups.</p>
<div class="drills">${DR.map((d,j)=>`<button class="card tap drill" data-act="drill" data-i="${j}" style="--j:${j}"><div class="eyebrow">${d[1]}</div><h3>${d[0]}</h3><p>${d[2]}</p></button>`).join('')}</div>
<div class="weeks">${WEEKS.map((w,wi)=>`<div class="week"><div class="eyebrow">Week ${wi+1}</div><h2>${w}</h2><div class="lessons">${L.map((l,i)=>WK(i)!=wi?'':`<button class="card tap lesson ${course[i]?'done':''} ${i==nl?'next':''}" data-act="lsn" data-i="${i}" style="--j:${i%8}"><span class="n">${course[i]?I.check:i+1}</span><div><h3>${l[0]}</h3><p>${l[1]}</p></div></button>`).join('')}</div></div>`).join('')}</div>
<h2 class="sub">The teachers</h2><p class="note" style="margin:0">Where these ideas come from.</p>
<div class="teachers">${TEACH.map(t=>`<div class="card teacher"><h3>${t[0]}</h3><p>${t[1]}</p>${t[2]?`<a class="btn ghost sm" style="margin-top:12px" href="${t[2]}" target="_blank" rel="noopener">${I.link}Read more</a>`:''}</div>`).join('')}</div></div>`}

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
return `<div class="scr exs"><div class="exhead"><button class="back" data-act="close">‹ Close</button>${nav?`<span class="count">${S.lvSeq?LV[lv]+' · ':''}${S.pos+1} of ${n}</span>`:''}</div>
<div class="ex"><div class="exL"><div class="stagebox ${S.hid&&!S.reveal?'hide':''}" id="sb"><img class="sheet ${sl}" src="${IMG(f,lv)}" alt="${esc(f[1])}, ${LV[lv]}" draggable="false">${S.grid?'<div class="g3" id="g3"></div>':''}
<button class="fsbtn" data-act="fs" aria-label="Full screen">${I.expand}</button>
${S.sprint?`<div class="sprint"><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="24" stroke-dasharray="150.8" id="spc" style="stroke-dashoffset:${150.8*(1-S.sleft/S.sprint)}"/></svg><span id="spv">${S.sleft}</span></div>`:''}</div>
${nav?`<div class="nav"><button class="btn ghost" data-act="prev" aria-label="Previous drawing">‹ Previous</button><button class="btn" data-act="next" aria-label="Next drawing">Next ›</button></div>`:''}
<button class="btn ghost full" id="peek" style="margin-top:10px;${S.hid&&!S.reveal?'':'display:none'}">Hold to peek</button>
<button class="btn ghost full sqb" style="margin-top:10px">Hold to squint</button></div>
<div class="exR"><div class="eyebrow">${CATS[f[3]][1]}</div><h1 class="big exT">${esc(f[1])}</h1><p class="note" style="margin:4px 0 16px">${esc(f[2])}</p>
${S.lvSeq?'':seg('lv',LV.map((l,i)=>[i,l]),lv,'lv','wide')}
<p class="note" style="margin:10px 0 16px"><b style="color:var(--ink)">${LV[lv]}.</b> ${LD[lv]}</p>
${S.sprint?`<div class="card panel"><div class="eyebrow">Sprint</div><p class="note" style="margin:4px 0 10px">A new drawing every ${S.sprint<60?S.sprint+' seconds':S.sprint/60+' min'}. Keep the pen moving.</p><button class="btn full" data-act="spstop">${S.run?'Pause':'Resume'}</button><div class="sw" style="padding-bottom:0;margin-top:12px"><span>Thirds grid</span><input class="tg" type="checkbox" data-act="grid" ${S.grid?'checked':''} aria-label="Thirds grid"></div></div>`
:`<div class="card panel"><div class="eyebrow">Timer</div><div class="timer" id="tmv">${S.tm?fmt(S.run?S.left:S.tm*60):'Off'}</div>
<div style="margin:12px 0">${seg('tm',tms,S.tm,'tm','wide')}</div>
${S.tm?`<button class="btn full" data-act="go">${S.run?'Stop':'Start'}</button>`:''}
<div class="sw"><span>Flash and hide<br><span class="note">Shows 5s, hides 8s. Stops you tracing.</span></span><input class="tg" type="checkbox" data-act="flash" ${S.flash?'checked':''} aria-label="Flash and hide"></div>
<div class="sw"><span>Thirds grid<br><span class="note">Lines over the drawing to place the big shapes.</span></span><input class="tg" type="checkbox" data-act="grid" ${S.grid?'checked':''} aria-label="Thirds grid"></div>
<div class="sw" style="padding-bottom:0"><span>Always reveal<br><span class="note">Keep it visible, no hiding.</span></span><input class="tg" type="checkbox" data-act="rev" ${S.reveal?'checked':''} aria-label="Always reveal"></div></div>`}
<button class="btn full" style="margin-top:14px" data-act="done">${drawn[f[0]]==dk(todayD())?I.check+'Drawn today':'Mark as drawn'}</button>
<div class="rate"><div class="eyebrow" style="margin-bottom:8px">How did it feel?</div>${seg('rate',[[0,'Easy'],[1,'About right'],[2,'Hard']],rated(f[0]),'rate','wide')}<p class="note" id="rmsg" style="margin:8px 0 0">${S.pendLv!=null?pendMsg():'Easy moves you looser next time. Hard steps you back.'}</p></div>
<label class="btn ghost full" style="margin-top:14px;cursor:pointer">Compare with my painting<input type="file" accept="image/*" data-act="mine" style="display:none"></label>
${MY[f[0]]?`<button class="chip" style="width:100%;margin-top:8px" data-act="cmpopen" data-fig="${S.fig}">See my last one, ${MY[f[0]].d.slice(8)}/${MY[f[0]].d.slice(5,7)}</button>`:''}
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
function you(){const st=streak(),bs=bestStreak(),cnt=Object.keys(drawn).length,ml=myList(),ins=insight(),hd=hardest(),lb=load('fw.backup',null);
const first=ml[ml.length-1],last=ml[0];
const percat=CATS.map((c,i)=>{const ix=catIdx(i);const n=ix.filter(j=>drawn[F[j][0]]).length;return [c,ix.length,n,i]}).filter(x=>x[1]);
return `<div class="scr"><h1 class="big">You</h1><p class="lead">Every drawing you make, and what to work on next.</p>
<div class="stats ystats"><div class="card stat"><b>${st}</b><span>day streak</span></div><div class="card stat"><b>${bs}</b><span>best streak</span></div><div class="card stat"><b>${cnt}</b><span>drawings done</span></div><div class="card stat"><b>${ml.length}</b><span>paintings saved</span></div></div>
<div class="card panel" style="margin-top:14px"><div class="eyebrow">Last 13 weeks</div><div class="heat">${heat()}</div><p class="note" style="margin:8px 0 0">Each square is a day. Filled means you painted. Level now: <b style="color:var(--ink)">${LV[S.lv]}</b>.</p></div>
<h2 class="sub">Postcard albums</h2><p class="note" style="margin:0 0 14px">Every drawing you mark as drawn becomes a postcard. Fill an album to finish a collection.</p>${shelf()}
${first&&last&&first[0]!=last[0]?`<h2 class="sub">Day one and now</h2><div class="pair ba"><figure><img class="sheet" data-my="${first[0]}" alt=""><figcaption>First · ${first[1].d.slice(8)}/${first[1].d.slice(5,7)}</figcaption></figure><figure><img class="sheet" data-my="${last[0]}" alt=""><figcaption>Latest · ${last[1].d.slice(8)}/${last[1].d.slice(5,7)}</figcaption></figure></div>`:''}
<h2 class="sub">What to work on</h2>
${ins?`<div class="card panel">${['Darks in the right places','Whites kept','Big shape right'].map((q,i)=>`<div class="hb"><span>${q}</span><div class="bar"><i style="width:${Math.round(ins.hit[i]*100)}%"></i></div><b>${Math.round(ins.hit[i]*100)}%</b></div>`).join('')}
<p class="note" style="margin:12px 0 12px">From your last ${ins.n} marked ${ins.n==1?'painting':'paintings'}. Your weak spot is <b style="color:var(--ink)">${FIX[ins.w][1].toLowerCase()}</b>. ${FIX[ins.w][2]}</p><button class="btn sm" data-act="lsn" data-i="${FIX[ins.w][0]}">Practise ${FIX[ins.w][1].toLowerCase()}</button></div>`
:`<div class="card panel"><p class="note" style="margin:0">Photograph a painting with <b style="color:var(--ink)">Compare</b> and tick the three checks. After one or two, this shows your weak spot and the lesson that fixes it.</p></div>`}
${hd?`<div class="card more" style="margin-top:12px"><div><h3>${CATS[hd[0]][1]} feel hard</h3><span class="note">You rated ${Math.round(hd[1]*100)}% of them hard. Try a few one level looser.</span></div><button class="btn ghost sm" data-act="hardgo" data-i="${hd[0]}">Practise 5</button></div>`:''}
${ml.length?`<h2 class="sub">All your paintings</h2><div class="lib figs">${ml.map(([id,m],j)=>`<button class="cat" data-act="cmpopen" data-fig="${F.findIndex(f=>f[0]==id)}" style="--j:${Math.min(j,20)}"><img class="sheet" data-my="${id}" alt=""><h3 style="margin-top:2px">${esc((F.find(f=>f[0]==id)||[,''])[1])}</h3><span>${LV[m.lv]} · ${m.d.slice(8)}/${m.d.slice(5,7)}${m.sc!=null?' · '+m.sc+' of 3':''}</span></button>`).join('')}</div>`:''}
<h2 class="sub">Backup</h2><div class="card panel"><p class="note" style="margin:0 0 12px">Saves your streak, course, ratings, settings and painting photos to one file. Keep it in Files or iCloud Drive. If anything goes wrong, Restore puts it all back.</p>
<div class="row"><button class="btn sm" data-act="bk">Back up now</button><label class="btn ghost sm" style="cursor:pointer">Restore from file<input type="file" accept=".json,application/json" data-act="rs" style="display:none"></label></div>
<p class="note" id="bkmsg" style="margin:12px 0 0">${lb?'Last backup: '+lb.slice(8)+'/'+lb.slice(5,7)+'/'+lb.slice(0,4)+'.':'No backup yet.'} <span id="pst"></span></p></div></div>`}
function needBackup(){const lb=load('fw.backup',null),has=Object.keys(drawn).length||Object.keys(MY).length||nDone();if(!has)return false;if(!lb)return true;return (todayD()-new Date(lb+'T00:00:00'))/864e5>=7}
const b64=blob=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(blob)});
async function backup(){const m=$('#bkmsg');m&&(m.textContent='Preparing…');const ls={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('fw.'))ls[k]=localStorage.getItem(k)}
 const pics={};for(const id of Object.keys(MY)){const b=await IDB.get(id);if(b)pics[id]=await b64(b)}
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
let SEEN=load('fw.seen',{}),swipeT=0;
const ALBC=['#2f3e5c','#7a3b2e','#3f5a3c','#5e4a36','#24485a','#6b2f45','#4a4f6b','#5c5030','#3b3b40','#704a2a','#2e4d4d','#53375a'];
const PER=6,haptic=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function albStats(i){const ix=catIdx(i),n=ix.filter(j=>drawn[F[j][0]]).length;return{ix,n,N:ix.length}}
function shelf(){return `<div class="shelf">${CATS.map((c,i)=>{const s=albStats(i);if(!s.N)return'';const full=s.n==s.N;
 return `<button class="alb" data-act="alb" data-i="${i}" style="--c:${ALBC[i%ALBC.length]};--j:${i}"><div class="cover"><div class="spine"></div><div class="plate"><span>Postcards</span><h3>${c[1]}</h3></div>${full?`<div class="seal">${I.check}</div>`:''}<div class="fill"><i style="width:${s.n/s.N*100}%"></i></div></div><div class="albmeta"><b>${s.n}</b> of ${s.N}</div></button>`}).join('')}</div>`}
function note(f,m,r){if(m&&m.sc==3)return 'All three checks. Go looser next time.';if(m&&m.ck&&m.ck.length){const k=[0,1,2].find(x=>!m.ck[x]);if(k!=null)return 'Next time, watch the '+['darks','whites','big shape'][k]+'.'}
 if(r)return ['Felt easy. Try a looser level.','Felt about right.','A hard one. Worth another go.'][r.r];return 'Drawn, and kept.'}
function card(f){const d=typeof drawn[f[0]]=='string'?drawn[f[0]]:dk(todayD()),m=MY[f[0]],r=RATE[f[0]];
 return `<div class="pc" data-act="pc" data-id="${f[0]}"><div class="pci"><div class="pf pfr"><img ${m?`data-my="${f[0]}"`:''} src="${TH(f)}" alt="${esc(f[1])}"></div>
<div class="pf pb"><div class="pbm"><p class="pt">${esc(f[1])}</p><p class="hand">${note(f,m,r)}</p></div><div class="pbr"><div class="pst"><img src="${TH(f)}" alt=""></div><div class="pmeta">${d.slice(8)}/${d.slice(5,7)}/${d.slice(0,4)}${m?'<br>'+LV[m.lv]:''}${m&&m.sc!=null?' · '+m.sc+' of 3':''}</div><div class="addr"><i></i><i></i><i></i></div></div></div></div></div>`}
function leafHTML(i,pg){const ix=catIdx(i).slice(pg*PER,pg*PER+PER);
 return `<div class="leaf2">${ix.map(j=>{const f=F[j],got=!!drawn[f[0]];return `<div class="pk ${got?'got':''}" data-id="${f[0]}">${got?card(f):`<div class="ghost"><img src="${TH(f)}" alt=""><span>${esc(f[1])}</span></div>`}<div class="slv"></div></div>`}).join('')}${'<div class="pk blank"><div class="slv"></div></div>'.repeat(PER-ix.length)}</div>`}
function album(){const i=S.alb,c=CATS[i],s=albStats(i),pages=Math.max(1,Math.ceil(s.N/PER)),pg=Math.min(S.apg||0,pages-1),pc=s.n/s.N*100;
 return `<div class="scr albs"><div class="exhead"><button class="back" data-act="albx">‹ You</button><button class="chip" data-act="albdemo">Preview the animations</button></div>
<div class="albhead"><div><div class="eyebrow">Postcard album</div><h1 class="big title" style="font-weight:500">${c[1]}</h1><p class="note" style="margin:0">${s.n} of ${s.N} collected. Mark a drawing as drawn to earn its postcard. Tap a card to lift it out.</p></div><div class="ring ringbig" style="--p:${pc}"><span>${Math.round(pc)}%</span></div></div>
<div class="folio2" id="folio" style="--c:${ALBC[i%ALBC.length]}"><div class="leafbox" id="leafbox">${leafHTML(i,pg)}</div></div>
<div class="pgnav"><button class="chip" data-act="apg" data-i="-1" aria-label="Previous page">‹</button><span class="count" id="pgc">Page ${pg+1} of ${pages}</span><button class="chip" data-act="apg" data-i="1" aria-label="Next page">›</button></div></div>`}
function arrive(){const box=$('#leafbox');if(!box)return;const list=[...box.querySelectorAll('.leaf2:last-child .pk.got')].filter(p=>!SEEN[p.dataset.id]);
 list.forEach((p,k)=>{p.style.setProperty('--d',(250+k*190)+'ms');p.classList.add('arrive');SEEN[p.dataset.id]=1;setTimeout(()=>haptic(10),1000+k*190)});if(list.length)save('fw.seen',SEEN)}
function wireAlbum(){const box=$('#leafbox'),fo=$('#folio');if(!box)return;let x0=null,y0=0;
 box.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
 box.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2){swipeT=Date.now();turnPage(dx<0?1:-1)}});
 fo.addEventListener('pointermove',e=>{const r=fo.getBoundingClientRect();fo.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');fo.style.setProperty('--my',((e.clientY-r.top)/r.height*100-30)+'%')},{passive:true})}
let turning=false;
function turnPage(d){if(turning)return;const i=S.alb,pages=Math.ceil(catIdx(i).length/PER),np=(S.apg||0)+d,box=$('#leafbox');if(!box)return;const old=box.querySelector('.leaf2');
 if(np<0||np>=pages){old.animate([{transform:'none'},{transform:`translateX(${-d*14}px)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,1.4,.5,1)'});return}
 turning=true;const t=document.createElement('div');t.innerHTML=leafHTML(i,np);const nl=t.firstElementChild;S.apg=np;
 if(d>0){box.appendChild(nl);box.insertBefore(nl,old);old.classList.add('turnOut');nl.classList.add('under')}else{box.appendChild(nl);nl.classList.add('turnIn')}
 const fin=()=>{old.remove();nl.classList.remove('turnIn','under');box.appendChild(nl);turning=false;fillMine();arrive()};
 setTimeout(fin,960);haptic(8);const pc=$('#pgc');pc&&(pc.textContent=`Page ${np+1} of ${pages}`);
 nl.querySelectorAll('img[data-my]').forEach(el=>IDB.get(el.dataset.my).then(b=>{if(b)el.src=URL.createObjectURL(b)}))}
function openCard(el){const r=el.getBoundingClientRect(),ov=document.createElement('div');ov.className='pcov';
 const W=Math.min(innerWidth*.88,760,(innerHeight-160)*1.42),H=W/1.42,x=(innerWidth-W)/2,y=(innerHeight-H)/2-20;
 ov.innerHTML=`<div class="pcbig" style="left:${x}px;top:${y}px;width:${W}px;height:${H}px">${el.outerHTML}</div><p class="pchint">Tap the card to turn it over. Tap outside to put it back.</p>`;document.body.appendChild(ov);
 const big=ov.querySelector('.pcbig'),inner=big.querySelector('.pci');el.style.visibility='hidden';haptic(8);
 big.querySelectorAll('img[data-my]').forEach(im=>IDB.get(im.dataset.my).then(b=>{if(b)im.src=URL.createObjectURL(b)}));
 ov.animate([{backgroundColor:'rgba(10,10,12,0)',backdropFilter:'blur(0px)'},{backgroundColor:'rgba(10,10,12,.62)',backdropFilter:'blur(14px)'}],{duration:500,fill:'forwards'});
 big.animate([{transform:`translate(${r.left-x}px,${r.top-y}px) scale(${r.width/W})`},{transform:'translate(0,-10px) scale(1.015) rotate(-.6deg)',offset:.7},{transform:'none'}],{duration:760,easing:'cubic-bezier(.22,1,.36,1)'});
 let flipped=false,closing=false;
 big.onclick=e=>{e.stopPropagation();flipped=!flipped;inner.style.transform=flipped?'rotateY(180deg)':'';haptic(6)};
 ov.onclick=()=>{if(closing)return;closing=true;const close=()=>{const r2=el.getBoundingClientRect();
  big.animate([{transform:'none'},{transform:`translate(${r2.left-x}px,${r2.top-y}px) scale(${r2.width/W})`}],{duration:560,easing:'cubic-bezier(.45,0,.2,1)',fill:'forwards'}).onfinish=()=>{el.style.visibility='';ov.remove();haptic(6)};
  ov.animate([{opacity:1},{opacity:0}],{duration:560,fill:'forwards'})};
  if(flipped){flipped=false;inner.style.transform='';setTimeout(close,520)}else close()}}
function earn(f,from){const src=$('#sb img')||$('#fsi');let r=src?src.getBoundingClientRect():null;if(!r||r.bottom<80||r.top>innerHeight-80){const q=from?from.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0},w=Math.min(240,innerWidth*.6);r={left:q.left+q.width/2-w/2,top:q.top-w/1.42-12,width:w,height:w/1.42}}
 const c=document.createElement('div');c.className='fly';c.innerHTML=`<img src="${TH(f)}" alt="">`;document.body.appendChild(c);
 Object.assign(c.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
 const tw=150,s=tw/r.width,tx=innerWidth-tw-26-r.left,ty=innerHeight-tw/1.42-110-r.top;
 c.animate([{transform:'none',opacity:1},{transform:`translate(${tx*.25}px,${Math.min(-60,ty*.15-90)}px) scale(${(1+s)/2}) rotate(-7deg)`,offset:.42},{transform:`translate(${tx}px,${ty}px) scale(${s}) rotate(3deg)`,opacity:1,offset:.82},{transform:`translate(${tx}px,${ty+26}px) scale(${s*.92}) rotate(3deg)`,opacity:0}],{duration:1400,easing:'cubic-bezier(.55,0,.2,1)',fill:'forwards'}).onfinish=()=>c.remove();
 const st=albStats(f[3]);setTimeout(()=>{haptic(12);toast(`+1 postcard · ${CATS[f[3]][1]} ${st.n} of ${st.N}. Tap to open the album.`,()=>{S.alb=f[3];S.apg=Math.floor(st.ix.indexOf(F.indexOf(f))/PER);S.scr='alb';stop();S.full=false;render()})},1150);
 if(st.n==st.N)setTimeout(()=>celebrate(f[3]),1700)}
function celebrate(i,demo){const c=CATS[i],ov=document.createElement('div');ov.className='cel';
 ov.innerHTML=`<div class="celbox"><div class="celalb" style="--c:${ALBC[i%ALBC.length]}"><div class="cover"><div class="spine"></div><div class="plate"><span>Postcards</span><h3>${c[1]}</h3></div><div class="foil"></div><div class="seal s2">${I.check}</div></div></div><h2>${c[1]}, complete</h2><p>${albStats(i).N} postcards collected${demo?'. This was a preview':''}.</p><button class="btn" data-x>Lovely</button></div>`;
 document.body.appendChild(ov);setTimeout(()=>haptic([20,50,20,50,90]),900);flecks(ov);
 ov.querySelector('[data-x]').onclick=()=>{ov.animate([{opacity:1},{opacity:0}],{duration:420,fill:'forwards'}).onfinish=()=>ov.remove()}}
function flecks(ov){const cols=['#2a52be','#f2c94c','#d64535','#3f8f5b','#e07a2e','#c2185b','#45b0e0','#f2f2ef','#c9a96e'];
 for(let k=0;k<54;k++){const s=document.createElement('i');s.className='fleck';const z=5+Math.random()*13;Object.assign(s.style,{width:z+'px',height:z*(.55+Math.random()*.6)+'px',background:cols[k%cols.length]});ov.appendChild(s);
  const a=Math.random()*Math.PI*2,d=160+Math.random()*340,x=Math.cos(a)*d,y=Math.sin(a)*d*.7,rot=Math.random()*720-360;
  s.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:`translate(calc(-50% + ${x*.65}px),calc(-50% + ${y*.65-70}px)) scale(1) rotate(${rot/3}deg)`,opacity:1,offset:.3},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y+300}px)) scale(.85) rotate(${rot}deg)`,opacity:0}],{duration:1900+Math.random()*900,delay:1150+Math.random()*200,easing:'cubic-bezier(.15,.75,.35,1)',fill:'forwards'})}}
function demo(){const box=$('#leafbox');if(!box)return;const ps=[...box.querySelectorAll('.leaf2:last-child .pk:not(.got):not(.blank)')].slice(0,3);
 ps.forEach((p,k)=>{const f=F.find(x=>x[0]==p.dataset.id);p.querySelector('.ghost').remove();p.insertAdjacentHTML('afterbegin',card(f));p.classList.remove('arrive');void p.offsetWidth;p.style.setProperty('--d',(150+k*190)+'ms');p.classList.add('got','arrive');setTimeout(()=>haptic(10),900+k*190)});
 setTimeout(()=>celebrate(S.alb,true),ps.length?1900:200)}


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
function photo(){const p=S.ph;const g=(k,l)=>seg('ph'+k,l,p[k],'ph',k=='mode'?'wide':'').replace(/data-act="ph"/g,`data-act="ph" data-k="${k}"`);const vm='235'.includes(p.mode);
return `<div class="scr phs"><h1 class="big">Photo</h1><p class="lead">Load a reference, see it simply, crop it and grid it for your paper.</p>
<div class="ex"><div class="exL">${p.src?`<div class="${S.phfs?'phfs':''}"><div class="canvwrap"><canvas id="cv"></canvas><div class="gridov" id="gov"></div></div>
<div class="row phrow" style="justify-content:center;margin-top:4px"><button class="btn ghost sm" id="cmp">Hold to see original</button><button class="chip" data-act="phfs">${S.phfs?'Exit full screen':I.expand+' Full screen'}</button>${S.phfs?'':'<button class="chip" data-act="rcrop">Reset crop</button>'}</div></div>
<div class="eyebrow" style="margin-top:14px">Zoom <span id="zv">${p.z.toFixed(1)}</span>×. Drag to move, pinch to zoom.</div><input type="range" min="1" max="5" step="0.05" value="${p.z}" data-act="zoom" class="rng">
<p class="note" id="cap"></p>`:`<div class="empty">No photo yet<label class="btn" style="cursor:pointer">Choose a photo<input type="file" accept="image/*" data-act="file" style="display:none"></label><button class="btn ghost" data-act="sample">Try a sample</button></div>`}</div>
<div class="exR">${p.src?`<label class="btn ghost sm" style="margin-bottom:14px;cursor:pointer">Change photo<input type="file" accept="image/*" data-act="file" style="display:none"></label>`:''}
<div class="ctl"><div class="eyebrow">Values</div>${g('mode',[['0','Colour'],['g','Grey'],['2','Shapes'],['3','3'],['5','5']])}</div>
${vm?`<div class="ctl"><div class="eyebrow">Balance <span id="bv">${p.bal>0?'+':''}${p.bal}</span> <span class="note" style="text-transform:none;letter-spacing:0">(left = more light, right = more dark)</span></div><input type="range" min="-20" max="20" step="1" value="${p.bal}" data-act="bal" class="rng"></div>`:''}
<p class="note" style="margin:0 0 14px">Values use true lightness (L*), the way your eye sees it.</p>
<div class="ctl"><div class="eyebrow">Paper</div>${g('paper',[['A6','A6'],['A5','A5'],['A4','A4'],['S','Square'],['C','Custom']])}</div>
${p.paper=='C'?`<div class="row" style="margin-bottom:14px"><input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.cw}" data-act="cw" aria-label="Width in cm"> × <input class="num" type="number" inputmode="decimal" min="1" max="200" step="0.1" value="${p.ch}" data-act="ch" aria-label="Height in cm"> cm</div>`:p.paper!='S'?`<div class="ctl">${g('ori',[['P','Portrait'],['L','Landscape']])}</div>`:''}
<div class="ctl"><div class="eyebrow">Grid</div>${g('grid',[['0','Off'],['3','Thirds'],['2','2 cm'],['1','1 cm']])}</div>
<div class="ctl"><div class="eyebrow">Soften, to lose detail: <span id="bl">${p.blur}</span></div><input type="range" min="0" max="10" step="0.5" value="${p.blur}" data-act="blur" class="rng"></div>
<div class="sw"><span>Mirror</span><input class="tg" type="checkbox" data-act="mir" ${p.mir?'checked':''} aria-label="Mirror"></div></div></div></div>`}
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



/* ---------- Your paintings, rating, self-marking and Compare ---------- */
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
const CHECKS=['Darkest darks in the same places','Whites of the paper kept','Biggest shape the right size and angle'];
function cmp(){const f=F[S.fig],c=S.cv,m=MY[f[0]]||{},ck=m.ck||[];
return `<div class="scr cmps"><div class="exhead"><button class="back" data-act="cmpclose">‹ Back to the drawing</button><span class="count">${esc(f[1])} · ${LV[S.lv]}</span></div>
<h1 class="big">Compare</h1><p class="lead" style="margin-bottom:14px">Drag and pinch your photo to line it up with the reference.</p>
<div class="row" style="margin-bottom:14px">${seg('cvm',[['side','Side by side'],['over','Overlay']],c.mode,'cv').replace(/data-act="cv"/g,'data-act="cv" data-k="mode"')}${seg('cvv',[['0','Colour'],['3','3 values'],['2','Shapes']],c.val,'cv').replace(/data-act="cv"/g,'data-act="cv" data-k="val"')}</div>
${c.mode=='side'?`<div class="pair"><figure><canvas id="cr" width="800" height="600"></canvas><figcaption>Reference</figcaption></figure><figure><canvas id="cm" width="800" height="600" class="pan"></canvas><figcaption>Yours</figcaption></figure></div>`
:`<div class="pair one"><figure><canvas id="co" width="1000" height="750" class="pan"></canvas><figcaption>Reference with yours on top</figcaption></figure></div><div class="eyebrow" style="margin-top:8px">Yours: <span id="opv">${Math.round(c.op*100)}</span>%</div><input type="range" class="rng" min="0" max="1" step="0.01" value="${c.op}" data-act="op">`}
<div class="card panel" style="margin-top:16px"><div class="eyebrow">Mark yourself. Squint first.</div>
${CHECKS.map((q,i)=>`<div class="sw"><span>${i+1}. ${q}</span><input class="tg" type="checkbox" data-act="ck" data-i="${i}" ${ck[i]?'checked':''} aria-label="${q}"></div>`).join('')}
<p class="note" id="ckmsg" style="margin:10px 0 0">${ckMsg(ck)}</p></div>
<div class="row" style="margin-top:14px"><label class="btn ghost" style="cursor:pointer">Retake photo<input type="file" accept="image/*" data-act="mine" style="display:none"></label><button class="chip" data-act="cvreset">Reset position</button></div></div>`}
function ckMsg(ck){const n=ck.filter(Boolean).length,miss=CHECKS.findIndex((q,i)=>!ck[i]);return n==3?'3 of 3. Try the next level looser.':`${n} of 3. Next time, just work on: ${CHECKS[miss].toLowerCase()}.`}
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
function openMine(fi,blob,fresh){const f=F[fi];S.fig=fi;if(!S.seq.includes(fi)){S.seq=[fi];S.pos=0}const url=URL.createObjectURL(blob);myOK=false;
const m=MY[f[0]];Object.assign(S.cv,{z:1,cx:.5,cy:.5},!fresh&&m&&m.v?m.v:{});if(!fresh&&m)S.lv=m.lv;
myImg.onload=()=>{myOK=true;drawCmp()};myImg.src=url;stop();S.scr='cmp';render()}
function addMine(file){const f=F[S.fig],u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
c.toBlob(b=>{if(!b)return;IDB.set(f[0],b);MY[f[0]]={d:dk(todayD()),t:Date.now(),lv:S.lv,r:RATE[f[0]]?RATE[f[0]].r:null,ck:[]};save('fw.my',MY);openMine(S.fig,b,true)},'image/jpeg',.82)};im.src=u}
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
function paint(still){let b;switch(S.scr){case'today':b=today();break;case'lib':b=lib();break;case'learn':b=learn();break;case'you':b=you();break;case'lsn':b=lesson();break;case'photo':b=photo();break;case'cmp':b=cmp();break;case'alb':b=album();break;default:b=S.full?fs():ex()}
const tb=['today','lib','learn','photo','you'].includes(S.scr);
$('#app').innerHTML=b+(tb?`<nav class="tabbar glass">${seg('tab',TABS,S.scr,'scr')}</nav>`:'');
const sc=$('.scr');if(sc){if(still)sc.classList.add('still');[...sc.children].forEach((el,n)=>el.style.setProperty('--i',Math.min(n,8)))}
if(S.scr=='photo'&&S.ph.src){wirePhoto();if(img.src&&imgOK&&img.src.endsWith(S.ph.src.replace(/^\.?\//,'')))draw();else loadSrc(S.ph.src)}
if(S.scr=='lib'&&S.cat==null){offline();fillMine()}
if(S.scr=='you'){fillMine();persist()}
if(S.scr=='cmp')wireCmp();
if(S.scr=='alb'){fillMine();wireAlbum();arrive()}
if(S.scr=='ex'){const nx=S.seq[(S.pos+1)%S.seq.length];if(S.seq.length>1){const pre=new Image();pre.src=IMG(F[nx],S.lvSeq?S.lvSeq[(S.pos+1)%S.seq.length]:S.lv)}if(S.full)wireFs();else wireSwipe()}
$$('.sqb').forEach(b=>{const on=()=>{const x=$('#sb');x&&x.classList.add('sq')},off=()=>{const x=$('#sb');x&&x.classList.remove('sq')};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(e=>b.addEventListener(e,off))});
const pk=$('#peek');if(pk){const dn=()=>{$('#sb').classList.remove('hide')},up=()=>{if(S.hid&&!S.reveal)$('#sb').classList.add('hide')};pk.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(e=>pk.addEventListener(e,up))}}
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function render(still){const old=blobState();const go=()=>{paint(still);blobs(old)};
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
function lessonGo(i){const a=L[i][4]||'';S.lsnFrom=i;
if(a.startsWith('p:')){const [,c,lv,tm,n]=a.split(':');practise(shuffle(catsIdx(c)).slice(0,+n),0,{lv:+lv,tm:+tm})}
else if(a.startsWith('ph:')){S.ph.mode=a.split(':')[1];savePh();S.scr='photo';render()}
else if(a.startsWith('sp:')){const p=a.split(':'),sec=+(S.sprSel||p[1]);practise(shuffle(catsIdx(p[2])).slice(0,40),0,{sprint:sec,lv:sec<=60?2:3})}
else if(a=='lad'){const pool=catsIdx('mp,fr,bt,ms'),fi=pool[Math.random()*pool.length|0];practise([fi,fi,fi,fi],0,{lvSeq:[0,1,2,3],tm:10})}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--x',(e.clientX-r.left)+'px');b.style.setProperty('--y',(e.clientY-r.top)+'px');b.classList.remove('drop');void b.offsetWidth;b.classList.add('drop')},{passive:true});
const leave=()=>{stop();S.full=false;S.sprint=0;S.lvSeq=null;S.lv=load("fw.lv",S.lv);S.scr=S.from||'today';if(S.scr=='ex')S.scr='today';render()};
document.addEventListener('keydown',e=>{if(S.scr=='cmp'&&e.key=='Escape'){S.scr='ex';render();return}if(S.scr=='photo'&&S.phfs&&e.key=='Escape'){S.phfs=false;render(true);return}if(S.scr!='ex'||e.target.tagName=='INPUT')return;if(S.full&&e.key=='Escape'){fsExit();return}if(e.key=='ArrowRight')step(1,!!S.sprint);else if(e.key=='ArrowLeft')step(-1,!!S.sprint);else if(e.key=='Escape')leave()});
document.addEventListener('click',e=>{if(e.target.closest('.btn,.chip,.cat,.day,.sg,.lesson,.drill')&&navigator.vibrate)navigator.vibrate(8);const t=e.target.closest('[data-act]');if(!t||t.tagName=='INPUT')return;const a=t.dataset.act,i=t.dataset.i;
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
else if(a=='cv'){pick(t);S.cv[t.dataset.k]=i;if(t.dataset.k=='mode')setTimeout(()=>render(true),260);else drawCmp()}
else if(a=='cvreset'){Object.assign(S.cv,{z:1,cx:.5,cy:.5});drawCmp()}
else if(a=='lv'){if(S.lvSeq)return;S.lv=+i;save('fw.lv',S.lv);S.pendLv=null;render(true);const im=$('#sb img');im&&im.classList.add('fade');flashOn()}
else if(a=='tm'){stop();S.tm=+i;render(true);flashOn()}
else if(a=='go'){if(S.run){stop();render(true);return}S.run=true;S.left=S.tm*60;render(true);tid=setInterval(()=>{S.left--;const v=$('#tmv');if(S.left<=0){stop();render(true);const v2=$('#tmv');v2&&(v2.textContent='Pens down');if(navigator.vibrate)navigator.vibrate([40,60,40]);return}v&&(v.textContent=fmt(S.left))},1000);flashOn()}
else if(a=='tip'){S.tip=!S.tip;render(true);flashOn()}
else if(a=='done'){const f=F[S.fig],wasNew=!drawn[f[0]];done[S.dayKey||dk(todayD())]=true;save('fw.done',done);drawn[f[0]]=dk(todayD());save('fw.drawn',drawn);t.innerHTML=I.check+'Drawn · streak '+streak();if(wasNew)earn(f,t)}
else if(a=='ph'){pick(t);S.ph[t.dataset.k]=i;savePh();setTimeout(()=>render(true),t.dataset.k=='paper'||t.dataset.k=='mode'?220:0)}
else if(a=='rcrop'){Object.assign(S.ph,{z:1,cx:.5,cy:.5});savePh();const zr=$('[data-act=zoom]');zr&&(zr.value=1);draw()}
else if(a=='sample'){S.ph.src='img/figs/s2r3-1.jpg';Object.assign(S.ph,{z:1,cx:.5,cy:.5});render(true)}
else if(a=='dlall')dlAll();
else if(a=='bk')backup();
else if(a=='bkgo'){S.scr='you';render();setTimeout(()=>{const sc=$('.scr');sc&&sc.scrollTo({top:sc.scrollHeight,behavior:'smooth'})},700)}
else if(a=='hardgo'){const ix=shuffle(catIdx(+i)).slice(0,5);practise(ix,0,{lv:Math.min(3,S.lv+1)})}
else if(a=='cat2'){S.scr='lib';S.cat=+i;render()}
else if(a=='alb'){S.alb=+i;S.apg=0;S.scr='alb';render()}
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
else if(a=='theme'){pick(t);save('fw.theme',i);setTimeout(applyTheme,120)}
else if(a=='lsn'){S.lsn=+i;S.scr='lsn';render();$('.scr')&&($('.scr').scrollTop=0)}
else if(a=='lback'){S.scr='learn';render()}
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
if(a=='ck'){const f=F[S.fig],m=MY[f[0]];if(m){m.ck=m.ck||[];m.ck[+t.dataset.i]=t.checked;m.sc=m.ck.filter(Boolean).length;save('fw.my',MY);$('#ckmsg').textContent=ckMsg(m.ck)}}
if(a=='file'&&t.files[0]){S.ph.src=URL.createObjectURL(t.files[0]);Object.assign(S.ph,{z:1,cx:.5,cy:.5});render(true)}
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
render(true);persist();
if('serviceWorker' in navigator){let had=!!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('A new version of Flow & Wash is ready. Tap to update.',()=>location.reload());had=true;offline()});
addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(r=>{r.update&&r.update()}).catch(()=>{}))}
