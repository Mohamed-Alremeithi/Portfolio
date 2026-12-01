# Portfolio — v0.2

Same static portfolio, with content separated from the visual design. No npm install, build command, framework, or backend is required.

## Install this version

Extract the ZIP. In your existing `Portfolio` GitHub repository, upload **all four website files** (`index.html`, `content.js`, `styles.css`, `script.js`) in the repository root, replacing the old `index.html`. Commit them together on a new branch if you want a Vercel preview before merging to `main`. README.md is optional. Do not upload the ZIP itself. The existing Vercel project and domain stay the same.

## Edit content

`content.js` is the source of truth. It contains a JSON-style object assigned to `window.PORTFOLIO_CONTENT`. Use double quotes around strings, commas between entries, and `\n` for line breaks inside strings. Do not change the first assignment line or final semicolon. Save as UTF-8.

- `profile`: name, introduction, headline, page title and description.
- `facts`: short homepage facts.
- `about`: biography paragraphs and research interests. Use `**bold**` for emphasis inside biography paragraphs.
- `expertise`: technical domains, skill tags, and stack rows.
- `projects`: add, remove, or reorder project objects. Cards and details are generated automatically. Each entry has an id, group (`dl`, `ml`, `systems`, or `math`), category, title, summary, tags, methods, evidence, results, links, status, and verification flag. Duplicate an existing entry as a starting point; change the id. `planned: true` marks reserved work; set `verified: true` only after reviewing the claims. Keep status aligned with the project (e.g. `COMPLETED`, `COURSEWORK`, `PLANNED`).
- `education`: education records and coursework.
- `leadership`: organizations and highlights; add more entries as needed.
- `contact`: URL list, footer copy, and version. Use full `https://` URLs, `mailto:` links, or relative paths like `assets/cv.pdf`. Blank contact URLs appear as placeholders. Project links are hidden until added.
- `sections`: headings and short descriptions; `projectNote`: the note below the project grid.

Example project link: `{"label": "Source code", "url": "https://github.com/your-account/your-repository"}`. A `results` string displays in the project details when nonempty.

## Preview

Open `index.html` locally with the four files in the same folder, or run the following from the folder:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. Stop the server with Ctrl+C. For a hosted preview, commit to a non-production branch and review the Vercel preview deployment before merging.

## Publish edits

Use the GitHub web editor, github.dev, or a local editor and Git. Commit and push changes to the connected repository; Vercel deploys the production branch (normally `main`). You do not need another Vercel project. For content changes alone, update `content.js`. Use `styles.css` for visual changes and `index.html` / `script.js` for structural changes.

## AI collaboration

Send the current `content.js` when asking for text/project changes, or the current four-file source folder (ZIP) for layout and feature changes. Review diffs before committing. Never include secrets, API keys or private data in any published files.

The original coursework entries are retained as drafts. Check all claims and fill real links before professional use. This is a client-side static site, not a CMS or authenticated admin panel.

## v0.14 expertise update
Edit `expertise.domains[].groups` in `content.js` to change the method groups and their tags. Edit `expertise.stack` to maintain the tool inventory. The updated index and stylesheet support the grouped layout. RL, autoencoders and PPO are marked as foundations rather than project implementations. All project data is unchanged.

## v0.15 expertise update

The three expertise cards use a single ordered `tags` array each. Edit `expertise.domains` in `content.js` to reorder or update the tags. The technical stack and all projects are unchanged. Replace `content.js`, `index.html` and `styles.css` together when upgrading from v0.14.
