import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Star, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useLiveProducts, CUSTOMER_REVIEWS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { FitFinder } from '../components/FitFinder';
import { QuickViewModal } from '../components/QuickViewModal';
import { InteractiveComparisonSlider } from '../components/InteractiveComparisonSlider';
// import { VanityCollectionShowcase } from '../components/home/VanityCollectionShowcase';
// import { VanityPromiseStory } from '../components/home/VanityPromiseStory';
import { FlowerPetalEffect } from '../components/home/FlowerPetalEffect';
import { WhyWomenChooseVanity } from '../components/home/WhyWomenChooseVanity';
import { useCart } from '../context/CartContext';
import { Product } from '../types/product';
import { STORE_IMAGE_ASSETS } from '../assets/imageUrls';
// import heroVideo from '../../Commercial_showcasing_bra_produc…_6695ecbd.mp4';

export const HomePage: React.FC = () => {
  const { addToCart } = useCart();
  const products = useLiveProducts();
  const [selectedClaraSize, setSelectedClaraSize] = useState('34B');
  const [claraAdded, setClaraAdded] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [showSliderComparison, setShowSliderComparison] = useState(false);

  const fallbackProduct: Product = {
    id: 'prod-1',
    name: 'Clara Seamless T-Shirt Bra',
    slug: 'clara-seamless-tshirt-bra',
    category: 'padded-tshirt',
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
    coverage: 'Demi Cup',
    padding: 'Lightly Padded',
    underwire: 'Wired',
    availableSizes: ['32B', '34B', '36B', '38B'],
    colors: [{ name: 'Dusty Rose', hex: '#BA7A83' }],
    sisterSizes: { '34B': ['32C', '36A'] },
    inStock: true,
  };

  const claraProduct =
    products.find((p) => p.id === 'vanity-clara-contour' || p.id === 'prod-1' || p.name.includes('Clara')) ||
    products[0] ||
    fallbackProduct;

  const bestsellers = products.filter((p) => p.bestSeller).slice(0, 4);

  const everydayMatchCategories = [
    {
      title: 'Padded & T-Shirt',
      eyebrow: 'Smooth under everything',
      category: 'padded-tshirt',
      product: products.find((product) => product.category === 'padded-tshirt'),
      image: STORE_IMAGE_ASSETS.claraWhite,
      hoverImage: STORE_IMAGE_ASSETS.claraDetail,
    },
    {
      title: 'Daily Cotton Comfort',
      eyebrow: 'Light, breathable, effortless',
      category: 'daily-comfort',
      product: products.find((product) => product.category === 'daily-comfort'),
      image: STORE_IMAGE_ASSETS.cottonWhite,
      hoverImage: STORE_IMAGE_ASSETS.cottonDetail,
    },
    {
      title: 'Fancy & Lace',
      eyebrow: 'A little more special',
      category: 'fancy-lace',
      product: products.find((product) => product.category === 'fancy-lace'),
      image: STORE_IMAGE_ASSETS.laceWhite,
      hoverImage: STORE_IMAGE_ASSETS.laceDetail,
    },
    {
      title: 'Full Support & Lift',
      eyebrow: 'Sculpted all-day support',
      category: 'full-support',
      product: products.find((product) => product.category === 'full-support'),
      image: STORE_IMAGE_ASSETS.supportWhite,
      hoverImage: STORE_IMAGE_ASSETS.supportDetail,
    },
  ];

  const handleClaraAdd = () => {
    addToCart(claraProduct, selectedClaraSize, claraProduct.colors[0]?.name);
    setClaraAdded(true);
    setTimeout(() => setClaraAdded(false), 2000);
  };

  const hotspots = [
    { id: 1, top: '48%', left: '50%', title: 'Zero-Poke Gore', desc: 'Ergonomic center arch prevents painful ribcage pressure' },
    { id: 2, top: '45%', left: '33%', title: 'Contour Modal Foam', desc: 'Breathable memory cup that adapts to body heat' },
    { id: 3, top: '22%', left: '78%', title: 'Rose Gold Sliders', desc: '24K coated non-slip hardware that stays locked' },
    { id: 4, top: '65%', left: '85%', title: 'Anti-Bulge Wings', desc: 'Laser-cut brushed microfiber smooths side & back' },
  ];

  return (
    <div className="space-y-20 lg:space-y-28 pb-16 overflow-x-clip">
      <FlowerPetalEffect />

      {/* Cinematic video hero */}
      <section className="relative w-full" style={{ marginBlockEnd: 0 }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[calc(100svh-2rem)] min-h-[650px] max-h-[900px] w-full overflow-hidden bg-[#2A1419]"
        >
          <img
            className="absolute inset-0 h-full w-full object-cover object-[50%_42%] saturate-[0.9] contrast-[1.03]"
            src={STORE_IMAGE_ASSETS.heroEditorialPexels}
            alt="Woman wearing a soft beige lingerie set for the Vanity new edit"
            fetchPriority="high"
          />

          {/* Video temporarily disabled; keep this block ready to restore later.
          <video
            className="absolute inset-0 h-full w-full object-cover object-center saturate-[0.88] contrast-[1.04]"
            src={heroVideo}
            poster={STORE_IMAGE_ASSETS.heroEditorial}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Vanity lingerie collection film"
            onLoadedMetadata={(event) => {
              event.currentTarget.playbackRate = 0.72;
            }}
          />
          */}

          {/* Directional overlays preserve the soft editorial image while keeping the copy legible. */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#281016]/80 via-[#3B1D16]/38 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/42 via-transparent to-[#B67B52]/8" />

          <div className="relative z-10 flex h-full items-end px-6 pb-10 pt-28 sm:px-10 sm:pb-14 lg:px-16 lg:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              <div className="mb-4 inline-flex items-center gap-3 border-y border-[#F3E3CE]/55 py-2 text-[9px] font-semibold uppercase tracking-[0.32em] text-[#F3E3CE] sm:text-[10px]">
                <span>Vanity</span>
                <span className="text-[#D9A96B]">✦</span>
                <span>The New Edit</span>
              </div>

              <h1 className="font-fashion max-w-3xl text-[2.75rem] leading-[0.94] tracking-[-0.02em] text-[#FFF5E8] [text-shadow:0_3px_22px_rgba(24,8,8,0.28)] sm:text-6xl lg:text-7xl xl:text-[5rem]">
                <span className="block">Comfort,</span>
                <span className="block">naturally.</span>
              </h1>

              <div className="mt-6 sm:mt-8">
                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-3 border border-[#F3E3CE] bg-[#F3E3CE] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#4A1820] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:px-7 sm:py-3.5"
                >
                  <span>Discover the edit</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Scroll-led 3D collection experience — intentionally flush with the hero */}
      {/* Temporarily disabled.
      <div className="!mt-0">
        <VanityCollectionShowcase />
      </div>
      */}

      {/* Full-bleed category collage */}
      <section
        className="relative !mt-0 w-full overflow-hidden bg-[#201A1C]"
        aria-labelledby="everyday-match-title"
        style={{ marginBlockStart: 0, marginBlockEnd: 0 }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-black/65 via-black/20 to-transparent px-6 pb-14 pt-7 text-white sm:px-10 sm:pb-16 sm:pt-8 lg:px-16">
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F3E3CE] sm:text-xs">
                Curated by comfort
              </span>
              <h2
                id="everyday-match-title"
                className="mt-1.5 max-w-xl font-serif text-2xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl"
              >
                Find your <em className="font-normal text-[#F3C9C2]">everyday match</em>
              </h2>
            </div>

            <Link
              to="/shop"
              className="group pointer-events-auto hidden items-center gap-2 border-b border-white/45 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-white sm:inline-flex"
            >
              <span>Explore all categories</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:h-[1100px] sm:grid-cols-2 lg:h-[min(135svh,1280px)]">
          {everydayMatchCategories.map((category) => {
            const image = category.product?.whiteBgImage || category.image;
            const hoverImage = category.product?.hoverImage || category.hoverImage;

            return (
              <Link
                key={category.category}
                to={`/shop?category=${category.category}`}
                className="group relative min-h-[66svh] overflow-hidden bg-white focus-visible:z-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:min-h-0"
                aria-label={`Shop ${category.title}`}
              >
                <img
                  src={image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] group-hover:opacity-0 group-focus-visible:scale-[1.035] group-focus-visible:opacity-0"
                />
                <img
                  src={hoverImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full scale-[1.04] object-cover opacity-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1D0B10]/82 via-transparent to-black/10 transition-colors duration-500 group-hover:from-[#1D0B10]/92" />

                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 px-6 pb-7 pt-24 text-white sm:px-8 sm:pb-8 lg:px-10 lg:pb-10">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F3E3CE]">
                      {category.eyebrow}
                    </p>
                    <h3 className="mt-2 max-w-sm font-serif text-2xl font-medium leading-tight sm:text-3xl lg:text-4xl">
                      {category.title}
                    </h3>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/55 bg-black/10 backdrop-blur-sm transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#4A1820] group-focus-visible:border-white group-focus-visible:bg-white group-focus-visible:text-[#4A1820]">
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Signature Spotlight: The Clara Bra (Interactive Feature Hotspots or Drag Slider) */}
      <section className="bg-[#F6E3E6]/60 border-y border-[#6B011B]/10 py-16 lg:py-24 px-6 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Dual Showcase image with Interactive Hotspots or Drag Slider */}
            <div className="lg:col-span-6 relative">
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="text-[#7A6366] font-medium">Interactive Preview:</span>
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#6B011B]/15 shadow-xs">
                  <button
                    onClick={() => setShowSliderComparison(false)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      !showSliderComparison ? 'bg-[#6B011B] text-white' : 'text-[#7A6366] hover:text-[#201A1C]'
                    }`}
                  >
                    Feature Pins
                  </button>
                  <button
                    onClick={() => setShowSliderComparison(true)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      showSliderComparison ? 'bg-[#6B011B] text-white' : 'text-[#7A6366] hover:text-[#201A1C]'
                    }`}
                  >
                    Compare Slider
                  </button>
                </div>
              </div>

              {showSliderComparison ? (
                <InteractiveComparisonSlider
                  whiteBgImage={claraProduct.whiteBgImage}
                  detailImage={claraProduct.hoverImage}
                  productName={claraProduct.name}
                />
              ) : (
                <div className="relative bg-white rounded-3xl p-6 shadow-xl border border-[#6B011B]/15 overflow-hidden group">
                  <div className="aspect-[4/3] relative overflow-hidden rounded-2xl bg-white select-none">
                    {/* Default White BG Image */}
                    <img
                      src={claraProduct.whiteBgImage}
                      alt="Clara Bra Studio View"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain transition-all duration-700 group-hover:opacity-10"
                    />
                    {/* Hover Detail Image */}
                    <img
                      src={claraProduct.hoverImage}
                      alt="Clara Bra Detail View"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-700 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                    />

                    {/* Interactive Hotspot Pins */}
                    {hotspots.map((spot) => (
                      <div
                        key={spot.id}
                        style={{ top: spot.top, left: spot.left }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
                          className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-md ${
                            activeHotspot === spot.id
                              ? 'bg-[#6B011B] text-white scale-125 ring-2 ring-[#D9A96B]'
                              : 'bg-white/95 text-[#6B011B] hover:bg-[#6B011B] hover:text-white'
                          }`}
                          aria-label={spot.title}
                        >
                          +
                        </button>

                        {/* Hotspot Tooltip */}
                        {activeHotspot === spot.id && (
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 rounded-xl bg-[#201A1C] text-white text-xs shadow-2xl z-30 pointer-events-auto">
                            <strong className="block text-[#D9A96B] font-serif text-sm">
                              {spot.title}
                            </strong>
                            <span className="text-white/80 text-[11px] leading-tight block mt-0.5">
                              {spot.desc}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-[#7A6366]">
                    <span className="flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-[#6B011B]" />
                      <span>Click on <strong>(+) pins</strong> to inspect engineering details</span>
                    </span>
                    <span className="text-[#6B011B] font-semibold">Hover to reveal macro view</span>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Technical Details & Instant Add */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-bold">
                <Sparkles className="w-4 h-4 text-[#C89B58]" />
                <span>Featured Masterpiece</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#201A1C] leading-tight">
                The Clara Seamless <br />
                <em className="text-[#8B1E2F] italic">T-Shirt Bra</em>
              </h2>

              <p className="text-[#7A6366] text-base leading-relaxed">
                Tested across thousands of Pakistani women to solve the #1 issue: underwire poking and cup lines under fitted fabrics. Crafted with heat-bonded contour wings and featherweight breathable memory cups.
              </p>

              {/* Feature Highlights */}
              <div className="space-y-3 pt-2">
                {[
                  'Zero-poke cushioned underwire channels that flex with movement',
                  'Ultra-smooth cup edges invisible under sheer lawn and shirts',
                  '100% Cotton-lined underbust prevents sweat irritation and marks',
                  'Packaged in plain, discreet unmarked brown box',
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-[#201A1C]">
                    <div className="w-5 h-5 rounded-md bg-[#6B011B] text-white flex items-center justify-center text-xs shrink-0 font-bold">
                      ✓
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Size Selector & Add to Bag */}
              <div className="pt-4 space-y-3">
                <div className="flex justify-between items-center text-xs font-medium text-[#7A6366]">
                  <span>Select Size:</span>
                  <Link to="/size-guide" className="text-[#6B011B] underline hover:text-[#8B1E2F]">
                    Size Calculator
                  </Link>
                </div>

                <div className="flex flex-wrap gap-2">
                  {claraProduct.availableSizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedClaraSize(sz)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedClaraSize === sz
                          ? 'bg-[#6B011B] text-white shadow-md scale-105'
                          : 'bg-white border border-[#6B011B]/20 text-[#201A1C] hover:border-[#6B011B]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                <div className="pt-3 flex items-center gap-4">
                  <div className="font-serif text-2xl font-bold text-[#6B011B] tabular-nums">
                    Rs. {claraProduct.price.toLocaleString()}
                  </div>
                  <button
                    onClick={handleClaraAdd}
                    className="px-8 py-3.5 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg shadow-[#6B011B]/20"
                  >
                    {claraAdded ? '✓ Added to Your Bag' : 'Add Clara to Bag'}
                  </button>
                  <Link
                    to={`/product/${claraProduct.id}`}
                    className="text-xs uppercase tracking-wider text-[#6B011B] font-semibold underline hover:text-[#8B1E2F]"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-led craftsmanship, quality control, packaging and courier story */}
      {/* Temporarily disabled.
      <VanityPromiseStory />
      */}

      {/* Bestseller Grid with Clean White BG & Hover Swap */}
      <section className="max-w-[1440px] mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
            Trending in Karachi, Lahore & Islamabad
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#201A1C] mt-1">
            Loved by <em className="text-[#C89B58] italic font-serif">Thousands</em>
          </h2>
          <p className="text-xs text-[#7A6366] mt-2">
            White-background catalog photography with interactive detail preview on hover.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/shop"
            className="px-8 py-3.5 rounded-full border border-[#6B011B] text-[#6B011B] hover:bg-[#6B011B] hover:text-white text-xs font-semibold tracking-wider uppercase transition-colors inline-flex items-center gap-2"
          >
            <span>View Complete Bra Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Editorial feature cards adapted from the standalone Vanity concept */}
      <WhyWomenChooseVanity />

      {/* Interactive Sizing Widget */}
      <section className="max-w-[1440px] mx-auto px-6">
        <FitFinder />
      </section>

      {/* Verified Pakistani Customer Testimonials */}
      <section className="max-w-[1440px] mx-auto px-6">
        <div className="text-center max-w-md mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
            Real Reviews
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#201A1C] mt-1">
            Words from our <em className="text-[#8B1E2F] italic">customers</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-7 rounded-2xl border border-[#6B011B]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center gap-1 text-[#C89B58] mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-serif text-base font-semibold text-[#201A1C] mb-2">
                  "{rev.title}"
                </h4>
                <p className="text-xs text-[#7A6366] leading-relaxed mb-4">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-4 border-t border-[#6B011B]/10 flex justify-between items-center text-xs">
                <div>
                  <span className="font-medium text-[#201A1C] block">{rev.userName}</span>
                  <span className="text-[#7A6366] text-[11px]">{rev.city}</span>
                </div>
                <span className="text-[10px] text-[#0E5C3B] bg-emerald-50 px-2 py-0.5 rounded-sm font-medium">
                  Verified Order
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
