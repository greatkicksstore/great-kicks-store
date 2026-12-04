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

// Modal logic for product inquiry
const orderModal = document.getElementById('order-modal');
const modalProductName = document.getElementById('modal-product-name');
const orderForm = document.getElementById('order-form');
const orderSuccess = document.getElementById('order-success');

function openOrderModal(productName) {
  if (!orderModal) return;
  modalProductName.textContent = productName;
  orderSuccess.classList.add('hidden');
  orderForm.classList.remove('hidden');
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
    orderForm.classList.add('hidden');
    orderSuccess.classList.remove('hidden');
  });
}
