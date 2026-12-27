# Carson Kohlbrenner - Personal Website

Plain static HTML, served as-is by GitHub Pages. No dependencies.

- `tools/build.py` holds all page content and generates `index.html` and `projects/`.
- `stylesheet.css` and `site.js` hold the styling and the cover video playback.
- `media/projects/<slug>.mp4` and `.jpg` are each project's cover video (15 seconds; 30 for GenTact-Prox) and its poster.
- `media/figures/<slug>.jpg` is an optional figure for the project page.

To change or add a project, edit `PROJECTS` in `tools/build.py`, add its media, then run:

```bash
python3 tools/build.py
python3 -m http.server 8000   # preview at http://localhost:8000
```

Do not edit the generated HTML by hand; the next build overwrites it.
