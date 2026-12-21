# Flow & Wash: 7 PM build brief (written 21 Dec 2026, 11:50)

Branch `basics-path` holds this brief and `basics.js` (all Basics content as data). Nothing here is live yet. Build on this branch, test, then merge to main (Pages deploys main).

## Who it is for
Matthew: absolute beginner (does not know when to wet the brush, how much paint, when to dry or dilute). A5 paper, W&N Professional 18 half-pan tin (lid = palette), a few round brushes, Pentel Pointliner 0.4, Derwent Graphik Line Maker 0.5 sepia, pencil. iPad beside him while painting, plus iPhone. Wants quick, satisfying results that keep him motivated. Likes simple Turner-like and loose impressionist work; not high detail. Dislikes tea/milk/cream wording. Oils and oil pastels are parked until after Madeira.

## Goal of tonight
Make the app start from the simplest things and feel more beautiful, more fun and a better teacher. Keep every existing feature (library of 1,012 drawings, figure drawings, 30-day course, Masters, Drills, Photo values tool, attempts, albums, games).

## Part A: assess first (30 min, write findings to docs/AUDIT.md)
1. Walk every screen on phone (390x844) and iPad (1180x820), light and dark: Today, Library, Learn, lesson steps, drawing view, Compare, Photo, You, albums. Screenshot each.
2. Read every lesson in lessons.js (30-day course + 10 Masters) as a total beginner. For each, flag: steps that assume knowledge (brush load, water, wetness, drying), steps with no exact actions, examples too polished to be achievable, timers that are wrong. Fix the text in place.
3. Engagement: what does he see on open, how many taps to start painting, is there one obvious next thing, is progress visible and rewarding.
4. Beauty: typography rhythm, spacing, motion (he wants smooth, liquid, slightly bouncy, satisfying), image quality, consistency of cards. List the top 10 improvements and do the cheap ones tonight.

## Part B: the Basics path (main build)
Content is in `basics.js` (cards, 16 exercises in 5 stages, the 4-phase path, unlock map). Build the UI:
1. **Today:** new top card "Basics · Day N of 16" (exercise title, minutes, one big Start button) until the Basics are done; then "Three ways · Day N" etc. Today's drawing moves below. After a session: celebrate, show the snapped photo beside the example, and say what unlocked.
2. **Learn order:** Your path (phase strip) > Basics (16, by stage) > Quick loose landscapes > 30-day course > Masters > Drills > Teachers.
3. **Exercise player:** reuse the follow-along lesson player (lstep). Each step shows a tag line from `tag` ("Paper: sheen · Brush: juicy · Strength 2"). Tapping a tag opens the matching card (paper/loads/strength). A "?" button on every step of every lesson opens a sheet with all cards (rules, setup, puddle, strength, loads, paper, dry, fix).
4. **Daily warm-up:** before each Foundations exercise, a 2-minute line warm-up from a random Spark-level library drawing (reuse One Line data or the drawing view with a timer).
5. **Snap it:** final step of each exercise saves a photo with attemptsAdd(ref 'B:'+k). Show it in the You wall like other attempts.
6. **Three ways week (days 17 to 23):** one simple scene per day painted as watercolour only, pen and wash, sketch only; after each, rate enjoyment 1 to 5. Store in fw.ways. From day 24 "Your way" sorts quick lessons by his top-rated style.
7. **Quick loose landscapes:** a new section for the 5/10/30/60-minute lessons. Lessons show a lock with "Needs: Basics 3 and 5" until their unlock list in BASICS.unlock is done (soft lock: he can still open them with a "Try anyway" link).
8. **Tags in the existing 30-day course:** add tag objects to its steps where paint is involved.

