/* =========================================================
   ELEGANCE HIJABS — Storefront, Admin & WhatsApp Checkout Logic
   ========================================================= */

// Helper to create crisp inline SVG product illustrations so zero broken external links occur
function createLuxuryProductArt(title, bgHex, accentHex, motif) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgHex}"/>
        <stop offset="100%" stop-color="#0B2419"/>
      </linearGradient>
    </defs>
    <rect width="500" height="500" fill="url(#g)"/>
    <rect x="24" y="24" width="452" height="452" fill="none" stroke="${accentHex}" stroke-width="2" opacity="0.65"/>
    <path d="M90 360 C160 150, 340 150, 410 360 C330 270, 170 270, 90 360 Z" fill="${accentHex}" opacity="0.22"/>
    <path d="M120 310 C190 120, 310 120, 380 310" fill="none" stroke="${accentHex}" stroke-width="3.5" opacity="0.8"/>
    <circle cx="250" cy="185" r="46" fill="none" stroke="${accentHex}" stroke-width="2"/>
    <text x="250" y="193" text-anchor="middle" fill="${accentHex}" font-family="Georgia, serif" font-size="24" letter-spacing="3">${motif}</text>
    <text x="250" y="405" text-anchor="middle" fill="#F7F4EF" font-family="Georgia, serif" font-size="20" letter-spacing="2">${title.toUpperCase()}</text>
    <text x="250" y="432" text-anchor="middle" fill="${accentHex}" font-family="Arial, sans-serif" font-size="11" letter-spacing="4">ELEGANCE HIJABS</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Default 28 Preloaded Products (8 Hijabs, 5 Abayas, 5 Inner Caps, 10 Hijab Pins)
