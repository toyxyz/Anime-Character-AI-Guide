# Ears and underchin

[Long Ears](Viewer.html) · [Round Ears](../Guided/Viewer.html) · [Frontal Outline Comparison](Ear.svg) · [Ear Preset Table](../Data/EarPresets.csv) · [Cross-Check](Checks.csv) · [Thickness Endpoints Check](ThicknessChecks.csv) · [Ear Root Top-Bottom Comparison](Attachment.png) · [Cheek Join Comparison](CheekJoin.png) · [Outer Ear Before-After Modification](EarComparison.png) · [Mask Boundary Before-After Modification](MaskComparison.png) · [Root Before-After Modification](RootComparison.png) · [Ear Cross Section Preset Table](Sections.csv)

Example of fitting a reference image's long ears symmetrically onto the original Azure face. The hair-covered root, inner depth, and back of the ear were estimated. Black lines are manually placed, while colored lines represent the six segments of the actual mesh. Presets 12 and Azure each applied base layout, long ears, small ears, medium shape, five viewer types, and reference image fitting. Checked the intersection between extended skin and original skin, as well as within the extended region, dividing triangles for expansion. Triangles sharing vertices were excluded. Not all random parameter combinations were verified.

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