## Part C: pictures (Higgsfield, approved ~5.25 credits total)
gpt_image_2_6, quality medium, 2k, 4:3, one 4x4 sheet each, then slice to webp like gen-tools. Check for transposed sheets.
1. **Basics swatch sheet** (~1.75): 16 cells matching b:01 to b:16 in order (stripe, strength ladder, three loads, brush marks, flat wash, fading wash, yellow-blue blend, six timing squares, soft and hard edge cloud, lifted clouds, glazed stripes, 3x3 colour chart, orange to grey steps, white boat saved, three-value cup, sunlit house with cool shadow). Real watercolour on white cold-press paper photographed flat, simple and achievable by a beginner, no text, no hands. Save to img/bas/01..16.webp.
2. **5-minute sea and grass** (~1.75, Marah style): progressive steps: dry paper pale Cerulean sky with loose edges and a lifted cloud; sea in sideways strokes of stronger blue with white gaps; Yellow Ochre sand with Sap Green dropped in; grass flicks and V birds; finished. Fill a 4x4 with step 1..5 plus variations (dawn, grey day, evening) for "Use it on".
3. **15-minute sunset** (~1.75, Hannah style): taped edges; wet paper; Winsor Yellow band low; French Ultramarine at top meeting it; Winsor Orange streak at horizon; violet clouds dabbed while damp; dark land strip of Burnt Sienna + Payne's Gray once dry; finished. Plus variations (over the sea, over Funchal hills, pink dawn).
Write both lessons with exact actions in every step (load, strength, paper state, seconds to wait), tags, timer, "Use it on".

## Part D: polish and ship
- Bump SW with `python3 /home/user/work/gen/mksw.py fw-shell-v18` (add basics.js and img/bas to the shell list if needed).
- Test with Playwright on phone and iPad: no console errors; Basics day 1 to 3 flow; tags open cards; "?" sheet; snap saves; Today card advances; old features still open.
- Merge to main, push, check the Pages run, mirror to /mnt/project-files/flowwash/app/, update memory, reply briefly with what to tap first.

## Part E: elite-level design pass (added 21 Dec 13:55, he asked for "more professional, elite-level")
Order tonight: A audit, then E1 to E4 together with B, then C, then D. E5 to E7 if time allows; otherwise list them for the next session.

**E1. Design system first (one file, tokens only)**
- Put all colours, type sizes, spacing, radii, shadows and motion in CSS custom properties at the top of style.css; replace hard-coded values across the app.
- Type scale: 34 / 28 / 22 / 17 / 15 / 13, New York serif for titles, SF for UI, tabular numbers for timers and counts, tighter tracking on big titles, max 62ch text width on iPad.
- 8-point spacing grid, 3 radii (10 / 16 / 24), 2 elevations, 44pt minimum touch targets.
- Colour: space grey default and Chalk; check AA contrast for all text in both; one accent only (paint-blue), used sparingly.
- Icons: one thin-stroke SVG set (SF Symbols feel), no emoji, same weight everywhere.

**E2. Motion system**
- One spring curve family (gentle, snappy, bouncy) as tokens; animate only transform and opacity.
- Shared-element transitions: a card grows into its lesson hero; Back shrinks it home.
- Press states on every tappable thing (scale 0.97 + light), satisfying completion moments (ink bloom, check draws itself).
- Respect prefers-reduced-motion. Hold 60 fps on iPhone (test with the CPU throttled 4x).

**E3. Painting mode (the lesson player, rebuilt)**
- Full-screen, large type readable from arm's length, big Next/Back zones reachable with a wet hand, swipe between steps, progress dots, a ring timer that auto-advances when it ends.
- Screen stays awake while painting (Wake Lock API, iOS 16.4+), with fallback.
- Optional "Read aloud" (speechSynthesis) so he can paint without looking.
- iPad landscape: reference picture left, steps right. Portrait: picture top, step bottom.
- The tag line (Paper / Brush / Strength) as three small chips with icons; the "?" sheet slides up.