const DEFAULT_PRODUCTS = [
  // 8 Hijabs
  { id: "h1", name: "Royal Emerald Silk Chiffon Hijab", category: "Hijabs", price: 649, status: "New Arrival", featured: true, image: createLuxuryProductArt("Emerald Silk Chiffon", "#113D2B", "#C5A059", "EH") },
  { id: "h2", name: "Champagne Gold Georgette Hijab", category: "Hijabs", price: 549, status: "Fast Sale", featured: true, image: createLuxuryProductArt("Champagne Georgette", "#3E3221", "#E5C885", "EH") },
  { id: "h3", name: "Ivory Pearl Modal Hijab", category: "Hijabs", price: 599, status: "Available", featured: false, image: createLuxuryProductArt("Ivory Pearl Modal", "#2A3B34", "#DFC388", "EH") },
  { id: "h4", name: "Midnight Noir Premium Jersey Hijab", category: "Hijabs", price: 499, status: "Available", featured: false, image: createLuxuryProductArt("Midnight Jersey", "#141D19", "#C5A059", "EH") },
  { id: "h5", name: "Desert Rose Crinkle Cotton Hijab", category: "Hijabs", price: 449, status: "Limited Stock", featured: false, image: createLuxuryProductArt("Desert Rose Crinkle", "#4A2C2A", "#E2B887", "EH") },
  { id: "h6", name: "Olive Mist Satin Silk Hijab", category: "Hijabs", price: 699, status: "New Arrival", featured: false, image: createLuxuryProductArt("Olive Satin Silk", "#253D2C", "#C5A059", "EH") },
  { id: "h7", name: "Mocha Truffle Bamboo Hijab", category: "Hijabs", price: 579, status: "Available", featured: false, image: createLuxuryProductArt("Mocha Bamboo", "#3B2B23", "#D8B979", "EH") },
  { id: "h8", name: "Sapphire Dusk Plisse Hijab", category: "Hijabs", price: 629, status: "Sold Out", featured: false, image: createLuxuryProductArt("Sapphire Plisse", "#162A3A", "#C5A059", "EH") },

  // 5 Abayas
  { id: "a1", name: "Nida Luxury Emerald Open Abaya", category: "Abayas", price: 2499, status: "New Arrival", featured: true, image: createLuxuryProductArt("Emerald Open Abaya", "#0E3525", "#C5A059", "ABAYA") },
  { id: "a2", name: "Gold Piped Classic Black Abaya", category: "Abayas", price: 2299, status: "Fast Sale", featured: false, image: createLuxuryProductArt("Gold Piped Abaya", "#161B18", "#DFC388", "ABAYA") },
  { id: "a3", name: "Firdous Pleated Umbrella Abaya", category: "Abayas", price: 2699, status: "Available", featured: false, image: createLuxuryProductArt("Pleated Umbrella", "#1E3A2F", "#C5A059", "ABAYA") },
  { id: "a4", name: "Sandstone Kimono Sleeve Abaya", category: "Abayas", price: 2399, status: "Limited Stock", featured: false, image: createLuxuryProductArt("Kimono Sleeve Abaya", "#463928", "#E5C885", "ABAYA") },
  { id: "a5", name: "Zardozi Cuff Velvet Trim Abaya", category: "Abayas", price: 2899, status: "Sold Out", featured: false, image: createLuxuryProductArt("Velvet Trim Abaya", "#132920", "#C5A059", "ABAYA") },

  // 5 Inner Caps
  { id: "c1", name: "Breathable Bamboo Tube Cap - Black", category: "Inner Caps", price: 199, status: "Available", featured: false, image: createLuxuryProductArt("Bamboo Cap Black", "#18221D", "#C5A059", "CAP") },
  { id: "c2", name: "Silk-Lined Tie-Back Inner Cap - Ivory", category: "Inner Caps", price: 249, status: "New Arrival", featured: false, image: createLuxuryProductArt("Silk Tie-Back Ivory", "#38352E", "#DFC388", "CAP") },
  { id: "c3", name: "Criss-Cross Modal Undercap - Emerald", category: "Inner Caps", price: 229, status: "Fast Sale", featured: false, image: createLuxuryProductArt("Criss-Cross Emerald", "#113D2B", "#C5A059", "CAP") },
  { id: "c4", name: "Full Coverage Neck Ninja Cap - Beige", category: "Inner Caps", price: 299, status: "Available", featured: false, image: createLuxuryProductArt("Full Ninja Beige", "#493E2F", "#E2C488", "CAP") },
  { id: "c5", name: "Anti-Slip Velvet Grip Band - Gold", category: "Inner Caps", price: 179, status: "Limited Stock", featured: false, image: createLuxuryProductArt("Velvet Grip Band", "#3A2F1C", "#C5A059", "CAP") },

  // 10 Hijab Pins
  { id: "p1", name: "No-Snag Matte Gold Magnetic Pins (Set of 4)", category: "Hijab Pins", price: 299, status: "Fast Sale", featured: true, image: createLuxuryProductArt("Matte Gold Magnets", "#113D2B", "#DFC388", "PIN") },
  { id: "p2", name: "Emerald Crystal Brooch Pin", category: "Hijab Pins", price: 199, status: "New Arrival", featured: false, image: createLuxuryProductArt("Emerald Brooch Pin", "#0F3827", "#C5A059", "PIN") },
  { id: "p3", name: "Pearl Drop Safety Hijab Pins (Set of 6)", category: "Hijab Pins", price: 149, status: "Available", featured: false, image: createLuxuryProductArt("Pearl Safety Pins", "#26362F", "#E5C885", "PIN") },
  { id: "p4", name: "Rose Gold Strong Magnetic Clasp", category: "Hijab Pins", price: 249, status: "Available", featured: false, image: createLuxuryProductArt("Rose Gold Magnet", "#432B29", "#E5B995", "PIN") },
  { id: "p5", name: "Minimalist Bar Scarf Pin - Champagne", category: "Hijab Pins", price: 179, status: "Limited Stock", featured: false, image: createLuxuryProductArt("Champagne Bar Pin", "#362E21", "#C5A059", "PIN") },
  { id: "p6", name: "Turkish U-Shape Snag-Free Pins (12 Pcs)", category: "Hijab Pins", price: 129, status: "Available", featured: false, image: createLuxuryProductArt("Turkish U-Pins", "#1A3328", "#DFC388", "PIN") },
  { id: "p7", name: "Antique Brass Crescent Pin", category: "Hijab Pins", price: 219, status: "New Arrival", featured: false, image: createLuxuryProductArt("Crescent Hijab Pin", "#2E281B", "#C5A059", "PIN") },
  { id: "p8", name: "Matte Black Everyday Magnets (Set of 4)", category: "Hijab Pins", price: 279, status: "Available", featured: false, image: createLuxuryProductArt("Matte Black Magnets", "#171C19", "#C5A059", "PIN") },
  { id: "p9", name: "Swarovski-Style Floral Hijab Pin", category: "Hijab Pins", price: 259, status: "Limited Stock", featured: false, image: createLuxuryProductArt("Floral Crystal Pin", "#143B2B", "#E5C885", "PIN") },
  { id: "p10", name: "Luxury Velvet Pin Cushion & 20 Pins Box", category: "Hijab Pins", price: 349, status: "Sold Out", featured: false, image: createLuxuryProductArt("Velvet Pin Box", "#1D352A", "#C5A059", "PIN") }
];

