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
          <a href="https://openlibrary.org/search?q=${encodeURIComponent(`${book.title} ${book.author}`)}" target="_blank" rel="noopener">Find this book ↗</a>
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

function essayRow(essay, index) {
  return `
    <article class="essay-row">
      <div class="essay-row-text">
        <h3><button class="text-button" type="button" data-essay="${index}">${escapeHtml(essay.title)}</button></h3>
        <p class="essay-subtitle">${escapeHtml(essay.subtitle)}</p>
        <p class="essay-meta">${escapeHtml(essayMeta(essay))}</p>
      </div>
      <button class="essay-image-button" type="button" data-essay="${index}" aria-label="Read ${escapeHtml(essay.title)}">
        <img class="essay-thumb" src="${escapeHtml(essay.image)}" alt="" loading="lazy">
      </button>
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
    const { essay, index } = matches[0];
    featured.innerHTML = `
      <article class="essay-featured">
        <div class="essay-featured-text">
          <p class="eyebrow">Latest essay</p>
          <h2><button class="text-button" type="button" data-essay="${index}">${escapeHtml(essay.title)}</button></h2>
          <p class="essay-subtitle">${escapeHtml(essay.subtitle)}</p>
          <p class="essay-meta">${escapeHtml(essayMeta(essay))}</p>
          <button class="read-more" type="button" data-essay="${index}">Read the latest <span aria-hidden="true">→</span></button>
        </div>
        <button class="essay-image-button" type="button" data-essay="${index}" aria-label="Read ${escapeHtml(essay.title)}">
          <img class="essay-featured-image" src="${escapeHtml(essay.image)}" alt="" loading="lazy">
        </button>
      </article>`;
    $("#recent-heading").textContent = "Recent posts";
    list.innerHTML = matches.slice(1).map(({ essay, index }) => essayRow(essay, index)).join("");
  } else {
    featured.innerHTML = "";
    $("#recent-heading").textContent = matches.length ? (query ? "Search results" : category) : "";
    list.innerHTML = matches.map(({ essay, index }) => essayRow(essay, index)).join("");
  }

  $("#essay-empty").hidden = matches.length !== 0;
}

function openEssay(index) {
  const essay = ESSAYS[index];
  if (!essay) return;
  const more = ESSAYS
    .map((other, otherIndex) => ({ other, otherIndex }))
    .filter(({ otherIndex }) => otherIndex !== index);
  openDialog(`
    <article class="article">
      <header class="article-header">
        <h2>${escapeHtml(essay.title)}</h2>
        <p class="article-subtitle">${escapeHtml(essay.subtitle)}</p>
        <p class="article-date">${escapeHtml(essayMeta(essay))}</p>
      </header>
      <div class="article-body">${essay.bodyHtml}</div>
      <nav class="more-essays" aria-label="More essays">
        <h3>More essays</h3>
        ${more.map(({ other, otherIndex }) => `
          <button class="more-essay" type="button" data-essay="${otherIndex}">
            <img src="${escapeHtml(other.image)}" alt="" loading="lazy">
            <span>
              <strong>${escapeHtml(other.title)}</strong>
              <small>${escapeHtml(essayMeta(other))}</small>
            </span>
          </button>`).join("")}
      </nav>
    </article>`);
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

  document.querySelector(".essays-page").addEventListener("click", (event) => {
    const button = event.target.closest("[data-essay]");
    if (button) openEssay(Number(button.dataset.essay));
  });

  /* Inside the reading dialog: "More essays" swaps the article, and
     footnote anchors scroll within the dialog instead of navigating. */
  dialogContent.addEventListener("click", (event) => {
    const moreButton = event.target.closest("[data-essay]");
    if (moreButton) {
      openEssay(Number(moreButton.dataset.essay));
      return;
    }
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor) {
      const target = dialogContent.querySelector(`#${CSS.escape(anchor.getAttribute("href").slice(1))}`);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ block: "start" });
        target.focus({ preventScroll: true });
      }
    }
  });
}

/* ---------------- Photos ---------------- */

let visiblePhotoIndexes = [];
let currentPhotoPosition = 0;

function photoImage(photo, className = "photo-image") {
  if (photo.image) {
    return `<img class="${className}" src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.title)}" loading="lazy" style="aspect-ratio:${escapeHtml(photo.ratio || "4 / 3")}">`;
  }
  return `
    <div class="${className} image-placeholder photo-placeholder" style="--placeholder:${escapeHtml(photo.color || "#eee")}; aspect-ratio:${escapeHtml(photo.ratio || "4 / 3")}" aria-hidden="true">
      <span>${escapeHtml(photo.series)}</span>
    </div>`;
}

function renderPhotos() {
  const wall = $("#photo-wall");
  if (!wall) return;

  const query = $("#photo-search").value.trim().toLowerCase();
  const series = $("#photo-series").value;
  const photos = PHOTOS
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) => series === "all" || photo.series === series)
    .filter(({ photo }) =>
      [photo.title, photo.series, photo.location, photo.caption]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );

  visiblePhotoIndexes = photos.map(({ index }) => index);
  wall.innerHTML = photos.map(({ photo, index }) => `
    <figure class="framed-photo">
      <button type="button" data-photo="${index}" aria-label="View ${escapeHtml(photo.title)} larger">
        ${photoImage(photo)}
      </button>
      <figcaption>
        <strong>${escapeHtml(photo.title)}</strong>
        <span>${escapeHtml(photo.location)} · ${escapeHtml(photo.date)}</span>
      </figcaption>
    </figure>`).join("");

  $("#photo-empty").hidden = photos.length !== 0;
  $("#photo-count").textContent = `${photos.length} ${photos.length === 1 ? "photograph" : "photographs"}`;
}

function showPhoto(index) {
  const photo = PHOTOS[index];
  currentPhotoPosition = visiblePhotoIndexes.indexOf(index);
  openDialog(`
    <figure class="photo-view">
      ${photoImage(photo, "photo-image large-photo")}
      <figcaption>
        <h2>${escapeHtml(photo.title)}</h2>
        <p class="dialog-subtitle">${escapeHtml(photo.series)} · ${escapeHtml(photo.location)} · ${escapeHtml(photo.date)}</p>
        <p>${escapeHtml(photo.caption)}</p>
      </figcaption>
    </figure>`);
}

if (document.body.dataset.page === "photos") {
  const seriesSelect = $("#photo-series");
  [...new Set(PHOTOS.map((photo) => photo.series))].sort().forEach((series) => {
    const option = document.createElement("option");
    option.value = series;
    option.textContent = series;
    seriesSelect.append(option);
  });

  renderPhotos();
  ["#photo-search", "#photo-series"].forEach((selector) =>
    $(selector).addEventListener("input", renderPhotos),
  );

  $("#photo-wall").addEventListener("click", (event) => {
    const button = event.target.closest("[data-photo]");
    if (button) showPhoto(Number(button.dataset.photo));
  });

  const movePhoto = (direction) => {
    if (!visiblePhotoIndexes.length) return;
    currentPhotoPosition =
      (currentPhotoPosition + direction + visiblePhotoIndexes.length) %
      visiblePhotoIndexes.length;
    showPhoto(visiblePhotoIndexes[currentPhotoPosition]);
  };

  $("#photo-prev").addEventListener("click", () => movePhoto(-1));
  $("#photo-next").addEventListener("click", () => movePhoto(1));
  document.addEventListener("keydown", (event) => {
    if (!dialog.open) return;
    if (event.key === "ArrowLeft") movePhoto(-1);
    if (event.key === "ArrowRight") movePhoto(1);
  });
}
