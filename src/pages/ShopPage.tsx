import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';
import { useLiveProducts, useLiveCategories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { Product } from '../types/product';
import { ShopBySize } from '../components/ShopBySize';
import { availableProductSizes, normalizeSize } from '../lib/braSizing';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const products = useLiveProducts();
  const liveCategories = useLiveCategories();

  const selectedCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';
  const selectedSize = normalizeSize(searchParams.get('size') || '');
  const [selectedWire, setSelectedWire] = useState('all');
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const setFilter = (name: 'category' | 'search' | 'size', value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next);
  };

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

  const categoryName = categories.find((category) => category.id === selectedCategory)?.label;
  const heading = selectedCategory === 'all' ? 'Bras & Essentials' : categoryName || 'Bras & Essentials';
  const catalogPriceLimit = Math.max(900, Math.ceil(Math.max(...products.map((product) => product.price)) / 100) * 100);
  const categoryProducts = useMemo(() => products.filter((product) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'under-1000') return product.price < 1000;
    return product.category === selectedCategory;
  }), [products, selectedCategory]);
  const sizes = useMemo(() => categoryProducts.flatMap(availableProductSizes), [categoryProducts]);

  const filteredProducts = useMemo(() => {
    return categoryProducts.filter((product) => {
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
        if (!availableProductSizes(product).includes(selectedSize)) return false;
      }

      // Wire filter
      if (selectedWire !== 'all' && product.underwire !== selectedWire) {
        return false;
      }

      if (maxPrice !== null && product.price > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [categoryProducts, searchQuery, selectedSize, selectedWire, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSelectedWire('all');
    setMaxPrice(null);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 py-8 sm:px-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link to="/" className="hover:text-crimson transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-ink font-medium">Shop Lingerie & Bras</span>
      </div>

      {/* Header Banner */}
      <div className="border-b border-crimson/10 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">{heading}</h1>
          {selectedSize && <p className="mt-2 text-sm text-muted">Available styles in size {selectedSize}</p>}
        </div>

        {/* Top Controls: Mobile Filter Button & Sort */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            aria-expanded={mobileFilterOpen}
            className="md:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-crimson/20 text-xs font-semibold uppercase tracking-wider text-crimson"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-muted">
            <span>Sort By:</span>
            <select
              aria-label="Sort by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-crimson/15 rounded-xl px-3 py-2 text-xs font-medium text-ink focus:outline-none focus:border-crimson"
            >
              <option value="featured">Featured / Best Fits</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <ShopBySize sizes={sizes} selectedSize={selectedSize} onSelect={(size) => setFilter('size', size)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Filter Section (Desktop) */}
        <aside className={`md:col-span-3 space-y-6 ${mobileFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="bg-white p-6 rounded-2xl border border-crimson/10 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-crimson/10 pb-3">
              <div className="flex items-center gap-2 font-serif text-base font-semibold text-ink">
                <Filter className="w-4 h-4 text-crimson" />
                <span>Refine by Fit</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[11px] text-rose hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted font-semibold mb-2.5">
                Category
              </label>
              <div className="space-y-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setFilter('category', cat.id === 'all' ? '' : cat.id)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      selectedCategory === cat.id
                        ? 'bg-crimson text-white'
                        : 'text-ink hover:bg-cream'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {selectedCategory === cat.id && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Underwire Type */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted font-semibold mb-2.5">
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
                        ? 'bg-crimson text-white'
                        : 'bg-cream border border-crimson/10 text-ink hover:border-crimson'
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
                <span className="uppercase tracking-wider text-muted font-semibold">
                  Price Limit
                </span>
                <span className="font-serif font-bold text-crimson tabular-nums">
                  {maxPrice === null ? 'Any price' : `Up to Rs. ${maxPrice.toLocaleString()}`}
                </span>
              </div>
              <input
                type="range"
                min="800"
                max={catalogPriceLimit}
                step="100"
                value={maxPrice ?? catalogPriceLimit}
                aria-label="Price limit"
                onChange={(e) => setMaxPrice(Number(e.target.value) === catalogPriceLimit ? null : Number(e.target.value))}
                className="w-full accent-crimson cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted mt-1 font-mono">
                <span>Rs. 800</span>
                <span>Rs. {catalogPriceLimit.toLocaleString()}</span>
              </div>
            </div>

            {/* Discreet Packaging Guarantee Reminder */}
            <div className="p-3.5 rounded-xl bg-cream border border-crimson/10 text-xs text-muted leading-relaxed">
              <strong className="text-crimson block font-medium mb-1">
                Discreet Delivery Nationwide
              </strong>
              Shipped inside plain cardboard boxes. Cash on Delivery supported with TCS, Leopards & Call Courier.
            </div>
          </div>
        </aside>

        {/* Right Product Grid */}
        <section aria-label="Matching products" className="md:col-span-9 space-y-6">
          {/* Active Filter Indicators */}
          {(selectedCategory !== 'all' || selectedSize || searchQuery || selectedWire !== 'all') && (
            <div className="flex flex-wrap items-center gap-2 p-3 bg-white rounded-xl border border-crimson/10 text-xs">
              <span className="text-muted">Active Filters:</span>
              {selectedCategory !== 'all' && (
                <span className="bg-cream border border-crimson/20 px-2.5 py-0.5 rounded-full text-crimson flex items-center gap-1">
                  Category: {categories.find((c) => c.id === selectedCategory)?.label}
                  <button onClick={() => setFilter('category', '')} className="font-bold">×</button>
                </span>
              )}
              {selectedSize && (
                <span className="bg-cream border border-crimson/20 px-2.5 py-0.5 rounded-full text-crimson flex items-center gap-1">
                  Size: {selectedSize}
                  <button onClick={() => setFilter('size', '')} className="font-bold">×</button>
                </span>
              )}
              {searchQuery && (
                <span className="bg-cream border border-crimson/20 px-2.5 py-0.5 rounded-full text-crimson flex items-center gap-1">
                  Search: "{searchQuery}"
                  <button onClick={() => setFilter('search', '')} className="font-bold">×</button>
                </span>
              )}
              {selectedWire !== 'all' && (
                <span className="bg-cream border border-crimson/20 px-2.5 py-0.5 rounded-full text-crimson flex items-center gap-1">
                  Wire: {selectedWire}
                  <button onClick={() => setSelectedWire('all')} className="font-bold">×</button>
                </span>
              )}
              <button
                onClick={handleResetFilters}
                className="text-rose underline hover:text-crimson ml-auto font-medium"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Result Count */}
          <div role="status" className="text-sm text-muted flex justify-between items-center">
            <span>Showing <strong className="text-ink">{filteredProducts.length}</strong> styles</span>
          </div>

          {/* Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-crimson/10 p-8">
              <h3 className="font-serif text-2xl font-medium text-ink mb-2">
                No matching styles
              </h3>
              <p className="text-xs text-muted max-w-sm mx-auto mb-6">
                Try choosing a different size or clearing your filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-full bg-crimson text-white text-xs font-semibold uppercase tracking-wider hover:bg-rose transition-colors"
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
                  preferredSize={selectedSize}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        preferredSize={selectedSize}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