const DEFAULT_CATEGORIES = [
  { name: "Hijabs", visible: true },
  { name: "Abayas", visible: true },
  { name: "Inner Caps", visible: true },
  { name: "Hijab Pins", visible: true }
];

const DEFAULT_REVIEWS = [
  {
    id: "r1",
    name: "Ayesha Siddiqua",
    product: "Royal Emerald Silk Chiffon Hijab",
    rating: 5,
    comment: "The drape is effortless and the emerald shade matches the brand aesthetic so richly. Zero slipping!",
    photo: createLuxuryProductArt("Customer Drape", "#113D2B", "#C5A059", "5 ★")
  },
  {
    id: "r2",
    name: "Fathima Zahra",
    product: "No-Snag Matte Gold Magnetic Pins",
    rating: 5,
    comment: "Super strong magnets! Never leaves pinholes on my delicate chiffon hijabs.",
    photo: ""
  }
];

// State Management (Zero-Initialized Sales Metrics)
let state = {
  products: JSON.parse(localStorage.getItem("eh_products")) || DEFAULT_PRODUCTS,
  categories: JSON.parse(localStorage.getItem("eh_categories")) || DEFAULT_CATEGORIES,
  reviews: JSON.parse(localStorage.getItem("eh_reviews")) || DEFAULT_REVIEWS,
  bag: JSON.parse(localStorage.getItem("eh_bag")) || [],
  wishlist: JSON.parse(localStorage.getItem("eh_wishlist")) || [],
  sales: JSON.parse(localStorage.getItem("eh_sales")) || {
    todaySales: 0,
    totalSales: 0,
    totalOrders: 0,
    salesGrowth: 0,
    daily: [0, 0, 0, 0, 0, 0, 0],
    monthly: [0, 0, 0, 0, 0, 0]
  },
  activeCategory: "ALL",
  activeStatus: "ALL",
  searchQuery: "",
  isAdminLoggedIn: false,
  currentSlide: 0
};

function saveState() {
  localStorage.setItem("eh_products", JSON.stringify(state.products));
  localStorage.setItem("eh_categories", JSON.stringify(state.categories));
  localStorage.setItem("eh_reviews", JSON.stringify(state.reviews));
  localStorage.setItem("eh_bag", JSON.stringify(state.bag));
  localStorage.setItem("eh_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("eh_sales", JSON.stringify(state.sales));
}

function showToast(msg) {
  const toast = document.getElementById("toastNotification");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add("hidden"), 3000);
}

// ==================== RENDERING CATEGORIES & NAVIGATION ====================
function renderCategories() {
  const visibleCats = state.categories.filter(c => c.visible);
  const navList = document.getElementById("dynamicCategoryNav");
  const tabsWrap = document.getElementById("categoryTabs");
  const prodCatSelect = document.getElementById("prodCategory");

  navList.innerHTML = visibleCats.map(c =>
    `<a href="#productsGrid" class="nav-item ${state.activeCategory === c.name ? 'active' : ''}" data-cat="${c.name}">${c.name}</a>`
  ).join("");

  tabsWrap.innerHTML = `<button class="cat-tab ${state.activeCategory === 'ALL' ? 'active' : ''}" data-cat="ALL">All Categories</button>` +
    visibleCats.map(c =>
      `<button class="cat-tab ${state.activeCategory === c.name ? 'active' : ''}" data-cat="${c.name}">${c.name}</button>`
    ).join("");

  prodCatSelect.innerHTML = visibleCats.map(c =>
    `<option value="${c.name}">${c.name}</option>`
  ).join("");

  // Attach click handlers
  document.querySelectorAll("[data-cat]").forEach(el => {
    el.addEventListener("click", (e) => {
      state.activeCategory = e.currentTarget.dataset.cat;
      renderCategories();
      renderProducts();
    });
  });
}

