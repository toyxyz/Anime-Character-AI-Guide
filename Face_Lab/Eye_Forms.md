# Adjust eye shape and facial structure separately

The following are initial eye shape fittings. Verify the refined shape in the [latest 3D fitting and cross-section comparison](Surface_Fits.md).

[Editor](Face_Lab.html) · [Preset 12](Face_Range.png) · [Eye Size Comparison](Eye_Size.png) · [Preset Table](Data/FaceRange.csv) · [Verification Table](Data/ApertureCheck.csv) · [Usage Guide](README.md)

The section of the eyelid where the direction changes serves as a good criterion for distinguishing eye shape. For example, two eyes with outer corners rising differ in whether the upper part opens widely or closes nearly straight. In other eyes, although both outer corners point downward, the length and slope from the lowest point to the outer corner vary. Five eye shapes were applied to a face with the same proportion for comparison.

![Front and oblique views of a model divided into six sections](Eye_Forms.png)

## 1. Differences observed from color lines

Use the **horizontal distance** between the inner and outer corners as eye width. Measure the vertical opening halfway across this span. A positive tilt puts the outer corner above the inner corner. The five labels distinguish examples. The editor supports continuous blending.

| Example | Vertical central width / eye width | Height difference at ends / eye width | Section-specific features | Example file |
|---|---:|---:|---|---|
| Dog-like | 54.5% | -39.1% | The outer upper line extends longer and smoothly connects to the lower outer area. | [GLB](Styles/Eye_01.glb) · [JSON](Styles/Eye_01.json) |
| Cat-like | 63.0% | +31.3% | The outer corner rises slightly and drops downward from the increased height, with a rounded center on the lower edge. | [GLB](Styles/Eye_02.glb) · [JSON](Styles/Eye_02.json) |
| Rabbit-like | 83.2% | -13.8% | The rounded width at the upper midline is broad and nearly circular, with a short outer section below. | [GLB](Styles/Eye_03.glb) · [JSON](Styles/Eye_03.json) |
| Fox-like | 34.3% | +2.6% | The ends are similar in height. The lower edge deeply recedes from the outer side and then extends long inward. | [GLB](Styles/Eye_04.glb) · [JSON](Styles/Eye_04.json) |
| Serpentine | 26.1% | +28.6% | The outer section is short and flat, narrowing toward the inner side. The central lower area is also shallow. | [GLB](Styles/Eye_05.glb) · [JSON](Styles/Eye_05.json) |

Since no facial scale information is provided in the image, the eye width, iris hidden height and depth, brow and lash details, and color for the five examples were predefined for demonstration. The ratios and boundaries of the eyelid were derived from the contour lines. The average shortest distance from the center sample to the frontal mesh boundary was approximately 0.12% to 0.26% of eye width across examples. This is a one-way distance indicating the degree of alignment with input.

### Two ways to read different eye shapes

- The colored diagram shows the reading of eye shape and facial outline. The top line from near the nose outward is green, red, and blue; the bottom line is cyan, orange, and magenta. Keep the six lines as close together as possible and maintain consistent line thickness. Check both sides. If multiple diagrams exist, select and apply the recognized eye. Adjust the eye shape based on the original eye width, and fine-tune the iris and lash decorations separately.
- A reference image without markings selects the area enclosing both eyes and the chin during image fitting. First align the bilateral skin outlines, outer and inner eye corners, and the iris, then click "eye shape refinement." Directly match the six segments displayed on the sketch. Verify landmark positions if the face is tilted, or if there are strong obstructions or similar-colored decorations.

Color line detection uses the length of segments linked to color gradients and nearby endpoints. Five lines were extracted from the original image, a 50% and 33% scaled version, a horizontally flipped image reduced to 65%, and each variant. This is a test with transformed images. Short lines, color-segmented areas, and lines connected to the background may be missed. In such cases, adjust the boundaries by moving rhombus and circular markers.

## 2. Method to separate eye shape by size

Set the horizontal position of one eye at 0 for the inner corner and 1 for the outer corner. Place two boundaries above and below, connecting each section with a quadratic Bézier curve. The boundary positions and thickness distribution for inner, middle, and outer regions can differ between top and bottom. Share two corner points. Align the central vertical width and add slope and height at both ends. Soften boundaries by connecting tangents only over short ranges to preserve sharp corners.

Use this curve for the vertex arrangement of the skin opening. Place 84 points around the eyelid and connect them to the outer eye socket with 9 face sections. Maintain the horizontal coordinate regardless of enlargement or contraction, allowing surrounding skin to distribute movement. Check skin depth along the thickness direction for the outer lashes outside the skin to prevent a wide band from spanning across the face. The first ring of the white matches the skin. Subsequent rings follow the eyelid slope and gradually taper behind the iris.

**Size & Slope → Overall Size** rescales the eye width, height, outer corners' slope, iris size and position, and lash thickness and tip height uniformly. It stops when the eyelid or iris boundaries are exceeded, maintaining proportion. **Width** and **Height** are adjusted independently. To make eyes thinner, adjust the **Eyelid Coverage**.

![Adjust horizontal width in three stages while maintaining the same eye shape and face structure](Eye_Size.png)

### Match the two shapes

First, select the reference eye shape, then choose the desired second shape and adjust the **application ratio**. You can create different lengths between the lower and upper lines at the same outer corner height. The skin, sclera, and lashes are regenerated to match the new curves at each step. After combining measurements and curvature, recheck the remaining space around the area, as 50% does not necessarily match the arithmetic mean of all vertex coordinates.

