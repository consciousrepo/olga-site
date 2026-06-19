# Olga Sobkiv — Portfolio

Static website for architectural designer **Olga Sobkiv**, converted faithfully from the Figma design. Plain HTML + CSS, no build step, system fonts only.

## Structure

- `index.html` — home (editorial project grid + bio + contact)
- `info.html` — about (selected works, education, experience, awards)
- `projects/*.html` — 7 project detail pages (flying-machine, tekton, curving-space, yellow-billboard, theatrical-illusions, interaction-home, studio-art)
- `styles.css` — shared styles
- `assets/fit.js` — scales the 1920px design to fit any viewport width (no horizontal scroll)
- `assets/images/` — optimized images

## Preview locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` directly in a browser.

## Notes

- Project-page videos are shown as static poster frames (the design did not expose video source URLs).
- The **Writing → Substack** link is a placeholder pending a real URL.
- The "Referenced website design: Jingqi Fan" credit is retained from the original design.
