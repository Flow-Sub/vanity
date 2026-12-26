import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  preferredSize?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, preferredSize }) => {
  const [isHovered, setIsHovered] = useState(false);
  const productLink = `/product/${product.id}${preferredSize ? `?size=${encodeURIComponent(preferredSize)}` : ''}`;

  return (
    <div 
      className="group relative flex flex-col bg-white rounded-2xl border border-crimson/8 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-crimson/8 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Slot: Pure White BG default -> Smooth Crossfade to Detail on Hover */}
      <div className="relative">
        <Link
          to={productLink}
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
              <span className="text-[10px] tracking-wider uppercase font-semibold text-rose bg-cream px-2.5 py-1 rounded-sm shadow-sm border border-crimson/10">
                Bestseller
              </span>
            )}
            {product.underwire === 'Wireless' && (
              <span className="text-[10px] tracking-wider uppercase font-semibold text-[#0E5C3B] bg-emerald-50 px-2.5 py-1 rounded-sm shadow-sm border border-emerald-200">
                Wirefree
              </span>
            )}
          </div>

        </Link>

        <Link
          to={productLink}
          className="absolute inset-x-3 bottom-3 z-20 flex min-h-11 items-center justify-center rounded-xl bg-crimson px-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-rose"
          aria-label={`Choose options for ${product.name}`}
        >
          Choose options
        </Link>
      </div>

      {/* Product Content & Typography */}
      <div className="p-5 flex flex-col flex-1">
        {/* Clean unboxed metadata with subtle typographic separator */}
        <div className="flex items-center gap-2 text-xs text-muted mb-1.5 font-sans">
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true" className="text-gold">·</span>
          <span>{product.coverage}</span>
        </div>

        {/* Title */}
        <Link 
          to={productLink}
          className="font-serif text-lg font-medium text-ink hover:text-crimson transition-colors line-clamp-1 mb-1.5"
        >
          {product.name}
        </Link>

        {/* Short tagline */}
        <p className="text-xs text-muted line-clamp-1 mb-3">
          {product.tagline}
        </p>

        {/* Price & Rating Row */}
        <div className="mt-auto pt-3 border-t border-crimson/10 flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-serif text-lg font-bold text-crimson tabular-nums">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted line-through tabular-nums">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs text-muted">
            <Star className="w-3.5 h-3.5 fill-gold text-gold" />
            <span className="font-medium text-ink">{product.rating.toFixed(1)}</span>
            <span className="text-[11px] text-muted">({product.reviewCount})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
