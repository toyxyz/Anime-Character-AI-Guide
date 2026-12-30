# Mouth corner and cheek depth

[Compare at the same angle](Cheeks.png) · [Check in mesh](Viewer.html#cheek-detail)

Compared 12 presets with equal weighting, showing the boundary between mouth and both eyes. Neutral expression reference distribution; not a fixed ratio applicable to all faces.

## Cross section of the surface

From eye level, set the facial width to W. Measure the skin depth from each mouth corner outward to the sides at the same height using the intersection of a triangle and a plane. Express the average depth of both sides as a percentage of W behind the midline of the lips. The median and interquartile range (middle 50%) were obtained from 12 facial types.

| Distance from mouth corner | Reference median | Middle 50% | Previous | Modified |
|---|---:|---:|---:|---:|
| 0.06 W | 6.86% | 4.53~8.63% | 10.38% | 5.09% |
| 0.12 W | 8.16% | 5.77~10.69% | 13.92% | 6.90% |
| 0.18 W | 9.64% | 7.53~11.72% | 17.10% | 9.40% |
| 0.245 W | 11.66% | 10.32~13.51% | 19.88% | 12.86% |

## Structure and Correction

- Expanded neighboring vertices three times from the lip boundary and compared vertex counts across each column; the median vertex count across four columns was 32. The actual configuration varies and this number is not enforced. The original mesh's lip boundary and adjacent columns are preserved, only the depth distribution is modified.
- Compared the mouth corner height with the skin cross section within ±0.085W. In the control group, the local peak median value of the mouth corner was 2.59%W, decreasing to 0.15%W at 0.12W outward, and conversely bulging forward by approximately 0.29%W at 0.18W outward.
- Previously, the lateral lip line was aligned by pulling the cheek forward. After correction, the mouth corner displacement is limited according to lip width, and surrounding facial volume is expanded and smoothed. The lateral lip line became shorter than the reference. The actual retraction from lip center to mouth corner decreased from approximately 50% to 26% of lip width, set below the reference median of about 41%, prioritizing volume.
- This table directly measures the triangular mesh. The cheekCheck in the execution report is a separate metric comparing the preset surface cross-section endpoints to a straight line.
