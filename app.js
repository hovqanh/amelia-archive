const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value = "") =>
  String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character]);

const year = $("#year");
if (year) year.textContent = new Date().getFullYear();

const dialog = $("#detail-dialog");
const dialogContent = $("#dialog-content");

function openDialog(html) {
  dialogContent.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

if (dialog) {
  $(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

/* ---------------- Library ---------------- */

function formatReview(note = "") {
  if (!note.trim()) return "";
  const paragraphs = note.trim().split(/\n\s*\n/);
  return `<div class="book-review">${paragraphs
    .map((paragraph) => {
      const lines = paragraph.split("\n").map((line) => line.trim()).filter(Boolean);
      const html = lines
        .map((line, index) => {
          const separator = index === 0 ? "" : line.startsWith("- ") ? "<br>" : " ";
          return separator + escapeHtml(line);
        })
        .join("");
      return `<p>${html}</p>`;
    })
    .join("")}</div>`;
}

function bookCover(book, className = "book-cover") {
  if (book.cover) {
    return `<img class="${className}" src="${escapeHtml(book.cover)}" alt="Cover of ${escapeHtml(book.title)}" loading="lazy">`;
  }
  return `
    <div class="${className} cover-placeholder" style="--placeholder:${escapeHtml(book.color || "#e5e0d5")}" aria-hidden="true">
      <span>${escapeHtml(book.title)}</span>
      <small>${escapeHtml(book.author)}</small>
    </div>`;
}

function renderLibrary() {
  const container = $("#library-sections");
  if (!container) return;

  const query = $("#book-search").value.trim().toLowerCase();
  const sections = [
    ["favorites", "Favorite books"],
    ["recent", "Recently read"],
    ["library", "Library"],
  ];

  let total = 0;
  container.innerHTML = sections
    .map(([key, heading]) => {
      const books = BOOKS
        .map((book, index) => ({ book, index }))
        .filter(({ book }) => key === "favorites" ? book.favorite : book.section === key)
        .filter(({ book }) =>
          [book.title, book.author, book.format, book.shelf, book.note]
            .join(" ")
            .toLowerCase()
            .includes(query),
        );

      total += books.length;
      if (!books.length) return "";

      return `
        <section class="shelf-section" aria-labelledby="shelf-${key}">
          <div class="shelf-heading">
            <h2 id="shelf-${key}">${heading}</h2>
            <span>${books.length} ${books.length === 1 ? "book" : "books"}</span>
          </div>
          <div class="shelf">
            ${books.map(({ book, index }) => `
              <article class="book">
                <button type="button" data-book="${index}" aria-label="More about ${escapeHtml(book.title)}">
                  ${bookCover(book)}
                </button>
                <h3>${escapeHtml(book.title)}</h3>
                <p>${escapeHtml(book.author)}</p>
                <p class="book-format">${escapeHtml(book.format || "Book")}${book.favorite ? ' <span aria-label="favorite">★</span>' : ""}</p>
              </article>`).join("")}
          </div>
        </section>`;
    })
    .join("");

  $("#library-empty").hidden = total !== 0;
}

if (document.body.dataset.page === "library") {
  renderLibrary();
  $("#book-search").addEventListener("input", renderLibrary);

  $("#library-sections").addEventListener("click", (event) => {
    const button = event.target.closest("[data-book]");
    if (!button) return;
    const book = BOOKS[Number(button.dataset.book)];
    openDialog(`
      <div class="book-dialog-layout">
        ${bookCover(book, "book-cover dialog-book-cover")}
        <div>
          <p class="eyebrow">${escapeHtml(book.format || "Book")} · ${escapeHtml(book.shelf)}${book.year ? ` · ${escapeHtml(book.year)}` : ""}</p>
          <h2>${escapeHtml(book.title)}</h2>
          <p class="dialog-subtitle">${escapeHtml(book.author)}</p>
          ${book.favorite ? `<p class="favorite-note">★ Favorite</p>` : ""}
          ${book.dateRead ? `<p class="muted">Read: ${escapeHtml(book.dateRead)}</p>` : ""}
          ${formatReview(book.note)}
          <a class="find-book" href="https://openlibrary.org/search?q=${encodeURIComponent(`${book.title} ${book.author}`)}" target="_blank" rel="noopener">Find this book ↗</a>
        </div>
      </div>`);
  });
}

/* ---------------- Essays ---------------- */
/* Essay data lives in essays.js (loaded only by essays.html). */

function essaySearchText(essay) {
  return [essay.title, essay.subtitle, essay.date, essay.category, essay.bodyHtml.replace(/<[^>]*>/g, " ")]
    .join(" ")
    .toLowerCase();
}

function essayReadingTime(essay) {
  const words = essay.bodyHtml
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function essayMeta(essay) {
  return `${essay.date} · ${essay.category} · ${essayReadingTime(essay)} min read`;
}

function essayRow(essay) {
  return `
    <article class="essay-row">
      <div class="essay-row-text">
        <h3><a class="essay-title-link" href="essays/${escapeHtml(essay.slug)}.html">${escapeHtml(essay.title)}</a></h3>
        <p class="essay-subtitle">${escapeHtml(essay.subtitle)}</p>
        <p class="essay-meta">${escapeHtml(essayMeta(essay))}</p>
      </div>
      <a class="essay-image-button" href="essays/${escapeHtml(essay.slug)}.html" aria-label="Read ${escapeHtml(essay.title)}">
        <img class="essay-thumb" src="${escapeHtml(essay.image)}" alt="" loading="lazy">
      </a>
    </article>`;
}

function renderEssays() {
  const featured = $("#essay-featured");
  const list = $("#essay-list");
  if (!featured || !list || typeof ESSAYS === "undefined") return;

  const query = $("#essay-search").value.trim().toLowerCase();
  const category = document.querySelector(".category-button.is-active")?.dataset.category || "All";
  const matches = ESSAYS
    .map((essay, index) => ({ essay, index }))
    .filter(({ essay }) => category === "All" || essay.category === category)
    .filter(({ essay }) => !query || essaySearchText(essay).includes(query));

  if (!query && category === "All" && matches.length) {
    const { essay } = matches[0];
    featured.innerHTML = `
      <article class="essay-featured">
        <div class="essay-featured-text">
          <p class="eyebrow">Latest essay</p>
          <h2><a class="essay-title-link" href="essays/${escapeHtml(essay.slug)}.html">${escapeHtml(essay.title)}</a></h2>
          <p class="essay-subtitle">${escapeHtml(essay.subtitle)}</p>
          <p class="essay-meta">${escapeHtml(essayMeta(essay))}</p>
          <a class="read-more" href="essays/${escapeHtml(essay.slug)}.html">Read the latest <span aria-hidden="true">→</span></a>
        </div>
        <a class="essay-image-button" href="essays/${escapeHtml(essay.slug)}.html" aria-label="Read ${escapeHtml(essay.title)}">
          <img class="essay-featured-image" src="${escapeHtml(essay.image)}" alt="" loading="lazy">
        </a>
      </article>`;
    $("#recent-heading").textContent = "Recent posts";
    list.innerHTML = matches.slice(1).map(({ essay }) => essayRow(essay)).join("");
  } else {
    featured.innerHTML = "";
    $("#recent-heading").textContent = matches.length ? (query ? "Search results" : category) : "";
    list.innerHTML = matches.map(({ essay }) => essayRow(essay)).join("");
  }

  $("#essay-empty").hidden = matches.length !== 0;
}


if (document.body.dataset.page === "essays" && typeof ESSAYS !== "undefined") {
  renderEssays();
  $("#essay-search").addEventListener("input", renderEssays);
  document.querySelectorAll(".category-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".category-button").forEach((other) => {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      renderEssays();
    });
  });

}

/* ---------------- Photos ----------------
   Index: sleek two-column grid, faint dividers, title on hover.
   Gallery: split rows — photo left, caption box right, one row each. */

function galleryCover(gallery) {
  if (gallery.cover) {
    return `<img class="gallery-cover" src="${escapeHtml(gallery.cover)}" alt="" loading="lazy">`;
  }
  return `<div class="gallery-cover image-placeholder" style="--placeholder:${escapeHtml(gallery.color || "#eee")}" aria-hidden="true"><span>${escapeHtml(gallery.title)}</span></div>`;
}

function photoCell(photo) {
  if (photo.image) {
    return `<img class="row-photo" src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.title)}" loading="lazy" style="aspect-ratio:${escapeHtml(photo.ratio || "4 / 3")}">`;
  }
  return `<div class="row-photo image-placeholder" style="--placeholder:${escapeHtml(photo.color || "#eee")}; aspect-ratio:${escapeHtml(photo.ratio || "4 / 3")}" aria-hidden="true"><span>${escapeHtml(photo.title)}</span></div>`;
}

function renderGalleryIndex() {
  const grid = $("#gallery-grid");
  if (!grid) return;
  grid.innerHTML = GALLERIES.map((gallery) => `
    <a class="gallery-tile" href="photos.html#${escapeHtml(gallery.slug)}" aria-label="Open the ${escapeHtml(gallery.title)} gallery">
      ${galleryCover(gallery)}
      <span class="gallery-tile-title">
        <strong>${escapeHtml(gallery.title)}</strong>
        <small>${escapeHtml([gallery.location, gallery.date].filter(Boolean).join(" · "))} · ${gallery.photos.length} photos</small>
      </span>
    </a>`).join("");
}

function renderGallery(slug) {
  const gallery = GALLERIES.find((g) => g.slug === slug);
  const index = $("#gallery-index");
  const view = $("#gallery-view");
  if (!gallery) {
    index.hidden = false;
    view.hidden = true;
    document.title = "Photos — Amelia Ho";
    return;
  }
  index.hidden = true;
  view.hidden = false;
  document.title = `${gallery.title} — Photos — Amelia Ho`;
  $("#gallery-meta").textContent = [gallery.location, gallery.date].filter(Boolean).join(" · ");
  $("#gallery-title").textContent = gallery.title;
  $("#gallery-description").textContent = gallery.description || "";
  $("#gallery-rows").innerHTML = gallery.photos.map((photo, i) => `
    <article class="gallery-row">
      <figure class="row-photo-cell">${photoCell(photo)}</figure>
      <div class="row-caption-cell">
        <p class="caption-number">${String(i + 1).padStart(2, "0")}</p>
        <h2>${escapeHtml(photo.title)}</h2>
        ${[photo.location, photo.date].filter(Boolean).length ? `<p class="caption-meta">${escapeHtml([photo.location, photo.date].filter(Boolean).join(" · "))}</p>` : ""}
        <p class="caption-text">${escapeHtml(photo.caption || "")}</p>
      </div>
    </article>`).join("");
  window.scrollTo({ top: 0 });
}

if (document.body.dataset.page === "photos") {
  renderGalleryIndex();
  const route = () => renderGallery(location.hash.replace("#", ""));
  window.addEventListener("hashchange", route);
  route();
}
