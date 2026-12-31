# Anime face modeling procedure to match the drawing

Write all interface text, examples, reports, documentation and future agent guides in English. Respond to each user in their requested language. Refer to reference data only as presets. Keep private source names and paths out of all deliverables.

## Full character workflow

Before creating geometry or changing topology, honour the existing density choice or polygon budget. If missing, ask the user in their language for the overall density or limit and wait for the answer. Include the outfit, hair and accessories for a complete character. For a numeric limit, confirm the unit and measurement stage. Inspection alone needs no new choice.

Fit the face first. If the user has not chosen a [body fitting method](Wrap/README.md#choose-a-body-fitting-method) for this character, ask in their language, "Which body fitting method would you like to use?" Explain both options and wait before fitting the body. Use [Classic](Wrap/README.md#agent-task) for the existing preset, slider or numeric workflow. For [Curve-based](Wrap/Standing.md), review mirrored contours from a standing A or T front view and optional profile, fit the surface, then derive the final joints. Skip the question for face-only work and inspection. For Curve-based, compare each segment with the drawing. In that pass, mark regions hidden by hair or clothing and use the scaled base preset there. Transfer only visible section measurements. Place joints from the resulting sections and keep the hand and foot shapes of the template. The agent should refine any mismatched arcs and recheck the fit. Verify both mesh stages before building clothing, hair and accessories. Ask the user before hiding skin covered by clothing. Keep the complete body enabled until the user approves an outfit-specific mask. See the [agent workflow](Engine/AGENTS.md#full-character-workflow).

## High quality modelling and shading

### Plan a high quality finish

When the user asks for high quality, a polished final model or comparable visual fidelity, reserve enough time for dedicated modelling, texture painting, shader development and repeated render reviews. Plan this work at the start, including for a medium density mesh. Apply every compatible technique that visibly improves the requested result. Choose by material, reference style, viewing distance and target renderer. Preserve the agreed scope, topology constraints and performance budget. A successful fit or a flat colour preview is an intermediate checkpoint.

1. Establish a neutral light rig, matching reference cameras, close views and the intended display resolution. Save a baseline. Identify what defines the character at full size and what must survive a close view. Test the most demanding material early in the delivery renderer.
2. After fitting, refine silhouette breaks, eyelid and lip contact, lash volume, ear rims, lock tips, garment thickness, tension folds, layered seams, closures and bevels where visible. Build forms that change silhouette, parallax or occlusion in geometry. Put fine weave, grain, fine stitching and small colour breaks into textures where they read better. Inspect under moving light and repeat the affected pose and coverage checks.
3. Lay out stable UVs with sufficient padding and texel density for the closest intended view. Inspect with a checker and at reduced texture sizes. Reserve unique space for asymmetric features. Paint local colour and gradients, then author the roughness, normal, highlight, shadow, opacity and outline masks needed by each material. Treat colour as colour and sample numeric masks and distance fields as linear data. Check channel packing, normal orientation, filtering and seam bleed after export.

### Shade an anime face with a directional shadow map

Use a face SDF (signed distance field) shader or an equivalent artist-controlled directional toon shader by default for a high quality anime face. Fit the shadow shapes to this face. Keep skin pigment, blush, lip colour, moving face shadows and shadows from hair or headwear independently adjustable.

1. Draw the lit and shaded regions for frontal, oblique, side and rear light in the fitted face UVs. Art-direct the transitions across the brow, nose, cheeks, lips and chin. Preserve the eyes and mouth through the turn. Inspect each side independently.
2. Match the shader to the map encoding. For angle-indexed signed distance fields, interpolate adjacent fields for the current light angle and soften the zero crossing. For a per-texel turn threshold, compare the normalised light angle to that threshold with a narrow smooth transition. Record the sign, angle range and channel convention. Use separate left and right channels when needed. Mirror a single field only when anatomy, artwork and UV correspondence permit it. Respect local UV islands and atlas offsets.
3. Transform the direction towards the key light into the moving head frame. Use the projected forward and right components for the horizontal angle and side. Blend across the centre and rear turns. Handle near-vertical light with a stable elevation response to avoid a left-right flip. Tune shadow tint, softness and nose and lip accents separately. Combine cast shadows without darkening the same region twice.
4. Test a full light turn with the head fixed, then rotate the head under a fixed light. Repeat with fringe and accessories hidden and restored. Check for reversed sides, popping, banding, UV seams, a sliding terminator and lost facial features. Increase field precision or adjust filtering where the ramp shows stepping. If the target cannot run the chosen shader, build and test a compatible approximation and document the difference.

### Tune each material under the same light

Start with a coherent toon palette and tune the number of light bands, transition widths, shadow hues, highlight shapes and outline weights per surface. Use the following options where the design benefits. Compare each change with the previous render under the same exposure.

| Surface | Techniques to consider | Inspect |
|---|---|---|
| Skin and eyes | Soft body ramps, painted colour variation, restrained contact shading, iris gradients, controlled catchlights and upper lid shadows | Face to neck continuity, gaze, blink and readable features in shadow |
| Hair | Root to tip gradients, tangent-aligned anisotropic highlight bands, painted breakup, lock shadows and selective rim light | Highlights follow each lock through turns. Check card opacity or the back of solid locks and preserve intended eye visibility |
| Cloth and denim | Broad diffuse bands, tension shadows, seam masks, restrained weave and roughness variation | Folds follow the cut. Grain stays stable at distance |
| Leather and satin | Shaped specular bands, edge wear where supported, direction-dependent sheen on satin | Highlights follow curvature and distinguish the finish from cloth |
| Metal, glass and gems | Bevel highlights, controlled reflections, tinted transmission or stylised internal facets | Small accents stay readable without clipping, sorting errors or flicker |

Use selective outlines, edited shading normals, contact shadows, ambient occlusion, rim lighting and restrained post-processing where they strengthen the design. Check thickness at the intended scale. Suppress stray lines along open eyelid regions, material splits and UV seams. Disable each effect in turn to identify double shadows, halos or details hidden by the lighting.

### Review a high quality delivery

Render the actual finished asset. Compare matched front, oblique, profile and rear views plus close views of the face, hair, garment joins and representative materials. Check neutral and presentation lighting, with outlines on and off. Sweep the key light and inspect transitions at intermediate angles. For anime faces, verify the direction of the facial shadow and the interaction with the fringe. Check render scale, texture clarity, material separation, silhouette, colour and motion stability where applicable.

Correct the largest remaining visible discrepancy and render again. Continue until the relevant checks pass or a concrete delivery constraint prevents further improvement. Keep the accepted comparison views. A wireframe, a mesh count or a list of shader names alone cannot establish final appearance.

Package the editable materials, required maps and shader settings within the requested deliverables. Reopen the export in the target renderer and compare the same views against the working scene. Check for missing textures, changed colour space, stripped custom nodes, unsupported blends and lost outlines. Supply the closest supported fallback when needed. Identify baked effects, missing dynamic behaviour and any untested target explicitly. A static beauty render only demonstrates its own lighting.

## Pose and outfit checks

### Preserve the fitted shape when posing

1. Save the approved, unclothed fit after the last change to the loops. Mark both hands, feet, individual digits and any other areas that should hold their shape, including the face and ears during body edits. Keep the bending zones separate. Store corresponding edge pairs, joint widths and tip landmarks in one coordinate system. Compare the same topology and subdivision level before and after each operation.
2. When lowering an arm without changing the fingers, distribute twist along the forearm. Carry the palm, thumb and fingers together with one rigid transform beyond the wrist transition. Use the same principle beyond the ankle. Keep falloff within the intended connected region. A height cutoff can slice through several fingers. Inspect the bare hand before fitting gloves.
3. For each protected region, compute the minimum and maximum of posed edge length divided by fitted edge length. Flag zero lengths separately. For a rigid move, both ratios must equal one within numerical precision. Also compare corresponding points after undoing the rigid move to catch changes in spacing between digits. For an intentional bend, test each rigid segment separately and inspect the joint for thinning, folds, pinching and collisions. Exclude intentional shape edits only where documented.
4. Inspect each hand from the palm, back and thumb side, including a close wire view. Check the webs, joint widths, fingertip thickness and separation. Inspect feet before footwear. If a check fails, replay the pose one transform at a time and repair the first bad influence. Refit dependent layers only after the uncovered shape passes.

Automate the comparison before dressing and repeat it after modifiers and export. Record the tolerance from a round trip of the unchanged fit at the same precision and scale. Reject collapsed edges, inverted patches and unexplained deviations above that tolerance. If connectivity changes, map landmarks and sample the same sections on both surfaces. Do not compare indices across unrelated meshes.

### Verify the garment structure before detailing

Record the garment type, fitted and loose areas, openings, panel joins, thickness, lining and layer order from the available views. Mark inferred continuations. Make a plain shell over the complete body. Hide belts, decorations and outlines. Trace each intended opening on the shell, then inspect the inside, underside and silhouette. Resolve a mismatch here before adding seams, trim or a skin mask.

- For close fits, start with a copy of the approved body patch or conform a panel to its local sections. Preserve the original body. Cut along continuous borders, offset along the surface and adjust for fabric ease. Smooth the offset without shrinking joint clearance. Check between vertices for intersections after subdivision. Give loose panels their own hanging shape.
- For short denim shorts, follow the pelvis into two short leg tubes. Join the front and back through a continuous crotch panel and inner seams. With closures fastened, trace one waistband and two independent leg openings on the assembled shell before adding thickness. Verify fabric between the legs from below, then compare each hem height and rise against the front and back views. A central stitch on a single skirt tube fails this check.
- For fingerless gloves, follow each finger separately where shown. Trace the wrist and each exposed digit opening, including the thumb. Bind the cut edges, keep the webs clear and compare with the bare hand under the same cameras. Preserve intentional shared openings in other glove designs.
- At fitted hems and cuffs, turn the outer edge inward and extend a facing behind the visible contact line. Keep intact skin under the turn. Check the full perimeter at grazing angles. Preserve intended air space and visible lining in loose clothing.

### Keep covered skin reversible

Fit clothing with the whole body enabled. Honour the user's choice for this outfit. If undecided, list only regions fully covered by opaque fabric and ask whether to keep all skin, hide those regions or choose a subset. Keep all skin visible until approved. Exclude uncertain coverage, sheer fabric and openings. Keep a margin for sliding and oblique views. Restore the intact body when removing the outfit. Preserve the complete editable mesh and explain any export limitation before baking a mask.

### Test every masked boundary from multiple angles

Run an automated visibility check for every approved skin cut on the evaluated model and again on the reopened delivery mesh. Repeat after changing the fit, pose, mask, subdivision or export settings. Test the intended static pose and any required motion extremes and intermediate poses.

1. Compare the intact and masked surfaces. Label edges newly exposed by the mask and retain their garment and region IDs. Exclude natural openings and account for duplicate vertices at export seams. Recover correspondence by surface position if indices change. Verify the expected regions and loop counts first. Missing samples for an expected cut invalidate the test.
2. Keep the body and actual covering panels visible. Disable outlines, hair, unrelated props and other accidental cover. Sample each boundary vertex and five interior points per edge at fractions 0.06, 0.25, 0.50, 0.75 and 0.94. Include the adjacent visible skin strip in the image check.
3. For a freely rotating viewer, start with 24 azimuths spaced 15 degrees apart and 13 elevations (11 from −75 to +75 degrees in 15 degree steps and two near-pole views at −88 and +88 degrees), giving 312 directions in total. Include the reported camera and nearby offsets. Refine near narrow gaps and grazing views.
4. Cast towards each view with a small scale-aware offset to avoid hitting the source edge. Respect material opacity and backface settings. Flag any clear path to the camera. Confirm suspected leaks with depth and contrasting boundary IDs, then inspect the final material. Check separately for crossed surfaces, reversed faces, missing lining and flicker.
5. Require zero visible cut edges, zero unintended holes or penetrations and all designed openings intact at tested views. Repair the panel or facing, restore more skin near the opening or correct shared weights. Never enlarge a mask to hide a fit error. Rerun the failed and neighbouring views and the full sweep. If a cut cannot stay hidden, restore that skin and retest.

Run a separate triangle intersection test on the evaluated skin, garment panels and neighbouring layers. Exclude shared edges and intended seam contacts. Inspect flagged pairs in section. Check the normals and local clearance along each hem after subdivision. A successful visibility test alone cannot establish clearance.

### Verify the fitted body and outfit before delivery

For each affected region, run the applicable checks below. Keep a compact record of the stage, pose, sample count, worst location, result and retest. Mark an unavailable test as unverified and explain the limit. A static sweep covers only the sampled pose and directions.

| Check | Evidence | Pass condition |
|---|---|---|
| Pose and small features | Bare and dressed close views, edge ratio range per protected region and aligned landmark error | Rigid parts retain shape and spacing. Intended bends preserve thickness and contact |
| Garment construction | Expected and observed openings, underside and inside views without trim | Correct panel connections, hem lengths, visible lining and independent openings |
| Skin coverage | Approved regions, restored body, boundary samples, directions, poses and visible hits per region | Complete skin returns when unmasked. Every expected cut is tested. No exposed cut or unintended gap |
| Final geometry | Compare cage, evaluated mesh and reopened export under matched cameras, including extreme high and low views | No new folds, intersections, reversed faces or lost thickness. Critical views and coverage pass again |

Fix failures at the earliest affected stage and repeat downstream checks. If the export changes topology, compare corresponding surface sections and landmarks instead of pairing unrelated edges by index.

## Hair construction

Before building or replacing hair geometry, check whether the user has already selected a method for this character. If the choice is missing, ask in the user's language.

> Would you like hair built as a mesh with physical thickness or as hair cards?

Wait for the answer before creating hair geometry. Continue independent work in the meantime. Record the choice and use it for all locks unless the user requests a mix. Do not infer the method from a reference image or the polygon budget.

1. Map the parting, root regions, major masses and intentional gaps across the available views. Follow each mass from root to tip. Fit the attachment to the scalp separately from the free outer silhouette. Where the style needs dense coverage, add a backing layer around the crown, ears and nape.
2. Draw both borders of each lock in 3D. Pair turns, overlaps and tips, then space the rows by arc length between landmarks. Join corresponding pairs with quads. Raise an interior row for a soft arch or offset the ridge for a sharper fold. For a mesh with physical thickness, add an inner surface, join the sides and taper the closed section towards the tip. For hair cards, keep the curved sheets thin and check opacity and overlap from both sides.
3. Where one mass forks, keep one surface up to the junction and branch from there. Place smaller locks after the main silhouette reads correctly. Run UVs and highlights along the flow. If the drawing shows a brow or eye through hair, limit the opacity gradient to the overlapping front locks.
4. Inspect roots and coverage from above, below, behind and at intermediate angles before detailing and after subdivision. Hide ornaments during the check. Repair floating roots, crossings and unintended scalp gaps, then restore ornaments and test movement where applicable.

## Body measurements and slider limits

In **Body fit**, type a measurement directly into its number field to extend the slider. For a custom drag range, open **Edit slider limits**, choose a measurement, set **Min** and **Max**, and select **Apply**. **Default range** restores the original endpoints. Changing the endpoints preserves the current measurement. The range settings last for this session. Turn off **Auto height** to enter centimeters.

Fit **Rib cage** (`rib`) to the back, sides and underbust. Keep this setting fixed while you adjust **Breast volume** (`breast`). The bust can be wider than the rib cage. Check its outer arc in front view and its depth in profile. Refit the garment and its opening to the new surface, keeping the sternum and back stable.

The viewer uses percentages for proportions. JSON uses ratios, so 250% becomes `2.5`. Add `body` to a copy of the solved `Fit.json` at the top level. Keep raw observations and `Edit.json` separate. See the [full-body workflow](Wrap/README.md#agent-task). For example, `"body": {"heightCm": 380, "arm": 2.5, "waist": 0.85}`. Use positive finite numbers. Zero selects automatic height for `heightCm` and minimum volume for `breast` and `glutes`.

From `Face_Lab/`, run `node Wrap/fit.cjs --body-ranges` for Classic or `node Wrap/fit.cjs --surface-ranges` for the extended controls. For `rangeType: "slider"`, `min` and `max` describe the initial drag range. `manualMax: null` means there is no fixed slider ceiling on direct input. Check `allowZero` for each field. Compare the requested values saved in JSON with `bodyApplied` in the export report. If the low-poly mesh intersects or folds, the solver can move proportions toward the defaults while preserving the requested height. When `bodyAdjusted` is true, hover over the viewer fields to inspect applied values. Check both mesh stages before using extreme proportions.

## Preset notation and information protection

Reference materials used for facial proportions, cross sections, depth, and ear shape are all called **preset**. They are displayed as **preset 01** on the screen and guide, and are represented as `preset` in code and JSON. The four types used for initial cross-section comparison are distinguished as **preset A~D**. The preset number is a public identifier.

- Input shall include only face landmarks, curve coordinates, numerical parameters, and schema-defined items. `estimated` shall contain only keys listed in `optional.estimated` of `node agent.cjs --schema`.
- Do not include developer account, local path and folder name, original filename and model name, or correspondence tables in code, comments, reports, error messages, images, metadata, or tracked files. When describing work, reference only preset numbers and values.
- Before deployment, verify all data included in the viewer, annotations drawn on images, internal names of exported meshes, and all files staged for publication. If identifiable information is found, reorganize it using public-naming conventions and reinspect.

## Using a 2D side view

Select `profileMode: "exact"` only if the user explicitly requests perfect alignment with the side view. Both the provided settings and the generated image default to `features`. Do not switch to precision mode based solely on pixel differences between the side view and the output.

1. Fit 3 upper and 3 lower curves for eyes and lips from the frontal view, maintaining the chin line and nose tip to lip height. Use `face-landmarks/v1` if only the frontal view is available.
2. For a profile, use `face-pair/v1`. Set direction and scale from the bridge at eye level, the visible iris center and the lowest point on the chin. Use the chin for height only. Initialize socket, iris, nose, mouth, cheek and chin depths from 12 presets weighted by frontal proportions. Never copy unobserved depths from another example.
3. Use only the bridge-to-iris distance to place the eye in profile. In `profileArcs`, supply visible curves in order from top to bottom, `bridge`, `underside`, `philtrum`, `upperLip` and `lowerLip`. Keep the forehead, jaw return and mouth corner depth from the preset. Adjust local nose and mouth depth while preserving their heights in the front view.
4. Skip hidden segments. In estimated, mark generated profiles with profile.generated and obscured bridges with profile.bridge. Generated profiles have less influence. Use named curves when present. Otherwise, use silhouette from eye level to the lower lip. Without either input, only iris spacing contributes.
5. In Report.json, inspect depthPrior for the front estimate, sideGuidance for the curve sample counts and iris correction, and differences for large discrepancies. Measure profileArcs error against the original image. Check cheek volume, temples, nasal ridge and lips from oblique, upper and lower views. The viewer uses three landmarks to adjust iris spacing.
6. Precision mode needs 4–128 profile points in silhouette. Only this mode fits forehead and chin depth and the length of the lip line in profile. depthPrior defaults to auto. Use parameters and lock to retain measurements from other views.

```sh
node agent.cjs GuidedExample.json new-guided
node check_guided.cjs
```


### Differentiate the two creases above the eye

The line near the upper brow is the eyelid crease. Draw a curve following the eyelid fold and lower it together as you close the eyes. The separate line above it is the upper part of the eye socket crease. Place an independent curve along the skin between the brow and the eye, maintaining height even when closing the eyes. Omit this line if not visible in the reference image. Compare the eyes in frontal view, oblique view, open, half-closed, and nearly closed states.

When the mouth is slightly open, the height of the upper lip boundary in the frontal view and the point where the lip sides converge when viewed from the side may differ. Align the lateral edge with the outer contour of the open mouth. If the inside of the mouth appears bright, distinguish between front teeth and highlights, and verify that the lower teeth do not penetrate the inner lip wall, both in expression and in the mouth's structure.

### Fit the lip surface to the lip line

Use the upper and lower lines of the mouth as independent landmarks. Create a short cross section above the upper lip line and below the lower lip line to add volume. As the cross sections approach the mouth corners, reduce height and thickness to smoothly connect with the cheek. If the face adjacent to the lip line becomes wider than the volume, reposition the existing face. Check that protrusions along the central and lateral cross sections, and upper and lower diagonals, extend outward from the mouth or move independently of facial expressions.

### Fit the eye and mouth openings each with six curves

The eyes are read from inside to outside along the line where the sclera meets the eyelid. The lips are read separately in three segments for the upper lip from left to right, and three segments for the lower lip in the same direction. Teeth and tongue are separate shapes within the oral opening.

- Place two end points on each eye and mouth, and four division points (up-down) for each. Position division points where significant slope or curvature changes occur. Set the horizontal position of up-down division points independently.
- Place one control point per section. Adjust the curve near the mouth corner to create a wide-open mouth, lower the central curve to achieve a shallow smile, forming distinct silhouettes. Leave angles where needed and match tangent lines where smooth transitions are required.
- Maintain separate vertex positions for upper and lower lip outlines. When the mouth is closed, both outlines must align on the same line. For tilted mouth corners, rotate adjacent faces to match the tangent plane. Distribute deformations across multiple lines starting from the inner side to prevent bending from cheek to chin.
- Compare the projected actual boundary in the frontal view with each segment; adjust control points if the error concentrates at the center of a segment, and adjust common division points if the error appears at the ends of adjacent segments. Check for penetration of the oral cavity wall, tongue, and dentition, as well as shading around the lips.

### Forehead and nasal bridge obscured by hair

First, distinguish the skin and hair outline from the side view. Prioritize observing the outline where skin is visible, and only supplement the remaining two curves in areas obscured by depth.

1. The forehead starts from the top of the head and descends to the brow, gently bulging forward. It reaches its furthest front position above the brow, then slightly recedes toward the glabella.
2. Change the curvature direction once from the forehead. The nasal bridge deepens slightly above the eye center, then descends and curves back forward, connecting it to the tangent of the nose tip visible in the reference image. Handle the nose tip's sharpness and the lower nose surface separately.

Check if the tangents of the two arcs are connected. Along the central cross section, the forehead broadens and the nasal bridge narrows, distributing the transition to surrounding edges. Reduce the influence if horizontal creases appear at the brow from a diagonal view or extend into the eye socket and crow's feet. Realign using the eye level and nose tip, and compare the lip line and chin position accordingly.

### The curved surface from the lips to the cheek

Distinguish the boundary of the lip outline from the edge flows surrounding it. The inner stream follows the lip shape, while the outer stream gradually widens to connect with the broad curved cheek surface. Do not pull only the endpoints backward or retreat the entire face along with the lip line. Maintain the separate boundaries between the upper and lower lip lines, bringing them together only when closing the mouth.

Limit the lip outline length drawn on the side view with a weak constraint, restricting the mouth corner retraction based on mouth width and surrounding volume. Ensure a short convexity near the mouth corner fades quickly toward the outer side, and the broad cheek cross section gently curves outward. Compare the lip height and upper-lower cross sections, and check the profile from different angles under the same lighting. Verify that the facial changes during lip opening or closing do not pull the eyelids or chin.

### When fitting a face using two-view drawings,

1. Distinguish the original from the generated auxiliary view; represent missing points as estimated. Omit any decorative elements or nostril holes that appear only in the auxiliary drawing.
2. Align size with eye level and chin tip. Divide the eye opening into three upper and lower sections and independently fit the iris's anteroposterior and transverse dimensions, as well as the narrowing at both ends. Do not set highlights at the boundary of the pupil.
3. In frontal view, check the width of the face and chin at multiple heights. In side view, compare the depth of the nose tip, lower face, nasion, lip line, and chin relative to the eye level nasal bridge. Reinforce points at areas with pronounced curvature.
4. Even if cross-section errors decrease, verify whether creases appear on the eye socket, temple, cheek, and lip in oblique views. When view conflicts occur, prioritize the original impression and smooth surface. Record both pre- and post-adjustment errors along with estimated items.


### Anime face nose expression

The nostril is generally omitted. Add it only if clearly visible in the reference image or requested by the user. Do not interpret a short line at the nose tip or a single shadow below the nose as nostrils. Details shown only in the side view should be contrasted with the frontal reference image. Adjust the shape of the nose and nostril shading separately when necessary, and verify in both frontal and oblique views.

### Temple continuity at eye level

Keep the socket recess separate from the temple. When shaping forehead and cheek surfaces independently, fade both corrections smoothly to zero at their boundary so they share position and tangent. Check normal changes at regular intervals on both sides of eye level. Extend the sides from the actual rim depth and slope. Check shading and silhouette from both oblique directions, above and below.

### When fitting eyes with a vertical elongation and short mid-eye region:

- The width and height of the eyes are measured separately from the white of the eye. Adjust the apex of the upper curve and the horizontal segment of the lower part independently. If the outer corner height is used to tilt the entire eye opening, the lower horizontal segment may collapse.
- The iris is fitted from the edge of the eyelid to the longest and shortest axes. On the side, adjust the iris slope, the depth of the eye corner receding backward, and the depth of the eye socket. Disperse the short lashes according to the lash length and verify that the roots do not overlap during the mid-flick state.
- If the distance between the nose tip and the lip center is short, first check the upper lip margin. Then adjust the lower jaw width and jawline curvature separately, and verify that the gap between the face and chin does not suddenly narrow in both frontal and oblique views.
- The generated side view is used as auxiliary data for depth estimation. Align it using the eye level and chin tip, and separately record estimated values for hidden brows or facial width. Judgment of the side view accuracy is based solely on frontal projection errors.

This document provides agents' guidelines based on a frontal view to construct the eyes and front facial surface, selecting proportions, curvature, and eye structure according to the input character. It does not convert previously obtained character dimensions into conventional mandatory values.

## 1. Pre-work verification

- Check whether the required result is a line mesh, adjustable frontal face, complete forehead, or full expression range.
- Before creating a new mesh, verify the final face count or density, quad/triangle ratio, and subdivision evaluation criteria. Use the user-specified standards as-is. During analysis only, do not request a new face count.
- If a base mesh is specified, first verify the original face connectivity and deformation reference, then align the entire structure. Create a separate shape target and move the existing loops onto it. Check all outlines before and after subdivision.
- Distinguish points obscured by brows or hair, points visible as solid lines, and points omitted by artistic style. If front, oblique, and side views are present, organize rotation, tilt, scale, and expression differences. Leave observed coordinates and depth assumptions in a separate section.

## 2. Coordinate System and Shape Priority

1. Set center, screen tilt, and reference half-width based on the left-right skin outline at eye level. Define the length from eye level to chin as the second scale. Exclude hair, lash tips, and ears from the skin half-width.
2. The outer outline is defined as a single flowing line connecting the forehead, temple, cheek, and chin. If any narrow areas or short reversals appear not present in the reference image, adjust the width and tangent accordingly.
3. Compare horizontal sections at the midline, side of the nasal bridge, inner eye corner, iris center, outer cheek and side of the head. Follow vertical sections from the forehead through the eyelid and cheek apex to the jaw.
4. At the highest front point of the ball, separate the vertical protrusion beyond the line connecting the lateral ends of the ball's cross section and the outward extension at the same height. When adding a rounded mass to the ball, verify that the new face smoothly connects tangentially and maintains continuity of curvature with the existing mesh.
5. Measure socket depth relative to the area below the brow and the front of the cheek. Fade local displacement to zero before the temple. Hold facial width fixed and change socket depth alone. Verify that the side contour stays in place.

## 3. Upper eyelid, sclera, iris

### Eye shape and boundary

- Locate the inner and outer corners, upper and lower lid extrema, lid slope and heavier edge. End the opening where the sclera ends. Adjust lash length and thickness independently.
- Create a freeform curve loop along the eye socket boundary. Gradually distribute the vertical and horizontal variations of the upper and lower eyelids to the outer corner adjacent ring. Maintain the distant temple and the broad forehead area.
- Align coordinates so that the white starts at the boundary similar to the eyelid. Even if vertices are split due to material or UV boundaries, the corresponding position and facial movement must remain consistent. Check whether a single point is forcibly connected to multiple lines, causing folding at the edges.
- When closing the eyes, define the ratio of vertical movement for top and bottom. Maintain the iris center and pattern size while covering the eyelid. Check whether the white strip, gap, or shine remains in the half-closed and nearly closed states.

### Procedure to separately adjust eye shape and size

1. Align the two skin landmarks at eye level, excluding hair and ears. Half their separation gives W. Measure the chin height and sample the cheek and jaw widths at several heights. For a cropped eye, normalize by the eye width and establish the face scale separately.
2. When comparing both eyes in the same direction, start from the nose side and end at the outer side. Record the horizontal distance and the height difference between the two ends. Identify the central vertical width, the widest opening position, the steepness at both ends, and the positions where the upper and lower lines are most curved. Use wind-style names only for reference examples.
3. If the shape is complex, divide the top and bottom edges into inner, middle, and outer sections; the points where curvature changes become section boundaries. Sections do not need equal length, and top and bottom boundaries may differ. Adjust the deviation from the reference line and the tangent direction of each section. Increase or decrease the number of sections based on observed lines.
4. Where lines extend long, align the tangents at both boundaries. Intentionally soften only short ranges at eye outer corners or lower edges where slope changes occur. Add more sample points at locations with sharp gradients or large curvature changes. Prioritize correction of reversed order, excessively long diagonals, and horizontal crossings.
5. When resizing the entire face, adjust the vertical width proportionally to maintain central height and end-to-end height, and verify the relative sizes of the pupil, iris, and lashes. When only modifying eye shape, preserve facial scale and gaze direction. For a narrow-eyed expression, verify that the iris is partially obscured by the upper eyelid. Do not confuse the height of the eye shape with the total iris height.
6. Lashes are separated from the opening boundary into a root and a free outer edge. Observe the thickness of the upper line, the length, direction extending outward, and the position where they split. A wide strip may pass through the skin even if both ends are outside the skin surface. Within the strip's width, measure depth at multiple points and add necessary padding or auxiliary loops.
7. In 3D, adjust the depth of the eye socket, the depth change from the inner to outer corner, the front-back difference between upper and lower eyelids, and the angle of the iris itself. Even when the iris is oriented frontally, the actual eye corners can tilt outward. Leave space for the cheekbone to shift laterally while maintaining the orbital ridge outline.

### Depth and Occlusion

- For flat-style large eyes, consider the inner-folded white surface and a separate iris face. If the original uses a spherical eye or a distinct physical rotational structure is confirmed, align accordingly.
- Define the front-back position of the entire eye area, the extent of the upper eyelid border, the retraction amount of the iris, and the depth inside the sclera. Interpolate and compare the measured intervals obtained at different heights to the same coordinate system.
- Rotate the sclera slightly outward behind the skin to create space for the iris and gaze direction. Place the loops to match the curvature of the initial folding section. If intersections occur, move the loops to the hidden flat area and first adjust the direction and depth of the first two lines.
- The iris estimates the entire elliptical region including the occluded area, independently determining center, horizontal and vertical radii, outer retraction angle, upper slope, and horizontal/vertical curvature. The depth difference between opposite points indicates the slope, and the difference between depth average and center indicates curvature. The folded outer segments are treated separately.
- Set UV coordinates in local elliptical coordinates and deform only depth. Maintain consistent padding along the iris surface for pupils and reflections. Prevent mesh layers from bulging forward during blinking or eye closure. Separate landmark points and motion range for the iris component when eye movement is required.
- If the drawing shows brows or eye shape below the hairline, check local transparency gradients at the hairline and beside the eyes. Avoid brows protruding through the skin, hair extending all the way to the back of the head, or transparency alignment errors.

### Check eye size and expression changes

- For large vs. small eyes, thin vs. round eyes, and outer corners rising or falling, examine across different face lengths and cross sections. When adjusting multiple values, ensure continuous skin width between the eyes and facial outline. If maintaining aspect ratio is required, first determine the maximum allowable zoom range.
- Track corresponding points on upper and lower eyelid surfaces in open and closed states, moving surrounding rings accordingly and verify at static and intermediate interpolated states. For the initial lines where the sclera moves inward, follow the eyelid slope and corner heights, but gradually relieve torsion as it extends past the iris, ensuring sufficient space for the entire iris.
- The belt facing front is divided by both diagonals of a square; identify the flip by observing the intersection with the cross-section. Check the inward white area by verifying its intersection with the actual triangle in the cross-section direction. Distinguish between common boundary contact and flesh penetration. Verify reflections and irises as well.
- When adding deformation keys, check if surfaces overlap when normal keys are applied together. Verify combinations such as lifting the eyes while closing them or altering the depth around the eyes. First, confirm the front-back spacing of overlapping triangular faces to maintain the front view of thin lashes, then move the corresponding keyframes together by the required minimum distance. Finally, check whether the intermediate expression and side view show any hidden parts.
- Distinguish precision matching to a specific image from correspondence to a new image. For the same eye, retain some points and fit the curve, then verify errors in the missing regions. In generalization tests across different faces, treat groups with identical clothing and material deformations and assign them to one side. Titles, paths, images, and original vertices that could identify the source are not retained in the public guidelines.

## 4. Nose·Lips·Chin

- A concave transition from the narrow nasal bridge to the nose tip, a short curve descending below the nose tip, a slight inflection between upper and lower lip lines, and a long curve connecting from the chin to below the chin. Verify the start and end points, maximum curvature positions, and tangent directions for each segment.
- Define nose projection even when the front view shows only a dot. Adjust width separately. At 30°–60°, check for excessive bridge width and contact with the inner eye corner.
- When lowering the nose tip, reposition the entire arc between the forehead starting point and the nose tip. Keep the nasal bridge aligned in the middle and avoid backward displacement; match the position, tangent, and curvature of the arc descending from the nose tip. Simply pulling a short segment of vertices backward may create an unwanted depression.
- Take horizontal cross sections from eye level to below the nose tip at multiple heights. If the shape rises in the center, verify whether the lateral sides protrude before the midline. Adjust the lateral cross-section variations as needed while preserving the temple-eyelid boundary and eye socket width and vertical position, as well as the lateral and central values of projection.
- Overlay the central axis of the exported mesh with the lateral silhouette. The same contour should be visible even when auxiliary curves are hidden. Strengthen edges only around the sharply curved nose tip and gradually loosen the surrounding loops. Verify that shading does not waver or lines do not double on 45° and side views.
- Use a common reference curve for the lip line, center of lip color, and oral boundary. Assess the actual movement of the chin based on the image during smiling, open mouth, and mouth corner deformation. Allow expressions where only the lips enlarge.
- If multiple 2D lines drawn from different viewpoints do not align into a single 3D form, preserves overall volume, major silhouette, and gaze and expression. Does not leave localized features fitted to a single viewpoint.

### Maintain surface integrity from extreme proportions order

1. Establish a broad surface connecting the forehead, glabella, front of the cheeks and upper lip. Temporarily remove nose detail and check for a continuous cheek section from above and from the side. Control temple width and socket depth independently.
2. From the nasal bridge centerline, define the position and height of the nose tip, and connect it to the base with a small protrusion independent in width and vertical length. Do not push it to the same height as the cheekbone. Gradually reduce the variation and slope of the protrusion on both sides and below the nose tip. Distinguish the intended sharp lateral edges and the jawline crossing the face.
3. Calculate the added amount of front-back movement and rotation around the eyes based on the forehead region. Allowance for deformation is derived from the base cross-section excluding nose tip protrusion. Using large eyes and a high brow simultaneously on a short face reduces the skin width from eye socket to nasal bridge. Move multiple lines between the midline and eyelid boundary while maintaining the central axis and eyelid boundary.
4. Adjust edge spacing gradually at areas with varying density and examine both horizontal and vertical curves. Obtain the upper lip curve and tooth onset line from the actual oral boundary. Update the depth receding from the mouth corner when smiling and chin width change. Maintain a margin between the inner surface and teeth even when the mouth is nearly closed.
5. Set to grayscale, view from forehead downward at an angle and rotate the light left and right. In multiple cross sections from nose tip to brow, identify any unintended secondary ridge, bend, or narrow shadow stripe. Check the intended contour separately from the background, as if comparing to the lip or eyelid. Do not judge based on side view only.
6. Recalculate face normals from the exported mesh to view under the same lighting. If issues remain, first correct vertex positions and connections. After achieving a smooth cross section, if shadow differences persist between dense and stretched areas, compute vertex normals using tangent planes of continuous surfaces to smoothly connect at boundaries. Verify all results by incrementally adjusting parameters and checking combinations with opposite extreme values.

### When connecting different outlines

- Before switching from basic outline to detailed curve editing, align boundary points and bend control points on the existing lines. If post-processing smooths tangents or curvature, align based on that result. Compare front-back projections without moving points to ensure no lines protrude where the user did not touch.
- To combine different shapes, align the ends and corresponding sections first. Separate opening width, slope, position, and relative curvature of segments. Ensure internal adjustment values in sections without applied weights do not pull the intermediate form, by using each section's actual contribution.
- Refine the boundary between skin, whites, and lashes at each intermediate preset. Verify that the end states are accurately restored, that the same shape is achieved when order and weights are reversed, and that the intermediate cross section does not fold or intersect when the eyes are closed.

## 5. Fitting and Verification

1. In the frontal view, first align position, size, and slope with the visible outline. Assign low weights to hidden points, and maintain initial values for depths not fully defined by the frontal view.
2. If a correct side view is available, measure the horizontal distance from eye level to the midpoint of the visible iris section between the nose bridge and the eye socket. Scale the model to match this distance from eye level to the chin. Apply the same projection and occlusion to the model to correct the front-back positioning of the eyes.
3. In cross-section, check the degree to which nearby and distant eyes are blurred, and the flow of the facial cross-section and chin. If one viewpoint's score improves but another's silhouette or gaze deteriorates, reduce the adjustment range.
4. Inspect cross sections, wireframe, plain shading and toon shading. After moving the eyes and mouth, align adjacent loops with the outlines. Check face orientation, spacing, diagonals, silhouette and interpolated expressions. For a connected character, subdivide the head and body together once, refit the face and repeat the checks.
5. Distinguish between the boundary contact shared by skin and sclera and the surface crossing; verify in intermediate closure and exported files. Record separately landmark reprojection error, automatic detection error, depth error, and occlusion error.
6. For reusable instructions, only keep geometric configuration and decision procedures. Do not include the original file name, path, character name, base name, unique decorations, specific vertex numbers, or dedicated ratios.


## Cross-section correction applied commonly across multiple face shapes

- Normalize length to the facial half-width W at eye level. Separate ears, decorations, and hair from skin outline measurement. Do not assume lip and eye socket openings based on skin depth.
- First, match the frontal width and the length from the eyes to the chin. Even with the same width, the depth from the forehead, cheek, lips, and chin varies when viewed from the side. Compare horizontal cross-sections and oblique silhouettes by height. When deepening the eye sockets, divide the influence range to prevent the temple from distorting.
- Nose height, nasal bridge width, and central contour sharpness are independent. For a narrow nose, maintain the vertical centerline and rapidly reduce depth near the center in the cross section. Soften the effect from the forehead to the chin. Do not force the same deformation on wide and round noses. When the nose is shortened, limit the projection of subnasal tissue to prevent unnecessary curvature along the lateral edges.
- Check the face for left-right symmetry in front view, oblique view, profile view, and top-down, displaying only skin. When multiple areas change together, inspect one area at a time, then recheck by blending the extreme and mid-values. Report separately on angle-related errors, areas not visible in the reference image, and unsupported structures.

## Lip and oral cavity shaping and inspection

- Distinguish between lip width, end heights, vertical midpoint spacing, and front-back difference. If only one image is available, assume depth and record it. Do not apply thick lips or smiles uniformly to images with thin lips.
- From the side, the nasal bridge and the nasion each form an inward-curving arc, while the lower nose and upper lip surfaces form short, looping arcs. Check whether the midpoint of the straight line connecting each segment deviates in a particular direction. Adjust length and curvature separately according to the reference image, maintaining the transition between the nose tip and lip end. Examine both the skin's outer boundary and the frontal cross-section.
- Connect a continuous loop outside the lips from the mouth corners, separating upper and lower free boundaries; push the inner side backward to align with the oral cavity walls, ensuring coordinate consistency between each lip and its corresponding oral wall during facial expressions. Align sample points and order of upper and lower lips at the same position when closed. Weld boundary vertices or connect the lips with faces without welding. Calculate normals separately for each face to preserve the contact line. Verify that exported mesh vertex indices differ but coordinates match, and that slight separation occurs. Ensure both color and vertex data follow the same facial expression deformation.
- Assign more deformation to the lower boundary when the chin is fixed. Limit movement based on space remaining between the nasion and chin, mouth corner height, and lip width. Rearrange surrounding loops according to lip spread to prevent inversion. Maintain face face connectivity order even in intermediate expressions.
- Simple incisors consist of two parallel bands curving forward and backward from the front teeth, with the posterior ends tucked inward so they are not exposed externally. The tongue rests against a gentle curved surface inside the lower incisors. Verify the overlapping sequence of lips, incisors, and tongue from frontal and oblique views. Check the actual triangular intersection under extreme combinations of closure, mid-position, maximum spread, and control values.

## Surface continuity and deformation

- Align the skin outline position with the cross-section slope changes. Ensure the depth control starts or ends differently at the forehead-and-forehead, nasal bridge-and-cheek, and lip-and-chin areas. Maintain a sharp transition at the facial center, gradually broadening it toward the cheek region.
- Check for colorless skin along the upper and lower diagonals in addition to front and side views. Compare the computed normals from the stored mesh with those recalculated from the face mesh; if the same curvature remains, gradually disable one depth adjustment at a time to identify its influence range. Verify both average error and local slope inversion.
- The signed area of the frontal projection triangle in linear deformation is a quadratic function of time. Check the endpoints and the minimum within the interval. If inverted, reposition the free loop while keeping the aperture and external boundary fixed, then verify the actual triangle intersection at the intermediate state.

## Local curvature inspection of the forehead and lower face

- First, capture the large arc from forehead to brow, and the cross section narrowing from cheek to chin. When vertex spacing or horizontal cross-section width differs, align points at the same radial position based on each cross section's half-width. Ensure a smooth, rounded flow across the entire cross section, avoiding the formation of bilateral bone structures toward the chin.
- Check separately for slope changes in horizontal and vertical directions. If curvature repeats over short segments, interpolate with adjacent cross sections and verify that no excessive volume reduction occurs. Preserve separately the boundaries of the eye, nose, and lip.
- Compare before-and-after modifications under the same lighting and camera conditions in front, side, and diagonal views. Ensure the silhouette is accurate and that no depressions appear on the surface or that the unique form is lost due to surface smoothing.


## Ear and under-chin fitting

For a new fit, extend the face to the start of the neck. Keep saved values to reproduce an older preset. To extend it, use **Shape → Ears & jaw**. Leave the back of the head and neck open. Each ear root shares 36 vertices with the side of the head.

### Align the ear and chin line from the side view

- Align the ear root to the back end of the jawline. The default is the `preset` of `earPlacement`. Applying only facial shape updates both the ear and the jawline according to the preset. Even when fitting the frontal outline of the ear, the ear depth follows the preset. The ear position does not automatically adjust even if a side-view image or precise side-face fitting is available.
- Set `earPlacement` to `side` only on explicit request with a separate profile. If both views show the ear, supply six frontal curves and the profile pixels in `earSide` for `face-pair/v1`. Use `root` for the midpoint of the front attachment, `rim` for the rearmost point, `lobe` for the lowest point and `jaw` for the start of the neck. Require a visible root and omit other hidden points. If only a side view shows the ear, set earView to side and supply six side curves.
- Use profile ear coordinates only on explicit request. For a generated profile, add profile.generated, profile.ear and, when needed, profile.jaw to estimated. Inspect dx and dy in Report.json under earSide.points. Front-view height takes priority, so check the lobe in particular. Default mode ignores earSide and profile ear curves and records this in auricle.sideIgnored.
- earBase is the depth behind the ear root, earReach is how far the outer ear extends backward, and earSweep is the depth difference between top and bottom. For automatic placement, omit `earBase`, `earReach` and `earSweep` from both `parameters` and `lock`. Supplying or locking a field fixes it during placement. Ensure the jawline follows the ear's position, and verify that the jawline doesn't revert on the lateral and oblique surfaces, and that the cheek does not penetrate the surface.
- Blend the shared skin strips between cheek and ear. Rebuild external deformations if vertex indices change.

### Image with obscured ears

- When fitting a new image, first verify whether the ears are visible from the frontal and available side views. If ears are obscured on both sides, do not guess ear coordinates. Omit earPaths and earControls, or insert six nulls into earPaths without earControls. Do not copy any other example ear parameters or control points.
- Take one rounded ear preset with length, depth, height, position, and end shape, and also retrieve the jawline and neck boundary from the same preset. Set earPoint to 1 if there's evidence of a pointed ear. Keep input values and hidden parameters unchanged. To omit ears, set parameters.ears to 0 and skip the ear line.
- Verify that the preset ID in auricle.presetId of Report.json matches the preset number and applied items in fields. If only part of the ear is visible, prioritize the observed lines. The viewer applies the preset ear to a new image, and after manually adjusting the ear, moving the landmarks on the same image does not alter the adjustment values.

### Agent Input

- `face-landmarks/v1` and `face-pair/v1` include ears. For `face-lines/v1`, set ears to 1 in parameters and supply earPaths or earControls. To use default ears on a face-lab/v1 input, set ears to 1 in face.cjs parameters. Set ears to 0 to reproduce older fits without ears.
- When matching another character, do not copy the example coordinates. Use the eye-level facial half-width W and the height H from eye level to the chin. For a frontal view, set earView to front with the right ear on the screen. If the user specifies side ear position and earPlacement is set to side, input three points on the profile in face-pair/v1 and set earView to side. Ensure both sides have identical shapes.
- Add six segments to earPaths: from the midpoint of the front ear root to the upper ear rim, the farthest ear tip, outer lower part, below the outer ear, through the inner ear, and back to the starting point. Oriented clockwise from the observer's right side as the outer side; for the side view, the back of the head is the outer side. Each segment consists of original pixel [x,y] coordinates ranging from 3 to 512. Adjacent points are shared. Hidden segments are left as null; measure the remaining parts. If only partial visibility is available, first define earLength, earHeight, earPoint, and earY.
- earControls contains six knots followed by six quadratic Bézier control points. In Edit.json, adjust segment i using point 6+i. Explicit controls take precedence. Keep earPaths for evaluation.
- earLength defines frontal projection, earReach specifies rearward extension depth, earHeight and earY set height and vertical position. earPoint establishes the basic curve from rounded to pointed ear. earTilt and earLobe adjust the height of the ear tip and outer ear rim. earRim, earBowl, and earFold control the outer edge width, the indentation inside the ear, and the degree to which the outer ear folds upward. Set an upper limit on the depth of the ear cavity for thin ears. neckCut defines the depth from nasal bridge to neck front boundary at eye level, jawRise specifies the ratio of elevation from jaw minimum point to the boundary.

```sh
node agent.cjs EarExample.json test-ears
node check_ears.cjs
```

### Preset Criteria and Limitations

We compared 12 presets using the bridge at eye level as the origin. We inspected the skin boundary below the chin and the side surfaces of the forehead and temples. Among 11 presets with distinct chin tips and cut boundaries, the median front neck boundary was 0.677 W back and 0.078 H up. These values describe the end of the face mesh.

Record the jaw end depth of the 12 presets in the jawEndW column of Data/EarPresets.csv. For the 5 presets with ears, use the area below the outer ear as reference. Preset 01, with indistinct ear outline, estimates the jaw end and uses a rounded ear shape. The six curves and inner surface are editable approximations.

Check the ear tip and lobe from the front, at 45° and in profile. Inspect behind the ear and under the chin from below and behind. Align any hairline crossing the ear with the root. Leave the rear skin edge open for the back of the head.

### Connection and thickness of the ear

- The root front gradually rises from the cheek and smoothly connects to the inner side of the outer ear. The edge protrudes from the root outward. Looking down from above, ensure there's a deep groove between the cheek and the outer ear. From the back, there should be a natural gap between the outer ear's free edge and the head.
- First match the outer 6-section outline. `earThickness` adjusts the ear's front-back thickness while keeping the outer edge mesh fixed. Default value is 1, range 0.72–1.35. Use the default when viewing from the front. Adjust only when thickness differs on upper or back oblique views. `earRim` controls the rim width of the ear as seen from the front. The thinning toward the ear tip varies according to `earPoint`.
- The preset number in Ears/Sections.csv matches that in Data/EarPresets.csv. Connect the fixed point near the ear root (horizontal 0.99W, rearward 1.01W) to the outermost vertex, level with the eye level at the nasal bridge, and cut vertical cross sections at 74% and 89% of the length. Measure the width between the outer surfaces at 12%, 50%, and 88% of each cross section in units of W. Do not use this to estimate the thickness of the root where skin might overlap.
- The outer ear is shaped as a face-opened semicircle. Start from the top and curve smoothly backward to the outer ear tip, keeping it thick, then gradually lower the height where it meets the cheek. Only adjust the angle and length of long ears to match the reference image. Use six segments for outer fitting, without repeating a closed loop inward.
- The fitting line passing through the front of the ear serves as a landmark for vertex positioning. Ensure the vertical ridge from the cheek to the ear canal does not continue past the end of the outer ear. Adjust both loops smoothly so that the tangent of the cross section gradually transitions from the cheek to the ear canal floor. Verify separately the bright stripe where the brow begins and the padding near the front of the ear rim. Maintain sufficient vertical spacing at the top and bottom of the ear root, and keep the outer knots fixed while aligning the cheek-to-ear canal section in both circumferential and depth directions. Check again in grayscale on the lower edge and side view.
- The outer ear is formed as a single concave surface with the center lowered, smoothly connecting to the face. Do not add any protrusions or ridges in the center. Small cartilage folds and the earhole are detailed in the texture stage. Verify that the skin connects properly from top-to-bottom and side views, ensuring no bulging at the center or penetration into the inner surface.
- At 74% along the root-to-tip distance, the preset central thickness is 0.104 W for the four rounded ear types and 0.051 W for the two long ear types. The new examples are 0.081 W and 0.061 W, respectively. At 89% along the root-to-tip distance, the values are 0.095 W and 0.039 W, respectively. The cross section varies depending on the position passing through the outer ear and concave surface, so during final fitting, both the character's outline and body contours are verified.

### Mask-type boundary fitting

- The face with ears and underchin (`ears: 1`) uses a single open boundary from the forehead top, through behind the ears, to the underchin. It does not create a face covering the neck and back of the head. The previous front-face-only setting extends when ears and underchin are activated.
- Refer to the preset cross-section to establish a shallow horizontal line across the forehead and a gentle vertical line behind the ears. W is half the skin width at eye level. `maskTop` is the height from eye level to the upper sides, set at a default of 1.44 W (range: 1.30–1.58 W), with a central elevation of approximately 0.034 W. `maskBack` is the depth from eye level to the back boundary, set at a default of 1.216 W (range: 1.14–1.31 W).
- Set both values in `parameters`. Keep defaults for hidden boundaries. Only on request, align the top and rear edge in profile, then adjust `neckCut` and `jawRise`. Inspect the jaw return below the ear for folds from below and in profile. Check both ear roots from behind. Use the ear and jaw controls in Shape.



### Check the curvature of the ear rim

After moving the ears backward so that the outer ear tips converge at a single point, verify the lengths and tangent directions of the knots on both sides of the 4th and 5th curves. Even when connecting hidden curves with a preset, ensure the outer ear area does not sharply revert. Check the wire and single-shade rendering along the front slope, side, and back slope, and verify that there is no folding in the rectangular shape connecting the chin to the back of the ear.



## 3D lash guidelines

Generate a 3D eyelash for all faces. Apply the same settings as base face, image fitting, precise cross-section fitting, eyelid fitting, loading, and saving. Set lashSolid to always 1 and omit it from input. Convert previous settings' relaxation value to 1 when loading. Display options such as skin-only view do not affect the saved mesh.

## Fitting individual lash tufts

The default parametric lashes include two upper lashes, one lateral lash near the outer corner, and three lower lashes. Image auto-fitting prioritizes the arrangement of presets with similar eye shape. The number, position, orientation, width, and curve of short lashes are simplified values derived from the 12 frontal outline presets. Lashes that split inside the outer contour and separate decorative lashes are approximations and should be verified per viewpoint.

- To move only the arrangement of small branches while keeping the main body, use 'Branch Pattern Application' in parametric mode. Running it on a preset mesh switches to parametric mode. Each selected branch can be individually modified.
- The agent can specify a value from 1 to 12 for the fitting input's "lashGuide": {"branchPreset": 8}. Individual parameters and locks are maintained, and subsequent target lash endpoints are adjusted via lashGuide.tufts. Set lashPreset to 0 or omit it. The final configuration stores the results in individual lash fields.
- The upper edge is on the upper face, the second curl is on the outer surface of the outer corner of the eye, and the lower edge splits from either the lower line or the outer corner of the eye. Open the face around the root and narrow to a single point at the perimeter, sharing vertices from end to end. If the lower line is omitted, the lower edge is directly embedded into the skin.
- In lashes.branches of Report.json, index values 0~3 are upper lashes, 4~8 are lower lashes, and 9 is the side lash. kind indicates attachment location, root is the model coordinate of the actual lash root, tip is the front-pixel coordinate, and tip3D is the 3D coordinate of the tip. The root is aligned with the nearest face of the main body. Check the wireframe from front, side, and top views, and verify eye closure. If root position or width changes, the connected face may change, so the expression mesh must be regenerated.

## Lash presets

Applying face preset 1~12 together with the eyes loads the corresponding upper lashes. In the 3D viewer, 'Apply with Face' modifies both face and eyes, while 'Apply Lashes' only adds the selected lash shape to the current eye. Enabling mesh flow allows viewing actual triangular faces.

The agent specifies an integer from 1 to 12 in parameters.lashPreset. Each eye is stored independently. When eye shape is identical, the horizontal eye width E is proportionally maintained for frontal outline and face connections. Depth Z is sampled at 33 points on upper and lower eyelids to match skin topology. Along the cross section, the root and projection are distinguished while moving together. The reference depth is automatically corrected, so lashOffsetZ starts at 0. When transferring to different eye shapes, the height difference between upper and lower eyelids is reflected at each vertex for automatic alignment. Remaining errors are adjusted within ±0.2E in height and depth using lashOffsetY and lashOffsetZ. When eye shape differences are significant and only partial lashes appear, a parametric fitting is applied to match the eyelid structure. The outer corner and lower eyelid are verified from front, oblique, and side views, and the upward diagonal wireframe checks for central root elevation and skin penetration. Report.json records the number of vertices and triangular faces for both sides in lashes.sides. Color and creases use the current facial expression. For closed eyes, the eyelid deformation is approximated.

To modify lashes or cross sections directly, set the lashPreset to 0 and use the following approximate fitting. Do not specify both lashGuide and shapes 1 through 12. Images without specified numbers will retain the original automatic fitting.

## Fitting 3D parametric lashes

If lash data is missing in front fitting or basic front and side fitting, start with a preset that closely matches facial and eye proportions. Apply symmetrically to both sides based on the right eye. Basic side and eyelid fitting also uses a 3D cross section. Previous 2D lash shapes are not retained. The tails and tips are matched using 3D lash tabs.

1. First align the six sections of the eyelid. Exclude the brow, eyelid crease, eye socket crease, and additional filaments from the outer boundary measurement. Set the horizontal width from the inner to outer end of the eye as E. If the face has a tilt, establish horizontal alignment based on the two cheeks.
2. In lashGuide.upper, place three pixel coordinates on the top of the main lash at 25%, 50% and 75% of the eye width from the inner corner. Set tip at the outer lash tip. The solver uses Y for width and X to assess error. In depth, supply forward projection from the upper lid in E units at the same three stations. Leave unknown values null. Preserve preset projection when only the front view is available.
3. Adjust additional lashes one by one in lashGuide.tufts. index ranges from 0–3 (top) to 4–8 (bottom). u denotes root position from inner eye corner (0) to outer corner of eye (1), and tip is the pixel coordinate of the lash end. Width and bend represent root width and curvature, respectively, in E units. The second branch at the outer corner of the eye is adjusted using lashFork and forkRise. Actual lash count and positions are matched to the reference image. To remove a lash, set both X and Y of the corresponding tuft to 0 and delete its input coordinates.
4. lowerFrom is the inner end of the lower line. lowerTo is the target position where the line transitions from the outer corner of the eye to the lower line. Limit the transition point to the outer side of the eye to ensure shared cross-section between the outer corner and the lower line. If the line is absent, set lowerWidth to 0 and retain only the stem. If the lower stem is also absent, remove all such stems. If lowerInkSpan is explicitly specified, apply it within the range of the lower line. If new control values are specified, use those values instead.
5. Check lashes in Report.json for presetId, widths and projections at three stations, tip errors and limited fields. A minimum projection can reduce skin interference. Add fixed parameters to lock. Clear old upper and tail targets from Edit.json when changing reference images.
6. Check for kinks at the inner corner, gaps at the outer corner and crease overlap in front, oblique, side and closed-eye views. The upper lash, outer corner and lower line share a single closed volume. Only decorative tufts use separate faces. Preserve connectivity during blinks. Re-export expressions after changing the number of tufts.

7. The upper eyelashes are formed along the eyelid boundary (red), the anterior edge (green), and the upper perimeter (pink) as a triangular cross section. The outer corner extending downward is defined by the lateral boundaries (yellow) and the anterior edge (green), forming a triangular cross section that shares the final triangular cross section with the lower eyelid line, narrowing inward along the lower eyelid line. If no lower eyelid line exists, the outer corner ends at a single point. The protrusion of the outer corner edge is adjusted via parameters.lashCornerDepth. The default value is 0.058 times the eye width, decreasing at the tip and eyelid closure. lashTail is used for horizontal extension.
8. Read the actual coordinates of three vertices at 25%, 50%, and 75% points from Report.json.lashes.sections for the main upper, corner outer, and activated lower eyelash sections. Coordinates are in model space, with upper ordered as bottom–mid–top, and corner and lower ordered as inner–outer–mid. The main upper eyelid line extends continuously to the edge. The face mesh branching downward from this line and the upper face are distinguished by their normals. The edit OBJ shares vertices, while the GLB renders vertices separately by normal direction. In the viewer, enable "3D lashes → mesh flow" and "triangular cross-section" to compare the two central cross-sections at the same scale. Due to altered mesh and vertex ordering, previous expression meshes are not mixed.

9. Separate the vertical width lashT and actual cross-section thickness lashH viewed from the frontal view. Thickness is the vertical distance from the straight line connecting the top and bottom roots of the same cross-section to the contour. This comparison is made using the same reference even if the cross-section is inclined. If only the frontal view is available, maintain the preset thickness. If the attachment surface is ambiguous or decorative elements overlap, reducing reliability, use the preset median value.
10. Set the cross-section thickness at 25%, 50%, and 75% points of lashGuide.thickness in E units. The allowable range is 0.001 to 0.18. If the thickness at these locations is unknown, leave it as null. thickness takes precedence over depth. When directly adjusting protrusion, set lashH to 0 at that point and use lashD instead. Verify the applied results in the report under lashes.stations[].thickness. The depth at the outer corner of the eye decreases toward the end, so the actual mid-thickness differs from the set value.

The following shows an example of the input format. Pixel coordinates are read again from each image.

    "lashGuide": {
      "upper": [[530, 338], [568, 330], [606, 335]],
      "tip": [684, 350],
      "thickness": [null, 0.097, null],
      "tufts": [{"index": 0, "u": 0.62, "tip": [599, 319], "width": 0.064, "bend": -0.008}]
    }

Adjusted vertical width and protrusion, outer corner length per preset to match cross section. Simplified stalk count and placement to represent primary silhouette. Differences in material transparency and iris contrast between facing bilateral eyes are separate fitting targets.

