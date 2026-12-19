import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, Truck, RotateCcw, ArrowLeft, Check, Heart, Ruler } from 'lucide-react';
import { getLiveProduct, useLiveProducts, PAKISTAN_CITIES } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { InteractiveComparisonSlider } from '../components/InteractiveComparisonSlider';
import { STORE_IMAGE_ASSETS } from '../assets/imageUrls';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, openCheckout } = useCart();
  const liveProducts = useLiveProducts();

  const product = (id ? getLiveProduct(id) : null) || liveProducts[0] || {
    id: 'vanity-clara-contour',
    name: 'Clara Seamless T-Shirt Bra',
    slug: 'clara-seamless-tshirt-bra',
    category: 'padded-tshirt' as const,
    categoryLabel: 'Padded & T-Shirt',
    price: 1850,
    originalPrice: 2250,
    rating: 4.9,
    reviewCount: 142,
    whiteBgImage: STORE_IMAGE_ASSETS.claraWhite,
    hoverImage: STORE_IMAGE_ASSETS.claraDetail,
    tagline: 'Signature everyday sculpted lift with invisible contours.',
    description: 'Everyday comfortable bra engineered for modern styling.',
    fabric: '85% Micro-Modal Nylon, 15% Spandex blend',
    coverage: 'Demi Cup' as const,
    padding: 'Lightly Padded' as const,
    underwire: 'Wired' as const,
    availableSizes: ['32B', '34B', '36B'],
    colors: [{ name: 'Dusty Rose', hex: '#BA7A83' }],
    sisterSizes: { '34B': ['32C', '36A'] },
    inStock: true,
  };

  const [selectedImageMode, setSelectedImageMode] = useState<'white' | 'detail'>('white');
  const [useSlider, setUseSlider] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(
    (product.availableSizes && product.availableSizes[0]) || '34B'
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    (product.colors && product.colors[0]?.name) || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedCity, setSelectedCity] = useState('Karachi');
  const [addedToast, setAddedToast] = useState(false);
  const [activeTab, setActiveTab] = useState<'fabric' | 'delivery' | 'sister'>('fabric');

  const cityInfo = PAKISTAN_CITIES.find((c) => c.name === selectedCity) || PAKISTAN_CITIES[0];
  const sisterSizes =
    (product.sisterSizes && selectedSize && product.sisterSizes[selectedSize]) || [];

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const handleInstantBuy = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    openCheckout();
  };

  const relatedProducts = liveProducts.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8">
      {/* Back button & Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-[#7A6366] mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 hover:text-[#6B011B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
        <span>/</span>
        <Link to="/shop" className="hover:text-[#6B011B] transition-colors">
          Shop
        </Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-[#6B011B] transition-colors">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[#201A1C] font-medium truncate">{product.name}</span>
      </div>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        {/* Gallery Column (Sticky left) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap gap-2 items-center justify-between text-xs">
            <span className="text-[#7A6366] font-medium">Visual Mode:</span>
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#6B011B]/15 shadow-xs">
              <button
                onClick={() => setUseSlider(false)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  !useSlider ? 'bg-[#6B011B] text-white' : 'text-[#7A6366] hover:text-[#201A1C]'
                }`}
              >
                Gallery Cut
              </button>
              <button
                onClick={() => setUseSlider(true)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  useSlider ? 'bg-[#6B011B] text-white' : 'text-[#7A6366] hover:text-[#201A1C]'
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
              <div className="relative aspect-[4/3] bg-white rounded-3xl border border-[#6B011B]/15 overflow-hidden shadow-sm flex items-center justify-center p-6 group">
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
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B1E2F] bg-[#FFF8F8] px-3 py-1 rounded-sm border border-[#6B011B]/10">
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
                      ? 'border-[#6B011B] ring-2 ring-[#6B011B]/20 shadow-sm'
                      : 'border-[#6B011B]/10 hover:border-[#6B011B]/30'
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
                    <span className="block text-xs font-semibold text-[#201A1C]">Studio Cut</span>
                    <span className="text-[11px] text-[#7A6366]">Isolated white background</span>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedImageMode('detail')}
                  className={`p-3 rounded-2xl bg-white border text-left transition-all flex items-center gap-3 ${
                    selectedImageMode === 'detail'
                      ? 'border-[#6B011B] ring-2 ring-[#6B011B]/20 shadow-sm'
                      : 'border-[#6B011B]/10 hover:border-[#6B011B]/30'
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
                    <span className="block text-xs font-semibold text-[#201A1C]">Macro & Detail</span>
                    <span className="text-[11px] text-[#7A6366]">Weave, clasps & angles</span>
                  </div>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Purchase Module Column (Sticky right) */}
        <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-[#6B011B]/15 shadow-sm space-y-6">
          {/* Rating & reviews */}
          <div className="flex items-center gap-2 text-xs text-[#7A6366]">
            <div className="flex items-center text-[#D9A96B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="font-semibold text-[#201A1C]">{product.rating}</span>
            <span>·</span>
            <span>{product.reviewCount} verified Pakistani muses</span>
          </div>

          {/* Title & Tagline */}
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#201A1C]">
              {product.name}
            </h1>
            <p className="text-xs text-[#7A6366] mt-1.5 leading-relaxed">
              {product.tagline}
            </p>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 pb-4 border-b border-[#6B011B]/10">
            <span className="font-serif text-3xl font-bold text-[#6B011B] tabular-nums">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#7A6366] line-through tabular-nums">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-[11px] text-[#0E5C3B] font-medium bg-emerald-50 px-2 py-0.5 rounded-sm">
              Save Rs. {(product.originalPrice ? product.originalPrice - product.price : 0).toLocaleString()}
            </span>
          </div>

          {/* Color Selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#7A6366] font-semibold mb-2">
              Color: <span className="text-[#201A1C] font-bold">{selectedColor}</span>
            </label>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    selectedColor === color.name
                      ? 'border-[#6B011B] scale-110 shadow-sm'
                      : 'border-white hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex justify-between items-center text-xs mb-2">
              <span className="uppercase tracking-wider text-[#7A6366] font-semibold">
                Select Size: <strong className="text-[#201A1C]">{selectedSize}</strong>
              </span>
              <Link to="/size-guide" className="text-[#8B1E2F] underline inline-flex items-center gap-1 font-medium">
                <Ruler className="w-3.5 h-3.5" />
                <span>Size Guide & Sister Sizes</span>
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.availableSizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all ${
                    selectedSize === sz
                      ? 'bg-[#6B011B] text-white font-bold shadow-sm'
                      : 'bg-[#FFF8F8] border border-[#6B011B]/15 text-[#201A1C] hover:border-[#6B011B]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            {/* Sister Size Notification */}
            {sisterSizes.length > 0 && (
              <div className="mt-2.5 p-2.5 rounded-xl bg-[#FFF8F8] border border-[#6B011B]/10 text-[11px] text-[#7A6366] flex items-center gap-2">
                <span className="text-[#C89B58] font-bold">Sister Size:</span>
                <span>
                  If <strong>{selectedSize}</strong> is snug or loose, try sister sizes{' '}
                  <strong className="text-[#6B011B]">{sisterSizes.join(' or ')}</strong>.
                </span>
              </div>
            )}
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#6B011B]/20 rounded-xl bg-[#FFF8F8]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-sm text-[#7A6366] hover:text-[#201A1C]"
                >
                  -
                </button>
                <span className="px-3 text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-sm text-[#7A6366] hover:text-[#201A1C]"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 rounded-xl bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-md shadow-[#6B011B]/20"
              >
                {addedToast ? '✓ Added to Bag' : 'Add to Bag'}
              </button>
            </div>

            <button
              onClick={handleInstantBuy}
              className="w-full py-3.5 rounded-xl bg-[#D9A96B] hover:bg-[#E4BA7D] text-[#201A1C] text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
            >
              Express Cash on Delivery (Buy Now)
            </button>
          </div>

          {/* Pakistan City Delivery Time Calculator */}
          <div className="pt-4 border-t border-[#6B011B]/10 space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#7A6366] flex items-center gap-1.5 font-medium">
                <Truck className="w-3.5 h-3.5 text-[#6B011B]" />
                Check Delivery to:
              </span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-[#FFF8F8] border border-[#6B011B]/15 rounded-lg px-2.5 py-1 text-xs text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
              >
                {PAKISTAN_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FFF8F8] text-xs text-[#201A1C] flex justify-between items-center">
              <span>Estimated Delivery in {cityInfo.name}:</span>
              <strong className="text-[#6B011B]">{cityInfo.transitDays} via Express COD</strong>
            </div>
          </div>

          {/* Discreet Reassurance Strip */}
          <div className="flex items-center gap-2.5 text-xs text-[#7A6366] pt-2">
            <ShieldCheck className="w-4 h-4 text-[#0E5C3B] shrink-0" />
            <span>Shipped in unbranded plain brown cardboard with no lingerie labels.</span>
          </div>
        </div>
      </div>

      {/* Tabs: Description, Fabric & Care, Discreet Shipping Policy */}
      <div className="bg-white rounded-3xl p-8 border border-[#6B011B]/10 shadow-sm mb-20 space-y-6">
        <div className="flex flex-wrap border-b border-[#6B011B]/10 gap-x-4 sm:gap-x-8 gap-y-2">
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
                  ? 'border-[#6B011B] text-[#6B011B]'
                  : 'border-transparent text-[#7A6366] hover:text-[#201A1C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'fabric' && (
          <div className="space-y-4 text-sm text-[#7A6366] leading-relaxed max-w-3xl">
            <p>{product.description}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100 text-xs">
              <div>
                <span className="text-[#201A1C] font-semibold block">Fabric Blend:</span>
                <span>{product.fabric}</span>
              </div>
              <div>
                <span className="text-[#201A1C] font-semibold block">Coverage:</span>
                <span>{product.coverage}</span>
              </div>
              <div>
                <span className="text-[#201A1C] font-semibold block">Padding:</span>
                <span>{product.padding}</span>
              </div>
              <div>
                <span className="text-[#201A1C] font-semibold block">Underwire:</span>
                <span>{product.underwire}</span>
              </div>
              <div>
                <span className="text-[#201A1C] font-semibold block">Washing Instructions:</span>
                <span>Hand wash in cold water with mild detergent. Line dry in shade.</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'delivery' && (
          <div className="space-y-3 text-sm text-[#7A6366] leading-relaxed max-w-3xl">
            <h4 className="font-serif font-semibold text-[#201A1C] text-base">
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
          <div className="space-y-3 text-sm text-[#7A6366] leading-relaxed max-w-3xl">
            <h4 className="font-serif font-semibold text-[#201A1C] text-base">
              Understanding Your Sister Size
            </h4>
            <p>
              Sister sizing is bra mathematics. If your usual size feels tight in the band, go UP in the band and DOWN in the cup (e.g. 34B → 36A). If the band is riding up your back, go DOWN in the band and UP in the cup (e.g. 34B → 32C). The cup volume remains identical!
            </p>
            <div className="pt-2">
              <Link
                to="/size-guide"
                className="text-xs font-semibold text-[#6B011B] underline hover:text-[#8B1E2F]"
              >
                Open Full Interactive Size Calculator &rarr;
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      <div>
        <h3 className="font-serif text-2xl font-semibold text-[#201A1C] mb-6">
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
};
