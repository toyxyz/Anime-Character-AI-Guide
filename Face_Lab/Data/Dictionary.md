# Data Preset

All tables are UTF-8 CSV. A~D are the initial neutral presets of 4 types. Equal weights were assigned to each shape during aggregation. Image-based estimation experiments were aggregated separately.

**Units.** W is half the skin width at eye level. H is the vertical distance from eye level to the chin tip. Align the left and right skin landmarks and calculate `W = hypot(right.x - left.x, right.y - left.y) / 2`. An 83 px span gives `frontHalfWidth = 41.5` px. Divide pixel offsets by W for normalized coordinates. X runs laterally, Y vertically and +Z toward the front. The origin is the skin midline at eye level. Compare eyes with outward as positive X. Angles are in degrees. Ratios and counts are dimensionless. The iris table uses W and H locally for iris width and height.

## Metrics.csv

`quantity` is a metric; `A` to `D` represent shape-specific values; `min`, `median`, and `max` denote minimum, median, and maximum values. The frontal view iris is determined by the widest horizontal face among the separated faces positioned near the eye area. Basic eye dimensions are the average of left and right sides. Cross-section and joint movement are measured with reference to the right side of the screen.

### Pupils and irises

| metric | definition |
|---|---|
| X, Y, Z | Frontal bounding box center of the iris in X·Y, and the Z-depth of the iris face at that point |
| W, H, aspect | Frontal width of the iris, total height, height/width |
| inner, outer, rimW | X-coordinate of the iris center to the skin boundary on the inner and outer sides and their difference |
| top, bottom, rimH | iris center X to skin boundary Y at top and bottom and their difference |
| Zupper, Zlower, edgeDown | Depth of front-back intersection and the value obtained by subtracting lower from upper |
| dxRim, lidAngle | The difference in depth between the inner and outer intersection points, calculated as atan(edgeDown / rimH) |
| apertureMax, apertureSlope | Maximum X-width across the boundary and the Y difference between the two endpoints. slope is the height difference from the outer to the inner end, not an angle |
| apertureCenter, apertureUpperCenter | Average X and average Y of the inner and outer X-peak points. The latter is not the average of the entire upper eyelid. |
| nSeam, seamErr | Number of vertices along the skin boundary of one eye, maximum distance from the boundary to the nearest white area |
| irisFaces, scleraFaces | left or right iris and sclera triangular face |
| irisRatio, irisOver | main iris width / rimW, main iris height / rimH |
| cupW, cupH | Divide the width and height of the bounding box of the entire white area by the total length of the skin opening respectively |
| upperReturn, lowerReturn | The vertical cross-section through the iris center's white part extends further above and below the aperture |
| ZiBase, irisWhite | White center Z along XY axis of the iris, value obtained by subtracting the iris Z from the corresponding white Z |
| atPlane, irisFromPlane | Y = +0.35 W and −0.30 W skin line, iris center height Z, value subtracted from iris center Z |
| rimDrop | The value obtained by subtracting the average Z-coordinate of the intersection points of the two eyelid surfaces from the Z-coordinate of the shared horizontal line |
| irisSeamDrop | The Z value of the iris center, calculated as the difference between the iris center's Z coordinate and the average Z of the intersection point of the two eyelids, when the iris center's X, Y coordinates are set to 0 at the average Z of the intersection point of the two eyelids |
| sagH80, sagV80 | average depth subtracted from the depth at radial ±80% points from the iris center along each axis |
| concaveH, concaveV | Negated values of the two. Positive values indicate inward centering |
| angleH80, angleV80 | Two angles calculated from the opposite point at ±80% radius. Positive for outward retraction in horizontal direction, positive for upward movement in vertical direction |
| upperAngle | −angleV80. Positive value when the upper part extends forward |
| rimAngleH, rimAngleV | The horizontal and vertical slopes of the plane fitted to the outer rim of the iris. Positive values indicate outward retraction and upward protrusion, respectively |
| throughRim, throughSkin, throughLash | Ratio of the eye iris area within the opening boundary in frontal projection, ratio of the structure positioned in front of skin and white, considering also the lashes coverage |
| skinCovered | The column name for compatibility. The ratio of the exposed iris area outside the opening, divided by the total iris area, when the iris extends forward beyond the skin and white of the eye |
| irisVisibleH | Frontal vertical range of iris visible beyond skin and sclera / total height |
| uvNrmse | Affine regress the front XY iris UVs, divide the residuals by the ranges of U and V respectively, and take the RMS of 2D distances |
| planeRmse, parabolaRmse, innerN | Plane and quadratic depth fit RMSE and vertex count within normalized elliptical radius 0.96 |
| glintFront, glintN, glintSize | Median distance from glint center to iris in front, number of valid candidates, maximum horizontal span of candidates / iris width. Aggregated by left-right average |
| dominant | The value of the component whose weight, summed across all vertices of the iris apex and divided by the total number of vertices, is the largest |

