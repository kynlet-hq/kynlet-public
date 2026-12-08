# Kynlet landing (feature modules)

Customer-facing sections for the founder-validation home page. Each folder maps to one scroll region on `/`.

- Keep copy in `src/content/kynlet/landing-page/` unless a section needs one-off markup (PRO-88 wedge and section strings live there).
- **Propagation example** (visual): `operational-graph/` — **marketing illustration only** (hardcoded SVG; not product Impact Set data). Product Impact View is specified in `aegis-docs/architecture/kynlet-customer-saas/` and is **not implemented** in this app. Anchor `#propagation-example`.
- **Downstream impact examples** (scenario rows): `operational-impact-examples/` + `operational-impact-examples.ts`.
- Prefer semantic HTML and existing layout primitives (`Section`, `Container`, `Narrative`).
