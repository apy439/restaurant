/* ==========================================================================
   Raju Dhaba — Shopping Cart & WhatsApp Order Page Logic
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const app = window.RajuDhaba;
    if (!app) return;

    const listEl = document.getElementById("cart-items-list");
    const countEl = document.getElementById("summary-item-count");
    const subtotalEl = document.getElementById("summary-subtotal");
    const totalEl = document.getElementById("summary-total");
    const clearBtn = document.getElementById("clear-cart-btn");
    const tableInput = document.getElementById("cart-table-input");
    const noteInput = document.getElementById("cart-note-input");
    const previewEl = document.getElementById("whatsapp-message-preview");
    const whatsappBtn = document.getElementById("whatsapp-order-btn");

    if (!listEl) return;

    // Restore saved table & note
    const initialTable = app.detectTableNumber();
    if (tableInput) {
      tableInput.value = initialTable;
    }
    if (noteInput) {
      noteInput.value = localStorage.getItem(app.STORAGE_KEYS.NOTE) || "";
    }

    function renderCartPage() {
      const { count, subtotal, items } = app.getCartSummary();

      if (countEl) countEl.textContent = count;
      if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
      if (totalEl) totalEl.textContent = `₹${subtotal}`;

      if (clearBtn) {
        clearBtn.style.display = items.length ? "inline-flex" : "none";
      }
      if (whatsappBtn) {
        whatsappBtn.disabled = !items.length;
      }

      if (!items.length) {
        listEl.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">🍽️</div>
            <h3 data-i18n="emptyCartTitle">${app.t("emptyCartTitle")}</h3>
            <p data-i18n="emptyCartText">${app.t("emptyCartText")}</p>
            <a href="${app.withTableUrl("menu.html")}" class="btn-primary-gold" data-i18n="browseMenuCta">
              ${app.t("browseMenuCta")}
            </a>
          </div>
        `;
        if (previewEl) {
          previewEl.textContent = "Add dishes from our menu to preview your WhatsApp order message here.";
        }
        return;
      }

      listEl.innerHTML = items
        .map(item => {
          const vegIcon = item.veg ? "assets/icons/veg.svg" : "assets/icons/non-veg.svg";
          return `
            <div class="cart-item-row">
              <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='assets/images/hero-feast.jpg';" />
              <div class="cart-item-info">
                <div class="cart-item-name">
                  <img src="${vegIcon}" alt="${item.veg ? "Veg" : "Non-Veg"}" class="diet-icon" />
                  <span>${item.name}</span>
                </div>
                <div class="cart-item-meta">₹${item.price} each</div>
                <div style="margin-top:8px;">
                  <div class="qty-stepper">
                    <button type="button" class="qty-btn" data-cart-delta="-1" data-id="${item.id}" aria-label="Decrease ${item.name}">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button type="button" class="qty-btn" data-cart-delta="1" data-id="${item.id}" aria-label="Increase ${item.name}">+</button>
                  </div>
                </div>
              </div>
              <div class="cart-item-actions">
                <span class="cart-line-price">₹${item.lineTotal}</span>
                <button type="button" class="remove-item-btn" data-cart-remove="${item.id}">Remove</button>
              </div>
            </div>
          `;
        })
        .join("");

      updateMessagePreview();
    }

    function updateMessagePreview() {
      if (!previewEl) return;
      const customTable = tableInput ? tableInput.value : app.detectTableNumber();
      const customNote = noteInput ? noteInput.value : "";
      const msg = app.buildWhatsAppMessage(customTable, customNote);
      previewEl.textContent = msg || "Add dishes from our menu to preview your WhatsApp order message here.";
    }

    listEl.addEventListener("click", e => {
      const deltaBtn = e.target.closest("[data-cart-delta]");
      if (deltaBtn) {
        app.updateQuantity(Number(deltaBtn.dataset.id), Number(deltaBtn.dataset.cartDelta));
        return;
      }

      const removeBtn = e.target.closest("[data-cart-remove]");
      if (removeBtn) {
        app.removeFromCart(Number(removeBtn.dataset.cartRemove));
      }
    });

    clearBtn?.addEventListener("click", () => {
      app.clearCart();
    });

    tableInput?.addEventListener("input", () => {
      app.setTableNumber(tableInput.value);
      updateMessagePreview();
    });

    noteInput?.addEventListener("input", () => {
      localStorage.setItem(app.STORAGE_KEYS.NOTE, noteInput.value);
      updateMessagePreview();
    });

    whatsappBtn?.addEventListener("click", () => {
      const customTable = tableInput ? tableInput.value : app.detectTableNumber();
      const customNote = noteInput ? noteInput.value : "";
      app.sendWhatsAppOrder(customTable, customNote);
    });

    document.addEventListener("rajudhaba:cartchange", renderCartPage);
    document.addEventListener("rajudhaba:tablechange", () => {
      if (tableInput && document.activeElement !== tableInput) {
        tableInput.value = app.detectTableNumber();
      }
      updateMessagePreview();
    });
    document.addEventListener("rajudhaba:langchange", renderCartPage);

    renderCartPage();
  });
})();
