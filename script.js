/* =========================================================
   Foodly — Food Delivery App (Restaurant Focus)
   Features:
   ✅ Browse restaurants near you (Overpass API — untouched)
   ✅ Filter by type: Veg / Non-Veg / Vegan / Café / Fast Food / Pizza etc.
   ✅ Restaurant cards with cuisine, type badge, rating
   ✅ Cart system with checkout flow
   ✅ Dark/light theme toggle
   ✅ Prices in Indian Rupees (₹)
   ========================================================= */


/* =========================================================
   SECTION 1 — OPERATORS & EXPRESSIONS
   ========================================================= */

function formatPrice(amount) {
  return typeof amount === "number" ? "₹" + Math.round(amount * 83) : "₹0";
}

function escapeHTML(str) {
  const text = typeof str === "string" ? str : String(str);
  const chars = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return text.replace(/[&<>"']/g, function(char) { return chars[char]; });
}


/* =========================================================
   SECTION 2 — REFERENCE TYPES: ARRAYS & OBJECTS
   ========================================================= */

// Restaurant type definitions for Browse section
const RESTAURANT_TYPES = [
  { id: "all",      name: "All",       emoji: "🍽️" },
  { id: "veg",      name: "Veg",       emoji: "🥦" },
  { id: "nonveg",   name: "Non-Veg",   emoji: "🍗" },
  { id: "vegan",    name: "Vegan",     emoji: "🌱" },
  { id: "cafe",     name: "Café",      emoji: "☕" },
  { id: "fastfood", name: "Fast Food", emoji: "🍔" },
  { id: "desserts", name: "Desserts",  emoji: "🍰" },
  { id: "pizza",    name: "Pizza",     emoji: "🍕" },
  { id: "chinese",  name: "Chinese",   emoji: "🍜" },
  { id: "indian",   name: "Indian",    emoji: "🍛" },
];

// Cuisine keyword → restaurant type mapping
const CUISINE_TYPE_MAP = {
  "pizza":        "pizza",
  "chinese":      "chinese",
  "indian":       "indian",
  "south_indian": "indian",
  "north_indian": "indian",
  "burger":       "fastfood",
  "fast_food":    "fastfood",
  "coffee":       "cafe",
  "tea":          "cafe",
  "cafe":         "cafe",
  "dessert":      "desserts",
  "ice_cream":    "desserts",
  "sweet":        "desserts",
  "vegan":        "vegan",
  "vegetarian":   "veg",
};

// Fallback restaurants for when map API is unavailable
const FALLBACK_RESTAURANTS = [
  {
    id: "r1",
    name: "Shree Veg Dhaba",
    cuisine: "North Indian, Thali",
    type: "veg",
    isVeg: true,
    isVegan: false,
    amenity: "restaurant",
    rating: 4.6,
    deliveryTime: "25-35 min",
    deliveryFee: "₹30",
    minOrder: "₹150",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r2",
    name: "Café Mocha",
    cuisine: "Coffee, Sandwiches, Pastries",
    type: "cafe",
    isVeg: true,
    isVegan: false,
    amenity: "cafe",
    rating: 4.5,
    deliveryTime: "15-25 min",
    deliveryFee: "Free",
    minOrder: "₹200",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r3",
    name: "Dragon Palace",
    cuisine: "Chinese, Thai, Pan Asian",
    type: "chinese",
    isVeg: false,
    isVegan: false,
    amenity: "restaurant",
    rating: 4.4,
    deliveryTime: "30-40 min",
    deliveryFee: "₹50",
    minOrder: "₹300",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r4",
    name: "Green Earth Kitchen",
    cuisine: "Vegan, Salads, Smoothies",
    type: "vegan",
    isVeg: true,
    isVegan: true,
    amenity: "restaurant",
    rating: 4.7,
    deliveryTime: "20-30 min",
    deliveryFee: "₹20",
    minOrder: "₹250",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r5",
    name: "Burger Hub",
    cuisine: "Burgers, Wraps, Fries",
    type: "fastfood",
    isVeg: false,
    isVegan: false,
    amenity: "fast_food",
    rating: 4.3,
    deliveryTime: "20-30 min",
    deliveryFee: "₹40",
    minOrder: "₹180",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r6",
    name: "Pizza Corner",
    cuisine: "Pizza, Pasta, Garlic Bread",
    type: "pizza",
    isVeg: false,
    isVegan: false,
    amenity: "restaurant",
    rating: 4.5,
    deliveryTime: "30-40 min",
    deliveryFee: "₹50",
    minOrder: "₹350",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r7",
    name: "Maa ki Rasoi",
    cuisine: "Home Style Indian, Dal, Sabzi",
    type: "indian",
    isVeg: true,
    isVegan: false,
    amenity: "restaurant",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: "Free",
    minOrder: "₹120",
    image: "https://images.unsplash.com/photo-1645177628172-a788be7de9e5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r8",
    name: "The Sweet Spot",
    cuisine: "Desserts, Ice Cream, Cakes",
    type: "desserts",
    isVeg: true,
    isVegan: false,
    amenity: "restaurant",
    rating: 4.6,
    deliveryTime: "20-30 min",
    deliveryFee: "₹30",
    minOrder: "₹200",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r9",
    name: "Spice Garden",
    cuisine: "Non-Veg Curries, Tandoor, Kebabs",
    type: "nonveg",
    isVeg: false,
    isVegan: false,
    amenity: "restaurant",
    rating: 4.4,
    deliveryTime: "35-45 min",
    deliveryFee: "₹60",
    minOrder: "₹400",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "r10",
    name: "Pure Veg Sweets",
    cuisine: "Mithai, Namkeen, Veg Snacks",
    type: "veg",
    isVeg: true,
    isVegan: false,
    amenity: "restaurant",
    rating: 4.5,
    deliveryTime: "20-25 min",
    deliveryFee: "₹20",
    minOrder: "₹100",
    image: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&w=600&q=80",
  },
];

// Global app state
const state = {
  restaurants:       [],     // all restaurants loaded (from map or fallback)
  filteredRestaurants: [],   // currently shown restaurants
  activeType:        "all",  // current type filter
  query:             "",     // search query (future use)
  cart:              [],     // cart items
  sortOrder:         "none",
};


/* =========================================================
   SECTION 3 — FUNCTIONS
   ========================================================= */

function initApp() {
  console.log("🍴 Foodly is starting...");

  const yearEl = document.getElementById("year");
  if (yearEl !== null) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initNav();
  initCart();
  initContactForm();
  initAuthPages();
  updateAuthLink();
  initTypeFilter();
  initScrollReveal();
  initHeroInteractions();
  initOffersInteractions();

  const menuClose = document.getElementById("menuClose");
  if (menuClose) menuClose.addEventListener("click", closeMenuModal);

  // Don't pre-load fallback restaurants — wait for real location from Overpass API.
  // Fallback is triggered automatically by onLocationError in the map script.

  // Expose function so map script can call it with real restaurants
  window.populateRestaurantGrid = function(mapPlaces, placeLabel) {
    const mapped = mapPlaces
      .filter(function(p) { return p.tags && p.tags.name; })
      .slice(0, 40)
      .map(mapPlaceToRestaurant);

    if (mapped.length > 0) {
      state.restaurants = mapped;
      applyRestaurantFilters();
      const statusEl = document.getElementById("restaurantStatus");
      if (statusEl) statusEl.textContent = "✅ Showing " + mapped.length + " restaurants near you. Use filters to browse.";
    }
  };

  window.loadFallbackRestaurants = function() {
    state.restaurants = FALLBACK_RESTAURANTS.slice();
    state.filteredRestaurants = state.restaurants;
    renderRestaurantGrid();
    const statusEl = document.getElementById("restaurantStatus");
    if (statusEl) statusEl.textContent = "Showing sample restaurants because live map data is unavailable.";
  };
}


/* =========================================================
   SECTION 4 — RESTAURANT TYPE DETECTION FROM MAP DATA
   ========================================================= */

function mapPlaceToRestaurant(place) {
  const tags    = place.tags || {};
  const name    = tags.name    || "Restaurant";
  const cuisine = (tags.cuisine || "").toLowerCase();
  const amenity = tags.amenity || "restaurant";

  // Detect type from cuisine tag
  let type = "nonveg"; // default
  for (const keyword in CUISINE_TYPE_MAP) {
    if (cuisine.includes(keyword)) {
      type = CUISINE_TYPE_MAP[keyword];
      break;
    }
  }

  // Override if diet tags are present
  const isVegan = tags["diet:vegan"] === "yes";
  const isVeg   = isVegan || tags["diet:vegetarian"] === "yes";

  if (amenity === "cafe") type = "cafe";
  if (amenity === "fast_food") type = "fastfood";
  if (isVegan) type = "vegan";
  else if (isVeg && type === "nonveg") type = "veg";

  // Random-ish but deterministic rating based on place id
  const idNum   = parseInt(String(place.id).replace(/\D/g, "").slice(-4) || "5000", 10);
  const rating  = parseFloat((3.8 + (idNum % 12) / 10).toFixed(1));
  const minutes = 20 + (idNum % 25);

  return {
    id:           String(place.id),
    name:         name,
    cuisine:      cuisine ? cuisine.replace(/_/g, " ").replace(/;/g, ", ") : amenity,
    type:         type,
    isVeg:        isVeg,
    isVegan:      isVegan,
    amenity:      amenity,
    rating:       Math.min(rating, 5.0),
    deliveryTime: minutes + "-" + (minutes + 15) + " min",
    deliveryFee:  idNum % 3 === 0 ? "Free" : "₹" + (20 + (idNum % 5) * 10),
    minOrder:     "₹" + (100 + (idNum % 8) * 50),
    image:        getRestaurantImage(type, amenity, idNum),
  };
}

function getRestaurantImage(type, amenity, idNum) {
  const images = {
    veg: [
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
    ],
    nonveg: [
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80"
    ],
    vegan: [
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80"
    ],
    cafe: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80"
    ],
    fastfood: [
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1610440042657-612c34d95e9f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
    ],
    pizza: [
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
    ],
    chinese: [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
    ],
    indian: [
      "https://images.unsplash.com/photo-1645177628172-a788be7de9e5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1603894584373-5ac82b6ae398?auto=format&fit=crop&w=600&q=80"
    ],
    desserts: [
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
    ],
  };
  
  const arr = images[type] || images["nonveg"];
  return arr[(idNum || 0) % arr.length];
}


/* =========================================================
   SECTION 5 — TYPE FILTER LOGIC
   ========================================================= */

function filterRestaurants(restaurants, activeType) {
  return restaurants.filter(function(r) {
    if (activeType === "all")     return true;
    if (activeType === "veg")     return r.isVeg && !r.isVegan;
    if (activeType === "vegan")   return r.isVegan;
    if (activeType === "nonveg")  return !r.isVeg && !r.isVegan;
    return r.type === activeType;
  });
}

function applyRestaurantFilters() {
  let result = filterRestaurants(state.restaurants, state.activeType);

  if (state.query) {
    const q = state.query.toLowerCase();
    result = result.filter(function(r) {
      return r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q);
    });
  }

  state.filteredRestaurants = result;
  renderRestaurantGrid();
}

