# Forehead and cheek surface correction

[Open with this cross section](Face_Lab.html#surface) · [Render comparison](Fairing.png) · [Face-specific values](Data/Fairing.csv)

The first two rows show, from left to right, preset skin, before editing, and after editing. The last row shows the eye shape 04's previous skin, previous face, and new face. All were compared under the same angle and lighting. The reference skin is displayed using the normals calculated from the mesh.

## Change points

Interpolate the cross sections along the nasal bridge sides with curves in the base shape, and set the transition width between forehead and brow differently at the center versus the sides. When depth control of midface, lips, and chin affects the cheekbone simultaneously, blend continuously over a broad range. Near the midline, maintain separate transitions between nose tip and lip line. For the 12 presets, realign depth samples excluding the eye socket, and use vertical slope and frontal, profile, and side outlines together. Increase the gap between upper eyelid line and lash tip.

## When to start surface correction and comparison

Set half the skin width at eye level as W, and distance from eye level to chin as H. Absolute average errors across 12 presets are presented as percentages relative to W. Surface_Fits document differs from the initial version and reference point.

| item | before | after |
|---|---:|---:|
| upper eyelid frontal half-width | 0.321 | 0.302 |
| 45° outline | 0.467 | 0.400 |
| side outline | 0.798 | 0.808 |
| Common skin depth | 0.764 | 0.813 |

The slope change from the glabella at 07 decreased from 51.8° to 26.8°, still differing from the original 12.5°. The maximum slope variation in a short segment at the chin at 10 reduced from 23.9° to 11.2°, differing from the original 13.1°. Individual errors did not fully decrease; all values are summarized in the facial-specific numerical table.

Cut the front cross-section of GLB and original skin at 0.01 W intervals and smoothed with a standard deviation of 0.02 W. The forehead is a vertical cross-section from 0.56 H above eye level to 0.04 H below, offset 0.15 W laterally from the midline. The nasal bridge has a maximum slope difference of 0.08 W between lateral positions at 0.37 W offset and between 0.23 H and 0.68 H below eye level. The absolute sum of slope variations was reduced by subtracting the absolute difference of the extreme angles. Excluded cross-sections at the ends with significant filter effects (0.04 W).

## Transformation Check

Checked eye, skin, and oral features against facial proportions and mid-proportions at 114 points. Interpolated lip opening at 91 cases was evaluated separately with side examples across 7 stages. No triangular cross-sections were found adjacent to faces, shared boundaries, or lip contact points. Separate projection analysis identified 1,347 skin extremities and 54 basic eye-facial combinations. Separate verification is required when multiple keys are applied simultaneously.