// ==================== HERO PRODUCT SLIDER ====================
function renderSlider() {
  const visibleCatNames = state.categories.filter(c => c.visible).map(c => c.name);
  let slides = state.products.filter(p => p.featured && visibleCatNames.includes(p.category));
  if (slides.length === 0) slides = state.products.filter(p => visibleCatNames.includes(p.category)).slice(0, 4);
  if (slides.length === 0) return;

  if (state.currentSlide >= slides.length) state.currentSlide = 0;
  const item = slides[state.currentSlide];

  const sliderEl = document.getElementById("productSlider");
  sliderEl.innerHTML = `
    <div class="slide-item">
      <div class="slide-content">
        <span class="slide-badge">${item.status}</span>
        <h1>${item.name}</h1>
        <p>Handpicked from our ${item.category} collection. Designed for graceful drape, breathable comfort, and timeless modest elegance.</p>
        <div class="slide-price">₹${item.price.toLocaleString("en-IN")}</div>
        <div class="slide-actions">
          <button class="btn-gold" onclick="addToBag('${item.id}')" ${item.status === 'Sold Out' ? 'disabled' : ''}>
            ${item.status === 'Sold Out' ? 'Sold Out' : 'Add to Shopping Bag'}
          </button>
          <a href="#productsGrid" class="btn-outline" style="color:#DFC388;border-color:#DFC388;text-decoration:none;">Explore All</a>
        </div>
      </div>
      <div class="slide-image-wrap">
        <img src="${item.image}" alt="${item.name}" />
      </div>
    </div>
  `;

  const dotsEl = document.getElementById("sliderDots");
  dotsEl.innerHTML = slides.map((_, idx) =>
    `<button class="slider-dot ${idx === state.currentSlide ? 'active' : ''}" onclick="goToSlide(${idx})"></button>`
  ).join("");
}

window.goToSlide = function(idx) {
  state.currentSlide = idx;
  renderSlider();
};

// ==================== PRODUCT CATALOG ====================
function getBadgeClass(status) {
  return "badge-" + status.toLowerCase().replace(/\s+/g, "-");
}

