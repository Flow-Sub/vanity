import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Eye } from 'lucide-react';
import { Product } from '../types/product';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(product.availableSizes[0] || '34B');
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickSize, setShowQuickSize] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, product.colors[0]?.name);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1500);
  };

  return (
    <div 
      className="group relative flex flex-col bg-white rounded-2xl border border-[#6B011B]/8 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#6B011B]/8 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowQuickSize(false);
      }}
    >
      {/* Product Image Slot: Pure White BG default -> Smooth Crossfade to Detail on Hover */}
      <Link 
        to={`/product/${product.id}`}
        className="relative block w-full aspect-[4/3] bg-white overflow-hidden cursor-pointer"
      >
        {/* White BG Studio Shot (Default) */}
        <img
          src={product.whiteBgImage}
          alt={`${product.name} studio catalog view`}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-contain p-4 transition-all duration-700 ease-out ${
            isHovered ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        />

        {/* Hover Alternate / Detail Shot (Crossfade on Hover) */}
        <img
          src={product.hoverImage}
          alt={`${product.name} detail view`}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
            isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-110 pointer-events-none'
          }`}
        />

        {/* Quiet top badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 pointer-events-none">
          {product.bestSeller && (
            <span className="text-[10px] tracking-wider uppercase font-semibold text-[#8B1E2F] bg-[#FFF8F8] px-2.5 py-1 rounded-sm shadow-sm border border-[#6B011B]/10">
              Bestseller
            </span>
          )}
          {product.underwire === 'Wireless' && (
            <span className="text-[10px] tracking-wider uppercase font-semibold text-[#0E5C3B] bg-emerald-50 px-2.5 py-1 rounded-sm shadow-sm border border-emerald-200">
              Wirefree
            </span>
          )}
        </div>

        {/* Discreet COD tag on top right */}
        <div className="absolute top-3 right-3 z-10">
          <span className="text-[10px] tracking-widest uppercase font-medium text-[#7A6366] bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-sm">
            COD
          </span>
        </div>

        {/* Floating Quick Add bar on image hover */}
        <div 
          className={`absolute inset-x-3 bottom-3 z-20 transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-0 opacity-100 sm:translate-y-4 sm:opacity-0 sm:pointer-events-none sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100 sm:group-focus-within:pointer-events-auto'
          }`}
        >
          {showQuickSize ? (
            <div className="bg-white/95 backdrop-blur-md p-2.5 rounded-xl border border-[#6B011B]/15 shadow-lg">
              <div className="text-[10px] tracking-wider uppercase text-[#7A6366] mb-1.5 flex justify-between">
                <span>Select Size to Add:</span>
                <button 
                  onClick={(e) => { e.preventDefault(); setShowQuickSize(false); }}
                  className="text-[#6B011B] font-bold text-xs"
                >
                  ✕
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.availableSizes.slice(0, 6).map((sz) => (
                  <button
                    key={sz}
                    onClick={(e) => handleQuickAdd(e, sz)}
                    className="px-2 py-1 text-xs font-medium rounded border border-[#6B011B]/20 bg-white hover:bg-[#6B011B] hover:text-white transition-colors"
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setShowQuickSize(true);
                }}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-[11px] font-medium tracking-wider uppercase transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                {addedSuccess ? '✓ Added to Bag' : '+ Quick Add'}
              </button>
              {onQuickView && (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    onQuickView(product);
                  }}
                  className="p-2.5 rounded-xl bg-white/90 hover:bg-white text-[#201A1C] border border-[#6B011B]/10 shadow-md transition-colors"
                  title="Quick View"
                >
                  <Eye className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </Link>

      {/* Product Content & Typography */}
      <div className="p-5 flex flex-col flex-1">
        {/* Clean unboxed metadata with subtle typographic separator */}
        <div className="flex items-center gap-2 text-xs text-[#7A6366] mb-1.5 font-sans">
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true" className="text-[#C89B58]">·</span>
          <span>{product.coverage}</span>
        </div>

        {/* Title */}
        <Link 
          to={`/product/${product.id}`}
          className="font-serif text-lg font-medium text-[#201A1C] hover:text-[#6B011B] transition-colors line-clamp-1 mb-1.5"
        >
          {product.name}
        </Link>

        {/* Short tagline */}
        <p className="text-xs text-[#7A6366] line-clamp-1 mb-3">
          {product.tagline}
        </p>

        {/* Price & Rating Row */}
        <div className="mt-auto pt-3 border-t border-[#6B011B]/10 flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-serif text-lg font-bold text-[#6B011B] tabular-nums">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#7A6366] line-through tabular-nums">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs text-[#7A6366]">
            <Star className="w-3.5 h-3.5 fill-[#D9A96B] text-[#D9A96B]" />
            <span className="font-medium text-[#201A1C]">{product.rating.toFixed(1)}</span>
            <span className="text-[11px] text-[#7A6366]">({product.reviewCount})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
