CHOTAX corrected affected files

Copy the included files into the matching locations in your existing project:

src/App.jsx
src/App.css
index.html
public/favicon.svg
public/brand/chotax-logo.webp

These are replacements, not a new project. Do not replace package.json, package-lock.json,
node_modules, .git, or wrangler.jsonc.

After copying, from the project root run:
  npm run lint
  npm run build
  npm run dev

The corrected App.jsx uses /brand/chotax-logo.webp (the Vite public-root URL), replaces
invalid lowercase <code2> tags with the imported Code2 component, uses the official
CHOTAX artwork in the hero and footer, and updates the page metadata and favicon.
