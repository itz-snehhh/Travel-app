/**
 * index.js
 * Entry point. Waits for the DOM, then initialises every component
 * in the correct order. Keeps no logic of its own — all behaviour
 * lives in components.js and api.js.
 */

document.addEventListener("DOMContentLoaded", async () => {
  const C = window.DriftComponents;
  const API = window.DriftAPI;

  /* -- layout & chrome -- */
  C.setupHeader();
  C.setupScrollReveal();

  /* -- hero -- */
  C.renderHeroSlider();

  /* -- destinations tabs + slider -- */
  C.renderDestinationsSection();

  /* -- tours slider -- */
  C.renderToursSlider();

  /* -- testimonials slider -- */
  C.renderTestimonialsSlider();

  /* -- FAQ accordion -- */
  C.renderFaqAccordion();

  /* -- journal: show skeletons immediately, then fetch -- */
  C.renderJournalSkeletons(6);

  const journalStatus = document.getElementById("journal-status");

  const { posts, source } = await API.getPosts();

  if (source === "none") {
    if (journalStatus) journalStatus.textContent = "Could not load posts. Please try again later.";
    C.renderJournalGrid([]);
  } else {
    if (journalStatus) {
      journalStatus.textContent =
        source === "fallback"
          ? `Showing ${posts.length} saved posts (offline mode).`
          : `${posts.length} posts loaded.`;
      // fade the status line out after 4 s so it doesn't clutter the UI
      setTimeout(() => {
        journalStatus.style.transition = "opacity 0.6s";
        journalStatus.style.opacity = "0";
      }, 4000);
    }
    C.renderJournalGrid(posts);
    C.setupJournalSearch(posts);
  }

  /* -- contact / subscribe form -- */
  C.setupSubscribeForm();
});