function initTypeFilter() {
  const container = document.getElementById("typeFilterList");
  if (container === null) return;

  container.addEventListener("click", function(event) {
    const chip = event.target.closest(".type-chip");
    if (chip === null) return;

    state.activeType = chip.dataset.type;

    // Update active state on chips
    const allChips = container.querySelectorAll(".type-chip");
    for (const c of allChips) {
      const isActive = c.dataset.type === state.activeType;
      c.classList.toggle("active", isActive);
      c.setAttribute("aria-selected", String(isActive));
    }

    applyRestaurantFilters();

    // Scroll to browse section
    const browseSection = document.getElementById("browse");
    if (browseSection) {
      browseSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}


/* =========================================================
   SECTION 6 — RENDER RESTAURANT CARDS
   ========================================================= */

function renderRestaurantGrid() {
  const grid = document.getElementById("restaurantGrid");
  if (grid === null) return;

  const statusEl = document.getElementById("restaurantStatus");

  if (state.filteredRestaurants.length === 0) {
    grid.innerHTML = "";
    if (statusEl) statusEl.textContent = "No restaurants found for this filter. Try another type.";
    return;
  }

  if (statusEl) statusEl.textContent = "";

  const html = state.filteredRestaurants.map(function(r, index) {
    // Determine badge
    let badge = "";
    if (r.isVegan) {
      badge = `<span class="diet-badge vegan-badge">🌱 Vegan</span>`;
    } else if (r.isVeg) {
      badge = `<span class="diet-badge veg-badge-card">🥦 Pure Veg</span>`;
    } else {
      badge = `<span class="diet-badge nonveg-badge">🍗 Non-Veg</span>`;
    }

    const deliveryFree = r.deliveryFee === "Free"
      ? `<span class="delivery-free">Free Delivery</span>`
      : `<span class="delivery-fee">${escapeHTML(r.deliveryFee)} delivery</span>`;

    return `
      <article class="restaurant-card" style="animation-delay:${Math.min(index * 50, 500)}ms" data-id="${escapeHTML(r.id)}">
        <div class="rest-img-wrap">
          <img src="${escapeHTML(r.image)}" alt="${escapeHTML(r.name)}" loading="lazy" />
          ${badge}
          <div class="rest-rating">★ ${r.rating}</div>
        </div>
        <div class="rest-body">
          <h3 class="rest-name">${escapeHTML(r.name)}</h3>
          <p class="rest-cuisine">${escapeHTML(r.cuisine)}</p>
          <div class="rest-meta">
            <span class="rest-time">⏱ ${escapeHTML(r.deliveryTime)}</span>
            ${deliveryFree}
          </div>
          <div class="rest-footer">
            <span class="rest-min">Min: ${escapeHTML(r.minOrder)}</span>
            <button class="order-btn" data-order="${escapeHTML(r.id)}">Order Now</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.innerHTML = html;

  // Handle "Order Now" clicks — opens restaurant menu
  grid.addEventListener("click", function(event) {
    const btn = event.target.closest("[data-order]");
    if (btn === null) return;

    const rid = btn.dataset.order;
    const restaurant = state.restaurants.find(function(r) { return r.id === rid; });
    if (restaurant) {
      openMenuModal(restaurant);
    }
  });
}


/* =========================================================
   SECTION 7 — THEME
   ========================================================= */

const initTheme = function() {
  const savedTheme  = localStorage.getItem("foodly-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme !== null) {
    applyTheme(savedTheme);
  } else {
    applyTheme("dark");
  }

  const toggleBtn = document.querySelector("#themeToggle");
  if (toggleBtn !== null) {
    toggleBtn.addEventListener("click", function() {
      const current = document.documentElement.dataset.theme;
      const next    = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("foodly-theme", next);
    });
  }
};

const applyTheme = (mode) => {
  document.documentElement.dataset.theme = mode;
  const icon = document.querySelector(".theme-icon");
  if (icon !== null) {
    icon.textContent = mode === "dark" ? "☀️" : "🌙";
  }
};


/* =========================================================
   SECTION 8 — NAV
   ========================================================= */

const initNav = function() {
  const toggle = document.querySelector("#navToggle");
  const list   = document.querySelector("#navList");

  if (toggle === null || list === null) return;

  toggle.addEventListener("click", function() {
    const isOpen = list.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  list.addEventListener("click", function(event) {
    if (event.target.tagName === "A") {
      list.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("scroll", function() {
    const header = document.querySelector(".site-header");
    if (header !== null) {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }
  });
};


/* =========================================================
   SECTION 9 — CLOSURES (utility)
   ========================================================= */

function makeCounter() {
  let count = 0;
  return function increment() {
    count = count + 1;
    return count;
  };
}

function createSearchHandler(delay) {
  let timer;
  return function(callback) {
    clearTimeout(timer);
    timer = setTimeout(callback, delay);
  };
}


/* =========================================================
   SECTION 10 — JSON / STORAGE
   ========================================================= */

function deepCopy(obj)    { return JSON.parse(JSON.stringify(obj)); }
function shallowCopy(obj) { return { ...obj }; }

function saveCartToStorage(cart) {
  try {
    localStorage.setItem("foodly-cart-v2", JSON.stringify(cart));
  } catch (err) {
    console.error("Could not save cart:", err);
  }
}

function loadCartFromStorage() {
  try {
    const serialized = localStorage.getItem("foodly-cart-v2");
    if (serialized === null) return [];
    return JSON.parse(serialized);
  } catch (err) {
    console.warn("Could not load cart, starting fresh:", err);
    return [];
  }
}


/* =========================================================
   SECTION 11 — CART LOGIC
   ========================================================= */

/* =========================================================
   SECTION 10A — AUTH USING OBJECTS, JSON, FUNCTIONS & EVENTS
   ========================================================= */

const AUTH_USERS_KEY = "foodly-users-v1";
const AUTH_SESSION_KEY = "foodly-session-v1";

function loadUsers() {
  try {
    const serialized = localStorage.getItem(AUTH_USERS_KEY);
    return serialized ? JSON.parse(serialized) : [];
  } catch (err) {
    console.warn("Could not load users:", err);
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function saveSession(user) {
  const session = {
    email: user.email,
    name: user.name,
    loggedInAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

function getSession() {
  try {
    const serialized = localStorage.getItem(AUTH_SESSION_KEY);
    return serialized ? JSON.parse(serialized) : null;
  } catch (err) {
    console.warn("Could not load session:", err);
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setFieldError(form, fieldName, message) {
  const errorEl = form.querySelector(`.error[data-for="${fieldName}"]`);
  const input = form.querySelector(`[name="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message;
  if (input) input.closest(".field").classList.toggle("invalid", Boolean(message));
}

function clearAuthErrors(form) {
  const errors = form.querySelectorAll(".error");
  for (const error of errors) error.textContent = "";

  const fields = form.querySelectorAll(".field");
  for (const field of fields) field.classList.remove("invalid");

  const alert = document.getElementById("authAlert");
  if (alert) {
    alert.textContent = "";
    alert.classList.remove("success");
  }
}

function showAuthAlert(message, isSuccess) {
  const alert = document.getElementById("authAlert");
  if (!alert) return;
  alert.textContent = message;
  alert.classList.toggle("success", Boolean(isSuccess));
}

function initPasswordToggles() {
  const toggles = document.querySelectorAll("[data-toggle-password]");
  for (const toggle of toggles) {
    toggle.addEventListener("click", function() {
      const input = document.getElementById(toggle.dataset.togglePassword);
      if (!input) return;

      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      toggle.textContent = isHidden ? "Hide" : "Show";
    });
  }
}

function initSignupForm() {
  const form = document.getElementById("signupForm");
  if (!form) return;

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    clearAuthErrors(form);

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    const phone = form.elements.phone.value.trim();
    const password = form.elements.password.value;
    const confirm = form.elements.confirm.value;
    const errors = {};

    if (name.length < 2) errors.name = "Enter your full name.";
    if (!validateEmail(email)) errors.email = "Enter a valid email address.";
    if (!/^\+?\d[\d\s-]{8,14}$/.test(phone)) errors.phone = "Enter a valid phone number.";
    if (password.length < 6) errors.password = "Password must be at least 6 characters.";
    if (confirm !== password) errors.confirm = "Passwords do not match.";

    const users = loadUsers();
    const alreadyExists = users.some(function(user) {
      return user.email === email;
    });
    if (alreadyExists) errors.email = "An account with this email already exists.";

    if (Object.keys(errors).length > 0) {
      for (const fieldName in errors) setFieldError(form, fieldName, errors[fieldName]);
      showAuthAlert("Please fix the highlighted fields.", false);
      return;
    }

    const user = {
      id: Date.now(),
      name: name,
      email: email,
      phone: phone,
      password: password,
    };

    users.push(user);
    saveUsers(users);
    saveSession(user);
    showAuthAlert("Account created. Taking you to Foodly...", true);

    setTimeout(function() {
      window.location.href = "index.html";
    }, 700);
  });
}

function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    clearAuthErrors(form);

    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;
    const errors = {};

    if (!validateEmail(email)) errors.email = "Enter your email address.";
    if (password.length === 0) errors.password = "Enter your password.";

    if (Object.keys(errors).length > 0) {
      for (const fieldName in errors) setFieldError(form, fieldName, errors[fieldName]);
      showAuthAlert("Please enter your login details.", false);
      return;
    }

    const users = loadUsers();
    const matchedUser = users.find(function(user) {
      return user.email === email && user.password === password;
    });

    if (!matchedUser) {
      showAuthAlert("Email or password is incorrect.", false);
      return;
    }

    saveSession(matchedUser);
    showAuthAlert("Login successful. Taking you to Foodly...", true);

    setTimeout(function() {
      window.location.href = "index.html";
    }, 600);
  });
}

function initAuthPages() {
  initPasswordToggles();
  initSignupForm();
  initLoginForm();
}

function updateAuthLink() {
  const link = document.getElementById("authLink");
  if (!link) return;

  const session = getSession();
  if (!session) {
    link.textContent = "Login";
    link.href = "login.html";
    return;
  }

  const firstName = session.name.split(" ")[0] || "Account";
  link.textContent = firstName + " · Logout";
  link.href = "#";
  link.addEventListener("click", function(event) {
    event.preventDefault();
    clearSession();
    updateAuthLink();
    showToast("Logged out successfully.");
  }, { once: true });
}


function countCartItems(cart, index) {
  if (index === undefined) index = 0;
  if (index >= cart.length) return 0;
  return cart[index].qty + countCartItems(cart, index + 1);
}

function calculateCartTotal(cart) {
  return cart.reduce(function(total, item) {
    return total + item.qty * item.basePrice;
  }, 0);
}

function initCart() {
  state.cart = loadCartFromStorage();
  renderCart();

  const cartBtn     = document.querySelector("#cartBtn");
  const cartClose   = document.querySelector("#cartClose");
  const overlay     = document.querySelector("#overlay");
  const checkoutBtn = document.querySelector("#checkoutBtn");

  if (cartBtn)    cartBtn.addEventListener("click",   openCart);
  if (cartClose)  cartClose.addEventListener("click", closeCart);
  if (overlay)    overlay.addEventListener("click",   closeCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {
      saveCartToStorage(state.cart);
      window.location.href = "payment.html";
    });
  }
}