function renderProducts() {
  const visibleCatNames = state.categories.filter(c => c.visible).map(c => c.name);
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyProductsState");

  const filtered = state.products.filter(p => {
    if (!visibleCatNames.includes(p.category)) return false;
    if (state.activeCategory !== "ALL" && p.category !== state.activeCategory) return false;
    if (state.activeStatus !== "ALL" && p.status !== state.activeStatus) return false;
    if (state.searchQuery && !p.name.toLowerCase().includes(state.searchQuery) && !p.category.toLowerCase().includes(state.searchQuery)) {
      return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered.map(p => {
    const isLiked = state.wishlist.includes(p.id);
    const isSoldOut = p.status === "Sold Out";
    return `
      <article class="product-card">
        <div class="product-img-box">
          <span class="status-badge ${getBadgeClass(p.status)}">${p.status}</span>
          <button class="wish-heart-btn ${isLiked ? 'liked' : ''}" onclick="toggleWishlist('${p.id}')" title="Save to Wishlist">
            <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <span class="product-cat-label">${p.category}</span>
          <h3 class="product-title">${p.name}</h3>
          <div class="product-bottom">
            <span class="product-price">₹${p.price.toLocaleString("en-IN")}</span>
            <button class="add-bag-btn" onclick="addToBag('${p.id}')" ${isSoldOut ? 'disabled' : ''}>
              <i class="fa-solid fa-bag-shopping"></i> ${isSoldOut ? 'Sold Out' : 'Add to Bag'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// ==================== SHOPPING BAG & WISHLIST ====================
window.addToBag = function(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (!prod || prod.status === "Sold Out") return;

  const existing = state.bag.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ id: productId, qty: 1 });
  }
  saveState();
  updateBagUI();
  showToast(`Added "${prod.name}" to your bag`);
};

window.updateBagQty = function(productId, delta) {
  const idx = state.bag.findIndex(item => item.id === productId);
  if (idx === -1) return;
  state.bag[idx].qty += delta;
  if (state.bag[idx].qty <= 0) {
    state.bag.splice(idx, 1);
  }
  saveState();
  updateBagUI();
};

function updateBagUI() {
  const countEl = document.getElementById("bagCount");
  const container = document.getElementById("bagItemsContainer");
  const totalEl = document.getElementById("bagTotalAmount");

  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalQty;

  if (state.bag.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fa-solid fa-bag-shopping"></i><p>Your shopping bag is currently empty.</p></div>`;
    totalEl.textContent = "₹0";
    return;
  }

  let totalAmount = 0;
  container.innerHTML = state.bag.map(item => {
    const prod = state.products.find(p => p.id === item.id);
    if (!prod) return "";
    const sub = prod.price * item.qty;
    totalAmount += sub;
    return `
      <div class="drawer-item">
        <img src="${prod.image}" alt="${prod.name}" />
        <div class="drawer-item-info">
          <h5>${prod.name}</h5>
          <span>₹${prod.price.toLocaleString("en-IN")} × ${item.qty} = <strong>₹${sub.toLocaleString("en-IN")}</strong></span>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateBagQty('${prod.id}', -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateBagQty('${prod.id}', 1)">+</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  totalEl.textContent = `₹${totalAmount.toLocaleString("en-IN")}`;
}

window.toggleWishlist = function(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast("Saved to your wishlist");
  } else {
    state.wishlist.splice(idx, 1);
    showToast("Removed from wishlist");
  }
  saveState();
  renderProducts();
  updateWishlistUI();
};

function updateWishlistUI() {
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
  const container = document.getElementById("wishlistItemsContainer");

  if (state.wishlist.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fa-regular fa-heart"></i><p>No saved items yet.</p></div>`;
    return;
  }

  container.innerHTML = state.wishlist.map(id => {
    const prod = state.products.find(p => p.id === id);
    if (!prod) return "";
    return `
      <div class="drawer-item">
        <img src="${prod.image}" alt="${prod.name}" />
        <div class="drawer-item-info">
          <h5>${prod.name}</h5>
          <span>₹${prod.price.toLocaleString("en-IN")}</span>
          <div class="qty-controls">
            <button class="add-bag-btn" onclick="addToBag('${prod.id}')">Move to Bag</button>
            <button class="btn-danger-sm" onclick="toggleWishlist('${prod.id}')">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ==================== WHATSAPP ORDER CHECKOUT ====================
function handleWhatsAppOrder() {
  if (state.bag.length === 0) {
    showToast("Please add items to your bag before ordering.");
    return;
  }
  const name = document.getElementById("custName").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const pincode = document.getElementById("custPincode").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const waTarget = document.getElementById("storeWaNumber").value;

  if (!name || !address || !pincode || !phone) {
    showToast("Please fill Name, Address, Pincode, and Mobile Number.");
    return;
  }

  let total = 0;
  const lines = state.bag.map((item, i) => {
    const prod = state.products.find(p => p.id === item.id);
    const sub = prod.price * item.qty;
    total += sub;
    return `${i + 1}. ${prod.name} (${prod.category}) - Qty: ${item.qty} - ₹${sub}`;
  });

  const message =
`*NEW ORDER — ELEGANCE HIJABS*
--------------------------------
*Customer Name:* ${name}
*Mobile:* ${phone}
*Address:* ${address}
*Pincode:* ${pincode}
--------------------------------
*Order Items:*
${lines.join("\n")}
--------------------------------
*Total Payable:* ₹${total.toLocaleString("en-IN")}

Please confirm availability & payment details.`;

  // Record order metrics in dashboard (starts from 0)
  state.sales.todaySales += total;
  state.sales.totalSales += total;
  state.sales.totalOrders += 1;
  state.sales.salesGrowth = state.sales.totalOrders > 0 ? 100 : 0;
  state.sales.daily[6] += total;
  state.sales.monthly[5] += total;
  saveState();

  const waUrl = `https://wa.me/${waTarget}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank");
}

// ==================== CUSTOMER REVIEWS WITH GALLERY PHOTO ====================
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = state.reviews.map(rev => {
    const stars = Array.from({ length: 5 }, (_, i) =>
      `<i class="fa-${i < rev.rating ? 'solid' : 'regular'} fa-star"></i>`
    ).join("");
    return `
      <div class="review-card">
        <div class="review-top">
          <div>
            <span class="review-author">${rev.name}</span>
            <span class="review-prod-tag">${rev.product}</span>
          </div>
          <div class="review-stars">${stars}</div>
        </div>
        ${rev.photo ? `<img src="${rev.photo}" alt="Customer review photo" class="review-photo" />` : ""}
        <p>${rev.comment}</p>
      </div>
    `;
  }).join("");
}

function readImageAsDataURL(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => callback(e.target.result);
  reader.readAsDataURL(file);
}

// ==================== ADMIN DASHBOARD & CHARTS ====================
function renderSalesDashboard() {
  document.getElementById("kpiTodaySales").textContent = `₹${state.sales.todaySales.toLocaleString("en-IN")}`;
  document.getElementById("kpiTotalSales").textContent = `₹${state.sales.totalSales.toLocaleString("en-IN")}`;
  document.getElementById("kpiTotalOrders").textContent = state.sales.totalOrders;
  document.getElementById("kpiSalesGrowth").textContent = `${state.sales.salesGrowth}%`;

  drawLineChart("dailySalesChart", ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"], state.sales.daily);
  drawLineChart("monthlySalesChart", ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"], state.sales.monthly);
}

function drawLineChart(canvasId, labels, values) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width = canvas.parentElement.clientWidth - 32;
  const h = canvas.height = 170;

  ctx.clearRect(0, 0, w, h);
  const padLeft = 42, padBottom = 28, padTop = 18, padRight = 16;
  const plotW = w - padLeft - padRight;
  const plotH = h - padTop - padBottom;

  // Axes
  ctx.strokeStyle = "#D6CFC2";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padLeft, padTop);
  ctx.lineTo(padLeft, h - padBottom);
  ctx.lineTo(w - padRight, h - padBottom);
  ctx.stroke();

  const maxVal = Math.max(...values, 100);
  ctx.fillStyle = "#5C6B63";
  ctx.font = "11px Montserrat, sans-serif";
  ctx.fillText("₹0", 12, h - padBottom + 4);

  const stepX = plotW / (labels.length - 1);
  ctx.strokeStyle = "#113D2B";
  ctx.lineWidth = 2.5;
  ctx.beginPath();

  values.forEach((val, idx) => {
    const x = padLeft + idx * stepX;
    const y = (h - padBottom) - (val / maxVal) * plotH;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  values.forEach((val, idx) => {
    const x = padLeft + idx * stepX;
    const y = (h - padBottom) - (val / maxVal) * plotH;
    ctx.fillStyle = "#C5A059";
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#5C6B63";
    ctx.fillText(labels[idx], x - 12, h - 10);
  });
}

function renderAdminInventory() {
  document.getElementById("adminProdCount").textContent = state.products.length;
  const list = document.getElementById("adminProductList");
  list.innerHTML = state.products.map(p => `
    <div class="admin-prod-row">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <strong style="font-size:0.84rem;color:#113D2B;">${p.name}</strong>
          <div style="font-size:0.75rem;color:#5C6B63;">${p.category} • ₹${p.price} • ${p.status}</div>
        </div>
      </div>
      <button class="btn-danger-sm" onclick="deleteProduct('${p.id}')">Delete</button>
    </div>
  `).join("");
}

window.deleteProduct = function(id) {
  state.products = state.products.filter(p => p.id !== id);
  saveState();
  renderAdminInventory();
  renderProducts();
  renderSlider();
  showToast("Product deleted");
};

function renderCategoryManager() {
  const container = document.getElementById("adminCategoryManager");
  container.innerHTML = state.categories.map((cat, idx) => `
    <div class="cat-manager-row">
      <div>
        <strong style="color:#113D2B;">${cat.name}</strong>
        <span style="font-size:0.78rem;margin-left:8px;color:${cat.visible ? '#145338' : '#DC2626'};">
          (${cat.visible ? 'Visible on Store' : 'Hidden / Out of Stock'})
        </span>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn-outline" style="padding:5px 12px;font-size:0.76rem;" onclick="toggleCategoryVisibility(${idx})">
          ${cat.visible ? 'Hide' : 'Show'}
        </button>
        <button class="btn-danger-sm" onclick="removeCategory(${idx})">Remove</button>
      </div>
    </div>
  `).join("");
}

window.toggleCategoryVisibility = function(idx) {
  state.categories[idx].visible = !state.categories[idx].visible;
  if (state.activeCategory === state.categories[idx].name && !state.categories[idx].visible) {
    state.activeCategory = "ALL";
  }
  saveState();
  renderCategoryManager();
  renderCategories();
  renderProducts();
  renderSlider();
  showToast(`Updated "${state.categories[idx].name}" visibility`);
};

window.removeCategory = function(idx) {
  const removed = state.categories.splice(idx, 1)[0];
  if (state.activeCategory === removed.name) state.activeCategory = "ALL";
  saveState();
  renderCategoryManager();
  renderCategories();
  renderProducts();
  renderSlider();
  showToast(`Removed category "${removed.name}"`);
};

// ==================== INITIALIZE EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderSlider();
  renderProducts();
  renderReviews();
  updateBagUI();
  updateWishlistUI();

  // Auto Slider
  setInterval(() => {
    state.currentSlide += 1;
    renderSlider();
  }, 5500);

  document.getElementById("sliderPrev").addEventListener("click", () => {
    state.currentSlide = Math.max(0, state.currentSlide - 1);
    renderSlider();
  });
  document.getElementById("sliderNext").addEventListener("click", () => {
    state.currentSlide += 1;
    renderSlider();
  });

  // Search
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    clearSearchBtn.classList.toggle("hidden", !state.searchQuery);
    renderProducts();
  });
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    renderProducts();
  });

  // Status Pills
  document.querySelectorAll(".status-pill").forEach(pill => {
    pill.addEventListener("click", (e) => {
      document.querySelectorAll(".status-pill").forEach(p => p.classList.remove("active"));
      e.currentTarget.classList.add("active");
      state.activeStatus = e.currentTarget.dataset.status;
      renderProducts();
    });
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.activeCategory = "ALL";
    state.activeStatus = "ALL";
    state.searchQuery = "";
    searchInput.value = "";
    document.querySelectorAll(".status-pill").forEach(p => p.classList.remove("active"));
    document.querySelector('.status-pill[data-status="ALL"]').classList.add("active");
    renderCategories();
    renderProducts();
  });

  // Drawers
  const toggleDrawer = (drawerId, backdropId, show) => {
    document.getElementById(drawerId).classList.toggle("hidden", !show);
    document.getElementById(backdropId).classList.toggle("hidden", !show);
  };
  document.getElementById("openBagBtn").addEventListener("click", () => toggleDrawer("bagDrawer", "bagBackdrop", true));
  document.getElementById("closeBagBtn").addEventListener("click", () => toggleDrawer("bagDrawer", "bagBackdrop", false));
  document.getElementById("bagBackdrop").addEventListener("click", () => toggleDrawer("bagDrawer", "bagBackdrop", false));

  document.getElementById("openWishlistBtn").addEventListener("click", () => toggleDrawer("wishlistDrawer", "wishlistBackdrop", true));
  document.getElementById("closeWishlistBtn").addEventListener("click", () => toggleDrawer("wishlistDrawer", "wishlistBackdrop", false));
  document.getElementById("wishlistBackdrop").addEventListener("click", () => toggleDrawer("wishlistDrawer", "wishlistBackdrop", false));

  // WhatsApp Order
  document.getElementById("placeWhatsappOrderBtn").addEventListener("click", handleWhatsAppOrder);

  // Customer Review Modal & Star Picker
  let uploadedReviewPhoto = "";
  document.getElementById("openReviewModalBtn").addEventListener("click", () => {
    document.getElementById("reviewModal").classList.remove("hidden");
  });
  document.getElementById("closeReviewModalBtn").addEventListener("click", () => {
    document.getElementById("reviewModal").classList.add("hidden");
  });

  document.querySelectorAll("#starRatingPicker i").forEach(star => {
    star.addEventListener("click", () => {
      const val = Number(star.dataset.rating);
      document.getElementById("revRatingValue").value = val;
      document.querySelectorAll("#starRatingPicker i").forEach((s, idx) => {
        s.classList.toggle("active", idx < val);
      });
    });
  });

  document.getElementById("revPhotoInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    readImageAsDataURL(file, (dataUrl) => {
      uploadedReviewPhoto = dataUrl;
      const prev = document.getElementById("revPhotoPreview");
      prev.src = dataUrl;
      prev.classList.remove("hidden");
      document.getElementById("revUploadText").textContent = file.name;
    });
  });

  document.getElementById("customerReviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newRev = {
      id: "rev_" + Date.now(),
      name: document.getElementById("revName").value.trim(),
      product: document.getElementById("revProduct").value.trim(),
      rating: Number(document.getElementById("revRatingValue").value),
      comment: document.getElementById("revComment").value.trim(),
      photo: uploadedReviewPhoto
    };
    state.reviews.unshift(newRev);
    saveState();
    renderReviews();
    e.target.reset();
    uploadedReviewPhoto = "";
    document.getElementById("revPhotoPreview").classList.add("hidden");
    document.getElementById("reviewModal").classList.add("hidden");
    showToast("Thank you! Your review has been published.");
  });

  // Admin Login & Password Verification (1234)
  document.getElementById("adminLoginOpenBtn").addEventListener("click", () => {
    if (state.isAdminLoggedIn) {
      openAdminDashboard();
    } else {
      document.getElementById("adminPasswordInput").value = "";
      document.getElementById("adminLoginError").classList.add("hidden");
      document.getElementById("adminLoginModal").classList.remove("hidden");
    }
  });

  document.getElementById("closeAdminLoginBtn").addEventListener("click", () => {
    document.getElementById("adminLoginModal").classList.add("hidden");
  });

  document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const pwd = document.getElementById("adminPasswordInput").value;
    if (pwd === "1234") {
      state.isAdminLoggedIn = true;
      document.getElementById("adminBtnLabel").textContent = "Dashboard";
      document.getElementById("adminLoginModal").classList.add("hidden");
      openAdminDashboard();
    } else {
      document.getElementById("adminLoginError").classList.remove("hidden");
    }
  });

  function openAdminDashboard() {
    document.getElementById("adminDashboardModal").classList.remove("hidden");
    renderSalesDashboard();
    renderAdminInventory();
    renderCategoryManager();
  }

  document.getElementById("closeAdminDashBtn").addEventListener("click", () => {
    document.getElementById("adminDashboardModal").classList.add("hidden");
  });

  document.getElementById("adminLogoutBtn").addEventListener("click", () => {
    state.isAdminLoggedIn = false;
    document.getElementById("adminBtnLabel").textContent = "Admin Login";
    document.getElementById("adminDashboardModal").classList.add("hidden");
    showToast("Logged out of Admin Panel");
  });

  // Admin Tabs Switching
  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.add("hidden"));
      tab.classList.add("active");
      const target = document.getElementById(tab.dataset.tab);
      target.classList.remove("hidden");
      if (tab.dataset.tab === "salesTab") renderSalesDashboard();
    });
  });

  // Admin Product Upload from Gallery
  let uploadedProdPhoto = "";
  document.getElementById("prodPhotoInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    readImageAsDataURL(file, (dataUrl) => {
      uploadedProdPhoto = dataUrl;
      const prev = document.getElementById("prodPhotoPreview");
      prev.src = dataUrl;
      prev.classList.remove("hidden");
      document.getElementById("prodUploadText").textContent = file.name;
    });
  });

  document.getElementById("addProductForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("prodName").value.trim();
    const category = document.getElementById("prodCategory").value;
    const price = Number(document.getElementById("prodPrice").value);
    const status = document.getElementById("prodStatus").value;
    const featured = document.getElementById("prodFeatured").checked;

    const image = uploadedProdPhoto || createLuxuryProductArt(name, "#113D2B", "#C5A059", "EH");
    state.products.unshift({
      id: "prod_" + Date.now(),
      name,
      category,
      price,
      status,
      featured,
      image
    });

    saveState();
    renderAdminInventory();
    renderProducts();
    renderSlider();
    e.target.reset();
    uploadedProdPhoto = "";
    document.getElementById("prodPhotoPreview").classList.add("hidden");
    document.getElementById("prodUploadText").textContent = "Select Image from Phone / PC Gallery";
    showToast(`Added "${name}" to storefront`);
  });

  // Admin Add Category
  document.getElementById("addCategoryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const catName = document.getElementById("newCategoryName").value.trim();
    if (!catName) return;
    if (state.categories.some(c => c.name.toLowerCase() === catName.toLowerCase())) {
      showToast("Category already exists");
      return;
    }
    state.categories.push({ name: catName, visible: true });
    saveState();
    renderCategoryManager();
    renderCategories();
    e.target.reset();
    showToast(`Added category "${catName}"`);
  });
});
