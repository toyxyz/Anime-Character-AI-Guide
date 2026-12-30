# 2D Side Reference Fitting · Azure

[3D Viewer](Viewer.html) · [Six Angles](Preview.png) · [Curve Comparison](Profile.svg) · [Inspection Results](Report.json) · [Input](Job.json)

## Using a 2D side view

Select `profileMode: "exact"` only if the user explicitly requests perfect alignment with the side view. Both the provided settings and the generated image default to `features`. Do not switch to precision mode based solely on pixel differences between the side view and the output.

1. Fit 3 upper and 3 lower curves for eyes and lips from the frontal view, maintaining the chin line and nose tip to lip height. Use `face-landmarks/v1` if only the frontal view is available.
2. For a profile, use `face-pair/v1`. Set direction and scale from the bridge at eye level, the visible iris center and the lowest point on the chin. Use the chin for height only. Initialize socket, iris, nose, mouth, cheek and chin depths from 12 presets weighted by frontal proportions. Never copy unobserved depths from another example.
3. Use only the bridge-to-iris distance to place the eye in profile. In `profileArcs`, supply visible curves in order from top to bottom, `bridge`, `underside`, `philtrum`, `upperLip` and `lowerLip`. Keep the forehead, jaw return and mouth corner depth from the preset. Adjust local nose and mouth depth while preserving their heights in the front view.
4. Skip hidden segments. In estimated, mark generated profiles with profile.generated and obscured bridges with profile.bridge. Generated profiles have less influence. Use named curves when present. Otherwise, use silhouette from eye level to the lower lip. Without either input, only iris spacing contributes.
5. In Report.json, inspect depthPrior for the front estimate, sideGuidance for the curve sample counts and iris correction, and differences for large discrepancies. Measure profileArcs error against the original image. Check cheek volume, temples, nasal ridge and lips from oblique, upper and lower views. The viewer uses three landmarks to adjust iris spacing.
6. Precision mode needs 4–128 profile points in silhouette. Only this mode fits forehead and chin depth and the length of the lip line in profile. depthPrior defaults to auto. Use parameters and lock to retain measurements from other views.

```sh
node agent.cjs GuidedExample.json new-guided
node check_guided.cjs
```

