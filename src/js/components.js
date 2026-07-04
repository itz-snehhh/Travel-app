/**
 * components.js
 * All website UI components live here in one file, per project instructions:
 * hero slider, destinations tabs + slider, tours slider, testimonials slider,
 * FAQ accordion, journal grid (render + search), and form validation.
 * index.js wires these together on DOMContentLoaded.
 */

/* ============ DATA ============ */

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80",
    alt: "Misty mountain ridge at sunrise",
  },
  {
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1600&q=80",
    alt: "Sand dunes at dusk",
  },
  {
    image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=1600&q=80",
    alt: "Rocky coastline with waves",
  },
];

const TERRAINS = ["All", "Mountain", "Desert", "Coast", "Forest"];

const DESTINATIONS = [
  { name: "Kaza High Pass", terrain: "Mountain", region: "Himachal, India", days: "9 days", image: "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=700&q=80" },
  { name: "Wadi Rum Crossing", terrain: "Desert", region: "Jordan", days: "6 days", image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=700&q=80" },
  { name: "Algarve Cliff Walk", terrain: "Coast", region: "Portugal", days: "5 days", image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=700&q=80" },
  { name: "Bialowieza Deep Wood", terrain: "Forest", region: "Poland", days: "4 days", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700&q=80" },
  { name: "Annapurna Foothills", terrain: "Mountain", region: "Nepal", days: "11 days", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=700&q=80" },
  { name: "Atacama Salt Flats", terrain: "Desert", region: "Chile", days: "7 days", image: "https://images.unsplash.com/photo-1518182170546-07661fd94144?w=700&q=80" },
  { name: "Lofoten Shoreline", terrain: "Coast", region: "Norway", days: "8 days", image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=700&q=80" },
  { name: "Black Forest Traverse", terrain: "Forest", region: "Germany", days: "5 days", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700&q=80" },
];

const TOURS = [
  { name: "Kaza High Pass — Autumn Departure", date: "Sept 14, 2026", spots: "4 spots left", price: "$1,840", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=80" },
  { name: "Wadi Rum Crossing — Winter Light", date: "Nov 2, 2026", spots: "7 spots left", price: "$1,260", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=700&q=80" },
  { name: "Lofoten Shoreline — Midnight Sun", date: "July 6, 2027", spots: "2 spots left", price: "$2,110", image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=700&q=80" },
  { name: "Atacama Salt Flats — New Moon", date: "Aug 21, 2026", spots: "5 spots left", price: "$1,690", image: "https://images.unsplash.com/photo-1518182170546-07661fd94144?w=700&q=80" },
];

const TESTIMONIALS = [
  { quote: "I came back and realized I hadn't checked my phone in six days. I didn't miss it once.", name: "Priya N.", trip: "Kaza High Pass" },
  { quote: "Our guide knew every herder by name along the route. That's not a tour, that's a relationship with a place.", name: "Marcus T.", trip: "Annapurna Foothills" },
  { quote: "Slowest trip I've ever taken and the one I think about the most, a year later.", name: "Joanna R.", trip: "Algarve Cliff Walk" },
  { quote: "The group was eight people total. By day three we'd stopped being polite strangers.", name: "Defne K.", trip: "Wadi Rum Crossing" },
];

const FAQS = [
  { q: "How small is a 'small group', actually?", a: "Between six and ten travelers per trip, plus one or two guides. We cap it on purpose, even when a route could handle more — the pace and the conversations both change past that size." },
  { q: "What fitness level do I need?", a: "Each trip lists a rough daily distance and elevation change on its page. Most are walkable by anyone in decent everyday shape; a few mountain routes ask for prior multi-day trekking experience, and we'll say so clearly if that's the case." },
  { q: "Do you arrange flights?", a: "No, we handle everything from the meeting point onward — lodging, guides, permits, local transport — but you book your own flights so you have full control over dates and routing." },
  { q: "What happens if weather changes the route?", a: "Guides have a standing mandate to alter or shorten a day for safety without checking in first. We'd rather adjust the plan than the group's wellbeing, and we'll always explain the call afterward." },
  { q: "Can I join solo?", a: "Most of our travelers come solo. Rooms and tents are shared by default; a private option is available on request for a supplement, where the trip's lodging allows it." },
];

/* ============ GENERIC SLIDER HELPER ============ */

/**
 * Creates a basic horizontal slider controller for a track element.
 * Handles index state, transform updates, optional dot indicators,
 * and prev/next button wiring. Works for hero, destinations, tours, testimonials.
 */
function createSlider({ track, slideSelector, prevBtn, nextBtn, dotsContainer, loop = true, autoplay = false, autoplayMs = 6000 }) {
  let currentIndex = 0;
  let autoplayTimer = null;

  function getSlides() {
    return Array.from(track.querySelectorAll(slideSelector));
  }

  function update() {
    const slides = getSlides();
    if (slides.length === 0) return;
    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap || "0");
    track.style.transform = `translateX(-${currentIndex * (slideWidth + gap)}px)`;

    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.setAttribute("data-active", String(i === currentIndex));
        dot.setAttribute("aria-selected", String(i === currentIndex));
      });
    }

    if (prevBtn) prevBtn.disabled = !loop && currentIndex === 0;
    if (nextBtn) nextBtn.disabled = !loop && currentIndex === slides.length - 1;
  }

  function goTo(index) {
    const slides = getSlides();
    if (slides.length === 0) return;
    if (loop) {
      currentIndex = (index + slides.length) % slides.length;
    } else {
      currentIndex = Math.max(0, Math.min(index, slides.length - 1));
    }
    update();
  }

  function next() {
    goTo(currentIndex + 1);
  }

  function prev() {
    goTo(currentIndex - 1);
  }

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    const slides = getSlides();
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "slider-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        goTo(i);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function restartAutoplay() {
    if (!autoplay) return;
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(next, autoplayMs);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { prev(); restartAutoplay(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { next(); restartAutoplay(); });

  window.addEventListener("resize", update);

  buildDots();
  update();
  restartAutoplay();

  return {
    goTo,
    next,
    prev,
    refresh: () => { buildDots(); update(); },
    stopAutoplay: () => autoplayTimer && clearInterval(autoplayTimer),
  };
}

/* ============ HERO SLIDER ============ */

function renderHeroSlider() {
  const track = document.getElementById("hero-track");
  const dotsContainer = document.getElementById("hero-dots");
  if (!track) return null;

  track.innerHTML = HERO_SLIDES.map((slide, i) => `
    <div class="hero-slide absolute inset-0 transition-opacity duration-700 ${i === 0 ? "opacity-100 hero-slide-active" : "opacity-0"}" data-index="${i}">
      <img src="${slide.image}" alt="${slide.alt}" class="w-full h-full object-cover" loading="${i === 0 ? "eager" : "lazy"}" />
    </div>
  `).join("");

  const slides = Array.from(track.querySelectorAll(".hero-slide"));
  let current = 0;

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = HERO_SLIDES.map((_, i) =>
      `<button class="slider-dot" data-active="${i === 0}" role="tab" aria-selected="${i === 0}" aria-label="Go to slide ${i + 1}"></button>`
    ).join("");
  }

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isActive = i === current;
      slide.classList.toggle("opacity-100", isActive);
      slide.classList.toggle("opacity-0", !isActive);
      slide.classList.toggle("hero-slide-active", isActive);
    });
    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.setAttribute("data-active", String(i === current));
        dot.setAttribute("aria-selected", String(i === current));
      });
    }
  }

  buildDots();
  if (dotsContainer) {
    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.addEventListener("click", () => { show(i); restart(); });
    });
  }

  document.getElementById("hero-prev")?.addEventListener("click", () => { show(current - 1); restart(); });
  document.getElementById("hero-next")?.addEventListener("click", () => { show(current + 1); restart(); });

  let timer = setInterval(() => show(current + 1), 6500);
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 6500);
  }

  return { show };
}

