/* ==========================================================================
   Raju Dhaba — Core App, Menu Catalog, i18n, Table QR & Cart State
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "917981779432"; // +91 7981779432
  const STORAGE_KEYS = {
    CART: "raju_dhaba_cart_v1",
    TABLE: "raju_dhaba_table_v1",
    LANG: "raju_dhaba_lang_v1",
    NOTE: "raju_dhaba_note_v1"
  };

  const CATEGORIES = [
    { id: "Special Offers", image: "assets/images/hero-feast.jpg" },
    { id: "Starters", image: "assets/images/chicken-65.jpg" },
    { id: "Vegetarian", image: "assets/images/paneer-butter-masala.jpg" },
    { id: "Non-Vegetarian", image: "assets/images/tandoori-chicken.jpg" },
    { id: "Rice & Biryani", image: "assets/images/chicken-biryani.jpg" },
    { id: "Main Course", image: "assets/images/butter-chicken.jpg" },
    { id: "Breads", image: "assets/images/butter-naan.jpg" },
    { id: "Beverages", image: "assets/images/sweet-lassi.jpg" },
    { id: "Desserts", image: "assets/images/gulab-jamun.jpg" }
  ];

  const MENU_ITEMS = [
    // Special Offers
    {
      id: 101,
      name: "Royal Dhaba Chicken Combo",
      category: "Special Offers",
      price: 349,
      oldPrice: 420,
      veg: false,
      bestseller: true,
      specialOffer: true,
      recommended: true,
      badge: "SAVE 17%",
      image: "assets/images/hero-feast.jpg",
      description: "Signature Hyderabadi Chicken Biryani paired with 2 Butter Naan, Chicken 65 bites & chilled Cool Drink."
    },
    {
      id: 102,
      name: "Maharaja Paneer Feast",
      category: "Special Offers",
      price: 299,
      oldPrice: 365,
      veg: true,
      bestseller: false,
      specialOffer: true,
      recommended: true,
      badge: "COMBO DEAL",
      image: "assets/images/paneer-butter-masala.jpg",
      description: "Rich Paneer Butter Masala, aromatic Dal Tadka, 2 Butter Naan & warm Gulab Jamun."
    },
    {
      id: 103,
      name: "Tandoori Grill Platter",
      category: "Special Offers",
      price: 449,
      oldPrice: 540,
      veg: false,
      bestseller: true,
      specialOffer: true,
      recommended: false,
      badge: "TODAY'S SPECIAL",
      image: "assets/images/tandoori-chicken.jpg",
      description: "Half smoky Tandoori Chicken, crispy Chicken 65, mint chutney & pickled onions for sharing."
    },

    // Starters
    {
      id: 201,
      name: "Chicken 65",
      category: "Starters",
      price: 180,
      veg: false,
      bestseller: true,
      recommended: true,
      badge: "Bestseller",
      image: "assets/images/chicken-65.jpg",
      description: "Crispy South-Indian style fried chicken tossed with aromatic curry leaves, garlic & green chillies."
    },
    {
      id: 202,
      name: "Paneer Tikka",
      category: "Starters",
      price: 190,
      veg: true,
      bestseller: true,
      recommended: true,
      badge: "Chef's Choice",
      image: "assets/images/paneer-tikka.jpg",
      description: "Char-grilled cottage cheese cubes marinated in hung curd, Kashmiri chilli & tandoori spices."
    },
    {
      id: 203,
      name: "Crispy Veg Samosa (2 Pcs)",
      category: "Starters",
      price: 60,
      veg: true,
      bestseller: false,
      recommended: false,
      image: "assets/images/veg-samosa.jpg",
      description: "Golden flaky pastry pockets stuffed with spiced potatoes, roasted cumin & green peas."
    },

    // Vegetarian
    {
      id: 301,
      name: "Paneer Butter Masala",
      category: "Vegetarian",
      price: 190,
      veg: true,
      bestseller: true,
      recommended: true,
      badge: "Bestseller",
      image: "assets/images/paneer-butter-masala.jpg",
      description: "Soft cottage cheese simmered in a rich, velvety tomato-cashew makhani gravy with kasuri methi."
    },
    {
      id: 302,
      name: "Dal Tadka",
      category: "Vegetarian",
      price: 130,
      veg: true,
      bestseller: false,
      recommended: true,
      badge: "Recommended",
      image: "assets/images/dal-tadka.jpg",
      description: "Slow-simmered yellow lentils finished with sizzling desi ghee, roasted cumin & crisp garlic tadka."
    },
    {
      id: 303,
      name: "Kadai Paneer",
      category: "Vegetarian",
      price: 200,
      veg: true,
      bestseller: false,
      recommended: false,
      image: "assets/images/paneer-tikka.jpg",
      description: "Fresh paneer tossed with crunchy bell peppers, onions & coarsely ground coriander-chilli masala."
    },

    // Non-Vegetarian
    {
      id: 401,
      name: "Tandoori Chicken (Half)",
      category: "Non-Vegetarian",
      price: 260,
      veg: false,
      bestseller: true,
      recommended: true,
      badge: "Smoky Classic",
      image: "assets/images/tandoori-chicken.jpg",
      description: "Bone-in chicken marinated overnight in spiced yoghurt & roasted in our clay tandoor till charred."
    },
    {
      id: 402,
      name: "Dhaba Chicken Curry",
      category: "Non-Vegetarian",
      price: 210,
      veg: false,
      bestseller: false,
      recommended: false,
      image: "assets/images/butter-chicken.jpg",
      description: "Authentic highway dhaba-style chicken cooked slowly in spiced onion, ginger & tomato gravy."
    },
    {
      id: 403,
      name: "Pepper Chicken Roast",
      category: "Non-Vegetarian",
      price: 220,
      veg: false,
      bestseller: false,
      recommended: true,
      image: "assets/images/chicken-65.jpg",
      description: "Juicy boneless chicken pan-roasted with freshly cracked black peppercorns, shallots & curry leaves."
    },

    // Rice & Biryani
    {
      id: 501,
      name: "Chicken Biryani",
      category: "Rice & Biryani",
      price: 200,
      veg: false,
      bestseller: true,
      recommended: true,
      badge: "Bestseller",
      image: "assets/images/chicken-biryani.jpg",
      description: "Long-grain saffron basmati rice dum-cooked with tender spiced chicken, caramelized onions & mint raita."
    },
    {
      id: 502,
      name: "Veg Fried Rice",
      category: "Rice & Biryani",
      price: 120,
      veg: true,
      bestseller: false,
      recommended: false,
      image: "assets/images/veg-fried-rice.jpg",
      description: "High-flame wok-tossed basmati rice with crisp seasonal vegetables, spring onion & garlic."
    },
    {
      id: 503,
      name: "Paneer Dum Biryani",
      category: "Rice & Biryani",
      price: 180,
      veg: true,
      bestseller: false,
      recommended: true,
      badge: "Veg Special",
      image: "assets/images/veg-fried-rice.jpg",
      description: "Fragrant basmati rice layered with spiced paneer cubes, saffron milk, rose water & roasted cashews."
    },

    // Main Course
    {
      id: 601,
      name: "Butter Chicken",
      category: "Main Course",
      price: 230,
      veg: false,
      bestseller: true,
      recommended: true,
      badge: "Bestseller",
      image: "assets/images/butter-chicken.jpg",
      description: "Char-grilled chicken tikka folded into creamy tomato-butter sauce finished with fresh cream."
    },
    {
      id: 602,
      name: "Mutton Rogan Josh",
      category: "Main Course",
      price: 310,
      veg: false,
      bestseller: false,
      recommended: true,
      badge: "Chef's Special",
      image: "assets/images/mutton-rogan-josh.jpg",
      description: "Slow-braised tender lamb chunks simmered in aromatic Kashmiri chilli, fennel & saffron gravy."
    },
    {
      id: 603,
      name: "Royal Dal Makhani",
      category: "Main Course",
      price: 170,
      veg: true,
      bestseller: false,
      recommended: false,
      image: "assets/images/dal-tadka.jpg",
      description: "Creamy black lentils slow-cooked overnight over charcoal with white butter & aromatic spices."
    },

    // Breads
    {
      id: 701,
      name: "Butter Naan",
      category: "Breads",
      price: 40,
      veg: true,
      bestseller: true,
      recommended: false,
      badge: "Popular",
      image: "assets/images/butter-naan.jpg",
      description: "Soft, blistered clay-oven flatbread brushed generously with melted golden butter."
    },
    {
      id: 702,
      name: "Garlic Naan",
      category: "Breads",
      price: 55,
      veg: true,
      bestseller: false,
      recommended: true,
      image: "assets/images/garlic-naan.jpg",
      description: "Tandoor-baked leavened bread topped with roasted minced garlic, butter & fresh coriander."
    },
    {
      id: 703,
      name: "Tandoori Roti",
      category: "Breads",
      price: 25,
      veg: true,
      bestseller: false,
      recommended: false,
      image: "assets/images/tandoori-roti.jpg",
      description: "Traditional whole-wheat flatbread baked crisp inside our sizzling charcoal tandoor."
    },

    // Beverages
    {
      id: 801,
      name: "Cool Drink",
      category: "Beverages",
      price: 40,
      veg: true,
      bestseller: false,
      recommended: false,
      image: "assets/images/sweet-lassi.jpg",
      description: "Chilled aerated soft drink served over crystal ice with fresh lime & mint."
    },
    {
      id: 802,
      name: "Sweet Mango Lassi",
      category: "Beverages",
      price: 60,
      veg: true,
      bestseller: true,
      recommended: true,
      badge: "Refreshing",
      image: "assets/images/sweet-lassi.jpg",
      description: "Rich velvety churned yoghurt blended with ripe mango pulp, saffron & crushed pistachios."
    },
    {
      id: 803,
      name: "Kulhad Masala Chai",
      category: "Beverages",
      price: 35,
      veg: true,
      bestseller: false,
      recommended: false,
      image: "assets/images/masala-chai.jpg",
      description: "Authentic spiced Indian milk tea brewed with crushed ginger, green cardamom & Assam leaves."
    },

    // Desserts
    {
      id: 901,
      name: "Gulab Jamun (2 Pcs)",
      category: "Desserts",
      price: 80,
      veg: true,
      bestseller: true,
      recommended: true,
      badge: "Sweet Classic",
      image: "assets/images/gulab-jamun.jpg",
      description: "Warm golden khoya dumplings steeped in rose-cardamom saffron syrup with pistachios."
    },
    {
      id: 902,
      name: "Royal Rasmalai",
      category: "Desserts",
      price: 110,
      veg: true,
      bestseller: false,
      recommended: true,
      image: "assets/images/rasmalai.jpg",
      description: "Soft cottage cheese medallions soaked in chilled saffron-infused sweet milk & almonds."
    }
  ];

  const I18N = {
    en: {
      brandTagline: "Royal Kitchen & Dhaba",
      navHome: "Home",
      navMenu: "Menu",
      navOffers: "Offers",
      navCart: "Cart",
      tablePrefix: "Table",
      tableUnset: "Select Table",
      heroEyebrow: "Smart QR Dining Experience",
      heroTitle: "Welcome to <span class='gold-accent'>Raju Dhaba!</span>",
      heroSubtitle: "Fresh Food, Delicious Taste, Happy Moments.",
      searchPlaceholder: "What would you like to order?",
      searchBtn: "Search",
      exploreMenuBtn: "Explore Full Menu",
      specialOffersBtn: "Today's Offers",
      kickerCategories: "Curated Categories",
      titleCategories: "Explore Our Kitchen",
      viewAll: "View All",
      kickerOffers: "Limited Time Deals",
      titleOffers: "Today's Special Offers",
      kickerBestsellers: "Guest Favorites",
      titleBestsellers: "Best-Selling Dishes",
      kickerRecommended: "Chef's Picks",
      titleRecommended: "Recommended For You",
      menuPageKicker: "Raju Dhaba Digital Menu",
      menuPageTitle: "Crafted Fresh to Order",
      filterAll: "All",
      filterVeg: "Veg Only",
      filterNonVeg: "Non-Veg",
      addBtn: "+ ADD",
      floatingItems: "items",
      viewCartBtn: "View Cart",
      cartTitle: "Your Order Cart",
      clearCart: "Clear Cart",
      orderSummary: "Order Summary",
      tableInputLabel: "Table Number",
      tableInputPlaceholder: "Enter table number (e.g., 05)",
      noteLabel: "Cooking Instructions (Optional)",
      notePlaceholder: "Less spicy, extra raita, no onions...",
      subtotalLabel: "Subtotal",
      itemsCountLabel: "Total Items",
      totalAmountLabel: "Total Amount",
      whatsappBtn: "Order on WhatsApp",
      guideTitle: "How Ordering Works",
      guideStep1: "Review your selected dishes, quantities, and table number.",
      guideStep2: "Tap 'Order on WhatsApp' to open your pre-filled order summary.",
      guideStep3: "Press Send in WhatsApp so Raju Dhaba kitchen starts cooking fresh!",
      emptyCartTitle: "Your plate is empty",
      emptyCartText: "Discover our signature biryanis, smoky tandoor starters & rich curries.",
      browseMenuCta: "Browse Menu",
      qrButton: "Table QR Codes",
      catMap: {
        "All": "All",
        "Special Offers": "Special Offers",
        "Starters": "Starters",
        "Vegetarian": "Vegetarian",
        "Non-Vegetarian": "Non-Vegetarian",
        "Rice & Biryani": "Rice & Biryani",
        "Main Course": "Main Course",
        "Breads": "Breads",
        "Beverages": "Beverages",
        "Desserts": "Desserts"
      }
    },
    te: {
      brandTagline: "రాయల్ కిచెన్ & ధాబా",
      navHome: "హోమ్",
      navMenu: "మెనూ",
      navOffers: "ఆఫర్లు",
      navCart: "కార్ట్",
      tablePrefix: "టేబుల్",
      tableUnset: "టేబుల్ ఎంచుకోండి",
      heroEyebrow: "స్మార్ట్ QR డైనింగ్ అనుభవం",
      heroTitle: "<span class='gold-accent'>రాజు ధాబాకు</span> స్వాగతం!",
      heroSubtitle: "తాజా ఆహారం, అద్భుతమైన రుచి, ఆనందకర క్షణాలు.",
      searchPlaceholder: "మీరు ఏమి ఆర్డర్ చేయాలనుకుంటున్నారు?",
      searchBtn: "వెతకండి",
      exploreMenuBtn: "పూర్తి మెనూ చూడండి",
      specialOffersBtn: "నేటి ఆఫర్లు",
      kickerCategories: "ప్రత్యేక విభాగాలు",
      titleCategories: "ఆహార విభాగాలు",
      viewAll: "అన్నీ చూడండి",
      kickerOffers: "ప్రత్యేక తగ్గింపులు",
      titleOffers: "నేటి ప్రత్యేక ఆఫర్లు",
      kickerBestsellers: "అతిథుల ఇష్టాలు",
      titleBestsellers: "అత్యధికంగా అమ్ముడయ్యే వంటకాలు",
      kickerRecommended: "చెఫ్ ఎంపిక",
      titleRecommended: "మీ కోసం సిఫార్సు చేసినవి",
      menuPageKicker: "రాజు ధాబా డిజిటల్ మెనూ",
      menuPageTitle: "తాజాగా వండి వడ్డించబడుతుంది",
      filterAll: "అన్నీ",
      filterVeg: "శాకాహారం",
      filterNonVeg: "మాంసాహారం",
      addBtn: "+ జోడించండి",
      floatingItems: "వంటకాలు",
      viewCartBtn: "కార్ట్ చూడండి",
      cartTitle: "మీ ఆర్డర్ కార్ట్",
      clearCart: "కార్ట్ ఖాళీ చేయండి",
      orderSummary: "ఆర్డర్ సారాంశం",
      tableInputLabel: "టేబుల్ నంబర్",
      tableInputPlaceholder: "టేబుల్ నంబర్ నమోదు చేయండి (ఉదా: 05)",
      noteLabel: "వంట సూచనలు (ఐచ్ఛికం)",
      notePlaceholder: "తక్కువ కారం, అదనపు రైతా...",
      subtotalLabel: "ఉప మొత్తం",
      itemsCountLabel: "మొత్తం వంటకాలు",
      totalAmountLabel: "మొత్తం బిల్లు",
      whatsappBtn: "WhatsApp లో ఆర్డర్ చేయండి",
      guideTitle: "ఆర్డర్ ఎలా చేయాలి",
      guideStep1: "మీరు ఎంచుకున్న వంటకాలు మరియు టేబుల్ నంబర్ సరిచూసుకోండి.",
      guideStep2: "'WhatsApp లో ఆర్డర్ చేయండి' పై నొక్కండి.",
      guideStep3: "WhatsApp లో Send నొక్కి మీ ఆర్డర్ నిర్ధారించండి!",
      emptyCartTitle: "మీ కార్ట్ ఖాళీగా ఉంది",
      emptyCartText: "మా ప్రత్యేక బిర్యానీలు, స్టార్టర్స్ మరియు కర్రీలను రుచి చూడండి.",
      browseMenuCta: "మెనూ చూడండి",
      qrButton: "టేబుల్ QR కోడ్‌లు",
      catMap: {
        "All": "అన్నీ",
        "Special Offers": "ప్రత్యేక ఆఫర్లు",
        "Starters": "స్టార్టర్స్",
        "Vegetarian": "శాకాహారం",
        "Non-Vegetarian": "మాంసాహారం",
        "Rice & Biryani": "రైస్ & బిర్యానీ",
        "Main Course": "మెయిన్ కోర్స్",
        "Breads": "రొట్టెలు & నాన్",
        "Beverages": "పానీయాలు",
        "Desserts": "స్వీట్లు"
      }
    },
    hi: {
      brandTagline: "रॉयल किचन एंड ढाबा",
      navHome: "होम",
      navMenu: "मेनू",
      navOffers: "ऑफ़र",
      navCart: "कार्ट",
      tablePrefix: "टेबल",
      tableUnset: "टेबल चुनें",
      heroEyebrow: "स्मार्ट QR डाइनिंग अनुभव",
      heroTitle: "<span class='gold-accent'>राजू ढाबा</span> में आपका स्वागत है!",
      heroSubtitle: "ताज़ा खाना, लाजवाब स्वाद, खुशियों भरे पल।",
      searchPlaceholder: "आज आप क्या ऑर्डर करना चाहेंगे?",
      searchBtn: "खोजें",
      exploreMenuBtn: "पूरा मेनू देखें",
      specialOffersBtn: "आज के ऑफ़र",
      kickerCategories: "विशेष श्रेणियाँ",
      titleCategories: "हमारी रसोई से",
      viewAll: "सभी देखें",
      kickerOffers: "सीमित समय के ऑफ़र",
      titleOffers: "आज के स्पेशल ऑफ़र",
      kickerBestsellers: "ग्राहकों की पसंद",
      titleBestsellers: "सबसे लोकप्रिय व्यंजन",
      kickerRecommended: "शेफ की पसंद",
      titleRecommended: "आपके लिए खास",
      menuPageKicker: "राजू ढाबा डिजिटल मेनू",
      menuPageTitle: "ताज़ा और स्वादिष्ट व्यंजन",
      filterAll: "सभी",
      filterVeg: "केवल वेज",
      filterNonVeg: "नॉन-वेज",
      addBtn: "+ जोड़ें",
      floatingItems: "आइटम",
      viewCartBtn: "कार्ट देखें",
      cartTitle: "आपका ऑर्डर कार्ट",
      clearCart: "कार्ट साफ़ करें",
      orderSummary: "ऑर्डर सारांश",
      tableInputLabel: "टेबल नंबर",
      tableInputPlaceholder: "टेबल नंबर दर्ज करें (जैसे 05)",
      noteLabel: "खाना बनाने के निर्देश (वैकल्पिक)",
      notePlaceholder: "कम तीखा, एक्स्ट्रा रायता...",
      subtotalLabel: "उप-कुल",
      itemsCountLabel: "कुल आइटम",
      totalAmountLabel: "कुल राशि",
      whatsappBtn: "WhatsApp पर ऑर्डर करें",
      guideTitle: "ऑर्डर करने की प्रक्रिया",
      guideStep1: "अपने चुने हुए व्यंजन, मात्रा और टेबल नंबर जांचें।",
      guideStep2: "'WhatsApp पर ऑर्डर करें' बटन पर क्लिक करें।",
      guideStep3: "WhatsApp में Send दबाएँ ताकि रसोई में आपका ऑर्डर शुरू हो सके!",
      emptyCartTitle: "आपका कार्ट खाली है",
      emptyCartText: "हमारी मशहूर बिरयानी, तंदूरी स्टार्टर और करी का स्वाद लें।",
      browseMenuCta: "मेनू देखें",
      qrButton: "टेबल QR कोड",
      catMap: {
        "All": "सभी",
        "Special Offers": "स्पेशल ऑफ़र",
        "Starters": "स्टार्टर्स",
        "Vegetarian": "शाकाहारी",
        "Non-Vegetarian": "मांसाहारी",
        "Rice & Biryani": "राइस और बिरयानी",
        "Main Course": "मेन कोर्स",
        "Breads": "ब्रेड और नान",
        "Beverages": "पेय पदार्थ",
        "Desserts": "मिठाइयाँ"
      }
    }
  };

  let toastTimer = null;

  function getLanguage() {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    return I18N[saved] ? saved : "en";
  }

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
    applyTranslations();
    document.dispatchEvent(new CustomEvent("rajudhaba:langchange", { detail: { lang } }));
  }

  function t(key) {
    const lang = getLanguage();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function translateCategory(catName) {
    const lang = getLanguage();
    return (I18N[lang] && I18N[lang].catMap && I18N[lang].catMap[catName]) || catName;
  }

  function detectTableNumber() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("table") || params.get("tableNo") || params.get("t");
    if (fromUrl && fromUrl.trim() !== "") {
      const cleaned = fromUrl.trim();
      localStorage.setItem(STORAGE_KEYS.TABLE, cleaned);
      return cleaned;
    }
    return localStorage.getItem(STORAGE_KEYS.TABLE) || "";
  }

  function setTableNumber(value) {
    const cleaned = String(value || "").trim();
    if (cleaned) {
      localStorage.setItem(STORAGE_KEYS.TABLE, cleaned);
    } else {
      localStorage.removeItem(STORAGE_KEYS.TABLE);
    }
    syncTableBadges();
    syncNavLinks();
    document.dispatchEvent(new CustomEvent("rajudhaba:tablechange", { detail: { table: cleaned } }));
  }

  function formatTableNumber(raw) {
    const str = String(raw || "").trim();
    if (!str) return "";
    if (/^\d+$/.test(str) && str.length === 1) {
      return `0${str}`;
    }
    return str;
  }

  function withTableUrl(basePath, extraParams = {}) {
    const table = detectTableNumber();
    const urlParams = new URLSearchParams();
    if (table) urlParams.set("table", table);
    Object.entries(extraParams).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== "") {
        urlParams.set(k, String(v));
      }
    });
    const qs = urlParams.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  function getCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CART);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    syncCartUI(true);
    document.dispatchEvent(new CustomEvent("rajudhaba:cartchange", { detail: { cart } }));
  }

  function addToCart(itemId) {
    const cart = getCart();
    const id = String(itemId);
    cart[id] = (cart[id] || 0) + 1;
    saveCart(cart);
    const dish = MENU_ITEMS.find(m => m.id === Number(id));
    showToast(`${dish ? dish.name : "Item"} added to cart`);
  }

  function updateQuantity(itemId, delta) {
    const cart = getCart();
    const id = String(itemId);
    const nextQty = (cart[id] || 0) + delta;
    if (nextQty <= 0) {
      delete cart[id];
    } else {
      cart[id] = nextQty;
    }
    saveCart(cart);
  }

  function removeFromCart(itemId) {
    const cart = getCart();
    delete cart[String(itemId)];
    saveCart(cart);
    showToast("Item removed from cart");
  }

  function clearCart() {
    localStorage.removeItem(STORAGE_KEYS.CART);
    syncCartUI(false);
    document.dispatchEvent(new CustomEvent("rajudhaba:cartchange", { detail: { cart: {} } }));
    showToast("Cart cleared");
  }

  function getCartSummary() {
    const cart = getCart();
    const items = [];
    let count = 0;
    let subtotal = 0;

    Object.entries(cart).forEach(([id, qty]) => {
      const dish = MENU_ITEMS.find(m => m.id === Number(id));
      if (dish && qty > 0) {
        count += qty;
        const lineTotal = dish.price * qty;
        subtotal += lineTotal;
        items.push({ ...dish, quantity: qty, lineTotal });
      }
    });

    return { count, subtotal, items };
  }

  function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  function syncTableBadges() {
    const table = detectTableNumber();
    const formatted = formatTableNumber(table);
    const labelText = formatted ? `${t("tablePrefix")} ${formatted}` : t("tableUnset");

    document.querySelectorAll("[data-table-display]").forEach(el => {
      el.textContent = labelText;
    });
  }

  function syncNavLinks() {
    document.querySelectorAll("[data-nav-page]").forEach(link => {
      const page = link.dataset.navPage;
      const hash = link.dataset.navHash || "";
      const category = link.dataset.navCategory || "";
      const extra = category ? { category } : {};
      link.setAttribute("href", withTableUrl(page, extra) + hash);
    });
  }

  function syncCartUI(animateBump = false) {
    const { count, subtotal } = getCartSummary();

    document.querySelectorAll("[data-cart-count]").forEach(el => {
      el.textContent = count;
      if (animateBump) {
        el.classList.remove("bump");
        void el.offsetWidth;
        el.classList.add("bump");
      }
    });

    document.querySelectorAll("[data-cart-subtotal]").forEach(el => {
      el.textContent = `₹${subtotal}`;
    });

    const floatingBar = document.getElementById("floating-cart-bar");
    if (floatingBar) {
      const isCartPage = window.location.pathname.toLowerCase().endsWith("cart.html");
      if (count > 0 && !isCartPage) {
        floatingBar.classList.add("visible");
      } else {
        floatingBar.classList.remove("visible");
      }
    }

    const bottomBadge = document.getElementById("bottom-nav-badge");
    if (bottomBadge) {
      bottomBadge.style.display = count > 0 ? "grid" : "none";
      bottomBadge.textContent = count;
    }

    // Also update any food card action slots currently rendered on the page
    const cart = getCart();
    document.querySelectorAll("[data-card-action]").forEach(slot => {
      const id = slot.dataset.cardAction;
      const qty = cart[id] || 0;
      slot.innerHTML = renderActionControl(Number(id), qty);
    });
  }

  function renderActionControl(id, qty) {
    if (qty > 0) {
      return `
        <div class="qty-stepper" aria-label="Quantity selector">
          <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${id}" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${qty}</span>
          <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${id}" aria-label="Increase quantity">+</button>
        </div>
      `;
    }
    return `<button type="button" class="add-btn" data-add="${id}">${t("addBtn")}</button>`;
  }

  function renderFoodCard(item) {
    const cart = getCart();
    const qty = cart[String(item.id)] || 0;
    const vegIcon = item.veg ? "assets/icons/veg.svg" : "assets/icons/non-veg.svg";
    const vegLabel = item.veg ? "Veg" : "Non-Veg";
    const badgeHtml = item.badge
      ? `<span class="dish-tag ${item.veg ? "emerald" : ""}">${item.badge}</span>`
      : "";

    return `
      <article class="food-card reveal">
        <div class="food-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/hero-feast.jpg';" />
          <div class="food-badges">
            <span class="diet-badge">
              <img src="${vegIcon}" alt="${vegLabel}" class="diet-icon" />
              ${vegLabel}
            </span>
            ${badgeHtml}
          </div>
        </div>
        <div class="food-body">
          <span class="food-category-label">${translateCategory(item.category)}</span>
          <h3 class="food-title">${item.name}</h3>
          <p class="food-desc">${item.description}</p>
          <div class="food-footer">
            <div>
              <span class="food-price">₹${item.price}</span>
              ${item.oldPrice ? `<span class="price-old">₹${item.oldPrice}</span>` : ""}
            </div>
            <div data-card-action="${item.id}">
              ${renderActionControl(item.id, qty)}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindFoodGridEvents(container) {
    if (!container || container.dataset.bound === "true") return;
    container.dataset.bound = "true";

    container.addEventListener("click", event => {
      const addBtn = event.target.closest("[data-add]");
      if (addBtn) {
        addToCart(Number(addBtn.dataset.add));
        return;
      }

      const qtyBtn = event.target.closest("[data-qty-delta]");
      if (qtyBtn) {
        const id = Number(qtyBtn.dataset.itemId);
        const delta = Number(qtyBtn.dataset.qtyDelta);
        updateQuantity(id, delta);
      }
    });
  }

  function applyTranslations() {
    const lang = getLanguage();

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (el.dataset.i18nHtml === "true") {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    syncTableBadges();
  }

  function buildWhatsAppMessage(customTable, customNote) {
    const { subtotal, items } = getCartSummary();
    if (!items.length) return "";

    const rawTable = customTable !== undefined ? customTable : detectTableNumber();
    const formattedTable = formatTableNumber(rawTable) || "Not Specified";

    const lines = items.map((item, idx) => `${idx + 1}. ${item.name} × ${item.quantity} = ₹${item.lineTotal}`);

    const parts = [
      "Hello Raju Dhaba!",
      "",
      `Table Number: ${formattedTable}`,
      "",
      ...lines,
      "",
      `Total Amount: ₹${subtotal}`
    ];

    if (customNote && customNote.trim()) {
      parts.push("", `Note: ${customNote.trim()}`);
    }

    parts.push("", "Please confirm my order.");
    return parts.join("\n");
  }

  function sendWhatsAppOrder(customTable, customNote) {
    const message = buildWhatsAppMessage(customTable, customNote);
    if (!message) {
      showToast("Please add at least one item to your cart");
      return false;
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    return true;
  }

  // Table Selector Prompt
  function promptTableSelect() {
    const current = detectTableNumber();
    const entered = window.prompt("Enter your Raju Dhaba Table Number (e.g., 1, 2, 5):", current || "");
    if (entered !== null) {
      setTableNumber(entered);
      showToast(entered.trim() ? `Table ${formatTableNumber(entered)} selected` : "Table number cleared");
    }
  }

  // QR Code Generator Modal
  function initQrModal() {
    const modal = document.getElementById("qr-modal");
    if (!modal) return;

    const baseInput = document.getElementById("qr-base-url");
    const countInput = document.getElementById("qr-table-count");
    const grid = document.getElementById("qr-codes-grid");

    // Default to current page URL without query string
    const defaultBase = window.location.origin !== "null"
      ? `${window.location.origin}${window.location.pathname.replace(/(menu|cart)\.html$/i, "index.html")}`
      : "https://rajudhaba.com/index.html";

    if (baseInput && !baseInput.value) {
      baseInput.value = defaultBase;
    }

    function renderQrCards() {
      if (!grid) return;
      const base = (baseInput?.value || defaultBase).trim().replace(/\?.*$/, "");
      const totalTables = Math.min(24, Math.max(1, Number(countInput?.value || 6)));
      grid.innerHTML = "";

      for (let i = 1; i <= totalTables; i++) {
        const tableUrl = `${base}?table=${i}`;
        const card = document.createElement("div");
        card.className = "qr-table-card";
        card.innerHTML = `
          <div id="qr-canvas-${i}"></div>
          <h4 class="qr-table-title">Table ${formatTableNumber(i)}</h4>
          <div class="qr-table-url">${tableUrl}</div>
          <div class="qr-card-actions">
            <a class="btn-mini" href="index.html?table=${i}">Test Link</a>
            <button type="button" class="btn-mini gold" data-download-qr="${i}">Save PNG</button>
          </div>
        `;
        grid.appendChild(card);

        const target = card.querySelector(`#qr-canvas-${i}`);
        if (typeof window.QRCode === "function") {
          new window.QRCode(target, {
            text: tableUrl,
            width: 120,
            height: 120,
            colorDark: "#071a11",
            colorLight: "#ffffff",
            correctLevel: window.QRCode.CorrectLevel.M
          });
        } else {
          target.innerHTML = `<p style="font-size:11px;color:#000;padding:12px;">QR Preview<br>Table ${i}</p>`;
        }
      }
    }

    grid?.addEventListener("click", e => {
      const btn = e.target.closest("[data-download-qr]");
      if (!btn) return;
      const num = btn.dataset.downloadQr;
      const box = document.getElementById(`qr-canvas-${num}`);
      const canvas = box?.querySelector("canvas");
      const img = box?.querySelector("img");
      const dataUrl = canvas ? canvas.toDataURL("image/png") : img?.src;
      if (!dataUrl) {
        showToast("QR image not ready");
        return;
      }
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `raju-dhaba-table-${formatTableNumber(num)}-qr.png`;
      a.click();
    });

    document.getElementById("qr-generate-btn")?.addEventListener("click", renderQrCards);
    document.getElementById("qr-print-btn")?.addEventListener("click", () => window.print());

    document.querySelectorAll("[data-open-qr]").forEach(btn => {
      btn.addEventListener("click", () => {
        modal.classList.add("open");
        renderQrCards();
      });
    });

    modal.querySelectorAll("[data-close-qr]").forEach(btn => {
      btn.addEventListener("click", () => modal.classList.remove("open"));
    });

    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  function renderLandingPage() {
    const catGrid = document.getElementById("categories-grid");
    const offersGrid = document.getElementById("offers-grid");
    const bestGrid = document.getElementById("bestsellers-grid");
    const recGrid = document.getElementById("recommended-grid");
    const heroSearchInput = document.getElementById("hero-search-input");
    const heroSearchClear = document.getElementById("hero-search-clear");
    const heroSearchForm = document.getElementById("hero-search-form");
    const searchSection = document.getElementById("landing-search-section");
    const searchResultsGrid = document.getElementById("landing-search-grid");

    if (!catGrid) return;

    function renderCategories() {
      catGrid.innerHTML = CATEGORIES.map(cat => {
        const count = MENU_ITEMS.filter(m => m.category === cat.id).length;
        const href = withTableUrl("menu.html", { category: cat.id });
        return `
          <a href="${href}" class="category-card">
            <img src="${cat.image}" alt="${cat.id}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/hero-feast.jpg';" />
            <div class="category-card-content">
              <h3 class="category-card-title">${translateCategory(cat.id)}</h3>
              <span class="category-card-count">${count} dishes</span>
            </div>
          </a>
        `;
      }).join("");
    }

    function renderOffers() {
      if (!offersGrid) return;
      const offers = MENU_ITEMS.filter(m => m.specialOffer);
      const cart = getCart();
      offersGrid.innerHTML = offers.map(item => {
        const qty = cart[String(item.id)] || 0;
        return `
          <article class="offer-card reveal">
            <img class="offer-thumb" src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/hero-feast.jpg';" />
            <div>
              <span class="offer-tag">${item.badge || "SPECIAL OFFER"}</span>
              <h3 class="offer-title">${item.name}</h3>
              <p class="offer-desc">${item.description}</p>
              <div class="offer-footer">
                <div class="price-group">
                  <span class="price-current">₹${item.price}</span>
                  ${item.oldPrice ? `<span class="price-old">₹${item.oldPrice}</span>` : ""}
                </div>
                <div data-card-action="${item.id}">
                  ${renderActionControl(item.id, qty)}
                </div>
              </div>
            </div>
          </article>
        `;
      }).join("");
      bindFoodGridEvents(offersGrid);
    }

    function renderBestsellers() {
      if (!bestGrid) return;
      const list = MENU_ITEMS.filter(m => m.bestseller && !m.specialOffer).slice(0, 6);
      bestGrid.innerHTML = list.map(renderFoodCard).join("");
      bindFoodGridEvents(bestGrid);
    }

    function renderRecommended() {
      if (!recGrid) return;
      const list = MENU_ITEMS.filter(m => m.recommended && !m.specialOffer).slice(0, 3);
      recGrid.innerHTML = list.map(renderFoodCard).join("");
      bindFoodGridEvents(recGrid);
    }

    function handleHeroSearch() {
      if (!heroSearchInput || !searchSection || !searchResultsGrid) return;
      const q = heroSearchInput.value.trim().toLowerCase();
      heroSearchClear?.classList.toggle("visible", q.length > 0);

      if (!q) {
        searchSection.style.display = "none";
        searchResultsGrid.innerHTML = "";
        return;
      }

      const matches = MENU_ITEMS.filter(item => {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        return hay.includes(q);
      });

      searchSection.style.display = "block";
      if (!matches.length) {
        searchResultsGrid.innerHTML = `
          <div class="empty-search-card">
            <h3>No dishes matched "${heroSearchInput.value.trim()}"</h3>
            <p>Try searching for Biryani, Paneer, Butter Naan, or Lassi.</p>
          </div>
        `;
        return;
      }

      searchResultsGrid.innerHTML = matches.map(renderFoodCard).join("");
      bindFoodGridEvents(searchResultsGrid);
    }

    heroSearchInput?.addEventListener("input", handleHeroSearch);
    heroSearchClear?.addEventListener("click", () => {
      if (!heroSearchInput) return;
      heroSearchInput.value = "";
      handleHeroSearch();
      heroSearchInput.focus();
    });

    heroSearchForm?.addEventListener("submit", e => {
      e.preventDefault();
      const q = heroSearchInput?.value.trim() || "";
      window.location.href = withTableUrl("menu.html", q ? { q } : {});
    });

    document.addEventListener("rajudhaba:langchange", () => {
      renderCategories();
      renderOffers();
      renderBestsellers();
      renderRecommended();
      handleHeroSearch();
    });

    document.addEventListener("rajudhaba:tablechange", renderCategories);

    renderCategories();
    renderOffers();
    renderBestsellers();
    renderRecommended();
  }

  function initGlobalUI() {
    // Preloader fade out
    const loader = document.getElementById("page-loader");
    if (loader) {
      setTimeout(() => loader.classList.add("hidden"), 280);
    }

    // Bind language switcher
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    // Bind clickable table badges
    document.querySelectorAll("[data-table-trigger]").forEach(btn => {
      btn.addEventListener("click", promptTableSelect);
    });

    detectTableNumber();
    applyTranslations();
    syncNavLinks();
    renderLandingPage();
    syncCartUI(false);
    initQrModal();
  }

  // Expose public API
  window.RajuDhaba = {
    WHATSAPP_NUMBER,
    CATEGORIES,
    MENU_ITEMS,
    STORAGE_KEYS,
    getLanguage,
    setLanguage,
    t,
    translateCategory,
    detectTableNumber,
    setTableNumber,
    formatTableNumber,
    withTableUrl,
    getCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartSummary,
    showToast,
    renderFoodCard,
    bindFoodGridEvents,
    buildWhatsAppMessage,
    sendWhatsAppOrder,
    syncCartUI,
    applyTranslations
  };

  document.addEventListener("DOMContentLoaded", initGlobalUI);
})();
