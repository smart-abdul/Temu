// FULL PRODUCT CATALOG ACROSS ALL CLASSIFICATIONS
const catalogProducts = [
  // SHOES & SNEAKERS
  {
    id: 101,
    title: "Air-Cushion Breathable Mesh Running & Gym Sneakers",
    category: "shoes",
    categoryLabel: "Shoes & Sneakers",
    price: 16.49,
    oldPrice: 58.00,
    discount: "-72%",
    sold: 48200,
    soldLabel: "48.2K+ sold",
    rating: 4.9,
    reviews: 3410,
    lightning: true,
    claimedPercent: 89,
    variants: ["EU 40 / Black", "EU 41 / Red-White", "EU 42 / Black", "EU 43 / Grey", "EU 44 / Red-White"],
    description: "Ultra-lightweight shock-absorbing sole engineered for all-day walking, running, and street style. Anti-slip rubber outsole with breathable knit upper.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 102,
    title: "Classic Low-Top Retro Skate & Casual Street Sneakers",
    category: "shoes",
    categoryLabel: "Shoes & Sneakers",
    price: 19.99,
    oldPrice: 64.99,
    discount: "-69%",
    sold: 23500,
    soldLabel: "23.5K+ sold",
    rating: 4.8,
    reviews: 1890,
    lightning: false,
    claimedPercent: 0,
    variants: ["EU 39 / White", "EU 41 / White", "EU 42 / Panda Black", "EU 43 / Panda Black"],
    description: "Clean minimalist court silhouette crafted from durable vegan leather with padded ankle collar and cushioned insole.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
  },

  // BAGS & LUGGAGE
  {
    id: 201,
    title: "Anti-Theft Waterproof USB Charging Laptop Backpack (15.6\")",
    category: "bags",
    categoryLabel: "Bags & Luggage",
    price: 14.89,
    oldPrice: 49.99,
    discount: "-70%",
    sold: 61400,
    soldLabel: "61.4K+ sold",
    rating: 4.9,
    reviews: 5120,
    lightning: true,
    claimedPercent: 92,
    variants: ["Charcoal Black", "Navy Blue", "Slate Grey"],
    description: "High-density water-repellent Oxford fabric with built-in external USB charging port, hidden back zipper pocket, and luggage strap.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 202,
    title: "Luxury Quilted Crossbody Shoulder Handbag with Gold Chain",
    category: "bags",
    categoryLabel: "Bags & Luggage",
    price: 11.99,
    oldPrice: 42.00,
    discount: "-71%",
    sold: 37800,
    soldLabel: "37.8K+ sold",
    rating: 4.8,
    reviews: 2740,
    lightning: false,
    claimedPercent: 0,
    variants: ["Classic Black", "Cream White", "Emerald Green", "Burgundy"],
    description: "Chic diamond-quilted PU leather crossbody bag with dual interior compartments, magnetic clasp, and detachable chain strap.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
  },

  // ELECTRONICS & TECH
  {
    id: 301,
    title: "ANC Pro Wireless Bluetooth 5.3 Earbuds with Smart LED Case",
    category: "electronics",
    categoryLabel: "Electronics & Tech",
    price: 8.49,
    oldPrice: 39.99,
    discount: "-79%",
    sold: 94000,
    soldLabel: "94K+ sold",
    rating: 4.9,
    reviews: 8230,
    lightning: true,
    claimedPercent: 94,
    variants: ["Matte Black", "Gloss White", "Midnight Blue"],
    description: "Deep bass Hi-Fi stereo sound, active environmental noise cancellation, IPX5 sweatproof rating, and 36-hour total battery life with digital battery readout.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 302,
    title: "RGB Rechargeable Silent Wireless Gaming & Office Mouse",
    category: "electronics",
    categoryLabel: "Electronics & Tech",
    price: 6.29,
    oldPrice: 24.99,
    discount: "-75%",
    sold: 41200,
    soldLabel: "41.2K+ sold",
    rating: 4.7,
    reviews: 2910,
    lightning: false,
    claimedPercent: 0,
    variants: ["Black RGB", "White RGB"],
    description: "Dual-mode Bluetooth + 2.4GHz USB receiver mouse with adjustable 1600 DPI, whisper-quiet clicks, and built-in rechargeable battery.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80"
  },

  // FASHION
  {
    id: 401,
    title: "Heavyweight Oversized Streetwear Cotton Pullover Hoodie",
    category: "fashion",
    categoryLabel: "Men & Women Fashion",
    price: 15.99,
    oldPrice: 48.00,
    discount: "-67%",
    sold: 29300,
    soldLabel: "29.3K+ sold",
    rating: 4.8,
    reviews: 1950,
    lightning: false,
    claimedPercent: 0,
    variants: ["M / Jet Black", "L / Jet Black", "XL / Jet Black", "L / Heather Grey", "XL / Sand"],
    description: "Soft fleece-lined 380gsm cotton blend hoodie with dropped shoulders, kangaroo pocket, and double-stitched ribbed cuffs.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 402,
    title: "Polarized UV400 Retro Square Designer Sunglasses",
    category: "fashion",
    categoryLabel: "Men & Women Fashion",
    price: 3.99,
    oldPrice: 19.99,
    discount: "-80%",
    sold: 72100,
    soldLabel: "72.1K+ sold",
    rating: 4.8,
    reviews: 4610,
    lightning: true,
    claimedPercent: 85,
    variants: ["Black / Dark Tint", "Tortoise / Brown", "Gold Frame / Green"],
    description: "Glare-blocking polarized lenses with 100% UV400 eye protection and reinforced metal hinges.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
  },

  // HOME & KITCHEN
  {
    id: 501,
    title: "Portable USB Rechargeable 6-Blade Mini Smoothie Blender (400ml)",
    category: "home",
    categoryLabel: "Home & Kitchen",
    price: 9.79,
    oldPrice: 32.99,
    discount: "-70%",
    sold: 53900,
    soldLabel: "53.9K+ sold",
    rating: 4.9,
    reviews: 4320,
    lightning: true,
    claimedPercent: 91,
    variants: ["Pink", "Sky Blue", "Pure White"],
    description: "Crushes ice, fruits, and protein shakes in 30 seconds. BPA-free food-grade bottle with magnetic safety switch and Type-C charging.",
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 502,
    title: "360° Rotating Sunset Projection LED Ambient Night Lamp",
    category: "home",
    categoryLabel: "Home & Kitchen",
    price: 5.49,
    oldPrice: 21.00,
    discount: "-74%",
    sold: 88000,
    soldLabel: "88K+ sold",
    rating: 4.9,
    reviews: 6780,
    lightning: false,
    claimedPercent: 0,
    variants: ["Sunset Red", "Rainbow Glow", "Golden Hour"],
    description: "Creates aesthetic golden-hour lighting for bedrooms, TikTok/YouTube videos, and photography.",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80"
  },

  // WATCHES & JEWELRY
  {
    id: 601,
    title: "AMOLED Smart Fitness Watch — Bluetooth Calls, Heart Rate & SpO2",
    category: "watches",
    categoryLabel: "Watches & Jewelry",
    price: 13.99,
    oldPrice: 55.00,
    discount: "-75%",
    sold: 67400,
    soldLabel: "67.4K+ sold",
    rating: 4.8,
    reviews: 5490,
    lightning: true,
    claimedPercent: 88,
    variants: ["Obsidian Black", "Rose Gold", "Silver Steel"],
    description: "1.96-inch HD touchscreen smartwatch with 100+ sport modes, WhatsApp/call notifications, sleep tracking, and 7-day battery life.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 602,
    title: "Luxury Stainless Steel Chronograph Quartz Men's Wristwatch",
    category: "watches",
    categoryLabel: "Watches & Jewelry",
    price: 17.49,
    oldPrice: 69.00,
    discount: "-75%",
    sold: 21800,
    soldLabel: "21.8K+ sold",
    rating: 4.9,
    reviews: 1640,
    lightning: false,
    claimedPercent: 0,
    variants: ["Silver / Blue Dial", "Full Gold", "Black / Gold"],
    description: "3ATM water-resistant business dress watch with luminous hands, date window, and solid stainless steel link strap.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80"
  },

  // BEAUTY & GROOMING
  {
    id: 701,
    title: "Cordless Pro Zero-Gap Hair Clipper & Beard Trimmer Kit",
    category: "beauty",
    categoryLabel: "Beauty & Grooming",
    price: 8.99,
    oldPrice: 29.99,
    discount: "-70%",
    sold: 44100,
    soldLabel: "44.1K+ sold",
    rating: 4.8,
    reviews: 3290,
    lightning: false,
    claimedPercent: 0,
    variants: ["Gold Dragon Engraved", "Matte Black Metal"],
    description: "Titanium T-blade precision trimmer with 4 guide combs, cleaning brush, and USB fast-charge battery.",
    image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=600&q=80"
  },

  // SPORTS & OUTDOORS
  {
    id: 801,
    title: "2-Liter Motivational Time-Marker Leakproof Gym Water Bottle",
    category: "sports",
    categoryLabel: "Sports & Outdoors",
    price: 6.79,
    oldPrice: 22.00,
    discount: "-69%",
    sold: 35600,
    soldLabel: "35.6K+ sold",
    rating: 4.9,
    reviews: 2480,
    lightning: false,
    claimedPercent: 0,
    variants: ["Gradient Pink-Blue", "Matte Black", "Mint Green"],
    description: "BPA-free Tritan half-gallon water jug with pop-up silicone straw, carry handle, and hourly hydration reminders.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80"
  }
];

