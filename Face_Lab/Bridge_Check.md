# Forehead and nasal bridge surface inspection

[Editor view along the outlined cross-section](Face_Lab.html#surface) · [Original size comparison](Bridge_Compare.png)

Under the same lighting and angle, the top is the previous version and the bottom is the current correction. We softened the horizontal band caused by shallow depth changes from forehead to eye socket. Adjusted the nasal bridge slope on both sides of the nose and the transition width from below the nose to the midface. Realigned the forehead, brow, and nasal bridge curvature, as well as the depth on both sides and the central portion of the nose for each preset.

![Representative Comparison](Bridge_Compare.png)

## 12 presets of zoomed render

[01–03](Bridge_01.png) · [04–06](Bridge_04.png) · [07–09](Bridge_07.png) · [10–12](Bridge_10.png)

Left to right: diagonal upward (−32°, +41°), upper (−6°, +42°), diagonal downward (+34°, −22°), and viewpoint close to side (+87°, 0°).

## Cross section check

Define half the skin width at eye level as W and height from eye to chin as H. Values are before and after modification, in degrees.

- The first column shows measurements of the frontal skin surface of the exported GLB at 0.01 W intervals. The inspection range was from 0.195 W inward from the midline to the eye level at 0.405 H, down to 0.085 H. [99th percentile of lateral and vertical local curvatures](SurfaceTurns.md) was used.
- The following three columns measure the vertical cross sections from the editor's continuous surface. The forehead has 6 sections, while the sides of the nose bridge and the nasion each have 7 sections, sampling 37 heights. The average change in slope is calculated by subtracting the change required for one natural transition direction from the total cumulative slope variation, indicating how frequently the slope changes; even when close to zero, depth and volume are preserved.
- The two measurements differ in direction and spacing. Small differences affect the mesh triangulation and the intended curved surface of the inner eye.

| ID | GLB brow center | Vertical centerline | Sides of nasal ridge | Nose base and philtrum |
|---|---:|---:|---:|---:|
| 01 | 0.937 → 0.910 | 0.214 → 0.000 | 0.000 → 0.000 | 4.247 → 1.418 |
| 02 | 0.241 → 0.194 | 0.861 → 0.742 | 0.077 → 0.000 | 0.784 → 0.616 |
| 03 | 0.552 → 0.294 | 2.047 → 0.038 | 0.000 → 0.000 | 0.376 → 0.375 |
| 04 | 1.695 → 0.406 | 2.016 → 0.000 | 1.927 → 0.010 | 0.000 → 0.000 |
| 05 | 1.318 → 0.345 | 5.233 → 0.336 | 6.874 → 0.490 | 0.005 → 0.000 |
| 06 | 0.750 → 0.311 | 1.068 → 0.000 | 0.000 → 0.000 | 0.000 → 0.000 |
| 07 | 1.376 → 0.380 | 2.051 → 0.010 | 1.096 → 0.149 | 0.000 → 0.000 |
| 08 | 1.305 → 1.583 | 2.501 → 0.026 | 0.460 → 0.000 | 0.000 → 0.000 |
| 09 | 0.263 → 0.104 | 0.248 → 0.202 | 0.666 → 0.159 | 0.000 → 0.000 |
| 10 | 1.452 → 0.282 | 2.051 → 0.025 | 1.686 → 0.000 | 0.000 → 0.000 |
| 11 | 0.994 → 0.346 | 0.926 → 0.000 | 0.117 → 0.000 | 0.000 → 0.000 |
| 12 | 0.766 → 0.303 | 0.900 → 0.012 | 0.000 → 0.000 | 0.000 → 0.000 |
| average | 0.971 → 0.455 | 1.676 → 0.116 | 1.075 → 0.067 | 0.451 → 0.201 |

08 shows reduced vertical folding of the forehead but increased slope change in the horizontal cross-section from the nose to the iris in GLB. 05 has reduced lateral folding at the nose, with some remaining. 01 exhibits the largest change at the lower nose area.

## Difference between preset and cross section

Compared the version with previous forehead and chin correction to the preset; displayed the average absolute error as a percentage of W. [Method for comparing preset cross sections](Surface_Fits.md)

| item | previous | modified |
|---|---:|---:|
| frontal half-width | 0.3022 | 0.3022 |
| skin depth | 0.7978 | 0.8131 |
| 45° outline | 0.4344 | 0.4022 |
| side outline | 0.7417 | 0.8078 |