/* ============ DESTINATIONS: TABS + SLIDER ============ */

function renderDestinationsSection() {
  const tabsContainer = document.getElementById("terrain-tabs");
  const track = document.getElementById("destinations-track");
  if (!tabsContainer || !track) return;

  let activeTerrain = "All";
  let slider = null;

  function cardHTML(dest) {
    return `
      <article class="card flex-shrink-0 w-[260px] sm:w-[300px] group">
        <div class="h-44 sm:h-52 overflow-hidden">
          <img src="${dest.image}" alt="${dest.name}, ${dest.region}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        </div>
        <div class="p-5">
          <p class="eyebrow mb-2">${dest.terrain}</p>
          <h3 class="font-display text-lg text-bone mb-1">${dest.name}</h3>
          <p class="text-sage text-sm">${dest.region} · ${dest.days}</p>
        </div>
      </article>
    `;
  }

  function renderCards() {
    const filtered = activeTerrain === "All"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.terrain === activeTerrain);

    track.innerHTML = filtered.length
      ? filtered.map(cardHTML).join("")
      : `<p class="text-sage py-10">No destinations in this terrain yet — check back soon.</p>`;

    if (slider) {
      slider.stopAutoplay();
    }
    slider = createSlider({
      track,
      slideSelector: ".card",
      prevBtn: document.getElementById("dest-prev"),
      nextBtn: document.getElementById("dest-next"),
      loop: false,
    });
  }

  function renderTabs() {
    tabsContainer.innerHTML = TERRAINS.map((terrain) => `
      <button
        class="tab-btn"
        role="tab"
        data-terrain="${terrain}"
        aria-selected="${terrain === activeTerrain}"
      >${terrain}</button>
    `).join("");

    tabsContainer.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTerrain = btn.getAttribute("data-terrain");
        tabsContainer.querySelectorAll(".tab-btn").forEach((b) =>
          b.setAttribute("aria-selected", String(b === btn))
        );
        renderCards();
      });

      // keyboard arrow navigation between tabs, per accessibility requirement
      btn.addEventListener("keydown", (e) => {
        const tabs = Array.from(tabsContainer.querySelectorAll(".tab-btn"));
        const idx = tabs.indexOf(btn);
        if (e.key === "ArrowRight") tabs[(idx + 1) % tabs.length].focus();
        if (e.key === "ArrowLeft") tabs[(idx - 1 + tabs.length) % tabs.length].focus();
      });
    });
  }

  renderTabs();
  renderCards();
}

