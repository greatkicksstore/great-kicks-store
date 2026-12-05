const PRODUCTS = [
  {
    id: "gks-01",
    name: "Adidas Samba OG White Black",
    brand: "Adidas",
    category: "sneakers",
    folderLabel: "Folder: Sneakers",
    price: 1650000,
    image: "assets/koleksi/sneakers/adidas-samba-og.jpg",
    desc: "Siluet klasik berbahan kulit lembut dengan aksen suede T-toe abu-abu dan gum sole ikonik yang versatile untuk gaya harian.",
    sizes: ["EU 39 (24.5 cm)", "EU 40 (25.0 cm)", "EU 41 (26.0 cm)", "EU 42 (26.5 cm)", "EU 43 (27.5 cm)", "EU 44 (28.0 cm)"]
  },
  {
    id: "gks-02",
    name: "Nike Air Jordan 1 Low Panda",
    brand: "Nike",
    category: "sneakers",
    folderLabel: "Folder: Sneakers",
    price: 1790000,
    image: "assets/koleksi/sneakers/nike-air-jordan-1-low.jpg",
    desc: "Kombinasi warna hitam-putih monokrom yang timeless dengan bantalan Air-Sole ringan untuk tampilan streetwear modern.",
    sizes: ["EU 39 (24.5 cm)", "EU 40 (25.0 cm)", "EU 41 (26.0 cm)", "EU 42 (26.5 cm)", "EU 43 (27.5 cm)", "EU 44 (28.0 cm)"]
  },
  {
    id: "gks-03",
    name: "Puma Suede Classic XXI Black White",
    brand: "Puma",
    category: "sneakers",
    folderLabel: "Folder: Sneakers",
    price: 1190000,
    image: "assets/koleksi/sneakers/puma-suede-classic.jpg",
    desc: "Ikon street culture dengan upper full suede hitam pekat, formstrip putih kontras, dan tali lebar khas retro kasual.",
    sizes: ["EU 38 (23.5 cm)", "EU 39 (24.5 cm)", "EU 40 (25.0 cm)", "EU 41 (26.0 cm)", "EU 42 (26.5 cm)", "EU 43 (27.5 cm)"]
  },
  {
    id: "gks-04",
    name: "Vans Old Skool Classic Black White",
    brand: "Vans",
    category: "sneakers",
    folderLabel: "Folder: Sneakers",
    price: 990000,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80",
    desc: "Sepatu skate kasual legendaris dengan kanvas & suede tahan lama serta sidestripe ikonik dan outsole waffle anti-slip.",
    sizes: ["EU 38 (23.5 cm)", "EU 39 (24.5 cm)", "EU 40 (25.0 cm)", "EU 41 (26.0 cm)", "EU 42 (26.5 cm)", "EU 43 (27.5 cm)"]
  },
  {
    id: "gks-05",
    name: "New Balance 550 White Grey",
    brand: "New Balance",
    category: "sneakers",
    folderLabel: "Folder: Sneakers",
    price: 1750000,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=700&q=80",
    desc: "Sneakers retro basket era 80-an dengan konstruksi kulit premium dan kenyamanan empuk untuk aktivitas seharian penuh.",
    sizes: ["EU 39 (24.5 cm)", "EU 40 (25.0 cm)", "EU 41 (26.0 cm)", "EU 42 (26.5 cm)", "EU 43 (27.5 cm)", "EU 44 (28.0 cm)"]
  },
  {
    id: "gks-06",
    name: "Dr. Martens 1461 Smooth Leather",
    brand: "Dr. Martens",
    category: "casual-shoes",
    folderLabel: "Folder: Casual Shoes",
    price: 2390000,
    image: "assets/koleksi/casual-shoes/dr-martens-1461-smooth-leather.jpg",
    desc: "Sepatu 3-eyelet klasik berbahan kulit Smooth tahan lama dengan jahitan kuning ikonik dan sol AirWair empuk.",
    sizes: ["EU 39 (24.5 cm)", "EU 40 (25.0 cm)", "EU 41 (26.0 cm)", "EU 42 (26.5 cm)", "EU 43 (27.5 cm)", "EU 44 (28.0 cm)"]
  },
  {
    id: "gks-07",
    name: "Adidas Firebird Track Jacket",
    brand: "Adidas",
    category: "jackets",
    folderLabel: "Folder: Jacket Casual",
    price: 1150000,
    image: "assets/koleksi/jackets/adidas-firebird-track-jacket.jpg",
    desc: "Jaket kasual sporty berbahan tricot mengilap dengan kerah tegak, logo Trefoil bordir, dan garis 3-Stripes klasik.",
    sizes: ["S (LD 52 cm)", "M (LD 55 cm)", "L (LD 58 cm)", "XL (LD 61 cm)"]
  },
  {
    id: "gks-08",
    name: "Jordan Essentials Coach Jacket",
    brand: "Nike",
    category: "jackets",
    folderLabel: "Folder: Jacket Casual",
    price: 1350000,
    image: "assets/koleksi/jackets/jordan-essentials-coach-jacket.jpg",
    desc: "Coach jacket kasual warna khaki hangat berbahan ringan tahan angin dengan grafis ikonik 23 untuk layering effortless.",
    sizes: ["S (LD 52 cm)", "M (LD 55 cm)", "L (LD 58 cm)", "XL (LD 61 cm)"]
  },
  {
    id: "gks-09",
    name: "Vans Construct Crossbody Bag",
    brand: "Vans",
    category: "bags",
    folderLabel: "Folder: Tas & Crossbody",
    price: 549000,
    image: "assets/koleksi/bags/vans-construct-crossbody-bag.jpg",
    desc: "Tas selempang ringkas berbahan Cordura kuat dengan aksen sidestripe putih, kompartemen luas, dan strap adjustable.",
    sizes: ["All Size (P 28 cm x T 16 cm)"]
  },
  {
    id: "gks-10",
    name: "New Balance Heritage Sling Pack",
    brand: "New Balance",
    category: "bags",
    folderLabel: "Folder: Tas & Crossbody",
    price: 499000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    desc: "Tas kasual harian dengan desain minimalis modern, material water-repellent, serta kantong organizer praktis.",
    sizes: ["All Size (P 26 cm x T 18 cm)"]
  }
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const brandFilter = document.getElementById("brandFilter");
const searchInput = document.getElementById("searchInput");
const tabButtons = document.querySelectorAll(".tab-btn");

function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

function renderProducts() {
  const activeCat = document.querySelector(".tab-btn.active").dataset.category;
  const selectedBrand = brandFilter.value;
  const keyword = searchInput.value.trim().toLowerCase();

  const filtered = PRODUCTS.filter((item) => {
    const matchCat = activeCat === "all" || item.category === activeCat;
    const matchBrand = selectedBrand === "all" || item.brand === selectedBrand;
    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.brand.toLowerCase().includes(keyword) ||
      item.desc.toLowerCase().includes(keyword);
    return matchCat && matchBrand && matchSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#5A6475;padding:40px 0;">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <span class="folder-badge">${p.folderLabel}</span>
          <span class="brand-badge">${p.brand}</span>
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="size-selector-row">
            <label for="size-${p.id}">Pilih Ukuran (CM):</label>
            <select id="size-${p.id}" class="size-select">
              ${p.sizes.map((s) => `<option value="${s}">${s}</option>`).join("")}
            </select>
          </div>
          <div class="product-footer">
            <span class="product-price">${formatRupiah(p.price)}</span>
            <button class="add-cart-btn" onclick="addToCart('${p.id}')">+ Keranjang</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });
});

