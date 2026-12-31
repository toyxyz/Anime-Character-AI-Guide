# Character modelling workflow

For a character task, read [Guide.md](Guide.md) and [Face Lab instructions](Face_Lab/Engine/AGENTS.md). Use [Sections.json](Sections.json) to read the common sections, the requested topic and the final review. For a complete character, choose `full_character`.

Confirm the polygon budget before modelling, the hair method before building hair and the user's preference before hiding covered skin. Reuse any choices already supplied.

For body or full-character work, fit the face first when in scope. Before fitting the body, ask in the user's language **"Which body fitting method would you like to use?"** Offer both [methods](Face_Lab/Wrap/README.md#choose-a-body-fitting-method) and wait for a choice unless the user has already chosen for this character.

- **Classic (proportions)** uses the existing presets, sliders or numeric ratios. Follow the [Classic example](Face_Lab/Wrap/README.md#agent-task).
- **Curve-based (surface)** estimates editable, symmetric contours from a standing front view in A or T pose. A profile helps with depth. Review the curves, then fit the [surface](Face_Lab/Wrap/Standing.md) before placing joints.

Do not infer a choice from the references or switch methods without asking. Skip this question for face-only work and inspection. Refine the result before adding outer layers.

Run fitting commands from `Face_Lab/` with Node.js 20 or later. The curve-based CLI image reader also needs Python and Pillow. Keep private references and generated work out of version control. Write to fresh folders under the ignored `work/` at the repository root.

Write project files in English and reply in the user's preferred language.
