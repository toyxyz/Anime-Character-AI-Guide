# Shadow from under the eye to the cheek

The table and diagram record the cheek surface normal adjustment. Subsequently, the geometric boundary where the temple meets the cheek was also modified.

[02 Zoom View](Face_Lab.html#cheek) · [01–04](Cheek_01.png) · [05–08](Cheek_05.png) · [09–12](Cheek_09.png)

![02 Front-Back Comparison](Cheek_Compare.png)

The transition where the ring around the eyes connects to the cheek's regular faces occurs due to differing face sizes and orientations between adjacent faces. By blending the normals calculated from averaging face normals in this region, only a single line becomes brighter than its surroundings. Now, both regions compute tangent planes from the same continuous surface to derive normals, and the face normal transition occurs only at the outer edge. Lighting and facial outline are preserved.

Verify that vertex coordinates, triangle connectivity order, and deformation key position changes in the exported GLB match those of the previous version. Keep the stored normals in the file.

## Left and right cheek normal vector check

Checked the 26~46% range of distance from eye level to chin, and the 80~96% range of facial width half-width. Re-measured surface depth at intervals of 0.0002 times facial width from vertex positions stored in GLB. Displayed the maximum angle difference between the normal vector and the direction perpendicular to the tangent plane. Does not represent error relative to reference image or skin curvature.

| Number | Number of Check Vertices | Before Correction (°) | After Correction (°) |
|---|---:|---:|---:|
| 01 | 88 | 4.24679 | 0.00008 |
| 02 | 82 | 3.62369 | 0.00006 |
| 03 | 84 | 3.20700 | 0.00008 |
| 04 | 82 | 3.73702 | 0.00009 |
| 05 | 92 | 3.40365 | 0.00008 |
| 06 | 86 | 3.19752 | 0.00007 |
| 07 | 88 | 2.84753 | 0.00006 |
| 08 | 82 | 4.94228 | 0.00010 |
| 09 | 86 | 4.02904 | 0.00009 |
| 10 | 82 | 3.27121 | 0.00008 |
| 11 | 80 | 3.67472 | 0.00008 |
| 12 | 82 | 3.49465 | 0.00008 |