brandFilter.addEventListener("change", renderProducts);
searchInput.addEventListener("input", renderProducts);

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");

function toggleCart(open) {
  cartDrawer.classList.toggle("open", open);
  cartOverlay.classList.toggle("open", open);
}

openCartBtn.addEventListener("click", () => toggleCart(true));
closeCartBtn.addEventListener("click", () => toggleCart(false));
cartOverlay.addEventListener("click", () => toggleCart(false));

window.addToCart = function (productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const sizeSelect = document.getElementById(`size-${productId}`);
  const selectedSize = sizeSelect ? sizeSelect.value : product.sizes[0];

  const existing = cart.find((c) => c.id === productId && c.size === selectedSize);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      qty: 1
    });
  }
  updateCartUI();
  toggleCart(true);
};

window.updateQty = function (index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
};

function updateCartUI() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const discountRowEl = document.getElementById("discountRow");
  const cartDiscountEl = document.getElementById("cartDiscount");
  const cartTotalEl = document.getElementById("cartTotal");
  const promoStatusEl = document.getElementById("cartPromoStatus");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const isEligiblePromo = totalItems >= 2;
  const discount = isEligiblePromo ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;

  cartCountEl.textContent = totalItems;
  cartSubtotalEl.textContent = formatRupiah(subtotal);
  cartTotalEl.textContent = formatRupiah(total);

  if (isEligiblePromo) {
    discountRowEl.classList.remove("hidden");
    cartDiscountEl.textContent = "- " + formatRupiah(discount);
    promoStatusEl.classList.add("active-promo");
    promoStatusEl.innerHTML = `🎉 <strong>Promo 20% Aktif!</strong> Kamu hemat <strong>${formatRupiah(discount)}</strong> (Periode 1–13 Des 2026).`;
  } else {
    discountRowEl.classList.add("hidden");
    promoStatusEl.classList.remove("active-promo");
    promoStatusEl.innerHTML = `Tambahkan <strong>${2 - totalItems} barang lagi</strong> untuk klaim <strong>Diskon 20%</strong> (1–13 Des 2026)!`;
  }

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="text-align:center;color:#5A6475;margin-top:40px;">Keranjang masih kosong. Yuk pilih produk favoritmu!</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <small>${item.size}</small>
          <small><strong>${formatRupiah(item.price)}</strong></small>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

