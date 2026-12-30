# When aligning a face from a frontal image, the required 3D structure

This document records initial samples. See also [Extended Face Shape Validation](Surface_Fits.md).

Presents validation using the same surface measurements from the initial four presets and re-executed on the same sample. The validation using 12 ratios and six segments after expanding the sample is summarized in [Eye Forms.md](Eye_Forms.md).

The most important observation is that the eye depth is divided into multiple layers. In all four faces, the skin at the eyelid border, the inner folded white part, and the sloping concave iris were separately examined. The cheekbone protrudes forward beneath the eye but moves backward as it extends laterally. The magnitude of this curvature and the facial width viewed from the front are separate variables.

[Adjust Directly](Face_Lab.html) · [Usage](README.md) · [Modeling Procedure](Modeling_Guide.md) · [Numerical Definitions](Data/Dictionary.md)

![Base shape, exploded eye and preset sections](Preview.png)

## 1. What was measured?

Compared four initial presets equally, using skin, central iris, and sclera boundary together, and applied the same preset before and after editing.

- W is half the horizontal skin width at eye level. Eye level is defined as the average height of the intersection points between the vertical lines passing through the center of each iris and the upper and lower eyelid surfaces. The total horizontal width of a normalized face at eye level is 2W.
- **H** is the distance from the eye level to the lower lip tip. In individual faces, it ranges from 0.772 to 1.129 W. Use **H** when comparing the vertical positions of the cheek and nose.
- X is the distance from the midline laterally, Y is the coordinate pointing upward from eye level, and Z is depth, positive toward the front. The Z coordinate of the skin at eye level on the midline was set to 0. The left and right eyes were mirrored in the same direction so that the outer corners face outward.
- Found the intersection line between triangle and plane from the original neutral state. Tracked the connection order of surface segments at the same height for the multiple white surfaces. Used the first visible point from front view on broad skin faces. Redefined sampling at fixed positions to avoid dominance by densely packed vertex distributions.
- Eye dimensions are typically the average of the left and right sides. Some values related to cross-section curves, folding, and expressions were obtained from the right eye in the frontal reference view. The thick lines in the graph represent the median values for each sequence, and may not exactly match the median values of each measurement.

The following values are initial estimates tailored to this sample. They are not fixed solutions, as character style, facial proportions, and camera angles vary per character. The original filename, model name, texture, original mesh, and vertex lists are excluded from the distribution.

## 2. Upper and Lower Eyelid and Conjunctiva

### How to connect the aperture

The boundary vertices of the skin surrounding the eyes and the iris perimeter are located at the same spatial point. On one side, there were 25~33 corresponding points, with positional errors verified in both directions below 0.00001 W. Even when vertex indices are divided at material boundaries, this condition can be satisfied. For one primary iris, there were 72~144 triangles, and 73~85 triangles for the sclera.

The scleral cross-section starts from the eyelid, expands beyond the pupil, and extends backward to the iris. Using a simple straight-line eyelid cross-section removes the extra space. The sclera bounding box of the sample was 1.15–1.34 times wider and 1.31–1.82 times taller than the pupil bounding box. The median height extending beyond the upper eyelid along the vertical cross-section passing through the iris center was 0.152 W, and the median height extending beyond the lower eyelid was 0.107 W.

### Three different depths

| observation metric | median | observation range | reference |
|---|---:|---:|---|
| Depth of eye socket insertion | 0.091 W | 0.081~0.110 | Line connecting skin at +0.35 W and −0.30 W from iris center X to Y, differing between upper and lower eyelid Z averages |
| From upper eyelid to iris | 0.079 W | 0.066~0.087 | The average Z-value of the upper eyelid cross-section minus the Z-value of the iris at eye level |
| from iris to inside of white | 0.152 W | 0.142~0.211 | difference between two faces measured at X and Y from iris center |
| Slope of upper eyelid front portion | 10.7° | 6.8°~11.6° | arctangent of the depth difference between upper and lower edges divided by vertical opening height |

The depth of the eye socket baseline was interpolated to Y = 0. The iris center's Y position is typically slightly higher. Adding the three distances directly causes misalignment. The median difference between the iris center and the skin baseline, directly compared, is 0.163 W.

**The core design principle** is to separately define the overall position of the eye area, the depth of the eye socket, the relative distance between the iris and the edge, and the depth inside the sclera. For example, if the entire eye appears retracted laterally while only the iris is pushed forward, the eyelid may intersect. First, align the overall eye position relative to the nasal bridge, then adjust internal spacing.

