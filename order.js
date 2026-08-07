const paymentAccounts = {
  kpay: { title: 'KBZPay Account Information', name: 'Wooly Love Handmade', phone: '09 755 009 394', account: 'KBZPay', note: 'Transfer the exact total amount, then enter your sender phone number and transaction ID below.' },
  wave: { title: 'Wave Pay Account Information', name: 'Wooly Love Handmade', phone: '09 755 009 394', account: 'Wave Pay', note: 'Transfer the exact total amount through Wave Pay and keep your transaction record.' },
  aya: { title: 'AYA Pay Account Information', name: 'Wooly Love Handmade', phone: '09 755 009 394', account: 'AYA Pay', note: 'Transfer the exact total amount through AYA Pay and submit your transaction details.' },
  cod: { title: 'Cash on Delivery', name: 'No advance transfer required', phone: 'Pay the delivery staff', account: 'Cash payment', note: 'Please prepare the exact amount when the order arrives. Additional delivery restrictions may apply outside the service area.' }
};

const productImages = {
  'Daisy Mini Bag': 'Daisy mini bag.png', 'Amigurumi Cat Keychain': 'Amigurumi Cat Keychain.jpg',
  'Woven Macrame Flower Bracelet': 'Woven Macrame Flower Bracelet.png', 'Daisy Pouch': 'Daisy pouch 1.png',
  'Flower Hair Clip': 'flower hair clip 2.jpg', 'Cozy Winter Scarf': 'cozy winter scraf.jpg',
  'Floral Crochet Hat': 'Floral Crochet Hat.jpg', 'Scrunchies': 'scrunchies 1.jpg',
  'Headbands': 'headbands.jpg', 'Teddy Bear': 'Teddy Bear.jpg', 'Ghostie Pot': 'Ghostie Pot.jpg',
  'Flower Drawstring Pouch': 'Flower Drawstring Pouch.jpg'
};

const params = new URLSearchParams(window.location.search);
const productName = params.get('product') || 'Daisy Mini Bag';
const unitPrice = Number(params.get('price')) || 25000;
const deliveryFee = 3000;
let quantity = 1;

const formatMMK = value => `${value.toLocaleString('en-US')} MMK`;
const quantityInput = document.getElementById('quantity');

function updateSummary() {
  quantity = Math.max(1, Math.min(10, Number(quantityInput.value) || 1));
  quantityInput.value = quantity;
  const subtotal = unitPrice * quantity;
  document.getElementById('subtotal').textContent = formatMMK(subtotal);
  document.getElementById('delivery-fee').textContent = formatMMK(deliveryFee);
  document.getElementById('total').textContent = formatMMK(subtotal + deliveryFee);
}

function updatePayment(method) {
  const info = paymentAccounts[method];
  document.querySelectorAll('.payment-option').forEach(option => option.classList.toggle('active', option.querySelector('input').value === method));
  document.getElementById('payment-details').innerHTML = `<h3>${info.title}</h3><div class="account-row"><span>Account Name</span><strong>${info.name}</strong></div><div class="account-row"><span>Phone / Payment</span><strong>${info.phone}</strong></div><div class="account-row"><span>Method</span><strong>${info.account}</strong></div><p class="payment-instruction"><i class="fa-solid fa-circle-info"></i> ${info.note}</p>`;
  const transferFields = document.getElementById('transfer-fields');
  const senderPhone = document.getElementById('sender-phone');
  const transactionId = document.getElementById('transaction-id');
  const isCod = method === 'cod';
  transferFields.classList.toggle('hidden', isCod);
  senderPhone.required = !isCod;
  transactionId.required = !isCod;
}

document.getElementById('product-name').textContent = productName;
document.getElementById('product-unit-price').textContent = `${formatMMK(unitPrice)} each`;
document.getElementById('product-image').src = productImages[productName] || 'Daisy mini bag.png';
document.getElementById('product-image').alt = productName;

document.getElementById('minus-btn').addEventListener('click', () => { quantityInput.value = Math.max(1, quantity - 1); updateSummary(); });
document.getElementById('plus-btn').addEventListener('click', () => { quantityInput.value = Math.min(10, quantity + 1); updateSummary(); });
quantityInput.addEventListener('input', updateSummary);
document.querySelectorAll('input[name="payment"]').forEach(input => input.addEventListener('change', event => updatePayment(event.target.value)));

document.getElementById('order-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!event.currentTarget.checkValidity()) { event.currentTarget.reportValidity(); return; }
  const modal = document.getElementById('success-modal');
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
});

document.getElementById('close-modal').addEventListener('click', () => { window.location.href = 'shop.html'; });
updatePayment('kpay');
updateSummary();
