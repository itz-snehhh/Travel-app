/**
 * api.js
 * Handles all data fetching: blog/journal posts via JSONPlaceholder,
 * falling back to a local data/posts.json file if the network call fails
 * or returns nothing usable. Exposes a small API on window.DriftAPI.
 */

(function () {
  const JSONPLACEHOLDER_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";
  const LOCAL_FALLBACK_URL = "./data/posts.json";

  // A few category/image pairs to dress up the bare JSONPlaceholder posts,
  // since that API only returns { id, title, body, userId }.
  const DRESSING = [
    { category: "Field Notes", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80" },
    { category: "Dispatch", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80" },
    { category: "Philosophy", image: "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800&q=80" },
    { category: "Field Notes", image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800&q=80" },
    { category: "Dispatch", image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80" },
    { category: "Philosophy", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80" },
  ];

  function normalizeApiPost(post, index) {
    const dressing = DRESSING[index % DRESSING.length];
    const title = post.title
      ? post.title.charAt(0).toUpperCase() + post.title.slice(1)
      : "Untitled dispatch";
    const excerpt = post.body
      ? post.body.charAt(0).toUpperCase() + post.body.slice(1).replace(/\n/g, " ")
      : "";

    return {
      id: `api-${post.id}`,
      title,
      excerpt,
      category: dressing.category,
      image: dressing.image,
      date: "2026-06-01",
    };
  }

  async function fetchFromApi() {
    const response = await fetch(JSONPLACEHOLDER_URL);
    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("API returned no posts");
    }
    return data.map(normalizeApiPost);
  }

  async function fetchFromLocalFallback() {
    const response = await fetch(LOCAL_FALLBACK_URL);
    if (!response.ok) {
      throw new Error(`Local fallback responded with status ${response.status}`);
    }
    return response.json();
  }

  /**
   * Fetch journal posts, trying the live API first and silently falling
   * back to local JSON data if the network call fails for any reason
   * (offline, CORS, rate limit, etc). Returns { posts, source }.
   */
  async function getPosts() {
    try {
      const posts = await fetchFromApi();
      return { posts, source: "api" };
    } catch (apiError) {
      console.warn("Drift: live API fetch failed, using local fallback data.", apiError.message);
      try {
        const posts = await fetchFromLocalFallback();
        return { posts, source: "fallback" };
      } catch (fallbackError) {
        console.error("Drift: local fallback also failed.", fallbackError.message);
        return { posts: [], source: "none" };
      }
    }
  }

  window.DriftAPI = { getPosts };
})();
