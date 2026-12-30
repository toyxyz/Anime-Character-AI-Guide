# Presumed frontal view from one image

[3D Viewer](Viewer.html) · [6-point](Preview.png) · [Input Example](../Engine/FrontExample.json) · [Estimation Report](Report.json) · [12-Point Verification](FrontCheck.csv)

Used only the frontal view of the original blue-eyed character. Specified the eye and lip outlines and chin line from the frontal view. Used default values for iris and lash styles as examples. Keep separate fitting with side view images.

## Fit with one front view

For a front view alone, use `face-landmarks/v1`. Supply 14 landmarks in `points`. Depth is estimated from 12 presets weighted by frontal proportions. No generated profile is needed. For `face-pair/v1` use visible eye, nose and mouth lines from the side.

```sh
node agent.cjs FrontExample.json front-result
node check_front.cjs
```

- `FrontExample.json` includes landmarks, the jaw contour and six segments each for eyes and lips. See frontJob in `agent.cjs --schema`. Set refineEye to true for finer eyelid fitting. Legacy face.cjs front landmarks use the same depth estimate.
- The nose tip is estimated using the preset protrusion ratio relative to the length from eye level to the chin end. The forehead, nasal bridge, eye socket, iris retraction, and lip-chin positioning are determined using the preset distribution and existing common surface. Reduce lateral face correction for short faces and narrow lips. Do not enforce mouth retraction for widely open mouths.
- Supply known depth values in parameters or exclude them with lock in agent.cjs. Set depthPrior to off to disable inference. Inspect depthPrior.inferred and weights in Report.json. For front-only fitting, after.profileRmsPx is null.
- Check the frontal eyes and mouth, then verify the Preview.png and the viewer's oblique, vertical, and side views. Pay special attention to the nose bridge width, lip contact point, and facial contour. In the viewer's image fitting, preset depth estimation is enabled by default. Side correction primarily adjusts the iris position slightly. When opening a saved model, the estimated values are not reapplied.


## Internal Comparison Using Frontal Input Only

Excluded one out of twelve presets and estimated using the remaining eleven. Projected only frontal positions of eyes, jawline, mouth, and nose, using a common brow height value. Side coordinates, nose projection, and iris depth were not input. The common base surface and coefficient adjustment used the same dataset. This test is an internal comparison based on given frontal landmarks and does not include image recognition errors.

Set facial horizontal width to 100, and calculated the average absolute error across 53 horizontal and 63 vertical facial cross-sections where skin cross-sections are comparable. The outline was compared using projected outer boundaries at the same height.

|Comparison Area|Default|Frontal Preset Estimation|
|---|---:|---:|
|eye socket area|2.262|2.038|
|nose vicinity|1.796|1.822|
|cheek|2.642|2.407|
|lip area|2.795|2.425|
|whole skin|2.450|2.263|
|30° outline|1.792|1.792|
|45° outline|1.677|1.698|
|60° outline|2.005|1.896|
|90° outline|2.175|2.090|

Skin error reduced across 9 out of 12 cases; average error increased slightly around the nose and at 45-degree outline. 2D side view considers only visible lines of eyes, nose, and mouth. Oblique measurement values are applied to the respective areas.