function openCart() {
  const drawer  = document.querySelector("#cartDrawer");
  const overlay = document.querySelector("#overlay");
  if (drawer)  { drawer.classList.add("open");  drawer.setAttribute("aria-hidden", "false"); }
  if (overlay) { overlay.hidden = false; }
}

function closeCart() {
  const drawer  = document.querySelector("#cartDrawer");
  const overlay = document.querySelector("#overlay");
  if (drawer)  { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); }
  if (overlay) { overlay.hidden = true; }
}

let cachedMeals = null;

function openMenuModal(restaurant) {
  const modal = document.getElementById("menuModal");
  const overlay = document.getElementById("overlay");
  const title = document.getElementById("menuModalTitle");
  const itemsWrap = document.getElementById("menuItems");

  if (!modal || !overlay) return;

  title.textContent = restaurant.name + " Menu";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  
  overlay.onclick = function() {
    closeMenuModal();
    closeCart();
  };

  itemsWrap.innerHTML = '<div class="status"><div class="spinner"></div><p>Loading menu...</p></div>';

  if (cachedMeals) {
    renderMenuItems(cachedMeals);
  } else {
    fetchMealsFromAPI().then(function(meals) {
      cachedMeals = meals;
      renderMenuItems(meals);
    }).catch(function(err) {
      itemsWrap.innerHTML = '<div class="status" style="color:var(--danger)">Failed to load menu.</div>';
    });
  }
}

