# The Screening Room

A responsive, static university film journal with a magazine homepage, four critic profiles, four essay templates, and an about page. Built with semantic HTML, shared CSS, vanilla JavaScript, and local SVG artwork. No dependencies, backend, or build step are required.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000`. Using a local server ensures root-relative links work correctly.

## Edit the journal

- `index.html`: homepage, critic directory, and latest reviews.
- `reviewers/`: four profile pages. Replace names, initials, portrait placeholders, and Lorem Ipsum bios with your group members' information.
- `essays/`: four essay templates. Duplicate one to add a review and update its author, title, metadata, and links. Replace all Lorem Ipsum, including the Works Cited placeholders, with your own writing and standardized citations. Citation paragraphs use hanging indents.
- `assets/styles.css`: shared palette, typography, responsive layouts, and print styles. Essay body text uses Georgia at double spacing.
- `assets/main.js`: accessible mobile navigation and copyright year.
- `assets/*.svg`: local, original illustration placeholders. Replace film artwork with appropriately credited images and update alt text.

Update homepage cards and author essay lists when adding essays. Keep the root-relative paths when publishing at a domain root. Display fonts use Google Fonts; local serif and sans-serif fallbacks remain available offline. No film analysis has been generated.

## Deploy on Netlify

Push the folder to a GitHub repository and import it in Netlify. Leave the build command empty and publish the repository root (`.`), as configured in `netlify.toml`. There are no environment variables or packages to install.
