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

## Dark mode, essay navigation, and the 404 page

- **Dark mode:** every page has a Night mode / Day mode button in the header. It follows the visitor's system setting until they click it, then remembers their choice. Colors live in the CSS variables at the top of `assets/styles.css` (light values in `:root`, dark values in the two dark blocks near the end of the file); change both dark blocks together.
- **Previous / next review:** each essay page ends with links to the neighboring essays (the four essays loop). When you rename an essay or change its author, update that essay's title in the `essay-nav` block on the other three essay pages as well as the homepage and critic page.
- **Reading progress bar:** essay pages show a thin bar at the top of the screen that fills as the reader scrolls from the start of the essay to the end of the Works Cited. It is added by `assets/main.js` to any page that contains an `.essay` element, so new essays get it automatically.
- **404 page:** `404.html` in the repository root is shown automatically by Netlify for any address that does not exist. To check it after deploying, open a made-up address such as `/not-a-real-page`.

## Deploy on Netlify

Push the folder to a GitHub repository and import it in Netlify. Leave the build command empty and publish the repository root (`.`), as configured in `netlify.toml`. There are no environment variables or packages to install.
