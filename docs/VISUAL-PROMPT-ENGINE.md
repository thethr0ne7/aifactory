# Visual Prompt Engineering Engine
Controlled adapter for static image prompts; 22 templates, 13 categories, 19 style tags, 10 scene tags from the pinned upstream catalog (commit 0999cbfa1f860086db384602ee5ee5485671cb58). Catalog keeps structured metadata and example IDs, excludes cover paths; no gallery images, third-party raw prompts, dependencies or installers are imported. MIT notice accompanies the catalog. Upstream README explicitly warns that third-party commercial use is not guaranteed.
Canonical capability: visual-prompt-engine. Runtime selector accepts structured image-prompt, image-keyframe, image-edit-plan, visual-concept intent; all other intents are excluded. Explicit template ID overrides category matching. Category first, then style/scene matches; tied candidates remain for selection. Composer requires six user-supplied blocks; it does not render.
Projects: VA-ART, VA-CHARACTER, VA-OPENING, VA-COMBAT, АККА and UI/UX when static image prompt work is appropriate. Project canon and approved references supersede template defaults. Actual provider availability and visual fidelity must be separately verified.
Run from repository root:
`node --test evals/runtime/visual-prompt-engine.test.mjs`
`node scripts/validate-factory.js`
Validation in preparation: seven in-isolate assertions on the same selector/composer functions, not a Node/CI or image generation run. PR remains draft pending repository tests and visual baseline comparison. No live deployment or chat skill installation.