/* ============ TOURS SLIDER ============ */

function renderToursSlider() {
  const track = document.getElementById("tours-track");
  if (!track) return;

  track.innerHTML = TOURS.map((tour) => `
    <article class="card flex-shrink-0 w-[280px] sm:w-[340px]">
      <div class="h-40 overflow-hidden">
        <img src="${tour.image}" alt="${tour.name}" class="w-full h-full object-cover" loading="lazy" />
      </div>
      <div class="p-5">
        <h3 class="font-display text-lg text-bone mb-2">${tour.name}</h3>
        <div class="flex items-center justify-between text-sm">
          <span class="text-sage">${tour.date}</span>
          <span class="text-clay font-medium">${tour.spots}</span>
        </div>
        <div class="flex items-center justify-between mt-4">
          <span class="text-bone font-semibold">${tour.price}</span>
          <button class="btn-ghost text-xs px-4 py-2">Reserve</button>
        </div>
      </div>
    </article>
  `).join("");

  createSlider({
    track,
    slideSelector: ".card",
    prevBtn: document.getElementById("tours-prev"),
    nextBtn: document.getElementById("tours-next"),
    dotsContainer: document.getElementById("tours-dots"),
    loop: true,
    autoplay: true,
    autoplayMs: 7000,
  });
}

/* ============ TESTIMONIALS SLIDER ============ */

function renderTestimonialsSlider() {
  const track = document.getElementById("testimonials-track");
  if (!track) return;

  track.innerHTML = TESTIMONIALS.map((t) => `
    <figure class="w-full flex-shrink-0 text-center px-4">
      <blockquote class="font-display text-xl sm:text-2xl text-bone leading-relaxed">
        "${t.quote}"
      </blockquote>
      <figcaption class="mt-6 text-sage text-sm">
        <span class="text-bone font-medium">${t.name}</span> · ${t.trip}
      </figcaption>
    </figure>
  `).join("");

  createSlider({
    track,
    slideSelector: "figure",
    prevBtn: document.getElementById("testi-prev"),
    nextBtn: document.getElementById("testi-next"),
    dotsContainer: document.getElementById("testi-dots"),
    loop: true,
    autoplay: true,
    autoplayMs: 8000,
  });
}

/* ============ FAQ ACCORDION ============ */

function renderFaqAccordion() {
  const list = document.getElementById("faq-list");
  if (!list) return;

  list.innerHTML = FAQS.map((item, i) => `
    <div class="faq-item">
      <button
        class="accordion-trigger"
        aria-expanded="false"
        aria-controls="faq-panel-${i}"
        id="faq-trigger-${i}"
      >
        <span>${item.q}</span>
        <svg class="w-5 h-5 flex-shrink-0 text-clay transition-transform duration-300" data-icon fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m8-8H4"/>
        </svg>
      </button>
      <div
        class="accordion-panel"
        id="faq-panel-${i}"
        role="region"
        aria-labelledby="faq-trigger-${i}"
      >
        <p class="text-sage leading-relaxed pb-5 pr-8">${item.a}</p>
      </div>
    </div>
  `).join("");

  const triggers = list.querySelectorAll(".accordion-trigger");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panel = document.getElementById(trigger.getAttribute("aria-controls"));
      const icon = trigger.querySelector("[data-icon]");
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      // close all others (single-open accordion)
      triggers.forEach((t) => {
        if (t !== trigger) {
          t.setAttribute("aria-expanded", "false");
          const p = document.getElementById(t.getAttribute("aria-controls"));
          if (p) p.style.maxHeight = "0px";
          t.querySelector("[data-icon]")?.classList.remove("rotate-45");
        }
      });

      trigger.setAttribute("aria-expanded", String(!isOpen));
      if (panel) panel.style.maxHeight = isOpen ? "0px" : `${panel.scrollHeight}px`;
      icon?.classList.toggle("rotate-45", !isOpen);
    });
  });
}

/* ============ JOURNAL: RENDER + SEARCH ============ */

