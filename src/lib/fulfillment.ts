import type { CartItem } from '../types/product';

export type Fulfillment = 'shipping' | 'pickup';

export const SHIPPING_FEE = 200;
export const FREE_SHIPPING_THRESHOLD = 3000;
export const PICKUP_LABEL = 'Pick up in Karachi';
export const PICKUP_ADDRESS = 'Karachi pickup (details to be arranged)';
const WHATSAPP_NUMBER = '923008264890';

export const formatPrice = (amount: number) => `Rs. ${amount.toLocaleString('en-PK')}`;

export function fulfillmentFee(fulfillment: Fulfillment, subtotal: number) {
  return fulfillment === 'shipping' && subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? SHIPPING_FEE : 0;
}

export function whatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function whatsAppOrderLink(items: CartItem[], fulfillment: Fulfillment) {
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const fee = fulfillmentFee(fulfillment, subtotal);

  return whatsAppLink([
    'Hi Vanity! I’d like to place an order.',
    '',
    ...items.map(({ product, size, color, quantity }) =>
      `• ${quantity} × ${product.name} — ${size}, ${color} (${formatPrice(product.price * quantity)})`,
    ),
    '',
    `Fulfilment: ${fulfillment === 'pickup' ? PICKUP_LABEL : 'Ship to me'}`,
    `Delivery fee: ${fee ? formatPrice(fee) : 'Free'}`,
    `Total: ${formatPrice(subtotal + fee)}`,
    fulfillment === 'pickup' ? 'Please share the pickup details.' : 'Please confirm availability and shipping details.',
  ].join('\n'));
}
