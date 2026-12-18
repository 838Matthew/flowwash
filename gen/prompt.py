FIG_COLS="""COLUMNS. Detail steps down evenly from left to right, with each gap about the same size:

Column 1, STUDY (a moderately detailed sketchbook drawing, NOT a finished illustration): simple facial features (eyes as short marks, a nose line, a mouth line, no wrinkles or moustache texture), hands with suggested fingers, only the main clothing folds, NO fabric patterns or textures, diagonal hatching on the shadow side, a cast shadow, and 3 or 4 layered washes.

Column 2, SKETCH: no eyes or mouth, but the face is modelled with light and shadow: a soft shadow wash on the far side of the face, a hint of the nose and brow with one or two lines. Simple mitten-shaped hands. A complete outline, the 4 or 5 main clothing folds, a darker shadow wash on the shadow side, a small patch of hatching, 2 or 3 washes and a cast shadow.

Column 3, GESTURE: a broken outline made of long flowing lines with small gaps, plus 3 or 4 key interior lines that show the structure (the waistline, a bent knee, the line of the shoulders, an elbow). The head is an oval or hat shape with a small shadow on one side. Feet and hands are simple hooks. Two washes: one for the body, and a darker one for the shadow side and the cast shadow.

Column 4, SPARK (about 12 to 15 lines in total): one curved action line for the spine, the line of the shoulders and the hips, two lines for each arm and leg showing the joints, small hook marks for the hands and feet, an oval head with a hat or hair shape, one or two outline marks along the back, and a single loose wash for the body plus a cast shadow."""
GEN_COLS="""COLUMNS. Detail steps down evenly from left to right, with each gap about the same size:

Column 1, STUDY (a moderately detailed sketchbook drawing, NOT a finished illustration): correct structure, proportions and perspective, key details suggested simply (windows, doors, rigging, leaves or stones as a few marks, never rendered texture), diagonal hatching on the shadow side, a cast shadow, and 3 or 4 layered washes.

Column 2, SKETCH: a complete outline and the main shapes, only the 4 or 5 most important details, a darker shadow wash on the shadow side, a small patch of hatching, 2 or 3 washes.

Column 3, GESTURE: a broken outline made of long flowing lines with small gaps, plus 3 or 4 key interior lines that show the structure and perspective. Two washes: one for the local colour, and a darker one for the shadow side.

Column 4, SPARK (about 12 to 15 lines in total): only the few lines that capture the main shape and its angle, one or two tiny marks for the single most telling detail, and a single loose wash plus a shadow."""
STYLE="""STYLE: an urban sketcher's pen-and-wash travel journal. Hand-drawn, fast and confident, never cartoon or digital. Waterproof DARK SEPIA BROWN fineliner ink (not orange or tan) with a few black accents, varied line weight and natural wobble. Transparent washes in Atlantic blue, ochre, terracotta, sap green and soft grey that sit loosely off the lines, with blooms and hard dried edges, and white paper left for the highlights. Light comes from the upper left, with shadows on the right side. Each drawing is a loose vignette that fades into the white paper at its edges, with clear white space all around it so no two drawings touch. Correct proportions. All people are original and invented.

DO NOT include any text, labels, numbers, signatures, borders or grid lines."""
HEAD="""Create a high-resolution photograph of ONE sheet of bright white cold-pressed 100% cotton rag watercolour paper, shot from directly above in soft even daylight, with the paper texture visible. The sheet is landscape, fills the frame, and has no props.

On it is a neat grid of 16 drawings: 4 rows by 4 columns, with generous white space between them. All drawings are the same size and the whole grid fits inside the sheet, nothing cropped.

ROWS (the same subject and the same viewpoint repeated across the row):
"""
def build(rows,kind):
    r="\n".join(f"{i+1}. {d}" for i,d in enumerate(rows))
    return HEAD+r+"\n\n"+(FIG_COLS if kind=='fig' else GEN_COLS)+"\n\n"+STYLE
if __name__=='__main__':
    import json,sys
    p=build(["A Madeiran fisherman in a woollen hat sitting on a harbour wall, mending a yellow fishing net across his knees.",
    "A woman in traditional Madeiran costume (red and yellow striped skirt, short red cape, small black pointed carapuça cap) walking with a wicker basket of strelitzia flowers on her arm.",
    "An old man in a flat cap leaning on a walking stick at a street corner, looking to one side.",
    "A Monte toboggan driver in white clothes and a straw boater hat, standing behind a wicker sledge, about to push it downhill."],'fig')
    print(len(p));open('/home/user/work/gen/test.txt','w').write(p)
