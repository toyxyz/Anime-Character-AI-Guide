# Preset 12 Types of Surface Inspection

[Face Selection](Face_Lab.html#faces) · [Upper Cross Section](Face_Lab.html#surface) · [Lower Cross Section](Face_Lab.html#under) · [Section-wise Values](Data/SurfaceTurns.csv)

![Imaginary·cheek·chin representative comparison](SurfaceTurns_Compare.png)

The top of each column shows the original version before correction of the forehead and chin, while the bottom shows the modified version. You can compare the forehead stripe, the diagonal line on the cheek, and the vertical groove from below the lip to the chin.

| preset | six points after modification | four points before and after modification |
|---|---|---|
| 01–04 | [Six Points](Surface_Turns_01.png) | [Front-Back Comparison](Surface_Pairs_01.png) |
| 05–08 | [Six Points](Surface_Turns_05.png) | [Front-Back Comparison](Surface_Pairs_05.png) |
| 09–12 | [Six Points](Surface_Turns_09.png) | [Front-Back Comparison](Surface_Pairs_09.png) |

Rotation order: forehead (−58°, +35°), mouth and chin (+11°, −8°), top view of the chin (−37°, +29°), bottom view of the chin (+66°, −21°), side view (+90°, 0°), front view (0°, 0°). Comparison conducted at each viewpoint under identical lighting and scale.

## Shape Editing

Interpolated a large surface along horizontal and vertical lines, compensating for volume reduction via averaging; for the narrowing region at the chin, adjusted depth from center to both sides using a single arc. Maintained separate transition between eye socket and nasal bridge, and aligned the lips with separated upper and lower vertices. Refitted each face's depth.

## Size where slope reverses over a short section

Set the facial width to W and measured the skin surface of the GLB in front view at intervals of 0.01W, excluding the orbital and periphery regions. After smoothing with a standard deviation of 0.0145W, compare the slopes at three positions spaced 0.04W apart in both horizontal and vertical directions. When the direction of slope change reverses, record the smaller of the two changes. For the region with the larger change, compute the 99th percentile across areas. This value serves as a supplementary indicator for local irregularities and may reflect the intended surface curvature. Excluded from the lip region is the lip boundary.

| Number | Forehead (°) | Cheek (°) | Lip area (°) | Chin (°) |
|---|---:|---:|---:|---:|
| 01 | 0.000 → 0.000 | 0.370 → 0.249 | 1.443 → 1.207 | 1.278 → 1.525 |
| 02 | 0.136 → 0.191 | 0.861 → 0.557 | 4.019 → 2.125 | 0.965 → 0.976 |
| 03 | 0.000 → 0.000 | 2.188 → 1.595 | 1.755 → 1.144 | 0.707 → 0.814 |
| 04 | 0.820 → 0.182 | 1.535 → 1.192 | 2.287 → 2.003 | 1.632 → 0.473 |
| 05 | 0.345 → 0.086 | 1.429 → 1.056 | 2.795 → 1.619 | 1.644 → 0.540 |
| 06 | 0.513 → 0.102 | 1.579 → 1.162 | 1.975 → 1.125 | 1.212 → 0.572 |
| 07 | 0.263 → 0.058 | 1.858 → 1.066 | 3.011 → 2.305 | 0.961 → 1.236 |
| 08 | 0.478 → 0.067 | 3.050 → 1.084 | 1.432 → 1.084 | 1.943 → 0.667 |
| 09 | 0.229 → 0.057 | 1.456 → 0.905 | 1.879 → 1.352 | 2.059 → 0.811 |
| 10 | 0.563 → 0.000 | 1.318 → 0.803 | 3.258 → 1.979 | 4.874 → 1.606 |
| 11 | 0.820 → 0.392 | 0.681 → 0.640 | 1.317 → 1.228 | 1.460 → 0.718 |
| 12 | 0.750 → 0.352 | 1.029 → 0.820 | 1.258 → 1.154 | 1.213 → 0.378 |
| average | 0.410 → 0.124 | 1.446 → 0.927 | 2.202 → 1.527 | 1.662 → 0.860 |

The cheek and lip region values were all reduced. The forehead was identical in 01 and 03, and slightly increased in 02. The chin increased in 01, 02, 03, and 07, with the most pronounced reduction observed in 10.

## Preset outline deviation comparison between before and after forehead and chin correction

The preset cross-section average absolute error is displayed as a percentage of W. The measurement method is the same as in [Initial Fitting Comparison](Surface_Fits.md), but the comparison timing differs. The average error for the 45° outline decreased, while errors for skin depth and lateral outline increased.

| item | forehead and chin correction before | after correction |
|---|---:|---:|
| frontal half-width | 0.3021 | 0.3022 |
| skin depth | 0.8045 | 0.8131 |
| 45° outline | 0.4262 | 0.4022 |
| side outline | 0.7044 | 0.8078 |
