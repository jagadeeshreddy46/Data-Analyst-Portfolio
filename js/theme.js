/* theme.js — dark/light theme with localStorage persistence */

(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const KEY = "mj-portfolio-theme";

  function apply(theme) {
    root.setAttribute("data-theme", theme);
  }

  // Restore saved preference, defaulting to dark.
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (_) {
    /* storage unavailable (private mode) — fall back silently */
  }
  apply(saved === "light" || saved === "dark" ? saved : "dark");

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try {
        localStorage.setItem(KEY, next);
      } catch (_) {}
      document.dispatchEvent(new CustomEvent("themechange", { detail: next }));
    });
  }
})();
