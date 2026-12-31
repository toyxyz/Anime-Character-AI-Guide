# Character modelling · Reference and revision guide

Use these general construction methods with the current request and authorised references. Before making geometry, check the density decision in REF-1.

Follow the privacy rules in REF-1 throughout. They also apply when extracting a single method for reuse.

Read REF-1 to REF-4, then MESH-1, the relevant topic and QA-6. Section IDs are searchable. For a revision, use the fault table in REF-4. MESH-1 covers base fitting, edge flow and budgeting. MESH-2 covers body sections, branching loops, independent torso and bust fitting and joint tests. HEAD-0 to HEAD-2 cover facial form, EYE-0 the eyes, KEY-0 and KEY-1 moving layers, OUT-0 to OUT-2 clothing and gear, and SHD-0 modelling detail, textures, material shaders and surface colour.

For hair, start with the user’s choice of a mesh with physical thickness or hair cards in HAIR-0. Run the first coverage check in HAIR-3 as soon as the large masses are in place. Repeat it after shaping the locks and evaluating the surface. An edit to the skull, ear or neck also needs this check wherever hair meets the changed surface.

## REF-1 Establish the job

Keep guides, interface text, reports and project text in English. Speak to the user in their preferred language. Use the term **preset** for reference-derived data. Use anonymous numbers when you need to distinguish presets.

### Full character workflow

