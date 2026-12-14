# Raju Dhaba — Smart QR Code Restaurant Ordering System

A luxury dark-emerald & gold restaurant QR ordering web application for **Raju Dhaba**, designed mobile-first for Android & desktop screens and integrated with direct **WhatsApp** table ordering (`+91 79817 79432`).

## Project Structure

```text
raju-dhaba/
├── index.html          # Welcome landing page, search, categories, offers & bestsellers
├── menu.html           # Full interactive menu with category tabs, search & Veg/Non-Veg filter
├── cart.html           # Shopping cart, table input, live message preview & WhatsApp checkout
├── style.css           # Dark emerald & gold theme, typography, cards, animations & modals
├── responsive.css      # Mobile-first breakpoints (Android, tablet, desktop & print QR cards)
├── script.js           # Shared state, menu catalog, i18n (EN/TE/HI), localStorage cart & QR generator
├── menu.js             # Menu page filtering, category selection & search controller
├── cart.js             # Cart page quantity controls, bill calculation & WhatsApp checkout
├── assets/
│   ├── images/         # High-resolution dish & hero photography
│   ├── logo/           # Raju Dhaba SVG crest logo
│   ├── icons/          # Veg, Non-Veg & WhatsApp SVG icons
│   └── js/             # Bundled QRCode.js generator for offline/online table QR cards
└── README.md
```

## Key Features

- **Premium Dark Green & Gold UI**: Inspired by modern luxury digital QR dining systems with smooth transitions, loading screen, and mobile bottom navigation.
- **9 Food Categories**: Special Offers, Starters, Vegetarian, Non-Vegetarian, Rice & Biryani, Main Course, Breads, Beverages, and Desserts.
- **Multilingual Support**: Instant switching between **English**, **Telugu (తెలుగు)**, and **Hindi (हिंदी)** persisted across pages.
- **Persistent Cart (`localStorage`)**: Add items, adjust quantities (`−` / `+`), remove items, or clear cart — preserved on refresh and across `index.html`, `menu.html`, and `cart.html`.
- **Smart Table QR System**:
  - Automatically detects `?table=1`, `?table=2`, `?table=3`, etc. from the scanned URL and carries it across every page.
  - Includes a built-in **Table QR Code Generator** (click **Table QR Codes** in the hero or footer) to generate, download PNGs, and print QR cards for every table.
- **Direct WhatsApp Ordering (`7981779432`)**: Formats the itemized order, quantities, prices, total amount, and table number into a clean WhatsApp message ready to send.

## How to Run in VS Code

1. Open the project folder (`raju_dhaba_menu`) in **Visual Studio Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`) from the VS Code Extensions panel.
3. Right-click `index.html` and choose **Open with Live Server** (or click **Go Live** in the bottom status bar).
4. Test table QR detection by visiting:
   - `http://127.0.0.1:5500/index.html?table=1`
   - `http://127.0.0.1:5500/index.html?table=5`

## How to Deploy Online

### Option 1: Netlify Drop (Fastest — Free)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the entire `raju_dhaba_menu` folder onto the page.
3. Netlify instantly gives you a live HTTPS URL (e.g., `https://raju-dhaba.netlify.app`).

### Option 2: Vercel or GitHub Pages
1. Push the folder contents to a GitHub repository.
2. Either enable **Settings → Pages → Deploy from branch (`main`)** on GitHub, or import the repo at [vercel.com](https://vercel.com) as a static site.
3. Open your live site, click **Table QR Codes** in the footer, confirm your live domain URL, and print the generated Table 1, Table 2, Table 3… QR codes!
