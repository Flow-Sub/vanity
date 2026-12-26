import { Store, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice, FREE_SHIPPING_THRESHOLD, PICKUP_LABEL, SHIPPING_FEE } from '../lib/fulfillment';

export function FulfillmentOptions() {
  const { fulfillment, setFulfillment } = useCart();

  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-sm font-semibold text-ink">Delivery</legend>
      <div className="grid grid-cols-2 gap-2.5">
        {([
          { value: 'shipping', title: 'Ship to you', caption: formatPrice(SHIPPING_FEE), Icon: Truck },
          { value: 'pickup', title: PICKUP_LABEL, caption: 'Free', Icon: Store },
        ] as const).map(({ value, title, caption, Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={fulfillment === value}
            onClick={() => setFulfillment(value)}
            className="flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-2xl border border-crimson/20 bg-white px-2 py-3 text-center text-ink hover:border-crimson/50 aria-pressed:border-ink aria-pressed:bg-cream/60 aria-pressed:ring-1 aria-pressed:ring-ink"
          >
            <Icon aria-hidden="true" className="size-5" />
            <span className="text-sm font-semibold leading-tight">{title}</span>
            <span className="text-xs text-muted">
              {caption}
              {value === 'shipping' && <span className="block">Free from {formatPrice(FREE_SHIPPING_THRESHOLD)}</span>}
            </span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}
