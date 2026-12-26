/* Flow & Wash Basics path (scaffold, 21 Dec 2026).
 Content only: the UI that shows it is built in the 7 PM session (see docs/BUILD-BRIEF.md).
 Step format matches lessons.js plus a tag object:
   [image, heading, exact actions, timer seconds (0 = none), what to look for, tag]
 tag: {p:'dry'|'wet'|'sheen'|'damp', b:'juicy'|'creamy'|'damp', s:1-5}  (any key may be missing)
 image: 'b:NN' = img/bas/NN.webp (one swatch sheet, to be generated), '' = none */
window.BASICS={
/* tap-to-open reference cards; every tag and the "?" button open one of these */
cards:{
 setup:{t:'Set up',lines:['Two jars of water: one dirty for rinsing, one clean for taking water.','A folded sheet of kitchen roll by your painting hand.','Tape the paper down on all four edges.','Open the tin. The white lid is your palette.','Put one drop of clean water on each pan you will use. Leave it a minute to soften.']},
 puddle:{t:'Make a puddle',lines:['Carry brushfuls of clean water to the lid (count them, see Strength).','Swirl the wet brush on the softened pan for about 5 seconds.','Stir it into the puddle. Repeat for more colour.','Test on scrap paper. Too pale: more paint. Too strong: one more brushful of water.','Mix before you paint, and make more than you think.']},
 strength:{t:'Strength 1 to 5',rows:[[1,'Whisper','6 water : 1 paint','barely there; first sky, far hills'],[2,'Pale','4 : 1','soft and see-through; most first washes'],[3,'Middle','3 : 2','clear colour; second layers'],[4,'Strong','2 : 3','deep but still see-through; shadows, near shapes'],[5,'Rich','almost no water','thick and creamy; the darkest darks, last']],note:'Paint dries about a third lighter. Go one step stronger than looks right.'},
 loads:{t:'Brush loads',rows:[['juicy','Dip in the puddle, lift straight out. A drop hangs at the tip.','Big skies and wet-into-wet.'],['creamy','Dip, then touch the kitchen roll for 1 second.','Most shapes.'],['damp','Dip, then press on the kitchen roll for 3 seconds.','Grass, sparkle, dry-brush texture, lifting out.']]},
 paper:{t:'How wet is the paper?',note:'Look along the paper towards the light.',rows:[['wet','Glossy','A shiny film. Paint spreads wildly. Wait.'],['sheen','Sheen','A soft shine. Best moment to drop in colour; edges stay soft.'],['damp','Damp','No shine but cool to touch. Only add paint thicker than what is there, or you get blooms.'],['dry','Dry','Room temperature. Safe for a new layer with crisp edges.']]},
 dry:{t:'When to dry the brush',lines:['After every rinse: dab on the kitchen roll so you do not water down your puddles.','Before touching paint that is already on the paper: your brush must be drier than the paper.','To lift out a cloud: rinse, squeeze in kitchen roll, touch the wet paint.']},
 rules:{t:'House rules',lines:['Two jars, one kitchen roll. Dab after every rinse.','Mix before you paint. More than you think.','Brush drier than the paper.','Paint dries a third lighter.','Light first, dark last. The paper is your white.','Only paint over a layer when it is bone dry (back of fingers: cool means damp). Hairdryer on low, 30 cm, about a minute.','Stop sooner. The first strokes are usually the best.']},
 fix:{t:'Fix it',rows:[['Cauliflowers / blooms','A wetter brush went into drying paint. Use a drier brush, or wait until it is fully dry.'],['Muddy colour','Too many paints, dirty water, or working over damp layers. Two or three paints per mix; change the water.'],['Streaky wash','Not enough paint mixed, or the brush ran dry. Mix double.'],['Too pale when dry','Go one strength higher next time.'],['Paper buckles','Tape all four edges; use 300 gsm paper.'],['Hard edge you wanted soft','Straight away run a clean damp brush along it. If dry, scrub gently and blot.']]}
},
stages:[
{t:'Water and brush',days:[
 {k:'b1',t:'Your first puddle',min:5,why:'Every painting starts with a puddle in the lid. Get the routine into your hands.',need:'French Ultramarine, scrap paper.',see:'b:01',steps:[
  ['','Set up','Two jars, kitchen roll, paper taped down, one drop of water on French Ultramarine. Wait a minute.',60,'',{}],
  ['','Make the puddle','Carry 4 brushfuls of clean water to the lid. Swirl the wet brush on the blue for 5 seconds and stir it in.',0,'A puddle you can see through, like stained glass.',{s:2}],
  ['b:01','One stripe','Juicy load. Paint one stripe across scrap paper, left to right, in one pass.',0,'An even, see-through blue. If it is patchy, the brush was too dry.',{p:'dry',b:'juicy',s:2}]]},
 {k:'b2',t:'The strength ladder',min:5,why:'Learn how much water makes how much colour. This is the most useful 5 minutes in watercolour.',need:'French Ultramarine.',see:'b:02',steps:[
  ['','Five puddles','Make five puddles in the lid: 6:1, 4:1, 3:2, 2:3 and almost no water (see Strength).',0,'',{}],
  ['b:02','Five squares','Paint a 3 cm square from each puddle in a row, palest first. Creamy load.',0,'A clear step between each square.',{p:'dry',b:'creamy'}],
  ['','Wait and compare','Let them dry. Notice how much lighter they get.',120,'If 4 and 5 look the same, use less water for 5.',{}]]},
 {k:'b3',t:'Three loads, one stroke',min:5,why:'The same paint looks smooth, even or sparkly depending on how wet the brush is.',need:'Any blue.',see:'b:03',steps:[
  ['b:03','Juicy, creamy, damp','Paint the same sideways stroke three times: juicy, then creamy, then damp.',0,'Juicy leaves a wet bead, creamy is even, damp breaks up and sparkles.',{p:'dry',s:3}]]},
 {k:'b4',t:'Brush marks',min:10,why:'Grass, birds, trees and people are all made of a few marks.',need:'Payne\'s Gray or Sap Green.',see:'b:04',steps:[
  ['','Press and lift','Touch with the tip, press down, lift off: thin, thick, thin. Ten times.',0,'',{b:'creamy',s:4}],
  ['','Dots and flicks','Dots with the tip. Flick upward from the base for grass.',0,'',{b:'damp',s:4}],
  ['b:04','Birds and side strokes','Small V birds with just the tip. Then lay the brush on its side and drag.',0,'Hold the brush further back for looser marks.',{b:'creamy',s:4}]]}]},
{t:'Washes',days:[
 {k:'b5',t:'The flat wash',min:10,why:'One even colour with no stripes: the base of every sky and sea.',need:'Cerulean Blue, a book to tilt the board.',see:'b:05',steps:[
  ['','Tilt and mix','Put a book under the top edge of the board. Mix a big Strength 2 puddle.',0,'',{s:2}],
  ['b:05','Stripe by stripe','Juicy load. Stripe across the top. Next stripe just touches the wet bead at the bottom of the last. Keep going down. Never go back.',0,'Even colour. Stripes mean the brush ran dry or you went back.',{p:'dry',b:'juicy',s:2}]]},
 {k:'b6',t:'The fading wash',min:10,why:'Dark at the top fading to white: every clear sky.',need:'French Ultramarine.',see:'b:06',steps:[
  ['b:06','Fade it','Start Strength 4. Before each new stripe add one brushful of clean water to the puddle. Finish with clean water only.',0,'A smooth fade to white paper.',{p:'dry',b:'juicy',s:4}]]},
 {k:'b7',t:'Two colours meeting',min:10,why:'Two colours melting into each other: the start of every sunset.',need:'Winsor Yellow, French Ultramarine.',see:'b:07',steps:[
  ['','Wet the paper','Juicy brush of clean water over the whole area. Wait for the shine to soften.',45,'',{p:'wet',b:'juicy'}],
  ['b:07','Yellow low, blue high','Yellow along the bottom third, blue across the top. Let them meet. Tilt gently, then leave it.',0,'A soft change; a little green where they meet is fine.',{p:'sheen',b:'juicy',s:3}]]}]},
{t:'Wet, damp, dry',days:[
 {k:'b8',t:'The timing test',min:10,why:'The same drop of paint behaves completely differently as the paper dries.',need:'French Ultramarine.',see:'b:08',steps:[
  ['','Six wet squares','Wet six squares with clean water.',0,'',{p:'wet',b:'juicy'}],
  ['b:08','Drop on the clock','Drop Strength 3 blue in square 1 now, 2 at 30 s, then 1, 2, 3 minutes, and the last when dry.',240,'Very soft, soft, blooms, then hard edges. Snap this: it is your timing chart.',{b:'creamy',s:3}]]},
 {k:'b9',t:'Soft and hard edges',min:5,why:'Hard edges say look here; soft edges say far away or moving.',need:'Any blue.',see:'b:09',steps:[
  ['b:09','Paint, then soften','Paint a cloud shape on dry paper. Straight away run a clean damp brush along one side.',0,'One crisp edge, one fading edge.',{p:'dry',b:'creamy',s:3}]]},
 {k:'b10',t:'Lifting out',min:5,why:'Clouds, mist and light on water come from taking paint away.',need:'French Ultramarine, kitchen roll.',see:'b:10',steps:[
  ['','Paint a sky','Strength 3 wash.',0,'',{p:'dry',b:'juicy',s:3}],
  ['b:10','Lift','While wet, press a squeezed brush or a twist of kitchen roll into it. When dry, scrub one spot with a damp brush and blot.',0,'Soft white clouds.',{b:'damp'}]]}]},
{t:'Layers and colour',days:[
 {k:'b11',t:'Glazing',min:10,why:'Layering clean colour over dry colour without mud.',need:'Winsor Yellow, Permanent Rose, French Ultramarine.',see:'b:11',steps:[
  ['','Yellow stripes','Three Strength 2 stripes of yellow. Let them dry completely.',180,'',{p:'dry',b:'creamy',s:2}],
  ['b:11','Cross them','One quick pass of rose across them; dry; then blue.',0,'Clean oranges, greens, violets. Blurry means it was not dry.',{p:'dry',b:'creamy',s:2}]]},
 {k:'b12',t:'Your colour chart',min:10,why:'Three paints make almost everything you need.',need:'Winsor Yellow, Permanent Rose, French Ultramarine.',see:'b:12',steps:[
  ['b:12','3 by 3 grid','Mix the three two at a time in the lid; paint each mix. Then let two meet on the paper instead.',0,'Never more than 2 or 3 paints in one mix.',{p:'dry',b:'creamy',s:3}]]},
 {k:'b13',t:'Bright and quiet colour',min:10,why:'Bright colour near and in the light, quieter colour far away and in shadow.',need:'Winsor Orange, Burnt Sienna, French Ultramarine.',see:'b:13',steps:[
  ['b:13','Quieten it','Orange square, then make it quieter step by step with touches of blue. Repeat with Burnt Sienna and blue: soft greys to a lively near-black.',0,'',{p:'dry',b:'creamy',s:3}]]}]},
{t:'Light, shadow and distance',days:[
 {k:'b14',t:'Saving the whites',min:10,why:'There is no white paint. The paper is your brightest light.',need:'Pencil, Cerulean, French Ultramarine.',see:'b:14',steps:[
  ['','Draw a boat','Lightly draw a small boat or house.',0,'',{}],
  ['b:14','Paint around it','Paint sky and sea around the shape. Skip a damp brush across the sea for sparkles.',0,'The white shape glows.',{p:'dry',b:'juicy',s:2}]]},
 {k:'b15',t:'Three values',min:10,why:'If the lights and darks are right, the colour hardly matters.',need:'One colour, the Photo tool.',see:'b:15',steps:[
  ['','Find the shapes','Take a photo. In Photo, set Values to 3.',0,'',{}],
  ['b:15','Paint three','Paint it with only paper, Strength 2 and Strength 4.',0,'It reads clearly with no colour.',{p:'dry',b:'creamy'}]]},
 {k:'b16',t:'Sunlight and shadow',min:15,why:'You make sunshine by painting the shadow.',need:'Yellow Ochre, French Ultramarine, Permanent Rose.',see:'b:16',steps:[
  ['','Warm light','Whole house in a Whisper of Yellow Ochre. Let it dry.',120,'',{p:'dry',b:'juicy',s:1}],
  ['','Mix the shadow','Ultramarine with a touch of rose, Strength 3.',0,'',{s:3}],
  ['b:16','Shadow side and cast shadow','Shadow side in one go. Then the cast shadow on the ground: crisp by the house, softer further away.',0,'Warm light, cool shadow. Strong sun means a big difference.',{p:'dry',b:'creamy',s:3}]]}]}
],
/* the path: phases shown on Today and Learn; lessons unlock as their basics are done */
path:[
 {k:'found',t:'Foundations',sub:'Days 1 to 16',daily:'2-minute line warm-up from a Spark drawing, then one Basics exercise. Snap it.'},
 {k:'three',t:'Three ways',sub:'Days 17 to 23',daily:'Paint one simple scene three ways: watercolour only, pen and wash, sketch only. Rate which you enjoyed.'},
 {k:'quick',t:'Quick wins',sub:'Unlock along the way',daily:'5, 10, 30 and 60-minute loose landscapes.'},
 {k:'yours',t:'Your way',sub:'From day 24',daily:'Your favourite style comes first.'}
],
/* Quick loose landscapes (approved samples, 21 Dec). Same step format. Pictures: img/lsn/qsea-N, qsun-N; use: finished variations */
quick:[
 {k:'q_sea5',t:'Sea, sand and grass',min:5,why:'A whole beach in five minutes: sky, sea, sand and grass, each in one go. Fresh beats finished.',need:'Cerulean Blue, French Ultramarine, Yellow Ochre, Permanent Sap Green, Payne\'s Gray. Small paper, taped.',hero:'qsea-4',
  use:[['qsea-v1','Dawn','Pale pink sky (Permanent Rose, strength 1), lilac sea.'],['qsea-v2','Grey day','Payne\'s Gray in the sky and sea, strength 2.'],['qsea-v3','Evening','Yellow Ochre sky, deep Ultramarine sea.']],
  steps:[
  ['','Mix first','Make three puddles in the lid: Cerulean at strength 2 (4 brushfuls of water, 5-second swirl), French Ultramarine at strength 4, Yellow Ochre at strength 2.',0,'Three puddles ready before you touch the paper.',{s:2}],
  ['qsea-1','Sky','Paper dry. Juicy load of Cerulean. Paint the top half in loose sideways strokes, leaving ragged edges and a few white gaps. Rinse, squeeze the brush in kitchen roll and press it once into the wet sky to lift a cloud.',0,'Soft broken edges and one pale cloud.',{p:'dry',b:'juicy',s:2}],
  ['qsea-2','Sea','Creamy load of Ultramarine. Drag sideways strokes across the middle band, pressing lightly so the brush skips and leaves white sparkles.',0,'Little white gaps on the water: that is the sparkle.',{p:'dry',b:'creamy',s:4}],
  ['qsea-3','Sand','Juicy Yellow Ochre across the strip under the sea. While it is still shiny, touch a little Sap Green into one end and let it spread.',0,'Green melting softly into the sand.',{p:'dry',b:'juicy',s:2}],
  ['qsea-4','Grass and birds','Wait a minute, or hairdryer on low. Damp load of Sap Green with a touch of Payne\'s Gray, strength 4: flick upwards from the bottom corner. Then, with just the tip, three small V birds.',60,'Sharp flicks and tiny birds. Then stop.',{p:'dry',b:'damp',s:4}]]},
 {k:'q_sunset15',t:'Easy sunset',min:15,why:'Wet paper, three colours, one dark strip. The glow does itself if you leave it alone.',need:'Winsor Yellow, French Ultramarine, Winsor Orange, Permanent Rose, Burnt Sienna, Payne\'s Gray. Masking tape.',hero:'qsun-4',
  use:[['qsun-v1','Over the sea','Make the land a low headland; leave a yellow glint on the water.'],['qsun-v2','Funchal hills','Steep hills; dot tiny town lights with the tip.'],['qsun-v3','Pink dawn','Permanent Rose instead of orange, all strength 2.']],
  steps:[
  ['','Tape and mix','Tape all four edges. Make five puddles: Winsor Yellow, French Ultramarine, Winsor Orange and violet (Ultramarine + Permanent Rose), all strength 3, plus a dark of Burnt Sienna + Payne\'s Gray at strength 5.',0,'Five puddles, mixed before you start.',{s:3}],
  ['','Wet the paper','Juicy load of clean water. Brush it over the whole sky until it is glossy, then wait for the shine to soften to a sheen.',45,'A soft sheen, no puddles standing.',{p:'wet',b:'juicy'}],
  ['qsun-1','Yellow and blue','Juicy Winsor Yellow: one band across the lower third, side to side. Then Ultramarine from the top edge down to just above the yellow, letting them touch.',0,'They melt together. Leave a sliver of paper between them if they turn green.',{p:'sheen',b:'juicy',s:3}],
  ['qsun-2','Orange and clouds','Creamy Winsor Orange: one thin streak just above the horizon. Then creamy violet: dab three or four cloud shapes while the paper is still damp.',0,'Soft fuzzy clouds, not hard ones.',{p:'damp',b:'creamy',s:3}],
  ['','Let it dry','Hands off. Dry it fully: hairdryer on low, 30 cm away, about a minute, or five minutes in the air.',120,'Back of your fingers: cool means still damp.',{p:'dry'}],
  ['qsun-3','Dark land','Creamy load of the dark mix. Paint a low strip of land along the bottom with a bumpy top edge, in one go.',0,'A crisp dark edge against the glowing sky.',{p:'dry',b:'creamy',s:5}],
  ['qsun-4','Peel the tape','When it is bone dry, peel the tape slowly, pulling away from the painting.',0,'Clean white borders. Done.',{}]]}
],
/* which quick-win lessons need which basics */
/* Three ways week (days 17 to 23): one boat and one Santana house, each painted three ways, then pick a favourite. Pictures are library drawings: f:ID:level */
three:[
 {k:'w_boat_wc',way:'wc',t:'Boat, watercolour only',min:20,why:'Shapes made by colour alone, no outlines. The paint has to do all the talking.',need:'French Ultramarine, Winsor Yellow, Cadmium-Free Red, Permanent Rose. A5 paper, taped. A pencil for three faint guides only.',hero:'f:bt03r1:1',steps:[
  ['f:bt03r1:2','Mix first','Make four puddles in the lid: French Ultramarine at strength 3 (3 brushfuls of water, 2 swirls of paint), Winsor Yellow at strength 2, Cadmium-Free Red at strength 3, and a violet of Ultramarine with a touch of Permanent Rose at strength 3.',0,'Four puddles ready before the brush touches the paper.',{s:3}],
  ['f:bt03r1:2','Three faint guides','Very lightly in pencil: one long curve for the top of the hull, one for the bottom, and a box for the cabin. Nothing else.',0,'You can barely see the lines. They only tell the paint where to go.',{p:'dry'}],
  ['f:bt03r1:1','Stripes','Creamy load of the blue: paint the top stripe of the hull in one pass. Rinse and dab. Yellow stripe just under it, leaving a hair of white paper between them so they do not run together. Then the red, down to the bottom curve.',0,'Three clean stripes with thin white gaps. Do not go back into them.',{p:'dry',b:'creamy',s:3}],
  ['f:bt03r1:1','Cast shadow','Juicy load of the violet: one flat shadow under the boat, wider on the right. Rinse, dab, and soften its far edge with the clean damp brush.',60,'A shadow that sits the boat on the ground: crisp by the hull, soft far away.',{p:'dry',b:'juicy',s:3}],
  ['f:bt03r1:0','Cabin and darks','When everything is dry: the cabin in a pale blue-grey at strength 2, the windows as small dabs at strength 4, the mast as one thin stroke with the tip.',120,'Only a few darks. Leave most of the cabin white.',{p:'dry',b:'creamy',s:2}],
  ['','Stop and look','Put the brush down and step back two metres. On the next screen, say how much you enjoyed it.',0,'A boat made of colour, with no outlines at all.']]},
 {k:'w_boat_pw',way:'pw',t:'Boat, pen and wash',min:20,why:'The pen carries the drawing, so the washes can be quick and loose. Lines first, colour second.',need:'Your black Pentel Pointliner 0.4 or the sepia Line Maker. The same four paints as yesterday.',hero:'f:bt03r1:0',steps:[
  ['f:bt03r1:1','Pen first','Draw the boat with the pen in slow, steady lines: hull curve, bottom curve, cabin box, mast. Let lines overshoot at the corners.',300,'Lines that wobble and overshoot look alive. Do not rub anything out.'],
  ['f:bt03r1:1','Let the ink dry','Give the ink a minute, then touch a corner with your fingertip. No smudge means it is ready for water.',60,'Both of your pens are waterproof once dry, so the lines will not run.'],
  ['f:bt03r1:0','Loose washes','Creamy loads at strength 2 to 3: the blue, yellow and red stripes. Let the colour slip over the lines a little; it does not need to fill them exactly.',0,'Colour a little outside the lines is the charm of pen and wash.',{p:'dry',b:'creamy',s:3}],
  ['f:bt03r1:0','Shadow, then stop','Juicy violet for the shadow under the hull. Then stop: the pen has already done the detail.',60,'Fewer washes than yesterday. The lines carry it.',{p:'dry',b:'juicy',s:3}],
  ['','Stop and look','Lay it beside yesterday\'s boat. On the next screen, say how much you enjoyed this one.',0,'Which one would you hang up?']]},
 {k:'w_boat_sk',way:'sk',t:'Boat, sketch only',min:15,why:'No paint at all. Just looking and lines, which you can do anywhere: a café, a bench, the harbour.',need:'A pencil or your pen, and any paper. No paint today.',hero:'f:bt03r1:2',steps:[
  ['f:bt03r1:2','One big shape','In one minute, draw only the outside shape of the boat, as one closed outline.',60,'One closed shape. No cabin and no stripes yet.'],
  ['f:bt03r1:1','Add the parts','Add the cabin, the mast and the lines of the stripes. Keep the pencil moving and do not rub out.',180,'A wrong line is fine. Draw a better one on top of it.'],
  ['f:bt03r1:0','Shade with hatching','Hatch the shadow side and the shadow on the ground: lines at about 45 degrees, 2 mm apart. Cross-hatch only the darkest part, under the hull.',240,'Three values: bare paper, single hatching, cross-hatching.'],
  ['','Stop and look','On the next screen, say how much you enjoyed it. Three days, three ways, one boat.',0,'No paint, and it still reads as a boat.']]},
 {k:'w_house_wc',way:'wc',t:'Santana house, watercolour only',min:20,why:'The thatched house is one big triangle. Perfect for painting with colour alone.',need:'Cerulean Blue, Yellow Ochre, Raw Umber, French Ultramarine, Permanent Sap Green, a little Cadmium-Free Red. A5 paper, taped.',hero:'f:ms02r1:1',steps:[
  ['f:ms02r1:2','Mix first','Puddles in the lid: Cerulean at strength 1, Yellow Ochre at strength 2, Raw Umber at strength 3, French Ultramarine at strength 3, Sap Green at strength 3, and a small one of Cadmium-Free Red.',0,'Every colour ready before you start.',{s:2}],
  ['f:ms02r1:2','Faint guides','Very lightly in pencil: the big triangle of the roof, the door, two windows.',0,'Four shapes, barely visible.',{p:'dry'}],
  ['f:ms02r1:1','Sky around the roof','Juicy Cerulean at strength 1: a few loose patches of sky beside the roof. Leave plenty of white.',0,'Broken patches of blue, not a solid sky.',{p:'dry',b:'juicy',s:1}],
  ['f:ms02r1:1','Thatch','Creamy Yellow Ochre over the whole roof triangle. While it still has a sheen, drag a few Raw Umber streaks downwards with the tip.',60,'Soft streaks that follow the thatch downwards.',{p:'sheen',b:'creamy',s:2}],
  ['f:ms02r1:0','Door, trim and bush','When the roof is dry: the door in red, the window frames as thin blue lines with the tip, and one juicy green blot for a bush at a corner.',120,'Small bright notes against the big pale triangle.',{p:'dry',b:'creamy',s:3}],
  ['','Stop and look','Step back. On the next screen, say how much you enjoyed it.',0,'A house built from colour patches only.']]},
 {k:'w_house_pw',way:'pw',t:'Santana house, pen and wash',min:20,why:'Lines for the windows and the thatch, quick colour on top.',need:'Your pen, and the same paints as yesterday.',hero:'f:ms02r1:0',steps:[
  ['f:ms02r1:1','Pen first','With the pen: the roof triangle, the door, the windows, then a few downward strokes for the thatch.',300,'A few thatch strokes are enough. Do not draw every straw.'],
  ['f:ms02r1:1','Let the ink dry','Wait a minute and test a corner with your fingertip.',60,'Dry ink will not run under the wash.'],
  ['f:ms02r1:0','Washes over the lines','Creamy Yellow Ochre on the roof, red on the door, a touch of blue in the windows, a green blot for the bush. Strength 2 to 3.',0,'Quick, loose colour. The lines hold it together.',{p:'dry',b:'creamy',s:3}],
  ['','Stop and look','Lay it beside yesterday\'s house. On the next screen, say how much you enjoyed it.',0,'Which version feels more like you?']]},
 {k:'w_house_sk',way:'sk',t:'Santana house, sketch only',min:15,why:'The same house in lines and hatching. Notice how quickly it comes.',need:'A pencil or your pen, and any paper.',hero:'f:ms02r1:2',steps:[
  ['f:ms02r1:2','One big triangle','In one minute: the roof triangle and the white wall below it.',60,'Two shapes. That is already the house.'],
  ['f:ms02r1:1','Door, windows, bush','Add the door, the windows and a scribble of bush.',180,'Keep the pen moving.'],
  ['f:ms02r1:0','Hatch the thatch','Short downward strokes on the roof, closer together on the shadow side.',240,'The roof looks darker where the strokes are closer.'],
  ['','Stop and look','On the next screen, say how much you enjoyed it.',0,'Six pictures done this week.']]},
 {k:'w_pick',way:'pick',t:'Choose your way',min:10,why:'Six pictures, three ways. Pick the one you most wanted to keep doing, and the app will lead with it.',need:'This week\'s six pictures.',hero:'f:bt03r1:1',steps:[
  ['f:bt03r1:1','Lay them out','Put all six pictures side by side. Photograph them together if you like.',0,'Do not judge the skill. Notice which one you enjoyed making.'],
  ['f:ms02r1:1','Pick your way','On the next screen, choose the way you enjoyed most. From tomorrow, your daily lesson leads with it.',0,'There is no wrong answer. You can change it any time.']]}
],
/* Oil pastel basics (26 Dec): for a complete beginner with the Sennelier 12 introductory set. Step tag r = pressure 1-5.
   Methods from beginner teachers: light pressure first and heavy last, finger blending for smooth gradients (Smitha Rao), sky gradients over a horizon (Michelle Gooi), layering to mix, scratching through, white last. Pictures: img/lsn/op-*. */
pastel:[
 {k:'p1',t:'Meet your pastels',min:5,why:'Oil pastels are like soft, creamy crayons. How hard you press changes everything, so start by feeling it.',need:'Orange and Delft Blue. A5 paper taped down, kitchen roll or baby wipes.',hero:'op-12',steps:[
  ['','Set up','Tape your paper to the table or a board on all four sides. Put kitchen roll or baby wipes beside you. Oil pastel never dries, so keep a scrap of paper under your hand to stop smudges.',0,'Paper flat and taped, wipes ready.'],
  ['op-11','Three pressures','Take Orange (fourth from the top in the box). Hold it near the tip like a pencil. Draw a stripe as gently as stroking a cat: pressure 1. Under it, press as if writing your name: pressure 3. Under that, press firmly until no paper shows: pressure 5.',0,'Speckled, then half covered, then solid and shiny.',{r:3}],
  ['op-12','Side and tip','Peel back a little of the paper sleeve on Delft Blue. Lay it on its side and drag it sideways for one wide band. Then use the tip to draw three thin wavy lines.',0,'One wide soft band, three thin lines.',{r:2}],
  ['op-12','Wipe the tip','Pastels pick up other colours as you work. Before each new colour, rub the tip on kitchen roll until it shows its true colour again. Do this every time.',0,'Clean colour on every stroke.']]},
 {k:'p2',t:'The pressure ladder',min:5,why:'Five squares, one colour, five pressures. Once your hand knows these, every picture gets easier.',need:'Delft Blue, a pencil.',hero:'op-23',steps:[
  ['op-21','Five boxes','With a pencil, draw five boxes in a row, each about the size of a stamp. Fill the first with Delft Blue at pressure 1: barely touching, so the paper sparkles through.',0,'Mostly paper with blue speckles.',{r:1}],
  ['op-22','Boxes 2, 3 and 4','Box 2 at pressure 2, a little firmer. Box 3 at pressure 3. Box 4 at pressure 4, firm enough that only tiny white dots are left. Short sideways strokes, all the same direction.',0,'Each box clearly darker than the last.',{r:3}],
  ['op-23','Box 5','Press hard and go over it twice. Pressure 5 is thick and shiny, with no paper showing at all.',0,'Solid, glossy blue.',{r:5}],
  ['op-23','Check it','Look at all five. If two look the same, go back over the second one a little harder. Then photograph it and use Check your ladder on the next screen.',0,'Five clear steps from pale to rich.']]},
 {k:'p3',t:'Two colours, one blend',min:10,why:'A smooth change from yellow to orange is the start of every sunset. Your finger does the magic.',need:'Lemon Yellow, Orange, kitchen roll.',hero:'op-34',steps:[
  ['op-31','Yellow first','Lemon Yellow (sixth from the top). Light sideways strokes, pressure 2, over the left two thirds of a box about the size of a postcard.',0,'Even pale yellow, paper still showing.',{r:2}],
  ['op-32','Orange from the other side','Orange, pressure 2, over the right two thirds. The two colours overlap in the middle.',0,'Orange covering the right side and the middle.',{r:2}],
  ['op-33','Light over dark','Go back over the middle with Lemon Yellow, pressure 3. A lighter colour on top pulls the two together. Wipe the tip first.',0,'The middle turns a warm yellow-orange.',{r:3}],
  ['op-34','Blend with your finger','Wipe your finger dry. Rub small circles across the middle, then long sideways strokes from yellow into orange. Wipe your finger, then smooth from orange back into yellow.',0,'No line where the colours meet.']]},
 {k:'p4',t:'Mixing by layering',min:10,why:'Your box has no pink, purple or grey. You make them by layering one colour over another.',need:'Lemon Yellow, Delft Blue, Red, White.',hero:'op-42',steps:[
  ['op-41','First layer light','Draw four boxes. Fill the first with Lemon Yellow at pressure 2. Keep it light: a heavy first layer is too slippery for anything to stick on top.',0,'Pale yellow with paper showing.',{r:2}],
  ['op-42','Green, orange, purple, pink','Over the yellow, add Delft Blue at pressure 2 to make green. Box 2: Lemon Yellow, then Red, makes orange-red. Box 3: Red, then Delft Blue, makes purple. Box 4: Red, then White at pressure 4, makes pink.',0,'Four new colours your box does not have.',{r:2}],
  ['op-42','The golden rule','Light pressure first, heavy last. Once a patch is heavy and shiny, more colour will slide around instead of mixing. Write it at the top of your page.',0,'Light first, heavy last.']]},
 {k:'p5',t:'Marks that make things',min:10,why:'Flowers, grass, trees and shadows are just four marks. Learn them and you can draw a whole garden.',need:'Red, Lemon Yellow, White, Dark Green, Cinnabar Green, Dark Brown, French Ultramarine.',hero:'op-54',steps:[
  ['op-51','Dots for flowers','Tap the tip straight down on the paper, pressure 4. Red, Lemon Yellow and a few White dots, in a loose cloud.',0,'Round dots, not dashes.',{r:4}],
  ['op-52','Flicks for grass','Cinnabar Green (the brighter green). Start at the bottom and flick upwards fast, lifting as you go, so each blade ends in a point. Add a few Dark Green flicks between them.',0,'Thin pointed blades, all slightly different.',{r:3}],
  ['op-53','Little loops for trees','Dark Green, then Cinnabar Green: small scribbled loops in a bunch, like a cauliflower. Add a short Dark Brown trunk underneath.',0,'Bumpy round tree tops.',{r:3}],
  ['op-54','Lines for shadow','French Ultramarine (the dark navy). Short parallel lines in one direction, then cross them in the other direction. The closer the lines, the darker the shadow.',0,'A woven patch of shadow.',{r:2}]]},
 {k:'p6',t:'Scratch it out',min:10,why:'Bright colour hidden under dark, then scratched back out. Instant stars, grass and fireworks.',need:'Lemon Yellow, Red, Orange, Light Blue, French Ultramarine, Black, a cocktail stick or the end of a paperclip.',hero:'op-63',steps:[
  ['op-61','Bright underneath','Fill a postcard-sized box with Lemon Yellow at pressure 5. Across the top third, add patches of Red, Orange and Light Blue, also pressure 5.',0,'Thick, shiny, bright colour, no paper showing.',{r:5}],
  ['op-62','Dark on top','Cover the whole box with French Ultramarine at pressure 5, then go over it lightly with Black.',0,'All the bright colour hidden.',{r:5}],
  ['op-63','Scratch','With a cocktail stick, scratch little stars in the top, grass flicks along the bottom, and a spiral in the middle. Wipe the wax off the stick now and then.',0,'Bright lines glowing out of the dark.']]},
 {k:'p7',t:'Light on top',min:5,why:'There is no paper left to save on a heavy area, so the brightest lights go on last, thick and white.',need:'Light Blue, French Ultramarine, White.',hero:'op-72',steps:[
  ['op-71','Sky and sea','Light Blue across the top quarter, pressure 4. French Ultramarine below it, pressure 4.',0,'Two solid bands.',{r:4}],
  ['op-72','Sparkles and a paler sky','White over the Light Blue, pressure 3: the sky turns paler. Then wipe the tip and press short White dashes onto the sea, pressure 5.',0,'Pale sky and bright white sparkles on dark water.',{r:5}]]},
 {k:'p8',t:'Your first picture: sunset over the sea',min:15,why:'Everything you have learned in one small picture. It always looks good, so enjoy it.',need:'Pencil, Lemon Yellow, Orange, Red, Delft Blue, French Ultramarine, Dark Brown, Black, White. Paper taped down.',hero:'op-85',steps:[
  ['op-81','The horizon','With a pencil, draw one light straight line across, about a third of the way up the paper.',0,'One faint line. That is the sea\'s edge.'],
  ['op-82','Sky in three bands','Lemon Yellow just above the line, pressure 2. Orange above that, overlapping it. Red at the very top, pressure 1. A touch of Delft Blue in the top corners.',0,'Three soft bands, paper still showing.',{r:2}],
  ['op-83','Blend the sky, add the sea','Go over each join with the lighter colour, then blend with your finger in long sideways strokes. Below the line: Delft Blue, pressure 3, then French Ultramarine at the bottom, pressure 4.',0,'A glowing sky and a deep sea.',{r:3}],
  ['op-84','A dark headland','On the left, draw a hill sitting on the horizon. Fill it with Dark Brown at pressure 5, then a little Black over it.',0,'A solid dark shape against the glow.',{r:5}],
  ['op-85','Sun, sparkle and birds','Lemon Yellow sun, then a White dab in its middle, pressure 5. Short White and yellow dashes straight down the sea under it. Three tiny Black V birds with the tip. Then stop.',0,'A bright path of light on the water.',{r:5}]]}
],
unlock:{q_sea5:['b3','b5'],q_sunset15:['b7','b8']}
};