**E4. Today and Learn as a premium home**
- Today: greeting, one hero card (the next thing, with its picture and one Start button), then today's drawing, then streak and keepers. Nothing else above the fold.
- Learn: the path as a horizontal strip of 4 phases with progress; sections as large image cards, not lists.
- Image treatment everywhere: paper-texture frame, soft shadow, fixed aspect, blur-up placeholder so nothing jumps while loading.

**E5. Reward and progress**
- Stage completion: a postcard for the album and a short celebration.
- "Keepers": a Sunday 30-minute painting gets framed on the You wall; before-and-after reveal (Day 1 vs now) with a wipe slider.
- Gentle streak (no guilt): a streak freeze already exists; show weeks, not days.

**E6. Details that read as professional**
- Empty states with a picture and one action; skeleton loading; an offline badge; iOS splash screens (apple-touch-startup-image) for iPhone and iPad sizes; correct status bar colour in both themes; no layout shift; tidy safe areas.
- Consistent copy voice: short, warm, plain English, no jargon.

**E7. Quality bar before shipping**
- Lighthouse 95+ for performance, accessibility and best practice on mobile.
- Screenshot matrix (phone, iPad portrait, iPad landscape, both themes) of every main screen, before and after, put on one page (an artifact) for him to approve. Ship only if the "after" column is clearly better everywhere.

## Acceptance
On opening the app he sees one obvious "Start Basics · Day 1" and can paint within 2 taps; every paint step tells him exactly what to do with water, brush and paint; nothing old has gone; it looks and moves better than this morning.


## Part F: the APPROVED DESIGN (made 21 Dec, follow it exactly)
Canvas: https://claude.ai/artifact/WWtSZ8PYt3KiJdmdKeLJRP (7 boards). Source copies: docs/design/*.dc.html, tokens in docs/design/tokens.css (import into styles.css and replace old values).
- Look: "gallery-dark studio". Ground #111113, surfaces #1B1B1E/#242428, warm white text #F4F1EA, ONE accent ultramarine #8EA4FF only for "where you are / do this next". Paintings always sit on paper #F2EEE6, never on grey.
- Type: New York serif (ui-serif) for names of things (titles 34/28/22), SF for doing (step text 20/28, body 17, callout 15, caption 13, eyebrow 12 caps .08em).
- One main button per screen, paper-white fill, dark text, 52-64 px tall. Painting mode buttons 64 px; iPad 72 px.
- Tab bar: thin line icons (sun, grid, book, camera, person) + 10.5 px labels, translucent with blur, hairline top. No text-only pills.
- Today (Main.dc.html): date + serif greeting + 5-dot week (no zero tiles); hero card (paper-framed picture, eyebrow "Basics · Day N of 16", serif title, one line, Start painting); 4-part path bar (Basics, 3 ways, Quick wins, Your way); Today's drawing row.
- Learn (Learn.dc.html): path card; Basics carousel with big paper cards; Quick loose landscapes carousel with time badges and "Opens after Basics N"; list rows for 30-day course, Masters, Drills, Teachers.
- Painting mode (Paint.dc.html): close, story-style progress bars, read aloud, "?"; paper picture panel; a step with no picture shows a recipe diagram (drops + paint = puddle) or ring timer, NEVER an empty box; eyebrow, serif heading, 20 px text, tag chips (Paper/Brush/Strength) that open the help sheet; "Look for" box; Back square + big Next; last step "I've painted it".
- Help sheet (Help.dc.html): bottom sheet, segmented Strength/Brush/Paper, ladder rows with paper swatch, current strength highlighted "THIS STEP", tip box.
- Finished (Done.dc.html): example beside your photo (saved to attempts), 3 tap-to-tick checks, Easy/Just right/Hard, next unlock card with lock, Done for today + Keep going.
- iPad (Ipad.dc.html): landscape split, paper picture panel left with "Colours in this painting" chips, all steps listed right with ticks, step text 21 px, ring timer + Back + Next at the bottom.
- Motion: press scale .97; cards grow into pages (shared element, 420 ms spring with small bounce); sheets rise from the tapped chip; reduce-motion = fades.
