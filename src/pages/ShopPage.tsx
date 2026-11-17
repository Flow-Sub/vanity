import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, RotateCcw, Search, Check } from 'lucide-react';
import { useLiveProducts, useLiveCategories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { BraCategory, Product } from '../types/product';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const products = useLiveProducts();
  const liveCategories = useLiveCategories();

  // Query param states
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialSize = searchParams.get('size') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedSize, setSelectedSize] = useState<string>(initialSize);
  const [selectedWire, setSelectedWire] = useState<string>('all');
  const [selectedPadding, setSelectedPadding] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(3500);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Sync state if URL query params change
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);

    const s = searchParams.get('search');
    if (s !== null) setSearchQuery(s);

    const sz = searchParams.get('size');
    if (sz) setSelectedSize(sz);
  }, [searchParams]);

  const categories = useMemo(() => {
    const list = [{ id: 'all', label: 'All Bras' }];
    liveCategories.forEach((cat) => {
      list.push({ id: cat.slug, label: cat.name });
    });
    // Ensure standard categories exist if not in liveCategories
    const standard = [
      { id: 'padded-tshirt', label: 'Padded & T-Shirt' },
      { id: 'daily-comfort', label: 'Daily Comfort' },
      { id: 'fancy-lace', label: 'Fancy & Lace' },
      { id: 'full-support', label: 'Full Support' },
      { id: 'strapless', label: 'Strapless & Multiway' },
    ];
    standard.forEach((st) => {
      if (!list.some((l) => l.id === st.id)) {
        list.push(st);
      }
    });
    list.push({ id: 'under-1000', label: 'Under Rs. 1000' });
    return list;
  }, [liveCategories]);

  const allSizes = ['30B', '32B', '32C', '34B', '34C', '34D', '36B', '36C', '36D', '38B', '38C', '38D', '40B', '40C', '40D', '42B'];

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'under-1000') {
          if (product.price >= 1000) return false;
        } else if (product.category !== selectedCategory) {
          return false;
        }
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesCategory = product.categoryLabel.toLowerCase().includes(query);
        const matchesFabric = product.fabric.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCategory && !matchesFabric) return false;
      }

      // Size filter
      if (selectedSize) {
        if (!product.availableSizes.includes(selectedSize)) return false;
      }

      // Wire filter
      if (selectedWire !== 'all' && product.underwire !== selectedWire) {
        return false;
      }

      // Padding filter
      if (selectedPadding !== 'all' && product.padding !== selectedPadding) {
        return false;
      }

      // Max price
      if (product.price > maxPrice) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [products, selectedCategory, searchQuery, selectedSize, selectedWire, selectedPadding, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedSize('');
    setSelectedWire('all');
    setSelectedPadding('all');
    setMaxPrice(3000);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-[#7A6366] mb-6">
        <Link to="/" className="hover:text-[#6B011B] transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-[#201A1C] font-medium">Shop Lingerie & Bras</span>
      </div>

      {/* Header Banner */}
      <div className="border-b border-[#6B011B]/10 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
            The Complete Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#201A1C] mt-1">
            Bras & Essentials <em className="text-[#8B1E2F] italic">in Pakistan</em>
          </h1>
          <p className="text-xs text-[#7A6366] mt-1">
            Every product shot on clean white background. Hover over any bra to inspect intricate weave and angles.
          </p>
        </div>

        {/* Top Controls: Mobile Filter Button & Sort */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#6B011B]/20 text-xs font-semibold uppercase tracking-wider text-[#6B011B]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#7A6366]">
            <span>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#6B011B]/15 rounded-xl px-3 py-2 text-xs font-medium text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
            >
              <option value="featured">Featured / Best Fits</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Filter Section (Desktop) */}
        <aside className={`md:col-span-3 space-y-6 ${mobileFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white p-6 rounded-2xl border border-[#6B011B]/10 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-[#6B011B]/10 pb-3">
              <div className="flex items-center gap-2 font-serif text-base font-semibold text-[#201A1C]">
                <Filter className="w-4 h-4 text-[#6B011B]" />
                <span>Refine by Fit</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[11px] text-[#8B1E2F] hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#7A6366] font-semibold mb-2.5">
                Category
              </label>
              <div className="space-y-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      selectedCategory === cat.id
                        ? 'bg-[#6B011B] text-white'
                        : 'text-[#201A1C] hover:bg-[#FFF8F8]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {selectedCategory === cat.id && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <div className="flex justify-between items-center mb-2.5">
                <label className="text-xs uppercase tracking-wider text-[#7A6366] font-semibold">
                  Bra Size
                </label>
                {selectedSize && (
                  <button
                    onClick={() => setSelectedSize('')}
                    className="text-[10px] text-[#8B1E2F] hover:underline"
                  >
                    Clear ({selectedSize})
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {allSizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(selectedSize === sz ? '' : sz)}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                      selectedSize === sz
                        ? 'bg-[#D9A96B] text-[#201A1C] font-bold shadow-xs'
                        : 'bg-[#FFF8F8] border border-[#6B011B]/15 text-[#201A1C] hover:border-[#6B011B]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Underwire Type */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#7A6366] font-semibold mb-2.5">
                Underwire Construction
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'Wired', label: 'Wired' },
                  { id: 'Wireless', label: 'Wirefree' },
                ].map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setSelectedWire(w.id)}
                    className={`py-1.5 text-xs rounded-lg font-medium transition-colors text-center ${
                      selectedWire === w.id
                        ? 'bg-[#6B011B] text-white'
                        : 'bg-[#FFF8F8] border border-[#6B011B]/10 text-[#201A1C] hover:border-[#6B011B]'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price Range Slider */}
            <div>
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="uppercase tracking-wider text-[#7A6366] font-semibold">
                  Price Limit
                </span>
                <span className="font-serif font-bold text-[#6B011B] tabular-nums">
                  Up to Rs. {maxPrice.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="800"
                max="3000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#6B011B] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#7A6366] mt-1 font-mono">
                <span>Rs. 800</span>
                <span>Rs. 3,000</span>
              </div>
            </div>

            {/* Discreet Packaging Guarantee Reminder */}
            <div className="p-3.5 rounded-xl bg-[#FFF8F8] border border-[#6B011B]/10 text-xs text-[#7A6366] leading-relaxed">
              <strong className="text-[#6B011B] block font-medium mb-1">
                Discreet Delivery Nationwide
              </strong>
              Shipped inside plain cardboard boxes. Cash on Delivery supported with TCS, Leopards & Call Courier.
            </div>
          </div>
        </aside>

        {/* Right Product Grid */}
        <main className="md:col-span-9 space-y-6">
          {/* Active Filter Indicators */}
          {(selectedCategory !== 'all' || selectedSize || searchQuery || selectedWire !== 'all') && (
            <div className="flex flex-wrap items-center gap-2 p-3 bg-white rounded-xl border border-[#6B011B]/10 text-xs">
              <span className="text-[#7A6366]">Active Filters:</span>
              {selectedCategory !== 'all' && (
                <span className="bg-[#FFF8F8] border border-[#6B011B]/20 px-2.5 py-0.5 rounded-full text-[#6B011B] flex items-center gap-1">
                  Category: {categories.find((c) => c.id === selectedCategory)?.label}
                  <button onClick={() => setSelectedCategory('all')} className="font-bold">×</button>
                </span>
              )}
              {selectedSize && (
                <span className="bg-[#FFF8F8] border border-[#6B011B]/20 px-2.5 py-0.5 rounded-full text-[#6B011B] flex items-center gap-1">
                  Size: {selectedSize}
                  <button onClick={() => setSelectedSize('')} className="font-bold">×</button>
                </span>
              )}
              {searchQuery && (
                <span className="bg-[#FFF8F8] border border-[#6B011B]/20 px-2.5 py-0.5 rounded-full text-[#6B011B] flex items-center gap-1">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="font-bold">×</button>
                </span>
              )}
              {selectedWire !== 'all' && (
                <span className="bg-[#FFF8F8] border border-[#6B011B]/20 px-2.5 py-0.5 rounded-full text-[#6B011B] flex items-center gap-1">
                  Wire: {selectedWire}
                  <button onClick={() => setSelectedWire('all')} className="font-bold">×</button>
                </span>
              )}
              <button
                onClick={handleResetFilters}
                className="text-[#8B1E2F] underline hover:text-[#6B011B] ml-auto font-medium"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Result Count */}
          <div className="text-xs text-[#7A6366] flex justify-between items-center">
            <span>Showing <strong className="text-[#201A1C]">{filteredProducts.length}</strong> styles</span>
            <span className="hidden sm:inline">100% Cash on Delivery Eligible</span>
          </div>

          {/* Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-[#6B011B]/10 p-8">
              <h3 className="font-serif text-2xl font-medium text-[#201A1C] mb-2">
                No styles matched your specific filters
              </h3>
              <p className="text-xs text-[#7A6366] max-w-sm mx-auto mb-6">
                Try widening your search, resetting the size or price slider, or contact our sizing consultant on WhatsApp for custom recommendations.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-full bg-[#6B011B] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#8B1E2F] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
