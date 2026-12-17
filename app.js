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
  dialog.showModal();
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

function essayImage(essay, className = "essay-thumb") {
  if (essay.image) {
    return `<img class="${className}" src="${escapeHtml(essay.image)}" alt="" loading="lazy">`;
  }
  return `<div class="${className} image-placeholder" style="--placeholder:${escapeHtml(essay.color || "#eee")}" aria-hidden="true"><span>${escapeHtml(essay.topic)}</span></div>`;
}

function renderEssays() {
  const list = $("#essay-list");
  if (!list) return;

  const query = $("#essay-search").value.trim().toLowerCase();
  const topic = $("#essay-topic").value;
  const essays = ESSAYS
    .map((essay, index) => ({ essay, index }))
    .filter(({ essay }) => topic === "all" || essay.topic === topic)
    .filter(({ essay }) =>
      [essay.title, essay.topic, essay.excerpt].join(" ").toLowerCase().includes(query),
    );

  list.innerHTML = essays.map(({ essay, index }) => `
    <article class="essay-row">
      <button class="essay-image-button" type="button" data-essay="${index}" aria-label="Read ${escapeHtml(essay.title)}">
        ${essayImage(essay)}
      </button>
      <div>
        <p class="essay-meta">${escapeHtml(essay.date)} · ${escapeHtml(essay.topic)} · ${escapeHtml(essay.minutes)} min read</p>
        <h2><button class="text-button" type="button" data-essay="${index}">${escapeHtml(essay.title)}</button></h2>
        <p>${escapeHtml(essay.excerpt)}</p>
        <button class="read-more" type="button" data-essay="${index}">Read essay →</button>
      </div>
    </article>`).join("");

  $("#essay-empty").hidden = essays.length !== 0;
}

if (document.body.dataset.page === "essays") {
  const topicSelect = $("#essay-topic");
  [...new Set(ESSAYS.map((essay) => essay.topic))].sort().forEach((topic) => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic;
    topicSelect.append(option);
  });

  renderEssays();
  ["#essay-search", "#essay-topic"].forEach((selector) =>
    $(selector).addEventListener("input", renderEssays),
  );

  $("#essay-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-essay]");
    if (!button) return;
    const essay = ESSAYS[Number(button.dataset.essay)];
    openDialog(`
      <article class="article">
        ${essay.image ? essayImage(essay, "article-image") : ""}
        <p class="eyebrow">${escapeHtml(essay.topic)}</p>
        <h2>${escapeHtml(essay.title)}</h2>
        <p class="dialog-subtitle">${escapeHtml(essay.date)} · ${escapeHtml(essay.minutes)} min read</p>
        ${essay.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
      </article>`);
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