// APPLICATION STATE
let cart = [];
let ordersHistory = [];
let activeCategory = "all";
let activeTagFilter = null;
let promoDiscountRate = 0;

// DOM ELEMENTS
const productGrid = document.getElementById("productGrid");
const lightningStrip = document.getElementById("lightningStrip");
const catalogHeading = document.getElementById("catalogHeading");
const productCountBadge = document.getElementById("productCountBadge");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const sortSelect = document.getElementById("sortSelect");

// RENDER LIGHTNING DEALS STRIP
function renderLightningDeals() {
  const flashItems = catalogProducts.filter((p) => p.lightning);
  lightningStrip.innerHTML = flashItems
    .map(
      (item) => `
      <div class="flash-mini-card" onclick="openProductModal(${item.id})">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="flash-price-line">
          <strong>$${item.price.toFixed(2)}</strong>
          <span>$${item.oldPrice.toFixed(2)}</span>
        </div>
        <div class="stock-bar-wrap">
          <div class="stock-bar-fill" style="width: ${item.claimedPercent}%"></div>
          <div class="stock-bar-text">🔥 ${item.claimedPercent}% CLAIMED</div>
        </div>
      </div>
    `
    )
    .join("");
}

// RENDER MAIN PRODUCT CATALOG
function renderCatalog() {
  const query = searchInput.value.toLowerCase().trim();
  clearSearchBtn.style.display = query ? "inline-block" : "none";

  let filtered = catalogProducts.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      p.title.toLowerCase().includes(query) ||
      p.categoryLabel.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);

    let matchTag = true;
    if (activeTagFilter === "lightning") matchTag = p.lightning;
    if (activeTagFilter === "bestseller") matchTag = p.sold >= 40000;
    if (activeTagFilter === "toprated") matchTag = p.rating >= 4.9;

    return matchCat && matchSearch && matchTag;
  });

  // Sort logic
  const sortMode = sortSelect.value;
  if (sortMode === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortMode === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sortMode === "bestselling") filtered.sort((a, b) => b.sold - a.sold);
  if (sortMode === "rating") filtered.sort((a, b) => b.rating - a.rating);

  productCountBadge.textContent = `${filtered.length} item${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1/-1; background:#fff; padding:48px 20px; border-radius:12px; text-align:center;">
        <i class="fa-solid fa-box-open" style="font-size:2.5rem; color:#ccc; margin-bottom:10px;"></i>
        <h3>No matching products found</h3>
        <p style="color:#666; margin:6px 0 16px;">Try searching another keyword or reset your category filter.</p>
        <button class="btn-add-cart" style="max-width:200px;" onclick="resetFilters()">Show All Products</button>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="card-img-box" onclick="openProductModal(${p.id})">
          <div class="badge-stack">
            <span class="tag-discount">${p.discount}</span>
            ${p.lightning ? `<span class="tag-promo">⚡ Lightning</span>` : ""}
          </div>
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="quick-view-hint"><i class="fa-regular fa-eye"></i> Quick View</span>
        </div>

        <div class="card-details">
          <span class="cat-label-small">${p.categoryLabel}</span>
          <h3 class="p-title" onclick="openProductModal(${p.id})">${p.title}</h3>

          <div class="p-price-row">
            <span class="p-price">$${p.price.toFixed(2)}</span>
            <span class="p-old-price">$${p.oldPrice.toFixed(2)}</span>
          </div>

          <div class="p-stats-row">
            <span>${p.soldLabel}</span>
            <span class="p-stars"><i class="fa-solid fa-star"></i> ${p.rating} (${p.reviews})</span>
          </div>

          <div class="ship-pill"><i class="fa-solid fa-truck-fast"></i> Free Shipping • 90-Day Return</div>

          <div class="card-btn-row">
            <button class="btn-add-cart" onclick="addToCart(${p.id}, '${p.variants[0]}')">
              <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
            <button class="btn-details" onclick="openProductModal(${p.id})" title="Product Details">
              <i class="fa-solid fa-expand"></i>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// CATEGORY & TAG FILTERING
function selectCategory(cat) {
  activeCategory = cat;
  activeTagFilter = null;

  document.querySelectorAll(".cat-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === cat);
  });

  const activePill = document.querySelector(`.cat-pill[data-category="${cat}"]`);
  catalogHeading.textContent = cat === "all" ? "All Recommended Products" : activePill.textContent.trim();
  renderCatalog();
}

function filterByTag(tag) {
  activeTagFilter = tag;
  const titles = {
    lightning: "⚡ Active Lightning Deals",
    bestseller: "🔥 Top Best-Selling Products",
    toprated: "⭐ 4.9★ & 5-Star Customer Favorites"
  };
  catalogHeading.textContent = titles[tag] || "Filtered Deals";
  renderCatalog();
  document.getElementById("catalogHeading").scrollIntoView({ behavior: "smooth" });
}

function resetFilters() {
  searchInput.value = "";
  sortSelect.value = "featured";
  selectCategory("all");
}

document.getElementById("categoryTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-pill");
  if (!btn) return;
  selectCategory(btn.dataset.category);
});

searchInput.addEventListener("input", renderCatalog);
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderCatalog();
});
sortSelect.addEventListener("change", renderCatalog);

// DETAILED PRODUCT MODAL
let selectedModalVariant = "";

function openProductModal(productId) {
  const p = catalogProducts.find((item) => item.id === productId);
  if (!p) return;

  selectedModalVariant = p.variants[0];
  const modalBody = document.getElementById("productModalContent");

  modalBody.innerHTML = `
    <div class="pm-img">
      <img src="${p.image}" alt="${p.title}" />
    </div>
    <div class="pm-info">
      <span class="cat-label-small">${p.categoryLabel}</span>
      <h2>${p.title}</h2>
      <div class="pm-meta">
        <span class="p-stars"><i class="fa-solid fa-star"></i> ${p.rating} (${p.reviews} verified reviews)</span>
        <span>•</span>
        <span>${p.soldLabel}</span>
      </div>

      <div class="pm-price-box">
        <strong>$${p.price.toFixed(2)}</strong>
        <span class="p-old-price">$${p.oldPrice.toFixed(2)}</span>
        <span class="tag-discount">${p.discount} OFF</span>
      </div>

      <p class="pm-desc">${p.description}</p>

      <div class="variant-group">
        <label>Select Option / Size / Color:</label>
        <div class="variant-pills" id="modalVariantPills">
          ${p.variants
            .map(
              (v, idx) => `
              <button type="button" class="v-pill ${idx === 0 ? "selected" : ""}" onclick="pickVariant(this, '${v}')">${v}</button>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="pm-guarantees">
        <div><i class="fa-solid fa-truck-fast"></i> <strong>Free Express Shipping</strong> — Estimated delivery in 4–7 business days</div>
        <div><i class="fa-solid fa-rotate-left"></i> <strong>90-Day Free Returns</strong> — Full refund if item isn't as described</div>
        <div><i class="fa-solid fa-shield-halved"></i> <strong>TemuMax Purchase Protection</strong> — Safe & encrypted checkout</div>
      </div>

      <div class="pm-actions">
        <button type="button" class="btn-add-cart" onclick="addToCart(${p.id}, selectedModalVariant); closeProductModal();">
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
        <button type="button" class="btn-buy-now" onclick="buyNowDirect(${p.id}, selectedModalVariant)">
          <i class="fa-solid fa-bolt"></i> Buy Now
        </button>
      </div>
    </div>
  `;

  document.getElementById("productModalBackdrop").classList.add("open");
}

function pickVariant(btn, val) {
  selectedModalVariant = val;
  document.querySelectorAll("#modalVariantPills .v-pill").forEach((el) => el.classList.remove("selected"));
  btn.classList.add("selected");
}

function closeProductModal() {
  document.getElementById("productModalBackdrop").classList.remove("open");
}

document.getElementById("closeProductModal").addEventListener("click", closeProductModal);

// CART LOGIC
function addToCart(productId, variant) {
  const product = catalogProducts.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId && item.variant === variant);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      variant: variant || product.variants[0],
      qty: 1
    });
  }

  updateCartDisplay();
  showToast(`Added to cart (${variant || product.variants[0]})`);
}

function buyNowDirect(productId, variant) {
  addToCart(productId, variant);
  closeProductModal();
  openCheckoutModal();
}

function updateItemQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartDisplay();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = subtotal * promoDiscountRate;
  const grandTotal = subtotal - discount;
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  return { subtotal, discount, grandTotal, totalCount };
}

function updateCartDisplay() {
  const { subtotal, discount, grandTotal, totalCount } = calculateTotals();

  document.getElementById("headerCartBadge").textContent = totalCou
