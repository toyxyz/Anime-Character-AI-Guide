# Fit face onto full-body base

[Full Body View](../Face_Lab.html#body) · [Joint Zoom](Connected.png) · [Neck Outline Comparison](NeckJoined.png) · [Full Body Check](NeckJoined.csv) · [Full Body GLB](Body_Fitted.glb) · [Full Body Skin OBJ](Body_Fitted.obj)

Dragging with the left mouse button rotates the view up-down and left-right. Pressing the **back** view lets you see from behind. Drag while holding Shift or use the middle or right mouse button to pan the view. Enabling the four arrow buttons allows movement using the left mouse button or touch. Zoom in with the wheel and reset rotation, pan, and zoom using the circular arrow.

Change the display range from **Full body** to **Full body**, **Upper body**, and **Head**. In Stage 1 of the base form, maintain the body coordinate system and face order while sharing 12 landmark points at the neck. In Stage 2, subdivide the full body and share 24 neck landmark points. The display range does not affect subdivision. Check the boundary loop with purple connecting lines. The **target face** displays only the face. The bottom save button exports the full body and upper body from full body, and the head fitting from head and target face.

[Open Face Lab](../Face_Lab.html#wrap) · [Step-by-step Comparison](Stages.png) · [Refit Check](Refit.csv) · [Before/After Eye Area Changes](Density.png) · [Boundary Loop](Flow.png) · [Area Zoom](Detail.png) · [Target vs. Reference](Compare.png) · [12 Presets](Presets.png) · [Low-Poly Check](Check.csv)

In the viewer, select **Full body → Texture**. For both steps, display skin tone, eyes, 3D upper lashes, and brows. Turn on **Skin only** to temporarily hide parts. Switch between boundary loops and wires to compare fitting faces and target faces at the same angle. If the target lacks ears, activate the ears to perform fitting.

The [face comparison](Appearance.png) and [eye detail](AppearanceEyes.png) show the target, refitted front, refitted oblique and low-poly front from left to right. Skin color is interpolated from target triangles. The sclera follows the inner eyelid loops. Lashes follow the outer loops and the adjacent skin depth.

## Choose a body fitting method

For a body or full-character job, keep the approved face and ask the following question in the user's language before starting the body fit.

> Which body fitting method would you like to use?
>
> 1. **Classic (proportions)** - Set proportions with presets, sliders or numeric values. Useful for known measurements, existing settings or limited reference views.
> 2. **Curve-based (surface)** - Automatically trace editable body curves from a standing front view in A or T pose. An optional side view helps match depth. You or the agent can correct the curves before fitting the mesh.

Wait for the answer. Record it in the job notes. Reuse an explicit choice for this character and its revisions. Skip this question for face-only tasks and inspection. Never choose based on the image alone. If a view is missing, explain what can be estimated and ask before changing methods.

- **Classic** - Follow the [agent example](#agent-task). Choose **Classic (proportions)** in [Body fit](../Face_Lab.html#body) or run `Wrap/fit.cjs` on a copy of the approved face with the original 24 body controls. Use this CLI path to reproduce previous proportion jobs.
- **Curve-based** - Follow the [standing workflow](Standing.md) in the [viewer](../Face_Lab.html#curves) or use `Wrap/stand.cjs`. Review the front and profile segments, correct the visible arcs and scale preset proportions to nearby fitted regions under clothing or hair. Fit the surface before deriving the final joints.

For either path, preserve the neck join, check the face against the original, inspect the cage and subdivided surface, then refine the lines before dressing the character.

## Body fitting

For a [high quality finish](../Modeling_Guide.md#plan-a-high-quality-finish), allow time after fitting for model detail, texture painting, anime face SDF shading where applicable and distinct materials for hair, clothing and accessories. Complete the [render and export checks](../Modeling_Guide.md#review-a-high-quality-delivery) before delivery.

Start with the fitted face. After fitting the body, the agent must refine the facial and body contours against the references before adding garments, hair and accessories. Before creating hair, ask the user to choose a mesh with physical thickness or hair cards if they have not already done so. Keep covered skin enabled unless the user approves hiding it. Save the approved fit before posing. [Compare protected regions and check garment openings](../Modeling_Guide.md#pose-and-outfit-checks) before detailing. Repeat the applicable [delivery checks](../Modeling_Guide.md#verify-the-fitted-body-and-outfit-before-delivery) on the reopened export. See the [full character workflow](../Engine/AGENTS.md#full-character-workflow).

In **Body fit**, type a measurement directly into its number field to extend the slider. For a custom drag range, open **Edit slider limits**, choose a measurement, set **Min** and **Max**, and select **Apply**. **Default range** restores the original endpoints. Changing the endpoints preserves the current measurement. The range settings last for this session. Turn off **Auto height** to enter centimeters.

The viewer uses percentages for proportions. JSON uses ratios, so 250% becomes `2.5`. Add `body` to a copy of the solved `Fit.json` at the top level. Keep raw observations and `Edit.json` separate. See the [full-body workflow](#agent-task). For example, `"body": {"heightCm": 380, "arm": 2.5, "waist": 0.85}`. Use positive finite numbers. Zero selects automatic height for `heightCm` and minimum volume for `breast` and `glutes`.

From `Face_Lab/`, run `node Wrap/fit.cjs --body-ranges` for the Classic fields below or `node Wrap/fit.cjs --surface-ranges` for the extended controls. For `rangeType: "slider"`, `min` and `max` describe the initial drag range. `manualMax: null` means there is no fixed slider ceiling on direct input. Check `allowZero` for each field. Compare the requested values saved in JSON with `bodyApplied` in the export report. If the low-poly mesh intersects or folds, the solver can move proportions toward the defaults while preserving the requested height. When `bodyAdjusted` is true, hover over the viewer fields to inspect applied values. Check both mesh stages before using extreme proportions.

[Open Body Fitting](../Face_Lab.html#body) · [Compare 4 Sheet Results](Body/Results.png) · [Body Inspection](Body/Checks.csv)

| Example | Model | Settings |
| --- | --- | --- |
| Sheet 01 | [GLB](Body/Sheet01.glb) | [JSON](Body/Sheet01.json) |
| Sheet 02 | [GLB](Body/Sheet02.glb) | [JSON](Body/Sheet02.json) |
| Sheet 03 | [GLB](Body/Sheet03.glb) | [JSON](Body/Sheet03.json) |
| Sheet 04 | [GLB](Body/Sheet04.glb) | [JSON](Body/Sheet04.json) |

Sheet 01~04 are estimated proportions read from front, side, and back views in the attached order, excluding headwear and shoe heel. Dimensions obscured by clothing are estimated relative to the base. Sheet buttons maintain current facial proportions and designated key points. Comparison images are standardized to each model's marked height. Key values are calculated from the model.

Both GLB and OBJ preserve the fitted shape. While dragging, the viewer previews the low-poly mesh and then restores the selected stage. See [Sheet 03](Body/Sheet03.json).

| Measurement | JSON key | Default slider range in JSON units |
| --- | --- | --- |
| Height | `heightCm` | 50–320 cm |
| Body to head ratio | `frame` | 0.55–1.65 |
| Neck length | `neck` | 0.4–2.2 |
| Neck thickness | `neckWidth` | 0.52–1.85 |
| Torso length | `torso` | 0.6–1.65 |
| Shoulder width | `shoulder` | 0.63–1.65 |
| Rib cage | `rib` | 0.55–1.65 |
| Breast volume | `breast` | 0–3.5 |
| Waist | `waist` | 0.5–1.85 |
| Pelvis width | `pelvis` | 0.6–1.65 |
| Glute size | `glutes` | 0–2.5 |
| Arm length | `arm` | 0.4–2.2 |
| Arm thickness | `armWidth` | 0.5–1.9 |
| Upper arm | `upperArmWidth` | 0.45–2.2 |
| Forearm | `forearmWidth` | 0.45–2.2 |
| Wrist thickness | `wristWidth` | 0.5–1.9 |
| Hand size | `hand` | 0.45–2 |
| Leg length | `leg` | 0.4–2.2 |
| Leg thickness | `legWidth` | 0.5–1.9 |
| Thigh thickness | `thighWidth` | 0.5–2 |
| Knee thickness | `kneeWidth` | 0.55–1.85 |
| Lower leg | `shinWidth` | 0.45–2.2 |
| Ankle thickness | `ankleWidth` | 0.5–1.9 |
| Foot size | `foot` | 0.45–2 |

[Frontal and lateral comparison](Body/Profile.png) · [Width and lateral outline](Body/Volume.png) · [Cross section at chest center](Body/Sternum.png) · [Torso shape comparison](Body/Torso.png) · [Thickness comparison by region](Body/Sections.png) · [Range inspection](Body/Sections.csv)

First set the overall thickness of arms and legs, then specify scaling for upper arm, lower arm, wrist, thigh, knee, calf, and ankle separately. Interpolate adjacent scaling around joints. Separate wrist and ankle dimensions from hand and foot sizes. Apply neck thickness independently of neck length to both sides of the head and body shared ring. When the neck thickens, keep the space below the chin smaller than lateral changes.

`addedLoops` reports extra arm and leg loops. Check the applied values and mesh before rigging.

[Torso sections](Body/RibAndVolume.svg) compare the same rib cage at several volume settings. The [range inspection](Body/Sections.csv) covers 114 cases at both stages, including 40 cage and volume combinations. The body, collar, nape and underchin passed the intersection and quad convexity checks. Six combined extremes triggered the safety adjustment. The inspection records requested and applied values. Earlier comparison images illustrate the fitting method.

Fit **Rib cage** (`rib`) to the back, sides and underbust. Keep this setting fixed while you adjust **Breast volume** (`breast`). The bust can be wider than the rib cage. Check its outer arc in front view and its depth in profile. Refit the garment and its opening to the new surface, keeping the sternum and back stable.

The cage determines the attachment surface. Each side adds its own outward displacement and depth in model space. On a narrow frame the solver limits inward movement near the centre. These controls are interpolation weights. A value of `0` gives the shallow key and `1` gives the base shape. A value of `2` does not imply twice the physical volume. Keep the overall frame and height fixed when comparing the two controls.

First set the head-to-body ratio, neck, shoulder, pelvis height, knee and wrist positions. First align pelvis width and leg spacing using `pelvis`, then adjust the lateral protrusion from the lower back to above the thigh using `glutes`. Preserve the original curvature of the torso and limbs by distributing only displacement. When limb lengths differ significantly, add a closed loop to the area forming a rectangular face. The loop count is the sum of left and right sides. When loops change, body vertex indices shift, so confirm the body shape before attaching rigs or morphs.

Verify the neck join, proportions, independent controls and loop insertion using `node Wrap/checkBody.cjs`.

## Fitting stage

**2 · Subdivide and refit** is the default. Selecting **1 · Low-poly** at the bottom allows viewing the initial fitting at the same time. The head and full-body skin OBJ are saved according to the selected stage.

1. Align eyes, nose, mouth, ears, and facial boundaries; refine low-poly loop spacing.
2. Connect the head to the body and apply one iteration of Catmull–Clark subdivision to the full-body mesh. Calculate the faces along both sides of the neck boundary.
3. Original and new vertices are adjusted together. The eye and mouth outlines are resampled vertically, and the nose tip is restored. The face and ears are moved based on nearby triangular regions of the target skin. Movement is limited by surrounding spacing, and support points are adjusted where faces are prone to folding. Finally, the curvature from the forehead through the scalp to the back of the head and the surface from below the chin to the neck are refined.

Final head mesh has 3,415 vertices and 3,368 quads or 3,495 vertices and 3,448 quads. Base full-body skin has 15,088 quads or 15,168 quads. Facial boundary with 36 edges becomes 72 edges by maintaining order. Neck boundary increases from 12 to 24 edges.

[Refit Check](Refit.csv) measures the shortest distances in mm from skin vertices and square face centers around the eyes, nose, mouth, face, and ears to the target skin triangle on the same mesh, excluding body and oral internal regions. Folds are checked across the entire head, and crosses are evaluated between pairs of skin faces across the body that share no common vertices with the head.

## Fit head and neck structure to face

[Base and step-by-step comparison](BaseHead.png) · [Skull modification before and after](Skull.png) · [Neck line modification before and after](Neck.png) · [Skull inspection](Skull.csv)

Adjust the base skull using temple width, height from brow to forehead, and front-back distance between eyebrows and ear roots. Spread the angle from forehead to occipital region by moving both sides of the forehead boundary. This section may differ from a cutaway view of an open face. Estimate occipital depth based on base proportions.

In the first fitting, fix 12 points where the neck connects to the body, and adjust the position and width of three vertical lines on the neck aligning with the chin and ears. In the second fitting, redistribute vertices along the confirmed chin line and neck. Check the connection between the temples and forehead from the side, the diagonal line from the back aligning with the ear base and neck, and the gap between the chin and neck from below.

The upperSeamMax in the frontal analysis table is the maximum angle between the normals of two square faces each touching 13 edges from the midpoint of the lateral boundary of the forehead. capMax and capP95 are measured at a height of 1,680mm on the frontal surface. The anterior-posterior position above the neck is referenced to the center of the shared ring with the body, where anterior is positive. The mandibular tip displacement is compared against the previous fitting result.

## Below the chin and neck

[Full-body segmentation before and after wiring](NeckJoined.png) · [Neck boundary and skin intersection check](NeckJoined.csv)

Adjust vertex spacing and curvature along the line from under the chin to the shoulders, limiting adjustments to the area adjacent to the neck joint; apply only subdivision to the rest of the body. The image shows, from left to right, the original result, the full-body subdivision result, and the wireframe. The inspection table records, at the low-poly and final stages, the maximum angle (in degrees) between faces sharing the neck boundary, and the number of cross-pair faces in the final full-body skin mesh that do not share vertices.

Previous stage's [Neck cross section comparison](NeckSurface.png) · [Inspection sheet](NeckSurface.csv)

Preset entries 1~12; featuresMax_mm is the maximum displacement before and after adjustment of the eye, lip, ear, and jaw boundaries. jawJoinMax is the maximum face angle at the junction between the jawline and neck, napeJoinMax is the maximum face angle at the junction between the nape and neck, and neckMax includes the maximum rotational angle along the 12 edges of the body.

[Comparison of multiple angles](Throat.png) · [Throat joint verification](Throat.csv)

In the second fitting, refer to the front-back cross-section of the preset: shorten the neck from below the chin and curve it inward, while widening the back of the neck from a higher point toward the back of the skull. Connect two curves below the ear, and maintain the two lines of the chin outline. The left image is before modification, and the right image is after modification.

In the inspection table, 1~12 are preset numbers, and the angle unit is degrees. napeJoinMax and jawJoinMax are the maximum angles between adjacent face normals at the boundaries where the neck meets the nape and the jaw meets the lower jaw. backTurnMax and frontStepMax are the maximum rotational angles concentrated at a vertex in the back and front central cross sections, respectively. backExcess is the difference between the accumulated rotation in the back central cross section and the difference between the initial and final directions; this value increases when the back portion bends backward.

### Boundary between the lower jawbone and neck below the ear

[Mandible contour before and after](Arc.png) · [Overlay guide](ArcGuide.png) · [Mesh around curve](ArcWire.png)

Adjust the depth of the curve from the outer ear to the chin tip according to height. Distribute the curvature along the chin line and move adjacent lines accordingly. The neck front protrudes forward as it rises from below the chin, smoothly connecting to the body's ring. The guide image shows the original shape on top and the modified shape below. Green indicates the chin line, red shows the neck front area, and the reference image provides an approximate line.

[Shading Comparison](Ridge.png) · [Wireframe Comparison](RidgeWire.png) · [Cross Section Check](Ridge.csv)

Left shows the boundary before adjustment, right shows after. After subdivision, place the jawbone boundary two lines behind the fitted jawline in the direction of the neck. The face immediately behind it narrows inward and then smoothly follows the neck curvature. Reduce this effect as approaching the jawline and outer ear. The two jawline lines of the face remain unchanged.

The inspection table measures the 9th to 14th cross sections from the chin tip toward one ear. minInset and meanInset are the minimum and average depths from the boundary to two lines behind the chin line, measured perpendicularly to the frontal chin outline. minLateral is the minimum lateral distance from the boundary to four lines behind, measured toward the facial center. crestTurn is the angle at which the boundary direction changes. returnRipple is the difference between the initial and final directional changes in the accumulated rotation of the four boundary segments behind, increasing when curvature repeats.

## Lips and mouth corner

[Mouth comparison](Mouth.png) · [Auxiliary vertex depth check](Mouth.csv)

Start from left: target face, before editing, after editing. In the second fitting, maintain the upper and lower lip outlines separately, and place the first support point along the tangent of the mouth corner. Adjust the spacing of surrounding loops, align with skin depth, and restrict face deformation when the mouth opens. Use the original opening area fitting when the mouth is opened.

The table measures depth differences in mm at matching horizontal and vertical positions. The support set contains 80 points on two outer mouth loops. The corner set includes 12 of these at and beside the mouth corners. The viewer excludes inner mouth surfaces from skin shading. OBJ shading depends on normal calculation in the receiving application.

## Compare chin end with target face

[Mid-cross section overlay](ChinSection.png) · [Four-view comparison](Chin.png) · [Chin fitting check](Chin.csv)

In the central cross-section, green represents the target face, yellow the previous result, and blue the current result. The point indicates the lowest point of the chin. The four-point comparison follows the same order from left to right. Each row uses the same camera angle and scale. The line defining the cheek contour from chin tip to below the ear, and the chin bottom outline, are separated for verification. The target face ends below the chin, so only the fitting surface extending toward the neck is visible beyond that point.

The chin fitting test compares pre- and post-re-fitting modifications in millimeters. "lowest" is the 3D distance between the target chin tip and the lowest point of the anterior chin, "pole" is the distance between the target chin tip and the midpoint of the inner loop. "mean," "P95," and "max" are the average, 95th percentile, and maximum distances, respectively, from the lower cheek to the chin vertex to the nearest triangle of the fitting mesh. When calculating preset averages, each preset is assigned equal weight.

## Chin contour and adjacent loops

[Side View Comparison](JawSide.png) · [Front and Below Chin Comparison](Jaw.png) · [Jawline Inspection](JawFlow.csv) · [Overall Flow Inspection](LineFlow.csv)

In the second fitting, a dark cyan boundary descends nearly vertically from just in front of the ear and curves smoothly from the chin angle to the chin tip. Calculate the left and right chin lines as a single path and reposition the adjacent cheek and lower chin loops. Fix the midpoint of the inner chin line to the 3D coordinate of the chin tip on the target face. The outer loop follows the curved surface beneath the chin toward the neck. Then, refine the neck boundaries on both sides.

The left image shows the state before flow correction, and the right image shows the state after correction. The chin line inspection records, across 38 adjacent 3D edges from the front of one ear to the front of the opposite ear, the maximum bending angle, the average absolute change in bending angle, and the maximum ratio of neighboring edge lengths. The overall flow inspection compares the propagation direction projected onto tangent planes at the vertices where four edges meet, excluding fixed outlines, inner eyelid, and oral interior. In both tables, 1–12 represent presets, 0 represents the default, -1 represents an example, and 20–23 represent mouth opening, eye closing, long ears, and widely spread mouth.

## Low-poly eyelid density

- Do not include a helper loop closely attached to the eyelid base by default. Retain the eye opening and inner thickness. Use Face Lab's existing lines for eyelid creases, distinguishing them from eye socket creases. Do not add separate wrinkle lines to the skin OBJ.
- Divide the gap between the outer eye corner and the face contour by the average edge length around the eye. If the result is below 7.25, remove two rows from each temple and reconnect them to the forehead and cheeks with quads.
- Keep the eye outline fixed, adjust the depth to refine the spacing between the eye area, brow, and cheek, and realign with the facial surface. If the outer corner of the eye is severely distorted, reduce the spacing, retighten, and select the version with better 3D edge quality.
- The top image is preset 05, and the bottom is preset 08. The left shows the original, and the right shows the modified result. The thick cyan line represents the 36-point boundary from the forehead, through the outer ear, to below the chin. Blue indicates the eyes, gold the nose, pink the lips, orange the ears, and purple the ear root and neck.

## Export

**Head GLB** saves the selected head, eyes, brows, and 3D lashes into the same coordinate space. When the mouth is open, teeth and tongue are also included. Skin, cheek, and lip textures are stored as vertex colors, and each iris is individually saved as a 256×256 PNG mapped to UV coordinates within the file. **Skin only** is a display setting and does not affect the GLB part structure. You can verify the configuration using the [Basic Head GLB](Head_Fitted.glb).

The standard low cage has 865 head vertices and 842 head quads, 3,772 connected skin quads and a shared 12-vertex neck ring. The shipped final head has 3,415 vertices and 3,368 quads. Its connected skin has 15,088 quads and a 24-vertex neck ring. Adaptive loops can change these counts. Units are metres with +Y up and +Z forward. Use the connected mesh alone for the full character.

The fitted OBJ contains the skin geometry. Use GLB for the additional facial parts and appearance. Build expression keys from one reference mesh. If the topology changes, rebuild any weights and keys that depend on vertex order.

## Agent task

Run these commands from the Face Lab package root with Node.js 20 or later. Use fresh output names. The sample observations and five body ratios illustrate the sequence. Substitute the current job and requested proportions.

1. Solve the face and review the fit. Keep the original observations and the approved solution. When editable handles are available, replay them unchanged and verify the solution before any manual edits.

```sh
node Engine/agent.cjs Engine/GuidedExample.json FaceFit
node Engine/agent.cjs FaceFit/Edit.json Replay
node -e "const fs=require('node:fs'); for(const file of ['Fit.json','Fit.obj','Fit.glb']) if(!fs.readFileSync('FaceFit/'+file).equals(fs.readFileSync('Replay/'+file))) throw Error(file)"
```

Before step 2, confirm the [body fitting choice](#choose-a-body-fitting-method). For Curve-based, take the approved `FaceFit/Fit.json` to the [standing workflow](Standing.md#local-commands) and skip steps 2 and 3 here. For Classic, continue below.

2. Copy the approved `face-lab/v1` solution. Preserve `parameters` and `palette`. Add `body` at the top level of the copy. Keep `body` out of the face job and `Edit.json`. Rebuild the copy from the latest solution after every face edit.

```sh
node -e "const fs=require('node:fs'); const fit=require('./FaceFit/Fit.json'); fit.body={rib:0.92,breast:1.73,neckWidth:0.95,arm:1.1,leg:1.05}; fs.writeFileSync('Combined.json',JSON.stringify(fit,null,2),{flag:'wx'})"
```

3. Inspect the low cage first. The final stage subdivides the connected head and body once and refits the face. Run both stages from the same combined settings.

```sh
node Wrap/fit.cjs Combined.json LowFit low
node Wrap/fit.cjs Combined.json FinalFit final
```

Read `bodyApplied`, `bodyAdjusted` and `addedLoops` from each command’s standard output. Check the requested proportions, jaw, neck seam, hands and garment openings on the resulting geometry. Run `node Wrap/check.cjs` for the bundled regression cases. Review your own fitted model separately.

Low-poly check table includes base shape, examples, 12 presets, two lip opening types, 95% eye closure, and long ears. The eye area ratio is the value obtained by dividing the 90th percentile area of the eye perimeter skin quad (excluding inner thickness) by the 10th percentile. The length ratio is the ratio of the longest to the shortest edge within a face. Metrics for the entire head include inner ear and oral regions. Boundary displacement is calculated by comparing before and after variations of the same face. In extreme new combinations, lip and eyelid regions are inspected along oblique and lateral views.
