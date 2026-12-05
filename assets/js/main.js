// Mobile navigation toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Product category filter
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');

    filterBtns.forEach(b => {
      b.classList.remove('bg-navy', 'text-white');
      b.classList.add('bg-beige-light', 'text-navy');
    });
    btn.classList.remove('bg-beige-light', 'text-navy');
    btn.classList.add('bg-navy', 'text-white');

    productCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Modal logic for direct WhatsApp order to Rangga (082125260809)
const orderModal = document.getElementById('order-modal');
const modalProductName = document.getElementById('modal-product-name');
const modalProductPrice = document.getElementById('modal-product-price');
const sizeSelect = document.getElementById('item-size');
const sizeLabel = document.getElementById('size-field-label');
const orderForm = document.getElementById('order-form');
let selectedProduct = '';
let selectedPrice = '';

function openOrderModal(productName, productPrice = '', itemType = 'Sepatu') {
  if (!orderModal) return;
  selectedProduct = productName;
  selectedPrice = productPrice;
  modalProductName.textContent = productName;
  modalProductPrice.textContent = productPrice ? `Harga Normal: ${productPrice}` : '100% Original';

  if (itemType === 'Apparel') {
    sizeLabel.textContent = 'Pilih Ukuran Jacket';
    sizeSelect.innerHTML = `
      <option value="S (52 x 66 cm)">S (52 x 66 cm)</option>
      <option value="M (54 x 68 cm)">M (54 x 68 cm)</option>
      <option value="L (56 x 70 cm)" selected>L (56 x 70 cm)</option>
      <option value="XL (59 x 72 cm)">XL (59 x 72 cm)</option>
    `;
  } else if (itemType === 'Tas') {
    sizeLabel.textContent = 'Varian Ukuran';
    sizeSelect.innerHTML = `
      <option value="All Size (Standard)" selected>All Size (Standard)</option>
    `;
  } else {
    sizeLabel.textContent = 'Pilih Ukuran Sepatu (EU / CM)';
    sizeSelect.innerHTML = `
      <option value="EU 37 (23.5 cm)">EU 37 (23.5 cm)</option>
      <option value="EU 38 (24.0 cm)">EU 38 (24.0 cm)</option>
      <option value="EU 39 (24.5 cm)">EU 39 (24.5 cm)</option>
      <option value="EU 40 (25.5 cm)">EU 40 (25.5 cm)</option>
      <option value="EU 41 (26.0 cm)" selected>EU 41 (26.0 cm)</option>
      <option value="EU 42 (27.0 cm)">EU 42 (27.0 cm)</option>
      <option value="EU 43 (27.5 cm)">EU 43 (27.5 cm)</option>
      <option value="EU 44 (28.0 cm)">EU 44 (28.0 cm)</option>
    `;
  }

  orderModal.classList.remove('hidden');
  orderModal.classList.add('flex');
}

function closeOrderModal() {
  if (!orderModal) return;
  orderModal.classList.add('hidden');
  orderModal.classList.remove('flex');
}

if (orderModal) {
  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) closeOrderModal();
  });
}

if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const size = sizeSelect.value;
    const promo = document.getElementById('promo-option').value;
    const buyerName = document.getElementById('buyer-name').value.trim();
    const buyerCity = document.getElementById('buyer-city').value.trim();

    const message = `Halo Rangga (Great Kicks Store), saya ingin memesan:%0A%0A` +
      `• *Produk:* ${encodeURIComponent(selectedProduct)}%0A` +
      `• *Harga:* ${encodeURIComponent(selectedPrice)}%0A` +
      `• *Ukuran:* ${encodeURIComponent(size)}%0A` +
      `• *Promo:* ${encodeURIComponent(promo)}%0A` +
      `• *Nama:* ${encodeURIComponent(buyerName)}%0A` +
      `• *Kota Tujuan:* ${encodeURIComponent(buyerCity)}%0A%0A` +
      `Mohon info ketersediaan stoknya ya. Terima kasih!`;

    const waUrl = `https://wa.me/6282125260809?text=${message}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    closeOrderModal();
  });
}

// Interactive Review Submission
const reviewForm = document.getElementById('review-form');
const reviewsList = document.getElementById('reviews-list');

if (reviewForm && reviewsList) {
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reviewer-name').value.trim();
    const product = document.getElementById('reviewer-product').value.trim();
    const ratingVal = parseInt(document.getElementById('reviewer-rating').value, 10);
    const text = document.getElementById('reviewer-text').value.trim();

    const stars = '★'.repeat(ratingVal) + '☆'.repeat(5 - ratingVal);
    const article = document.createElement('article');
    article.className = 'bg-white p-6 rounded-2xl border border-teal-brand/30 shadow-xs';
    article.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <div>
          <h3 class="font-bold text-sm text-navy">${escapeHtml(name)} <span class="text-[10px] bg-teal-brand/10 text-teal-brand px-2 py-0.5 rounded-full ml-1">Baru</span></h3>
          <span class="text-[11px] text-teal-brand font-semibold">Membeli: ${escapeHtml(product)}</span>
        </div>
        <span class="text-xs font-bold text-amber-500">${stars}</span>
      </div>
      <p class="text-sm text-navy/75 leading-relaxed">“${escapeHtml(text)}”</p>
    `;
    reviewsList.prepend(article);
    reviewForm.reset();
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, function(m) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m];
  });
}