function closeMenuModal() {
  const modal = document.getElementById("menuModal");
  const overlay = document.getElementById("overlay");
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  if (overlay && !document.getElementById("cartDrawer").classList.contains("open")) {
    overlay.hidden = true;
  }
}

function renderMenuItems(meals) {
  const itemsWrap = document.getElementById("menuItems");
  if (!itemsWrap) return;

  itemsWrap.innerHTML = meals.map(function(meal) {
    const idNum = parseInt(meal.idMeal || "0", 10);
    const price = 150 + (idNum % 250);
    
    return `
      <div class="menu-item">
        <img src="${escapeHTML(meal.strMealThumb)}" alt="${escapeHTML(meal.strMeal)}" loading="lazy" />
        <div class="mi-info">
          <div class="mi-title">${escapeHTML(meal.strMeal)}</div>
          <div class="mi-category">${escapeHTML(meal.strCategory || "Main Course")}</div>
          <div class="mi-price">₹${price}</div>
        </div>
        <button class="add-btn" data-add-meal='${escapeHTML(JSON.stringify({
          id: meal.idMeal,
          name: meal.strMeal,
          image: meal.strMealThumb,
          cuisine: meal.strCategory,
          basePrice: price
        }))}'>Add</button>
      </div>
    `;
  }).join("");

  const addBtns = itemsWrap.querySelectorAll("[data-add-meal]");
  for (let i = 0; i < addBtns.length; i++) {
    addBtns[i].addEventListener("click", function() {
      const mealData = JSON.parse(this.dataset.addMeal);
      addMealToCart(mealData);
      
      const oldText = this.textContent;
      this.textContent = "Added!";
      this.style.background = "var(--success)";
      const btn = this;
      setTimeout(function() {
        btn.textContent = oldText;
        btn.style.background = "";
      }, 1000);
    });
  }
}

