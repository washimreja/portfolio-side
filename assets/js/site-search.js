(function () {
  const siteContent = [
    {
      title: "Video Editing",
      description: "Cinematic edits, CapCut projects, and YouTube reels from the main portfolio.",
      section: "Home",
      url: "index.html#video",
      keywords: ["video", "editing", "cinematic", "reels", "portfolio"]
    },
    {
      title: "Coding Projects",
      description: "Portfolio sites, small apps, GitHub repos, live demos, and source links.",
      section: "Home",
      url: "index.html#coding",
      keywords: ["coding", "projects", "github", "apps", "portfolio source"]
    },
    {
      title: "Graphic Design",
      description: "Canva work, posters, and social-media graphics.",
      section: "Home",
      url: "index.html#design",
      keywords: ["design", "graphics", "canva", "poster", "social media"]
    },
    {
      title: "CapCut Templates",
      description: "Trending templates and clean motion edits from the homepage.",
      section: "Home",
      url: "index.html#capcut",
      keywords: ["capcut", "templates", "motion edits", "trending"]
    },
    {
      title: "Connect With Me",
      description: "GitHub, LinkedIn, Telegram, Facebook, and Instagram contact links.",
      section: "Home",
      url: "index.html#contact",
      keywords: ["contact", "linkedin", "telegram", "facebook", "instagram"]
    },
    {
      title: "Why Work With Me",
      description: "Fast delivery, premium design, performance focus, and friendly communication.",
      section: "Home",
      url: "index.html#why",
      keywords: ["benefits", "fast", "reliable", "performance", "communication"]
    },
    {
      title: "Send a Message",
      description: "Portfolio contact form for project inquiries and questions.",
      section: "Home",
      url: "index.html#feedback",
      keywords: ["message", "form", "email", "project inquiry"]
    },
    {
      title: "Instagram Reel Categories",
      description: "Browse Cinematic, Nature, and Attitude reel categories.",
      section: "Reels",
      url: "pages/insta-reel.html",
      keywords: ["instagram", "reels", "categories", "cinematic", "nature", "attitude"]
    },
    {
      title: "Cinematic Reels",
      description: "Short films and storytelling edits including Murree Cinematic Reel, Nature Storytelling, and Colourful Memories.",
      section: "Reels",
      url: "pages/reels/cinematic.html",
      keywords: ["murree", "storytelling", "colourful memories", "cinematic reel"]
    },
    {
      title: "Nature Reels",
      description: "Scenic edits featuring Mountain Sunrise, Forest Walk, Waterfall View, and Beach Sunset.",
      section: "Reels",
      url: "pages/reels/nature.html",
      keywords: ["mountain sunrise", "forest walk", "waterfall view", "beach sunset", "travel"]
    },
    {
      title: "Attitude Reels",
      description: "High-energy edits including Attitude Reel 1, High Energy Edit, Trending Audio Mix, Cinematic Attitude, Bold Vibes, and Powerful Edit.",
      section: "Reels",
      url: "pages/reels/attitude.html",
      keywords: ["attitude reel", "high energy", "trending audio", "bold vibes", "powerful edit"]
    },
    {
      title: "My YouTube Work",
      description: "YouTube videos like CapCut Pro All Problem Fix, CapCut Pro 2024 Full Tutorial, and Dark Sides of Vibe Coding.",
      section: "YouTube",
      url: "pages/you-tube.html",
      keywords: ["youtube", "capcut pro all problem fix", "capcut pro 2024", "tutorial", "vibe coding"]
    },
    {
      title: "CapCut Projects",
      description: "Explore CapCut categories including Cinematic, Nature, and Attitude projects.",
      section: "CapCut",
      url: "pages/capcut-projects.html",
      keywords: ["capcut projects", "cinematic", "nature", "attitude"]
    },
    {
      title: "CapCut Template Packs",
      description: "Template packs like Cinematic Blur Transition, Attitude Zoom Cut, and Color Grading Showcase.",
      section: "CapCut",
      url: "pages/capcutpart/templatepack.html",
      keywords: ["template pack", "blur transition", "zoom cut", "color grading showcase"]
    },
    {
      title: "Cinematic CapCut Videos",
      description: "CapCut video gallery with Cinematic Blur, Attitude Zoom, and Color Grading edits.",
      section: "CapCut",
      url: "pages/capcutpart/CAC3/1cine.html",
      keywords: ["cinematic blur", "attitude zoom", "color grading", "capcut video gallery"]
    }
  ];

  function normalize(value) {
    return (value || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildHaystack(item) {
    return normalize(
      [item.title, item.description, item.section, (item.keywords || []).join(" ")].join(" ")
    );
  }

  function scoreItem(query, item) {
    const queryTerms = normalize(query).split(" ").filter(Boolean);
    if (!queryTerms.length) {
      return 0;
    }

    const title = normalize(item.title);
    const description = normalize(item.description);
    const haystack = buildHaystack(item);
    let score = 0;

    queryTerms.forEach((term) => {
      if (title.includes(term)) score += 5;
      if (description.includes(term)) score += 2;
      if (haystack.includes(term)) score += 1;
    });

    if (title.startsWith(normalize(query))) score += 8;
    return score;
  }

  function resolveRoot() {
    return document.body.dataset.siteRoot || "";
  }

  function resolveUrl(relativeUrl) {
    const root = resolveRoot();
    return `${root}${relativeUrl}`.replace(/\\/g, "/");
  }

  function createResultMarkup(item) {
    const link = document.createElement("a");
    link.className = "search-result-item";
    link.href = resolveUrl(item.url);

    const topline = document.createElement("div");
    topline.className = "search-result-topline";

    const title = document.createElement("span");
    title.className = "search-result-title";
    title.textContent = item.title;

    const tag = document.createElement("span");
    tag.className = "search-result-tag";
    tag.textContent = item.section;

    const description = document.createElement("div");
    description.className = "search-result-description";
    description.textContent = item.description;

    topline.appendChild(title);
    topline.appendChild(tag);
    link.appendChild(topline);
    link.appendChild(description);

    return link;
  }

  function initSearch(searchRoot) {
    const input = searchRoot.querySelector(".global-search-input");
    const results = searchRoot.querySelector(".search-results");
    if (!input || !results) {
      return;
    }

    function closeResults() {
      results.classList.remove("is-open");
      results.innerHTML = "";
    }

    function renderResults(query) {
      const normalizedQuery = normalize(query);
      if (!normalizedQuery) {
        closeResults();
        return [];
      }

      const matches = siteContent
        .map((item) => ({ item, score: scoreItem(normalizedQuery, item) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
        .map((entry) => entry.item);

      results.innerHTML = "";

      if (!matches.length) {
        const emptyState = document.createElement("div");
        emptyState.className = "search-empty-state";
        emptyState.textContent = `No matches found for "${query}".`;
        results.appendChild(emptyState);
        results.classList.add("is-open");
        return [];
      }

      matches.forEach((item) => {
        results.appendChild(createResultMarkup(item));
      });

      results.classList.add("is-open");
      return matches;
    }

    input.addEventListener("input", (event) => {
      renderResults(event.target.value);
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeResults();
        input.blur();
      }

      if (event.key === "Enter") {
        const matches = renderResults(input.value);
        if (matches.length) {
          window.location.href = resolveUrl(matches[0].url);
        }
      }
    });

    document.addEventListener("click", (event) => {
      if (!searchRoot.contains(event.target)) {
        closeResults();
      }
    });
  }

  document.querySelectorAll("[data-global-search]").forEach(initSearch);
})();
