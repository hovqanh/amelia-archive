// ============================================================

// ============================================================

const BOOKS = [
  {
    title: "Someone Who Will Love You in All Your Damaged Glory",
    author: "Raphael Bob-Waksberg",
    year: 2019,
    section: "recent",
    shelf: "Short stories",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "June 15, 2026",
    cover: "", // add: "covers/someone-who-will-love-you.jpg"
    color: "#e8c9cf",
    note: "An enjoyable yet peculiar collection about the erratic emotions of falling in and out of love. Bob-Waksberg’s storytelling feels like a Picasso painting—seemingly scrambled, then beautifully disentangled on closer inspection. I especially loved the unorthodox formats, including board-game rules used to shape the narrative pace.",
  },
  {
    title: "Feeling Is the Secret",
    author: "Neville Goddard",
    year: 1944,
    section: "recent",
    shelf: "Philosophy & spirituality",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "March 24, 2026",
    cover: "", // add: "covers/feeling-is-the-secret.jpg"
    color: "#d8d2c4",
    note: "I was drawn to this book by the line, “We are eternal dreamers, dreaming non-eternal dreams.” Goddard’s law of assumption treats prayer as assuming the feeling of already having what you want, with the conscious mind impressing its desires on the subconscious. Whether or not one accepts his conjectures, it is thought-provoking and capable of inspiring positivity and hope.",
  },
  {
    title: "Brushes with Power: Modern Politics and the Chinese Art of Calligraphy",
    author: "Richard Curt Kraus",
    year: 1991,
    section: "recent",
    shelf: "Art history",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "July 23, 2024",
    cover: "", // add: "covers/brushes-with-power.jpg"
    color: "#b9c4c0",
    note: "",
  },
  {
    title: "Everything I Know About Love",
    author: "Dolly Alderton",
    year: 2018,
    section: "library",
    shelf: "Memoir",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "September 27, 2023",
    cover: "", // add: "covers/everything-i-know-about-love.jpg"
    color: "#c9d2d8",
    note: "",
  },
  {
    title: "Peg and Rose Solve a Murder",
    author: "Laurien Berenson",
    year: 2023,
    section: "library",
    shelf: "Mystery",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "September 5, 2023",
    cover: "", // add: "covers/peg-and-rose-solve-a-murder.jpg"
    color: "#e2d6b8",
    note: "A cozy murder mystery built around Peg, a widowed dog-show judge, and Rose, an ex-nun who was married to a priest. Their bridge-club investigation is messy in the best Peyton Place way, with poodles on the side. The dialogue lets readers collect clues alongside them, making the final revelation especially satisfying.",
  },
  {
    title: "Waiting: The True Confessions of a Waitress",
    author: "Debra Ginsberg",
    year: 2000,
    section: "library",
    shelf: "Memoir",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "August 19, 2023",
    cover: "", // add: "covers/waiting.jpg"
    color: "#d8bfae",
    note: "An engrossing, funny, and sometimes sobering look at restaurant work and the dysfunctional dynamics behind the dining room. Ginsberg also writes about waitressing as a single mother, revealing how a job often dismissed as temporary or unskilled can become a safe haven and a demanding form of care.",
  },
  {
    title: "An Analysis of Roland Barthes’s The Death of the Author",
    author: "Laura Seymour",
    year: 2017,
    section: "library",
    shelf: "Literary theory",
    format: "Essay", // Book | Essay | Poem
    favorite: false,
    dateRead: "August 2, 2023",
    cover: "", // add: "covers/death-of-the-author-analysis.jpg"
    color: "#c8c2d6",
    note: "I picked this up instead of Barthes’s actual essay. It clearly explains his argument for separating a work from its author, while also presenting opposing views and criticisms. I do not generally agree with Barthes, but the dilemma of separating art from artist remains essential to contemporary literature and art.",
  },
  {
    title: "The Book of Laughter and Forgetting",
    author: "Milan Kundera",
    year: 1979,
    section: "library",
    shelf: "Fiction",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "July 30, 2023",
    cover: "", // add: "covers/the-book-of-laughter-and-forgetting.jpg"
    color: "#cfd8c9",
    note: "Kundera begins with an unforgettable claim: “The struggle of man against power is the struggle of memory against forgetting.” His political imagination and quotable introspection are as sharp as ever—I filled seven pages with quotes—but this novel felt more forgettable than The Unbearable Lightness of Being, and its treatment of women remains difficult to ignore.",
  },
  {
    title: "The Four Agreements: A Practical Guide to Personal Freedom",
    author: "Miguel Ruiz",
    year: 1997,
    section: "library",
    shelf: "Philosophy & spirituality",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "June 20, 2023",
    cover: "", // add: "covers/the-four-agreements.jpg"
    color: "#d9c8c8",
    note: "A mystical self-help book rooted in Toltec philosophy and the tension between our inner and outer worlds. I found some of its reassurance easier than accountability, but its central invitation—to speak with integrity, take less personally, avoid assumptions, do your best, and love and forgive without fear of rejection—is approachable and memorable.",
  },
  {
    title: "A History of My Brief Body",
    author: "Billy-Ray Belcourt",
    year: 2020,
    section: "library",
    shelf: "Essays & poetry",
    format: "Essays & poems", // Book | Essay | Poem
    favorite: false,
    dateRead: "May 5, 2023",
    cover: "", // add: "covers/a-history-of-my-brief-body.jpg"
    color: "#c4cbd8",
    note: "Essays, poems, and fragments about Indigenous and queer experience, colonialism, capitalism, desire, and self-reconciliation. I enjoyed the lack of conventional structure; it suits a life lived across categories of marginalization. The writing can be dense and wordy, but that excess feels inseparable from its frustrated, searching voice.",
  },
  {
    title: "The Year of Magical Thinking",
    author: "Joan Didion",
    year: 2005,
    section: "library",
    shelf: "Memoir",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "May 5, 2023",
    cover: "", // add: "covers/the-year-of-magical-thinking.jpg"
    color: "#d6d0bd",
    note: "My first Didion book began as a difficult read, crowded with celebrity names, medical detail, and an unfamiliar world of privilege. Then her writing turns toward grief with extraordinary clarity—marriage, memory, suspense, and the wish for one more day. The ending redeemed my patience, and I would still recommend it as a short, fast read.",
  },
  {
    title: "Keats’s Odes: A Lover’s Discourse",
    author: "Anahid Nersessian",
    year: 2021,
    section: "library",
    shelf: "Poetry & criticism",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "April 20, 2023",
    cover: "", // add: "covers/keatss-odes.jpg"
    color: "#e0d4b8",
    note: "Nersessian’s prose is blunt, lucid, intimate, and passionate—a convincing invitation into Keats’s odes. Through love, Marxism, mythology, feminine pain, fragility, and mortality, she shows how the poems keep returning to beauty without denying decay. I am not usually a poetry reader, but I genuinely enjoyed these analyses.",
  },
  {
    title: "No Longer Human",
    author: "Osamu Dazai",
    year: 1948,
    section: "library",
    shelf: "Fiction",
    format: "Book", // Book | Essay | Poem
    favorite: false,
    dateRead: "April 13, 2023",
    cover: "", // add: "covers/no-longer-human.jpg"
    color: "#b8bcc4",
    note: "Ōba Yōzō’s alienation from other people is dismal, relatable, and often evasive; his self-negation can slide into misogyny and a refusal of accountability. Still, the novel captures an existential crisis and a pivotal encounter between Western ideas and traditional Japanese aristocracy. It offers no comforting awakening—only the haunting memory of someone who seemed, to others, like an angel.",
  },
];

