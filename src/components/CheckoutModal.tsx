import { useId, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getLiveProduct, PAKISTAN_CITIES } from '../data/products';
import { availableProductSizes, colorsForSize, normalizeSize } from '../lib/braSizing';
import { formatPrice, PICKUP_ADDRESS, PICKUP_LABEL, whatsAppLink, whatsAppOrderLink } from '../lib/fulfillment';
import { AdminDataManager, type AdminOrder } from '../lib/supabase';
import { FulfillmentOptions } from './FulfillmentOptions';
import { PurchaseSheet } from './PurchaseSheet';
import { openTrackOrderModal } from './TrackOrderModal';

const fieldClass = 'mt-1 min-h-11 w-full rounded-xl border border-crimson/20 bg-white px-3 py-2 text-base font-normal text-ink focus:border-crimson focus:outline-none sm:text-sm';

export function CheckoutModal() {
  const { isCheckoutOpen } = useCart();
  return isCheckoutOpen ? <Checkout /> : null;
}

function Checkout() {
  const { closeCheckout, items, subtotal, shippingFee, fulfillment, clearCart } = useCart();
  const [details, setDetails] = useState({ fullName: '', phone: '', email: '', city: 'Karachi', address: '' });
  const [confirmed, setConfirmed] = useState<AdminOrder | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const attempt = useRef<{ signature: string; requestId: string } | null>(null);
  const submitting = useRef(false);
  const formId = useId();
  const pickup = fulfillment === 'pickup';
  const total = subtotal + shippingFee;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || items.length === 0) return;
    setError('');

    const name = details.fullName.trim();
    const phone = details.phone.trim();
    const address = pickup ? PICKUP_ADDRESS : details.address.trim();
    if (!name || !address || !/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) {
      setError('Enter your name, a valid mobile number, and any required delivery details.');
      return;
    }

    const quantities = new Map<string, number>();
    for (const item of items) {
      quantities.set(item.product.id, (quantities.get(item.product.id) ?? 0) + item.quantity);
    }
    const invalid = items.some(({ product, size, color }) => {
      const live = getLiveProduct(product.id);
      const normalized = normalizeSize(size);
      return !live || live.price !== product.price || !availableProductSizes(live).includes(normalized) ||
        !colorsForSize(live, normalized).some((option) => option.name === color) ||
        (quantities.get(product.id) ?? 0) > (live.stock ?? Infinity);
    });
    if (invalid) {
      setError('An item in your bag has changed. Review the size, colour or quantity before trying again.');
      return;
    }

    const city = pickup ? 'Karachi' : details.city;
    const lines = items.map(({ product, size, color, quantity }) => ({
      productId: product.id, productName: product.name, size: normalizeSize(size), color, quantity,
      price: product.price, image: product.whiteBgImage,
    }));
    const signature = JSON.stringify([name, phone, details.email, city, address, lines, total, fulfillment]);
    if (attempt.current?.signature !== signature) {
      attempt.current = { signature, requestId: crypto.randomUUID() };
    }
    const { requestId } = attempt.current;
    const now = new Date().toISOString();
    const order: AdminOrder = {
      id: 'ord-' + requestId,
      orderNumber: '',
      customerName: name,
      customerPhone: phone,
      customerEmail: details.email.trim(),
      city,
      address,
      discreetPackaging: true,
      paymentMethod: 'COD',
      paymentStatus: pickup ? 'Unpaid' : 'COD Pending',
      orderStatus: 'Processing',
      totalAmount: total,
      items: lines,
      notes: pickup ? 'Fulfilment: Free Karachi pickup' : 'Fulfilment: Ship to customer',
      courier: pickup ? null : city === 'Karachi' ? 'TCS' : city === 'Lahore' ? 'Trax' : 'Leopard',
      createdAt: now,
      updatedAt: now,
    };

    submitting.current = true;
    setIsSubmitting(true);
    try {
      setConfirmed(await AdminDataManager.addOrder(order, fulfillment, requestId));
      clearCart();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Checkout is unavailable. Try again or order on WhatsApp.');
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  const paidLabel = pickup ? 'Pay on pickup' : 'Pay on delivery';

  return (
    <PurchaseSheet title={confirmed ? 'Order placed' : 'Checkout'} onClose={() => {
      if (!submitting.current) closeCheckout();
    }} footer={confirmed ? (
      <>
        <button type="button" className="min-h-11 text-sm font-semibold text-crimson underline underline-offset-4" onClick={() => {
          closeCheckout();
          openTrackOrderModal(confirmed.orderNumber);
        }}>View order status</button>
        <button type="button" onClick={closeCheckout} className="min-h-12 rounded-full bg-crimson px-5 text-sm font-semibold text-white hover:bg-rose">Continue shopping</button>
      </>
    ) : (
      <div className="w-full space-y-2.5">
        {error && <p role="alert" className="rounded-lg bg-red-50 p-2.5 text-sm text-rose">{error}</p>}
        <div className="flex items-center justify-between gap-3">
          <div aria-live="polite">
            <span className="block text-xs text-muted">Order total</span>
            <strong className="font-serif text-xl text-crimson">{formatPrice(total)}</strong>
          </div>
          <button type="submit" form={formId} disabled={isSubmitting || items.length === 0} className="min-h-12 rounded-full bg-crimson px-6 text-sm font-semibold text-white hover:bg-rose disabled:opacity-45">
            {isSubmitting ? 'Placing order…' : 'Place order'}
          </button>
        </div>
        {items.length > 0 && (
          <a href={whatsAppOrderLink(items, fulfillment)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-emerald-800/25 px-4 text-sm font-semibold text-emerald-800 hover:bg-emerald-50">
            <MessageCircle aria-hidden="true" className="size-4" /> Order on WhatsApp
          </a>
        )}
      </div>
    )}>
      {confirmed ? (
        <div className="space-y-4 py-3">
          <CheckCircle2 aria-hidden="true" className="size-9 text-emerald-700" />
          <p className="text-sm">Thank you, {confirmed.customerName}. Your order <strong>#{confirmed.orderNumber}</strong> is being prepared.</p>
          <dl className="space-y-2 rounded-xl bg-cream p-4 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-muted">Delivery</dt><dd>{pickup ? PICKUP_LABEL : 'Ship to you'}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">City</dt><dd>{confirmed.city}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">Total</dt><dd className="font-semibold">{formatPrice(confirmed.totalAmount)}</dd></div>
          </dl>
          {pickup && (
            <a href={whatsAppLink('Hi Vanity! I’d like to arrange pickup for order #' + confirmed.orderNumber + '.')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 underline underline-offset-4">
              <MessageCircle aria-hidden="true" className="size-4" /> Arrange pickup on WhatsApp
            </a>
          )}
        </div>
      ) : (
        <form id={formId} onSubmit={handleSubmit} className="space-y-4">
          <fieldset disabled={isSubmitting} className="space-y-4">
            <FulfillmentOptions />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Full name
                <input type="text" autoComplete="name" required maxLength={120} className={fieldClass} value={details.fullName} onChange={(event) => setDetails({ ...details, fullName: event.target.value })} />
              </label>
              <label className="text-sm font-semibold">
                Mobile number
                <input type="tel" autoComplete="tel" required maxLength={24} placeholder="0300 1234567" className={fieldClass} value={details.phone} onChange={(event) => setDetails({ ...details, phone: event.target.value })} />
              </label>
              <label className="text-sm font-semibold">
                City
                {pickup ? (
                  <input readOnly value="Karachi" className={fieldClass + ' bg-cream'} />
                ) : (
                  <select required autoComplete="address-level2" className={fieldClass} value={details.city} onChange={(event) => setDetails({ ...details, city: event.target.value })}>
                    {PAKISTAN_CITIES.map(({ name }) => <option key={name} value={name}>{name}</option>)}
                  </select>
                )}
              </label>
              <label className="text-sm font-semibold">
                Email <span className="font-normal text-muted">(optional)</span>
                <input type="email" autoComplete="email" maxLength={254} className={fieldClass} value={details.email} onChange={(event) => setDetails({ ...details, email: event.target.value })} />
              </label>
            </div>
            {pickup ? (
              <p className="text-sm text-muted">Contact us after placing your order to arrange collection.</p>
            ) : (
              <label className="block text-sm font-semibold">
                Delivery address
                <textarea autoComplete="street-address" rows={2} required maxLength={600} placeholder="House or apartment, street and area" className={fieldClass} value={details.address} onChange={(event) => setDetails({ ...details, address: event.target.value })} />
              </label>
            )}
          </fieldset>
          <dl className="space-y-1.5 rounded-xl bg-cream px-3 py-2.5 text-sm">
            <div className="flex justify-between gap-2"><dt className="text-muted">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-muted">{pickup ? PICKUP_LABEL : 'Shipping'}</dt><dd>{shippingFee ? formatPrice(shippingFee) : 'Free'}</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-muted">Payment</dt><dd>{paidLabel}</dd></div>
          </dl>
        </form>
      )}
    </PurchaseSheet>
  );
}