### Skin

| metric | definition |
|---|---|
| Hface | Distance from eye level to the lowest point of the chin, expressed as H in units of W |
| wBrow, wCheek, wJaw | Y = +0.30 W, −0.35 H, −0.72 H from maximum skin width |
| browAt35, upperAt25, cheekAt30, cheekAt40 | Fix to iris center X and set Y = +0.35, +0.25, −0.30, −0.40 W measured from skin Z |
| cheekPeakY, cheekPeakPct, cheekCrownZ | X = 0.50 W from the chin length 26~62% divided into 361 height levels to find the maximum Z point's Y, −Y/H, Z |
| cheekFull | Maximum Z difference above the straight line connecting both ends of the section |
| cheekMid, faceTurn | Y = −0.40 H, X = 0.50 W from skin Z, then subtract Z at X = 0.75 W |
| noseY, noseZ, nosePct | Y, Z, and -Y/H of the most anterior vertex from the skin |
| lipY, mouthWidth, lipPct | Y-coordinate of lip boundary box center, horizontal width, −Y/H |
| noseRise, bridgeHalf | Z difference from nose tip height at X = 0 to 0.30 W, the X position where the difference halves from the center |
| normCheek, normFore | The median angle between the area-weighted geometric normal and the stored normal from the cheek and forehead. First align the normal direction |
| changeGeom, changeRaw | median angle difference of edge end normals at the ball area. applied separately to geometry and stored normals |

The normal comparison region is defined as |X| < 0.76, −0.48 < Y < −0.22 for the forehead with |X| < 0.74, 0.40 < Y < 0.76, and only valid normals pointing forward are accumulated.

### Eye Closure and Verification

| metric | definition |
|---|---|
| closedArea, aperture | Selected bilateral closed candidate areas, larger remaining projected face area ratio, average vertical width from 21 positions on the right eye screen |
| seamDeviation | maximum difference of displacement vectors applied at the correspondence points between skin and sclera |
| upperMove, lowerMove | Average Y displacement of boundary points in the open eye where Y > 0.07W or Y < -0.07W. Downward movement is negative |
| irisMove, whiteMove | maximum displacement distance of the main iris and average displacement distance of the sclera region |
| templeMove, cheekMove | average displacement distance of the right temple and cheek landmark points on the screen |
| iouFront, iouProfile | Fitting of frontal landmark points at 0° and 90° viewing angles with iris visibility region IoU |
| iouProfileSide, iouProfileZ | Add 90° IoU after adding the distance or actual depth from the iris center to the side view |

## Sections.csv

Split by `shape` and `section`, then sort by `order`. Connect `coord1` and `coord2` sequentially. Since white areas represent folded cross sections, re-aligning with only the first coordinate would break the cross section.

| section | coord1 | coord2 |
|---|---|---|
| cup, iris | Y from center of iris X | Z of each surface. Resampled at equal arc lengths in order from bottom end |
| brow, lid | same X extending outward from upper and lower eyelid in Y | skin Z |
| sagX, sagY | distance/radius from center of iris axis | average Z of both sides at same radius minus center Z |
| cheek, relief | −Y/H | X = 0.50 W of skin Z, or difference from front to back edge |
| turn | X | Y = −0.40 H of skin Z |
| width | Y | maximum skin breadth at this height |
| profile | eye below is Y/H, above is Y/W | maximum skin Z at that height |

## Prediction Verification Table

[Prediction.csv](Prediction.csv) uses only the landmark points extracted from frontal projection. [SideCue.csv](SideCue.csv) adds the side skin outline and visible iris spacing value. [DepthCue.csv](DepthCue.csv) includes the actual iris center Z value for comparison. `mean` represents the arithmetic average of the results across shapes.