## 3. How to Construct the Iris

| Observation quantity | Median | Observation range |
|---|---:|---:|
| Iris horizontal diameter | 0.375 W | 0.352~0.422 |
| vertical width ÷ horizontal width | 1.273 | 1.148~1.360 |
| horizontal width ÷ central height of eye socket width | 0.764 | 0.682~0.816 |
| vertical width ÷ height across eye socket center | 1.420 | 1.350~1.502 |
| Outer angle receding angle | 13.5° | 12.4~15.4° |
| Upper forward tilt angle | 10.9° | 5.1°~12.5° |
| Depth difference at 80% horizontal radius and center | 0.025 W | 0.019~0.032 |
| depth difference between 80% vertical radius and center | 0.031 W | 0.020~0.041 |
| Area of mesh visible on the face excluding skin and white areas | 74.6% | 71.0%~78.8% |
| Area of exposure considering lashes | 70.9% | 57.8~75.9% |

Let a be the horizontal radius and b the vertical radius. Set the iris center at the origin, and use outward displacement x and upward displacement y. Separate the retraction angle and concave depth at the 80% horizontal position. Ensure the vertical direction also has a positive slope for upward displacement.

```text
Slope α = atan((Z(−0.8a) − Z(+0.8a)) / (1.6a))
Concave depth Dx = (Z(−0.8a) + Z(+0.8a)) / 2 − Z(0)

First approximation: Z(x,y) = Zc − x tan(α) + y tan(β)
                    + Dx (x / 0.8a)² + Dy (y / 0.8b)²
```

Averaging both sides cancels out the linear slope. All four shapes showed positive differences in width and height. The form has a shallow dish shape with the center shifted backward and the edges projecting forward. A reentrant bend occurs at the perimeter, so measurement points were taken at 80% radius. Implementation continuously adjusts curvature at the center, folding at the ends, and clearance between the eyelid. The initial approximation is the baseline.

**Is a tilted plane sufficient?** A normalized ellipse with radius 0.96 fitted both the inner iris vertex and a surface including the same plane and quadratic terms along two axes. The median RMSE of depth variation per shape was 0.0106 W for the plane and 0.0023 W for the surface. Errors decreased across all shapes. Since the same point was used for alignment and evaluation, these results serve as evidence for shape description.

**Patterns and gaze** are treated separately. After axial range normalization of affine approximation from frontal XY to UV of the main iris, the 2D RMS error was 0.76%–2.18%. Using local elliptical coordinates on UV allows stable pattern preservation even when curvature is altered. Among reflection candidates, only 3–5 could be compared with the central iris position. The shape-based representative values of spacing in front were 0.005–0.024 W. The main iris weight converged onto individual dominant bases, and the sclera followed the head region. Based on this, the new model includes separate irises, pupils, and reflections. Patterns, colors, and pupil ratios were newly defined for demonstration. The final assembly is excluded.

The exposed area is the value compared by triangular depth under front-facing parallel projection. Texture transparency and shader effects are not included. If the vertical iris height cut from the reference image is directly applied to the full ellipse height, white gaps may appear when the eyes move. First, align the visible width, then estimate the hidden height, and it is more stable to cover it with the eyelid.

## 4. How to separate the cheek and temple

![Surface sections, eye closure and eyelid loops](Construction.png)

In the frontal view, the width of the face is visible. The extent to which the face projects forward and curves laterally can only be determined by examining other cross sections. Here, three values were measured separately.

1. **Front lateral** is defined as the maximum width of the skin at each height. The median value at 0.30W above the eye is 1.087W, at 35% below the eye to the chin is 0.877W, and at 72% below the eye is 0.630W. This value is separated from the depth of the nose and cheek.
2. **Vertical volume** is fixed at X = 0.50 W and measured between 26~62% along the region between the eyes and chin. The most anterior point converged at 38.5~40.7%, with a median value of 39.4%. The maximum forward deviation from the line connecting the endpoints ranged from 0.039~0.51 W, which is independent of Z.
3. **Horizontal rotation** was measured at 40% down from the eye to the chin. When X increases from 0.50 W to 0.75 W, the skin retraction value ranges from 0.131~0.193 W, with a median of 0.171 W. A smaller value causes the frontal face to widen laterally, while a larger value causes the lateral slope to turn outward earlier.

