import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShieldCheck, ArrowRight, Ruler, Check } from 'lucide-react';
import { Product } from '../types/product';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(
    (product?.availableSizes && product.availableSizes[0]) || '34B'
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    (product?.colors && product.colors[0]?.name) || 'Standard'
  );
  const [activeImageMode, setActiveImageMode] = useState<'white' | 'detail'>('white');
  const [addedToast, setAddedToast] = useState(false);

  if (!product) return null;

  const sisterSizes =
    (product?.sisterSizes && selectedSize && product.sisterSizes[selectedSize]) || [];

  const handleAdd = () => {
    addToCart(product, selectedSize, selectedColor);
    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
      onClose();
    }, 1200);
  };

  return (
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
          className="relative w-full max-w-3xl max-h-[90dvh] bg-[#FFF8F8] rounded-3xl shadow-2xl border border-[#6B011B]/15 overflow-y-auto overscroll-contain z-10 p-5 md:p-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/80 text-[#7A6366] hover:text-[#201A1C] hover:bg-white shadow-xs z-20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left: Interactive Image Switcher */}
            <div className="space-y-3">
              <div className="relative aspect-[4/3] bg-white rounded-2xl border border-[#6B011B]/10 overflow-hidden shadow-inner flex items-center justify-center p-4">
                <img
                  src={activeImageMode === 'white' ? product.whiteBgImage : product.hoverImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    activeImageMode === 'white' ? 'object-contain' : 'object-cover'
                  } transition-all duration-300`}
                />
              </div>

              {/* View Switchers */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveImageMode('white')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium transition-colors ${
                    activeImageMode === 'white'
                      ? 'bg-[#6B011B] text-white'
                      : 'bg-white border border-[#6B011B]/15 text-[#7A6366] hover:text-[#201A1C]'
                  }`}
                >
                  Studio White BG
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageMode('detail')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium transition-colors ${
                    activeImageMode === 'detail'
                      ? 'bg-[#6B011B] text-white'
                      : 'bg-white border border-[#6B011B]/15 text-[#7A6366] hover:text-[#201A1C]'
                  }`}
                >
                  Macro Detail
                </button>
              </div>
            </div>

            {/* Right: Product Details & Size Picker */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#7A6366]">
                <div className="flex text-[#D9A96B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span>{product.rating} ({product.reviewCount} reviews)</span>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#8B1E2F] font-semibold">
                  {product.categoryLabel}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#201A1C]">
                  {product.name}
                </h3>
                <p className="text-xs text-[#7A6366] line-clamp-2 mt-1">
                  {product.tagline}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl font-bold text-[#6B011B] tabular-nums">
                  Rs. {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-[#7A6366] line-through tabular-nums">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-medium text-[#7A6366]">
                    Select Size: <strong className="text-[#201A1C]">{selectedSize}</strong>
                  </span>
                  <Link
                    to="/size-guide"
                    onClick={onClose}
                    className="text-[#6B011B] text-[11px] underline inline-flex items-center gap-1"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Fit Guide</span>
                  </Link>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.availableSizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-colors ${
                        selectedSize === sz
                          ? 'bg-[#6B011B] text-white shadow-xs'
                          : 'bg-white border border-[#6B011B]/15 text-[#201A1C] hover:border-[#6B011B]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
                {sisterSizes.length > 0 && (
                  <span className="text-[10px] text-[#7A6366] block mt-1">
                    Sister sizes: <strong>{sisterSizes.join(' or ')}</strong>
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={handleAdd}
                  className="w-full py-3 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-md shadow-[#6B011B]/20 flex items-center justify-center gap-2"
                >
                  {addedToast ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <span>Add to Bag</span>
                  )}
                </button>

                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="w-full py-2.5 rounded-full border border-[#6B011B]/30 hover:bg-white text-[#6B011B] text-xs font-semibold uppercase tracking-wider text-center block transition-colors"
                >
                  View Full Product Details &rarr;
                </Link>
              </div>

              {/* Discreet badge */}
              <div className="flex items-center gap-2 text-[11px] text-[#7A6366] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0E5C3B] shrink-0" />
                <span>Discreet Plain Packaging & Cash on Delivery across Pakistan</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