- `common` is the ratio of valid presets with skin models. X is ±0.85 W, Y is from −0.86 H to +0.72 W, using a 381 × 361 grid, keeping only the inner 90% of each preset height.
- `skin`, `orbit`, `cheek`, `nose` behind the `Mean` and `P90` are the mean and 90th percentile absolute Z-errors of common skin. Eyes have 0.20 < |X| < 0.865 W, |Y| < 0.23 W. The cheek has 0.31 < |X| < 0.76 W, −0.58 H < Y < −0.26 H. The nose has |X| < 0.16 W, −0.45 H < Y < 0.
- The numbers after `edge` and `edgeP90_` represent viewing angles. The absolute X-value difference of the right end of projected skin at height 297 is averaged or summarized at the 90th percentile.
- `irisIoU` is the intersection-over-union of the visible iris regions in close-up eye views. `irisAreaRatio` is the ratio of the model's visible face area to the preset's visible face area. It is calculated on a 281 × 211 orthogonal projection grid, accounting for skin and sclera occlusion. Lighting, lashes, and texture alpha are excluded.
- [Validation.csv](Validation.csv) evaluates **only the aggregated splines**. It uses the preset vertical landmark points and height-based width alignment from one facial side, with common lateral coordinates at 90% inward and common vertical coordinates between −0.88 and 0.85. The area-weighted depth error was calculated, thus the validation and evaluation region above for the complete model differs.
- [ImageFit.csv](ImageFit.csv) is a separate summary comparing automated initial estimation and manual approximation for six original frontal crops. The iris center, chin tip, nose tip, and lip point positions are expressed as distances, iris horizontal radius and aperture height, and face width as absolute length differences, divided by the manually defined reference width for each image. This is not an independent test for new images.

## Eye shape expansion preset and test

[FaceRange.csv](FaceRange.csv) is a 12-row file that consolidates measurements of both eyes and the face, removing duplicates, with rows 01–12 ordered by decreasing H value. Initial A–D labels do not correspond to the numbers. Overall proportions are described in [Extended Research](../Eye_Forms.md).

| Temperature | Meaning and Unit |
|---|---|
| id, files | anonymous sequence number, number of files grouped by identical shape |
| height, w35, w72, w90 | Distance from eye to chin H and horizontal widths at 0.35H, 0.72H, and 0.90H below the eye. Unit: W |
| cheekZ, cheekBack | 0.40 H below with a skin depth of 0.50 W and retraction from 0.50 W to 0.75 W. Unit: W |
| eyeX, eyeW, eyeH | The horizontal midpoint, horizontal width, and vertical height of the skin opening's two ends. Unit: W |
| openness, slant | vertical width / horizontal width and Y difference at both ends. The back value is W, with positive values indicating the outer side is above |
| irisRatio, irisOver | iris width / eye width, iris height / eye central height |
| irisW, aspect | iris overall width, overall height / width |
| yawI, leanI | outward retraction angle at 80% horizontal radius and upward projection angle at 80% vertical radius. units in degrees |
| inset | average Z difference between iris Z and upper and lower eyelid Z at the center of iris X, relative to eye level |
| basin | depth from the center of the iris to the sclera behind the iris. W |
| bowl, bowlV | Z mean difference between 80% radial and central Z positions. W |
| lidAngle | The slope angle measured as the front-back difference between the upper and lower boundaries from the iris center. Positive value if the top extends forward. Unit: degree |
| socket | The depth value derived by subtracting the average depth of the upper and lower boundaries from the depth at which the line between the iris center X and 0.35W above and 0.30W below the skin surface crosses the eye level. W. Leave blank if the skinless cross section is provided |
| outerDrop, seam | Inner corner Z minus outer corner Z, and the mean across both eyes of the maximum distance from a skin rim vertex to its nearest sclera vertex, in W |
| widthMAE | Average absolute error of half-width measured at 25%, 35%, 45%, 55%, 65%, 72%, 80%, 90% positions from below. W |
| rimY_MAE, rimY_peak | Average and maximum absolute vertical errors after aligning the central height at the 84-point iris width baseline |
| rimZ_MAE | Mean absolute error in depth from the same 84 landmarks. W |
| cheekZ_error, cheekBack_error | The difference between the preset values and the model's cheek depth and lateral retraction amount. W |

[ApertureCheck.csv](ApertureCheck.csv) contains coordinates extracted and refined from the boundary of each eye, normalizing positions from the inner corner to the outer corner of the eye using (1 - cos(π j / 42)) / 2. Even indices j and the central point j = 21 are used for fitting; the remaining 20 positions' upper and lower 40 points are designated as held_pts. ellipse is an elliptical model adjusting lateral curvature and narrowing degree, while arcs are divided into three segments vertically and horizontally. mae is the average error, peak is the maximum vertical absolute error, and all values are normalized by eye width.
