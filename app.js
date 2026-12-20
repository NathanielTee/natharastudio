(function () {
  "use strict";

  // =======================================================================
  // 0. DEVICE CAPABILITY CHECK (SAME AS NATHARA ARCHIVE)
  // =======================================================================
  const isCoarsePointer =
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isLowMemory =
    typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4;

  if (isCoarsePointer || prefersReducedMotion || isLowMemory) {
    document.documentElement.classList.add("low-power");
  }

  // =======================================================================
  // 1. CURATED STUDIO DATASET (PRESERVING REQUIRED WORKS & LIVE STUDIO DATA)
  // =======================================================================
  const ARCHIVE_EXTERNAL_URL = "https://nathanieltee.github.io/natharaarchive/";
  const INSTAGRAM_URL = "https://www.instagram.com/natharastudio/";
  const STUDIO_EMAIL = "nathanieltee.aurelio@gmail.com";

  const PORTFOLIO_WORKS = [
    {
      id: "TA-001",
      code: "TA-001",
      cat: "TA",
      category: "Traditional Art",
      title: "Spiderman",
      year: "2026",
      img: "images/spiderman.webp",
      summary:
        "A hand-drawn study of Spider-Man, exploring the iconic superhero through traditional portraiture.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DaNhfcAjy_Y/?img_index=1",
      featuredOnHome: true,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-002",
      code: "TA-002",
      cat: "TA",
      category: "Traditional Art",
      title: "Charles Leclerc",
      year: "2025",
      img: "images/leclerc.webp",
      summary:
        "A traditional portrait study of Charles Leclerc, the Scuderia Ferrari Formula One driver.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DLR6tRkPJEH/?img_index=1",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1080,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-003",
      code: "TA-003",
      cat: "TA",
      category: "Traditional Art",
      title: "Penguin — DC",
      year: "2025",
      img: "images/pinguindc.webp",
      summary:
        "A character study of the Penguin from DC Comics, one of Gotham City's most distinctive figures.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DJOUZn8vtiq/?img_index=1",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1078,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-004",
      code: "TA-004",
      cat: "TA",
      category: "Traditional Art",
      title: "Ghost — Call of Duty",
      year: "2025",
      img: "images/ghostcod.webp",
      summary:
        "A character study of Simon 'Ghost' Riley from Call of Duty, translated into a traditional drawing.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DKWC-tyPejC/?img_index=1",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 960,
      h: 1280,
      orient: "portrait",
    },
    {
      id: "TA-005",
      code: "TA-005",
      cat: "TA",
      category: "Traditional Art",
      title: "Bruno Mars & Rosé",
      year: "2025",
      img: "images/rose-bruno.webp",
      summary:
        "A paired portrait study featuring Bruno Mars and Rosé, bringing two musical artists together in one composition.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DMee7NqviNg/?img_index=1",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-006",
      code: "TA-006",
      cat: "TA",
      category: "Traditional Art",
      title: "Michael Jackson",
      year: "2025",
      img: "images/michael-jackson.webp",
      summary:
        "A traditional portrait study of Michael Jackson, paying tribute to an enduring icon of popular music.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DMHM_R7Pvca/?img_index=1",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1106,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-007",
      code: "TA-007",
      cat: "TA",
      category: "Traditional Art",
      title: "Eminem",
      year: "2026",
      img: "images/eminem.webp",
      summary:
        "A traditional portrait study of Eminem, capturing the presence of one of hip-hop's most recognisable artists.",
      externalUrl: null,
      igUrl: null,
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-008",
      code: "TA-008",
      cat: "TA",
      category: "Traditional Art",
      title: "Kimi Antonelli",
      year: "2026",
      img: "images/kimi-antoneli.webp",
      summary:
        "A traditional portrait study of Kimi Antonelli, the Italian Formula One racing driver.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DYbuARqDzqs/?img_index=1",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-009",
      code: "TA-009",
      cat: "TA",
      category: "Traditional Art",
      title: "Wonbin",
      year: "2025",
      img: "images/wonbin.webp",
      summary:
        "A traditional portrait study of Wonbin, exploring the recognizable image of the contemporary performer.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DLWeT_vPeFl/?img_index=1",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-010",
      code: "TA-010",
      cat: "TA",
      category: "Traditional Art",
      title: "Veiled Lady",
      year: "2024",
      img: "images/veiled-lady.webp",
      summary:
        "A traditional portrait study centered on a veiled figure, exploring the quiet presence and mystery of the subject.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DDdv1ASSSBV/",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1200,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "TA-011",
      code: "TA-011",
      cat: "TA",
      category: "Traditional Art",
      title: "Evelyn",
      year: "2025",
      img: "images/evelynbd3.webp",
      summary: "A traditional portrait study of Evelyn Baldur's Gate 3.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DDdv1ASSSBV/",
      featuredOnHome: false,
      medium: "Traditional drawing on sketchbook paper (approx. 100–120 gsm)",
      dimensions: "A4 (210 × 297 mm)",
      curatorialNote: "",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "DA-001",
      code: "DA-001",
      cat: "DA",
      category: "Digital Art",
      title: "Under the spotlight",
      year: "2026",
      img: "images/under-the-spotlight.webp",
      summary:
        "Natheus and Cassia captured under direct lighting, inspired by a magazine cover composition.",
      externalUrl: null,
      igUrl: null,
      featuredOnHome: true,
      medium: "",
      dimensions: "",
      curatorialNote:
        "Natheus and Cassia captured under direct lighting, inspired by a magazine cover composition.",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "DA-002",
      code: "DA-002",
      cat: "DA",
      category: "Digital Art",
      title: "Behind the Camera — Natheus",
      year: "2026",
      img: "images/behind-the-camera.webp",
      summary:
        "Natheus capturing a moment through his camera in a landscape-oriented composition.",
      externalUrl: null,
      igUrl: null,
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote:
        "Natheus capturing a moment through his camera in a landscape-oriented composition.",
      palette: [],
      w: 1500,
      h: 844,
      orient: "landscape",
    },
    {
      id: "DA-003",
      code: "DA-003",
      cat: "DA",
      category: "Digital Art",
      title: "In the Field — Natheus & Cassia",
      year: "2026",
      img: "images/in-the-field.webp",
      summary:
        "Natheus and Cassia surrounded by an open field, focusing on atmosphere, composition, and their dynamic together.",
      externalUrl: null,
      igUrl: null,
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote:
        "Natheus and Cassia surrounded by an open field, focusing on atmosphere, composition, and their dynamic together.",
      palette: [],
      w: 1500,
      h: 844,
      orient: "landscape",
    },
    {
      id: "DA-004",
      code: "DA-004",
      cat: "DA",
      category: "Digital Art",
      title: "Natheus Vogue Cover",
      year: "2026",
      img: "images/event-vogue.webp",
      summary:
        "A fashion-inspired portrait of Natheus with a clean editorial approach.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DgpPmvTo8ss/?img_index=1",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote:
        "A fashion-inspired portrait of Natheus with a clean editorial approach.",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "DA-005",
      code: "DA-005",
      cat: "DA",
      category: "Digital Art",
      title: "Silhouette — Natheus",
      year: "2026",
      img: "images/no-face.webp",
      summary:
        "A rendered version of Natheus developed from an earlier silhouette study.",
      externalUrl: null,
      igUrl: null,
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote:
        "A rendered version of Natheus developed from an earlier silhouette study.",
      palette: [],
      w: 1500,
      h: 1125,
      orient: "landscape",
    },
    {
      id: "DA-006",
      code: "DA-006",
      cat: "DA",
      category: "Digital Art",
      title: "Redraw Challenge",
      year: "2026",
      img: "images/then-and-now-art-trend.webp",
      summary: "2023 vs 2026.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DdNlpfmj8_3/?img_index=1",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "2023 vs 2026.",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "DA-007",
      code: "DA-007",
      cat: "DA",
      category: "Digital Art",
      title: "CharSheet Practice",
      year: "",
      img: "images/charsheet-practice.webp",
      summary: "",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DgpPmvTo8ss/?img_index=1",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 1103,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "GD-001",
      code: "GD-001",
      cat: "GD",
      category: "Graphic Design",
      title: "Book Cover — Only Sketches",
      year: "2025",
      img: "images/only-sketches.webp",
      summary:
        "A book cover for personal collection of sketches and visual explorations, celebrating the raw and expressive nature of drawing",
      externalUrl:
        "https://www.mncpublishing.com/product-details.php?id=001612",
      igUrl: null,
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 800,
      h: 1000,
      orient: "portrait",
    },
    {
      id: "GD-002",
      code: "GD-002",
      cat: "GD",
      category: "Graphic Design",
      title: "Final Chapter — BONAFIDE",
      year: "2025",
      img: "images/final-chapter.webp",
      summary:
        "An editorial graduation collage for XII-G, bringing together formal portraits and vintage-inspired imagery through torn halftone textures, bold typography, and electric accents. A visual closing chapter to a shared journey.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DJ_jshazx8L/?img_index=1",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 800,
      h: 1000,
      orient: "portrait",
    },
    {
      id: "GD-003",
      code: "GD-003",
      cat: "GD",
      category: "Graphic Design",
      title: "TURINIUS — Chapter 01",
      year: "2022",
      img: "images/poster-1.webp",
      summary:
        "A class memory poster for SMA Negeri 3 Malang, combining group portraits, filmstrip framing, and pixel-art elements. A visual record of the people and moments that began the story.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DU_RvflElVj/?img_index=1",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 1200,
      h: 800,
      orient: "landscape",
    },
    {
      id: "GD-004",
      code: "GD-004",
      cat: "GD",
      category: "Graphic Design",
      title: "BONAFIDE — Chapter 02",
      year: "2023",
      img: "images/poster-2.webp",
      summary:
        "A warm-toned class poster documenting everyday memories through group portraits, sticker-like cutouts, and recurring visual emblems. A nostalgic snapshot of friendship and the moments in between.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DU_RvflElVj/?img_index=1",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 1200,
      h: 800,
      orient: "landscape",
    },
    {
      id: "GD-005",
      code: "GD-005",
      cat: "GD",
      category: "Graphic Design",
      title: "BONAFIDE — Chapter 03",
      year: "2024",
      img: "images/poster-3.webp",
      summary:
        "PA vintage-inspired editorial poster featuring group portraits, filmstrip details, and recurring lightning and wing motifs. The final chapter in a visual documentation of a class and its memories.",
      externalUrl: null,
      igUrl: "https://www.instagram.com/p/DU_RvflElVj/?img_index=1",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 1200,
      h: 800,
      orient: "landscape",
    },
    {
      id: "GD-006",
      code: "GD-006",
      cat: "GD",
      category: "Graphic Design",
      title: "DISTSONA — Apparel Identity",
      year: "2025",
      img: "images/distsona-logo.webp",
      summary:
        "A streetwear-inspired wordmark built around sharp typography and a vivid red lightning emblem, paired with a clean, widely spaced APPAREL signature.",
      externalUrl: null,
      igUrl: null,
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 1000,
      h: 1000,
      orient: "square",
    },
    {
      id: "GD-007",
      code: "GD-007",
      cat: "GD",
      category: "Graphic Design",
      title: "The Death",
      year: "2024",
      img: "images/the-death.webp",
      summary:
        "A dark editorial composition exploring mortality through gothic typography, distressed textures, skeletal overlays, and stark red-orange accents. A visual reflection on death, silence, and the passage into eternity.",
      externalUrl: null,
      igUrl: null,
      featuredOnHome: true,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      w: 1125,
      h: 1500,
      orient: "portrait",
    },
    {
      id: "WR-001",
      code: "WR-001",
      cat: "WR",
      category: "Writing",
      title: "SKETSA Jiwa",
      year: "2025",
      img: "images/sketsa-jiwa.webp",
      summary:
        "Visual Writing Series I — the starting point of the whole journey: identity, confusion, estrangement, and the effort to understand oneself. 8 issues plus a closing piece. Released 5 July 2025. Guiding question: “Siapa aku sebenarnya?”",
      externalUrl: "https://nathanieltee.github.io/natharaarchive/#jiwa/cover",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      igUrl: "https://www.instagram.com/p/DLusDdIS-9-/",
      w: 1400,
      h: 1400,
      orient: "square",
    },
    {
      id: "WR-002",
      code: "WR-002",
      cat: "WR",
      category: "Writing",
      title: "SKETSA Rasa",
      year: "2026",
      img: "images/sketsa-rasa.webp",
      summary:
        "Visual Writing Series II — relationships and the emotions people carry: loss, longing, attachment, and bonds that leave traces. 11 issues plus a closing piece. Released 10 February 2026. Guiding question: “Kenapa semuanya terasa terlalu dalam?”",
      externalUrl: "https://nathanieltee.github.io/natharaarchive/#rasa/cover",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      igUrl: "https://www.instagram.com/p/DUkCLCqEhYf/",
      w: 1400,
      h: 1400,
      orient: "square",
    },
    {
      id: "WR-003",
      code: "WR-003",
      cat: "WR",
      category: "Writing",
      title: "SKETSA Semu",
      year: "2026",
      img: "images/sketsa-semu.webp",
      summary:
        "Visual Writing Series III — a blurrier territory: memories are questioned, reality feels unreliable, and feelings are seen from a different angle. 9 issues plus a closing piece. Released 12 June 2026. Guiding question: “Apa yang kurasakan ini nyata?”",
      externalUrl: "https://nathanieltee.github.io/natharaarchive/#semu/cover",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      igUrl: "https://www.instagram.com/p/DZeg8aSiYX5/",
      w: 1400,
      h: 1400,
      orient: "square",
    },
    {
      id: "WR-004",
      code: "WR-004",
      cat: "WR",
      category: "Writing",
      title: "SKETSA Hening",
      year: "2026",
      img: "images/sketsa-hening.webp",
      summary:
        "Visual Writing Series IV — the phase of acceptance: not about healing completely, but about no longer fighting what cannot be changed. 10 issues plus a closing piece. Released 3 October 2026. Guiding question: “Apa aku bisa hidup berdampingan dengan semua ini?”",
      externalUrl:
        "https://nathanieltee.github.io/natharaarchive/#hening/cover",
      featuredOnHome: true,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      igUrl: "https://www.instagram.com/p/DeBJsi2CYBO/",
      w: 1400,
      h: 1400,
      orient: "square",
    },
    {
      id: "WR-005",
      code: "WR-005",
      cat: "WR",
      category: "Writing",
      title: "SKETSA Temu",
      year: "2026",
      img: "images/sketsa-temu.webp",
      summary:
        "Visual Writing Series V — about discovery: not only finding someone, but finding direction, purpose, or a reason to keep walking. 12 issues plus a closing piece. Released 10 November 2026. Guiding question: “Apa yang sedang menungguku di depan sana?”",
      externalUrl: "https://nathanieltee.github.io/natharaarchive/#temu/cover",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      igUrl: "https://www.instagram.com/p/Dfi9CzAkq11/",
      w: 1400,
      h: 1400,
      orient: "square",
    },
    {
      id: "WR-006",
      code: "WR-006",
      cat: "WR",
      category: "Writing",
      title: "SKETSA Jatuh",
      year: "2026",
      img: "images/sketsa-jatuh.webp",
      summary:
        "Visual Writing Series VI — love in its most human form: not perfect, but arriving with fear, vulnerability, and the courage to open up. 12 issues plus a closing piece. Released 22 November 2026. Guiding question: “Untuk pertama kalinya, bolehkah aku tinggal?”",
      externalUrl: "https://nathanieltee.github.io/natharaarchive/#jatuh/cover",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      igUrl: "https://www.instagram.com/p/DgB5LW9EnRk/",
      w: 1350,
      h: 1350,
      orient: "square",
    },
    {
      id: "WR-007",
      code: "WR-007",
      cat: "WR",
      category: "Writing",
      title: "SKETSA Pulang",
      year: "2026",
      img: "images/sketsa-pulang.webp",
      summary:
        "Visual Writing Series VII — the closing of the whole journey: coming home does not mean returning to the past, but accepting everything along the way as part of oneself. It offers no perfect ending, only peace. 11 issues plus a closing piece. Released 10 December 2026. Guiding question: “Apa semua ini akhirnya berarti?”",
      externalUrl:
        "https://nathanieltee.github.io/natharaarchive/#pulang/cover",
      featuredOnHome: false,
      medium: "",
      dimensions: "",
      curatorialNote: "",
      palette: [],
      igUrl: "https://www.instagram.com/p/DgwbGeKEnOS/",
      w: 1080,
      h: 1080,
      orient: "square",
    },
  ];

  const STUDIO_DISCIPLINES = [
    {
      num: "01",
      name: "Graphite & Traditional",
      tag: "GRAPHITE · DRAWING",
      description:
        "Graphite drawings, studies, and traditional works. Each begins as a study of something I find interesting — an expression, a figure, a texture.",
    },
    {
      num: "02",
      name: "Digital Art",
      tag: "DIGITAL · ILLUSTRATION",
      description:
        "Digital artworks, illustrations, and visual experiments — a way to explore characters, atmosphere, and ideas.",
    },
    {
      num: "03",
      name: "Writing",
      tag: "POETRY · PROSE",
      description:
        "Poetry, prose, and fragments of thought that often begin where images fall short.",
    },
    {
      num: "04",
      name: "Design",
      tag: "POSTER · LAYOUT",
      description:
        "Posters, layouts, and visual experiments shaped around composition and atmosphere.",
    },
  ];

  const ABOUT_QA_ITEMS = [
    {
      q: "What I Make",
      a: "I work across traditional drawing, digital art, graphic design, and writing. Although each medium has its own approach, I'm interested in how images and words can communicate atmosphere, character, and meaning.",
    },
    {
      q: "How It Started",
      a: "My creative practice began with drawing, particularly graphite studies and portraits. Over time, curiosity led me toward digital art and visual design. Writing eventually became another important part of the process, offering a different way to develop and express ideas.",
    },
    {
      q: "Projects So Far",
      a: "Some of my works are independent studies, while others develop into larger projects. Serial SKETSA is one of my most extensive projects: a completed seven-volume lyrical prose series now preserved in Nathara Archive. Other projects include visual experiments, design work, and digital explorations.",
    },
    {
      q: "What I'm Exploring Now",
      a: "I'm continuing to refine my traditional drawing, develop my digital art and design skills, and explore projects that bring visual expression and writing together. Nathara Studio remains an evolving space for these interests and the work that comes from them.",
    },
  ];

  const TESTIMONIALS = [
    {
      name: "Tamashiro",
      role: "Artist / Musician",
      quote:
        "Nathaniel is someone who imbues meaning into everything he draws, with each of his artworks holding profound significance that deeply stirs our subconscious mind.",
    },
    {
      name: "Thoriq Farrel",
      role: "Photographer",
      quote:
        "I see you as someone who dreams big and imagines endlessly, seeking a balanced life, however ephemeral. Your art is imbued with deep meaning, your poetry, a shining star in the literary sky.",
    },
    {
      name: "Yusya Al-Auza",
      role: "Photographer",
      quote:
        "I have personally seen and appreciated several works created by Nathaniel. His ideas and abilities in crafting various pieces are truly impressive, consistently producing stunning works both digitally and physically.",
    },
    {
      name: "Emmy",
      role: "Digital Artist / Creative Collaborator",
      quote:
        "Nathaniel is an imaginative and detail-oriented artist whose creative process is often shaped by emotion and inspiration. His tendency to overthink reflects the care he puts into every piece, constantly exploring and refining his work to bring his ideas to life.",
    },
  ];

  const COMMISSION_SERVICES = [
    {
      code: "SERVICE 01",
      title: "Traditional Art",
      turnaround: "To be confirmed",
      startingAt: "Contact for quotation.",
      deliverables:
        "Traditional drawing and other traditional artwork services.",
      idealFor: "Details to be added.",
    },
    {
      code: "SERVICE 02",
      title: "Digital Art",
      turnaround: "To be confirmed",
      startingAt: "Contact for quotation.",
      deliverables: "Digital illustrations and related digital artwork.",
      idealFor: "Details to be added.",
    },
    {
      code: "SERVICE 03",
      title: "Graphic Design",
      turnaround: "To be confirmed",
      startingAt: "Contact for quotation.",
      deliverables: "Graphic design and visual communication projects.",
      idealFor: "Details to be added.",
    },
    {
      code: "SERVICE 04",
      title: "Custom Projects",
      turnaround: "To be confirmed",
      startingAt: "Contact for quotation.",
      deliverables:
        "Special creative requests that do not fit the standard categories.",
      idealFor: "Details to be added.",
    },
  ];

  const COMMISSION_STEPS = [
    {
      step: "01",
      title: "Request",
      detail: "The client submits their project requirements and references.",
    },
    {
      step: "02",
      title: "Discussion",
      detail:
        "Discuss the concept, project scope, pricing, and estimated completion time.",
    },
    {
      step: "03",
      title: "Payment",
      detail: "Payment according to the agreed terms.",
    },
    {
      step: "04",
      title: "Production",
      detail:
        "The artwork is created, with revisions according to the agreed policy.",
    },
    {
      step: "05",
      title: "Delivery",
      detail: "The completed work is delivered to the client.",
    },
  ];

  // =======================================================================
  // 2. BESPOKE SVG ARTWORK RENDERER (MUSEUM-GRADE VISUALS FOR EACH PIECE)
  // =======================================================================
  function renderArtworkSvg(workId) {
    const w = PORTFOLIO_WORKS.find((x) => x.id === workId);
    if (!w) return "";
    return w.img
      ? `<img class="art-img art-${w.orient}" data-id="${escapeHtml(w.id)}" src="${w.img}" width="${w.w}" height="${w.h}" alt="${escapeHtml(w.title)}" loading="lazy" decoding="async">`
      : `<div class="art-ph art-ph-${w.orient} font-mono">${escapeHtml(w.code)}<br>PLACEHOLDER<br>${w.w} × ${w.h}</div>`;
  }

  // =======================================================================
  // 3. APPLICATION STATE & CLIPBOARD / UTILITY HELPERS
  // =======================================================================
  const state = {
    activePage: "home", // "home" | "about" | "portfolio" | "commission" | "contact"
    mobileMenuOpen: false,
    portfolioFilter: "All", // "All" | "Traditional" | "Digital" | "Design" | "Writing"
    portfolioLayout: "grid", // "grid" | "index"
    activeWorkId: null, // Artwork modal ID
    openQaIndex: 0,
    copiedEmail: false,
    copiedBrief: false,
    commissionSubmitted: null,
    contactSubmitted: null,
    commissionForm: {
      name: "",
      email: "",
      discipline: "Traditional Art",
      timeline: "Flexible (2–3 Weeks)",
      brief: "",
    },
    contactForm: {
      name: "",
      email: "",
      subject: "Collaboration / General Inquiry",
      message: "",
    },
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function copyTextReliable(text) {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    } catch {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    }
  }

  function setHash(route) {
    try {
      if (!route || route === "home") {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search,
        );
      } else {
        window.history.replaceState(null, "", "#" + route);
      }
    } catch {}
  }

  function applyRouteFromHash(rawHash) {
    const cleaned = (rawHash || "").replace(/^#\/?/, "").toLowerCase();
    const validPages = ["home", "about", "portfolio", "commission", "contact"];
    if (validPages.includes(cleaned)) {
      state.activePage = cleaned === "contact" ? "about" : cleaned;
      state.activeWorkId = null;
      return;
    }
    if (cleaned.startsWith("work/")) {
      const id = cleaned.replace("work/", "");
      const exists = PORTFOLIO_WORKS.some((w) => w.id === id);
      if (exists) {
        state.activeWorkId = id;
      }
    }
  }

  // =======================================================================
  // 4. SHARED SHELL: NAVBAR & FOOTER (CONSISTENT WITH NATHARA ARCHIVE)
  // =======================================================================
  function renderNavbar() {
    const navItems = [
      { id: "home", label: "HOME", tag: "01" },
      { id: "about", label: "ABOUT", tag: "02" },
      { id: "portfolio", label: "PORTFOLIO", tag: "03" },
      { id: "commission", label: "COMMISSION", tag: "04" },
    ];

    return `
          <header class="smoky-navbar">
            <div class="navbar-inner">
              <button
                type="button"
                data-action="navigate"
                data-page="home"
                class="navbar-brand font-mono"
              >
                <span class="pulse-dot" style="width:8px;height:8px;border-radius:9999px;background:#d8c39e;box-shadow:0 0 12px #d8c39e;display:inline-block;flex-shrink:0;"></span>
                <span class="navbar-brand-text">NATHARA STUDIO</span>
              </button>

              <!-- Desktop Navigation -->
              <nav aria-label="Primary Navigation" class="navbar-links font-mono">
                ${navItems
                  .map(
                    (item) => `
                  <button
                    type="button"
                    data-action="navigate"
                    data-page="${item.id}"
                    class="navbar-link-btn ${state.activePage === item.id ? "is-active" : ""}"
                  >
                    ${item.label}
                  </button>
                `,
                  )
                  .join("")}

                <span class="navbar-meta">
                  <span style="width:6px;height:6px;border-radius:9999px;background:#7dd3a8;display:inline-block;"></span>
                  <span>${COMMISSION_STATUS_LABEL[COMMISSION_STATUS].toUpperCase()}</span>
                </span>
              </nav>

              <!-- Mobile Hamburger Button -->
              <button
                type="button"
                data-action="toggle-mobile-menu"
                aria-expanded="${state.mobileMenuOpen ? "true" : "false"}"
                aria-controls="mobile-nav-drawer"
                aria-label="${state.mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}"
                class="hamburger-btn"
              >
                <span class="hamburger-icon" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </button>
            </div>

            ${
              state.mobileMenuOpen
                ? `
              <nav id="mobile-nav-drawer" aria-label="Mobile Navigation" class="mobile-nav-drawer font-mono">
                ${navItems
                  .map(
                    (item) => `
                  <button
                    type="button"
                    data-action="navigate"
                    data-page="${item.id}"
                    class="mobile-nav-item ${state.activePage === item.id ? "is-active" : ""}"
                  >
                    <span>${item.label}</span>
                    <span style="font-size:10px;color:${state.activePage === item.id ? "#d8c39e" : "#c9c6d4"};">
                      ${state.activePage === item.id ? "ACTIVE • " + item.tag : item.tag}
                    </span>
                  </button>
                `,
                  )
                  .join("")}

                <div style="margin-top:0.35rem;padding-top:0.65rem;border-top:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;font-size:10px;letter-spacing:0.14em;color:#c9c6d4;">
                  <span>NATHARA STUDIO</span>
                  <span style="color:#d8c39e;">${COMMISSION_STATUS_LABEL[COMMISSION_STATUS].toUpperCase()}</span>
                </div>
              </nav>
            `
                : ""
            }
          </header>
        `;
  }

  function renderFooter() {
    return `
          <footer style="position:relative;z-index:10;border-top:1px solid rgba(255,255,255,0.08);padding:2.5rem 5vw;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;font-size:11px;letter-spacing:0.15em;color:#c9c6d4;margin-top:auto;" class="font-mono">
            <div>© 2026 NATHARA STUDIO</div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.35rem;">
              <button
                type="button"
                data-action="navigate"
                data-page="portfolio"
                class="font-mono"
                style="background:transparent;border:0;padding:0;font-size:11px;letter-spacing:0.15em;color:#d8c39e;"
              >
                PORTFOLIO
              </button>
              <button
                type="button"
                data-action="navigate"
                data-page="commission"
                class="font-mono"
                style="background:transparent;border:0;padding:0;font-size:11px;letter-spacing:0.15em;color:#d8c39e;"
              >
                COMMISSION
              </button>
              <a
                href="${ARCHIVE_EXTERNAL_URL}"
                target="_blank"
                rel="noopener noreferrer"
                style="color:#f2f0ec;text-decoration:underline;text-underline-offset:4px;"
              >
                NATHARA ARCHIVE ↗
              </a>
              <a
                href="${INSTAGRAM_URL}"
                target="_blank"
                rel="noopener noreferrer"
                style="color:#f2f0ec;text-decoration:underline;text-underline-offset:4px;"
              >
                @NATHARASTUDIO ↗
              </a>
            </div>
          </footer>
        `;
  }

  // =======================================================================
  // 5. PAGE 01: HOME
  // =======================================================================
  function renderHomePage() {
    const selectedWorks = PORTFOLIO_WORKS.filter((w) => w.featuredOnHome);

    return `
          <main class="main-container page-view-enter" style="padding-top:3.25rem;padding-bottom:6rem;flex:1;">
            <!-- Hero Section -->
            <section style="max-width:52rem;">
              <div class="font-mono" style="font-size:11px;letter-spacing:0.24em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.85rem;">
                01 // VISUAL ART, DESIGN & WRITING
              </div>

              <h1 class="font-serif" style="font-size:clamp(3.1rem, 6.8vw, 84px);font-weight:600;line-height:0.98;letter-spacing:-0.02em;margin:0 0 1.35rem 0;">
                Nathara <span class="accent-italic">Studio</span>
              </h1>

              <p style="font-size:clamp(15px, 1.5vw, 16.5px);line-height:1.85;color:#d5d1dc;margin:0 0 1.9rem 0;max-width:44rem;">
                An evolving collection of visual works, writing, and creative experiments by Nathara. Moving between graphite, digital imagery, design, and prose, this studio brings together projects shaped by observation, curiosity, and the relationship between image and language.
              </p>

              <!-- Primary & Secondary Pill Actions -->
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;">
                <button
                  type="button"
                  data-action="navigate"
                  data-page="portfolio"
                  class="btn-primary-gold font-mono"
                >
                  <span>EXPLORE PORTFOLIO →</span>
                </button>

                <button
                  type="button"
                  data-action="navigate"
                  data-page="about"
                  class="smoky-pill font-mono"
                  style="padding:0.65rem 1.2rem;border-radius:9999px;font-size:11.5px;letter-spacing:0.12em;color:#f2f0ec;"
                >
                  ABOUT THE STUDIO
                </button>

                <a
                  href="${ARCHIVE_EXTERNAL_URL}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="smoky-pill font-mono"
                  style="padding:0.65rem 1.2rem;border-radius:9999px;font-size:11.5px;letter-spacing:0.12em;color:#d8c39e;"
                >
                  <span>NATHARA ARCHIVE</span>
                  <span>↗</span>
                </a>
              </div>
            </section>

            <hr class="section-divider" />

            <!-- Selected Works Section -->
            <section aria-labelledby="selected-works-heading">
              <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;margin-bottom:2rem;">
                <div>
                  <div class="font-mono" style="font-size:10.5px;letter-spacing:0.2em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.45rem;">
                    01 // SELECTED WORKS
                  </div>
                  <h2 id="selected-works-heading" class="font-serif" style="font-size:clamp(2rem, 4vw, 38px);font-weight:600;margin:0;line-height:1.1;">
                    Selected <span class="accent-italic">Works</span>
                  </h2>
                </div>

                <button
                  type="button"
                  data-action="navigate"
                  data-page="portfolio"
                  class="smoky-pill font-mono"
                  style="padding:0.55rem 1.05rem;border-radius:9999px;font-size:11px;letter-spacing:0.12em;color:#f2f0ec;"
                >
                  VIEW ALL WORKS (${PORTFOLIO_WORKS.length}) → →
                </button>
              </div>

              <div class="works-grid cols-4">
                ${selectedWorks
                  .map(
                    (work) => `
                  <button
                    type="button"
                    data-action="open-work"
                    data-work-id="${escapeHtml(work.id)}"
                    class="smoky-glass-panel work-card"
                  >
                    <div class="work-artwork-frame">
                      ${renderArtworkSvg(work.id)}
                    </div>
                    <div style="padding:1.15rem 1.2rem;display:flex;flex-direction:column;gap:0.4rem;flex:1;justify-content:space-between;">
                      <div>
                        <div class="font-mono" style="font-size:10px;letter-spacing:0.14em;color:#d8c39e;margin-bottom:0.3rem;display:flex;align-items:center;justify-content:space-between;">
                          <span>${escapeHtml(work.code)} // ${escapeHtml(work.category.toUpperCase())}</span>
                          <span style="color:#c9c6d4;">${escapeHtml(work.year)}</span>
                        </div>
                        <h3 class="font-serif" style="font-size:23px;font-weight:600;margin:0;color:#ffffff;line-height:1.18;">
                          ${escapeHtml(work.title)}
                        </h3>
                      </div>

                      <div class="font-mono" style="padding-top:0.65rem;margin-top:0.35rem;border-top:1px solid rgba(255,255,255,0.08);font-size:10px;letter-spacing:0.12em;color:#c9c6d4;display:flex;align-items:center;justify-content:space-between;">
                        <span>${escapeHtml(work.category)} ${work.year ? " · " + escapeHtml(work.year) : ""}</span>
                        <span style="color:#d8c39e;">INSPECT →</span>
                      </div>
                    </div>
                  </button>
                `,
                  )
                  .join("")}
              </div>
            </section>

            <hr class="section-divider" />

            <!-- Archive Folders -->
            <section aria-labelledby="folders-heading">
              <div style="margin-bottom:1.75rem;">
                <div class="font-mono" style="font-size:10.5px;letter-spacing:0.2em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.45rem;">
                  02 // EXPLORE BY MEDIUM
                </div>
                <h2 id="folders-heading" class="font-serif" style="font-size:clamp(2rem, 4vw, 38px);font-weight:600;margin:0;line-height:1.1;">
                  Four <span class="accent-italic">Creative</span> Fields
                </h2>
                <p style="color:#c9c6d4;margin:0.6rem 0 0;max-width:36rem;">Explore the mediums behind my work, from traditional drawing and digital art to visual design and writing.</p>
              </div>
              ${renderFolderGrid()}
            </section>

            <hr class="section-divider" />

            <!-- Literary Ecosystem Callout (Connecting Nathara Studio & Nathara Archive) -->
            <section class="smoky-glass-panel" style="padding:2rem 2.2rem;border-radius:1.25rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5rem;">
              <div style="max-width:42rem;">
                <div class="font-mono" style="font-size:10.5px;letter-spacing:0.18em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.45rem;">
                  NATHARA ARCHIVE // LITERARY COLLECTION
                </div>
                <h2 class="font-serif" style="font-size:clamp(1.75rem, 3.2vw, 30px);font-weight:600;margin:0 0 0.65rem 0;">
                  Explore Serial  <span class="accent-italic">SKETSA</span>
                </h2>
                <p style="margin:0;font-size:14px;line-height:1.75;color:#b4b0be;">
                  Nathara Archive is the literary counterpart to this studio, bringing together all seven volumes of Serial SKETSA in a dedicated reading space. Explore the series from JIWA to PULANG and follow its journey through identity, emotion, loss, acceptance, and self-discovery.
                </p>
              </div>
              <a
                href="${ARCHIVE_EXTERNAL_URL}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary-gold font-mono"
              >
                <span>VISIT NATHARA ARCHIVE</span>
                <span>↗</span>
              </a>
            </section>

            <hr class="section-divider" />

            <!-- Collaborator Reflections (Preserved Verified Names from Nathara Studio) -->
            <section aria-labelledby="reflections-heading">
              <div style="margin-bottom:1.75rem;">
                <div class="font-mono" style="font-size:10.5px;letter-spacing:0.2em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.45rem;">
                  03 // WORDS FROM OTHERS
                </div>
                <h2 id="reflections-heading" class="font-serif" style="font-size:clamp(2rem, 4vw, 38px);font-weight:600;margin:0;line-height:1.1;">
                  A Few Reflections</span>
                </h2>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:1.1rem;">
                ${TESTIMONIALS.map(
                  (t, i) => `
                  <blockquote class="smoky-glass-panel" style="margin:0;padding:1.35rem 1.45rem;border-radius:1.1rem;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
                    <p class="font-serif" style="margin:0;font-size:18px;font-style:italic;line-height:1.55;color:#f2f0ec;">
                      “${escapeHtml(t.quote)}”
                    </p>
                    <footer style="padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.08);display:flex;align-items:baseline;justify-content:space-between;gap:0.5rem;">
                      <div>
                        <div style="font-size:13px;font-weight:600;color:#ffffff;">${escapeHtml(t.name)}</div>
                        <div class="font-mono" style="font-size:10px;letter-spacing:0.12em;color:#d8c39e;">${escapeHtml(t.role.toUpperCase())}</div>
                      </div>
                      <span class="font-mono" style="font-size:10px;color:#c9c6d4;">0${i + 1}</span>
                    </footer>
                  </blockquote>
                `,
                ).join("")}
              </div>
            </section>

            <hr class="section-divider" />

            <!-- Closing Collaboration Invitation -->
            <section class="smoky-glass-panel" style="padding:2.25rem 2.25rem;border-radius:1.25rem;text-align:center;">
              <div class="font-mono" style="font-size:10.5px;letter-spacing:0.2em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.6rem;">
                INQUIRIES &amp; CONVERSATIONS
              </div>
              <h2 class="font-serif" style="font-size:clamp(2rem, 4vw, 42px);font-weight:600;margin:0 0 0.75rem 0;">
                Have a Project or Idea in Mind?
              </h2>
              <p style="margin:0 auto 1.5rem auto;max-width:36rem;font-size:14.5px;line-height:1.75;color:#b4b0be;">
                For questions, creative conversations, or potential collaborations, feel free to get in touch. Commission services are currently in development, with further details to be announced as they become available.
              </p>
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0.75rem;">
                <button type="button" data-action="navigate" data-page="portfolio" class="btn-primary-gold font-mono">
                  VIEW PORTFOLIO →
                </button>
                <button type="button" data-action="navigate" data-page="contact" class="smoky-pill font-mono" style="padding:0.65rem 1.25rem;border-radius:9999px;font-size:11.5px;letter-spacing:0.12em;color:#f2f0ec;">
                  GET IN TOUCH
                </button>
              </div>
            </section>
          </main>
        `;
  }

  // =======================================================================
  // 6. PAGE 02: ABOUT
  // =======================================================================
  function renderAboutPageBase() {
    return `
          <main class="main-container page-view-enter" style="padding-top:3rem;padding-bottom:6rem;flex:1;">
            <div class="subpage-header">
              <div class="subpage-header-title-wrap">
                <div class="font-mono" style="font-size:11px;letter-spacing:0.22em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.5rem;">
                  02 // ABOUT THE ARTIST
                </div>
                <h1 class="font-serif" style="font-size:clamp(2.4rem, 5vw, 56px);font-weight:600;line-height:1.05;margin:0;">
                  Nathara <span class="accent-italic">Studio</span>
                </h1>
              </div>
              <div class="subpage-header-actions">
                <button type="button" data-action="navigate" data-page="portfolio" class="smoky-pill font-mono" style="padding:0.6rem 1.1rem;border-radius:9999px;font-size:11px;letter-spacing:0.12em;color:#f2f0ec;">
                  VIEW PORTFOLIO →
                </button>
              </div>
            </div>

            <div class="about-grid">
              <!-- Left Column: Studio Portrait Card & Quick Links -->
              <aside class="smoky-glass-panel" style="padding:1.65rem;border-radius:1.25rem;display:flex;flex-direction:column;gap:1.25rem;">
                <!-- Bespoke Artist Portrait Frame -->
                <div style="width:100%;border-radius:0.95rem;overflow:hidden;border:1px solid rgba(216,195,158,0.25);background:#E9E3DC;">
                  <img src="images/portrait.webp" alt="Illustrated portrait of Nathara" width="512" height="512" style="width:100%;height:auto;display:block;mix-blend-mode:multiply;" decoding="async">
                </div>

                <div>
                  <div class="font-mono" style="font-size:10px;letter-spacing:0.18em;color:#d8c39e;margin-bottom:0.25rem;">
                    MULTIDISCIPLINARY ARTIST
                  </div>
                  <h2 class="font-serif" style="font-size:28px;font-weight:600;margin:0 0 0.35rem 0;">
                    Nathara (Nathaniel)
                  </h2>
                  <p style="margin:0;font-size:13px;color:#c9c6d4;line-height:1.65;">
                    English Literature student, graphite portraitist, digital illustrator, and author of Serial SKETSA.
                  </p>
                </div>

                <div style="padding-top:1rem;border-top:1px solid rgba(255,255,255,0.08);display:flex;flex-direction:column;gap:0.6rem;">
                  <button type="button" data-action="navigate" data-page="commission" class="btn-primary-gold font-mono" style="width:100%;justify-content:space-between;">
                    <span>COMMISSION WORK</span>
                    <span>→</span>
                  </button>

                  <a
                    href="${ARCHIVE_EXTERNAL_URL}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="smoky-pill font-mono"
                    style="padding:0.62rem 1rem;border-radius:9999px;font-size:11px;letter-spacing:0.12em;color:#f2f0ec;justify-content:space-between;"
                  >
                    <span>NATHARA ARCHIVE</span>
                    <span>↗</span>
                  </a>

                  <a
                    href="${INSTAGRAM_URL}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="smoky-pill font-mono"
                    style="padding:0.62rem 1rem;border-radius:9999px;font-size:11px;letter-spacing:0.12em;color:#b4b0be;justify-content:space-between;"
                  >
                    <span>@NATHARASTUDIO</span>
                    <span>↗</span>
                  </a>
                </div>
              </aside>

              <!-- Right Column: Biography, Philosophy & Studio Q&A -->
              <div style="display:flex;flex-direction:column;gap:1.5rem;">
                <section class="smoky-glass-panel" style="padding:1.85rem 2rem;border-radius:1.25rem;">
                  <div class="font-mono" style="font-size:10.5px;letter-spacing:0.18em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.5rem;">
                    ARTIST STATEMENT
                  </div>
                  <h2 class="font-serif" style="font-size:30px;font-weight:600;margin:0 0 1rem 0;">
                    Between Image and Language
                  </h2>
                  <div style="display:flex;flex-direction:column;gap:1rem;font-size:15px;line-height:1.85;color:#d5d1dc;">
                    <p style="margin:0;">
                      I'm Nathara, an English Literature student and independent artist exploring different ways to work with images, language, and form. My practice moves between graphite drawing, digital experiments, visual design, and prose. I often begin with something small: a face, a detail, a phrase, or a passing thought, then follow it to see what it might become.

Literature influences the way I approach visual work, while drawing and design continue to shape how I think about writing. Some projects remain independent studies; others grow into longer creative pieces, such as Serial SKETSA. Nathara Studio brings these different practices together, documenting the things I make, learn, and continue to explore.
                    </p>
                  </div>
                </section>

                <!-- Studio Q&A (Preserved 5 Prompts from Nathara Studio) -->
                <section class="smoky-glass-panel" style="padding:1.85rem 2rem;border-radius:1.25rem;">
                  <div class="font-mono" style="font-size:10.5px;letter-spacing:0.18em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.5rem;">
                    STUDIO NOTES // Q&amp;A
                  </div>
                  <h2 class="font-serif" style="font-size:28px;font-weight:600;margin:0 0 1.15rem 0;">
                    A Few Notes About the Practice
                  </h2>

                  <div style="display:flex;flex-direction:column;gap:0.65rem;">
                    ${ABOUT_QA_ITEMS.map((item, idx) => {
                      const isOpen = state.openQaIndex === idx;
                      return `
                        <div class="qa-item${isOpen ? " is-open" : ""}">
                          <button type="button" data-action="toggle-qa" data-index="${idx}" aria-expanded="${isOpen ? "true" : "false"}" aria-controls="qa-panel-${idx}" class="qa-head">
                            <span class="font-serif" style="font-size:20px;font-weight:600;">
                              <span class="font-mono" style="font-size:11px;color:#d8c39e;margin-right:0.55rem;">0${idx + 1}</span>
                              ${escapeHtml(item.q)}
                            </span>
                            <span class="qa-sign" aria-hidden="true"></span>
                          </button>
                          <div class="qa-panel" id="qa-panel-${idx}" role="region">
                            <div class="qa-inner"><div class="qa-text">${escapeHtml(item.a)}</div></div>
                          </div>
                        </div>
                      `;
                    }).join("")}
                  </div>
                </section>
              </div>
            </div>
          </main>
        `;
  }

  // =======================================================================
  // 7. PAGE 03: PORTFOLIO
  // =======================================================================
  const FOLDERS = {
    TA: {
      num: "01",
      name: "Traditional Art",
      blurb: "Graphite drawings, studies, and traditional works.",
      back: "#2c2b30",
      front: "linear-gradient(160deg,#47464e 0%,#232227 100%)",
      paper: "#ebe7de",
      ink: "#1b1a1e",
    },
    DA: {
      num: "02",
      name: "Digital Art",
      blurb: "Digital artworks, illustrations, and visual experiments.",
      back: "#6e1b2a",
      front: "linear-gradient(160deg,#9a2a3e 0%,#53121f 100%)",
      paper: "#f3e3e1",
      ink: "#3b0f18",
    },
    GD: {
      num: "03",
      name: "Graphic Design",
      blurb: "Posters, layouts, and visual design projects.",
      back: "#58534d",
      front: "linear-gradient(160deg,#7d776f 0%,#443f3a 100%)",
      paper: "#e9e4da",
      ink: "#1f1c19",
    },
    WR: {
      num: "04",
      name: "Writing",
      blurb: "Poetry, prose, fragments, and visual writing.",
      back: "#3a1520",
      front: "linear-gradient(160deg,#55212f 0%,#26090f 100%)",
      paper: "#efe2de",
      ink: "#2c0d14",
    },
  };

  function plateCard(w) {
    return `
          <button type="button" data-action="open-work" data-work-id="${escapeHtml(w.id)}" class="smoky-glass-panel work-card work-${w.orient}">
            <div class="work-artwork-frame frame-${w.orient}">${renderArtworkSvg(w.id)}</div>
            <div style="padding:1.1rem 1.25rem;">
              <div class="font-mono" style="font-size:10px;letter-spacing:0.14em;color:#d8c39e;display:flex;justify-content:space-between;">
                <span>${escapeHtml(w.code)}</span><span style="color:#c9c6d4;">${escapeHtml(w.year)}</span>
              </div>
              <h2 class="font-serif" style="font-size:24px;font-weight:600;margin:0.3rem 0 0;color:#ffffff;line-height:1.15;">${escapeHtml(w.title)}</h2>
              ${w.summary ? `<p class="line-clamp-2" style="margin:0.4rem 0 0;font-size:13px;line-height:1.6;color:#b4b0be;">${escapeHtml(w.summary)}</p>` : ""}
            </div>
          </button>`;
  }

  const COMMISSION_STATUS = "TBC"; // OPEN | LIMITED | CLOSED | TBC (to be confirmed) — edit this to update availability
  const COMMISSION_STATUS_LABEL = {
    OPEN: "Open",
    LIMITED: "Limited slots",
    CLOSED: "Closed",
    TBC: "In development",
  };
  const COMMISSION_TERMS = [
    "Payment policy",
    "Revision limits",
    "Estimated turnaround time",
    "Cancellation & refund policy",
    "Copyright & usage rights",
    "Personal & commercial usage",
    "Project-specific restrictions",
  ];
  const COMMISSION_FAQ = [
    "How do I place an order?",
    "What information should I provide?",
    "How long does a commission take?",
    "How many revisions are included?",
    "Do you accept commercial commissions?",
    "What payment methods are available?",
  ];

  function renderCommissionExtras() {
    const det = (items, kind) =>
      items
        .map(
          (t) =>
            `<details style="border-top:1px solid rgba(255,255,255,0.08);padding:0.8rem 0;"><summary class="font-serif" style="cursor:pointer;font-size:20px;color:#fff;">${escapeHtml(t)}</summary><p style="margin:0.5rem 0 0;color:#c9c6d4;font-style:italic;">[${kind} pending — to be provided.]</p></details>`,
        )
        .join("");
    return `
          <section class="smoky-glass-panel" style="padding:1.75rem 2rem;border-radius:1.25rem;margin-top:3rem;">
            <div class="font-mono" style="font-size:11px;letter-spacing:0.18em;color:#d8c39e;">AVAILABILITY // PRICING</div>
            <p style="margin:0.7rem 0 0.4rem;"><span class="font-mono" style="border:1px solid #8E2436;padding:0.3rem 0.8rem;color:#D0677A;">${COMMISSION_STATUS_LABEL[COMMISSION_STATUS]}</span></p>
            <p style="color:#b4b0be;max-width:40rem;">Prices depend on the project's scope. For now: <span class="font-mono">Contact for quotation.</span> Submitting the form below opens your email app with the inquiry pre-filled; nothing is sent until you press send there (direct form backend: pending setup).</p>
          </section>
          <section class="smoky-glass-panel" style="padding:1.75rem 2rem;border-radius:1.25rem;margin-top:2rem;">
            <div class="font-mono" style="font-size:11px;letter-spacing:0.18em;color:#d8c39e;margin-bottom:0.8rem;">TERMS OF SERVICE</div>${det(COMMISSION_TERMS, "Policy")}
          </section>
          <section class="smoky-glass-panel" style="padding:1.75rem 2rem;border-radius:1.25rem;margin-top:2rem;">
            <div class="font-mono" style="font-size:11px;letter-spacing:0.18em;color:#d8c39e;margin-bottom:0.8rem;">FAQ</div>${det(COMMISSION_FAQ, "Answer")}
          </section>`;
  }

  const SOCIALS = [
    {
      key: "ig-studio",
      name: "Nathara Studio",
      handle: "@natharastudio",
      url: "https://www.instagram.com/natharastudio/",
      platform: "Instagram",
      type: "Studio",
      focus: "Art",
      sub: "Artworks, process & studio updates",
      desc: "The home of my artwork: graphite studies, digital illustrations, design, and works in progress.",
      tint: "rgba(142,36,54,0.30)",
      icon: "ig",
      kind: "card",
    },
    {
      key: "ig-archive",
      name: "Nathara Archive",
      handle: "@natharaarchive",
      url: "https://www.instagram.com/natharaarchive/",
      platform: "Instagram",
      type: "Archive",
      focus: "Writing",
      sub: "SKETSA & the literary archive",
      desc: "The literary side of the studio: the serial prose SKETSA and the archive around it.",
      tint: "rgba(216,195,158,0.15)",
      icon: "ig",
      kind: "card",
    },
    {
      key: "ig-personal",
      name: "Nathara (personal)",
      handle: "@tee_nathniel",
      url: "https://www.instagram.com/tee_nathniel",
      platform: "Instagram",
      type: "Personal",
      focus: "Everyday",
      sub: "My personal account",
      desc: "My personal account, outside the studio.",
      tint: "rgba(255,255,255,0.07)",
      icon: "ig",
      kind: "card",
    },
    {
      key: "github",
      name: "NathanielTee",
      handle: "NathanielTee",
      url: "https://github.com/NathanielTee",
      platform: "GitHub",
      type: "Code",
      focus: "Web projects",
      sub: "Web & digital projects",
      desc: "Web and digital projects: small experiments, interactive ideas, and site builds.",
      tint: "rgba(255,255,255,0.07)",
      icon: "gh",
      kind: "card",
    },
    {
      key: "whatsapp",
      name: "WhatsApp",
      handle: "+62 888 5151 888",
      url: "https://wa.me/628885151888",
      sub: "+62 888 5151 888",
      tint: "rgba(110,150,120,0.17)",
      icon: "wa",
      kind: "link",
    },
    {
      key: "email",
      name: "Email",
      handle: STUDIO_EMAIL,
      url: "mailto:" + STUDIO_EMAIL,
      sub: STUDIO_EMAIL,
      tint: "rgba(216,195,158,0.12)",
      icon: "mail",
      kind: "link",
    },
    {
      key: "portfolio-pdf",
      name: "Portfolio 2026",
      handle: "PDF",
      url: "https://drive.google.com/file/d/1Fx46stp_wUeIpRU9elwRgXnLdTUAOIfe/view?usp=sharing",
      sub: "Selected works, 2026 — PDF on Google Drive",
      tint: "rgba(216,195,158,0.15)",
      icon: "pdf",
      kind: "link",
      wide: true,
    },
  ];
  const SOCIAL_ICONS = {
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
    tt: '<path d="M14 4v10.2a3.7 3.7 0 1 1-3.7-3.7M14 4c.4 2.4 2.2 4 4.6 4.2"/>',
    yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9.2l5 2.8-5 2.8z" fill="currentColor" stroke="none"/>',
    gh: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5.1 5.1 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5.1 5.1 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/>',
    wa: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 16.5h4"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M22 7l-10 6L2 7"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="3"/><path d="M5 15V7a2 2 0 0 1 2-2h8"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  };
  function socialIcon(k, size = 22) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL_ICONS[k]}</svg>`;
  }

  function renderContactLinks() {
    return `
          <section class="social-section" aria-labelledby="social-heading" style="margin-top:2rem;">
            <div id="social-heading" class="font-mono" style="font-size:11px;letter-spacing:0.18em;color:#d8c39e;">FIND ME HERE</div>
            <p style="color:#c9c6d4;margin:0.4rem 0 1.1rem;">Follow along, or say hello directly.</p>
            <div class="social-grid">
              ${SOCIALS.map((s) => {
                const inner = `<span class="social-ic">${socialIcon(s.icon)}</span><span class="social-tx"><span class="social-name font-serif">${escapeHtml(s.name)}</span><span class="social-sub">${escapeHtml(s.sub)}</span></span><span class="social-go" aria-hidden="true">${s.kind === "card" ? "→" : "↗"}</span>`;
                return s.kind === "link"
                  ? `<a class="social-tile${s.wide ? " is-wide" : ""}" style="--tint:${s.tint}" href="${s.url}" ${s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${inner}</a>`
                  : `<button type="button" class="social-tile${s.wide ? " is-wide" : ""}" style="--tint:${s.tint}" data-action="open-social" data-key="${s.key}" aria-haspopup="dialog">${inner}</button>`;
              }).join("")}
            </div>
          </section>`;
  }

  function openSocialCard(key, trigger) {
    const s = SOCIALS.find((x) => x.key === key);
    if (!s) return;
    closeSocialCard(true);
    const w = document.createElement("div");
    w.id = "social-card-backdrop";
    w.className = "social-backdrop";
    w._trigger = trigger;
    w.innerHTML = `
          <div class="social-card" role="dialog" aria-modal="true" aria-labelledby="sc-title" style="--tint:${s.tint}">
            <span class="sc-orb sc-orb-a" aria-hidden="true"></span><span class="sc-orb sc-orb-b" aria-hidden="true"></span>
            <button type="button" class="sc-close" data-action="close-social" aria-label="Close">×</button>
            <div class="sc-top">
              <div class="sc-avatar"><img src="images/portrait.webp" alt="" width="84" height="84"></div>
              <div><h3 id="sc-title" class="font-serif">${escapeHtml(s.name)}</h3><div class="font-mono sc-handle">${escapeHtml(s.handle)}</div></div>
            </div>
            <div class="sc-facts">
              <div><span class="font-mono">PLATFORM</span><b>${escapeHtml(s.platform)}</b></div>
              <div><span class="font-mono">TYPE</span><b>${escapeHtml(s.type)}</b></div>
              <div><span class="font-mono">FOCUS</span><b>${escapeHtml(s.focus)}</b></div>
            </div>
            <p class="sc-desc">${escapeHtml(s.desc)}</p>
            <div class="sc-actions">
              <a class="sc-open" href="${s.url}" target="_blank" rel="noopener noreferrer"><span class="sc-arrow">→</span><span class="sc-open-label">Open ${escapeHtml(s.platform)}</span></a>
              <button type="button" class="sc-copy" data-action="copy-social" data-key="${s.key}" aria-label="Copy ${escapeHtml(s.handle)}" title="Copy handle">${socialIcon("copy", 20)}</button>
            </div>
          </div>`;
    document.body.appendChild(w);
    document.body.style.overflow = "hidden";
    const c = w.querySelector(".sc-close");
    if (c) c.focus({ preventScroll: true });
  }

  function closeSocialCard(instant) {
    const w = document.getElementById("social-card-backdrop");
    if (!w) return;
    const t = w._trigger;
    const done = () => {
      w.remove();
      document.body.style.overflow = "";
      if (t && document.contains(t)) t.focus({ preventScroll: true });
    };
    if (instant === true || prefersReducedMotion) {
      done();
      return;
    }
    w.classList.add("is-closing");
    window.setTimeout(done, 240);
  }

  function copySocialHandle(btn) {
    const s = SOCIALS.find((x) => x.key === btn.getAttribute("data-key"));
    if (!s) return;
    const ok = () => {
      btn.classList.add("is-done");
      btn.innerHTML = socialIcon("check", 20);
      btn.setAttribute("aria-label", "Copied");
      window.setTimeout(() => {
        btn.classList.remove("is-done");
        btn.innerHTML = socialIcon("copy", 20);
        btn.setAttribute("aria-label", "Copy " + s.handle);
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(s.handle).then(ok, () => {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = s.handle;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        ok();
      } catch (_) {}
      ta.remove();
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "social-card-backdrop") closeSocialCard();
  });
  document.addEventListener(
    "keydown",
    (e) => {
      const w = document.getElementById("social-card-backdrop");
      if (!w) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeSocialCard();
        return;
      }
      if (e.key === "Tab") {
        const f = [...w.querySelectorAll("button, a[href]")];
        if (!f.length) return;
        const first = f[0],
          last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    true,
  );

  function renderFolderGrid() {
    return `<div class="folders-grid four folder-stage">
          ${Object.keys(FOLDERS)
            .map((k) => {
              const F = FOLDERS[k],
                ws = PORTFOLIO_WORKS.filter((w) => w.cat === k),
                a = ws[0],
                c = ws[1] || ws[0];
              return `
            <article class="folder-card" role="button" tabindex="0" data-action="open-folder" data-category="${k}" aria-label="Open folder ${escapeHtml(F.name)}, ${ws.length} works"
              style="--folder-back:${F.back};--folder-front:${F.front};--folder-border:rgba(255,255,255,0.16);--paper-bg:${F.paper};--paper-ink:${F.ink};">
              <div class="folder-back"><div class="folder-tab" style="color:#f2f0ec;">${F.num} // ${k}</div></div>
              <div class="paper-stack" aria-hidden="true">
                <div class="paper-sheet sheet-1"><div class="font-mono" style="font-size:8.5px;letter-spacing:0.1em;opacity:0.65;">${escapeHtml(c.code)}</div><div class="font-serif" style="font-size:13px;font-weight:700;margin-top:2px;">${escapeHtml(c.title)}</div></div>
                <div class="paper-sheet sheet-2" style="padding:8px;">
                  <div style="height:100%;display:flex;gap:10px;">
                    <div style="width:42%;border-radius:5px;overflow:hidden;background:rgba(0,0,0,0.12);">${renderArtworkSvg(a.id)}</div>
                    <div><div class="font-mono" style="font-size:8.5px;letter-spacing:0.1em;opacity:0.65;">${escapeHtml(a.code)}</div><div class="font-serif" style="font-size:14px;font-weight:700;margin-top:2px;">${escapeHtml(a.title)}</div></div>
                  </div>
                </div>
              </div>
              <div class="folder-front">
                <div class="font-mono" style="font-size:10px;letter-spacing:0.16em;opacity:0.8;">${String(ws.length).padStart(2, "0")} WORKS</div>
                <div><div class="font-serif" style="font-size:2.1rem;font-weight:600;line-height:1;color:#fff;">${escapeHtml(F.name)}</div>
                <div class="font-mono" style="font-size:10px;letter-spacing:0.14em;margin-top:0.6rem;color:#f2f0ec;">OPEN FOLDER →</div></div>
              </div>
            </article>`;
            })
            .join("")}
        </div>`;
  }

  function renderPortfolioPage() {
    const f = state.portfolioFilter;
    const open = FOLDERS[f] ? f : "ALL";
    const list =
      open === "ALL"
        ? PORTFOLIO_WORKS
        : PORTFOLIO_WORKS.filter((w) => w.cat === open);
    const pills = [
      ["ALL", `ALL WORKS (${PORTFOLIO_WORKS.length})`],
      ...Object.keys(FOLDERS).map((k) => [
        k,
        `${k} · ${FOLDERS[k].name.toUpperCase()} (${PORTFOLIO_WORKS.filter((w) => w.cat === k).length})`,
      ]),
    ];
    const pillBar = `
          <div role="tablist" aria-label="Portfolio categories" style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:2rem;">
            ${pills
              .map(([v, label]) => {
                const active = v === open;
                return `<button type="button" role="tab" aria-selected="${active}" data-action="filter-portfolio" data-category="${v}" class="smoky-pill font-mono ${active ? "is-active" : ""}" style="padding:0.52rem 1rem;border-radius:9999px;font-size:11px;letter-spacing:0.12em;color:${active ? "#d8c39e" : "#b4b0be"};">${label}</button>`;
              })
              .join("")}
          </div>`;
    const head = `
          <div class="subpage-header">
            <div class="subpage-header-title-wrap">
              <div class="font-mono" style="font-size:11px;letter-spacing:0.22em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.5rem;">03 // PORTFOLIO${open !== "ALL" ? " // " + open : ""}</div>
              <h1 class="font-serif" style="font-size:clamp(2.4rem,5vw,56px);font-weight:600;line-height:1.05;margin:0;">${open === "ALL" ? "All Projects" : escapeHtml(FOLDERS[open].name)}</h1>
              <p style="color:#c9c6d4;margin:0.6rem 0 0;max-width:34rem;">${open === "ALL" ? "Graphite, digital art, writing, design, and other things I'm currently exploring." : escapeHtml(FOLDERS[open].blurb)}</p>
            </div>
            <div class="subpage-header-actions font-mono">
              ${["grid", "index"].map((l) => `<button type="button" data-action="set-portfolio-layout" data-layout="${l}" class="smoky-pill ${state.portfolioLayout === l ? "is-active" : ""}" style="padding:0.52rem 0.95rem;border-radius:9999px;font-size:10.5px;letter-spacing:0.12em;color:${state.portfolioLayout === l ? "#d8c39e" : "#c9c6d4"};">${l === "grid" ? "GALLERY" : "INDEX"}</button>`).join("")}
            </div>
          </div>`;
    const body =
      state.portfolioLayout === "grid"
        ? `<div class="works-grid cols-3${open === "WR" ? " is-uniform" : ""}">${list.map(plateCard).join("")}</div>`
        : `<div style="display:flex;flex-direction:column;gap:0.65rem;">${list
            .map(
              (w) => `
            <button type="button" data-action="open-work" data-work-id="${escapeHtml(w.id)}" class="index-list-row">
              <span class="font-mono" style="font-size:11px;color:#d8c39e;">${escapeHtml(w.code)}</span>
              <div><div class="font-serif" style="font-size:22px;font-weight:600;color:#ffffff;">${escapeHtml(w.title)}</div>${w.summary ? `<div style="font-size:12.5px;color:#c9c6d4;">${escapeHtml(w.summary)}</div>` : ""}</div>
              <span class="index-list-medium font-mono" style="font-size:10.5px;letter-spacing:0.1em;color:#b4b0be;">${escapeHtml(w.category.toUpperCase())}${w.year ? " · " + escapeHtml(w.year) : ""}</span>
              <span class="font-mono" style="font-size:10.5px;letter-spacing:0.12em;color:#d8c39e;">OPEN →</span>
            </button>`,
            )
            .join("")}</div>`;
    const web = `
          <div style="margin-top:3rem;" class="smoky-glass-panel"><div style="padding:1.4rem 1.6rem;">
            <div class="font-mono" style="font-size:10.5px;letter-spacing:0.16em;color:#d8c39e;">+ // WEB &amp; DIGITAL PROJECTS</div>
            <p style="margin:0.5rem 0 0.8rem;color:#b4b0be;max-width:40rem;">Small digital projects, web experiments, and interactive ideas: Main Website · Animated Text · 404 Not Found Page · Happy Birthday · Valentine Project · Exhibition Website.</p>
            <a class="font-mono" style="font-size:11px;letter-spacing:0.12em;color:#d8c39e;" href="https://github.com/NathanielTee" target="_blank" rel="noopener noreferrer">SEE MORE ON GITHUB ↗</a></div></div>`;
    return `<main class="main-container page-view-enter" style="padding-top:3rem;padding-bottom:6rem;flex:1;">${head}${pillBar}${body}${web}</main>`;
  }

  // =======================================================================
  // 8. PAGE 04: COMMISSION
  // =======================================================================
  function renderCommissionPage() {
    const SERVICES_DEV = [
      {
        n: "01",
        t: "Traditional Art",
        d: "Graphite portraits, pencil drawings, and selected traditional artwork. Formats, materials, packaging, and shipping are still being developed.",
      },
      {
        n: "02",
        t: "Digital Art",
        d: "Digital illustrations, character studies, and visual artwork. This area is still developing as I refine my style and workflow.",
      },
      {
        n: "03",
        t: "Graphic Design",
        d: "Posters, social media graphics, and simple editorial layouts, matched to what I can currently produce well.",
      },
    ];
    const STEPS_DEV = [
      [
        "STEP 01",
        "Define the Scope",
        "Establishing what each service includes, its deliverables, limitations, and suitable project types.",
      ],
      [
        "STEP 02",
        "Establish the Terms",
        "Developing pricing structures, payment methods, revision policies, turnaround times, and delivery arrangements.",
      ],
      [
        "STEP 03",
        "Prepare & Test",
        "Preparing sample works, refining workflows, and evaluating the services through initial projects.",
      ],
      [
        "STEP 04",
        "Official Opening",
        "Publishing the finalized service catalogue and opening commission inquiries once the necessary arrangements are ready.",
      ],
    ];
    const FAQ_DEV = [
      [
        "Are commissions currently open?",
        "Not yet. I'm still developing the available services, pricing structures, and working procedures. Updates will be published here once the services are ready.",
      ],
      [
        "Can I discuss a future project?",
        "Yes. You can send an early inquiry using the form below. It is an expression of interest rather than a confirmed booking.",
      ],
      [
        "Are prices and turnaround times available?",
        "Not at this stage. Pricing and estimated completion times will be determined according to the scope and requirements of each service.",
      ],
      [
        "Do you accept traditional artwork shipping requests?",
        "Shipping arrangements for traditional artwork are still being developed. Delivery options and costs will be confirmed before physical commissions become available.",
      ],
    ];
    const card =
      "background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.08);border-radius:1rem;padding:1.5rem 1.6rem;";
    const eyebrow = (t) =>
      `<div class="font-mono" style="font-size:11px;letter-spacing:0.18em;color:#d8c39e;margin-bottom:0.8rem;">${t}</div>`;
    const input =
      "background:#0f0f14;border:1px solid rgba(255,255,255,0.12);color:#f2f0ec;padding:0.7rem;font:inherit;";
    return `
        <main class="main-container page-view-enter" style="padding-top:3rem;padding-bottom:6rem;flex:1;">
          <div class="subpage-header"><div class="subpage-header-title-wrap">
            <div class="font-mono" style="font-size:11px;letter-spacing:0.22em;color:#d8c39e;margin-bottom:0.5rem;">04 // SERVICES IN DEVELOPMENT</div>
            <h1 class="font-serif" style="font-size:clamp(2.4rem,5vw,56px);font-weight:600;line-height:1.05;margin:0;">Creative Services</h1>
          </div>
          <div class="subpage-header-actions"><span class="font-mono" style="border:1px solid #8E2436;padding:0.4rem 0.9rem;color:#D0677A;font-size:11px;letter-spacing:0.12em;">IN DEVELOPMENT</span></div></div>
          <p style="color:#b4b0be;max-width:40rem;margin:1.2rem 0 2.5rem;">Nathara Studio is currently developing a selection of creative services based on my existing work and ongoing interests. Each service is being refined in terms of scope, workflow, pricing, and delivery. Further details will be announced as the services become ready.</p>

          <section style="margin-bottom:3rem;">
            ${eyebrow("SERVICES")}
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;">
              ${SERVICES_DEV.map((s) => `<div style="${card}"><div class="font-mono" style="font-size:11px;color:#d8c39e;">SERVICE ${s.n}</div><h3 class="font-serif" style="font-size:26px;margin:0.4rem 0 0.6rem;color:#fff;">${s.t}</h3><p style="color:#b4b0be;font-size:14px;margin:0 0 1rem;">${s.d}</p><span class="font-mono" style="font-size:10px;letter-spacing:0.12em;color:#c9c6d4;">STATUS: IN DEVELOPMENT</span></div>`).join("")}
            </div>
          </section>

          <section style="margin-bottom:3rem;">
            ${eyebrow("DEVELOPMENT // FROM IDEA TO SERVICE")}
            <h2 class="font-serif" style="font-size:clamp(1.8rem,4vw,2.6rem);margin:0 0 1.4rem;color:#fff;">Preparing the First Collection of Services</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem;">
              ${STEPS_DEV.map((x) => `<div style="${card}"><div class="font-mono" style="font-size:10px;letter-spacing:0.14em;color:#d8c39e;">${x[0]}</div><h3 class="font-serif" style="font-size:20px;margin:0.4rem 0 0.5rem;color:#fff;">${x[1]}</h3><p style="color:#c9c6d4;font-size:13px;margin:0;">${x[2]}</p></div>`).join("")}
            </div>
          </section>

          <section style="margin-bottom:3rem;${card}">
            ${eyebrow("BEFORE YOU INQUIRE")}
            <h2 class="font-serif" style="font-size:28px;margin:0 0 0.8rem;color:#fff;">A Note on Current Availability</h2>
            <p style="color:#b4b0be;margin:0 0 0.8rem;">Commission bookings are not officially open yet. This page serves as a preview of the creative services currently being developed.</p>
            <p style="color:#b4b0be;margin:0;">Early inquiries are welcome, but submitting an inquiry does not constitute a booking or guarantee service availability. Pricing, timelines, payment terms, and delivery arrangements will be confirmed before any official commission opening.</p>
          </section>

          <section style="margin-bottom:3rem;">
            ${eyebrow("EARLY INTEREST // PROJECT INQUIRY")}
            <h2 class="font-serif" style="font-size:clamp(1.8rem,4vw,2.6rem);margin:0 0 0.8rem;color:#fff;">Share an Idea</h2>
            <p style="color:#b4b0be;max-width:40rem;margin:0 0 1.5rem;">Have a future project in mind? Share a brief description of what you're looking for. Your inquiry helps me understand the kinds of projects people are interested in as I develop the studio's services.</p>
            <form id="inquiry-form" novalidate style="display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;max-width:44rem;">
              <label class="font-mono" style="font-size:10.5px;letter-spacing:0.12em;color:#c9c6d4;display:flex;flex-direction:column;gap:0.4rem;">YOUR NAME *<input name="name" required style="${input}"></label>
              <label class="font-mono" style="font-size:10.5px;letter-spacing:0.12em;color:#c9c6d4;display:flex;flex-direction:column;gap:0.4rem;">EMAIL OR INSTAGRAM HANDLE *<input name="contact" required style="${input}"></label>
              <label class="font-mono" style="font-size:10.5px;letter-spacing:0.12em;color:#c9c6d4;display:flex;flex-direction:column;gap:0.4rem;grid-column:1/-1;">AREA OF INTEREST<select name="area" style="${input}"><option>Traditional Art</option><option>Digital Art</option><option>Graphic Design</option><option>Not Sure Yet</option></select></label>
              <label class="font-mono" style="font-size:10.5px;letter-spacing:0.12em;color:#c9c6d4;display:flex;flex-direction:column;gap:0.4rem;grid-column:1/-1;">PROJECT IDEA / MESSAGE *<textarea name="message" required rows="6" style="${input}"></textarea></label>
              <p id="inquiry-status" role="status" aria-live="polite" class="font-mono" style="grid-column:1/-1;font-size:11px;color:#c9c6d4;margin:0;min-height:1.2em;"></p>
              <div style="grid-column:1/-1;display:flex;flex-direction:column;gap:0.6rem;">
                <button type="submit" class="font-mono" style="align-self:flex-start;background:#d8c39e;color:#171719;border:0;border-radius:9999px;padding:0.8rem 1.4rem;font-size:11px;letter-spacing:0.14em;cursor:pointer;">PREPARE EMAIL →</button>
                <p class="font-mono" style="font-size:10.5px;color:#c9c6d4;margin:0;">This form opens a pre-filled email draft in your email application. Your inquiry will only be sent after you review and send the message.</p>
              </div>
            </form>
          </section>

          <section>
            ${eyebrow("FAQ")}
            ${FAQ_DEV.map((q, i) => `<details style="border-top:1px solid rgba(255,255,255,0.08);padding:0.9rem 0;"><summary class="font-serif" style="cursor:pointer;font-size:20px;color:#fff;">0${i + 1} — ${q[0]}</summary><p style="margin:0.6rem 0 0;color:#c9c6d4;">${q[1]}</p></details>`).join("")}
          </section>
        </main>`;
  }

  // =======================================================================
  // 9. PAGE 05: CONTACT
  // =======================================================================
  function renderAboutPage() {
    const about = renderAboutPageBase().replace(/\s*<\/main>\s*$/, "");
    const contact = renderContactPageBase()
      .replace(/^\s*<main[^>]*>/, "")
      .replace(/<\/main>\s*$/, "");
    return `${about}
            <hr class="section-divider" style="margin-top:4rem;" />
            <div id="contact-section" style="padding-top:2rem;">${contact}</div>
          </main>`;
  }

  function renderContactPageBase() {
    return `
          <main class="main-container page-view-enter" style="padding-top:3rem;padding-bottom:6rem;flex:1;">
            <div class="subpage-header">
              <div class="subpage-header-title-wrap">
                <div class="font-mono" style="font-size:11px;letter-spacing:0.22em;color:#d8c39e;text-transform:uppercase;margin-bottom:0.5rem;">
                  05 // CORRESPONDENCE &amp; CHANNELS
                </div>
                <h1 class="font-serif" style="font-size:clamp(2.4rem, 5vw, 56px);font-weight:600;line-height:1.05;margin:0;">
                  Let's <span class="accent-italic">Collaborate</span>
                </h1>
              </div>
            </div>

            <div class="about-grid">
              <!-- Direct Studio Channels -->
              <aside class="smoky-glass-panel" style="padding:1.75rem;border-radius:1.25rem;display:flex;flex-direction:column;gap:1.25rem;">
                <div>
                  <div class="font-mono" style="font-size:10px;letter-spacing:0.18em;color:#d8c39e;margin-bottom:0.35rem;">
                    DIRECT CHANNELS
                  </div>
                  <h2 class="font-serif" style="font-size:26px;font-weight:600;margin:0 0 0.5rem 0;">
                    Open for Conversations
                  </h2>
                  <p style="margin:0;font-size:13.5px;line-height:1.7;color:#b4b0be;">
                    Got an idea, a publication project, or just want to say hi? Reach out through any of the channels below.
                  </p>
                </div>

                <div style="display:flex;flex-direction:column;gap:0.75rem;padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.08);">
                  <div style="padding:0.85rem 1rem;border-radius:0.85rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);">
                    <div class="font-mono" style="font-size:9.5px;letter-spacing:0.15em;color:#c9c6d4;margin-bottom:0.25rem;">STUDIO EMAIL</div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                      <span class="font-mono" style="font-size:12px;color:#f2f0ec;word-break:break-all;">${STUDIO_EMAIL}</span>
                      <button type="button" data-action="copy-email" class="smoky-pill font-mono" style="padding:0.32rem 0.65rem;border-radius:9999px;font-size:10px;letter-spacing:0.1em;color:#d8c39e;flex-shrink:0;">
                        ${state.copiedEmail ? "COPIED ✓" : "COPY"}
                      </button>
                    </div>
                  </div>

                  <a
                    href="${INSTAGRAM_URL}"
                    target="_blank"
                    rel="noopener noreferrer"
                    style="padding:0.85rem 1rem;border-radius:0.85rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);text-decoration:none;display:flex;align-items:center;justify-content:space-between;"
                  >
                    <div>
                      <div class="font-mono" style="font-size:9.5px;letter-spacing:0.15em;color:#c9c6d4;margin-bottom:0.2rem;">INSTAGRAM</div>
                      <div class="font-mono" style="font-size:12px;color:#f2f0ec;">@natharastudio</div>
                    </div>
                    <span class="font-mono" style="color:#d8c39e;font-size:12px;">↗</span>
                  </a>

                  <a
                    href="${ARCHIVE_EXTERNAL_URL}"
                    target="_blank"
                    rel="noopener noreferrer"
                    style="padding:0.85rem 1rem;border-radius:0.85rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);text-decoration:none;display:flex;align-items:center;justify-content:space-between;"
                  >
                    <div>
                      <div class="font-mono" style="font-size:9.5px;letter-spacing:0.15em;color:#c9c6d4;margin-bottom:0.2rem;">LITERARY ARCHIVE</div>
                      <div class="font-mono" style="font-size:12px;color:#f2f0ec;">natharaarchive</div>
                    </div>
                    <span class="font-mono" style="color:#d8c39e;font-size:12px;">↗</span>
                  </a>
                </div>

                <div class="font-mono" style="font-size:10px;letter-spacing:0.14em;color:#c9c6d4;padding-top:0.5rem;">
                  BASED IN INDONESIA (UTC+7)
                </div>
              </aside>

              <!-- Direct Note Form -->
              <div class="smoky-glass-panel" style="padding:1.85rem 2rem;border-radius:1.25rem;">
                <div class="font-mono" style="font-size:10.5px;letter-spacing:0.18em;color:#d8c39e;margin-bottom:0.4rem;">
                  DIRECT MESSAGE
                </div>
                <h2 class="font-serif" style="font-size:28px;font-weight:600;margin:0 0 1.25rem 0;">
                  Send a Note to the Studio
                </h2>

                ${
                  state.contactSubmitted
                    ? `
                    <div style="padding:1.25rem;border-radius:0.95rem;background:rgba(216,195,158,0.1);border:1px solid rgba(216,195,158,0.38);margin-bottom:1.25rem;">
                      <div class="font-mono" style="font-size:10.5px;letter-spacing:0.15em;color:#d8c39e;margin-bottom:0.35rem;">
                        NOTE RECEIVED
                      </div>
                      <p style="margin:0 0 0.75rem 0;font-size:14px;line-height:1.7;color:#f2f0ec;">
                        Thank you for reaching out, <strong>${escapeHtml(state.contactSubmitted.name)}</strong>. Your note regarding <em>${escapeHtml(state.contactSubmitted.subject)}</em> has been recorded.
                      </p>
                      <button type="button" data-action="reset-contact-form" class="smoky-pill font-mono" style="padding:0.5rem 0.95rem;border-radius:9999px;font-size:10.5px;letter-spacing:0.1em;color:#f2f0ec;">
                        SEND ANOTHER NOTE
                      </button>
                    </div>
                  `
                    : ""
                }

                <form id="contact-form" style="display:flex;flex-direction:column;gap:1rem;">
                  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:0.9rem;">
                    <div>
                      <label for="cnt-name" class="font-mono" style="display:block;font-size:10px;letter-spacing:0.14em;color:#c9c6d4;margin-bottom:0.4rem;">NAME *</label>
                      <input id="cnt-name" name="name" type="text" required value="${escapeHtml(state.contactForm.name)}" placeholder="Your name" class="studio-input" />
                    </div>
                    <div>
                      <label for="cnt-email" class="font-mono" style="display:block;font-size:10px;letter-spacing:0.14em;color:#c9c6d4;margin-bottom:0.4rem;">EMAIL *</label>
                      <input id="cnt-email" name="email" type="email" required value="${escapeHtml(state.contactForm.email)}" placeholder="you@example.com" class="studio-input" />
                    </div>
                  </div>

                  <div>
                    <label for="cnt-subject" class="font-mono" style="display:block;font-size:10px;letter-spacing:0.14em;color:#c9c6d4;margin-bottom:0.4rem;">SUBJECT</label>
                    <input id="cnt-subject" name="subject" type="text" value="${escapeHtml(state.contactForm.subject)}" class="studio-input" />
                  </div>

                  <div>
                    <label for="cnt-message" class="font-mono" style="display:block;font-size:10px;letter-spacing:0.14em;color:#c9c6d4;margin-bottom:0.4rem;">MESSAGE *</label>
                    <textarea id="cnt-message" name="message" rows="5" required placeholder="Write your message, collaboration idea, or question..." class="studio-input">${escapeHtml(state.contactForm.message)}</textarea>
                  </div>

                  <div>
                    <button type="submit" class="btn-primary-gold font-mono">
                      SEND MESSAGE →
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ${renderContactLinks()}
          </main>
        `;
  }

  // =======================================================================
  // 10. ARTWORK INSPECTION MODAL (INSPIRED BY NATHARA ARCHIVE READER)
  // =======================================================================
  function renderWorkModal() {
    if (!state.activeWorkId) return "";
    const idx = PORTFOLIO_WORKS.findIndex((w) => w.id === state.activeWorkId);
    if (idx === -1) return "";
    const work = PORTFOLIO_WORKS[idx];
    const prevWork =
      PORTFOLIO_WORKS[
        (idx - 1 + PORTFOLIO_WORKS.length) % PORTFOLIO_WORKS.length
      ];
    const nextWork = PORTFOLIO_WORKS[(idx + 1) % PORTFOLIO_WORKS.length];

    return `
          <div
            id="work-modal-backdrop"
            class="animate-modal-backdrop"
            style="position:fixed;inset:0;z-index:50;background:rgba(5,5,8,0.84);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;padding:1rem;"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
          >
            <div class="smoky-glass-panel animate-modal-shell" style="width:100%;max-width:54rem;max-height:92dvh;display:flex;flex-direction:column;border-radius:1.15rem;overflow:hidden;">
              <!-- Modal Top Bar -->
              <div style="padding:0.85rem 1.25rem;border-bottom:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-shrink:0;">
                <div style="display:flex;align-items:center;gap:0.65rem;min-width:0;">
                  <span style="width:9px;height:9px;border-radius:9999px;background:#d8c39e;box-shadow:0 0 12px #d8c39e;flex-shrink:0;"></span>
                  <span class="font-mono" style="font-size:11px;letter-spacing:0.14em;color:#f2f0ec;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                    WORK ${escapeHtml(work.code)} // ${escapeHtml(work.category.toUpperCase())} ${work.year ? " · " + escapeHtml(work.year) : ""}
                  </span>
                </div>

                <button
                  type="button"
                  id="work-modal-close"
                  data-action="close-work"
                  aria-label="Close artwork detail"
                  class="btn-subtle"
                  style="width:32px;height:32px;border-radius:9999px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.08);color:#ffffff;font-size:12px;display:inline-flex;align-items:center;justify-content:center;"
                >
                  ✕
                </button>
              </div>

              <!-- Modal Body -->
              <div style="overflow-y:auto;padding:1.35rem;flex:1;">
                <div class="artwork-modal-grid" style="gap:1.5rem;align-items:center;">
                  <div style="border-radius:0.9rem;overflow:hidden;border:1px solid rgba(255,255,255,0.12);box-shadow:0 18px 38px rgba(0,0,0,0.5);">
                    ${renderArtworkSvg(work.id)}
                  </div>

                  <div style="display:flex;flex-direction:column;gap:1rem;">
                    <div>
                      <div class="font-mono" style="font-size:10px;letter-spacing:0.18em;color:#d8c39e;margin-bottom:0.3rem;">
                        ${escapeHtml(work.category.toUpperCase())} ${work.year ? " · " + escapeHtml(work.year) : ""}
                      </div>
                      <h2 id="work-modal-title" class="font-serif" style="font-size:clamp(28px, 4vw, 36px);font-weight:600;margin:0;line-height:1.1;color:#ffffff;">
                        ${escapeHtml(work.title)}
                      </h2>
                    </div>

                    ${work.summary ? `<p style="margin:0;font-size:14.5px;line-height:1.78;color:#d5d1dc;">${escapeHtml(work.summary)}</p>` : ""}

                    <!-- Tonal Swatches -->
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
                      <span class="font-mono" style="white-space:nowrap;font-size:10px;letter-spacing:.14em;color:#c9c6d4;">${escapeHtml(work.code)}</span>

                      ${work.cat === "TA" || work.cat === "DA" ? `<div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:flex-end;"><button type="button" data-action="inquire-similar" data-title="${escapeHtml(work.title)}" data-category="${escapeHtml(work.category)}" class="smoky-pill font-mono" style="padding:0.48rem 0.9rem;border-radius:9999px;font-size:10.5px;letter-spacing:0.1em;color:#d8c39e;">EARLY INQUIRY →</button><a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer" class="smoky-pill font-mono" style="padding:0.48rem 0.9rem;border-radius:9999px;font-size:10.5px;letter-spacing:0.1em;color:#d8c39e;display:inline-flex;align-items:center;">VIEW ON INSTAGRAM ↗</a></div>` : work.externalUrl ? `<div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:flex-end;"><a href="${escapeHtml(work.externalUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary-gold font-mono" style="padding:0.5rem 0.95rem;font-size:10.5px;">READ IN ARCHIVE ↗</a>${work.igUrl ? `<a href="${escapeHtml(work.igUrl)}" target="_blank" rel="noopener noreferrer" class="smoky-pill font-mono" style="padding:0.48rem 0.9rem;border-radius:9999px;font-size:10.5px;letter-spacing:0.1em;color:#d8c39e;display:inline-flex;align-items:center;">VIEW ON INSTAGRAM ↗</a>` : ""}</div>` : `<button type="button" data-action="inquire-similar" data-title="${escapeHtml(work.title)}" data-category="${escapeHtml(work.category)}" class="smoky-pill font-mono" style="padding:0.48rem 0.9rem;border-radius:9999px;font-size:10.5px;letter-spacing:0.1em;color:#d8c39e;">EARLY INQUIRY →</button>`}
                    </div>
                  </div>
                </div>
              </div>

              <!-- Modal Footer Navigation -->
              <div style="padding:0.75rem 1.25rem;border-top:1px solid rgba(255,255,255,0.1);background:rgba(11,11,13,0.9);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
                <button type="button" data-action="open-work" data-work-id="${escapeHtml(prevWork.id)}" class="btn-subtle font-mono" style="font-size:11px;padding:0.45rem 0.85rem;border-radius:0.75rem;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.04);color:#f2f0ec;">
                  ← PREV (${escapeHtml(prevWork.code)})
                </button>
                <span class="font-mono" style="font-size:11px;color:#c9c6d4;">
                  ${String(idx + 1).padStart(2, "0")} / ${String(PORTFOLIO_WORKS.length).padStart(2, "0")}
                </span>
                <button type="button" data-action="open-work" data-work-id="${escapeHtml(nextWork.id)}" class="btn-subtle font-mono" style="font-size:11px;padding:0.45rem 0.85rem;border-radius:0.75rem;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.04);color:#f2f0ec;">
                  NEXT (${escapeHtml(nextWork.code)}) →
                </button>
              </div>
            </div>
          </div>
        `;
  }

  // =======================================================================
  // 11. RENDER CONTROLLER & EVENT DELEGATION
  // =======================================================================
  function renderApp() {
    const app = document.getElementById("app");
    let pageHtml = "";
    switch (state.activePage) {
      case "about":
        pageHtml = renderAboutPage();
        break;
      case "portfolio":
        pageHtml = renderPortfolioPage();
        break;
      case "commission":
        pageHtml = renderCommissionPage();
        break;
      case "contact":
        pageHtml = renderContactPage();
        break;
      case "home":
      default:
        pageHtml = renderHomePage();
        break;
    }

    const samePage = renderApp._last === state.activePage;
    const keepY = window.scrollY;
    app.innerHTML = `
          ${renderNavbar()}
          ${pageHtml}
          ${renderFooter()}
          ${renderWorkModal()}
        `;
    if (samePage) {
      // Same page re-render (filters, layout toggle, modal, copy buttons): don't replay the entrance animation or jump the scroll.
      app
        .querySelectorAll(".page-view-enter")
        .forEach((n) => n.classList.remove("page-view-enter"));
      window.scrollTo({ top: keepY, behavior: "instant" });
    }
    renderApp._last = state.activePage;
  }

  function closeWorkModal() {
    const backdrop = document.getElementById("work-modal-backdrop");
    const shell = backdrop
      ? backdrop.querySelector(".animate-modal-shell")
      : null;
    const done = () => {
      state.activeWorkId = null;
      setHash(state.activePage);
      renderApp();
    };
    if (backdrop && shell && !prefersReducedMotion) {
      backdrop.classList.add("is-closing");
      shell.classList.add("is-closing");
      window.setTimeout(done, 200);
    } else {
      done();
    }
  }

  // Click Delegation
  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "work-modal-backdrop") {
      closeWorkModal();
      return;
    }

    const el = e.target.closest("[data-action]");
    if (!el) return;

    const action = el.getAttribute("data-action");

    switch (action) {
      case "toggle-mobile-menu":
        state.mobileMenuOpen = !state.mobileMenuOpen;
        renderApp();
        break;

      case "navigate": {
        let page = el.getAttribute("data-page") || "home";
        const wantsContact = page === "contact";
        if (wantsContact) page = "about";
        state.activePage = page;
        state.mobileMenuOpen = false;
        state.activeWorkId = null;
        setHash(page);
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        renderApp();
        if (wantsContact) {
          const cs = document.getElementById("contact-section");
          if (cs)
            cs.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
            });
        }
        break;
      }

      case "open-folder":
        state.portfolioFilter = el.getAttribute("data-category") || "ALL";
        state.activePage = "portfolio";
        state.activeWorkId = null;
        state.mobileMenuOpen = false;
        setHash("portfolio");
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        renderApp();
        break;

      case "filter-portfolio":
        state.portfolioFilter = el.getAttribute("data-category") || "All";
        renderApp();
        break;

      case "set-portfolio-layout":
        state.portfolioLayout = el.getAttribute("data-layout") || "grid";
        renderApp();
        break;

      case "open-work": {
        const workId = el.getAttribute("data-work-id");
        if (!workId) return;
        state.activeWorkId = workId;
        setHash(`work/${workId}`);
        renderApp();
        const closeBtn = document.getElementById("work-modal-close");
        if (closeBtn) closeBtn.focus({ preventScroll: true });
        break;
      }

      case "close-work":
        closeWorkModal();
        break;

      case "open-social":
        openSocialCard(el.getAttribute("data-key"), el);
        break;

      case "close-social":
        closeSocialCard();
        break;

      case "copy-social":
        copySocialHandle(el);
        break;

      case "toggle-qa": {
        const idx = parseInt(el.getAttribute("data-index") || "0", 10);
        const willOpen = state.openQaIndex !== idx;
        document.querySelectorAll(".qa-item").forEach((n) => {
          n.classList.remove("is-open");
          const h = n.querySelector("[data-action=toggle-qa]");
          if (h) h.setAttribute("aria-expanded", "false");
        });
        const item = el.closest(".qa-item");
        if (willOpen && item) {
          item.classList.add("is-open");
          el.setAttribute("aria-expanded", "true");
        }
        state.openQaIndex = willOpen ? idx : -1;
        break;
      }

      case "select-commission-tier": {
        const disc = el.getAttribute("data-discipline") || "Traditional Art";
        state.commissionForm.discipline = disc;
        renderApp();
        const target = document.getElementById("commission-brief-section");
        if (target)
          target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        break;
      }

      case "inquire-similar": {
        const title = el.getAttribute("data-title") || "";
        const cat = el.getAttribute("data-category") || "Traditional";
        const mapCat = {
          "Traditional Art": "Traditional Art",
          "Digital Art": "Digital Art",
          "Graphic Design": "Graphic Design",
          Writing: "Custom Projects",
        };
        state.activeWorkId = null;
        state.activePage = "commission";
        state.commissionForm.discipline = mapCat[cat] || "Traditional Art";
        state.commissionForm.brief = `Interested in commissioning a piece inspired by "${title}" (${cat}). `;
        setHash("commission");
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        renderApp();
        break;
      }

      case "copy-commission-brief": {
        const f = state.commissionForm;
        const formatted = [
          "NATHARA STUDIO — COMMISSION BRIEF",
          `Name: ${f.name || "(Not provided)"}`,
          `Contact: ${f.email || "(Not provided)"}`,
          `Category: ${f.discipline}`,
          `Timeline: ${f.timeline}`,
          `Brief: ${f.brief || "(Not provided)"}`,
        ].join("\n");
        copyTextReliable(formatted);
        state.copiedBrief = true;
        renderApp();
        window.setTimeout(() => {
          state.copiedBrief = false;
          if (state.activePage === "commission") renderApp();
        }, 2000);
        break;
      }

      case "reset-commission-form":
        state.commissionSubmitted = null;
        state.commissionForm = {
          name: "",
          email: "",
          discipline: "Traditional Art",
          timeline: "Flexible (2–3 Weeks)",
          brief: "",
        };
        renderApp();
        break;

      case "copy-email":
        copyTextReliable(STUDIO_EMAIL);
        state.copiedEmail = true;
        renderApp();
        window.setTimeout(() => {
          state.copiedEmail = false;
          if (state.activePage === "about") renderApp();
        }, 2000);
        break;

      case "reset-contact-form":
        state.contactSubmitted = null;
        state.contactForm = {
          name: "",
          email: "",
          subject: "Collaboration / General Inquiry",
          message: "",
        };
        renderApp();
        break;
    }
  });

  // Form Input Sync & Submissions
  document.addEventListener("input", (e) => {
    const form = e.target.closest("form");
    if (!form) return;
    if (form.id === "commission-form") {
      state.commissionForm[e.target.name] = e.target.value;
    } else if (form.id === "contact-form") {
      state.contactForm[e.target.name] = e.target.value;
    }
  });

  document.addEventListener("submit", (e) => {
    const id = e.target && e.target.id;
    if (id === "commission-form") {
      e.preventDefault();
      const f = state.commissionForm;
      const body = [
        "NATHARA STUDIO — COMMISSION INQUIRY",
        `Name: ${f.name || "-"}`,
        `Contact: ${f.email || "-"}`,
        `Category: ${f.discipline}`,
        `Timeline: ${f.timeline}`,
        "",
        `Brief: ${f.brief || "-"}`,
      ].join("\n");
      window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent("Commission inquiry — " + f.discipline)}&body=${encodeURIComponent(body)}`;
    } else if (id === "contact-form") {
      e.preventDefault();
      const f = state.contactForm;
      window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(f.subject || "General inquiry")}&body=${encodeURIComponent(`From: ${f.name} (${f.email})\n\n${f.message}`)}`;
    }
  });

  // Keyboard Shortcuts (Escape, ArrowLeft, ArrowRight inside Artwork Modal)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.mobileMenuOpen) {
        state.mobileMenuOpen = false;
        renderApp();
        return;
      }
      if (state.activeWorkId) {
        closeWorkModal();
        return;
      }
    }

    if (state.activeWorkId) {
      const idx = PORTFOLIO_WORKS.findIndex((w) => w.id === state.activeWorkId);
      if (idx === -1) return;
      if (e.key === "ArrowRight") {
        const next = PORTFOLIO_WORKS[(idx + 1) % PORTFOLIO_WORKS.length];
        state.activeWorkId = next.id;
        setHash(`work/${next.id}`);
        renderApp();
      } else if (e.key === "ArrowLeft") {
        const prev =
          PORTFOLIO_WORKS[
            (idx - 1 + PORTFOLIO_WORKS.length) % PORTFOLIO_WORKS.length
          ];
        state.activeWorkId = prev.id;
        setHash(`work/${prev.id}`);
        renderApp();
      }
    }
  });

  // Ambient Cursor Glow (Desktop Only, Matching Nathara Archive)
  if (!isCoarsePointer && !prefersReducedMotion) {
    let rafPending = false;
    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.3;

    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        pointerX = e.clientX;
        pointerY = e.clientY;
        if (rafPending) return;
        rafPending = true;
        window.requestAnimationFrame(() => {
          rafPending = false;
          document.documentElement.style.setProperty("--mx", `${pointerX}px`);
          document.documentElement.style.setProperty("--my", `${pointerY}px`);
        });
      },
      { passive: true },
    );
  }

  // 3D folder tilt (desktop mouse) + keyboard activation
  (function initFolders() {
    const set = (c, o) =>
      Object.keys(o).forEach((k) => c.style.setProperty("--" + k, o[k]));
    const reset = (c) => {
      c.classList.remove("is-pointer-active");
      set(c, {
        rx: "0deg",
        ry: "0deg",
        ty: "0px",
        "mx-pull": "0px",
        px: "0px",
        py: "0px",
        lx: "50%",
        ly: "35%",
      });
    };
    document.addEventListener("keydown", (e) => {
      const c =
        e.target && e.target.closest
          ? e.target.closest(".folder-card[data-action]")
          : null;
      if (c && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        c.click();
      }
    });
    if (isCoarsePointer || prefersReducedMotion) return;
    let act = null;
    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const c = e.target.closest ? e.target.closest(".folder-card") : null;
        if (act && act !== c) {
          reset(act);
          act = null;
        }
        if (!c) return;
        act = c;
        c.classList.add("is-pointer-active");
        const r = c.getBoundingClientRect(),
          nx = Math.max(
            -1,
            Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2),
          ),
          ny = Math.max(
            -1,
            Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2),
          );
        set(c, {
          ry: (nx * 7.5).toFixed(2) + "deg",
          rx: (-ny * 6).toFixed(2) + "deg",
          ty: "-7px",
          "mx-pull": (nx * 4.5).toFixed(2) + "px",
          px: (nx * 7).toFixed(2) + "px",
          py: (ny * 6).toFixed(2) + "px",
          lx: (((nx + 1) / 2) * 100).toFixed(1) + "%",
          ly: (((ny + 1) / 2) * 100).toFixed(1) + "%",
        });
      },
      { passive: true },
    );
  })();

  // Back-to-Top Button
  (function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    let ticking = false;
    function update() {
      ticking = false;
      btn.classList.toggle("is-visible", window.scrollY > 360);
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
    update();
  })();

  window.addEventListener("hashchange", () => {
    applyRouteFromHash(window.location.hash);
    renderApp();
  });

  // Bootstrap
  applyRouteFromHash(window.location.hash);
  renderApp();
  document.addEventListener("submit", (e) => {
    if (!e.target || e.target.id !== "inquiry-form") return;
    e.preventDefault();
    const f = e.target,
      d = Object.fromEntries(new FormData(f)),
      st = document.getElementById("inquiry-status");
    const need = {
      name: "Please enter your name.",
      contact: "Please enter an email or Instagram handle.",
      message: "Please write your idea or message.",
    };
    const bad = Object.keys(need).find((k) => !String(d[k] || "").trim());
    if (bad) {
      st.textContent = need[bad];
      f.elements[bad].focus();
      return;
    }
    const body =
      "Name: " +
      d.name +
      "\nContact: " +
      d.contact +
      "\nArea of interest: " +
      d.area +
      "\n\nMessage:\n" +
      d.message;
    st.textContent =
      "Your email app should open with this draft. Nothing is sent until you press send there.";
    window.location.href =
      "mailto:" +
      STUDIO_EMAIL +
      "?subject=" +
      encodeURIComponent("Early inquiry — " + d.area) +
      "&body=" +
      encodeURIComponent(body);
  });

  /* ===== Touch folders (after Nathara Archive, section 13): finger on folder = peek; tap = open via click ===== */
  let touchCard = null,
    touchPt = null,
    touchRaf = false;
  function isInsideCard(card, x, y) {
    const r = card.getBoundingClientRect();
    return (
      r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom
    );
  }
  function setCardTilt(card, x, y) {
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const nx = Math.max(-1, Math.min(1, ((x - r.left) / r.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((y - r.top) / r.height - 0.5) * 2));
    card.style.setProperty("--rx", (-ny * 6).toFixed(2) + "deg");
    card.style.setProperty("--ry", (nx * 8).toFixed(2) + "deg");
    card.style.setProperty("--ty", "-8px");
    card.style.setProperty("--mx-pull", (nx * 4.5).toFixed(2) + "px");
    card.style.setProperty("--px", (nx * 7).toFixed(2) + "px");
    card.style.setProperty("--py", (ny * 6).toFixed(2) + "px");
    card.style.setProperty("--lx", (((nx + 1) / 2) * 100).toFixed(1) + "%");
    card.style.setProperty("--ly", (((ny + 1) / 2) * 100).toFixed(1) + "%");
  }
  function resetTouchCard(card) {
    if (!card) return;
    card.classList.remove("is-touched");
    ["--rx", "--ry", "--mx-pull", "--px", "--py"].forEach((v) =>
      card.style.setProperty(v, "0px"),
    );
    card.style.setProperty("--ty", "0px");
    card.style.setProperty("--lx", "50%");
    card.style.setProperty("--ly", "35%");
  }
  function syncTouchCard(x, y) {
    if (touchCard && isInsideCard(touchCard, x, y)) {
      setCardTilt(touchCard, x, y);
      return;
    }
    resetTouchCard(touchCard);
    touchCard = null;
    const el = document.elementFromPoint(x, y);
    const next = el && el.closest ? el.closest(".folder-card") : null;
    if (next) {
      touchCard = next;
      next.classList.add("is-touched");
      setCardTilt(next, x, y);
    }
  }
  document.addEventListener(
    "touchstart",
    (e) => {
      const card = e.target.closest ? e.target.closest(".folder-card") : null;
      if (!card || e.touches.length !== 1) return;
      if (touchCard && touchCard !== card) resetTouchCard(touchCard);
      const t = e.touches[0];
      touchCard = card;
      touchPt = { x: t.clientX, y: t.clientY };
      card.classList.add("is-touched");
      setCardTilt(card, t.clientX, t.clientY);
    },
    { passive: true },
  );
  document.addEventListener(
    "touchmove",
    (e) => {
      if (!touchPt || e.touches.length !== 1) return;
      const t = e.touches[0];
      touchPt = { x: t.clientX, y: t.clientY };
      if (touchRaf) return;
      touchRaf = true;
      requestAnimationFrame(() => {
        touchRaf = false;
        if (touchPt) syncTouchCard(touchPt.x, touchPt.y);
      });
    },
    { passive: true },
  );
  window.addEventListener(
    "scroll",
    () => {
      if (!touchPt || touchRaf) return;
      touchRaf = true;
      requestAnimationFrame(() => {
        touchRaf = false;
        if (touchPt) syncTouchCard(touchPt.x, touchPt.y);
      });
    },
    { passive: true },
  );
  document.addEventListener(
    "touchend",
    () => {
      touchPt = null;
      const c = touchCard;
      setTimeout(() => {
        if (!touchPt) resetTouchCard(c);
      }, 180);
      touchCard = null;
    },
    { passive: true },
  );
  document.addEventListener(
    "touchcancel",
    () => {
      touchPt = null;
      resetTouchCard(touchCard);
      touchCard = null;
    },
    { passive: true },
  );

  /* ===== Scroll reveal with stagger (skipped under reduced motion) ===== */
  function initReveal() {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("rv-in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    let k = 0;
    document
      .querySelectorAll(
        ".work-card, .social-tile, .qa-item, .index-list-row, .subpage-header, .sh, .folder-card",
      )
      .forEach((el) => {
        if (el.dataset.rv) return;
        el.dataset.rv = "1";
        const cls = el.matches(".folder-card, .social-tile, .work-card")
          ? "rv-fade"
          : "rv-lift";
        el.classList.add("rv-init", cls);
        if (k++ % 4 === 0) {
        } // stagger resets per row below
        el.style.setProperty(
          "--rv-d",
          (el.compareDocumentPosition
            ? Array.from(el.parentElement.children).indexOf(el) % 4
            : 0) *
            80 +
            "ms",
        );
        io.observe(el);
      });
  }
  {
    const _render = renderApp;
    renderApp = function () {
      _render.apply(this, arguments);
      initReveal();
    };
  }

  /* Missing artwork file -> show the placeholder instead of a broken image */
  document.addEventListener(
    "error",
    (e) => {
      const im = e.target;
      if (!im || im.tagName !== "IMG" || !im.classList.contains("art-img"))
        return;
      const w = PORTFOLIO_WORKS.find((x) => x.id === im.dataset.id);
      if (!w) return;
      const ph = document.createElement("div");
      ph.className = "art-ph art-ph-" + w.orient + " font-mono";
      ph.innerHTML =
        escapeHtml(w.code) + "<br>PLACEHOLDER<br>" + w.w + " × " + w.h;
      im.replaceWith(ph);
    },
    true,
  );
})();
