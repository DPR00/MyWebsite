(() => {
  const storageKey = "dpr-theme";
  const root = document.documentElement;

  const getPreferredTheme = () => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // Ignore storage errors in restricted browsing contexts.
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      const next = theme === "dark" ? "light" : "dark";
      toggle.setAttribute("aria-label", `Switch to ${next} theme`);
      toggle.setAttribute("title", `Switch to ${next} theme`);
    }
  };

  applyTheme(getPreferredTheme());

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      applyTheme(root.getAttribute("data-theme") || getPreferredTheme());
      toggle.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(storageKey, next);
        } catch (_) {
          // Ignore storage errors.
        }
      });
    }

    // Project category filtering
    const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll("[data-category]"));
    const countEl = document.querySelector("[data-filter-count]");

    if (filterButtons.length && cards.length) {
      const updateCount = (visibleCount) => {
        if (!countEl) return;
        countEl.textContent =
          visibleCount === cards.length
            ? `Showing all ${cards.length} items`
            : `Showing ${visibleCount} of ${cards.length} items`;
      };

      updateCount(cards.length);

      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const filter = btn.getAttribute("data-filter") || "all";

          filterButtons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });

          let visible = 0;
          cards.forEach((card) => {
            const categories = (card.getAttribute("data-category") || "").split(/\s+/);
            const show = filter === "all" || categories.includes(filter);
            card.hidden = !show;
            if (show) visible += 1;
          });

          updateCount(visible);
        });
      });
    }
  });
})();
