# Face Lab · Face and body fitting

For a full character, [fit the face, fit the body and refine the lines](Engine/AGENTS.md#full-character-workflow) before adding clothing, [hair](Modeling_Guide.md#hair-construction) and accessories. Confirm the user’s choice of a mesh with physical thickness or hair cards before building hair. Ask the user before hiding skin covered by the outfit.

For a [high quality finish](Modeling_Guide.md#plan-a-high-quality-finish), allow time after fitting for model detail, texture painting, anime face SDF shading where applicable and distinct materials for hair, clothing and accessories. Complete the [render and export checks](Modeling_Guide.md#review-a-high-quality-delivery) before delivery.

Follow the [pose and outfit checks](Modeling_Guide.md#pose-and-outfit-checks) before detailing clothing. Compare the evaluated mesh and reopened export using the [delivery checklist](Modeling_Guide.md#verify-the-fitted-body-and-outfit-before-delivery).

## [Open Body fit](Face_Lab.html#body)

If the user has not chosen a [body fitting method](Wrap/README.md#choose-a-body-fitting-method) for this character, ask in their language, "Which body fitting method would you like to use?" Explain both options and wait before fitting the body. Use [Classic](Wrap/README.md#agent-task) for the existing preset, slider or numeric workflow. For [Curve-based](Wrap/Standing.md), review mirrored contours from a standing A or T front view and optional profile, fit the surface, then derive the final joints. Skip the question for face-only work and inspection.

In **Body fit**, use **Body fitting method** to choose [Classic](Face_Lab.html#body) or [Curve-based](Face_Lab.html#curves). The viewer keeps separate settings for the two methods during the session. Importing a saved body opens its matching method. Export your current settings before loading another character.

In **Body fit**, type a measurement directly into its number field to extend the slider. For a custom drag range, open **Edit slider limits**, choose a measurement, set **Min** and **Max**, and select **Apply**. **Default range** restores the original endpoints. Changing the endpoints preserves the current measurement. The range settings last for this session. Turn off **Auto height** to enter centimeters.

Fit **Rib cage** (`rib`) to the back, sides and underbust. Keep this setting fixed while you adjust **Breast volume** (`breast`). The bust can be wider than the rib cage. Check its outer arc in front view and its depth in profile. Refit the garment and its opening to the new surface, keeping the sternum and back stable.

The viewer uses percentages for proportions. JSON uses ratios, so 250% becomes `2.5`. Add `body` to a copy of the solved `Fit.json` at the top level. Keep raw observations and `Edit.json` separate. See the [full-body workflow](Wrap/README.md#agent-task). For example, `"body": {"heightCm": 380, "arm": 2.5, "waist": 0.85}`. Use positive finite numbers. Zero selects automatic height for `heightCm` and minimum volume for `breast` and `glutes`.

From `Face_Lab/`, run `node Wrap/fit.cjs --body-ranges` for Classic or `node Wrap/fit.cjs --surface-ranges` for the extended controls. For `rangeType: "slider"`, `min` and `max` describe the initial drag range. `manualMax: null` means there is no fixed slider ceiling on direct input. Check `allowZero` for each field. Compare the requested values saved in JSON with `bodyApplied` in the export report. If the low-poly mesh intersects or folds, the solver can move proportions toward the defaults while preserving the requested height. When `bodyAdjusted` is true, hover over the viewer fields to inspect applied values. Check both mesh stages before using extreme proportions.

Use 3D lashes on all faces. Presets 1–12 use their corresponding shapes, while preset 0 is a 3D shape that allows adjustment of lashes, tips, and cross section. Even if lashes were previously disabled, loading will switch to the 3D shape.

[Comparison of ear root top to bottom](Ears/Attachment.png) · [Comparison of ear to cheek junction](Ears/CheekJoin.png) · [Comparison of ear shapes](Ears/EarComparison.png) · [Comparison of mask boundary](Ears/MaskComparison.png) · [Ear attachment viewer](Ears/Viewer.html) · [Round ear guide](Guided/Viewer.html) · [Ear fitting instructions](Ears/README.md) · [Preset table](Data/EarPresets.csv)

[2D Side Reference Fitting Viewer](Guided/Viewer.html) · [Fitting Principles](Guided/README.md) · [Curve Comparison](Guided/Profile.svg) · [Agent Input](Engine/GuidedExample.json)

[Front fitting](Front/README.md) · [Front-only example viewer](Front/Viewer.html) · [Agent input](Engine/FrontExample.json)

[Depth estimation from frontal and lateral views](Depth.md) · [Validation of 12 anatomical regions](Data/DepthCheck.csv)

[Azure Blue Eye Fitting](Face_Lab.html#azure) · [Side View Adjustment](Face_Lab.html#azure-side) · [Fitting Input](Engine/AzureExample.json)

[Opal Ring Face](Face_Lab.html#opal) · [Upper Lid Folds and Eye Socket Folds](Face_Lab.html#opal-folds) · [Fitting Input Example](Engine/OpalExample.json)

[Lip Line 6-Section Viewer](Face_Lab.html#six-lines) · [Seven Lip Shapes](Lines/Six.png) · [Agent Fitting Procedure](Engine/AGENTS.md) · [Vertical Pupil Examples](Face_Lab.html#prism)

[Open the tall-eye fit](Face_Lab.html#portrait) · Restore this fit with the tall-eye example in Shape.

[02 Cheek Enlargement View](Face_Lab.html#cheek) · [Front-Back Comparison](Cheek_Compare.png) · [Cheek Normal Vector Check](Cheek_Check.md)

[Comparison of the Forehead and Nasal Bridge](Bridge_Compare.png) · [Detailed Inspection of 12 Variants](Bridge_Check.md)

[preset 12 surface turn checks](SurfaceTurns.md) · [representative front-back comparison](SurfaceTurns_Compare.png) · [face type selection](Face_Lab.html#faces)

[Open along the below cross section](Face_Lab.html#under) · [Multiple angles of the same face](Angles.png) · [Comparison of 12 types](Angles_12.png) · [Lip midline cross section](Lip_Contact.png)

The mouth is maintained separately by the vertices and normals of the upper and lower lips. Only the 53 pairs of mouth corners align in position; when the mouth opens, the same vertices split. If a small gap is saved in the previous file, use **Shape Adjustment → Lips & Oral Cavity → Double Mouth**. Since the model has only the front face, the oral cavity mesh is not drawn in the external view in the double-mouth state. However, the tongue and gums view, cross-section, and export retain the mouth structure. Internal parts may be visible when viewing the back face in external programs.

Extends broadly as a curved surface from the brow to the inner eye, narrowing only near the nose bridge. Verified 21 preset expressions with 9 levels of left-right rotation and 5 levels of up-down tilt. No instances of oral cavity display out of 945 checks on external screen. Independently read 12 facial shapes' lip positions in open-mouthed state (636 pairs) and confirmed coordinates in GLB format.

[Check surface from cross section](Face_Lab.html#surface) · [Before and after editing](Fairing.png) · [Verification log](Fairing.md)

The cross-section view removes color from point 07. Display only skin or drag to check shading on the forehead, brow, and cheek. Previous settings can be opened. Even with the same depth adjustment value, the range of influence around it may change, causing the lateral edges to differ.

[Mouth and oral opening](Face_Lab.html#mouth) · [Comparison of opening stages](Oral.png) · [Model with open mouth](Model/Mouth_Open.glb) · [Adjustment values](Model/Mouth_Open.json)

**Shape Adjustment → Lips & Oral Cavity**: Compare wide-open, slightly parted, and widely parted mouths. Press **Tongue and Tongue** to hide skin and oral walls, displaying only the upper and lower tongues. Return to **Lip Expansion** or **Face** to verify the same angle. This display does not affect exported mesh components.

[Open comparison screen of 12 faces](Face_Lab.html#faces) · [View fitting results and verification](Surface_Fits.md) · [Render views by angle](Surface_Fits.png) · [Overlay contours](Contours_Check.png)

**Preset 12 → Compare → Apply All** triggers loading the face. The left panel in the comparison window shows the current face, while the right shows the selected preset. You can switch between front, 45°, and side views for verification. Adjust the **face depth**, **chin-to-cheek**, and **nose-lip** proportions in the **Shape Adjustment** section. Previous preset tables and diagrams represent initial fitting records. If numerical differences exist between the initial data and current settings in the following links, use the current verification table as the reference.

[Open Local Viewer](Face_Lab.html) · [12 Types of Eye Shape and Face](Eye_Forms.md) · [Basic Surface Analysis](Analysis.md) · [Modeling Guide](Modeling_Guide.md) · [Data Dictionary](Data/Dictionary.md) · [Code Usage](Engine/README.md)

Open **Face_Lab.html** from the cloned Face_Lab folder in a modern desktop browser. The viewer runs offline as a single HTML file. Images stay in your browser and are excluded from exports.

![Comparison of five eye shapes and six sections on the same face](Eye_Forms.png)

## Adjust eye shape and size

1. Select one eye shape from **Eye Shape & Face Type**. If the eye dimensions match your face, enable **Maintain Current Eye Size**. You can also preserve iris color separately.
2. The top and bottom lines are divided into inner, middle, and outer sections. Drag circular points to adjust boundaries and pull rhombus shapes to match section curvature. Select points in order using bracket keys. Move slightly with arrow keys; use Shift + arrow keys for larger adjustments. To undo one step, press Ctrl+Z while in edit mode.
3. Maintain the overall ratio while adjusting the eyes and iris together. Adjust the horizontal width, vertical width, outer corner height, and iris width separately. Size adjustment stops when it reaches the surrounding skin margin or component limits. Refer to [Size Comparison](Eye_Size.png).
4. **preset 12 types → comparison** aligns the face or eyes side by side by checking width, outer corner height, iris ratio, and other features. For **face shape only**, align the facial outline and cheek; for **eyes only**, align eye shape, iris, brows, and eye socket; for **full application**, adjust the nose and lip line. Refer to [frontal and 45° comparison](Face_Range.png).
5. **Enlarge eyes** and **display in 3D** to rotate the eyelid. Check surrounding edge movements with **eye closure**. Adjust **eyelash length and split**, **iris tilt**, and **outer corner retraction** in **shape control**.
6. If six color markers are already displayed on a frontal reference image, use **Color Line Reading**. If no color markers are present, first align the baseline in **Image Fitting**, then proceed to **Eyelid Refinement**. The differences between these functions and examples are summarized in [Eye Forms Explanation](Eye_Forms.md).

**To blend two eye shapes**, select the first eye shape and then the second eye shape. The **blend ratio** at 0% represents the previous state, and 100% represents the newly selected state. For example, blending a cat-like eye with a snake-like eye at 50% can preserve the outer corner while making the eyes thinner. This method works for facial proportions and previously read contour lines. There is no intermediate value for iris color; to lock iris color, enable **preserve iris color** before selecting the second eye shape. Manually adjusting control points or other sliders initiates individual editing within the current blend ratio. [Mid-point comparison](Form_Blend.png) shows the changes.

**Save** selects the JSON settings from Export. Export the values before closing the tab or refreshing. Input image and editing history are not included in the settings.

## Surface Analysis and 3D Verification

![3D shape and baseline sections](Preview.png)

- Press **Face → Up 53°** to zoom in on the nose and chin, displaying them in grayscale while hiding eye and lip components; drag to inspect the nasal bridge area and upper lip. Press the front, oblique, or side view buttons to return to original scale. In **Shape Control → Fitting Details**, increase the roundness of the cheek to separate the base surface from local protrusions and prevent the nose tip from spreading excessively between the two cheeks.
- Analyze the surface → Nose & Mouth to reduce nose tip projection and toggle the cross section position for comparison with skin and central edges. View the pre- and post-minimum value comparison [here](Nose_Comparison.png). Open a new tab by appending `#nose` to the viewer URL to start from the lateral view at the minimum value.
- Load the existing adjustment JSON. The face mesh vertex arrangement for the nasal bridge has changed, differing in vertex count and order from the previous version. Deform weights or vertex indices used in the original mesh must be regenerated or repositioned based on the new mesh structure.
- **Surface analysis → Eye socket**: Compare the dashed line with the preset line. The horizontal and vertical cross-section graphs have different scaling for position and depth; actual angles are judged by the measured values. Selecting preset A~D changes only that preset line. The left 3D model is a synthesized face directly adjusted.
- Check the positions of the iris, sclera, and reflection in **eye enlargement → decomposition**. Rotate with drag and zoom in with the wheel. The **cross section line** is the actual mesh cut line, and the **wire** represents the edges forming the faces.
- Adjust **shape control → face** to modify the eye height, lateral retraction, and eye socket depth. Display only the skin to easily check the orbital opening. In **eye depth**, adjust the front-back position and iris curvature, then close the eyes.
- In **Surface Analysis → Viewpoint Verification**, clicking a point on the graph rotates the view to that specific angle. The graph displays four fixed verification results. Automatic evaluation of the face adjusted by slider is not performed.

## Match using one image

1. In **Image Fitting**, select a front-facing PNG, JPG, or WebP image or paste an image. You can practice with a synthesized face before inserting an image.
2. Draw a rectangle from just above the eyebrows to slightly below the chin, enclosing both eyes and the lateral facial contours. Select only the frontal view even if multiple angles are present on the same sheet. Exclude the entire head, ears, and neck.
3. First align the left-right eye level facial outline. Click on a point by dragging it on the image or selecting a landmark from the list below. Arrow keys move by 0.5 pixels, Shift + arrow keys move by 4 pixels. Zoom in using the wheel and drag empty areas to reposition.
4. Check the entire iris, marked with purple dashed lines, at the left and right ends and top-bottom of the right eye, the chin tip, and the mouth corner. The eye being adjusted is on the **right side of the screen**; the opposite side is reflected symmetrically. Since the initial values are rule-based for dark lashes, light skin, and a well-defined iris, manually adjust if the occlusion is severe.
5. Press **Eye Shape Refinement** to refine the eyelid using the fitted reference image. In **Shape Adjustment**, view at 45° and side profile to refine depth. To start with a completely different shape, first reset to **Basic Shape**. When moving a point, recalculate the corresponding adjustment values. To preserve adjustment values, export them first in JSON format.

If a side view is available, select the same sheet or another image in the **Side Correction** mode. Choose a profile view with neither a protruding chin nor head tilt. Place three points in order: the outer edge of the nasal bridge at eye level, the midpoint of the iris visible along the same line, and the chin tip. The first two points determine the horizontal spacing; the third point adjusts the scale. Correction only modifies the front-back positioning around the eyes and can be undone with **Undo**.

## Load initial estimation result

[View fitting examples](Fitting.png) · [01](Examples/Fit_01.json) · [02](Examples/Fit_02.json) · [03](Examples/Fit_03.json) · [04](Examples/Fit_04.json) · [05](Examples/Fit_05.json) · [06](Examples/Fit_06.json)

For each of the three original reference images, two front-facing images of different sizes were used per design. The facial range was manually defined for each image, and values were automatically estimated. The files contain only adjustment values and color codes. Select "Export → Parameter Retrieve" to choose JSON and immediately view the results. Edit in "Shape Adjustment." The eyebrow and depth values not visible in the image are estimated. The image and landmark data are not restored from JSON.

## Save format

| file | use |
|---|---|
| [Low nose GLB](Model/Low_Profile.glb) · [OBJ](Model/Low_Profile.obj) · [Adjustment values](Model/Low_Profile.json) | A comparative model with only the nose projection reduced by 0.115W from the base shape. Adjustment values can be loaded in the viewer or the mesh can be inspected directly. |
| [Face.glb](Model/Face.glb) | 3D mesh composed of skin, eye, and oral components with 17 objects, vertex colors and iris UV mapping |
| [Face_Sliders.glb](Model/Face_Sliders.glb) | A single object containing eye-closing and facial deformation sliders. The base model includes 10 keys |
| [Face.obj](Model/Face.obj) | 17,506 quads and 1,144 triangles. RGB vertex color support depends on the loading program |
| [Contours.obj](Model/Contours.obj) | OBJ file containing horizontal and vertical reference lines and major boundaries for measurement, with no faces to verify as edges in the editor |
| [Face.json](Model/Face.json) | Face settings and iris palette. Read again via **Export → Parameter Retrieve** |
| Current PNG | Save the image reflecting rotation, zoom, decomposition, and display mode adjustments in the viewer |

The default parametric export uses `1 W = 0.075 m` for the facial half-width, giving a full eye-level skin width of 0.15 m. This is a working scale. Verify the connected body scale separately. GLB and OBJ use +Y up and +Z forward.

The base morph keys are `Blink`, `Orbit_Front`, `Orbit_Back`, `Socket_Deep`, `Cheek_Full`, `Cheek_Flat`, `Iris_Flat`, `Nose_Low`, `Ridge_Sharp`, `Mouth_Open`. Additional open-eye keys may be added or existing keys may be omitted based on current settings. Separate verification is required for key combinations that are opposites or extreme.

## Lip and oral cavity fitting

1. Apply facial proportions, then align lip position, width, and mouth corner height from the front view. Reflect sample-specific lip width, mouth corner, and depth differences, and keep all basic expressions neutral. Start addressing front-view unclear volume from the common surface.
2. From the side view, separate and adjust the volume of the upper and lower lips. Increasing vertical front-back difference makes the upper lip appear more forward. The lip volume in the nose-lip tab affects both sides equally. W is half the skin width at eye level.
3. In a wide expression, separate the vertical boundaries. When lip opening is 0, the boundary pair between the mouth corners meets at the same position. Existing positive opening values stored in the original file are retained. If the mouth is narrow or the chin is short, the requested opening is reduced. When the mouth is opened, the lower part moves more than the upper part, and the chin tip remains fixed.
4. Along the oral cavity wall, insert one U-shaped dental ridge and one rounded tongue vertically and horizontally. Adjust the incisor exposure and tongue height separately. Omit individual teeth, gums, mandibular joint, and tongue articulation movements. The simplified oral cavity is designed for external expression only.

**Scope of inspection**: Within the 12 presets, boundary conditions for lip opening across 6 stages, direction of dental alignment, and connection order of oral components are reverified in `node Engine/check_mouth.cjs`. Additionally, 4-stage lip opening, 7-stage deformation interpolation, and 8-stage combinations of extreme values for lips, teeth, and tongue were inspected separately in the 12 presets and lateral correction examples. No triangular intersections were found between the skin front face and oral components, excluding adjacent faces and shared boundaries. This result is limited to the inspected combinations.

## Scope and Materials

This prototype is a front-facing symmetric face centered on the eyes and cheeks, excluding ears, skull back, hair, individual teeth, and final alignment. If the input is a single frontal image, depth (front-back) will be estimated. Even with a small RMS value for landmark reprojection, the exact 3D shape of the reference image may not be accurately reconstructed.

[Mesh and Cross Section Line](Construction.png) · [View-specific Validation](Validation.png) · [Geometric Metrics](Data/Metrics.csv) · [Cross Section Coordinates](Data/Sections.csv) · [Engine Example](Engine/face.cjs)
