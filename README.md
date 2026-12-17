# Amelia Ho — personal archive

A four-page static website for GitHub Pages. Uniform white background,
Helvetica / sleek sans-serif throughout, no build step and no dependencies.

## Pages

1. `index.html` — About / profile
2. `library.html` — Reading library with shelves
3. `essays.html` — Essay index (featured latest + recent posts, category/search filters); data in `essays.js`
   - `essays/<slug>.html` — one shareable page per essay (generated, see below)
4. `photos.html` — Two-column gallery grid (title on hover); each gallery opens as split photo/caption rows

The small top navigation is only there so visitors can move between your four
pages. There is no sidebar, subscription box, or advertising.

## Preview locally

Open `index.html`, or run this from the site folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Edit your content

### Profile

Edit `index.html` directly:

- Replace the portrait placeholder with `images/profile.jpg`.
- Rewrite the biography paragraphs in your own voice.
- Update Currently / Interests / Tools / Elsewhere.
- Replace the Likes and Dislikes text.

### Books, essays, and photographs

Edit `content.js`. It contains three lists:

- `BOOKS` — title, author, year, section, format (Book/Essay/Poem), shelf, favorite, cover, note
- `ESSAYS` (in `essays.js`) — slug, category (Fine art / Film), title, subtitle, date, cover image, bodyHtml; newest first, first entry is featured. Reading time is computed from the body text.

### Adding an essay

1. Add the entry to `essays.js` (newest first) with a unique `slug` and `category`.
2. Put its images in `images/essays/` and reference them as `images/essays/...` in `image`/`bodyHtml`.
3. Regenerate the shareable essay pages:

   ```bash
   node ~/workspace/goals/personal-archival-website/hidden_files/build-essay-pages.js
   ```

   This writes `essays/<slug>.html` for every essay (title/subtitle/date/category/reading time, Open Graph meta, Share button, More essays). The index links to these pages automatically.
4. Upload the changed files plus the new `essays/` page and images to the repository root.
- `GALLERIES` — each gallery has title, slug, date, location, cover, description, and a `photos` list; each photo has title, image, ratio, date, location, caption. The Photos page shows galleries in a two-column grid with the title on hover; opening one (photos.html#slug) shows one row per photo: photo on the left, caption box on the right.

Sample entries are placeholders. If an image or cover path is empty, the site
creates a clean placeholder automatically.

Put files here:

- Book covers: `covers/`
- Profile, essay, and gallery images: `images/`

Example paths:

```js
cover: "covers/my-book.jpg"
image: "images/photos/vietnam-01.jpg"
```

For photographs, `ratio` controls the frame shape. Useful values include
`"4 / 5"`, `"3 / 2"`, `"1 / 1"`, `"3 / 4"`, and `"16 / 9"`.

## Publish on GitHub Pages

1. Create a GitHub repository.
   - For `https://YOUR-USERNAME.github.io/`, name it `YOUR-USERNAME.github.io`.
   - Any other repository name also works and gives you a project URL.
2. Copy the contents of this folder into the repository.
3. Commit and push to the `main` branch.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, select **Deploy from a branch**, then
   `main` and `/ (root)`.
6. GitHub will show the published URL after deployment.

## Files

- `index.html`, `library.html`, `essays.html`, `photos.html` — the four pages, plus `essays/*.html` shareable essay pages
- `style.css` — shared white / Helvetica design system
- `content.js` — books and photographs
- `essays.js` — essays (migrated from Substack)
- `app.js` — search, filters, book dialog, and photo galleries
- `covers/` — book cover images
- `images/` — profile, essay, and gallery images
- `.nojekyll` — serve files exactly as written on GitHub Pages