| Anonymized Shape | H ÷ W | Eye Socket Depth ÷ W | Peak of the Chin Position | Maximum Ball Volume ÷ W | Outer Ball Retraction ÷ W |
|---|---:|---:|---:|---:|---:|
| A | 1.078 | 0.086 | 38.8% | 0.051 | 0.162 |
| B | 0.772 | 0.081 | 38.5% | 0.050 | 0.180 |
| C | 1.129 | 0.110 | 39.9% | 0.048 | 0.193 |
| D | 1.049 | 0.095 | 40.7% | 0.039 | 0.131 |

**Implementation judgment** involves first setting the height of the ball vertices, then adjusting the front-back volume. The default value for lateral rotation is derived from the aggregated surface. The retraction increment slider maintains the height and depth at X = 0.50W and moves X = 0.75W. The depth difference between the two points in the base form is 0.160W. The screen-outside width function is unaffected by eye socket deformation. Front-back displacement near the eyes disappears before reaching the temple. The outline visible when viewed obliquely naturally changes according to the projection of the front face.

**Shading** was verified by comparing the stored vertex normals of the cheek and forehead with the area-weighted geometric normals. The median angular differences per shape were 0.50–1.03° for the cheek and 0.48–0.79° for the forehead. In this sample, it is sufficient to first organize the overall flow of broad surfaces and faces. Neither a specific shader nor a creator's normal editing process can be judged solely based on this comparison.

## 5. Nasal bridge, lips, chin and expressions

The nose tip height was 23.0%–31.5% from the eye to the chin, and the lip boundary center was at 60.2%–63.8%. The median anterior projection of the nose tip was 0.230 W. The horizontal distance where the Z difference between the nose tip height and the midline at X = 0.30 W was halved was 0.080–0.163 W. **Nose height, projection, and frontal width are independent.** Divide the direction from the brow to the nose tip, from the nose tip to the upper lip, and from the lower lip through the chin to the lower jaw, and adjust to prevent tangential deviations.

In expression analysis, we identified candidate vertex deformations where both eyes close simultaneously, without relying on names. Among candidates with maximum lip boundary displacement less than 0.009 W, upper eyelid dropping by 0.09 W or more and lower eyelid rising, we selected the one with the smaller residual projected face area ratio on the side with the larger ratio. The measured values from the right eye are as follows.

- The average downward shift of boundary points above eye level by 0.07W or more was 0.125~0.225W. The corresponding lower region increased by 0.067~0.091W.
- Vertical movement was asymmetric. The displacement of skin and sclera at the shared edges among the four selected deformations matched, while the movement at the central iris vertex was not observed. It cannot be concluded that this consistency holds across all expressions or deformations.
- During implementation, the main iris was fixed when closing the eyes, and the skin ligaments connected to the upper and lower boundaries were moved together. The first line of the sclera is positioned at the same location as the skin. Subsequent lines move inward, passing through the space between the eyelid and iris. Additional cross sections were placed closer to the eyelid.
- The end value of eyelid closure is 0.98. Do not force the top and bottom vertices to coincide; instead, maintain a thin eyelid opening defined by the lash line. The eyes are not fully welded or closed.

## 6. Process of Creating a Parametric Face

In the aggregation stage, aligned the eye level, nose tip, mouth, and chin to common vertical coordinates 0, −0.28, −0.635, and −1, respectively. Connected the actual measured heights to the common coordinates using monotonic cubic interpolation. Divided the lateral distance by the same height to obtain u, and converted s = 2 * asin(|u|) / π to sample the lateral region. Fitted a cubic B-spline with 38 × 20 coefficients by applying weights and curvature smoothing to the per-pixel Z median values where normal skin is observed.

Extended the forehead upper region and temple areas smoothly using auxiliary surfaces outside the common region. The eye sockets are actual areas without skin; apply low-weight auxiliary values there and compute virtual eyelid depth only when the eyes are closed. On the midline, set the first two coefficients equal to ensure proper tangency where left and right sides meet.

**Mesh generation stage**: Created a front-facing symmetric mesh and placed 84 boundary points and 9 segments around each eye hole. Fixed the outer connection and eyelid boundaries, then evenly distributed intermediate points on the surface coordinate system. Applied constraints to ensure projection direction does not reverse when dividing a square mesh along any diagonal. This number is a design choice and not a copy of the sample vertex count.

