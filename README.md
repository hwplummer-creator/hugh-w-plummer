# Hugh W Plummer — portfolio

Plain HTML, CSS and JavaScript. No build step.

```
index.html        the page
css/styles.css    all styling (each client's colors live under "Client themes")
js/main.js        mobile menu, header border, footer year
images/           screenshots of each client site + favicon
.nojekyll         tells GitHub Pages to serve files as-is
```

## Before you publish
- In index.html, replace `your-email@example.com` (Contact section) with your email.

## Publish on GitHub Pages
1. Create a repo (e.g. `portfolio`, or `hwplummer-creator.github.io` to make it your main address).
2. Add file > Upload files, then DRAG the css, js and images folders plus index.html, README.md and .nojekyll onto the page (dragging keeps the folders).
3. Settings > Pages > Deploy from a branch > main / root > Save.

## Adding a project later
Copy one `<article class="project ...">` block in index.html, add a `.theme-yourclient` block in styles.css with its colors and font, and put a full-page screenshot (1100px wide) and a phone screenshot (520 x 1126) in images/.