// Adds a meal item to cart
function addMealToCart(mealData) {
  const existing = state.cart.find(function(item) { return item.id === mealData.id; });

  if (existing !== undefined) {
    existing.qty = existing.qty + 1;
  } else {
    state.cart.push({
      id:        mealData.id,
      name:      mealData.name,
      image:     mealData.image,
      cuisine:   mealData.cuisine,
      basePrice: mealData.basePrice,
      qty:       1,
    });
  }

  saveCartToStorage(state.cart);
  renderCart();

  const countEl = document.querySelector("#cartCount");
  if (countEl !== null) {
    countEl.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.4)" }, { transform: "scale(1)" }],
      { duration: 280, easing: "ease-out" }
    );
  }
}

function changeQty(id, delta) {
  const item = state.cart.find(function(i) { return i.id === id; });
  if (item === undefined) return;

  item.qty = item.qty + delta;

  if (item.qty <= 0) {
    state.cart = state.cart.filter(function(i) { return i.id !== id; });
  }

  saveCartToStorage(state.cart);
  renderCart();
}

function renderCart() {
  const totalCount = countCartItems(state.cart, 0);
  const total      = calculateCartTotal(state.cart);

  const countEl    = document.querySelector("#cartCount");
  const totalEl    = document.querySelector("#cartTotal");
  const checkoutEl = document.querySelector("#checkoutBtn");

  if (countEl)    countEl.textContent = String(totalCount);
  if (totalEl)    totalEl.textContent = "₹" + Math.round(total);
  if (checkoutEl) checkoutEl.disabled = totalCount === 0;

  const wrap = document.querySelector("#cartItems");
  if (wrap === null) return;

  if (state.cart.length === 0) {
    wrap.innerHTML = `<p class="cart-empty">Your cart is empty.<br/>Find a restaurant and order!</p>`;
    return;
  }

  wrap.innerHTML = state.cart.map(function(item) {
    return `
      <div class="cart-item">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
        <div>
          <div class="ci-title">${escapeHTML(item.name)}</div>
          <div class="ci-price">${escapeHTML(item.cuisine || "")}</div>
          <div class="ci-actions" style="display: flex; align-items: center; gap: 12px; margin-top: 6px;">
            <div class="qty">
              <button data-dec="${item.id}" aria-label="Decrease">−</button>
              <span>${item.qty}</span>
              <button data-inc="${item.id}" aria-label="Increase">+</button>
            </div>
            <button class="ci-remove" data-rm="${item.id}">Remove</button>
          </div>
        </div>
        <strong>₹${Math.round(item.qty * item.basePrice)}</strong>
      </div>
    `;
  }).join("");

  for (const btn of wrap.querySelectorAll("[data-inc]")) {
    btn.addEventListener("click", function() { changeQty(btn.dataset.inc, +1); });
  }
  for (const btn of wrap.querySelectorAll("[data-dec]")) {
    btn.addEventListener("click", function() { changeQty(btn.dataset.dec, -1); });
  }
  for (const btn of wrap.querySelectorAll("[data-rm]")) {
    btn.addEventListener("click", function() {
      state.cart = state.cart.filter(function(i) { return i.id !== btn.dataset.rm; });
      saveCartToStorage(state.cart);
      renderCart();
    });
  }
}