To maintain the side profile of a low nose, move both the nasal bridge center and the lateral cross sections together when reducing depth. The previous method pushed the nose tip backward relative to the surrounding areas. Keeping all other settings at default and setting 0.115 W results in a central depression with lateral sections advancing by up to 0.01269 W, causing the midline and actual lateral face outline to diverge.

![Before and after mesh alignment with the same camera view of minimum nose projection](Nose_Comparison.png)

The new method finds the shallowest point on the forehead, integrates a gradient function progressing only forward from that point to the nose tip, matches the lower curve from the nose tip with position, tangent, and curvature, disperses depth differences along the nasal bridge cross-section, and gradually reduces the forward movement of the eyelid before it protrudes beyond the nasal bridge. The face spacing at the nasal bridge center is narrowest at the nose tip. Dashed lines and graphs read the central edge of the generated skin.

- The maximum directional change between adjacent central edges in the nose section decreased from 67.13° to 5.67° at the same minimum value. This value is also affected by face spacing. The protrusion and height of the nose tip were maintained as input values.
- Step 186 protrusion, with height at step 246 and width at step 93, and a combined check of 1,080 times including facial length, lip position, and eyelid alignment, totaling 1,605 checks. Cases where the nasal bridge shifted backward or facial skin exceeded the central axis were not observed within an error tolerance of 0.000001 W.
- Inspection ranges from eye level to 58% of the distance between the nose tip and the mouth. Check separately the direction from the bridge of the nose to the nose tip, and the reverse direction below it. Since the depth difference between the center and the skin at the same height is linear within each segment, compare all vertex heights with the height at which the central edge bends. Also inspect the two diagonals of the quadrilateral. The maximum protrusion error is less than 0.000014 W, and the maximum vertical position error at the nose tip is less than 0.00087 H. This does not guarantee accuracy for any arbitrary setting or expression.

In the fitting stage, two frontal facial points determine the scale, rotation, and origin. The ratio is matched using 14 key points: chin tip and lower jaw width, right eye's outer corners top/bottom, iris center and outer edge, brow, nose tip, mouth center and corner. Hidden vertical iris width, ball depth, and slope start from aggregated default or previously set values. Replacing facial width with overall hair width scales all depth dimensions uniformly.

When a side view is available, specify the nasal bridge outline at eye level, the midpoint between the iris ends seen on the same horizontal line, and the chin tip. Divide the horizontal spacing by the vertical eye-to-chin distance and multiply by H obtained from the frontal view. Calculate the actual intersection and occlusion of skin, sclera, and iris in the new model and match this value. Adjust only the front-back positioning around the eyes to minimize the difference between the two values. This works identically regardless of whether the image faces left or right. The reliability of this measurement decreases with skewed images, strong perspective, or different expressions.

## 7. Limitations and Verification of Frontal Fitting

![Two synthesized models with identical frontal arrangement and shape-specific viewpoint validation](Validation.png)

Since there are only four presets, we recalculated the basic surface and major depth/iris statistics using the remaining three presets, excluding one shape at a time. For the excluded shape, we included landmark positions visible in the frontal view and the horizontal iris width visible from eye level; the vertical iris position was estimated from the remaining three shapes. Features not used in evaluation, such as brows, were set to a common value.

This validation reads precise coordinates from the frontal projection of the original geometry; it does not include errors from automatic detection of points on the diagram. During analysis, four shapes were examined to design the overall formula and allowable ranges. The experiment excluding one sample is an internal diagnostic and cannot be interpreted as performance guarantees for new artistic styles or independent data.

### Estimated skin depth based on frontal landmark

Measured the front Z difference between two skin surfaces existing at the same X and Y positions. The table shows the average absolute error per shape, averaged equally across all four shapes. Smaller values are better.

| Area of Interest | Use frontal view only | Add eye spacing from side view |
|---|---:|---:|
| Comparable front view overall | 0.0153 W | 0.0148 W |
| eye area | 0.0236 W | 0.0199 W |
| cheek | 0.0176 W | 0.0167 W |
| nose | 0.0122 W | 0.0128 W |

When using only frontal landmarks, the horizontal absolute error average for the right skin projection outline was 0.0061 W (frontal), 0.0340 W (45°), and 0.0132 W (lateral). This metric evaluates only the outermost skin point at each height. Separate verification is required to confirm accurate alignment of the inner eye region.

