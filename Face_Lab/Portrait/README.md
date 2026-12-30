# Vertical Eye · Face Fitting

[Nose shadow comparison](Nose.png) · [Temple enlargement](Viewer.html#temple) · [Front-back comparison](Temple.png) · [Left-right six angles](Temple_Angles.png)

[Open Face](Viewer.html) · [Front and Side Comparison](Comparison.png) · [Three Views](Render.png) · [Surface and Expression Check](Surface.png)

The face, eyes, brows, and lips and oral cavity are the targets. Hair, ears, occipital region, and neck are excluded. Two viewpoints are aligned from the eye level to the chin in the frontal view. The lateral view is derived from the frontal estimation. Interpretations have been applied to the retraction of eyes and glabella, and the depth from chin to mouth. The lateral iris and lip line appear narrower compared to the generated image.

## Adjustment

**Shape Adjustment → Nose & Mouth → Nose Hole Shadow** is set to default 0. Increase the value only when necessary for the reference image.

Select the vertical-eye shape preset to revert to initial fitting. Adjust height and width of the eye shape, and modify the individual lashes and cross section of the 3D eyelashes. Expand the lower jaw and cheek roundness at the tip without altering the lower jaw width. The JSON can be reloaded from the export menu.

- The GLB file contains 10 deformation keys including vertex color, eye closure, and mouth opening. The OBJ file has 16,716 quads and 804 triangles. Both formats were reloaded and verified in Blender.
- The RMS error between the manually placed 14 landmarks in the frontal view and the projected model positions is approximately 0.70 px. The landmark coordinates are recorded in [table](Points.csv). The face width and brow were estimated based on hair coverage, and the bilateral facial outlines were used for coordinate alignment. The overall surface error for the fitting points was not measured.
- Checks covered 5 stages of eye closure, 4 mouth openings, the base, the endpoints of 10 morphs and 19 intermediate samples. No unintended triangle intersections were found after excluding adjacent faces and intended contact. Untested combinations of extreme morph values can still intersect.
