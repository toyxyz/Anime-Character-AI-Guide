# Face-type 3D fitting

[Editor](Face_Lab.html#faces) · [Surface Comparison](Surface_Fits.png) · [Outline Comparison](Contours_Check.png) · [Top Down Skin](Surface_Clay.png) · [Detailed Metrics](Data/SurfaceCheck.csv)

Fitted 12 face presets into a common mesh structure. A symmetric frontal face created based on the proportions and cross-section of the presets. Does not include original mesh, texture, or expression rig.

## What can be adjusted?

Adjust depth and protrusion of the nose and mouth, refine the nasal bridge curve, side depth, and nose tip sharpness, with the nasal bridge deformation most clearly visible on the lateral edges. When applying changes to only parts of the eyes and face, other areas may retain their original shape and thus differ from the below values.

## Shape Comparison

The average absolute error of the face width at eye level is set to 100. Lower values indicate closer alignment with the preset surface. Displays previous value → new value per iteration. Clicking a number opens the individual GLB file.

| Number | Skin depth | Front width | 45° outline | Side profile outline | Setup |
|---|---:|---:|---:|---:|---|
| [01](Styles/Ratio_01.glb) | 1.230 → 0.676 | 0.338 → 0.329 | 0.815 → 0.262 | 0.838 → 0.530 | [JSON](Styles/Ratio_01.json) |
| [02](Styles/Ratio_02.glb) | 0.979 → 0.643 | 0.362 → 0.201 | 1.890 → 0.433 | 0.803 → 0.397 | [JSON](Styles/Ratio_02.json) |
| [03](Styles/Ratio_03.glb) | 1.067 → 0.424 | 0.357 → 0.251 | 1.219 → 0.346 | 0.661 → 0.377 | [JSON](Styles/Ratio_03.json) |
| [04](Styles/Ratio_04.glb) | 2.087 → 0.859 | 0.445 → 0.416 | 1.220 → 0.297 | 2.424 → 0.843 | [JSON](Styles/Ratio_04.json) |
| [05](Styles/Ratio_05.glb) | 2.993 → 1.098 | 0.289 → 0.175 | 0.782 → 0.596 | 2.564 → 1.274 | [JSON](Styles/Ratio_05.json) |
| [06](Styles/Ratio_06.glb) | 1.222 → 0.659 | 0.330 → 0.256 | 1.097 → 0.319 | 1.201 → 0.540 | [JSON](Styles/Ratio_06.json) |
| [07](Styles/Ratio_07.glb) | 2.161 → 1.026 | 0.376 → 0.289 | 0.971 → 0.276 | 1.969 → 1.111 | [JSON](Styles/Ratio_07.json) |
| [08](Styles/Ratio_08.glb) | 2.813 → 0.990 | 0.526 → 0.488 | 1.319 → 0.605 | 2.953 → 1.097 | [JSON](Styles/Ratio_08.json) |
| [09](Styles/Ratio_09.glb) | 2.594 → 1.047 | 0.466 → 0.384 | 0.801 → 0.483 | 2.189 → 0.950 | [JSON](Styles/Ratio_09.json) |
| [10](Styles/Ratio_10.glb) | 4.396 → 0.858 | 0.326 → 0.191 | 2.129 → 0.374 | 4.561 → 1.138 | [JSON](Styles/Ratio_10.json) |
| [11](Styles/Ratio_11.glb) | 1.743 → 0.744 | 0.233 → 0.243 | 1.885 → 0.287 | 1.732 → 0.807 | [JSON](Styles/Ratio_11.json) |
| [12](Styles/Ratio_12.glb) | 1.943 → 0.734 | 0.514 → 0.402 | 1.723 → 0.549 | 1.362 → 0.630 | [JSON](Styles/Ratio_12.json) |
| average | 2.102 → 0.813 | 0.380 → 0.302 | 1.321 → 0.402 | 1.938 → 0.808 |  |

Cut triangles from 32 horizontal cross sections that do not overlap in fitting and height, calculating skin depth within 72% of the bilateral half-width, excluding the eye region, lip line area, and surface-free zones. Frontal half-width is limited to the depth of the lower facial cross section to reduce ear influence. Oblique and lateral views use the projected outer boundaries of each cross section. The contour comparison image was widened horizontally to clearly show differences. The table measurements did not apply any magnification.

Compared to initial fitting, the average skin depth across 12 presets and cross-sectional errors at two angles were reduced; preset 11 showed a slight increase in frontal half-width error, and preset 05 had the largest lateral error. Local differences in lip line or eyelid cannot be assessed solely by average values. These results reflect fitting errors measured at different heights on the same face, and do not indicate the accuracy of automatic restoration using a single image.

12 eye opening states, intermediate and nearly closed, combined with two types of low and sharp nose shapes to produce 66 intermediate values, totaling 114 states were examined. Triangular cross-sections at adjacent faces, lip contact points, and boundaries shared between whites, oral walls, and skin were excluded. No triangular cross-sections were found in the examined states. Random slider combinations were not verified.