/* =========================================================
   SECTION 12 — CONTACT FORM VALIDATION
   ========================================================= */

function initContactForm() {
  const form = document.querySelector("#contactForm");
  if (form === null) return;

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nameInput    = form.querySelector("#cf-name");
    const emailInput   = form.querySelector("#cf-email");
    const messageInput = form.querySelector("#cf-message");

    const name    = nameInput.value.trim();
    const email   = emailInput.value.trim();
    const message = messageInput.value.trim();

    const errors = {};

    if (name.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (message.length < 10) {
      errors.message = "Message must be at least 10 characters.";
    }

    const errorEls = form.querySelectorAll(".error");
    for (const el of errorEls) { el.textContent = ""; }
    const fields = form.querySelectorAll(".field");
    for (const field of fields) { field.classList.remove("invalid"); }

    if (Object.keys(errors).length > 0) {
      for (const fieldName in errors) {
        const errorEl = form.querySelector(`.error[data-for="${fieldName}"]`);
        if (errorEl !== null) {
          errorEl.textContent = errors[fieldName];
          errorEl.closest(".field").classList.add("invalid");
        }
      }
      return;
    }

    const successEl = document.querySelector("#formSuccess");
    if (successEl !== null) {
      successEl.hidden = false;
      setTimeout(function() { successEl.hidden = true; }, 4000);
    }

    form.reset();
    console.log("Form submitted:", { name, email, message });
  });
}


/* =========================================================
   SECTION 13 — ASYNC JS (MEAL DB API — UNTOUCHED)
   This API is preserved exactly as-is per requirements.
   ========================================================= */

function formatPrice(amount) {
  return typeof amount === "number" ? "₹" + Math.round(amount * 83) : "₹0";
}

function fetchMealsFromAPI() {
  const letters = ["a", "b", "c", "p", "s"];

  const fetchPromises = letters.map(function(letter) {
    return fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
      .then(function(response) { return response.json(); });
  });

  return Promise.allSettled(fetchPromises)
    .then(function(results) {
      const allMeals = [];

      for (const result of results) {
        switch (result.status) {
          case "fulfilled":
            if (result.value && Array.isArray(result.value.meals)) {
              for (const meal of result.value.meals) { allMeals.push(meal); }
            }
            break;
          case "rejected":
            console.warn("One fetch failed:", result.reason);
            break;
          default:
            console.error("Unexpected status:", result.status);
        }
      }

      if (allMeals.length === 0) {
        throw new Error("No meals returned from API.");
      }

      const seenIds     = new Set();
      const uniqueMeals = [];

      for (const meal of allMeals) {
        if (!seenIds.has(meal.idMeal)) {
          seenIds.add(meal.idMeal);
          uniqueMeals.push(meal);
        }
      }

      const mapped = uniqueMeals.slice(0, 24);
      console.table(mapped.slice(0, 5));
      return mapped;
    });
}


/* =========================================================
   SECTION 14 — SCROLL REVEAL
   ========================================================= */

function initScrollReveal() {
  const targets = Array.from(document.querySelectorAll(".section, .hero-copy, .hero-art, .offer, .review"));

  for (const el of targets) { el.classList.add("reveal"); }

  const observer = new IntersectionObserver(function(entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  for (const el of targets) { observer.observe(el); }
}


/* =========================================================
   HERO INTERACTIONS
   ========================================================= */

function initHeroInteractions() {
  const searchInput = document.getElementById("heroSearchInput");
  const searchBtn = document.getElementById("heroSearchBtn");

  function performSearch() {
    if (!searchInput) return;
    state.query = searchInput.value.trim();
    applyRestaurantFilters();
    
    const browseSec = document.getElementById("browse");
    if (browseSec) browseSec.scrollIntoView({ behavior: "smooth" });
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", performSearch);
  }

  if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") performSearch();
    });
    // Optional: clear query when input is empty
    searchInput.addEventListener("input", function() {
      if (this.value.trim() === "") {
        state.query = "";
        applyRestaurantFilters();
      }
    });
  }

  const floatCards = document.querySelectorAll(".float-card.interactive");
  for (const card of floatCards) {
    card.addEventListener("click", function() {
      const browseSec = document.getElementById("browse");
      if (browseSec) browseSec.scrollIntoView({ behavior: "smooth" });
      
      if (this.dataset.quickFilter) {
        const chip = document.querySelector(`.type-chip[data-type="${this.dataset.quickFilter}"]`);
        if (chip) chip.click();
      }
      
      if (this.dataset.quickToast) {
        showToast(this.dataset.quickToast);
      }
    });
  }
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.background = "var(--primary)";
  toast.style.color = "#fff";
  toast.style.padding = "12px 24px";
  toast.style.borderRadius = "999px";
  toast.style.zIndex = "1000";
  toast.style.boxShadow = "0 10px 30px rgba(255, 90, 31, 0.4)";
  toast.style.opacity = "0";
  toast.style.transition = "opacity 0.3s, transform 0.3s";
  toast.style.fontWeight = "600";
  document.body.appendChild(toast);
  
  requestAnimationFrame(function() {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(-10px)";
  });
  
  setTimeout(function() {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%)";
    setTimeout(function() { toast.remove(); }, 300);
  }, 3000);
}

