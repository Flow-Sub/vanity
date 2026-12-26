import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { Product } from '../types/product';
import { ProductPurchase } from './ProductPurchase';
import { ProductGallery } from './ProductGallery';
import { Link } from 'react-router-dom';
import { getLiveProduct } from '../data/products';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  preferredSize?: string;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose, preferredSize }) => (
  product && <QuickView key={product.id} product={getLiveProduct(product.id) ?? product} onClose={onClose} preferredSize={preferredSize} />
);

function QuickView({ product, onClose, preferredSize }: Omit<QuickViewModalProps, 'product'> & { product: Product }) {
  const productLink = `/product/${product.id}${preferredSize ? `?size=${encodeURIComponent(preferredSize)}` : ''}`;
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButton.current?.focus();
    return () => {
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          onKeyDown={(event) => {
            if (event.key === 'Escape') onClose();
            if (event.key !== 'Tab') return;
            const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not(:disabled), a[href], input:not(:disabled), summary',
            )).filter((control) => control.getClientRects().length);
            const first = controls[0];
            const last = controls[controls.length - 1];
            const next = event.shiftKey ? last : first;
            if (next && document.activeElement === (event.shiftKey ? first : last)) {
              event.preventDefault();
              next.focus();
            }
          }}
          className="relative w-full max-w-3xl max-h-[90dvh] bg-cream rounded-3xl shadow-2xl border border-crimson/15 overflow-y-auto overscroll-contain z-10 p-5 md:p-8"
        >
          {/* Close button */}
          <button
            ref={closeButton}
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/80 text-muted hover:text-ink hover:bg-white shadow-xs z-20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <ProductGallery product={product} compact />

            {/* Right: Product Details & Size Picker */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span>{product.rating} ({product.reviewCount} reviews)</span>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-rose font-semibold">
                  {product.categoryLabel}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {product.name}
                </h3>
                <p className="text-xs text-muted line-clamp-2 mt-1">
                  {product.tagline}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl font-bold text-crimson tabular-nums">
                  Rs. {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-muted line-through tabular-nums">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <ProductPurchase product={product} preferredSize={preferredSize} onViewBag={onClose} />

              <Link to={productLink} onClick={onClose} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-crimson underline underline-offset-4">
                View full product details
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>

              {/* Discreet badge */}
              <div className="flex items-center gap-2 text-[11px] text-muted pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0E5C3B] shrink-0" />
                <span>Discreet plain packaging</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body,
  );
}
