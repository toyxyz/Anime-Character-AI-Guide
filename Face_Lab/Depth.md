## Depth estimation when only front and side views are available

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


- face-pair/v1 uses 12 face presets when depthPrior is omitted or set to "auto". Values derived from oblique data should be specified in parameters and locked for retention in additional optimization. Set depthPrior to "off" when depth has been sufficiently verified across different angles or when reproducing previous results. face-lines/v1 and the existing Fit.json do not perform re-estimation.
- Prioritize frontal proportions and restrict side view representation to visible eye, nose, and mouth lines. Indicate estimation for directions without reference images. Save the generated side view as "estimated" with "profile.generated". First fit each eye and mouth into six segments. Calculate similarity based on chin width and face height, eye position, width, height, and tilt, iris width, nose and mouth positions, and mouth width. Consider variations of the same skin type as a single category.
- Check the depth of the eye socket and the temple slope, iris retraction, based on the gap between the nasal bridge and iris on the side view. Ensure the concavity of the eye socket does not extend past the orbicularis oculi. Examine the horizontal cross section from beneath the eye, extending to the midline of the face, the lip area, and the chin. Adjust the lip position slightly based on the side view lip line. In basic mode, only limitively supplement the preset retraction and current surface difference from a fully open mouth. Do not enforce this value for open mouths or large expressions.
- Fit the nasal ridge and side transitions from the front. Fit the bridge, underside, philtrum and lips separately in profile. Omit hidden curves and undrawn nostrils. If the start of the bridge is hidden, add profile.bridge to estimated.
- The depthPrior.weights in Report.json are preset numbers with weights, and inferred values are automatically adjusted. Check the alignment of the cheek, nasal bridge, and lip areas at front, side, 30°, 45°, 60° angles, and top-bottom oblique views, including facial shading. Review cheekCheck, profileArcs, and warnings together, and adjust values per region if necessary. Verify automatic estimation, manual specification, and front view preservation via node check_depth.cjs.


## Preset Cross Section Comparison in Original Precision Mode

Used 12 face presets. Left depth adjustment values blank for each face, then estimated the remaining 11 presets. Shared front-view proportions, original central cross-section fitting values, and lateral iris spacing across both conditions. Common base surface and adjustment coefficients were derived from existing data. This result represents internal comparison within the depth-completion function; independent validation on new images requires a separate sample set.

The values below show the average absolute error against presets with facial width set to 100. Skin points present on both sides were compared at 53 horizontal and 63 vertical locations on one face, excluding eye and mouth openings. Regions were divided into rectangular areas where adjacent regions overlap. Oblique and lateral views compared the same-height outer contours.

|Comparison Area|Default|Preset Reference|
|---|---:|---:|
|eye socket area|1.858|1.721|
|nose vicinity|1.733|1.627|
|cheek|1.477|1.338|
|lip area|1.669|1.196|
|Whole skin|1.639|1.481|
|30° outline|1.678|1.682|
|45° outline|1.731|1.627|
|60° outline|1.963|1.761|
|90° outline|0.782|0.781|

Overall skin error decreased in 10 out of 12 cases, slightly increased in cases 1 and 6. The 30-degree outline average also slightly increased, so prioritize the oblique reference image when available. [Face-type values](Data/DepthCheck.csv): "base" refers to default values, "preset" refers to preset references.