function initOffersInteractions() {
  const offerBtns = document.querySelectorAll(".offer-btn");
  for (const btn of offerBtns) {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      const msg = this.dataset.offerToast;
      if (msg) showToast(msg);
      
      const browseSec = document.getElementById("browse");
      if (browseSec) browseSec.scrollIntoView({ behavior: "smooth" });
    });
  }
}


/* =========================================================
   SECTION 15 — DESTRUCTURING EXAMPLES
   ========================================================= */

function getRestaurantStats(restaurants) {
  const sorted = restaurants.slice().sort(function(a, b) { return b.rating - a.rating; });
  const [first, second, third] = sorted;
  if (first)  console.log("Top 1:", first.name,  "—", first.rating);
  if (second) console.log("Top 2:", second.name, "—", second.rating);
  if (third)  console.log("Top 3:", third.name,  "—", third.rating);
}

function printRestaurant(r) {
  const { name, cuisine, rating, deliveryTime } = r;
  console.log(`${name} (${cuisine}) — ★${rating} · ${deliveryTime}`);
}


/* =========================================================
   JAVASCRIPT SYLLABUS EXAMPLES
   Beginner-friendly examples for Lectures 1-40.

   These examples do not change the Foodly app.
   To run them:
   1. Open the website in a browser.
   2. Press F12 and open the Console tab.
   3. Type: runJavaScriptSyllabusExamples()
   ========================================================= */

