import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Trash2, ShoppingBag, ShieldCheck, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    changeQuantity,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    remainingForFreeShipping,
    openCheckout,
  } = useCart();

  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
      if (event.key !== 'Tab') return;
      const controls = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return createPortal(
    <div className="fixed inset-0 z-[70] overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="absolute inset-y-0 right-0 flex w-full sm:max-w-md">
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="cart-title" tabIndex={-1} className="h-[100dvh] w-full min-w-0 bg-cream shadow-2xl flex flex-col border-l border-crimson/15 outline-none">
          {/* Header */}
          <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-5 border-b border-crimson/10 flex items-center justify-between gap-2 bg-white">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-crimson" />
              <h2 id="cart-title" className="font-serif text-lg sm:text-xl font-semibold text-ink">
                Your Shopping Bag
              </h2>
              <span className="text-xs font-sans text-muted">({items.length} items)</span>
            </div>
            <button
              onClick={closeCart}
              className="min-h-11 min-w-11 shrink-0 grid place-items-center rounded-full hover:bg-cream text-muted hover:text-ink transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter across Pakistan */}
          <div className="shrink-0 bg-crimson/5 px-4 sm:px-6 py-3 border-b border-crimson/10">
            <div className="flex items-center justify-between gap-2 text-xs font-medium mb-1.5">
              <span className="flex items-center gap-1.5 text-crimson">
                <Truck className="w-4 h-4 text-gold" />
                {remainingForFreeShipping > 0
                  ? `Add Rs. ${remainingForFreeShipping.toLocaleString()} for Free Delivery`
                  : 'You unlocked Free Express Shipping!'}
              </span>
              <span className="text-muted font-mono">{progressPercent}%</span>
            </div>
            <div className="w-full bg-crimson/15 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-rose to-gold h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-2 sm:py-4 divide-y divide-crimson/10">
            {items.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-crimson/10 flex items-center justify-center text-crimson">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <h3 className="font-serif text-lg font-medium text-ink mb-2">
                  Your bag is currently empty
                </h3>
                <p className="text-sm text-muted mb-6 max-w-xs mx-auto">
                  Discover everyday comfort, seamless contours, and French lace crafted for modern Pakistani women.
                </p>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-crimson text-white text-xs tracking-wider uppercase font-medium hover:bg-rose transition-colors"
                >
                  Explore Collection &rarr;
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={`${item.product.id}-${item.size}-${item.color}`} className="py-4 flex gap-3 sm:gap-4">
                  {/* Clean white bg thumbnail */}
                  <div className="w-20 h-20 bg-white rounded-xl border border-crimson/10 overflow-hidden shrink-0 flex items-center justify-center p-1">
                    <img
                      src={item.product.whiteBgImage}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={closeCart}
                        className="font-serif text-sm font-medium text-ink hover:text-crimson break-words"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-muted hover:text-red-600 transition-colors p-1"
                        aria-label={`Remove ${item.product.name}, ${item.size}, ${item.color}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs text-muted mt-0.5 font-sans">
                      <span>Size: {item.size}</span>
                      <span className="mx-1.5">·</span>
                      <span>Color: {item.color}</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-crimson/20 rounded-lg bg-white">
                        <button
                          onClick={() => changeQuantity(item.product.id, item.size, item.color, -1)}
                          className="min-w-9 min-h-10 text-xs text-muted hover:text-ink"
                          aria-label={`Decrease quantity of ${item.product.name}, ${item.size}, ${item.color}`}
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-medium tabular-nums text-ink">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => changeQuantity(item.product.id, item.size, item.color, 1)}
                          className="min-w-9 min-h-10 text-xs text-muted hover:text-ink"
                          aria-label={`Increase quantity of ${item.product.name}, ${item.size}, ${item.color}`}
                        >
                          +
                        </button>
                      </div>

                      <div className="font-serif font-medium text-crimson tabular-nums">
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {items.length > 0 && (
            <div className="max-h-[50dvh] shrink-0 overflow-y-auto overscroll-contain border-t border-crimson/10 bg-white p-4 sm:p-6 space-y-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="font-serif tabular-nums text-ink">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Delivery across Pakistan</span>
                  <span className="tabular-nums">
                    {shippingFee === 0 ? (
                      <span className="text-[#0E5C3B] font-medium">FREE</span>
                    ) : (
                      `Rs. ${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="border-t border-crimson/10 pt-2 flex flex-wrap gap-2 justify-between font-serif text-base sm:text-lg font-bold text-ink">
                  <span>Total</span>
                  <span className="text-crimson tabular-nums">
                    Rs. {(subtotal + shippingFee).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Discreet Packaging Guarantee Reminder */}
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-cream border border-crimson/10 text-[11px] text-muted">
                <ShieldCheck className="w-4 h-4 text-crimson shrink-0" />
                <span>Orders are packed in 100% plain brown cardboard with no lingerie branding on outer label.</span>
              </div>

              <button
                onClick={openCheckout}
                className="w-full py-4 rounded-full bg-crimson hover:bg-rose text-white text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg shadow-crimson/20 transition-all hover:-translate-y-0.5"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={closeCart}
                className="min-h-11 w-full text-sm font-semibold text-crimson underline underline-offset-4"
              >
                Continue shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
