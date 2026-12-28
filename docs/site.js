// Paste the payment links between the quotes to open orders.
// While both are empty, the page says "Orders open soon."
const CARD_LINK = '';   // Stripe payment link, starts with https://buy.stripe.com/
const PAYPAL_LINK = ''; // PayPal payment link, starts with https://www.paypal.com/

const pay = document.getElementById('pay');
for (const [url, label, style] of [
  [CARD_LINK, 'Pay by card', 'btn'],
  [PAYPAL_LINK, 'Pay with PayPal', 'btn line'],
]) {
  if (!url.startsWith('https://')) continue;
  const a = document.createElement('a');
  a.href = url;
  a.textContent = label;
  a.className = style;
  pay.append(a);
}
if (pay.children.length) {
  pay.hidden = false;
  document.getElementById('soon').hidden = true;
  document.getElementById('heroOrder').textContent = 'Order yours';
}
