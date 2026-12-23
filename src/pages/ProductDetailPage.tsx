import React, { useState } from 'react';
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Star, ShieldCheck, Truck, RotateCcw, ArrowLeft, Check, Heart } from 'lucide-react';
import { getLiveProduct, useLiveProducts, PAKISTAN_CITIES } from '../data/products';
import { ProductPurchase } from '../components/ProductPurchase';
import type { Product } from '../types/product';
import { ProductCard } from '../components/ProductCard';
import { InteractiveComparisonSlider } from '../components/InteractiveComparisonSlider';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const liveProducts = useLiveProducts();
  const product = id ? getLiveProduct(id) : undefined;
  const preferredSize = searchParams.get('size') || '';
  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 text-center">
        <h1 className="mb-3 text-3xl text-ink">Style unavailable</h1>
        <Link to="/shop" className="text-crimson underline">Browse the collection</Link>
      </div>
    );
  }
  return <ProductDetails key={`${product.id}:${preferredSize}`} product={product} products={liveProducts} preferredSize={preferredSize} />;
};

function ProductDetails({ product, products, preferredSize }: { product: Product; products: Product[]; preferredSize: string }) {
  const navigate = useNavigate();
  const shopLink = preferredSize ? `/shop?size=${encodeURIComponent(preferredSize)}` : '/shop';
  const [selectedImageMode, setSelectedImageMode] = useState<'white' | 'detail'>('white');
  const [useSlider, setUseSlider] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Karachi');
  const [activeTab, setActiveTab] = useState<'fabric' | 'delivery' | 'sister'>('fabric');

  const cityInfo = PAKISTAN_CITIES.find((c) => c.name === selectedCity) || PAKISTAN_CITIES[0];
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8">
      {/* Back button & Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 hover:text-crimson transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
        <span>/</span>
        <Link to={shopLink} className="hover:text-crimson transition-colors">
          Shop
        </Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-crimson transition-colors">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-ink font-medium truncate">{product.name}</span>
      </div>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        {/* Gallery Column (Sticky left) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap gap-2 items-center justify-between text-xs">
            <span className="text-muted font-medium">Visual Mode:</span>
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-crimson/15 shadow-xs">
              <button
                onClick={() => setUseSlider(false)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  !useSlider ? 'bg-crimson text-white' : 'text-muted hover:text-ink'
                }`}
              >
                Gallery Cut
              </button>
              <button
                onClick={() => setUseSlider(true)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  useSlider ? 'bg-crimson text-white' : 'text-muted hover:text-ink'
                }`}
              >
                Split Compare Slider
              </button>
            </div>
          </div>

          {useSlider ? (
            <InteractiveComparisonSlider
              whiteBgImage={product.whiteBgImage}
              detailImage={product.hoverImage}
              productName={product.name}
            />
          ) : (
            <>
              {/* Main Visual Display */}
              <div className="relative aspect-[4/3] bg-white rounded-3xl border border-crimson/15 overflow-hidden shadow-sm flex items-center justify-center p-6 group">
                <img
                  src={selectedImageMode === 'white' ? product.whiteBgImage : product.hoverImage}
                  alt={`${product.name} view`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    selectedImageMode === 'white' ? 'object-contain' : 'object-cover'
                  } transition-all duration-500`}
                />

                {/* Quick Badge */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-rose bg-cream px-3 py-1 rounded-sm border border-crimson/10">
                    {product.categoryLabel}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0E5C3B] bg-emerald-50 px-3 py-1 rounded-sm border border-emerald-200">
                    100% Discreet Packaging
                  </span>
                </div>
              </div>

              {/* Interactive Dual View Thumbnails */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <button
                  onClick={() => setSelectedImageMode('white')}
                  className={`p-3 rounded-2xl bg-white border text-left transition-all flex items-center gap-3 ${
                    selectedImageMode === 'white'
                      ? 'border-crimson ring-2 ring-crimson/20 shadow-sm'
                      : 'border-crimson/10 hover:border-crimson/30'
                  }`}
                >
                  <div className="w-14 h-14 bg-white rounded-lg overflow-hidden shrink-0 border border-gray-100 p-1">
                    <img
                      src={product.whiteBgImage}
                      alt="Studio White Background"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-ink">Studio Cut</span>
                    <span className="text-[11px] text-muted">Isolated white background</span>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedImageMode('detail')}
                  className={`p-3 rounded-2xl bg-white border text-left transition-all flex items-center gap-3 ${
                    selectedImageMode === 'detail'
                      ? 'border-crimson ring-2 ring-crimson/20 shadow-sm'
                      : 'border-crimson/10 hover:border-crimson/30'
                  }`}
                >
                  <div className="w-14 h-14 bg-white rounded-lg overflow-hidden shrink-0 border border-gray-100">
                    <img
                      src={product.hoverImage}
                      alt="Detail Macro View"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-ink">Macro & Detail</span>
                    <span className="text-[11px] text-muted">Weave, clasps & angles</span>
                  </div>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Purchase Module Column (Sticky right) */}
        <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-crimson/15 shadow-sm space-y-6">
          {/* Rating & reviews */}
          <div className="flex items-center gap-2 text-xs text-muted">
            <div className="flex items-center text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="font-semibold text-ink">{product.rating}</span>
            <span>·</span>
            <span>{product.reviewCount} verified Pakistani muses</span>
          </div>

          {/* Title & Tagline */}
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
              {product.name}
            </h1>
            <p className="text-xs text-muted mt-1.5 leading-relaxed">
              {product.tagline}
            </p>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-crimson/10">
            <span className="font-serif text-3xl font-bold text-crimson tabular-nums">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted line-through tabular-nums">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-[11px] text-[#0E5C3B] font-medium bg-emerald-50 px-2 py-0.5 rounded-sm">
              Save Rs. {(product.originalPrice ? product.originalPrice - product.price : 0).toLocaleString()}
            </span>
          </div>

          <ProductPurchase product={product} preferredSize={preferredSize} />

          {/* Pakistan City Delivery Time Calculator */}
          <div className="pt-4 border-t border-crimson/10 space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted flex items-center gap-1.5 font-medium">
                <Truck className="w-3.5 h-3.5 text-crimson" />
                Check Delivery to:
              </span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-cream border border-crimson/15 rounded-lg px-2.5 py-1 text-xs text-ink focus:outline-none focus:border-crimson"
              >
                {PAKISTAN_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="p-2.5 rounded-xl bg-cream text-xs text-ink flex justify-between items-center">
              <span>Estimated Delivery in {cityInfo.name}:</span>
              <strong className="text-crimson">{cityInfo.transitDays} via Express COD</strong>
            </div>
          </div>

          {/* Discreet Reassurance Strip */}
          <div className="flex items-center gap-2.5 text-xs text-muted pt-2">
            <ShieldCheck className="w-4 h-4 text-[#0E5C3B] shrink-0" />
            <span>Shipped in unbranded plain brown cardboard with no lingerie labels.</span>
          </div>
        </div>
      </div>

      {/* Tabs: Description, Fabric & Care, Discreet Shipping Policy */}
      <div className="bg-white rounded-3xl p-8 border border-crimson/10 shadow-sm mb-20 space-y-6">
        <div className="flex flex-wrap border-b border-crimson/10 gap-x-4 sm:gap-x-8 gap-y-2">
          {[
            { id: 'fabric', label: 'Description & Fabric' },
            { id: 'delivery', label: 'Pakistani Shipping & Returns' },
            { id: 'sister', label: 'How It Fits' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 text-sm font-semibold transition-colors border-b-2 -mb-[2px] ${
                activeTab === tab.id
                  ? 'border-crimson text-crimson'
                  : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'fabric' && (
          <div className="space-y-4 text-sm text-muted leading-relaxed max-w-3xl">
            <p>{product.description}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100 text-xs">
              <div>
                <span className="text-ink font-semibold block">Fabric Blend:</span>
                <span>{product.fabric}</span>
              </div>
              <div>
                <span className="text-ink font-semibold block">Coverage:</span>
                <span>{product.coverage}</span>
              </div>
              <div>
                <span className="text-ink font-semibold block">Padding:</span>
                <span>{product.padding}</span>
              </div>
              <div>
                <span className="text-ink font-semibold block">Underwire:</span>
                <span>{product.underwire}</span>
              </div>
              <div>
                <span className="text-ink font-semibold block">Washing Instructions:</span>
                <span>Hand wash in cold water with mild detergent. Line dry in shade.</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'delivery' && (
          <div className="space-y-3 text-sm text-muted leading-relaxed max-w-3xl">
            <h4 className="font-serif font-semibold text-ink text-base">
              Discreet Shipping Guaranteed Across All Pakistani Cities
            </h4>
            <p>
              We respect your privacy completely. Every order from Vanity.pk is packed in an opaque, unbranded plain cardboard box with tamper-evident tape. The delivery bill mentions "Apparel / Textiles" and contains zero references to bras or lingerie.
            </p>
            <p>
              <strong>14-Day Free Exchange:</strong> If the bra cup or band feels too tight or too loose, request an exchange on WhatsApp. We arrange a reverse pickup from your home with no extra hassle.
            </p>
          </div>
        )}

        {activeTab === 'sister' && (
          <div className="space-y-3 text-sm text-muted leading-relaxed max-w-3xl">
            <h4 className="font-serif font-semibold text-ink text-base">
              Understanding Your Sister Size
            </h4>
            <p>
              Sister sizing is bra mathematics. If your usual size feels tight in the band, go UP in the band and DOWN in the cup (e.g. 34B → 36A). If the band is riding up your back, go DOWN in the band and UP in the cup (e.g. 34B → 32C). The cup volume remains identical!
            </p>
            <div className="pt-2">
              <Link
                to="/size-guide"
                className="text-xs font-semibold text-crimson underline hover:text-rose"
              >
                Open Full Interactive Size Calculator &rarr;
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      <div>
        <h3 className="font-serif text-2xl font-semibold text-ink mb-6">
          You May Also Like
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
