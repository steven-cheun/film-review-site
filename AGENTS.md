# Project guide

The Screening Room is a plain static HTML website deployed on Netlify with no build command or runtime dependencies. The publish directory is the repository root.

## Architecture

`index.html` is the landing page. `reviewers/` contains four standalone author profiles. `essays/` contains one standalone essay per reviewer. `about.html` introduces the journal. All pages share `assets/styles.css` and `assets/main.js`; navigation and footers are repeated as HTML to keep content and links available without JavaScript. SVG illustrations are local placeholder artwork.

## Conventions

Use semantic HTML, descriptive page titles and metadata, one h1 per page, root-relative links, descriptive alt text, and visible keyboard focus. Keep the cream, ink, and burgundy palette defined in CSS variables. Maintain two-times line height and standard Georgia type in essay body text. Keep mobile menu aria-expanded synchronized with visibility; preserve reduced-motion and print styles. Update repeated navigation consistently across pages. HTML files are indented, one element per line (formatted with `prettier --print-width 100`); keep that layout when editing, and paste essay text inside the essay body's `<p>` tags, never above `<html>`.

All review titles, analysis, bios, and citations must remain Lorem Ipsum placeholders until supplied by the authors. Names and illustrated portraits are editable examples. Do not invent film criticism or citations. New essay pages must also be linked from the homepage and the appropriate critic page. This site does not need a database, server, framework, or package installation.

Google Fonts are an optional enhancement, with CSS fallbacks. The local illustrations intentionally avoid dependence on remote image hosts. Open Graph site name and descriptions are defined in each HTML head; do not add an Open Graph image.

## Theme, navigation, and 404

Colors come from CSS variables; the dark palette is defined twice (a `prefers-color-scheme` block and a `data-theme="dark"` block) and both must stay in sync. Any new color must use a variable, never a hard-coded hex value, and must keep at least 4.5:1 contrast in both themes. The theme button is repeated in each page header and is revealed by `assets/main.js`; an inline script in each `<head>` applies a saved choice before first paint. Keep print styles in light colors. Minimum text size is 12px on desktop and 11px on phones. Each essay page has a previous/next block that must be updated whenever an essay title or author changes. `404.html` uses root-relative links so it works at any address, and carries `noindex`.
