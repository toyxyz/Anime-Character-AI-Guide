# Six Zones of Eyes and Mouth

[lip line viewer](../Face_Lab.html#six-lines) · [seven shape](Six.png) · [actual mesh and target line](Lines.svg) · [front and oblique views](Preview.png) · [editing procedure](../Engine/AGENTS.md)

**Replaying this example.** From the Engine folder, solve `LinesExample.json` and then `../Lines/Edit.json` in separate new folders. Compare the new runs to each other. The bundled GLB and lash report predate the current exporter.

Example of fitting combining existing facial eye landmarks with the new lip outline. Sample points are designated along the six lip lines, and the model is reduced by 21% in both width and height while aligning positions. This result does not measure overall character consistency. Small canine teeth and tongue patterns are excluded from the fitting target.

| Pupil | Sample Count | Frontal Boundary RMS | Sample Max Error |
|---|---:|---:|---:|
| eye | 29 | 0.33 px | 0.84 px |
| lip | 27 | 0.23 px | 0.66 px |

These values represent the projection distances from sample points to the actual mesh faces in the fitting coordinate system, where the face height is 222 px. Endpoints are counted per section, and shared points are included on both sides. The mouth is estimated at approximately 1.07 px RMS based on the input enlarged image. Thickness and depth are separately verified by rotation.

- Edit.json is the input where the agent directly edits control points. Report.json contains the residuals per sample and the projected coordinates of actual boundary vertices.
- Fit.json contains values for reloading in the viewer. Fit.glb includes 13 keyframes for expression and shape deformation, and Fit.obj consists of 18,076 quads and 884 triangles.
- No unintended intersections were detected outside the intended contact points in the 19-stage intermediate between the example mesh and deformation keys for six additional lip shapes. Verify again if arbitrary deformation keys are mixed or new lines are entered.