const ESSAYS = [
  {
    title: "Sample Essay: On Keeping an Archive",
    date: "December 16, 2026",
    topic: "Archive",
    minutes: 4,
    image: "", // e.g. "images/archive-essay.jpg"
    color: "#e8e2d5",
    excerpt:
      "A short introduction to why we save photographs, books, tickets, screenshots, and sentences — and what those small records become over time.",
    body: [
      "Replace this sample essay with your own writing. Each string in the body list becomes a paragraph.",
      "You can keep essays short and personal, or use this page for longer pieces. The list stays clean either way: title, date, topic, and a brief excerpt.",
      "When you are ready, add an image path above and this essay will show a thumbnail in the list and a larger image at the top of the reading view.",
    ],
  },
  {
    title: "Sample Essay: Notes From a Slow Morning",
    date: "December 2026",
    topic: "Journal",
    minutes: 3,
    image: "",
    color: "#dde5e8",
    excerpt:
      "A placeholder for a reflective piece — the kind of writing that belongs beside photographs rather than underneath them.",
    body: [
      "This is placeholder text. Paste your essay here, one paragraph at a time.",
      "Quotation marks inside a paragraph need care in JavaScript. Use curly quotes (“like this”) to avoid breaking the file.",
    ],
  },
  {
    title: "Sample Essay: What Law School Is Teaching Me",
    date: "December 2026",
    topic: "Law school",
    minutes: 6,
    image: "",
    color: "#e5dede",
    excerpt:
      "A sample entry for school, work, and the questions that follow you home after class.",
    body: [
      "Replace this with your own reflection.",
      "The topic filter at the top of the Essays page is built automatically from the topic fields in this file.",
    ],
  },
];

const PHOTOS = [
  {
    title: "Sample Photograph I",
    series: "Vietnam",
    date: "2026",
    location: "Ho Chi Minh City",
    image: "", // e.g. "images/vietnam-01.jpg"
    color: "#d9d2c3",
    ratio: "4 / 5",
    caption: "Replace this placeholder with your photograph and a short caption.",
  },
  {
    title: "Sample Photograph II",
    series: "Vietnam",
    date: "2026",
    location: "Ho Chi Minh City",
    image: "",
    color: "#cbd5d8",
    ratio: "3 / 2",
    caption: "Landscape and portrait images can sit together on the museum wall.",
  },
  {
    title: "Sample Photograph III",
    series: "Law school",
    date: "2026",
    location: "San Diego",
    image: "",
    color: "#d8cbcb",
    ratio: "1 / 1",
    caption: "Use series names to group photographs by place, season, or project.",
  },
  {
    title: "Sample Photograph IV",
    series: "Sketchbook",
    date: "2026",
    location: "Studio desk",
    image: "",
    color: "#d5dbc9",
    ratio: "3 / 4",
    caption: "Sketchbook pages and stationery belong in the archive too.",
  },
  {
    title: "Sample Photograph V",
    series: "Vietnam",
    date: "2026",
    location: "District 1",
    image: "",
    color: "#e0d4b8",
    ratio: "4 / 3",
    caption: "Add location and date so the wall reads like a small exhibition.",
  },
  {
    title: "Sample Photograph VI",
    series: "Everyday",
    date: "2026",
    location: "California",
    image: "",
    color: "#c9c7d8",
    ratio: "4 / 5",
    caption: "Ordinary days are worth framing as carefully as trips.",
  },
];