function postCardHTML(post) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return `
    <article class="card flex flex-col">
      <div class="h-48 overflow-hidden">
        <img src="${post.image}" alt="${post.title}" class="w-full h-full object-cover" loading="lazy" />
      </div>
      <div class="p-5 flex flex-col flex-1">
        <p class="eyebrow mb-2">${post.category}</p>
        <h3 class="font-display text-lg text-bone mb-2 leading-snug">${post.title}</h3>
        <p class="text-sage text-sm leading-relaxed flex-1">${post.excerpt}</p>
        <p class="text-sage/60 text-xs mt-4">${formattedDate}</p>
      </div>
    </article>
  `;
}

function renderJournalGrid(posts) {
  const grid = document.getElementById("journal-grid");
  if (!grid) return;

  if (posts.length === 0) {
    grid.innerHTML = `<p class="text-sage col-span-full py-10">No posts match that search. Try a different word.</p>`;
    return;
  }

  grid.innerHTML = posts.map(postCardHTML).join("");
}

function renderJournalSkeletons(count = 6) {
  const grid = document.getElementById("journal-grid");
  if (!grid) return;
  grid.innerHTML = Array.from({ length: count }).map(() => `
    <div class="card animate-pulse">
      <div class="h-48 bg-surface-raised"></div>
      <div class="p-5 space-y-3">
        <div class="h-3 w-1/3 bg-surface-raised rounded"></div>
        <div class="h-4 w-3/4 bg-surface-raised rounded"></div>
        <div class="h-3 w-full bg-surface-raised rounded"></div>
        <div class="h-3 w-2/3 bg-surface-raised rounded"></div>
      </div>
    </div>
  `).join("");
}

function setupJournalSearch(allPosts) {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  if (!form || !input) return;

  function filterAndRender(query) {
    const trimmed = query.trim().toLowerCase();
    const filtered = trimmed
      ? allPosts.filter((p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.excerpt.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed)
        )
      : allPosts;
    renderJournalGrid(filtered);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    filterAndRender(input.value);
  });

  // live filter as the user types, in addition to explicit submit
  input.addEventListener("input", () => filterAndRender(input.value));
}

/* ============ FORM VALIDATION ============ */

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setupSubscribeForm() {
  const form = document.getElementById("subscribe-form");
  if (!form) return;

  const nameInput = document.getElementById("name-input");
  const emailInput = document.getElementById("email-input");
  const feedback = document.getElementById("subscribe-feedback");

  function showFieldError(input, show) {
    input.setAttribute("data-invalid", String(show));
    const errorEl = form.querySelector(`[data-error-for="${input.id}"]`);
    if (errorEl) errorEl.classList.toggle("hidden", !show);
  }

  function validate() {
    let isValid = true;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      showFieldError(nameInput, true);
      isValid = false;
    } else {
      showFieldError(nameInput, false);
    }

    if (!validateEmail(emailInput.value.trim())) {
      showFieldError(emailInput, true);
      isValid = false;
    } else {
      showFieldError(emailInput, false);
    }

    return isValid;
  }

  // clear individual field errors as the user fixes them
  [nameInput, emailInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.getAttribute("data-invalid") === "true") validate();
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validate()) {
      feedback.textContent = "Please fix the highlighted fields.";
      feedback.className = "text-sm mt-3 text-red-400";
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Subscribing…";

    // simulate a network request for the subscribe action
    setTimeout(() => {
      feedback.textContent = `Thanks, ${nameInput.value.trim().split(" ")[0]} — check your inbox to confirm.`;
      feedback.className = "text-sm mt-3 text-clay";
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      form.reset();
    }, 700);
  });
}

/* ============ HEADER: SCROLL STATE + MOBILE MENU ============ */

function setupHeader() {
  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  if (header) {
    window.addEventListener("scroll", () => {
      const scrolled = window.scrollY > 24;
      header.setAttribute("data-scrolled", String(scrolled));
      header.classList.toggle("bg-base/90", scrolled);
      header.classList.toggle("backdrop-blur-sm", scrolled);
      header.classList.toggle("border-b", scrolled);
      header.classList.toggle("border-white/10", scrolled);
    });
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("hidden") === false;
      mobileMenu.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      iconOpen.classList.toggle("hidden", !isOpen);
      iconClose.classList.toggle("hidden", isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
        iconOpen.classList.remove("hidden");
        iconClose.classList.add("hidden");
      });
    });
  }
}

/* ============ SCROLL REVEAL ============ */

function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || elements.length === 0) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* expose to index.js */
window.DriftComponents = {
  renderHeroSlider,
  renderDestinationsSection,
  renderToursSlider,
  renderTestimonialsSlider,
  renderFaqAccordion,
  renderJournalGrid,
  renderJournalSkeletons,
  setupJournalSearch,
  setupSubscribeForm,
  setupHeader,
  setupScrollReveal,
};
