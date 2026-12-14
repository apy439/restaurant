/* ==========================================================================
   Raju Dhaba — Menu Page Logic (Category Tabs, Search & Veg/Non-Veg Filters)
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const app = window.RajuDhaba;
    if (!app) return;

    const tabsEl = document.getElementById("category-tabs");
    const gridEl = document.getElementById("menu-grid");
    const searchInput = document.getElementById("menu-search-input");
    const clearSearchBtn = document.getElementById("menu-search-clear");
    const resultsCountEl = document.getElementById("menu-results-count");
    const dietBtns = document.querySelectorAll("[data-diet-filter]");

    if (!tabsEl || !gridEl) return;

    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("category");
    const initialQuery = params.get("q") || "";

    const validCategories = ["All", ...app.CATEGORIES.map(c => c.id)];
    let activeCategory = validCategories.includes(initialCat) ? initialCat : "All";
    let activeDiet = "all"; // all | veg | nonveg
    let searchQuery = initialQuery.trim();

    if (searchInput && searchQuery) {
      searchInput.value = searchQuery;
      clearSearchBtn?.classList.add("visible");
    }

    function renderCategoryTabs() {
      tabsEl.innerHTML = validCategories
        .map(cat => {
          const isActive = cat === activeCategory;
          return `
            <button type="button" class="category-tab ${isActive ? "active" : ""}" data-category="${cat}">
              ${app.translateCategory(cat)}
            </button>
          `;
        })
        .join("");

      const activeTab = tabsEl.querySelector(".category-tab.active");
      if (activeTab) {
        activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }

    function getFilteredItems() {
      const q = searchQuery.toLowerCase();
      return app.MENU_ITEMS.filter(item => {
        if (activeCategory !== "All" && item.category !== activeCategory) return false;
        if (activeDiet === "veg" && !item.veg) return false;
        if (activeDiet === "nonveg" && item.veg) return false;
        if (q) {
          const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function renderMenuGrid() {
      const items = getFilteredItems();

      if (resultsCountEl) {
        const catLabel = app.translateCategory(activeCategory);
        resultsCountEl.textContent = `${items.length} dish${items.length === 1 ? "" : "es"} in ${catLabel}`;
      }

      if (!items.length) {
        gridEl.innerHTML = `
          <div class="empty-search-card">
            <h3>No matching dishes found</h3>
            <p>Try clearing your search or switching back to "All" dishes.</p>
            <button type="button" class="btn-primary-gold" id="reset-filters-btn">Show All Dishes</button>
          </div>
        `;
        document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
          activeCategory = "All";
          activeDiet = "all";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          clearSearchBtn?.classList.remove("visible");
          dietBtns.forEach(b => b.classList.toggle("active", b.dataset.dietFilter === "all"));
          renderCategoryTabs();
          renderMenuGrid();
        });
        return;
      }

      gridEl.innerHTML = items.map(app.renderFoodCard).join("");
      app.bindFoodGridEvents(gridEl);
    }

    tabsEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      activeCategory = btn.dataset.category;
      renderCategoryTabs();
      renderMenuGrid();
    });

    dietBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        activeDiet = btn.dataset.dietFilter;
        dietBtns.forEach(b => b.classList.toggle("active", b === btn));
        renderMenuGrid();
      });
    });

    searchInput?.addEventListener("input", () => {
      searchQuery = searchInput.value.trim();
      clearSearchBtn?.classList.toggle("visible", searchQuery.length > 0);
      renderMenuGrid();
    });

    clearSearchBtn?.addEventListener("click", () => {
      if (!searchInput) return;
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.classList.remove("visible");
      searchInput.focus();
      renderMenuGrid();
    });

    document.addEventListener("rajudhaba:langchange", () => {
      renderCategoryTabs();
      renderMenuGrid();
    });

    renderCategoryTabs();
    renderMenuGrid();
  });
})();
