# Front-facing A and T fitting

Use this workflow only after the user selects [Curve-based fitting](README.md#choose-a-body-fitting-method). For Classic, follow the [proportion example](README.md#agent-task).

This workflow targets female anime characters, from SD figures to elongated or exaggerated designs. Fit the face, trace and review the body curves, fit the surface, then place the joints on the fitted sections. Finish the body before adding clothes, hair or accessories.

## Choose the evidence

- Build the comparison set from female characters only. Count each illustration separately, including alternate outfits and SD variants. Record whether the front view is supplied or reconstructed. Keep generated studies separate from measurements of the original.
- Use one standing front view on a plain or transparent background, ideally with both arms clear of the torso. Choose an A or T stance. Crop each view of a turnaround separately. A matching profile can supply depth. Keep the front as the primary reference.
- For an unsuitable pose, request or create a neutral front study if authorised. Preserve the head count, body widths, silhouette, features, expression and drawing style. Check those against the original before using it. Flag drift, obscured parts and newly invented views. A generated view is a working hypothesis.
- Mark the skull crown under the hair, the underside of the chin and the ground at the soles. Exclude headwear, ears, shoe lifts, props and cast shadows. Set a known height explicitly. Pixel scale alone cannot establish centimetres.
- Fit the face first. Check jaw shape, eyes, lids, expression, nose, lips and ear shape. Use preset depth and ear placement at the rear jaw endpoint when unclear. Use a side image for ear placement only on explicit request. Keep the approved face when fitting the body.

## Offline viewer

Open [Curve-based fitting](../Face_Lab.html#curves) or select **Curve-based (surface)** under **Body fitting method** in **Body fit**. Select starting proportions or set **Heads tall**. Use **Fixed topology** to keep corresponding indices between shapes. Leave it off for local quad refinement.

1. Open **Fit a standing reference**, choose **Load front** and optionally **Load profile**. Select **Faces left** for a left-facing profile. Use **Load landmarks** for one or more predictions for the selected view.
2. Save the initial marks. Review **Covered regions** before editing **Body curves**. Drag either side to update both halves. A hollow point has negligible weight. Move it to a visible edge or leave it unweighted. Use **+ Point** and **− Point** for local control. Verify the internal bust arc manually before using **Confirm curve**, which gives the entire selected line full weight.
3. Turn off **Fit** to exclude a line. **Lock** protects the guide from dragging and retracing. For incorrect outlines, use **Joint landmarks** to check the crop centre, height and approximate limb directions. Use **Retrace unlocked** after changing the landmarks or profile direction. Clear clothing widths under **Section measurements**. Save the reviewed marks separately.
4. Choose **Auto (A / T)** or an explicit output stance and select **Fit surface and bind**. Inspect the surface and the projected guides first. Use **Fit report** and **Overlay SVG**. Compare the joints to the fitted body last.
5. Use **Manual rig preview** after the solve. **Preview pose** leaves the rest mesh intact. Inspect both resolutions from the front, side, rear and three-quarter views. Return to the approved A or T stance before dressing.

## Covered regions

Use the scaled base preset wherever the body is hidden. Inspect both sides for hair, a jacket, loose sleeves, a skirt, boots or accessories. Check the affected regions separately in each view. If a tight garment clearly follows the body, clear its check and verify the actual arc. Leave a region checked when the edge is ambiguous. Review neighbouring regions when an opening crosses a curve endpoint.

**Neck and shoulders.** Check the chin tip first. Trace the neck column from the sides of the jaw down to clavicle level, continuing inside the shoulder silhouette. Keep each side straight with at most a slight, constant inward taper. Check the welded ring and subdivision midpoints for bulges. Leave inferred points hollow until reviewed.

Start the trapezius behind the lower neck, above the endpoint of the neck column. Trace a gradual outward sweep over several rings. Its tangent starts nearly vertical and flattens along the shoulder before the rounded cap turns down into the upper arm. Keep the two paths independent throughout their overlap. Measure `neckWidth` above the turn. Check the slope from the front and both oblique views, then verify the chin-to-shoulder drop and outside shoulder width before binding the pivots.

Mark `neck`, `trapezius`, `shoulder` and `upperArm` independently when covered. Keep two points on the exposed cap after a hidden neckline. If a loose sleeve starts below the cap, mark only the upper arm. If it also hides the cap, include the shoulder. Retrace unlocked lines to split an older combined neck guide. Saved fits with the original contour array remain playable.

**Estimate coverage** uses edge support and colour similarity to the lower face. Shadows, patterned fabrics and similarly coloured hair can mislead it. Review the result. A checked region keeps its original marks for editing but excludes those curves and widths from the solve. A clear profile can still supply depth where the front is hidden. Keep missing areas marked as estimates.

The fitter selects a base from the head-to-height ratio, then transfers normalized preset measurements for shoulder span, arm lengths, hip spacing and limb thickness. SD shapes rely more on their dedicated base. Derive missing dimensions from the fitted sections. For a hidden forearm, multiply the fitted upper arm width by the preset forearm-to-upper-arm width ratio. Apply the same rule to length using the matching segment lengths. Use regional scales for missing neighbours, with fitted body proportions as the last fallback. Recheck the ratios on the connected, subdivided mesh. Height in centimetres is independent of these ratios. Keep the bust separate from rib width. Preserve the template hands and feet. Use the rendered surface to check the result before binding the joints.

For an agent patch, supply the complete list of covered regions for that view. An empty list restores all regions. Front keys are `neck`, `trapezius`, `shoulder`, `upperArm`, `forearm`, `hand`, `rib`, `bust`, `hip`, `thigh`, `calf` and `foot`. Profile keys are `neck`, `rib`, `bust`, `hip`, `thigh`, `calf` and `foot`. The waist belongs to `rib`, the knee to `thigh` and the ankle to `calf`.

```json
{"front": {"covered": ["neck", "upperArm", "forearm", "hip", "foot"]}}
```

Check `coverage` in `StandingReport.json` for the view masks, regional scales and initial proportions. Each entry in `coverage.links` records the fitted anchors, scale factor, target and final section in template space. Check any gap between target and final, including changes reduced for clearance. Measured error only describes visible guides. A smaller error cannot validate the shape under a garment.

## How the fit works

1. Use one symmetric shape. The horizontal pixel coordinate of the ground mark is the mirror axis. Fold both observed contours onto the right half of the image, downweight disagreement and retain only one set of controls. Joint detections can help locate initial search strips and estimate A/T directions.
2. Fit the surface first. Use heights, section spans, limb arcs and the measured cap, waist, hip and knee levels. Fit structural volume before soft tissue. With active curves, joint reprojection error has zero weight in the shape objective. When all guides are hidden or unreliable, `surface-prior` keeps the template and measured sections for review. Only legacy JSON with no curve data uses the landmark fallback.
3. Refine the subdivided surface against normals along the curves. A provisional A/T preview allows comparison in the source stance even if the output stance differs. Keep the template cross sections for missing evidence. Scale local depth with girth. Keep rib width independent of bust projection and pelvis width independent of seat projection. Reject unsafe corrections or corrections that fail to improve the measured guide distance.
4. Bind the final joints from the fitted loops. Check the wrists and ankles. Preserve the hand and foot templates with a single size per pair. Finger detections can estimate length. Never reshape individual digits to match a drawing. Check `sizeGuards` if hand length or foot width would be unusually small compared with the adjacent limb. A locked size takes precedence.
5. Recheck the drawing. Automatic curves, reconstructed fronts and garment-covered widths are estimates. Correct the arcs before accepting the result. Compare both resolutions and watch for clearance adjustments.

## Local commands

Run from `Face_Lab/` with Node.js 20 or newer. Each output directory must be new. Reading images in the CLI requires Python with Pillow. Use `--python PATH` to select an interpreter. The browser and JSON-only fitting use no Python.

```sh
node Wrap/stand.cjs ../work/face/Fit.json ../work/marks --front ../work/front.png --measure-only
node Wrap/stand.cjs ../work/face/Fit.json ../work/auto --observations ../work/marks/Observations.json --stance auto --adaptive
node Wrap/stand.cjs ../work/face/Fit.json ../work/pair --front ../work/front.png --side ../work/side.png --stance A --height 170 --adaptive
```

Use the approved face in all three commands. The first command measures the front view. Review and correct the observations before running the second command. The third is a separate two-view example with a known height. For a test only, substitute `Model/Face.json`. `--estimate-face` attempts an initial facial draft from reliable front landmarks. Inspect the detection status and any `FaceDraft.json`. If the draft is rejected, the input face stays in place. Omit this flag once the face is approved.

| Input | Use |
| --- | --- |
| `--front-crop X,Y,W,H`, `--side-crop X,Y,W,H` | Crop in pixels from the image's top left. All marks and pose predictions refer to the cropped view. |
| `--profile-left` | Set the profile direction to −1. Right-facing uses 1. |
| `--measure-only` | Write the observations and detection notes without building a mesh. |
| `--stance auto`, `--stance A`, `--stance T` | Select the standing layout. The command line overrides the options file. |
| `--model FILE.onnx` | Optionally supply a local top-down SimCC model with a 192 × 256 input and COCO joint order. The Python reader uses NumPy and OpenCV DNN with 384 and 512 output bins. |
| `--front-pose FILE.json`, `--side-pose FILE.json` | Read a prediction or an array of predictions per view. Use `layout` of `coco17`, `coco133`, `mhr63` or `mhr70`, integer `width` and `height`, and `points` in that layout's order. Each entry is `[x,y,confidence]` or `null`. |
| `--observations FILE.json` | Use saved marks. Supplying the matching images also enables silhouette comparison. Do not pass raw predictions for a view with saved marks. |
| `--fixed`, `--adaptive` | Choose one topology mode. Use fixed for correspondence, adaptive for shape-specific density. |
| `--patch FILE.json`, `--options FILE.json` | Apply reviewed measurements and lock trusted controls. |

External weights and inference environments are optional and distributed separately by their providers. A pose estimate supplies image landmarks. Shape still comes from the fitted cage. Check `PoseGuide.json` for disagreements, mirrored limbs and weak detections. A blank background cannot disambiguate hair, armour, a skirt or folded arms.

## Agent correction pass

Read `StandingReport.json`. Check `fitMode` first. Compare `curveFit.before` and `curveFit.after` for the matched sample count, per-line mean absolute distances in pixels and weighted mean distance as a fraction of image height. Low coverage or a zero step deserves inspection. The metric only covers matched normals. It cannot verify hidden anatomy or absolute depth.

Edit `front.curves` on the image-right half. Keep points in path order. Front keys are `Neck`, `Trapezius`, `Shoulder`, `Upper`, `Axilla`, `Forearm`, `Flexor`, `Rib`, `Bust`, `Hip`, `Thigh`, `Adductor`, `Knee`, `Calf` and `Shin`. The profile has 14 guides listed below. Each line has 2–40 points. Shared endpoints should coincide. In a patch, replace the entire selected point array and retain other lines. Set `locked` to false to unlock a line before editing it. Keep the generated `body.contour` array with the saved fit for replay.

After the surface check, inspect `stance`, `poseFit.source`, `usedArms`, `usedLegs`, `ignored`, `clearance` and `poseNeedsReview`. Compare `templateRMS`, `initialRMS` and `projectedRMS` in `final.views.front`. A forced T over an A drawing will move the wrists by design. Use the source stance to assess joint error. Overlay `front.svg` and `side.svg` at source scale. A small point error can coexist with a visibly wrong contour.

Save a sparse patch such as `../work/patch.json`. This example replaces an outer forearm guide, omits a hidden hip and separates the underbust from the full outer span. Use actual measurements for the job.

```json
{
  "front": {
    "curves": {"Forearm": {"points": [[705,466,1],[744,515,1],[791,616,1],[820,656,1]]}},
    "points": {"rightHip": null},
    "widths": {"rib": [184, 1], "breast": [302, 1], "waist": null}
  }
}
```

Marks use image pixels with Y down. Use `[x,y,weight]` for points and `[pixels,weight]` for section widths. Weights range from 0 to 1. Use 1 for a trusted measurement and `null` in a patch to remove misleading evidence. Keep `crown`, `chin` and `ground` in both views. Optionally mark `pelvis`, `ankle` and the left and right shoulder, elbow, wrist, hip, knee and ankle, for example `rightKnee`.

Use `rib`, `breast`, `waist` and `pelvis` for full spans in front and depths in profile. Measure the rib cage under the bust and the waist at the narrow torso. `chestRelief` measures forward projection beyond the abdomen in profile. Use `upperArmWidth`, `forearmWidth`, `wristWidth`, `thighWidth`, `kneeWidth`, `shinWidth`, `ankleWidth` and `neckWidth` across the local axis. `hand` is wrist to middle fingertip. Coherent extended fingers can supply this length. `foot` is forefoot width in front or foot length in profile. Check both sides. Omit obscured sections and estimate the barefoot floor separately from the shoe sole.

An optional `../work/options.json` accepts `body` ratios, `heightCm`, `stance`, a `lock` list of body keys and `lockPose`. Set `lockPose` to `true` to hold the chosen nominal rig template. Inspect the clearance report if the template overlaps the body. Use `node Wrap/fit.cjs --surface-ranges` for editable controls. Use the manual rig preview for other joint edits. The standing solver accepts only A and T layouts.

```json
{
  "body": {"rib": 0.91, "glutes": 1.35},
  "lock": ["rib"],
  "stance": "auto",
  "lockPose": false
}
```

```sh
node Wrap/stand.cjs ../work/face/Fit.json ../work/review --observations ../work/pair/Observations.json --front ../work/front.png --side ../work/side.png --patch ../work/patch.json --options ../work/options.json --adaptive
node Wrap/fit.cjs ../work/review/Fit.json ../work/replay
```

Replay the complete saved file. Keep its topology, pose and contour data so the extended solver can reconstruct the result. Plain proportion jobs with only the original controls use Classic. Keep the original job, edits and corrected fit separate. For direct contour work, edit the facial handles, body controls or local loops in a copy. Recheck the silhouette, expression and attachment points after every change. Store any work done outside the parametric fit in the editable modelling file. Replaying `Fit.json` reconstructs only the fitted parameters.

### Fine adjustments to a reviewed silhouette

Use a copy of `Fit.json`. Keep the first 39 values of `body.contour` and append 18 zeros for local editing. A legacy 37-value field needs two zeros for the neck first. Preserve all existing values in a 57- or 85-value field. Each value is in [-1, 1]. The following indices are zero-based.

| Indices | Positive adjustment |
| --- | --- |
| 39 | Lower the bust return while supporting the upper profile |
| 40–41 | Widen the upper and lower outside arcs separately |
| 42 | Lower the outside corner of the return |
| 43–46 | Widen the outer thigh through the hip, from bottom to top |
| 47–51 | Move both edges of each calf outward, from ankle to knee |
| 52–56 | Increase calf width at the same five levels |

Measure each edge against the projected surface. When both calf edges miss in the same direction, correct the center first. Then adjust the width. Follow the outside of the hip into the thigh and check the inner thigh separately. Inspect the lower bust in profile and three-quarter view because the front silhouette alone cannot locate the full fold. Keep rib width independent. The corrections mirror across the body. Adaptive topology can add quad loops to support the new curvature. Use fixed topology for a stable vertex layout. Replay the preset and check both the cage and the subdivided fit.

### Profile guides

Use the drawing to identify sections, scale and position. A rough stroke may have sharp corners. Fit a continuous 3D surface and check its curvature in front, profile and three-quarter views. Keep the bust gently tapered above, facing forward and smoothly rounded underneath. Maintain contact with the torso. Check for a flat sidewall, sharp return, dents or a crease through the upper slope.

| Path | Guides in drawing order |
| --- | --- |
| Front support | `Throat`, `Thorax`, `Abdomen` |
| Bust | `Chest` from clavicle to apex, `Underbust` from apex back toward the ribs |
| Back | `Nape`, `Back`, `Seat` |
| Anterior leg | `Quad`, `Kneecap`, `FrontShin` |
| Posterior leg | `Hamstring`, `Popliteal`, `RearCalf` |

The two paths branch at the base of the throat. Keep the hidden rib line behind the bust. Its automatic interior points have zero weight until reviewed. Leave the hidden end of the lower arc at low confidence. When the reference has lowered arms, loose clothing or heels, verify the front and rear boundaries separately. Keep the ankle as the endpoint of the shin and calf.

The extended profile solve preserves the first 57 controls and adds depth offsets at 14 levels from ankle to neck. Indices 57–70 control the front and 71–84 the rear. Positive offsets move toward the front of the character. Adjust both together to shift a section or in opposite directions to change its depth. The last neck pair carries the head with the collar. Older seven-curve side observations still load with their original endpoints.

## Check volume and movement

- **Rib cage and bust.** Fit the frame first. Keep the sternum in place while the two soft volumes widen and deepen independently of the ribs. The upper pole stays attached. The lower arc settles against the wall and spreads along it. Look for a rounded return without a ledge or an air gap. A slight overlap at the interior contact is intentional.
- **Pelvis and glutes.** Distinguish joint spacing, full hip span, posterior depth and thigh thickness. The rear pad carries volume into a broader layer along the outer hip and upper thigh. Inspect the side and rear under grazing light. Preserve the central separation and lower fold while removing a hard shelf or sharp corner. Changing the soft layer must leave the underlying hip pivots in place.
- **Simulation limits.** A closed proxy relaxes under attachment, gravity, support and volume constraints before its displacement is transferred to the mesh. The volume ratio describes this proxy. The delivered skin is a static rest fit with skinning. Motion-dependent soft tissue requires separate work.
- **Joint lines.** Inspect the shoulder cap, armpit, elbow, wrist, fingers, hips, knees, ankles and toes. Align the knee on the hip-to-ankle line of the drawing. Keep the front offset of the knee hinge in profile. Separate rig checks may bend the joints. Inner creases may touch. Reject collapse, unrelated crossings and a broken outer arc. Compare both resolutions, then return to the approved layout.
- **Density.** Inspect loop flow and spacing through the limb and around each large volume. Adaptive mode can add entire limb rings and local quad patches. Record the chosen mode before binding accessories or comparing vertex indices.

## Outputs and checks

`Fit.json` holds the resolved face, shape, topology and pose. `Observations.json` holds the input marks and `OriginalObservations.json` preserves them before a patch. Review `StandingReport.json` and `BodyReport.json` for scale, requested and applied controls, rest arm clearance, topology additions, material contact and pose checks. Compare projections to the visible body. Whole-silhouette overlap also counts hair and garments.

`Body_Fitted.obj` and `Body_Fitted.glb` contain the rest geometry. `Body_Rigged.glb` includes the skin and joint hierarchy. `Body_Posed.glb` and the optional `Body_Profile.glb` use the same stance. Reopen the export, verify the neck join and protected details, and check the pose before clothing. See the [delivery checks](../Modeling_Guide.md#verify-the-fitted-body-and-outfit-before-delivery).

```sh
node Wrap/checkBody.cjs
node Wrap/checkVolume.cjs
node Wrap/checkStanding.cjs
node Wrap/checkCurves.cjs
```

These local checks use the bundled mesh and synthetic inputs. Keep all external images, predictions, generated views and private measurements in the ignored work directory.
