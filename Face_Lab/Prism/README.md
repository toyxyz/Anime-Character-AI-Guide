# Vertical pupil · Face fitting

[3D Viewer](Viewer.html) · [Compare with Original](Source.png) · [Compare with Generation Reference](Comparison.png) · [Six Angles](Preview.png)

Generated frontal and lateral auxiliary drawings from the original image. Estimated hidden portions of the chin, brows, lateral mouth, and jaw depth. Interpreted the deep shadow on the nose as lighting. The outer corner of the eye is slightly sharper than in the auxiliary drawings.

Frontal face, eyes, brows, lashes, and simple oral region included. The face mesh is open at the back, with ears, hair, and neck excluded. The GLB contains vertex colors and 11 deformation keys. The OBJ has 18,076 quads and 884 triangles. Both formats were reloaded and verified in Blender.

Before and after forehead and nasal bridge correction](Forehead.png) · [Adjust side surface curve](Viewer.html#brow-detail)

[Cheek improvement before and after](Cheeks.png) · [Frontal view zoom](Viewer.html#cheek-detail) · [Cross section analysis](Sections.md)

[Side View Comparison](Profile.png) · [Curved Overlay](Profile.svg) · [Side View Viewer](Viewer.html#profile-detail)

Added six curves to the original proportional fitting, supplemented the forehead and nasal bridge with estimated curves. Among the 16 side points, excluding 3 points in the relevant section, the lateral RMS of 13 points is 1.51 px, and the current side projection width of the lip line is 7.51 px—shorter than the reference diagram's 14.60 px—and constrained the mouth corner retraction to preserve cheek volume along the oblique view. The frontal landmark RMS increased from 0.46 to 1.11 px. A warning regarding the nose tip and lip contact height was noted and recorded in the report. The frontal chin line is 0.95 px. The section-wise values in the comparison image were measured along the lines specified in the generated image. The initial part of the nasal bridge was estimated. The topmost "before" output corresponds to the initial frontal initialization. The curve-specific "before" values refer to the previous version of the full proportional fitting.

The upper and lower lips maintained separate boundaries. Cross-sections were checked across 9 states of eyelid closure and mouth opening, 11 endpoint positions of the base mesh and deformation keys, and 19 midpoint values per key. No intersections were detected, excluding adjacent faces and intended contact boundaries.

[Execution Procedure](../Engine/AGENTS.md) · [Input](Job.json) · [Error and Mesh Statistics](Report.json)

```sh
node ../Engine/agent.cjs Job.json new-fit
```

This command runs in the folder where this document is located. In the viewer, selecting the vertical pupil adjustment for shape editing resets it to the initial value.
