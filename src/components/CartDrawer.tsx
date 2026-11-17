import React from 'react';
import { X, Trash2, ShoppingBag, ShieldCheck, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    remainingForFreeShipping,
    openCheckout,
  } = useCart();

  if (!isOpen) return null;

  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFF8F8] shadow-2xl flex flex-col border-l border-[#6B011B]/15">
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#6B011B]/10 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#6B011B]" />
              <h2 className="font-serif text-xl font-semibold text-[#201A1C]">
                Your Shopping Bag
              </h2>
              <span className="text-xs font-sans text-[#7A6366]">({items.length} items)</span>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 rounded-full hover:bg-[#FFF8F8] text-[#7A6366] hover:text-[#201A1C] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter across Pakistan */}
          <div className="bg-[#6B011B]/5 px-6 py-3 border-b border-[#6B011B]/10">
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <span className="flex items-center gap-1.5 text-[#6B011B]">
                <Truck className="w-4 h-4 text-[#C89B58]" />
                {remainingForFreeShipping > 0
                  ? `Add Rs. ${remainingForFreeShipping.toLocaleString()} for Free Delivery`
                  : 'You unlocked Free Express Shipping!'}
              </span>
              <span className="text-[#7A6366] font-mono">{progressPercent}%</span>
            </div>
            <div className="w-full bg-[#6B011B]/15 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#8B1E2F] to-[#C89B58] h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#6B011B]/10">
            {items.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#6B011B]/10 flex items-center justify-center text-[#6B011B]">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#201A1C] mb-2">
                  Your bag is currently empty
                </h3>
                <p className="text-sm text-[#7A6366] mb-6 max-w-xs mx-auto">
                  Discover everyday comfort, seamless contours, and French lace crafted for modern Pakistani women.
                </p>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6B011B] text-white text-xs tracking-wider uppercase font-medium hover:bg-[#8B1E2F] transition-colors"
                >
                  Explore Collection &rarr;
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="py-4 flex gap-4">
                  {/* Clean white bg thumbnail */}
                  <div className="w-20 h-20 bg-white rounded-xl border border-[#6B011B]/10 overflow-hidden shrink-0 flex items-center justify-center p-1">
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
                        className="font-serif text-sm font-medium text-[#201A1C] hover:text-[#6B011B] truncate"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="text-[#7A6366] hover:text-red-600 transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-xs text-[#7A6366] mt-0.5 font-sans">
                      <span>Size: {item.size}</span>
                      <span className="mx-1.5">·</span>
                      <span>Color: {item.color}</span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#6B011B]/20 rounded-lg bg-white">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs text-[#7A6366] hover:text-[#201A1C]"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-medium tabular-nums text-[#201A1C]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs text-[#7A6366] hover:text-[#201A1C]"
                        >
                          +
                        </button>
                      </div>

                      <div className="font-serif font-medium text-[#6B011B] tabular-nums">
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
            <div className="border-t border-[#6B011B]/10 bg-white p-6 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#7A6366]">
                  <span>Subtotal</span>
                  <span className="font-serif tabular-nums text-[#201A1C]">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#7A6366]">
                  <span>Delivery across Pakistan</span>
                  <span className="tabular-nums">
                    {shippingFee === 0 ? (
                      <span className="text-[#0E5C3B] font-medium">FREE</span>
                    ) : (
                      `Rs. ${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="border-t border-[#6B011B]/10 pt-2 flex justify-between font-serif text-lg font-bold text-[#201A1C]">
                  <span>Total (Cash on Delivery)</span>
                  <span className="text-[#6B011B] tabular-nums">
                    Rs. {(subtotal + shippingFee).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Discreet Packaging Guarantee Reminder */}
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFF8F8] border border-[#6B011B]/10 text-[11px] text-[#7A6366]">
                <ShieldCheck className="w-4 h-4 text-[#6B011B] shrink-0" />
                <span>Orders are packed in 100% plain brown cardboard with no lingerie branding on outer label.</span>
              </div>

              <button
                onClick={openCheckout}
                className="w-full py-4 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#6B011B]/20 transition-all hover:-translate-y-0.5"
              >
                <span>Proceed to Cash on Delivery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
