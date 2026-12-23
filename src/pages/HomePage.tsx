import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Star, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useLiveProducts, CUSTOMER_REVIEWS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ShopBySize } from '../components/ShopBySize';
import { availableProductSizes } from '../lib/braSizing';
import { QuickViewModal } from '../components/QuickViewModal';
import { InteractiveComparisonSlider } from '../components/InteractiveComparisonSlider';
// import { VanityCollectionShowcase } from '../components/home/VanityCollectionShowcase';
// import { VanityPromiseStory } from '../components/home/VanityPromiseStory';
import { FlowerPetalEffect } from '../components/home/FlowerPetalEffect';
import { WhyWomenChooseVanity } from '../components/home/WhyWomenChooseVanity';
import { Product } from '../types/product';
import { STORE_IMAGE_ASSETS } from '../assets/imageUrls';
import everydayElegance from '../assets/images/everyday-elegance-1440.webp';
import everydayEleganceMobile from '../assets/images/everyday-elegance-768.webp';
// import heroVideo from '../../Commercial_showcasing_bra_produc…_6695ecbd.mp4';

export const HomePage: React.FC = () => {
  const products = useLiveProducts();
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

  const hotspots = [
    { id: 1, top: '48%', left: '50%', title: 'Zero-Poke Gore', desc: 'Ergonomic center arch prevents painful ribcage pressure' },
    { id: 2, top: '45%', left: '33%', title: 'Contour Modal Foam', desc: 'Breathable memory cup that adapts to body heat' },
    { id: 3, top: '22%', left: '78%', title: 'Rose Gold Sliders', desc: '24K coated non-slip hardware that stays locked' },
    { id: 4, top: '65%', left: '85%', title: 'Anti-Bulge Wings', desc: 'Laser-cut brushed microfiber smooths side & back' },
  ];

  return (
    <div className="space-y-14 sm:space-y-20 lg:space-y-28 pb-16 overflow-x-clip">
      {/* Cream pedestal editorial hero */}
      <section className="relative w-full" style={{ marginBlockEnd: 0 }}>
        <div className="relative isolate flex w-full flex-col overflow-hidden bg-[#F3E2D2] lg:block lg:h-[85svh] lg:min-h-[620px] lg:max-h-[900px]">
          <FlowerPetalEffect />
          <picture className="hero-photo order-2 block aspect-[10/11] min-h-0 w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:h-full lg:aspect-auto">
            <source media="(max-width: 639px)" srcSet={STORE_IMAGE_ASSETS.heroLaceMobile} width={1024} height={1536} />
            <img
              className="block h-full w-full object-cover object-bottom sm:object-center"
              src={STORE_IMAGE_ASSETS.heroLacePedestals}
              alt="Black, peach and ivory lace bras arranged on cream pedestals with burgundy silk and flowers"
              fetchPriority="high"
              width={1672}
              height={941}
            />
          </picture>
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#F8EDE1]/90 via-[#F8EDE1]/20 to-transparent lg:block" />
          <div className="relative z-10 order-1 mx-auto flex w-full max-w-[1600px] bg-linear-to-b from-[#AD9685] via-cream via-[40%] to-blush px-5 pb-8 pt-24 sm:px-10 sm:pb-10 sm:pt-32 lg:h-full lg:min-h-[inherit] lg:items-center lg:bg-none lg:px-16 lg:py-24 xl:px-20">
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-[480px] lg:max-w-[42%] text-crimson">
              <p className="mb-3 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.23em] sm:mb-6 sm:text-[10px]"><span className="h-px w-6 shrink-0 bg-[#78243C]/60" />The softer side of everyday</p>
              <h1 className="font-serif text-[clamp(2.75rem,11vw,4.5rem)] font-semibold italic leading-[1.05] tracking-[-0.035em] sm:text-7xl lg:text-[clamp(4rem,6.2vw,6rem)]">Comfort,<br />naturally.</h1>
              <p className="mt-4 max-w-[280px] text-sm leading-6 text-[#684B46] sm:mt-7 sm:max-w-[320px] sm:text-base sm:leading-7">Beautiful lace. A softer embrace. Find the pieces that feel like you.</p>
              <Link to="/shop" className="group mt-5 inline-flex items-center gap-7 bg-crimson px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFF6EA] transition-colors hover:bg-[#421020] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson sm:mt-9">
                Discover the edit<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="!mt-0 border-b border-crimson/10 bg-cream px-4 py-4 sm:px-10 sm:py-5" style={{ marginBlockEnd: 0 }} aria-label="The Vanity promise">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-3 text-center text-[9px] font-semibold uppercase tracking-[0.24em] text-muted">Comfort comes first. Always.</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4">
            {[
              { seal: 'IN HOUSE', title: 'Our own manufacturing', detail: 'Care in every stitch' },
              { seal: '100%', title: '100% comfort focused', detail: 'Softness for your everyday' },
              { seal: 'COD', title: 'Shop with confidence', detail: 'Cash on delivery across Pakistan' },
              { seal: 'PRIVATE', title: 'Your privacy, protected', detail: 'Plain, discreet packaging' },
            ].map(({ seal, title, detail }) => (
              <div key={title} className="flex min-w-0 flex-col items-center gap-1 text-center">
                <div className="relative mb-1 flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-double border-gold bg-blush shadow-sm" aria-hidden="true">
                  <span className="text-[9px] font-bold tracking-wide text-ink">{seal}</span>
                  <img src="/assets/trust/check-seal.svg" alt="" width={20} height={20} className="absolute -bottom-0.5 -right-1 h-5 w-5 rounded-full bg-white" />
                </div>
                <h3 className="text-xs font-semibold text-crimson sm:text-sm">{title}</h3>
                <p className="text-[10px] leading-4 text-muted">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-10">
        <ShopBySize sizes={products.flatMap(availableProductSizes)} />
      </div>

      {/* Editorial collection index */}
      <section className="relative !mt-0 bg-blush px-5 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-14" aria-labelledby="everyday-match-title">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-9 grid gap-6 border-b border-crimson/15 pb-8 md:grid-cols-[1fr_auto] md:items-end lg:mb-12 lg:pb-10">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">The comfort wardrobe / 01</p>
              <h2 id="everyday-match-title" className="font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">Every day, <em className="font-normal">your way.</em></h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted">From your first layer to your favourite lace. A little comfort for every version of you.</p>
            </div>
            <Link to="/shop" className="group inline-flex w-fit items-center gap-5 border-b border-crimson/40 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson">Shop all collections<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
            {everydayMatchCategories.map((category, index) => (
              <Link key={category.category} to={`/shop?category=${category.category}`} className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson" aria-label={`Shop ${category.title}`}>
                <div className={`relative aspect-[3/4] overflow-hidden ${index % 2 ? 'bg-[#EEE5DF]' : 'bg-[#F0E8E1]'}`}>
                  <span className="absolute left-3 top-3 z-10 text-[10px] tracking-[0.15em] text-[#6B4D45] sm:left-5 sm:top-5">0{index + 1}</span>
                  <img src={category.product?.whiteBgImage || category.image} alt={category.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                  <img src={category.product?.hoverImage || category.hoverImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none" />
                  <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-[#FFFCF7]/90 text-crimson transition-colors group-hover:bg-crimson group-hover:text-white sm:bottom-5 sm:right-5"><ArrowRight className="h-4 w-4 -rotate-45 transition-transform group-hover:rotate-0" /></span>
                </div>
                <p className="mt-4 text-[8px] font-medium uppercase tracking-[0.13em] text-[#967A6C] sm:text-[9px]">{category.eyebrow}</p>
                <h3 className="mt-1.5 font-serif text-xl leading-tight text-ink sm:text-2xl">{category.title}</h3>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-crimson/15 pt-5 text-[9px] uppercase tracking-[0.16em] text-[#967A6C] sm:mt-12">
            <span>Thoughtfully chosen. Beautifully you.</span>
            <Link to="/size-guide" className="text-crimson underline decoration-crimson/30 underline-offset-4">Find your fit</Link>
          </div>
        </div>
      </section>

      {/* Signature Spotlight: The Clara Bra (Interactive Feature Hotspots or Drag Slider) */}
      <section className="bg-blush/60 border-y border-crimson/10 py-16 lg:py-24 px-6 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Dual Showcase image with Interactive Hotspots or Drag Slider */}
            <div className="lg:col-span-6 relative">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                <span className="text-muted font-medium">Interactive Preview:</span>
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-crimson/15 shadow-xs">
                  <button
                    onClick={() => setShowSliderComparison(false)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      !showSliderComparison ? 'bg-crimson text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    Feature Pins
                  </button>
                  <button
                    onClick={() => setShowSliderComparison(true)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      showSliderComparison ? 'bg-crimson text-white' : 'text-muted hover:text-ink'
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
                <div className="relative bg-white rounded-3xl p-3 sm:p-6 shadow-xl border border-crimson/15 overflow-hidden group">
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
                              ? 'bg-crimson text-white scale-125 ring-2 ring-gold'
                              : 'bg-white/95 text-crimson hover:bg-crimson hover:text-white'
                          }`}
                          aria-label={spot.title}
                        >
                          +
                        </button>

                        {/* Hotspot Tooltip */}
                        {activeHotspot === spot.id && (
                          <div className={`absolute bottom-full mb-2 w-40 sm:w-48 p-3 rounded-xl bg-ink text-white text-xs shadow-2xl z-30 pointer-events-auto ${Number.parseInt(spot.left) > 65 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                            <strong className="block text-gold font-serif text-sm">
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

                  <div className="mt-3 flex items-center justify-between text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-crimson" />
                      <span>Click on <strong>(+) pins</strong> to inspect engineering details</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Technical Details & Instant Add */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-rose font-bold">
                <Sparkles className="w-4 h-4 text-gold" />
                <span>Featured Masterpiece</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ink leading-tight">
                The Clara Seamless <br />
                <em className="text-rose italic">T-Shirt Bra</em>
              </h2>

              <p className="text-muted text-base leading-relaxed">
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
                  <div key={i} className="flex items-center gap-3 text-sm text-ink">
                    <div className="w-5 h-5 rounded-md bg-crimson text-white flex items-center justify-center text-xs shrink-0 font-bold">
                      ✓
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {products.some((product) => product.id === claraProduct.id) && (
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <div className="font-serif text-2xl font-bold text-crimson tabular-nums">
                    Rs. {claraProduct.price.toLocaleString()}
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(claraProduct)}
                    className="min-h-11 rounded-full bg-crimson px-6 py-3 text-sm font-semibold text-white hover:bg-rose"
                  >
                    Choose options
                  </button>
                  <Link to={`/product/${claraProduct.id}`} className="text-sm font-semibold text-crimson underline underline-offset-4">
                    View details
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-led craftsmanship, quality control, packaging and courier story */}
      {/* Temporarily disabled.
      <VanityPromiseStory />
      */}

      {/* Image-only editorial feature */}
      <section className="w-full" aria-label="Everyday Elegance lace collection">
        <Link to="/shop?category=fancy-lace" className="block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson" aria-label="Shop the Everyday Elegance lace collection">
          <img
            src={everydayElegance}
            srcSet={`${everydayEleganceMobile} 768w, ${everydayElegance} 1440w`}
            sizes="100vw"
            alt="Everyday Elegance lace support bra: gentle support, lasting comfort and feminine lace"
            width={1440}
            height={810}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </Link>
      </section>

      {/* Bestseller Grid with Clean White BG & Hover Swap */}
      <section className="max-w-[1440px] mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] text-rose font-semibold">
            Trending in Karachi, Lahore & Islamabad
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1">
            Loved by <em className="text-gold italic font-serif">Thousands</em>
          </h2>
          <p className="text-xs text-muted mt-2">
            Everyday favourites, chosen for softness, support and a beautiful fit.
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
            className="px-8 py-3.5 rounded-full border border-crimson text-crimson hover:bg-crimson hover:text-white text-xs font-semibold tracking-wider uppercase transition-colors inline-flex items-center gap-2"
          >
            <span>View Complete Bra Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Editorial feature cards adapted from the standalone Vanity concept */}
      <WhyWomenChooseVanity />

      {/* Verified Pakistani Customer Testimonials */}
      <section className="max-w-[1440px] mx-auto px-6">
        <div className="text-center max-w-md mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-rose font-semibold">
            Real Reviews
          </span>
          <h2 className="font-serif text-3xl font-medium text-ink mt-1">
            Words from our <em className="text-rose italic">customers</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-7 rounded-2xl border border-crimson/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center gap-1 text-gold mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h4 className="font-serif text-base font-semibold text-ink mb-2">
                  "{rev.title}"
                </h4>
                <p className="text-xs text-muted leading-relaxed mb-4">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-4 border-t border-crimson/10 flex justify-between items-center text-xs">
                <div>
                  <span className="font-medium text-ink block">{rev.userName}</span>
                  <span className="text-muted text-[11px]">{rev.city}</span>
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