When using the same four frontal landmark presets, the side skin outline error decreased from 0.0146 W to 0.0132 W, while the average depth error across the nose region slightly increased from 0.0119 W to 0.0122 W. Since individual nose depth cannot be determined from a single frontal view, these two metrics are evaluated separately.

### How similar does the iris look when rotated?

Project the near-side iris parallel to the skin and sclera, excluding the occluded regions. Compute IoU as the ratio of the overlapping area between prediction and preset exposure regions to the combined area of both exposure regions. An IoU of 1 indicates perfect alignment. In this experiment, only the eyelid skin and sclera are considered for occlusion. This differs from the previously measured eyelash-inclusive exposure rate and metric.

| Input | Front | 30° | 45° | 60° | Side |
|---|---:|---:|---:|---:|---:|
| front landmark | 0.865 | 0.848 | 0.828 | 0.795 | 0.551 |
| horizontal distance visible from front and side view | 0.865 | 0.861 | 0.854 | 0.836 | 0.679 |
| Frontal + Actual 3D Iris Center Depth | 0.865 | 0.862 | 0.855 | 0.837 | 0.680 |

The last line is a diagnosis assuming knowledge of the actual iris depth; this value is typically unobtainable in standard frontal input. The side distance in the second line was measured between the nasal bridge and the visible iris segment at the same height, matching the three-point specification by the user on screen. Verification was performed using geometric measurement, thus excluding variations in the reference image pose, artistic distortion, or click errors.

In the worst case, the side view score was 0.286; improving eye front-back positioning raised it to 0.646. Among the four shapes, three improved, but one dropped from 0.631 to 0.625. Even with proper center alignment, mismatched iris width and slope, and outer corner spacing can result in reduced overlap. Therefore, always check front, 45°, and side views together, and revert adjustments as needed.

### Check with a real frontal image separately

Compared the manually annotated approximate positions of the initially estimated points from the three existing design front-crop sections with the provided preset locations. The average positional error of the iris center on the screen's right side was 0.0265 W, with a maximum of 0.0731 W; the chin tip averaged 0.0124 W, the nose tip 0.0129 W, and the mouth center 0.0135 W. The maximum error in facial width itself was 0.0923 W. This underscores the necessity of first reviewing the facial outline and iris position after automatic estimation.

![Three initial fits from front-view references](Fitting.png)

The cross section was derived from the same image used for region selection and was also applied to detector tuning. This is not a task requiring precise manual landmark labeling or depth-ground truth validation. The reprojected RMS indicates how closely the current parameters follow the user-placed points. Even if initial detection is incorrect, the reprojected error can remain small.

## 8. Scope of Implementation and Verification Checklist

- The current parametric face uses 68 base controls and 213 additional controls. Use the connected head and body workflow for the back of the skull and the neck. Earlier comparisons in this document describe their respective test configurations.
- The shipped face OBJ contains 18,846 vertices, 17,506 quads and 1,144 triangles. The GLB contains 36,156 triangles. The skin and sclera have separate aligned boundaries. The face mask is open at the back.
- Checked the valid face area and finite coordinates of the entire skin and one eye component across the base shape and 3,500 variations. Excluded inward-folding whites when checking for flipped triangles in front-facing projection. Included whites in the 3D geometric face area verification.
- To verify the lateral edge of the temple, adjusted the eye socket, surrounding eye area, volume of the cheek, and outer cheek retraction to their minimum and maximum values, comparing the 341-height at left-right boundaries; the difference from the baseline was 0. Even when changing outer cheek retraction, the comparison curve at X = 0.50 W remained unchanged.
- Linearly interpolated between open and nearly closed eyes from 3 basic presets, 4 depth-increased fitting variants, and 6 frontal initial fittings. Checked 154 states across 14 shapes with 11 stages each. Excluded pairs sharing the same skin-iris intersection, and verified no triangular intersections occurred between skin-iris and iris-pupil-reflection regions. No guarantee of intersection-free results for all parameters and all deformation key combinations.
- Re-reads basic GLB/OBJ, deformed-key GLB, and line OBJ in Blender. Confirmed vertex colors and iris local UVs, 8 deformation keys of the base mesh, 0 faces and 9,827 edges of the line OBJ. Lighting and outline of the demo renderer are viewer-only.

Basic and extended presets overlap. To verify predictive accuracy on new faces from different fabrication lineages, separate validation samples are required.