document.getElementById("checkoutWaBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang belanja masih kosong. Silakan pilih produk terlebih dahulu.");
    return;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = totalItems >= 2 ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;

  let lines = [
    "Halo *Great Kicks Store*, saya ingin memesan produk berikut:",
    ""
  ];

  cart.forEach((item, i) => {
    lines.push(`${i + 1}. *${item.name}* (${item.size}) x${item.qty} — ${formatRupiah(item.price * item.qty)}`);
  });

  lines.push("");
  lines.push(`Subtotal: ${formatRupiah(subtotal)}`);
  if (discount > 0) {
    lines.push(`Diskon Promo 20% (Beli ≥2 Item): -${formatRupiah(discount)}`);
  }
  lines.push(`*Total Pembayaran: ${formatRupiah(total)}*`);
  lines.push("");
  lines.push("Mohon info ketersediaan stok dan detail pengiriman. Terima kasih!");

  const waUrl = `https://wa.me/6282125260809?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(waUrl, "_blank", "noopener");
});

document.querySelectorAll(".size-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".size-tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.sizetab;
    document.getElementById("footwearTable").classList.toggle("hidden", target !== "footwear");
    document.getElementById("jacketTable").classList.toggle("hidden", target !== "jacket");
  });
});

document.getElementById("reviewForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reviewerName").value.trim();
  const item = document.getElementById("purchasedItem").value.trim();
  const rating = parseInt(document.getElementById("reviewRating").value, 10);
  const msg = document.getElementById("reviewMessage").value.trim();

  if (!name || !item || !msg) return;

  const starsStr = "★".repeat(rating) + "☆".repeat(5 - rating);
  const newCard = document.createElement("article");
  newCard.className = "review-card";
  newCard.innerHTML = `
    <div class="review-top">
      <div>
        <h4>${name}</h4>
        <span class="verified-badge">✓ Pembeli Terverifikasi • ${item}</span>
      </div>
      <span class="review-stars">${starsStr}</span>
    </div>
    <p>"${msg}"</p>
    <small class="review-date">Baru saja</small>
  `;

  document.getElementById("testimonialsList").prepend(newCard);
  e.target.reset();
});

function updateCountdown() {
  const endDate = new Date("2026-12-13T23:59:59+07:00").getTime();
  const now = Date.now();
  const diff = Math.max(0, endDate - now);

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(d).padStart(2, "0");
  document.getElementById("hours").textContent = String(h).padStart(2, "0");
  document.getElementById("minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

renderProducts();
updateCartUI();
updateCountdown();
setInterval(updateCountdown, 1000);
