# The Screening Room

A KIN 320 sports film journal by four critics. Live at https://film-review-kin320.netlify.app/

A responsive static site: semantic HTML, shared CSS, vanilla JavaScript and local images. No dependencies, backend or build step.

## For group members

- Edit only your own essay page in `essays/` and your own profile in `reviewers/`.
- Paste your writing inside the existing template sections. Don't paste it above the page code.
- All citations use **APA 7th edition**. Put in-text citations like (Messner, 1988) in the body, and a full **References** list at the bottom with hanging indents.
- Work on a branch and open a pull request. Steven merges it to publish.
- Netlify's free plan only deploys commits from the site owner, so pushes made directly to `main` by anyone else won't go live.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000`.

## Site files

- `index.html`: homepage, critic directory and latest reviews.
- `reviewers/`: one profile page per critic, named after them (for example `reviewers/steven-cheun.html`).
- `essays/`: one essay page per critic, with the same file name as their profile.
- `assets/styles.css`: palette, typography, layouts and print styles. Essay text is Georgia, double spaced.
- `assets/main.js`: mobile navigation, dark mode, reading progress bar, copyright year, the rotating quotes and the hero's now-showing reel.
- `assets/*.jpg`: film stills for the cards and essays, plus the theater photo behind the homepage hero. Credits are on the About page; add one there for any new image.
- `assets/still-*.svg` and `assets/cinema.svg`: the original illustrations, no longer used but kept as a fallback.

When you change an essay's title or author, update it in four places: the essay page, the homepage card, the critic's profile, and the previous/next links on the other essay pages.

## Features

- **Dark mode:** follows the system setting until the visitor toggles it. Dark colors are defined twice in `styles.css`, so change both.
- **Previous/next links:** the four essays link to each other in a loop.
- **Reading progress bar:** added automatically to any page with an `.essay` element.
- **404 page:** `404.html` is served by Netlify for unknown addresses.
- **Cache versions:** pages load `styles.css?v=N` and `main.js?v=N`. After editing either file, raise the number on every page so browsers fetch the new copy.

## Deploy

Netlify deploys `main` automatically. There's no build command, and it publishes the repository root, as set in `netlify.toml`.