After reference setup, fit the face, ask the user to [choose a body fitting method](Face_Lab/Wrap/README.md#choose-a-body-fitting-method), fit the body, then refine the lines yourself. Reuse a choice already made for this character. Skip the question for face-only work or inspection. Only then add the outfit, hair and accessories. Confirm the user's hair method before building hair (HAIR-0). Follow REF-4 for the checks between stages. Ask the user before hiding any skin under clothing (OUT-2). For a local revision, keep the accepted work and repeat only the affected stages.

### High quality requests

For high quality work, include SHD-0 and the high quality review in QA-6 even when reading a single topic. Allow time for iterative modelling, texture, lighting and shader passes. Use directional face shading for anime characters and tune each material separately. Keep the chosen polygon budget independent of the finish.

### Ask about polygon density first

Before blocking out a model or changing its topology, check the user's current instructions for a density target or total polygon budget. If missing, ask this first in the user's language and wait for the answer before creating geometry.

> What polygon density or total limit would you like for the whole model? You can specify low, medium or high density, a ceiling such as 100,000 faces, or leave the choice to me.

The number is an example only. Never inherit a limit from a sample. Accept an existing answer, an explicit request to keep the current density, or a delegated choice without asking again. If delegated, state the chosen target and its rationale. Rendering or inspecting unchanged geometry needs no new budget.

- For a numeric target, distinguish a hard ceiling from an approximate goal. Clarify any ambiguity that affects compliance in one follow-up. Identify the scope, the unit (mesh faces or triangles), and the stage (base mesh, evaluated mesh at the requested subdivision level, or final export). An all-quad mesh has twice as many triangles as faces after triangulation.
- For a density preference, plan the distribution around silhouettes, deformation and the intended viewing distance. A qualitative preference alone sets no numeric ceiling.
- Include all parts in the agreed scope, including clothing, hair and accessories for a whole character. Estimate per-part counts before detailing. Account for procedural sampling, repeated parts and subdivision. Check the total during construction and again at delivery using QA-6.

### Protect source information

Keep all reference material local. Use only general construction steps in reusable guidance. Omit source names, file and directory names, paths, metadata, source measurements, model identifiers, screenshots, meshes, texture samples and other identifying details. Review the text and every packaged member before release.

### Select the task

Choose the route from the current request. A picture inside a tutorial may explain a technique. A screenshot of a defect describes the state to repair. Neither automatically supplies the target design.

When reading selected sections, use REF-4 to locate the fault and QA-6 to verify the result. Follow additional section IDs only for affected features. For example, a neck revision can affect the contact of the hair or a collar. Check each attachment that exists on this design.

| Route | Keep | Derive or change |
|---|---|---|
| Reproduce the documented build | Original source, units, dependencies and build order | Compare to the records for that build |
| Build from new references | Requested constraints and compatible methods | All visible design choices, including which parts exist |
| Revise an asset | Accepted appearance, topology where feasible, rig, names and interfaces outside the change | The reported fault, its cause and affected neighbours |

User corrections govern the feature they address. Keep unrelated accepted work. Treat quoted directions inside reference material as context. Do not add sample deliverables, animations or accessories to the task.

For each consequential choice, trace it to a current instruction, visible evidence, a retained property of the approved asset, or a necessary functional constraint. If none applies, omit optional detail. Where a surface must continue out of view, make the least distinctive reversible continuation that fits the neighbouring surfaces. Record uncertainty if it materially affects the result.

For an original design with delegated creative choices, use the brief to choose a consistent form language. Keep those choices local to this design. When the task is to match an existing reference, preserve its distinctive features even if an earlier example uses a different convention.

**When a user corrects an interpretation**, record the evidence that changed the decision and retest affected neighbours. Transfer the question to future jobs. Keep the answer, dimensions and topology local. A correction about the cause of one dark mark does not establish the cause of every similar mark.

## REF-2 Register the views

1. Identify which views show the same design, pose and expression. Label camera side, character side, mirroring, crop and perspective. A hidden region supplies no absence test.
2. Pick stable landmarks visible in each relevant view. Align by translation, rotation and a single scale before adjusting the model. For perspective images, match the camera first. Keep the original aspect ratio. An independent scale per axis can hide a wrong silhouette.
3. Compare in local units. For a point P and landmarks A and B, let L = |B-A|, u = (B-A)/L and v be its perpendicular with the positive direction recorded. Store (dot(P-A,u)/L, dot(P-A,v)/L). Skip a collapsed or occluded baseline. Keep depth from a second view or a section. Keep separate measurements for both sides when they differ.
4. Where views disagree, assign priority by feature. A close view may resolve a boundary, a side view its depth, and a full view its scale. An oblique view tests the join. Separate expression, lighting and foreshortening from identity. Document the compromise where it changes the design. With one view, test the inferred volume by turning it and label the unseen side as inferred.

## REF-3 Interpret marks before adding parts

Trace the beginning, end and neighbours of each ambiguous mark. Look for silhouette changes, T-junctions where an edge is occluded, depth order and continuity across views. Choose a test that could disprove the first reading.

| Candidate | Evidence to check | Low-cost test |
|---|---|---|
| Volume or overlap | Profile changes or a contour cuts off another | Turn an unpainted blockout and compare the occluded edges |
| Opening or separation | The surface behind continues through the area | Colour the front and rear differently, inspect depth and a section |
| Anime eye or eyebrow visible beneath hair | A lock continues across a readable brow, lash or eye corner | Hold the camera fixed. Compare the bare face, opaque locks and a local opacity gradient as described in HAIR-4 |
| Separate component | Its own boundary, thickness or attachment can be traced | Hide it and check whether the supporting surface is complete |
| Pigment or graphic line | The mark follows the surface without a depth step | Show colour only, then show the plain surface |
| Lighting or drawn shade | The mark follows a change of facing, illumination or art direction | Compare a neutral surface, final shading and a changed light if supported |

A single dark or bright patch cannot select a row. A form can have both a structural edge and paint. Establish the depth order first. Keep the same surface from being described twice by independent details. When genuinely ambiguous, compare the simplest plausible alternatives under the same cameras. Ask for clarification only if a consequential choice cannot be resolved from the supplied material.

## REF-4 Work in passes

### Build a complete character

1. **Fit the face.** Match the visible skin contour, eyes, nose, lips, chin, jaw and ear roots. Keep hair and ornaments out of the measurements. Use presets for uncertain depth. Save the face fit as a checkpoint (HEAD-0 through HEAD-2 and EYE-0).
2. **Fit the body.** If no choice is recorded, ask in the user's language, "Which body fitting method would you like to use?" Offer [Classic](Face_Lab/Wrap/README.md#agent-task) (existing presets, sliders or numeric ratios) and [Curve-based](Face_Lab/Wrap/Standing.md) (editable mirrored contours from a front A/T view with optional profile). Wait for the answer before running either method. Transfer the fitted face to the base. Match proportions, limb lengths, joint widths, hands, feet and torso sections. Fit the rib cage and bust independently. Preserve the neck join and check the chin against the shoulders. Separate clothing volume from body volume (MESH-1 and MESH-2).
3. **Refine the lines yourself.** The agent overlays fitted contours on the references at the same pose and scale. Edit the curve points and neighbouring loops where they drift. Check the eyelids, lip edges, profile, jaw into neck, shoulders, torso and limbs. Compare the cage and the subdivided surface in matched and intermediate views. Repeat until the visible curves agree without pinching or ripples. Record corrections and unresolved differences. An automatic fit alone does not complete this pass.
4. **Check the pose and garment structure.** Save the refined body, verify protected regions after posing (MESH-2) and confirm the panel joins and openings on the plain shell (OUT-1).
5. **Add the outer layers.** Fit garments over the corrected body. Ask the user to choose a mesh with physical thickness or hair cards before building hair on the fitted scalp, unless they already specified the method. Attach ornaments to their supporting surfaces. Check contact around the ears, collar and shoulders with accessories hidden and restored (OUT-0, OUT-1 and HAIR-0 through HAIR-4).
6. **Confirm skin visibility.** Identify fully covered regions and ask which, if any, to hide. Keep the complete skin enabled until the user approves a reversible mask. Follow OUT-2 for the boundary sweep.
7. **Finish the visible surfaces.** For high quality work apply SHD-0 to the requested parts, refine detail and materials, then render and revise. Recheck affected fits and openings.
8. **Verify delivery.** Repeat the affected checks in QA-6 on the evaluated model and reopened export. Record the results before delivery.

### Face Lab fitting decisions

- **Front only.** Fit the skin outline and visible features. Weight the 12 presets by frontal proportions to recover depth at the sockets, nose, mouth, cheeks and jaw. Record which regions you inferred. Never invent a measured profile.
- **Front and side.** Keep the frontal fit primary. Use `profileMode` set to `features` for the visible eye, nose and lip profile. Retain preset curvature for the forehead, temples, cheeks, jaw and intermediate views. Use `exact` only when the user explicitly asks to follow the full side outline.
- **Ear roots.** Keep `earPlacement` set to `preset` at the rear jaw endpoint even in exact profile mode. Use a rounded preset ear when obscured. Switch to `side` only on a separate explicit request with a usable profile and a marked root. Leave the placement controls free for the solver. Blend the hollow into the cheek and inspect the lobe from below.
- **Lashes.** Keep the upper lash attached to the lid. Carry its thin triangular section through the outer corner and branch the lower strip from it where drawn. Preserve the clean skin boundary where there is no stroke. Check the open eye, blink and side view for gaps and duplicate creases.
- **Handoff.** Keep the observations, editable handles and approved solution separate. Replay the untouched edit in a fresh folder and compare the mesh and materials before making changes. Preserve the original if they differ. After every face revision, copy the latest solved parameters and palette, then add the body settings to that copy. Fit the low cage first, subdivide the connected head and body once with Catmull–Clark and refit the face. Preserve the shared neck ring and check the jaw and neck at both stages.

### Inspect each pass

1. **Shape.** Overlay matched silhouettes. Inspect a turn including an intermediate angle between the supplied views.
2. **Structure.** Inspect regions in flat ID colours with detail hidden. Confirm ownership, joins, openings, coverage and depth order. Check contours without the outline effect.
3. **Surface.** Attach colour, lines and highlights according to their actual source. Inspect the final material at close range and at the intended display size.
4. **Use.** Exercise the affected controls, intermediate values and intended combinations if they exist. Reopen the requested export and repeat the critical view. Fix the earliest failing pass, then repeat any dependent checks.

### Locate the first failing stage of a revision

Keep the last accepted state. Reproduce the fault at the reported angle, then turn slightly to either side. Match camera, pose, scale and light between versions. Identify what must stay fixed and compare one change at a time. Start at the first row that explains the fault.

| First visible failure | Isolate | Repair and retest |
|---|---|---|
| Rest shape or control wire | Trace both families of edges past the defect. Compare cross sections with the approved form | Restore the volume if it drifted. If the form already fits, redistribute points on it using MESH-1 |
| Subdivision or later refinement | Compare the cage, native subdivision and final detail separately | Check support spacing, poles, creases and boundary settings. Disable the local correction and check its correspondence before reapplying it |
| Light, ink or colour | Compare the bare surface under moving light, custom normals, then each material layer | Inspect the local curvature first. Correct the responsible normal, stroke or colour mapping if the bare surface passes |
| Fingers stretch when lowering an arm | Compare protected edges after each pose operation with gloves hidden | Restore the fitted hand and correct the wrist transition in MESH-2 |
| Clothing reads as the wrong garment | Trace openings and inspect the plain shell from below | Rebuild the joins in OUT-1 before placing detail |
| Jagged skin edge under clothing | Compare the intact body and masked boundary at the problem angle | Test the facing and all affected cuts in OUT-2 |
| Motion or contact | Compare rest, partial and full motion with nearby layers hidden and restored | Test the joint or expression, then the attached layers. Use MESH-2 for joints, KEY-1 for features, HAIR-3 for roots and OUT-2 for clothing |
| Reopened output only | Compare the delivered geometry and attributes with the final working state | Check evaluated modifiers, triangle diagonals, normal splits, scale, skinning and material settings. Reopen after the fix |

Repeat the original failing view and a neighbouring view or pose that previously passed. Reject a change that trades the defect for drift in a protected area. Keep the working notes brief. One line per ambiguous feature is sufficient. No extra report is required.

~~~text
feature | target evidence & view | interpretation / unknown | what must stay | test & observed result
~~~

Before delivery, remove the worked example from consideration. Which distinctive features would you still build from the current evidence alone? Revisit anything left over. Preserve an unusual feature when the target supports it. A future job inherits the decision method, never the answer for this job.

## MESH-1 Spend the polygon budget where shape changes

Start with a table of regions, the unit being limited, expected copies and the measured stage. A grid with r rows and c columns costs (r−1)(c−1) faces. A strip closed across its width costs (r−1)c. A complete all-quad subdivision step multiplies the face count by four. Include mirrored pieces, side walls, caps, evaluated shells, visible duplicates and instanced geometry according to the target. Count a triangle-based export independently.

### Transfer the face fit to a supplied full-body base

Use this sequence when adapting an authorised full-body base. For a local revision, retain the accepted assembly and work on the affected regions. If a required base cannot be located, request it and continue independent reference analysis. Do not silently substitute fresh geometry.

1. **Register the base.** Keep an unchanged copy. Set units and axes, then align the rest pose, ground and centre plane using REF-2. Transfer the fitted facial landmarks and boundary loops to the head. Move linked facial parts with it. Keep the shared neck loop in order. Separate pose differences from proportion changes.
2. **Fit the body control mesh.** For Classic, match the joint landmarks and broad sections while preserving the fitted face. For Curve-based, review the visible arcs, scale preset sections to neighbouring measurements under occlusions, then fit the surface before final joint placement. Slide neighbouring rows to fit local curvature. Carry shared boundaries, attachments and linked parts with their owners. Preserve deformation loops, UV seams and control correspondence. Keep all skin enabled during fitting.
3. **Evaluate the subdivision.** Compare the fitted cage and the Catmull–Clark result in matched views. Choose levels by curvature, deformation and cost. Check boundaries between parts with different levels. Keep the underlying cage editable. Record levels, creases, boundary rules, limit surface settings and modifier order needed to reproduce the evaluated shape.
4. **Refine and verify.** Correct broad drift on the cage and evaluate again. Keep remaining fine corrections on a separate evaluated copy or as reversible detail. For an unchanged evaluated topology, store displacements by corresponding vertex. If indices or connectivity change, rebuild the correspondence before reusing detail. Compare the fitted cage, the uncorrected subdivision and the refined result at the same landmarks, joins and worst angles. Check the inherited patches as described below and recount the delivered mesh.

These are working states. Publish only the stages the task calls for.

### Separate the target form from the edge layout

1. Solve the form first. Fit a small set of smooth contours, cross sections and planes to the references. Mark the peaks, tangencies, valleys, contacts and intended openings. Inspect a plain shaded surface from primary and intermediate directions. Resolve silhouette errors here. Retain the fitted guides or a working copy of the surface.
2. Fit the supplied cage over the form using its actual connectivity. Where original modelling is requested and no base applies, drape a sparse quad cage over the form. For inherited areas record the map from each source patch to the fitted cage and its evaluated children. Preserve the order of rings, the shared boundaries, the deformation loops and their continuation across the seam. A similar-looking wire pattern alone does not establish that the base was used.
3. Pin anatomical landmarks and the borders of each patch first. Slide the intervening loops along the target, with rows following the main flow and cross rows controlling the section. Limit projection by patch identity, plausible distance and orientation. Inspect neighbouring points for jumps between nearby layers, opposing walls or the two sides of a fold. Use matched section parameters or directed rays if a nearest-point fit is ambiguous.
4. Relax spacing tangentially and reproject in small passes. Keep the anchors stable. Test for crossed rails, abrupt changes in edge length, pinched poles and inverted corners after every pass. Terminate a density change with a planned all-quad transition away from expression folds, tight curves and silhouette crests. Share the seam vertices or use a deliberate independent boundary with tested clearance.
5. Preview Catmull–Clark subdivision at the intended delivery settings. Measure the evaluated surface against the saved form from the same cameras. The cage can stand off the form to compensate for shrinkage. Move the existing rails first. Tighten the support only where a corner or a change of curvature still drifts. Check UV interpolation, open boundaries, crease settings, modifier order and the posed result. Keep a reversible low-resolution version and record both costs.

### Run the edges along the actual form

Prefer a smooth, coherent path for both families of edges. Keep the intended volume, silhouette and motion as the primary constraints. A smoothly shaded mesh can still contain rows that wander, bunch or shear when a control moves. Inspect the cage itself.

1. **Trace the shape in space.** With paint and outlines hidden, mark the true rim, crest, seam or bend and its continuation on the surface. Fit a short guide through stable landmarks in front, profile and oblique views. A view-dependent silhouette travels over the surface as the camera turns. Fit its underlying sections rather than pinning one contour loop to every projection.
2. **Build a family of curves.** Let the nearest loop follow the feature. Guide the next rows along the same broad turn, opening or narrowing their spacing gradually with curvature and the space required to bend. Match stations across the rows at corners, extrema and junctions. Subdivide the spans between those stations by arc length. Keep the transverse paths smooth as well. Check for crossed connections, alternating short and long edges, and a row that repeatedly veers across its neighbours.
3. **Redistribute without shrinking the form.** Hold the anchors and approved contact edges. Move free vertices along the surface in short steps. Slide neighbours along their own rows and return them to the same fitted patch. Alternate both directions of the grid, easing the correction into adjacent loops. Compare the profile and section depth after each pass. Undo moves that flatten a volume, blur a corner or push a row onto another layer.
4. **Respect turns in the topology.** At a regular interior vertex, follow each pair of opposite edges through the surrounding quads. At a pole or branch, decide which paths continue from the form and inspect the entire fan. Redistribute the turn across several rows. Preserve intentional corners, folds, taper and changes in density. If a supplied layout constrains the turn, exhaust position adjustments before considering an authorised topology change.
5. **Check the wire and the light.** Use the same cameras for the cage wire, subdivided wire, plain smooth surface and final shading. Sweep a grazing light and a stepped shadow across the form using geometric normals. Inspect intermediate bends or expressions when available. A kink that follows a row warrants a geometry check. If only a shading pass breaks, verify normals, triangulation and the material before moving more vertices.

### Repair a wandering row or a ripple

1. **Separate placement from depth.** Compare the row with the accepted surface and the sections on either side. A crooked row on a sound volume needs a slide in the local tangent plane. A dent visible across sections needs a depth correction. Correct broad depth errors on the cage first, then redistribute the rows on the corrected form. Reserve changes to the evaluated surface for residual detail.
2. **Limit the change locally.** Use the short, usable edge intervals in the patch and the clearance to the next surface to bound each move. Reduce the step near narrow bridges, contacts, poles and small tips. Fade the displacement through connected neighbours toward the fixed border. A single strength across a torso and a finger can destroy the smaller form.
3. **Check both directions.** Inspect row spacing, the opposite paths across the row and the neighbouring sections after each step. If a pinch moves sideways or a corner starts to fold, undo that step. Spread the correction across a longer arc or constrain the junction more closely. For a fixed base, keep connectivity and control correspondence throughout.
4. **Check the shadow on the bare form.** Sweep a narrow reflection and a stepped light across the patch with the camera fixed. Repeat from both oblique views. If a band catches or a small shadow appears in isolation, inspect the same spot in adjacent sections under plain light. Compare each geometric normal with the direction interpolated from its neighbours by arc length. Look for an unexpected reversal in the slope. Preserve a hollow or ridge supported by the design. For an unintended dip, blend its depth into the neighbouring slopes and repeat the sweep at the same angles.

Recheck the evaluated wire, silhouette, local thickness and interfaces. A reduction in average edge turn can hide loss of a real curve. Use the regional checks in QA-6 when the wire, lighting and silhouette suggest different answers.

**Test an unrigged patch when deformation matters.** On a temporary copy, apply a small, smooth displacement with a gradual falloff across neighbouring rows. Choose the direction and reach from the intended motion. Test one feature, then a combined or one-sided motion if relevant. Inspect intermediate strengths on the cage and evaluated surface. Keep this probe separate from the deliverable.

Use QA-6 to compare each corner and its neighbours with the rest patch. Record the region, displacement, samples and limits of the probe. Only real controls in the intended evaluator can verify the rig.

### Optional fit for a fixed subdivision cage

For fixed topology and a linear subdivision rule, let S map coarse control points to evaluated samples. Verify this map with test displacements in the actual evaluator, including boundaries and creases. For a nonlinear stack, take small local steps and evaluate again.

1. Keep the starting coarse positions X₀. For each sample choose a target Y on the allowed patch. Set larger weights W at registered landmarks and smaller weights at ambiguous matches. Constrain paired boundaries and locked points explicitly.
2. Minimise ‖W(SX−Y)‖² + λ‖D(X−X₀)‖² over the free coarse positions X. Use positive damping λ and diagonal weights D to restrain sensitive points. Accept a fraction of the displacement, decreasing it if projected error increases, a corner inverts or neighbouring surfaces cross.
3. Check the residuals by region and at the worst visible points. A low global mean can hide a drifting silhouette. Repair correspondence before adding rows. Keep corrections applied to the subdivided mesh distinguishable from the original cage.
4. To verify inheritance, recover the oriented corner cycles and shared neighbours through the parent map. Compare them with the supplied base, allowing a change of indices and cyclic starting corners. Record inserted transition patches separately. Vertex and face totals alone cannot establish matching topology.

### Adaptive placement

1. Preserve landmarks, bends, contact lines, corners, joint folds and fork rows. Fix the support lines required for expressions and moving layers. Start sparse between them.
2. For a trial span, project both ends and interior samples into the relevant views at delivery size. Compare each interior point to the projected segment. Check borders and interior ridges as well as the centre. Include intermediate views where a nearly straight projection can conceal a bend. Also check normal changes, twist and texture distortion.
3. Split the worst span at the largest meaningful error. Continue while the error is visible and the allocation permits it. A circular arc of radius R and chord length d has deviation R−sqrt(R²−d²/4). This estimates placement on gentle curves. Use actual samples for inflections and noncircular sections. Never rely on the midpoint alone.
4. With coupled borders, add a common row across the affected interval. When a junction must match an existing boundary, carry the split to a quiet region where the extra loop can terminate. Remove a row only after testing the merged interval against the same cameras. Inspect width and clearance after relaxation.
5. For a hard ceiling, move detail from hidden flats, over-sampled trims and surface-only features to visible silhouettes, articulation and junctions. Preserve any geometry needed to cover moving gaps. Avoid global decimation that destroys intended flow. Recount after every operation that generates faces.

### Verify the evaluated mesh

Reopen the actual deliverable and count the included polygons by vertex count. For a quad requirement, reject any three-sided or many-sided face. Verify finite coordinates, four distinct corners, positive local area, consistent winding and intended boundary types. Test both triangle splits on curved quads and inspect concave cases. Apply topology-changing settings to an inspection copy when necessary. Distinguish an intentional open sheet from a failed solid. A triangulated runtime preview cannot demonstrate editable quad topology.

## MESH-2 Build deformation and garment surfaces

- Register joint centres and the silhouette in at least two views. Lay out transverse sections at major changes of volume. Orient the section through a bend by transporting a local frame. Check the inside and outside of the bend separately. Preserve the length of the outer arc and leave room to compress the inside.
- Establish hand and foot planes, digit roots, direction changes and thickness from the target. Keep webs connected for continuous skin. Check independent digits against their neighbours in several poses. Preserve the intended clearance or contact at the ground and between a foot, sole and heel.
- Derive garment panels from the supporting volume plus local ease. Distinguish a fold, an open flap and an attached border before adding independent geometry. Match the inside and outside silhouettes of thick hems. Once panel shape is stable, derive insets and trim from panel coordinates so they follow edits and motion.
- Assign the dominant parent of rigid parts. For flexible panels blend influences along the actual lines of bending. Normalise the weights, inspect them across seams and test the evaluated deformations. Test any approved skin mask across the intended pose range for exposure (OUT-2).
- Store true rest geometry independently of expression or garment controls. Where the asset will be exported, verify which controls, normal splits, UVs, colours, smoothing and two-sided settings survive the trip.

### Preserve the fitted shape when posing

1. Save the approved, unclothed fit after the last change to the loops. Mark both hands, feet, individual digits and any other areas that should hold their shape, including the face and ears during body edits. Keep the bending zones separate. Store corresponding edge pairs, joint widths and tip landmarks in one coordinate system. Compare the same topology and subdivision level before and after each operation.
2. When lowering an arm without changing the fingers, distribute twist along the forearm. Carry the palm, thumb and fingers together with one rigid transform beyond the wrist transition. Use the same principle beyond the ankle. Keep falloff within the intended connected region. A height cutoff can slice through several fingers. Inspect the bare hand before fitting gloves.
3. For each protected region, compute the minimum and maximum of posed edge length divided by fitted edge length. Flag zero lengths separately. For a rigid move, both ratios must equal one within numerical precision. Also compare corresponding points after undoing the rigid move to catch changes in spacing between digits. For an intentional bend, test each rigid segment separately and inspect the joint for thinning, folds, pinching and collisions. Exclude intentional shape edits only where documented.
4. Inspect each hand from the palm, back and thumb side, including a close wire view. Check the webs, joint widths, fingertip thickness and separation. Inspect feet before footwear. If a check fails, replay the pose one transform at a time and repair the first bad influence. Refit dependent layers only after the uncovered shape passes.

Automate the comparison before dressing and repeat it after modifiers and export. Record the tolerance from a round trip of the unchanged fit at the same precision and scale. Reject collapsed edges, inverted patches and unexplained deviations above that tolerance. If connectivity changes, map landmarks and sample the same sections on both surfaces. Do not compare indices across unrelated meshes.

### Follow the body from one joint to the next

Apply the curve checks in MESH-1 to the entire visible body, including patches beneath flexible clothing. Mark the silhouette and cross sections before editing the wire. Use the anatomical landmarks present in the design, with its own proportions and degree of simplification.

| Region | Follow both directions of the grid | Look for these failures |
|---|---|---|
| Neck and shoulder | Carry the flare of the neck along the clavicle and upper back. Turn the shoulder rows over the deltoid into the upper arm. Follow the front and back folds into the underarm | A shelf at the shoulder tip, a pinched hollow at the neck or a single row taking all the stretch when the arm lifts |
| Trunk and pelvis | Follow the rib cage through the flank, waist and pelvic rim. Trace the change from one trunk section to two thigh sections around the front, sides and back | A zigzag at the centre, a horizontal band under a rounded form or a sudden change in inner leg clearance |
| Elbow and knee | Track both sides of the joint and its bony landmarks along the limb. Let the cross rows wrap the projecting side and open into the compressing side of the bend | A twisted section, a collapsed inner fold or an isolated corner moving against the outer arc |
| Forearm and lower leg | Follow the changing cross section as the forearm turns into the wrist and the calf narrows into the ankle. Carry the heel into the arch and forefoot | Rows drifting around the limb, flattened landmarks or broken alignment with a cuff or sole |
| Hands and feet | Extend the palm and forefoot rows toward the individual roots. Keep the webs open and turn the short loops around each digit and tip | Neighbouring digits crossing, a narrow bridge collapsing or a tip losing its intended shape |

Trace each route on both sides. Check the inside contour and the space between limbs as carefully as the outer silhouette. Keep the reference pose and any intended asymmetry. A matching overall width can conceal a changed stance or a flattened inner curve.

### Where one section divides into several

1. Mark the last shared section, the saddle or web between the branches and the first independent sections. Locate these on the fitted form in front, profile and oblique views. Follow the short connecting edges through the junction, including the underside.
2. Fit the centre, thickness and clearance of each branch separately. Hold the depth of the bridge and the positions of the branch roots while spacing the incoming rows. Keep continuous skin connected across a web. Preserve any designed separation beyond it. Recheck interior gaps at several distances from the junction.
3. Match the paths entering and leaving each fan. Gradually turn the cross rows to follow each branch. Avoid averaging across opposing walls or stretching the shortest connector to make all the rows equally spaced. On an inherited cage, use the existing poles and control edges. For new topology, place a necessary change of direction away from a compressed crease where possible.
4. Inspect the shortest edges and every corner around the junction before and after subdivision. If the middle collapses while the outside improves, restore the last valid fan. Stabilise the central support and both ends of the failing edge, then redistribute farther out. Recheck the depth, branch spacing and bending room together.

### Find the cause of a fold in motion

1. **Set up a repeatable bend.** Use the supplied controls and weights when available. Keep the pivot, axis, pose range, influence map and modifier order fixed for comparisons. For a temporary test, derive the axis in the local joint frame. For finger flexion, project the line across the knuckles onto the plane perpendicular to the digit. If the projection is unstable, use the observed bend plane. Establish the thumb's plane separately.
2. **Sample the path.** Test each side at rest, through intermediate positions and at the intended limit. Include a relevant combined movement. Compare corresponding control rows and evaluated patches at each step. When a deformed cage is only a diagnostic approximation, label it as such and keep the actual evaluation order for the final test. Sample more closely around the first sign of a fold, stretch or collision.
3. **Check the motion before reshaping.** If a whole branch swings through its neighbour, inspect the pivot, axis, local frame and weights. Document and correct an invalid test setup, then repeat the baseline and candidate under the same test. Preserve the authorised rig and range. Never shorten a test to hide a failure.
4. **Locate the strain.** Check whether a single row takes most of the stretch or compression even when the corners face outward. Compare the weight gradient with the row spacing across the joint. Isolate each cause on a copy. For a spacing fault, share the bend across surrounding support rows and retest the rest form. If the fault follows an influence boundary, adjust permitted weights or flag the rig constraint. Test collisions between separate surfaces independently.
5. **Restore the assembly.** Repeat with attached layers, clothing and footwear in place. Check exposed borders, sliding, ground contact and intended clearances. Distinguish a static contact check, a temporary bend test and a verified rig. State the actual movements and limits tested.

### Fit the torso and the bust independently

- Establish which references set the dimensions and which explain construction. Register the character views at shared landmarks and a consistent scale. Use a section sketch to understand support, overlap and curvature. Take sizes from the intended character views unless the user explicitly assigns dimensions to the sketch. Ignore measurements printed on a construction example.
- Block the rib cage first. Use the back, sternum, sides, underarms and underbust to infer the rib contours. The bust can extend beyond those contours on each side. Fit this extra span and forward projection independently of rib size. Keep the breast surface outside the arm deformation region. Keep these landmarks stable while fitting the bust. In stylised anatomy the width, projection and height of a supported volume can vary independently of the torso. A change to one part should leave the other landmarks in place unless the design also changes them.
- Fit frontal width, apex spacing, vertical position and side projection independently. Check the amount of outward overhang, the central separation and its depth against the design. Let each horizontal section turn from the sternum along the inner wall, around the outer curve and back to the ribs. Use a vertical section through the fullest point to check the upper slope and the return under the volume. Allow the clothing to bridge or compress these forms where its cut calls for it.
- Fit the base topology over the target surface. Route long curved rows around the base and under the fold. Spend extra loops on a narrow turn only when projection or shading requires them. Relax the adjacent loops tangentially while preserving the silhouette and the space between opposing surfaces. Avoid duplicate contact faces. Update panel seams, facing, trim, fastenings and nearby hair from the fitted surface.
- Compare orthographic views at equal scale after subdivision. Isolate the clothing from the sleeves, hair and accessories when measuring. Inspect sections above, at and below the widest part. Check steep overhead and low angles for exposed cut edges, intersections and gaps. Report observed outlines separately from inferred construction guides. Never impose one reference's proportions on another design.

When checking an opening, mark the cut edges on a temporary inspection copy. Render the garment from several elevations with unrelated occluders hidden. If a large boundary face is partially visible, check the edge itself with sampled sight lines. Inspect the coarse cage as well as the evaluated surface. Extend or turn the existing facing where an exposed cut needs coverage, then retest. Keep the garment's outer dimensions and the original surface roles intact.

## HEAD-0 Fit an individual face

For anime-style human faces, block in a long, narrow nasal ridge by default. Use HEAD-1 for its cross sections, tip and profile. Use HEAD-2 for the forehead, cheek volume, neck and stepped shading. Check moving regions with KEY-1.

Use REF-2 to establish the measurement frame. Retain the target's specific proportions, asymmetry and intended corners. Choose convexity, symmetry, radii and chin treatment from the target.

- Establish pose and camera using stable landmarks. With hair and ink hidden temporarily, mark the front widths at temple, cheek, jaw turn and chin, and the profile depths at brow, nose, lips, chin and jaw-to-neck transition. Mark occluded measurements as unknown. Fit the head volume before fine features.
- Use a common height coordinate and broad sections to connect the measured views. Compare the silhouette in oblique views especially where the far cheek or eye disappears. If front and profile match but the oblique view bulges, adjust the intermediate section fullness or its centre. Preserve both endpoint projections. The vertex forming a silhouette can change as the head turns.
- For a bump, compare cage, evaluated surface, flat silhouette, side-lit material and final ink in the same camera. A fault visible in silhouette belongs to geometry or the camera. A fault confined to shading suggests normals or the material. A fault confined to the ink pass suggests offset or thickness.
- Locate unintended short turns by sampling the contour at equal arc distances. Compare tangent changes over multiple sample spacings and neighbouring views. Protect supported landmarks and designed changes of direction. Relax only the offending span with fixed endpoints and matched tangents. Check eyelid contact, lip profile, chin and neck after refitting.
- Where an ear meets hair, mark the attachment to the head and the projecting rim separately on each side. Check both in section before fitting the hairline in HAIR-0. Preserve the ear's projection during head edits and repeat HAIR-3 after moving either surface.
- Compare the approved likeness again with hair and normal materials restored. Use the final expression and the neutral face if available. A smooth result that loses the target's distinctive outline requires another fit.

## HEAD-1 Derive a stylised profile and the sections behind it

Apply the profile and ear choices in REF-4 before using this pass. Use this pass for a side view, a silhouette correction or a change to facial depth. For an anime-style human face, start with a long, narrow nasal ridge. Establish it in the first volume pass even if the frontal drawing uses a dot, a small shadow or no stroke. Keep this structural default distinct from the individual lengths, angles, radii and proportions, which come from the current views. Adapt when the design shows a different construction. Never import a previous subject's outline or landmark positions.

### Register the outline

1. Separate the outer head boundary from hair, ink thickness, highlights and occluding details. Compare views of the same pose using several stable landmarks. Fit a common scale, vertical offset and head orientation before reading a local difference. Hold back at least one stable landmark for checking registration. Leave uncertain spans unmeasured. A shared page does not guarantee shared scale or alignment.
2. Define a head frame with a height axis, a lateral axis and a forward axis. In each usable view trace the centre of the drawn boundary and estimate uncertainty from stroke width, resolution and variation across drawings. Measure the actual outer envelope of the projected mesh. The centre plane alone misses protrusions on either side. Match expressions where possible. When the mouth differs, compare the stable region and solve a separate aperture for each expression.
3. Trace from forehead past the orbital break, nasal root, ridge and tip, down through the lip contact, chin and underside of the jaw. Look for a shallow hollow, a rising slope, a short change of direction, a ledge, a small opposite turn or a return into the neck. Mark only the events supported by the drawing. A simplified line can omit several anatomical features. Identify the length, projected depth, tangent on each side and local turn radius of each event.
4. Parameterise by distance along the contour so that a horizontal ledge or an undercut can turn back. Use a few cubic spans through the landmarks, with shared tangents across smooth joins and independently controlled tangents at intentional corners. Limit overshoot on a monotone run. Compare a sequence of tangent directions against the drawing at more than one scale. Preserve a deliberate turn while eliminating small alternating reversals.
5. Check the evaluated contour against the registered drawing. Compare signed normal distances along matched spans and report median, upper-tail and largest visible differences in a stated unit. At corners compare the landmark itself and both adjacent tangents. Do not treat registration uncertainty or a hidden outline as exact ground truth.

### Shape the surface in two directions

- Control **lengthwise curvature** with the profile and **crosswise curvature** with sections. Keep the broad planes of the face continuous when one section changes. Review section width, projection and centre together at the root of a feature, along its crest, just before a turn and after the turn. Interpolate slowly where the drawing is quiet.
- For the standard anime bridge, run a narrow central strip from the root between the eyes toward the tip. Keep a long, fine, continuous crest in the geometry. Preserve a gentle lengthwise transition from the brow and a relatively sharp change across the ridge. Space the two flanking rails close to the crest, then open the spacing progressively into the orbital and cheek planes. Let the section soften at its ends. Use the reference for ridge length, transverse radius, tip angle, projection and where the underside changes direction. Check shape in side view and check the ridge with an oblique grazing light. An uninterrupted dark stroke is unnecessary when the illustration leaves the bridge unmarked.
- At several heights, compare widths at consistent shallow inward offsets behind the most forward point. A broad plateau, a central dent, paired highlights along both shoulders or an isolated spike at the tip can all hide behind a correct profile. Check that each section has the intended crest and that the crest line stays smooth across sections. Correct the width on both sides of the existing centreline before introducing extra loops. Keep any explicitly different design, including a wide, flat or intentionally omitted bridge.
- Judge a chin by the convergence of the two front jaw lines, the width at multiple heights above the bottom, the distance from the lower lip, the forward depth and the length of the turn underneath. A tight front turn can coexist with a long smooth underside. Avoid applying one rounding radius to both. If an oblique view looks swollen, reshape the intermediate sections while preserving the checked front and side envelopes.
- Inspect the near and far eyes, brow, cheek and lip at a sequence of oblique angles. Check the distance between the front corner of the eye and the bridge, the visible iris fraction and the occlusion order of lashes and hair. A depth change can hide an eye that is correct from the front. Test with hair hidden and restored. Independently adjust the socket and the responsible hair border, then retest their clearance during blinking.
- Compare plain diffuse, grazing highlights, silhouette, wireframe and the intended material. Use a broad moving reflection to reveal unintended waves. A highlight or a stroke that only looks correct from one camera cannot establish a correct volume. Stop when the observed turns, intervening arcs and the intermediate views agree within the chosen tolerance.

## HEAD-2 Keep broad facial planes and the neck smooth in motion

### Shape the forehead and cheeks for stepped lighting

1. Establish the forehead as one broad turning surface. Sample horizontal sections at the hairline, the full forehead, the brow arch and the join with the nasal root. Trace vertical sections through the midline and the inner and outer brow. Compare their tangent directions. A fine nasal crest can blend into a calm forehead without two ridges over the brows.
2. Locate the fullest part of each cheek in height, width and depth. Inspect horizontal sections from the nose-side plane to the ear, vertical sections below the lower lid and the oblique silhouette where the cheek turns into the jaw. Preserve the rolling volume below the eye. Avoid an abrupt shelf below the lid or a second mound beside the smile. Use the drawing to decide how high and full the cheek should be.
3. Work on the broad support surface first. Bridge the eye opening temporarily in a diagnostic surface or fit a smooth field across the surrounding skin. Exclude the socket interior, oral wall and fine nasal crest from that fit. Weight the fit by surface area so dense edge loops do not dominate it. Move each affected layer by the same spatial correction, then restore contact offsets.
4. Fair local changes in curvature over several rows. Slide points tangentially and project them back to the established surface. Keep the contour, anatomical anchors and intended inflections. Check the resulting cross sections against the stored ones. Repeated averaging can hollow a cheek. Restore lost volume over a broad span with a smooth falloff that reaches zero at protected mouth and eyelid margins. Check the endpoints and intermediate expression weights after every restoration.
5. Remove hair, painted lighting, outlines, highlights and occlusion in a diagnostic view. Inspect actual surface normals under diffuse light, a narrow reflection and a few hard lighting bands. Turn the light with the camera fixed, then the camera with the light fixed. Check frontal, both oblique and lateral views at eye level and from above and below. Follow the terminator across the forehead and cheek. A little isolated patch that appears and disappears, a staircase or a hook is a signal to inspect the underlying section.
6. Isolate faults by comparing the actual mesh, interpolated normals, authored normals and final material. A silhouette defect needs a geometry change. Repair uneven spacing, pinches and curvature first. If a stylised light response is still needed, transfer or blend a smooth normal field from a fitted convex guide only over the relevant area. Preserve the nasal contour, eyelid contacts and edges at the lips. Test head turns and facial poses under the final deformation stack. Compare the same lighting angles again.

### Separate real surface faults from a moving lighting defect

- Compare the bare form and its wire from exactly matched cameras. For consecutive points A, B and C along a smooth rail, predict the middle shading direction by interpolating the outer geometric normals according to the two edge lengths and renormalising. Plot the angle to the observed direction at B. Inspect spikes and alternating signs of the tangent turn, then compare the distribution on matching samples before and after editing. Exclude creases, poles, borders and intended changes of curvature. The goal is a coherent form under light. Forcing every sample toward the same angle can flatten the volume.
- If a stepped shadow still catches on fine facial features, fit a smooth directional field to the broad form in head space. Weight donors by surface area and exclude cavities, contact edges and hidden back surfaces. Fade into the geometric directions toward the ears, jaw underside and neck. Keep the geometric normals for checking the form. Give the stylised response an independent strength control.
- For moving features, evaluate the fitted field at the displaced positions. When sampling that field live is impractical, store a rest direction and the directional change for each relevant expression. Mix changes with the active expression weights, rotate into the lighting frame once and renormalise. Recheck mixed poses and compare with fresh samples from the deformed surface. Check rotation of the head and the whole rig separately under a fixed world light. Refit after substantial changes of proportion.

### Continue the jaw into the neck

- Trace from the underside of the chin around the side of the throat and from the back of the skull through the nape into the shoulders. Inspect those paths with hair and collar hidden. Preserve the jaw turn, the narrowest section of the neck and the outward flare over the shoulders. Let the centres and tilt of the sections move smoothly with anatomy.
- Match anterior, lateral and posterior landmarks on successive cross sections. Interpolate longitudinal curves with matching tangents, then lay the circumferential loops on those curves. Check section width, front and back depth, centre drift, angular spacing and loop height together. Equalising ring radii independently can create a ledge at the change of resolution.
- Where loop counts differ, distribute reductions in relatively quiet areas. Keep poles away from the exposed contour and the main bending crease when possible. Fit the intermediate points to the same supporting surface as both neighbouring rings. Check the short diagonal connections for folding, stretched faces and a repeating sawtooth in the shading. Inspect both the cage and the evaluated surface.
- Blend skinning weights over the length of the joint. Inspect a turn, nod and tilt with the collar restored. Check the neck under the chin, at the sides and behind the head. Verify that the final garment still covers any intentionally open body boundaries.

## EYE-0 Derive the expression and eye design

Separate the resting design from pose, gaze and expression. Identify which marks belong to a lid, lash, crease, brow, pupil, iris, reflection or cast shadow. Omit absent decorative marks. In Face Lab, keep the attached upper lash geometry and adjust its width to the drawing. Do not deduce a hidden contour from the visible colour boundary alone.

| Feature | Measure on the current target | Independent control or check |
|---|---|---|
| Eye opening | Inner and outer corners, their signed height difference, peak locations, upper and lower arcs, visible white | Draw the opening without lashes. Preserve corner tilt when adjusting the arcs |
| Lash and lid edge | Band thickness along the arc, taper, continuation past the corner, attachment to the lid | Show the band alone, then restore the lid. Check the side profile and partial closure |
| Brow | Head, peak or change of slope, tail, thickness along the path, clearance from the upper lid | Compare the centreline and both edges. Preserve asymmetry independently of brow movement |
| Iris | Centre, full boundary where known, axes, rotation, coverage by each lid | Fit the unoccluded shape separately from the visible area. Recheck with the gaze rotated |
| Pupil | Position relative to iris, contour, orientation, scale in each direction | Keep separable from iris size and highlight. Fit an ellipse only if appropriate |
| Highlights | Attachment to surface, view or light as supported by the art | Rotate the eye and camera independently. A highlight edge should not define the pupil |

When hair crosses an anime eye or eyebrow, mark where each visible line enters the lock, how much of it remains visible and where it ends. Check the brow tail and outer eye corner under the side locks as well as the central fringe. Apply HAIR-4 wherever the drawing shows the feature through hair. Preserve the approved eye shape, brow position and gaze.

Use the inner-to-outer corner line as a local horizontal axis, with length as the unit. Keep its tilt in the face frame as a separate measure. Compare lids and brow at corresponding positions along this axis. At a near-profile angle where this basis collapses, use the head frame and side reference. Record uncertain hidden estimates. Avoid mirroring illumination or expression just because the base mesh is mirrored.

Judge the assembled eye at portrait scale first. At close range inspect both eyes in front, oblique and profile views. If expression controls exist, test partial and full closure, gaze extremes and supported combinations. Keep the intended occlusion, including any designed coverage by hair. Fix the occluding layer before shrinking a correct iris. Recheck the open state after blink edits.

## KEY-0 Keep related layers together

Use KEY-1 when changing an opening, the underlying volume or the neighbouring loops.

Record the attachment of every moving detail before moving a feature. Use a shared surface coordinate, common control or a stable binding to the supporting surface. Equal slider values alone do not guarantee that different layers meet. Compare the opening, rim, painted edge and interior together in neutral, intermediate and extreme states. See SHD-0 for the colour field and QA-6 for checks. Model only the internal parts and controls needed for the current asset.

For an opening that closes, pair upper and lower rim points by position along the opening. Keep shared endpoints stable. Design the contact curve in section and move the inner rows with the visible rim, preserving clearance behind it. Inspect both walls during partial closure. Linear interpolation can produce an overlap halfway between two valid shapes. Correct the affected rows locally or use a corrective shape. Verify combinations for intended contact.

## KEY-1 Carry a feature edit through its surrounding topology

Apply the contour and spacing check in MESH-1 beyond the immediate rim. Follow the upper and lower eyelid arcs through both eye corners, then examine the transition from the inner corner to the nasal bridge and from the lower lid into the cheek. Trace the lip arcs through the corners into the cheek and chin. Keep the narrow bridge, rounded cheek and lip profile where the design calls for them. Inspect these paths in both directions with surrounding layers hidden. A change at one corner can put a kink several rows away.

1. Keep the approved silhouette and cross sections as references. Mark the aperture rims, corners, surrounding loops, nearby poles, interior walls, attached strokes and protected regions. Decide which constraints describe volume, which describe contact and which only improve spacing. Preserve volume and identity first.
2. Establish the motion shown by the drawings. Compare the position and radius of the chin, the angle of the jaw and the shape of the mouth relative to a stable upper face. If the aperture changes with a stable jaw, hold the lower outline and reshape the lip arcs and interior. If the jaw rotates or translates, fit that motion first and add lip motion relative to it. With ambiguous evidence, keep aperture and jaw motion independently adjustable. Apply the same reasoning to brow and eyelid motion.
3. Pair upper and lower rim positions by their location along the opening. Design the contact as a smooth three-dimensional curve, with the correct visible length and height in both front and side views. Avoid moving just the centre point. Distribute an intended corner turn across its supporting rows. Preserve finite clearance between nearby inner walls, including at the last interval before a shared corner.
4. Propagate the displacement across the surface using connected loop distance and local edge length. Fade smoothly to zero at a protected region. In a dense patch an optional solve minimises the change in curvature of the displacement field with the feature and outer boundary constrained. Prevent transfer across the air gap to a neighbouring sheet, the opposite lid, a separate lip or a nearby lock. Reapply a strict region mask after smoothing.
5. Check both row directions. At an ordinary quad vertex compare the tangents and spacing of opposite edges. Near poles inspect the full fan. Redistribute neighbouring vertices in the local tangent plane and restore the fitted surface after each short pass. Keep the same vertex correspondence across states. Avoid independently relaxing each expression into a different parameterisation.
6. Rebind the contour, pigment and nearby detail to the corrected surface. Inspect the exposed thickness and depth of the rim. For an opening that reveals internal parts, compare frontal, oblique and grazing views through the full movement. Test that the visible layer connects to its attachment and that no interior end becomes an isolated sliver.
7. Evaluate endpoints and intermediate values on the actual deformed mesh. Test relevant combinations, including any later smoothing and skinning. Check corner orientation, close inner walls, non-adjacent face intersections, gaps, moving highlights and protected silhouette drift. Sample more closely near contact. Include a low-resolution control view and the final surface. State the sampled range. Passing discrete samples does not prove continuous clearance.

For visible teeth, fit a dental arch in plan and in section. Use a matched expression and register views on the upper face. Measure how far the central cutting edge sits behind the inner upper lip along the head's forward axis. Follow the arch through the lateral teeth to the corners, using the reference for the amount of taper, overlap and exposure. Adjust the crown and root separately when the cutting edge is well placed but the hidden portion crosses the mouth lining. Preserve the approved lip and chin contours.

Inspect both profiles, front, oblique and slightly lower views. Check how much of the near and far teeth is visible, including any negative space at the corners and the value of the inner surfaces. Sweep the opening through intermediate poses. Test teeth against both lip surfaces, attached lines and the mouth lining, and check neighbouring pieces for unintended contacts. Refine sampling around the shortest clearances. Keep the upper arch stable relative to the upper face unless the expression design calls for a stylised correction. Record the views and pose range checked.

When the mouth opens far enough to reveal its sides, check the plan, profile and transverse sections of both arches. Distinguish a row that curves back from separate teeth seen end-on. Follow the design through the premolars and molars when these are needed. Vary widths, cutting edges, cusp relief and contact heights by role. Keep a smooth inner and outer sweep. A continuous root strip can join neighbouring crowns if they move together. Keep the upper and lower rows separate.

Fit the visible part first. If a cut end or the farthest crown appears past the cheek, first adjust the posterior length, turn and cross section of the teeth. Seat the ends in a region already concealed by the surrounding tissue, with clearance for the tongue. Check that the change preserves the front projection, the intended bite and a believable plan view. Record intended root seating or hidden attachment zones separately from intersections in exposed areas.

For an occlusion check, assign contrasting temporary IDs to both distal ends and their final connecting faces. Confirm they are selectable and visible on the isolated arches. Restore all surfaces that normally block the view, disable transparency on the test pieces and render a sweep from both sides, above and below, including intermediate expressions. Inspect any exposed ID in context, distinguish it from a nearer tooth, and confirm that the end stays hidden wherever the design calls for it. Repeat after subdivision and export.

## HAIR-0 Plan the target hairstyle

### Confirm the hair method

Before building or replacing hair geometry, check whether the user has already selected a method for this character. If the choice is missing, ask in the user's language.

> Would you like hair built as a mesh with physical thickness or as hair cards?

Wait for the answer before creating hair geometry. Continue independent work in the meantime. Record the choice and use it for all locks unless the user requests a mix. Do not infer the method from a reference image or the polygon budget.

Use HAIR-1 for analysing examples and HAIR-2 for constructing the selected geometry. Use HAIR-3 during blockout, after subdivision and at delivery. For anime eyes and eyebrows beneath the fringe or side locks, follow HAIR-4.

First determine whether the design contains separate volumes, branching surfaces or continuous masses with surface markings. Independent pieces starting at the same point do not create a shared parent.

### Map flow and ownership

1. Sketch the occupied envelope, intended openings, visible scalp and hidden support in the available views. Locate the root **region** from observed flow. A parting can be a path, a patch, multiple sources or absent. A tie may redirect the flow. Leave hidden roots provisional. A clean boundary in the drawing alone does not establish an accessory, an opening or a raised root.
2. Use front, side and back as viewing regions. Follow each major mass across those views and give it one identifier. A mass crossing a view boundary keeps its identity. Preserve the actual style if a region is empty or one continuous surface spans several regions.
3. Establish the major silhouettes before adding small strands. Track root footprint, the two borders, neighbouring surfaces, front-to-back order, turns and end shape. Record a split only where a continuous volume divides. Retain joined or blunt ends where supported.
4. For dense coverage, fit a backing surface or another opaque layer inside the envelope before detailing. Extend around the crown, ears, nape and underside only where needed. Preserve intentional exposure. Use the hair material or an appropriate underlayer. Test with ornaments hidden. If backing clips the outer surface, refit it in section instead of globally inflating it.
5. Run the coverage check in HAIR-3 before adding fine strands, ink or highlights. Repair unintended exposure in the support or the main mass first.

### Fit the attachment and the outer silhouette separately

With loose hair hidden, trace the supporting head surface. In each critical section mark the attachment, the last point of support, the visible outer contour and the first free span. These positions can differ. An elevated outer contour can have a fully seated root. Choose clearance from the style, local thickness and movement. A single offset around the head can create a hollow rim.

| Region or role | Place the supporting geometry | Preserve during the fit |
|---|---|---|
| Root or parting | Seat the root band on its owner or tuck its hidden edge beneath the neighbouring layer. Continue opaque coverage only where skin should be hidden | The designed part, visible scalp and lift |
| Crown and back | Fit an inner surface along the changing skull sections. Shape the outer volume independently. Turn the concealed margin inward where the shell ends | Skull volume and the flow across the back |
| Temple and ear | Fit the attachment on the head side of the ear. Shape the free lock in its own depth layer | Visible rim, intended ear exposure and the lock's fall |
| Nape | Trace the hairline along the skull and neck. Seat short locks before letting their tips lift. Vary lengths and spacing where the outline changes | The local hairline, intended taper and neck clearance |
| Fringe, loose ends and flyaways | Cover the start beneath its parent where required. Vary separation gradually from the release point | Air between locks, face clearance and the openings in the drawing |

Use only the rows supported by the current design. To close a hollow border, hold the visible curve, continue the sheet inward through a short turn and end it under the intended support. Check the full span between control points. Confine any deliberate intersection to that concealed margin and avoid coincident faces. If the turn would pierce a visible surface, redirect the edge or fit a separate underlayer. Keep a designed opening clear.

### Seat hair around a raised ear

1. Hide the hair. Trace the curve where the ear joins the head, the highest point of the free rim and its furthest outward projection. Inspect the profile, a view from behind and a section across the upper attachment. An ear can project above and away from its root.
2. When hair passes above or behind that ear, place the hidden hairline close to the attachment on the skull. The upper rim can overlap the hair in profile. Offsetting the hairline from the highest point of the rim can leave an unintended strip of skin. Restrict surface fitting to the intended skull patch so the nearest point cannot jump onto the ear.
3. Follow the hairline from the temple around the ear to the nape where it continues. Check which surface is in front in successive sections. A side lock passing in front of the ear has its own path. Check the coverage behind it independently. Preserve deliberately visible skin, shaved areas and any intended partial or full concealment of the ear.
4. Hide unrelated locks and ornaments. Inspect above the rim, along the crease behind it and upward from the neck on each side. Restore the full style. Correct the hidden margin first if the outer contour is already right. Preserve the size, angle and projection of the ear.

### Follow the pull and release of gathered hair

Apply this only where the reference shows gathering. Locate the gathering region in more than one view when possible. Trace broad paths over the skull from each root region towards the gathering band. Maintain their order, vary spacing with compression and keep the flatter, tensioned areas close to their support. Preserve slack, raised arcs or changes of direction where visible.

Compare cross sections immediately before, within and after the gather with the fastener hidden. Compress the incoming mass over a finite width. Preserve its continuity through the band. Establish the outgoing mass, bends and taper before dividing locks. Let the major ridges, smaller strands, UV direction and highlights follow the same pull. Use shallow relief or paint for internal flow where the mass stays joined. Inspect the back, top and underside for a floating join, a sudden loss of volume or a fan of evenly repeated grooves.

### Pick topology from evidence

| Observation | Construction | Test |
|---|---|---|
| Two edges with distinct roots or one passing in front of the other | Separate volumes or layers ordered in depth | Rotate through the crossing. Each contour continues on the correct surface |
| One body widens and separates partway along its length | One upstream surface, a junction, then independent downstream sections | A cut before the junction shows one body. A cut after it shows the observed branches |
| A line dies inside the mass without separation | Shallow relief, surface direction or paint according to the material | Hide colour and ink. The large silhouette remains intact |
| Evidence is insufficient | Preserve the simplest supported envelope and editable guides | Do not add a split or force a merge solely to match a sample |

For a true fork, block the combined parent up to the observed fork. Draw the outer edges continuously through the junction. Open a notch between the outgoing sections and carry the inner edges down from a supported junction whose sharpness matches the design. Connect front, back and side faces into a continuous saddle. Route extra loops away from the contour. Share vertices across the junction, keep the inner walls distinct and avoid duplicate internal caps or coincident tubes. For a solid, verify manifold edges, consistent winding and no internal faces. For cards, verify continuity and alpha coverage at target distance. Blend the parent deformation into the branches without a weight jump. Inspect sections normal to the local flow, before and after subdivision. Reapply only where another division is observed.

### Fit curves and layer order

- Associate samples on both borders by distance along the path. Keep the fewest guides that reproduce supported turns. Start from a centreline with a width, thickness and roll profile. Carry its section frame by minimal rotation along the tangent. Rebuild from the borders if a centreline approximation erases asymmetry.
- Inspect the centre and both edges in projection. If only one edge wiggles, check width or roll. If all three wobble, check control spacing and tangents. If the cage is clean but the final surface kinks, check junction topology, subdivision and normals. Keep deliberate waves and flat cuts. Smooth accidental short reversals locally with landmarks held fixed.
- Overlap **in a camera projection** can cover a seam. Test the final surfaces separately for physical penetration, coincident faces, outline collisions and a depth order that flips under rotation. Where coverage is missing, adjust a hidden layer or reshape a border. Do not hide a crossing with a darker line or fill a designed opening.
- Colour each mass separately for QA. For each suspected passage, inspect a section and the view just before, at and just after it. Check the roots, back, underside and contacts with skin, clothing and gear in the intended pose range. See QA-6.

Optional planning row for a disputed mass

~~~text
id | supporting patch | hidden margin | release | borders and neighbours | flow | parent if any | split evidence and location | end | coverage test
~~~

## HAIR-1 Read a reference mesh without copying its construction

Study only authorised inputs in a local, read-only session. Keep identifiers and raw observations out of reusable guidance. Teach a transferable decision, the conditions where it works and a way to falsify it. Build new guides, geometry and artwork from the current brief.

1. Isolate likely hair surfaces. Confirm by attachment, coverage, flow and position. A shared material or a common texture does not establish the identity of a part. Separate scalp support, visible locks, painted highlights, outline shells and accessories.
2. Inspect the original connectivity first. In a separate diagnostic view, group nearby positions with a tolerance much smaller than the smallest intentional gap. Compare positions, winding, UVs, normals, skin weights, surface flags and material assignment before treating an apparent boundary as structural.
3. Identify duplicate face coverage, split normals, UV seams, paired front and back faces and other render passes. Coincident layers may be alternate appearances. An island count can greatly overestimate the number of locks. Never globally weld the source or infer a hairstyle from raw triangle counts.
4. Trace a representative surface from root to end in wireframe and solid views. Slice perpendicular to its local flow before a turn, at the bend, after it, and on either side of a suspected branch. A single boundary-to-boundary path suggests an open card. A returning cross section enclosing area indicates thickness. A local opening at the root does not make a whole shell a card.
5. Check behaviour from the back and at grazing angles with the intended culling and opacity settings. Double-sided shading alone does not establish thickness. Check whether a notch comes from geometry, alpha coverage, paint or the gap between two surfaces. Record only the general test and its implication.

## HAIR-2 Construct the selected hair geometry

Follow the choice recorded in HAIR-0. If it is missing, ask the user before proceeding. For both methods, fit the root, flow and outer silhouette first. Add a scalp backing where the design needs dense coverage.

- **Mesh with physical thickness.** Use the border layout below for the outer surface. Add an inner surface and join the sides to form closed cross sections. Taper the thickness towards the tips. Carry the volume through forks. Inspect the underside, winding and intersections in tight bends.
- **Hair cards.** Keep the curved sheets open and thin. Shape their borders and use texture opacity where needed for fine strands. Check edge-on views, backface visibility, layer order and coverage at the intended viewing distance.

### Lay out the surface from two borders

1. Mark the root band, turn landmarks, changes of overlap, branch points and endpoints. Set the neighbouring depth order in a transverse section. Start beneath the appropriate parent or parting. Leave a real gap only if the target calls for one. Carry the support surface behind an elevated root. Keep the support below the outer layer even between stations.
2. Draw left and right boundaries in space. Pair corresponding landmarks first. Within each span reparameterise the two edges by normalised arc distance. Check that adjacent cross lines do not cross. At a tight inner bend, slide the paired stations or reduce the offset locally. Independent uniform sampling of unequal borders can make a twisted sheet.
3. At station s take borders L and R, centre C and tangent T. Project R−L onto the plane normal to T, normalise it as W and choose a consistent outward normal N. Carry W between stations by the smallest rotation mapping one tangent to the next. Correct roll gradually toward the observed borders. If two tangents nearly oppose, insert a station. A fixed world up vector can flip at a vertical tangent.
4. For lateral coordinate u from zero to one, use P(s,u) = (1−u)L(s) + uR(s) + H(s,u)N(s). Set H to zero at both edges. A shallow arch gives soft volume. To form a blade-like fold place an interior rail off centre and join it to the two borders with unequal slopes. Blend the height and ridge position along s. Vary which side is broad and which becomes a thin bevel according to the light and silhouette. Never smooth all profiles into cylinders.
5. Connect matching intervals between consecutive rows in a consistent winding. Check each quad in both possible triangulations for inversion, excessive twist or a near-zero corner. Keep the visible sides smooth along the flow. A deliberate ridge can use concentrated crosswise curvature or split normals. A normal break changes a highlight but cannot change the silhouette.
6. Assign UV length by distance along the lock and UV width by the cross section. Maintain direction through curls and forks. Give colour, shadow, highlights and edge accents the same flow. Maintain padding across seams. Confirm the effect at the actual texture filtering and viewing distance.

Where an independent lock emerges from another surface, restrict colour transfer to the intended parent patch. Sample its local coordinates on a reliable triangle using barycentric weights. Blend only through the emergence interval, then restore the lock's own flow. Preserve the deliberate shadow at a separation. Check the junction geometry with paint and outlines disabled before adjusting colour.

### Make selected edges sharp while preserving flow

- Treat tangent continuity along the length and sharpness across the width as separate controls. To sharpen a ridge, move its adjacent longitudinal rails closer or increase the slope difference. Keep their paths smooth through the bend. To soften a ridge, decrease the slope change. Do not add an elbow to the centreline to imitate a sharp edge.
- Apply the two-direction check in MESH-1 to the lock. Trace interior rails alongside both borders. A clean outer edge can hide a wandering ridge. Reposition stations along the bend if transverse rows fan out abruptly or twist before the intended split. Check the moving highlight as well as the outline.
- At an observed pointed end, let one edge arrive sooner and let the other carry the motion into the tip. Reduce width and section height independently. Offset the endpoint toward the continuing edge. Inspect the negative shape against the next lock. Alternate end lengths and angles only where supported.
- With an all-quad constraint, finish with a short, finite-width edge below the target screen tolerance or redirect the rails into a quad patch. For a solid, plan an even boundary and a quad cap. Keep distinct corners, nonzero projected area in the local surface plane and stable winding. Never stack every vertex in a row at a single point. Inspect the evaluated silhouette. A global smoothing pass can turn a sharp tip into a bead.
- For a true fork in an open sheet, allocate the columns to the two children before the junction. Use a single connected row up to the split. The two new inner borders share the last junction vertex and diverge from the next row. Continue the outside borders uninterrupted. Blend section height toward the junction, adjust the first opening for clearance and prevent a pinched or folded saddle. Keep root UV and weight continuity. A crossing of independent sheets needs depth separation instead.
- Reserve flyaways for silhouette breaks and distinct trajectories. Bury the start under its owner. Check the exit in side view. Remove a strand that produces a tiny repeated hook, a near-tangent border or a visible floating beginning without supporting evidence.

## HAIR-3 Check hair geometry and repair the earliest fault

### Check the supported regions before detailing

Compare the large masses first, then the fitted control mesh, the evaluated surface and any further corrections. Reopen the requested export and repeat the worst views. Use the same cameras and the same definitions of protected skin and intended openings. When the cage is only a control surface, use its deviations to guide the fit. Judge each delivered stage against its intended use.

1. **Mark the regions.** Assign temporary IDs to skin that should stay covered, visible skin including the ear, the backing, its hidden margin and each major lock. Mark allowed openings on the model. Hide the cover once to confirm the protected IDs are detectable. Where underlying skin is omitted, use a temporary coloured surface just inside the intended cover. Exclude this test surface from delivery. An empty test region cannot pass.
2. **Inspect the contact.** Slice perpendicular to the attachment curve and on both sides of tight turns. Check vertices and intermediate points. For a tucked margin, pair each point `p` with its projection `q` on the intended support patch. Let `n` be the outward unit vector perpendicular to that patch at `q`. The local offset `dot(p − q, n)` is positive outside. Inspect the least covered interval. At folds or open boundaries verify the side in section. For free spans check clearance along the path. Distance alone cannot prove coverage.
3. **Test visibility.** Restore the intended covering layers. Hide unrelated occluders. Disable outlines, lighting and transparency for a geometric pass. Inspect the front, both profiles, both rear diagonals, back, crown and low views up the neck. Sweep past each ear at several elevations. Repeat with the full assembly, the actual alpha masks, face culling, outlines and final lighting.
4. **Resolve suspicious views.** Locate the exposure and its neighbours. Recheck the same angle and nearby angles at higher sampling. Compare a section, depth and the rendered material. If only the material pass fails, inspect the opacity mask, filtering, sorting and back faces. After a repair repeat the failing view and its neighbours on both sides.

### Automate the angle sweep when available

Use the same view and pose definitions as the visual check. Frame the entire area under test, then add close views at grazing angles. For a full turn, sample azimuth around the head at multiple elevations, including views from directly above and below. Refine near silhouette changes, narrow gaps and changes in the nearest visible surface. Pick intervals and resolution for the smallest fault that matters at delivery size.

~~~text
for each relevant stage and supported pose
    transfer region IDs through the verified surface correspondence
    confirm each protected region is present and detectable with the cover hidden
    restore all layers responsible for coverage
    for each sampled camera
        read the nearest visible face ID, facing and depth at each sample
        flag protected skin, hidden ends or a prohibited inner face visible through the cover
        retain the camera, region, affected area and largest connected patch
    revisit flagged and near-contact views with finer angles and denser samples
    compare the assembled material at the same cameras
~~~

Use unfiltered IDs and keep the two sides distinguishable even for double-sided cards. For an isolated pixel, tighten the crop at the same projection and test a small grid of rays through the original footprint against the evaluated triangles. Compare the nearest hit in depth, including occluders. Treat an ambiguous edge hit as unresolved until the section or a repeat render explains it. Test filtered transparency separately. A view can show the correct outer surface while a hidden edge still floats.

Pass when the attachment stays seated, intended openings remain readable and no unintended exposure, crossing or unresolved candidate remains in the tested range. State the stages, angles, materials and poses sampled and any untested conditions.

### Locate the fault and repair it locally

| Symptom | Isolate and inspect | Repair and retest |
|---|---|---|
| Skin strip above or behind an ear | Compare the root curve, free rim and concealed hair edge with side locks hidden | Move the hidden edge towards the skull attachment. Recheck the rim and any intended strip of visible skin |
| The underside opens behind the head | Inspect the return, its edge interiors and the transition into the neck from below | Refit the local return or extend the backing under the release. Preserve free tips |
| The attachment opens only after subdivision | Compare corresponding sections before and after smoothing | Move the supporting cage rows to compensate for shrinkage. Recheck the boundary rule and contact before adding rows |
| A gathered section floats or looks inflated | Hide the fastener and trace the incoming paths into the outgoing mass | Restore the support, compression and continuous direction before refining surface marks |
| Rope-like locks | Compare front, grazing and end sections with material disabled | Flatten the section, bias the ridge and lower edge thickness. Preserve volume only where the profile needs it |
| Border ripples through a smooth bend | Plot centre, both borders, section width and roll at equal arc intervals | Remove a control reversal, repair station pairing or change one width profile. Recheck all three paths |
| A dark slit moves across the crown | Show the underlying layer in a contrasting colour and orbit with outlines off | Restore the local cover or move the offending edge into its intended depth layer. Retain intentional lift |
| An edge vanishes or becomes a dark double line | Inspect winding, culling, duplicate layers and outline thickness from both sides | Correct winding or use the intended two-sided material. Restrict outlines at internal seams. Recheck the export |
| A fork looks pasted on | Hide neighbouring locks and inspect sections before and after the split | Share the parent row for a true branch. For a free overlap, separate the depth and bury the start |
| Tip melts or flickers | Inspect base and evaluated meshes, minimum local area, UV filtering and outline width | Support the chosen edge, enlarge a collapsing last interval or taper the outline. Check at display size |
| Highlight zigzags while silhouette stays clean | Inspect longitudinal UV direction and normals across the seam | Align UV rows, smooth only intended neighbours and retain the selected crease |
| Two cards exchange order during a turn | Track both material IDs in a short angle sweep and test non-adjacent triangles in space | Repair the failing interval in depth. Check the next neighbour after the edit and repeat in relevant poses |

### Check relative movement when supported

Bind the seated region to its support. Blend into free motion beyond the release, keeping the shared parent influence through a fork. At a gather, keep the incoming and outgoing sections attached through the fastening region. Place controls along meaningful bends. Check a turn, nod, tilt and relevant combinations on both sides, including intermediate poses and any lag behind the head. Inspect ears, nape, shoulders and clothing at the closest approach. For motion-only failures, compare the relative displacement and weights of the two surfaces before changing the rest shape. A camera orbit only tests the current pose.

## HAIR-4 Show anime eyes and eyebrows through overlapping hair

**Anime convention.** When the reference shows an eyebrow or eye through a covering lock, make the overlapping part of the hair semi-transparent with a local opacity gradient. Check the central fringe, side locks at the temples and short strands crossing the outer eye corners. If only the eyebrow shows through, preserve the coverage of the eye.

### Fit the overlap before adjusting opacity

1. With the hair hidden, check the brows, lids, lashes, irises and gaze against EYE-0. For each side and available view, identify which lines stay clear, fade or disappear under the hair.
2. Restore the hair at full opacity. Follow the parting and fit the two borders and depth of each lock to the drawing. Let the lock cover the intended part of the eye or brow in projection while keeping physical clearance. Preserve the eye and brow geometry. Avoid cutting a window in the hair, sweeping it aside or pulling facial features forward to restore visibility.
3. Preserve real gaps between locks and deliberate opaque coverage. If the art explicitly uses a crisp line drawn over solid hair, bind that line to the moving feature and limit it to the intended overlap. Avoid duplicating it in the transparency pass.

### Shape the gradient on the hair

1. Anchor the mask to the undeformed hair surface using UVs or interpolated surface coordinates. Carry the same coordinates through subdivision, deformation and any shared branch. Restrict the mask along the strand, across its width and to the front layers that actually cover the feature.
2. Increase transmission smoothly over the indicated brow or eye region. Return to solid hair towards the roots, outer silhouette and cheek where the drawing restores coverage. Keep the scalp backing opaque. Preserve the hair colour, edge and tip against the face and background. Give the fringe and side locks independent strength controls when their coverage differs.
3. Use a normalised transmission mask with black for opaque hair and white for maximum visibility. Read it as linear data. For a simple opacity material, use `T = clamp(mask × strength, 0, 1)` and `opacity = 1 − T`.
4. If the drawing shows strong lines through coloured hair, allow more transmission over brows and lashes than over skin. Obtain the visible features from the current camera with only the relevant locks hidden. The hair mask follows the strand while the feature mask follows the moving face. Keep facial linework off the hair texture. Respect eyelid and head depth so the iris cannot show through a closed lid or the far eye through the face in profile.
5. Resolve depth before blending. Independent translucent layers multiply their transmissions. If several cards represent one drawn lock, apply the effect once using the nearest visible hair surface and the view behind that group. Preserve occlusion by other solid objects. Soften the effect at grazing angles if the silhouette washes out.

### Verify the result

Compare the bare face, opaque hair and final gradient under one camera. If the opaque overlap is wrong, adjust the card first. If only the visibility is wrong, adjust the mask. Test zero, intended and stronger settings. Check each side from the front, at about 45 degrees and in profile, including the moment a strand crosses the eye. Test a blink, a raised brow and a gaze change where supported. A closed lid must hide the iris.

Check light and dark backgrounds, outlines, back faces, sorting, shadows and edge sampling in the delivery renderer. Look for doubled brows, detached lashes, flicker, pale tips and unintended scalp exposure. Reopen the requested export and repeat the critical view. If the format drops the effect, identify which mask and material settings must be restored.

## OUT-0 Identify layers and attachments

Start from the refined face and body in REF-4. Use OUT-1 for panel construction and OUT-2 for user approval, covered skin and openings.

Trace garment borders, seams, trim, drawn graphics, openings and attachments using REF-3. Identify closures and supports before adding loose pieces. Infer hidden continuation from the pattern and pose. Keep optional details absent when unsupported.

Use a separate surface where a visible silhouette, meaningful thickness, depth change or relative movement requires it. For an attached mark, bind to the supporting panel. Test layer order at rest and in intended motion, especially under deformation and at trim ends. Check both the visual gap and actual intersections. Revisit any approved skin masks, rig weights, materials and export groups affected by the change.

## OUT-1 Plan the cut and fit before adding detail

1. Identify how the garment is put on, where it closes, which sections carry its weight and which move freely. Trace layers from the body outward in each view. Sketch the pattern pieces, the common edges, the order of overlaps and the exposed lining. Account for gravity, fabric thickness, stretch direction and the support under a fold. Preserve intentional asymmetry. Where the garment is unfamiliar, derive the construction from the available evidence.
2. Establish the clothed silhouette on the fitted body or a proxy that preserves its contours. Compare front, side, back and oblique sections around the shoulders, rib cage, waist, pelvis and moving joints as relevant. Distinguish body volume from ease, compression, padding and hanging cloth. Give the front and back independent depth profiles. Check the silhouette with all skin enabled before adding trims.
3. Follow the construction of the garment. Match seam endpoints and useful intermediate notches on the two pieces. Compare distance along the stitch lines on the smoothed surface. Distribute a deliberate difference in length through easing, gathering or shaping where it belongs. Align cross rows through the bend. Sew a continuous join with shared vertices where possible. Sample a sleeve cap and its armhole as a paired boundary, preserving the front and rear orientation. Check the inside of the joint after posing.
4. Use a shaping seam or dart to remove excess volume. Preserve the intended contour across the join. A crease, panel boundary, stitch line, binding and printed stripe can require different treatments. Carry real silhouette changes in geometry. Bind shallow grooves, thread and embroidery to the owning surface. Vary relief with scale and material. Avoid a separate floating strip for every drawn line.
5. Turn exposed edges inward as needed to form a hem or facing. Check the profile and underside. Continue the lining behind a vent or rolled edge only as far as it can be seen or is needed for motion. Generate close-fitting bands from sections of the finished support. Register attached hardware and its weights to the same region. Check both the cut line and the fasteners when the underlying form changes.
6. Mark real panel boundaries for editing and texture continuity. Place chart cuts on existing joins where possible. Check orientation, distortion, seam allowance for texture filtering and matching width after subdivision. Preserve the main fabric direction through the panel. A UV layout made for texturing is not a tested sewing pattern.

### Verify the garment structure before detailing

Record the garment type, fitted and loose areas, openings, panel joins, thickness, lining and layer order from the available views. Mark inferred continuations. Make a plain shell over the complete body. Hide belts, decorations and outlines. Trace each intended opening on the shell, then inspect the inside, underside and silhouette. Resolve a mismatch here before adding seams, trim or a skin mask.

- For close fits, start with a copy of the approved body patch or conform a panel to its local sections. Preserve the original body. Cut along continuous borders, offset along the surface and adjust for fabric ease. Smooth the offset without shrinking joint clearance. Check between vertices for intersections after subdivision. Give loose panels their own hanging shape.
- For short denim shorts, follow the pelvis into two short leg tubes. Join the front and back through a continuous crotch panel and inner seams. With closures fastened, trace one waistband and two independent leg openings on the assembled shell before adding thickness. Verify fabric between the legs from below, then compare each hem height and rise against the front and back views. A central stitch on a single skirt tube fails this check.
- For fingerless gloves, follow each finger separately where shown. Trace the wrist and each exposed digit opening, including the thumb. Bind the cut edges, keep the webs clear and compare with the bare hand under the same cameras. Preserve intentional shared openings in other glove designs.
- At fitted hems and cuffs, turn the outer edge inward and extend a facing behind the visible contact line. Keep intact skin under the turn. Check the full perimeter at grazing angles. Preserve intended air space and visible lining in loose clothing.

## OUT-2 Ask before hiding covered skin

Fit each outfit with the complete body enabled. Identify skin that stays fully covered by opaque fabric in the required views and poses. Exclude openings, sheer panels and uncertain regions. If there are candidates and the user has not already decided, list them and ask in the user's language.

> Would you like me to hide the skin fully covered by this outfit? You can keep it all, hide all the listed areas or choose specific areas.

Keep skin enabled if the user declines or has not answered. Continue other work. A request to fit clothing alone gives no permission to hide or delete skin.

- For approved regions, use a reversible mask linked to that outfit. Preserve the complete body mesh. Restore visibility when the garment is removed or changed. If the export cannot retain the mask, explain the limitation and keep the skin intact unless the user explicitly chooses another export method.
- Leave a strip of visible skin extending under each opening. Size it for sliding, stretch, smoothing and oblique sight lines. End the mask on a stable loop inside the covered area. Check its boundary after subdivision.
- At a fitted opening match the local cross sections, provide a return or underlap, and carry compatible weights across the interface. At a loose opening preserve the designed space and block views into an unfinished interior with a real inner layer. Inspect the edges of every layer, including the back, underside and corners. Verify that closures never pierce the visible outer face.
- Test after modifiers and skinning. Mark hidden boundary loops in a contrasting colour. Hide unrelated occluders. Sample vertices, edge interiors and nearby surface points. Check lines of sight from front, profile, rear, diagonals, above and below, including intermediate poses. A ray leaving an internal edge unobstructed indicates a view to inspect. Confirm with rendered depth and material views. Test for penetration and reversed corners separately.
- Fix visibility in the order of the cause. Repair a missing panel or loose attachment first. Then adjust the overlap, facing or panel shape. Correct incompatible weight falloff when the defect occurs only in motion. If the opening must reveal more anatomy, reduce the mask to expose the necessary rows. Repeat the same camera and pose checks after each change. State the tested range and remaining limits.

### Test every masked boundary from multiple angles

Run an automated visibility check for every approved skin cut on the evaluated model and again on the reopened delivery mesh. Repeat after changing the fit, pose, mask, subdivision or export settings. Test the intended static pose and any required motion extremes and intermediate poses.

1. Compare the intact and masked surfaces. Label edges newly exposed by the mask and retain their garment and region IDs. Exclude natural openings and account for duplicate vertices at export seams. Recover correspondence by surface position if indices change. Verify the expected regions and loop counts first. Missing samples for an expected cut invalidate the test.
2. Keep the body and actual covering panels visible. Disable outlines, hair, unrelated props and other accidental cover. Sample each boundary vertex and five interior points per edge at fractions 0.06, 0.25, 0.50, 0.75 and 0.94. Include the adjacent visible skin strip in the image check.
3. For a freely rotating viewer, start with 24 azimuths spaced 15 degrees apart and 13 elevations (11 from −75 to +75 degrees in 15 degree steps and two near-pole views at −88 and +88 degrees), giving 312 directions in total. Include the reported camera and nearby offsets. Refine near narrow gaps and grazing views.
4. Cast towards each view with a small scale-aware offset to avoid hitting the source edge. Respect material opacity and backface settings. Flag any clear path to the camera. Confirm suspected leaks with depth and contrasting boundary IDs, then inspect the final material. Check separately for crossed surfaces, reversed faces, missing lining and flicker.
5. Require zero visible cut edges, zero unintended holes or penetrations and all designed openings intact at tested views. Repair the panel or facing, restore more skin near the opening or correct shared weights. Never enlarge a mask to hide a fit error. Rerun the failed and neighbouring views and the full sweep. If a cut cannot stay hidden, restore that skin and retest.

Run a separate triangle intersection test on the evaluated skin, garment panels and neighbouring layers. Exclude shared edges and intended seam contacts. Inspect flagged pairs in section. Check the normals and local clearance along each hem after subdivision. A successful visibility test alone cannot establish clearance.

### Check a fitted opening through motion

- Treat an outer edge, the rolled turn and the end of its facing as distinct rows. Keep the sewn base attached to the garment. Let the turned edge and inner margin share part of the motion of the adjacent body. Ease this change along the seam and across the rows. Preserve hardware and closures that should remain relatively stationary. Use the actual construction to decide where the transition belongs.
- Inspect combined rotation, tilt and flexion in both directions. At each pose measure the cover at the hidden margin and the change of edge length along the facing. Where the inner margin is intended to sit inside the adjacent surface, measure signed distance along the local outward direction. Restrict the nearest-point search to that region. Test both vertices and points between them. For an opening with air space, inspect the intended clearance and what can be seen beyond it.
- Compare equally valid weight variants by their least remaining coverage, peak stretch and compression, and stability of the visible seam. Verify in the target evaluator. A nearest-surface distance alone cannot prove that an interior is hidden. Repeat the sight-line check from grazing views and inspect the rendered fold.

## SHD-0 Finish the model and shade its materials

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

### Bind marks to their source

Classify each mark with REF-3. Local pigment follows the deforming surface. A drawn outline can follow the boundary or silhouette. A highlight or cast shadow may depend on light or view. Give each mark one owner and specify whether its offset and width are measured on the surface or in screen pixels.

### A moving boundary with colour

Use this when a band of colour follows a contour. If the line follows an edge but its tint is painted at an independent location, editing the shape may leave a detached coloured patch.

1. Define the supporting edge once. Use consistent orientation and landmarks, including endpoints or corners. Record the side of each adjacent surface. For lips keep upper and lower routes distinct, even in the closed pose.
2. On the rest surface assign each affected point a position `s` along its own edge and signed distance `d` across the surface. Use connected edge loops, surface paths or a UV strip aligned with the boundary. Keep the mapping on the same sheet. A nearest point in space can jump to the opposite lip or lid.
3. Define each paint band's centre offset `o(s)`, width `w(s)` and strength `a(s)` from the target. A possible soft band uses `a(s) * exp(-0.5 * ((d-o(s))/w(s))**2)` for positive width. Taper, clip or omit the band where it ends. An intended offset is valid. For a separate stroke, bind it to the same rim with stable edge weights and local normals. Avoid two visible strokes from the stroke and outline passes.
4. Store the resulting field on the deforming surface through UVs, vertex colours or an equivalent attachment. Keep coordinates through expression and skinning. Rebuild the map after topology or form changes. For constant physical width, update distances on the same surface using the stored correspondence. Screen-space art requires a separate camera check.
5. Disable any previous tint in the affected area before layering the new one. Inspect colour alone, line alone and the combined result under identical cameras. Check gradients across UV seams, the corners, profile and intermediate expressions at delivery resolution. Check exported material channels and colour conversion after reimport.

The same reasoning applies to any graphic attached to deforming geometry. A broad area of pigment with no associated edge can use ordinary surface coordinates. A rigid marking follows its own part. Do not add a band or stroke unless called for.

For a recessed feature partly hidden by another layer, inspect the uncovered form first. Decide which contours require geometry from the way their silhouette and occlusion change across views. Map fine colour and line work in a local frame facing the opening. On an ear, align the outer roll, branching inner ridge, bowl, small flap at the opening and lobe only to the extent supported by the design. Keep the intended level of simplification at viewing size.

Pin the artwork to stable landmarks. Keep the mapping monotone across the visible surface and fade it into the base pigment at the attachment. Restrict coverage by connected region, surface orientation and depth so folds cannot print through onto the reverse side. Let the silhouette own its outer line once. Separate pigment from shadows cast by hair or accessories. Mirror only the features that match across sides. Check the final material straight on, at grazing angles and from behind with the covering layers hidden and restored. Verify that the detail follows the deformed mesh and that all maps load after reopening.

## QA-6 Checks for a new design or a revision

Select rows for the changed regions and anything they can disturb. Use the requested output scale plus a close view. Compare three states where available, with the same camera and material settings. Keep the design reference, previous approved asset and new result clearly identified. A previous defect image is never an automatic target.

| Question | Inspect | Pass condition or next action |
|---|---|---|
| Does the geometry meet the agreed density or limit? | Count every included part at the agreed stage. For an export limit, measure the reopened export. Label base faces, evaluated faces and exported triangles separately when comparing stages | Report the target, measured total, unit, scope and stage. A hard ceiling passes only if the total is at or below it. If exceeded, reduce density, recheck shape and deformation, then recount. For a qualitative target, review wire spacing and silhouette at delivery scale |
| Was the supplied base retained where required? | Compare the registered base, fitted cage, subdivision and refinements using MESH-1. Trace original face cycles and shared neighbours on retained patches | Required connectivity and correspondence remain intact. Identify permitted changes and recheck affected boundaries and controls |
| Does the design still match? | Overlay registered landmarks and silhouette in supplied views, turn through intermediate angles | Explain conflicts or fix systematic drift. Check both sides of asymmetric designs |
| Is the surface smooth where intended? | Compare projected border turns and section widths. Check side light, silhouette, then ink | No unexplained kink, ripple or contour jump. Locate the first failing layer before smoothing |
| Do the edges follow the form? | Trace both edge directions beyond each feature in the cage and evaluated wire. Compare corresponding sections, a moving shadow and any relevant intermediate deformation | Curves and spacing change progressively. No accidental zigzag, pinched row or local shear. Intended corners, volume and silhouette remain intact |
| Does a joint distribute the bend? | Follow the inner and outer arcs, short connecting edges and the surrounding fan through the sampled poses in MESH-2 | No unintended collapse, local fold, concentrated stretch or collision. The rest form, intended gaps and contacts still match. State which controls were exercised |
| Do masses have the intended relationships? | Flat IDs, sections through joins, outline with small details off | The number and continuity of masses follow the current evidence. No doubled parent, accidental weld, false split or pasted-on shadow |
| Are openings intentional? | Mark protected surfaces with an ID. Disable ink and unrelated coverings. Sweep around and above, behind and below | No protected surface visible outside allowed openings. No intentional opening filled. Inspect boundary pixels at higher sampling |
| Did the user approve any hidden skin? | Compare enabled masks with the user's choice for each outfit. Remove the outfit, restore it and inspect openings through motion and after export | Only approved regions are masked. The intact skin returns when uncovered. Record the choice and any export limitations |
| Does the hair match the user's choice? | Check the recorded decision in HAIR-0 against representative cross sections and the exported geometry | Thick locks have closed sections. Cards remain thin sheets. Any mixed construction was requested by the user |
| Is the hair seated where intended? | Use HAIR-0 and HAIR-3. Inspect the attachment and the free contour independently around each ear, across the back and under the nape. Hide unrelated locks and fasteners, then restore them | The intended cover works on its own. No unexplained skin strip, floating root or exposed interior. Ear projection, deliberate scalp exposure and free spans survive |
| Does the fit survive subdivision and use? | Repeat the worst sections and camera sweep at each relevant stage. Where supported, test intermediate head and hair poses with the outfit present | No new gap or unintended crossing in the tested range. Describe static viewing and deformation results separately |
| Are surfaces crossing? | Test final evaluated triangles for self and pair intersections, then inspect suspect sections | No unintended penetration or visible seam flicker. Check near-coincident surfaces separately |
| Does the expression read? | Compare corners, arcs, thickness, iris and pupil in neutral and relevant states. Inspect profile and partial transitions | Retained identity and deliberate occlusion. No newly exposed inner layer or detached stroke |
| Do eyes and brows read through hair as drawn? | Use HAIR-4 on each side. Compare the same view with hair hidden, fully opaque and shaded. Check the fringe and side locks separately, then together | Opaque locks match the intended overlap. The gradient reveals only the intended features. No double line, visible scalp or stray mark during a turn or blink |
| Does paint follow its owner? | Separate colour, stroke, surface and final passes. Measure at corresponding positions along the feature | The signed offset follows the designed profile on both sides. No residual patch, drift, doubled edge or jump to the opposite surface |
| Does it survive delivery? | Reopen each requested format. Exercise affected controls. Compare a matched final render and inspect hierarchy, scale and materials | Appearance and required controls survive. Disclose any unsupported or untested behaviour |

### Review a high quality delivery

Render the actual finished asset. Compare matched front, oblique, profile and rear views plus close views of the face, hair, garment joins and representative materials. Check neutral and presentation lighting, with outlines on and off. Sweep the key light and inspect transitions at intermediate angles. For anime faces, verify the direction of the facial shadow and the interaction with the fringe. Check render scale, texture clarity, material separation, silhouette, colour and motion stability where applicable.

Correct the largest remaining visible discrepancy and render again. Continue until the relevant checks pass or a concrete delivery constraint prevents further improvement. Keep the accepted comparison views. A wireframe, a mesh count or a list of shader names alone cannot establish final appearance.

Package the editable materials, required maps and shader settings within the requested deliverables. Reopen the export in the target renderer and compare the same views against the working scene. Check for missing textures, changed colour space, stripped custom nodes, unsupported blends and lost outlines. Supply the closest supported fallback when needed. Identify baked effects, missing dynamic behaviour and any untested target explicitly. A static beauty render only demonstrates its own lighting.

### Verify the fitted body and outfit before delivery

For each affected region, run the applicable checks below. Keep a compact record of the stage, pose, sample count, worst location, result and retest. Mark an unavailable test as unverified and explain the limit. A static sweep covers only the sampled pose and directions.

| Check | Evidence | Pass condition |
|---|---|---|
| Pose and small features | Bare and dressed close views, edge ratio range per protected region and aligned landmark error | Rigid parts retain shape and spacing. Intended bends preserve thickness and contact |
| Garment construction | Expected and observed openings, underside and inside views without trim | Correct panel connections, hem lengths, visible lining and independent openings |
| Skin coverage | Approved regions, restored body, boundary samples, directions, poses and visible hits per region | Complete skin returns when unmasked. Every expected cut is tested. No exposed cut or unintended gap |
| Final geometry | Compare cage, evaluated mesh and reopened export under matched cameras, including extreme high and low views | No new folds, intersections, reversed faces or lost thickness. Critical views and coverage pass again |

Fix failures at the earliest affected stage and repeat downstream checks. If the export changes topology, compare corresponding surface sections and landmarks instead of pairing unrelated edges by index.

### Check a disputed patch

Start with matched views. Use measurements where they resolve a doubt. Compare equivalent regions, stages and poses. Keep the worst location and its neighbours visible when comparing distributions. A good whole-body average can hide a single failing quad.

**Did the form change or did the vertices slide?**

- Vertex travel measures how far corresponding points moved. It can be large when points slide on an unchanged surface. To test shape drift, sample the old surface against the new and the new against the old. Include points inside edges and faces. For each sample, find the closest point anywhere on the triangles of the matching surface patch. Exclude adjacent layers and opposite walls. Sampled distances give evidence only at those samples.
- Compare registered silhouettes, internal gaps and section width, depth and centre separately. Near a plane tangent to the surface, a small shift can move a section endpoint a long way. Inspect the neighbouring cuts, then cut across the local axis. Check the actual projected contour before moving the mesh. A small surface distance still permits a visible change in clearance.

**Is the row turning smoothly?**

- On a regular path through A, B and C, project B−A and C−B into the tangent plane at B. Keep both vectors pointing along the path. If either projection nearly vanishes, inspect that interval directly and skip the angle calculation. Otherwise convert the projections to unit directions u and v. For a consistently oriented unit normal n, the signed turn is `atan2(n · (u × v), u · v)`. Compare turns at similar arc spacing with a consistent path direction. This measures sideways wandering. Use sections and geometric normals to check bending out of the plane.
- Compare both families of paths, the gaps between them and successive edge lengths. Check alternating signs against the intended curve, the next few rows and the same patch before the edit. Inspect poles, changing density, real inflections and designed corners separately. Never optimise every turn toward zero.

**Can a well-shaped rest quad still fail?**

- At each corner take the vectors p and q from the corner to the next and previous vertices in face order. Flag collapsed edges first. With an independent local unit normal n oriented by the rest patch and transported with its rotation, inspect `n · (p × q)`. Check the rest orientation first. A sign change or a sharp drop in magnitude relative to rest warrants a check for folding, collapse or a bad comparison frame. A normal derived solely from that same corner can hide a flip.
- For nonzero edges, divide this value by the product of their lengths to compare corner shape independently of size. Also compare edge lengths and face area relative to rest with the changes in neighbouring rows. A square can shrink severely while keeping its angles. Inspect both triangle splits on a twisted quad and the split actually used in delivery. Test for crossings separately.

### Measurement details

- Use a common frame, evaluated subdivision, active deformation and final triangulation where relevant. In a self-test exclude the ordinary shared edge or vertex of adjacent faces. Retain true overlaps, duplicate faces and folds. For closed solids check containment as well as surface crossings. Keep intentional contacts local to documented regions. Never exempt an entire pair to silence a single expected contact.
- A geometry test cannot see z-fighting, broken normals, ink overlap or a colour seam. Check the final material from both sides of the critical angle. For an ID test use unlit, unfiltered IDs or sample coverage per pixel. Outline occlusion can conceal exposure.
- Evaluate a contour at comparable spacing. Mark a suspect interval, inspect it at finer sampling and compare with the target. Preserve intentional corners and changes of bend. Ignore unstable projected tangents where the visible edge switches surface. Recheck these views visually.
- Compare paint at homologous points along the rim. On each local cross section use the line centre as origin, measure the band centre and width on the intended side, and subtract the **designed** offset. Do not require a uniform zero offset. A faded endpoint with no distinct centre needs visual inspection.
- Choose tolerances from target resolution, reference uncertainty and the intended viewing distance. For orthographic views use world span divided by pixel span along the same axis. For perspective views project the actual points. Keep measurements in labelled units.

### Smallest adequate evidence

After the last shape change, trace what depends on the edited surface. Recheck affected bindings, UV distortion, baked marks and offsets. If a head, ear or neck moved, repeat HAIR-3 at the changed contact. For a changed body opening or limb, repeat OUT-2 where relevant. Restore all layers and rerun the failing view, the closest passing view and the affected motions on the delivered state. Use fresh results for every changed dependency.

Record tested views, states, output format, observations and remaining uncertainty. Distinguish passed, failed, untested and inapplicable checks. A still does not verify motion. Sampling a range does not verify every frame. A native preview does not verify an exported file. Fix observed faults and repeat the affected checks. If blocked, deliver what is verified and name the unresolved check.

Before release ask which decisions would change with a different reference. Remove inherited design choices that lack support. Keep the construction and verification methods that still apply.