function runJavaScriptSyllabusExamples() {
  console.log("Foodly JavaScript syllabus examples started.");

  /* 1-8: Operators, expressions, control flow, loops,
     console methods, arrays, and objects. */

  const cartAmount = 350;
  const minimumOrder = 199;
  const userIsLoggedIn = true;

  const hasEnoughCartValue = cartAmount >= minimumOrder; // comparison
  const canPlaceOrder = hasEnoughCartValue && userIsLoggedIn; // logical AND
  const orderStatus = canPlaceOrder ? "Order can be placed" : "Order cannot be placed";

  console.log("comparison:", hasEnoughCartValue);
  console.log("logical + ternary:", orderStatus);

  const hour = new Date().getHours();
  if (hour < 12) {
    console.log("Good morning");
  } else if (hour < 18) {
    console.log("Good afternoon");
  } else {
    console.log("Good evening");
  }

  const foodType = "veg";
  switch (foodType) {
    case "veg":
      console.log("Vegetarian selected");
      break;
    case "nonveg":
      console.log("Non-vegetarian selected");
      break;
    default:
      console.log("All food selected");
  }

  for (let i = 0; i < 5; i++) {
    if (i === 1) continue;
    if (i === 4) break;
    console.log("for:", i);
  }

  let whileCount = 0;
  while (whileCount < 2) {
    console.log("while:", whileCount);
    whileCount++;
  }

  let doCount = 0;
  do {
    console.log("do/while:", doCount);
    doCount++;
  } while (doCount < 1);

  const sampleRestaurant = { name: "Foodly Cafe", rating: 4.5, city: "Mumbai" };
  for (const key in sampleRestaurant) {
    console.log("for...in:", key, sampleRestaurant[key]);
  }

  const sampleFoods = ["Pizza", "Burger", "Dosa"];
  for (const food of sampleFoods) {
    console.log("for...of:", food);
  }

  console.log("console.log: normal message");
  console.warn("console.warn: warning message");
  console.error("console.error: error message");
  console.table([
    { item: "Pizza", price: 250 },
    { item: "Pasta", price: 180 },
  ]);

  const orderItems = ["Pizza", "Burger"];
  orderItems.push("Dosa");
  const order = { id: 101, items: orderItems, total: 500 };
  console.log("array and object:", order);

  /* 9-12: Functions, argument types, scope, value/reference,
     and recursion. */

  function greetCustomer(name) {
    return "Hello, " + name;
  }

  function welcomeCustomer(name = "Guest") {
    return "Welcome, " + name;
  }

  function createOrder({ customerName, address }) {
    // This accepts one object. It behaves like named/keyword arguments.
    return customerName + " ordered for " + address;
  }

  function addPrices(...prices) {
    return prices.reduce(function(total, price) {
      return total + price;
    }, 0);
  }

  console.log(
    greetCustomer("Aman"),
    welcomeCustomer(),
    createOrder({ customerName: "Riya", address: "Delhi" }),
    addPrices(100, 200, 50)
  );

  const globalExample = "global value inside this demo function";
  function scopeExample() {
    const localExample = "local value inside scopeExample";
    if (true) {
      let blockExample = "block value inside if block";
      console.log(globalExample, localExample, blockExample);
    }
  }
  scopeExample();

  let primitiveNumber = 10;
  function changePrimitive(value) {
    value = 99;
    return value;
  }
  changePrimitive(primitiveNumber);
  console.log("primitive stays same:", primitiveNumber);

  const referenceObject = { quantity: 1 };
  function changeReference(item) {
    item.quantity = 2;
  }
  changeReference(referenceObject);
  console.log("object changed by reference:", referenceObject);

  function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  }
  console.log("factorial:", factorial(5));

  /* 13-16: Function declaration/expression, arrow functions,
     lexical this, scope, and closures. */

  console.log("declaration:", addNumbers(2, 3));
  function addNumbers(a, b) {
    return a + b;
  }

  const multiplyNumbers = function(a, b) {
    return a * b;
  };
  const subtractNumbers = (a, b) => a - b;

  const profile = {
    name: "Foodly",
    showName: function() {
      // Arrow functions use "this" from the surrounding function.
      setTimeout(() => {
        console.log("lexical this:", this.name);
      }, 0);
    },
  };
  console.log(multiplyNumbers(2, 3), subtractNumbers(5, 2));
  profile.showName();

  function makeOrderCounter() {
    let count = 0;
    return function() {
      count++;
      return count;
    };
  }
  const nextOrderCount = makeOrderCounter();
  console.log(nextOrderCount(), nextOrderCount());

  /* 17-18: Higher-order array functions. */

  const prices = [300, 120, 500, 220];
  const discounted = prices.map(function(price) { return price - 20; });
  const affordable = prices.filter(function(price) { return price <= 300; });
  const totalPrice = prices.reduce(function(total, price) { return total + price; }, 0);
  const sortedPrices = prices.slice().sort(function(a, b) { return a - b; });
  console.log(discounted, affordable, totalPrice, sortedPrices);

  /* 19-22: Destructuring, shallow/deep copy, and JSON. */

  const [firstFood, secondFood] = orderItems;
  const { id, total } = order;
  const shallowOrderCopy = { ...order };
  const deepOrderCopy = JSON.parse(JSON.stringify(order));
  const jsonText = JSON.stringify(order);
  const parsedOrder = JSON.parse(jsonText);
  console.log(firstFood, secondFood, id, total, shallowOrderCopy, deepOrderCopy, parsedOrder);

  /* 23-26: DOM manipulation. */

  const main = document.querySelector("#main");
  const navLinks = document.querySelectorAll(".nav-list a");
  const year = document.getElementById("year");
  if (main && year && navLinks.length > 0) {
    console.log("DOM selectors found:", main.id, navLinks.length, year.textContent);
    const demoNode = document.createElement("span");
    demoNode.textContent = "";
    demoNode.hidden = true;
    main.appendChild(demoNode);
    demoNode.remove();
  }

  /* 27-30: Events, propagation, delegation, validation, and
     DOM performance. Temporary hidden nodes keep the real app unchanged. */

  const demoArea = document.createElement("div");
  demoArea.hidden = true;
  demoArea.innerHTML = "<button type='button' data-demo-action='order'>Demo Order</button>";
  document.body.appendChild(demoArea);

  demoArea.addEventListener("click", function(event) {
    const button = event.target.closest("[data-demo-action]");
    if (button) {
      console.log("delegated demo click:", button.dataset.demoAction);
    }
  });

  demoArea.querySelector("button").click();
  demoArea.remove();

  const navList = document.querySelector("#navList");
  if (navList) {
    console.log("Existing nav list can use event delegation:", navList.id);
  }

  const propagationParent = document.createElement("div");
  const propagationChild = document.createElement("button");
  propagationChild.type = "button";
  propagationChild.textContent = "Propagation demo";
  propagationParent.hidden = true;
  propagationParent.appendChild(propagationChild);
  document.body.appendChild(propagationParent);

  propagationParent.addEventListener("click", function() {
    console.log("capturing runs before bubbling");
  }, true);

  propagationParent.addEventListener("click", function() {
    console.log("bubbling runs after capturing");
  });

  propagationChild.click();
  propagationParent.remove();

  function validateRequired(value) {
    return value.trim().length > 0;
  }
  console.log("validation:", validateRequired("Foodly"));

  requestAnimationFrame(function() {
    console.log("DOM performance: batched visual update frame");
  });

  /* 31-34: Browser Object Model (BOM). */

  console.log("window width:", window.innerWidth);
  console.log("browser:", navigator.userAgent);
  console.log("current URL:", location.href);
  const timerId = setTimeout(function() {
    console.log("timer example");
  }, 0);
  clearTimeout(timerId);
  // alert(), confirm(), and prompt() are BOM methods but are not auto-run.

  /* 35-40: Asynchronous JavaScript, callbacks, promises,
     error handling, and the event loop. */

  function loadData(callback) {
    setTimeout(function() {
      callback("callback data loaded");
    }, 0);
  }
  loadData(function(data) {
    console.log(data);
  });

  const promiseExample = new Promise(function(resolve, reject) {
    const success = true;
    if (success) {
      resolve("promise fulfilled");
    } else {
      reject(new Error("promise rejected"));
    }
  });

  promiseExample
    .then(function(result) {
      console.log(result);
    })
    .catch(function(error) {
      console.error(error.message);
    })
    .finally(function() {
      console.log("promise finished");
    });

  console.log("event loop: synchronous code runs before timer callbacks.");
}

window.runJavaScriptSyllabusExamples = runJavaScriptSyllabusExamples;


/* =========================================================
   START THE APP
   ========================================================= */

document.addEventListener("DOMContentLoaded", function() {
  try {
    initApp();
  } catch (err) {
    console.error("❌ App failed to start:", err.message);
  }
});

window.addEventListener("error", function(event) {
  console.warn("Runtime error caught:", event.message);
});
