# Carson Kohlbrenner - Personal Website

Plain static HTML, served as-is by GitHub Pages. No dependencies.

- `tools/build.py` holds all page content and generates `index.html` and `projects/`.
- `stylesheet.css` and `site.js` hold the styling and the cover video playback (one at a time: the home page is a carousel of every project, starting with `SELECTED`; other cards play on hover).
- `media/projects/<slug>.mp4` and `.jpg` are each project's cover video (15 seconds; about 35 for GenTact-Prox and GenTact Toolbox) and its poster. `<slug>-demo` is an optional second video for the bottom of the project page.
- `media/thumbs/` holds the small looping clips beside the publications (480 px copies of the cover videos; `thesis` is a copy of `gentact-toolbox-demo`).
- `MOVED` in `tools/build.py` lists merged projects, whose old pages redirect.
- `media/figures/<slug>.jpg` is an optional figure for the project page.

To change or add a project, edit `PROJECTS` in `tools/build.py`, add its media, then run:

```bash
python3 tools/build.py
python3 -m http.server 8000   # preview at http://localhost:8000
```

Do not edit the generated HTML by hand; the next build overwrites it.
