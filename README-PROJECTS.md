# Projects & Experiments — matched to your existing website

This version is based directly on `Portfolio-0.3-Projects-and-Experiments.zip`. The original `styles.css` is unchanged; the original project grid, buttons, tags and dialog are reused. All other website content and behavior remain unchanged.

## Install

On a new branch from the current main, replace `index.html`, `content.js`, and `script.js` with the files in this ZIP. Your existing `styles.css` can stay as is if it matches the uploaded archive. The ZIP also includes the original stylesheet and README for a complete standalone site. Do not mix this version with earlier `compact-projects.js`, `compact-projects.css`, or `project-data.js` overlays. This version uses only the original four website files. If you've edited other sections after exporting your ZIP, merge the project-specific changes instead of overwriting those edits.

Use Live Server to test locally, then commit to the branch, review the Vercel preview, and merge when ready.

## Maintain the projects

`content.js` is the single source of truth again. It contains all 19 projects and an ordered `favoriteIds` array for the eight featured entries. Change the array to reorder or substitute favorites.

Every project includes `id`, `group`, `category`, `title`, `summary`, `tags`, `methods`, `limitations`, `evidence`, `links`, `role`, `status` and `evidenceType`. Supported groups are `dl`, `ml`, `systems`, and `math`. The `role` field is used for collaborative contributions; `null` means no separate role field is displayed.

### Add evidence links

Find the relevant project in `content.js` and edit its `links` array. For example:

```js
"links": [
  {"label": "Google Colab notebook", "url": "https://colab.research.google.com/drive/YOUR_NOTEBOOK_ID"},
  {"label": "GitHub repository", "url": "https://github.com/YOUR_ACCOUNT/YOUR_REPOSITORY"}
]
```

Replace example URLs with your real links. Multiple links work; empty or invalid links are not clickable. The two existing team GitHub URLs are already present. All other projects have a placeholder until you add evidence. Public notebooks should be reviewed for secrets, course-sharing restrictions, and unverified experimental outputs.

### Results policy

No project result values or charts are included in the project data or displayed by the renderer. Configuration numbers (model size, LoRA rank, quantization precision) are retained where meaningful. Limitations from the previous audit are preserved. Experiments were not rerun for this layout update.