![Eye shape and facial proportion at intermediate stage with same iris color](Form_Blend.png)

When editing the first section from the original elliptical preset, start with a boundary smoothing applied, approaching the original curve using six arcs. Set the default eye width to 500 pixels and compare height transitions at 253 positions on the top and bottom lines. The maximum difference, excluding adjustment magnitude, is within 0.30 pixels. If the user-defined section reflection rate is greater than 0, retain that value.

## 3. Additional 3D Measurements

Compared 12 presets including skin, both irises and sclera, and mouth boundaries with equal weighting. Initial 4 presets are also included.

The eye level was defined as the midpoint between the two heights where the vertical line passing through the center of the iris intersects the skin boundary, averaged across left and right sides. The median skin level at depth 0 was set as the front of the face, with positive depth indicating the front. W represents the skin width at eye level, and H is the distance from eye level to the chin. To reduce cases where the ears are connected to the same skin surface, only cross sections in front of depth -0.70W were used. Therefore, the skin width and values from the [initial 4-type study](Analysis.md) may slightly differ.

| Measurement item | Minimum | Median | Maximum |
|---|---:|---:|---:|
| eye to chin H | 0.789 W | 1.156 W | 1.295 W |
| horizontal eye width | 0.468 W | 0.548 W | 0.601 W |
| vertical width at eye center | 0.216 W | 0.306 W | 0.423 W |
| vertical width of eye center / horizontal width | 39.0% | 55.6% | 73.5% |
| Iris width / Eye width | 58.9% | 66.8% | 77.1% |
| Overall iris height / eye central vertical width | 1.09x | 1.40x | 2.03x |
| Depth change from inner to outer corner | 0.102 W | 0.157 W | 0.188 W |
| iris lateral retraction angle | 10.8° | 14.5° | 19.4° |
| Eye socket depth, valid 11 types | 0.053 W | 0.091 W | 0.110 W |
| outward cheek retraction | 0.109 W | 0.163 W | 0.174 W |

- The iris height includes the area covered by the upper eyelid. A short eye and a large iris can coexist on the same face. Match the horizontal and vertical ratios, tilt angle, and concave depth of the iris.
- Nine cases showed matching vertices between skin boundary and sclera; three others had different vertex arrangements. Measurements were based on the skin aperture. Vertex arrangement differences alone cannot determine gaps.
- Separated the depth of the outer corner of the eye retracting and the angle of the iris tilting. Independently adjusted frontal face width, the narrowing from the cheekbone to the chin, chin width, and the front-back volume of the face. Limited the deformation range to prevent the outer contour of the temple from following when changing the eye socket.

![Preset proportionally matched to preset 12 types](Face_Range.png)

In the **Comparison**, the same number can be selected. The displayed faces are results of each proportionally adjusted common mesh. One eye socket depth measurement could not be obtained and used the default setting. Brows and lashes use the common generation rule. Detailed cross sections and prediction verification in the Curved Surface Analysis tab using A~D are limited to the initial sample.

## 4. Validation Results and Limitations

During the segment restoration test, only 23 out of 43 horizontal eye coordinates—including the ends and center—were used for customization. Vertical errors of the upper and lower lines were measured for the remaining 20 points. All 480 points across 12 eye shapes were evaluated using the same method.

| Method | Average Absolute Error / Eye Width | Individual Point Maximum Error / Eye Width |
|---|---:|---:|
| ellipse-based, left-right curvature and end-narrowing adjustment | 2.776% | 10.995% |
| upper line three sections and lower line three sections | 0.295% | 6.956% |

Both methods used identical eye width, central height, and end coordinates. The average error across all 12 eye shapes was small when divided into segments, though a single point error may be larger near the edges. Since this experiment restored missing boundaries, it cannot be interpreted as accuracy for automatically detecting eyes from a first-time reference image.

**3D Shape Customization** used the entire dataset. Among 12 types, the average vertical error for 84 eyelid positions was 0.258% of eye width, and depth error was 0.0107 W. The average facial width error across eight height levels from eye to chin was 0.0035 W. Depth adjustment also used preset depth values. Since depth is not fully defined in a single frontal view, additional correction is applied when a side view is available.

**Motion** was checked across 319 presets involving the intersection of 5 eye shapes and 12 proportions, size limits, proportion preservation, and line input. For each preset, 11 mesh values ranging from eye closure 0 to 0.98 and 9 intermediate states linearly interpolated between the two end states were evaluated. The same shape may appear under different conditions.

- Checked the frontal projection of the skin and one eye component from 3,509 mesh faces. No flipping was detected at the four corners of the rectangular faces, excluding the inward white area. The first ring coordinates of the skin and sclera matched.
- Performed cross-section checks on 6,380 interpolated states, and no intersections were detected between skin, sclera, and iris; between skin, sclera, iris, pupil, and reflection; or between skin and lashes or brows. Intersecting face pairs were intentionally excluded.
- Additionally, when the base shape was edited using editing curves, 549 settings between one and two forms were checked. Among 1,650 mesh faces in open, half-closed, and nearly closed states, no triangular intersections were detected in the same areas. Even when reversing the order of the two forms and flipping the application ratio, the difference in adjustment values remained within 0.00000001.
- These checks cover sampled values and expressions. At full closure the lashes conceal a small gap. The eyes are symmetric. The export excludes input images, a complete skull, eye rotation rig and hair.

[Data Dictionary Explanation](Data/Dictionary.md) · [Local Engine and Inspection Commands](Engine/README.md) · [General Modeling Procedure](Modeling_Guide.md)
