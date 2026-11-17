import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  PackageCheck,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { useLiveProducts } from '../../data/products';
import { loadVanity3D } from '../../lib/vanity3d';
import { Product } from '../../types/product';
import './VanityCollectionShowcase.css';

type NeedKey = 'everyday' | 'front' | 'shaped' | 'plus';
type ShowcaseMode = 'pending' | 'interactive' | 'static';
type FallbackReason = 'reduced-motion' | 'webgl' | 'load' | null;

interface ShowcaseApi {
  setPick: (key: NeedKey) => void;
  stop: () => void;
}

interface NeedDefinition {
  key: NeedKey;
  label: string;
  shortLabel: string;
  description: string;
  browseTo: string;
}

const NEEDS: NeedDefinition[] = [
  {
    key: 'everyday',
    label: 'Everyday comfort',
    shortLabel: 'Everyday',
    description: 'Soft, breathable styles built for long days.',
    browseTo: '/shop?category=daily-comfort',
  },
  {
    key: 'front',
    label: 'Easy front opening',
    shortLabel: 'Front open',
    description: 'Easy-entry styles with front-fastening details.',
    browseTo: '/shop?search=front',
  },
  {
    key: 'shaped',
    label: 'Smooth & shaped',
    shortLabel: 'Smooth shape',
    description: 'Smooth cups and clean lines under fitted clothes.',
    browseTo: '/shop?category=padded-tshirt',
  },
  {
    key: 'plus',
    label: 'Fuller-band support',
    shortLabel: 'Full support',
    description: 'Fuller-band styles designed for steadier support.',
    browseTo: '/shop?category=full-support',
  },
];

const STORY_STEPS = ['Collection', 'Colours', 'Ways to wear', 'Your size', 'Your match'];
const STEP_POSITIONS = [0.03, 0.16, 0.4, 0.75, 0.88];

const money = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 });

function bandFromSize(size: string): number | null {
  const match = size.trim().toUpperCase().match(/^(\d{2,3})/);
  return match ? Number(match[1]) : null;
}

function cupFromSize(size: string): string | null {
  const match = size.trim().toUpperCase().match(/^\d{2,3}([A-Z]+)$/);
  return match?.[1] ?? null;
}

function matchesNeed(product: Product, key: NeedKey): boolean {
  const copy = [
    product.name,
    product.categoryLabel,
    product.tagline,
    product.description,
    product.fabric,
  ]
    .join(' ')
    .toLowerCase();
  const bands = product.availableSizes
    .map(bandFromSize)
    .filter((band): band is number => band !== null);

  if (key === 'everyday') {
    return (
      product.category === 'daily-comfort' ||
      product.category === 'under-1000' ||
      product.underwire === 'Wireless' ||
      /everyday|daily|cotton|lounge/.test(copy)
    );
  }

  if (key === 'front') {
    return /front(?:\s|-)?(?:open|opening|clasp|closure|fasten)|front barrel/.test(copy);
  }

  if (key === 'shaped') {
    return (
      product.category === 'padded-tshirt' ||
      product.category === 'strapless' ||
      product.padding !== 'Non-Padded' ||
      /seamless|contour|smooth|shape/.test(copy)
    );
  }

  return (
    product.category === 'full-support' ||
    bands.some((band) => band >= 42) ||
    /full support|fuller bust|plus size|plus-size|wide band/.test(copy)
  );
}

function supportsWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const context = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function buildPalette(products: Product[]) {
  const colours = products
    .flatMap((product) => product.colors)
    .filter((colour) => /^#[\da-f]{6}$/i.test(colour.hex));
  const unique = colours.filter(
    (colour, index, all) =>
      all.findIndex(
        (candidate) =>
          candidate.name.toLowerCase() === colour.name.toLowerCase() ||
          candidate.hex.toLowerCase() === colour.hex.toLowerCase(),
      ) === index,
  );

  const preference = [
    /skin|nude|almond|sand|tan|mocha/i,
    /white|pearl|cream|champagne/i,
    /black|onyx|obsidian|noir|midnight/i,
    /blush|rose|peach|berry|crimson|wine/i,
  ];
  const selected: typeof unique = [];

  preference.forEach((pattern) => {
    const match = unique.find(
      (colour) => pattern.test(colour.name) && !selected.includes(colour),
    );
    if (match) selected.push(match);
  });

  unique.forEach((colour) => {
    if (selected.length < 4 && !selected.includes(colour)) selected.push(colour);
  });

  return selected.slice(0, 4);
}

export const VanityCollectionShowcase: React.FC = () => {
  const products = useLiveProducts();
  const sectionRef = useRef<HTMLElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<ShowcaseApi | null>(null);
  const selectedNeedRef = useRef<NeedKey>('everyday');
  const [selectedNeed, setSelectedNeed] = useState<NeedKey>('everyday');
  const [mode, setMode] = useState<ShowcaseMode>('pending');
  const [fallbackReason, setFallbackReason] = useState<FallbackReason>(null);
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const liveProducts = useMemo(() => {
    const inStock = products.filter((product) => product.inStock);
    return inStock.length > 0 ? inStock : products;
  }, [products]);

  const productsByNeed = useMemo(
    () =>
      NEEDS.reduce<Record<NeedKey, Product[]>>(
        (groups, need) => {
          groups[need.key] = liveProducts.filter((product) => matchesNeed(product, need.key));
          return groups;
        },
        { everyday: [], front: [], shaped: [], plus: [] },
      ),
    [liveProducts],
  );

  const palette = useMemo(() => buildPalette(liveProducts), [liveProducts]);
  const featuredProduct =
    liveProducts.find((product) => product.featured || product.bestSeller) ?? liveProducts[0];

  const collectionMeta = useMemo(() => {
    const categoryCount = new Set(liveProducts.map((product) => product.category)).size;
    const sizes = Array.from(
      new Set(liveProducts.flatMap((product) => product.availableSizes).map((size) => size.toUpperCase())),
    );
    const bands = sizes
      .map(bandFromSize)
      .filter((band): band is number => band !== null)
      .sort((a, b) => a - b);
    const cupOrder = ['AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];
    const cups = Array.from(
      new Set(sizes.map(cupFromSize).filter((cup): cup is string => cup !== null)),
    ).sort((a, b) => {
      const aIndex = cupOrder.indexOf(a);
      const bIndex = cupOrder.indexOf(b);
      return (aIndex < 0 ? 99 : aIndex) - (bIndex < 0 ? 99 : bIndex);
    });

    const bandCopy = bands.length
      ? bands[0] === bands[bands.length - 1]
        ? `Band ${bands[0]}`
        : `Bands ${bands[0]}–${bands[bands.length - 1]}`
      : 'Flexible band sizing';
    const cupCopy = cups.length
      ? cups.length <= 5
        ? `cups ${cups.join(', ')}`
        : `cups ${cups[0]}–${cups[cups.length - 1]}`
      : 'multiple cup fits';

    return {
      categoryCount,
      sizeCount: sizes.length,
      sizeHeadline: `${bandCopy}, ${cupCopy}.`,
    };
  }, [liveProducts]);

  const selectedDefinition = NEEDS.find((need) => need.key === selectedNeed) ?? NEEDS[0];
  const selectedMatches = productsByNeed[selectedNeed];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let cancelled = false;
    let disabled = false;
    let observer: IntersectionObserver | null = null;
    let scrollFrame = 0;
    let api: ShowcaseApi | null = null;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const stopApi = () => {
      api?.stop();
      api = null;
      apiRef.current = null;
    };

    const useStaticView = (reason: Exclude<FallbackReason, null>) => {
      disabled = true;
      observer?.disconnect();
      stopApi();
      if (!cancelled) {
        setFallbackReason(reason);
        setMode('static');
      }
    };

    const mountShowcase = async () => {
      if (cancelled || disabled || api) return;

      try {
        const { startShowcase } = await loadVanity3D();
        if (cancelled || disabled) return;

        const instance = (await startShowcase(section, {
          pick: selectedNeedRef.current,
        })) as ShowcaseApi;

        if (cancelled || disabled) {
          instance.stop();
          return;
        }

        api = instance;
        apiRef.current = instance;
        setMode('interactive');
      } catch (error) {
        console.warn('Vanity collection showcase unavailable; using the static view.', error);
        useStaticView('load');
      }
    };

    const updateProgress = () => {
      scrollFrame = 0;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, -rect.top / scrollable));
      const nextPercent = Math.round(next * 100);
      const nextStep = next < 0.12 ? 0 : next < 0.3 ? 1 : next < 0.7 ? 2 : next < 0.82 ? 3 : 4;
      setProgress((current) => (current === nextPercent ? current : nextPercent));
      setActiveStep((current) => (current === nextStep ? current : nextStep));
    };

    const queueProgressUpdate = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateProgress);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) useStaticView('reduced-motion');
    };

    window.addEventListener('scroll', queueProgressUpdate, { passive: true });
    window.addEventListener('resize', queueProgressUpdate, { passive: true });
    motionQuery.addEventListener?.('change', handleMotionChange);
    updateProgress();

    if (motionQuery.matches) {
      useStaticView('reduced-motion');
    } else if (!supportsWebGL()) {
      useStaticView('webgl');
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer?.disconnect();
            void mountShowcase();
          }
        },
        { rootMargin: '500px 0px' },
      );
      observer.observe(section);
    } else {
      void mountShowcase();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      stopApi();
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener('scroll', queueProgressUpdate);
      window.removeEventListener('resize', queueProgressUpdate);
      motionQuery.removeEventListener?.('change', handleMotionChange);
    };
  }, []);

  const pickNeed = (key: NeedKey) => {
    selectedNeedRef.current = key;
    setSelectedNeed(key);
    apiRef.current?.setPick(key);
  };

  const scrollToStep = (step: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollable = Math.max(0, section.offsetHeight - window.innerHeight);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: sectionTop + scrollable * STEP_POSITIONS[step],
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const skipStory = () => {
    const destination = afterRef.current;
    if (!destination) return;
    destination.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => destination.focus({ preventScroll: true }), 500);
  };

  const fallbackLabel =
    fallbackReason === 'reduced-motion' ? 'Motion-friendly collection view' : 'Lightweight collection view';

  return (
    <section
      ref={sectionRef}
      className={`vanity-collection-story is-${mode}${mode === 'interactive' ? ' ready' : ''}`}
      aria-label="Explore the Vanity collection"
    >
      <div className="sc-stage">
        <canvas className="scc" aria-hidden="true" />

        <div className="vc-ambient" aria-hidden="true">
          <span />
          <span />
        </div>

        <div className="sc-load" role="status" aria-live="polite">
          <i aria-hidden="true" />
          <span>Preparing your interactive collection</span>
        </div>

        <button type="button" className="vc-skip" onClick={skipStory}>
          <span>Skip story</span>
          <ChevronDown aria-hidden="true" />
        </button>

        <nav
          className="vc-progress"
          aria-label="Collection story progress"
          style={{ '--vc-progress': progress / 100 } as React.CSSProperties}
        >
          <span className="vc-progress-label" aria-live="polite">
            {String(activeStep + 1).padStart(2, '0')} / {String(STORY_STEPS.length).padStart(2, '0')}
          </span>
          <div className="vc-progress-track" aria-hidden="true">
            <span />
          </div>
          <div className="vc-progress-steps">
            {STORY_STEPS.map((step, index) => (
              <button
                type="button"
                key={step}
                className={index === activeStep ? 'is-active' : ''}
                aria-label={`Go to ${step}`}
                aria-current={index === activeStep ? 'step' : undefined}
                onClick={() => scrollToStep(index)}
              >
                <i aria-hidden="true" />
                <span>{step}</span>
              </button>
            ))}
          </div>
        </nav>

        <div className="sc-copy">
          <div className="scb" data-beat="0" aria-hidden={activeStep !== 0}>
            <span className="vc-eyebrow">The Vanity collection</span>
            <h2>
              One collection.
              <em> Every kind of comfort.</em>
            </h2>
            <p>
              {liveProducts.length > 0
                ? `${liveProducts.length} live ${liveProducts.length === 1 ? 'style' : 'styles'} across ${collectionMeta.categoryCount} ${collectionMeta.categoryCount === 1 ? 'collection' : 'collections'}, curated around real everyday needs.`
                : 'A considered collection of everyday shapes, soft finishes and dependable support.'}
            </p>
            <span className="vc-live-pill">
              <i aria-hidden="true" /> Live availability
            </span>
          </div>

          <div className="scb" data-beat="1" aria-hidden={activeStep !== 1}>
            <span className="vc-eyebrow">Your palette</span>
            <h2>
              Thoughtful shades.
              <em> Beautifully understated.</em>
            </h2>
            {palette.length > 0 ? (
              <div className="swrow" aria-label="Available collection colours">
                {palette.map((colour, index) => (
                  <span data-sw key={index}>
                    <i style={{ backgroundColor: colour.hex }} aria-hidden="true" />
                    {colour.name}
                  </span>
                ))}
              </div>
            ) : (
              <p>Fresh colourways arrive with each collection update.</p>
            )}
          </div>

          <div className="scb" data-beat="2" aria-hidden={activeStep !== 2}>
            <span className="vc-eyebrow">Four ways to feel supported</span>
            <div className="scneeds">
              {NEEDS.map((need) => {
                const matches = productsByNeed[need.key];
                const lowestPrice = matches.length
                  ? Math.min(...matches.map((product) => product.price))
                  : null;

                return (
                  <div className="scn" data-nb key={need.key}>
                    <h2>{need.label}</h2>
                    <p>{need.description}</p>
                    <p className="scmeta">
                      {matches.length > 0 ? (
                        <>
                          <b>
                            {matches.length} live {matches.length === 1 ? 'style' : 'styles'}
                          </b>{' '}
                          {lowestPrice !== null ? `from Rs. ${money.format(lowestPrice)}` : ''}
                        </>
                      ) : (
                        'Explore the closest fits in the live collection.'
                      )}
                    </p>
                    <Link className="vc-text-link" to={need.browseTo}>
                      <span>Shop this feeling</span>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="scb" data-beat="3" aria-hidden={activeStep !== 3}>
            <span className="vc-eyebrow">Your size, made clearer</span>
            <h2>{collectionMeta.sizeHeadline}</h2>
            <p>
              {collectionMeta.sizeCount > 0
                ? `${collectionMeta.sizeCount} currently available size combinations, pulled directly from the live collection.`
                : 'Use our guided measuring advice to find your most comfortable starting point.'}
            </p>
            <Link className="vc-outline-link" to="/size-guide">
              <Ruler aria-hidden="true" />
              <span>Find my size</span>
            </Link>
          </div>

          <div className="scb" data-beat="4" aria-hidden={activeStep !== 4}>
            <span className="vc-eyebrow">Make it yours</span>
            <h2>
              What matters most
              <em> to you?</em>
            </h2>
            <div className="scpick" role="group" aria-label="Choose what matters most">
              {NEEDS.map((need) => (
                <button
                  type="button"
                  key={need.key}
                  data-scpick={need.key}
                  aria-pressed={selectedNeed === need.key}
                  onClick={() => pickNeed(need.key)}
                >
                  {need.shortLabel}
                </button>
              ))}
            </div>
            <Link className="vc-primary-link" to={selectedDefinition.browseTo} data-scgo={selectedNeed}>
              <span>
                {selectedMatches.length > 0
                  ? `See ${selectedMatches.length} matching ${selectedMatches.length === 1 ? 'style' : 'styles'}`
                  : `Explore ${selectedDefinition.label.toLowerCase()}`}
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <div className="scpromise" aria-label="Shopping promises">
              <span>
                <Check aria-hidden="true" /> Fit guidance
              </span>
              <span>
                <Check aria-hidden="true" /> Cash on delivery
              </span>
              <span>
                <Check aria-hidden="true" /> Discreet packaging
              </span>
            </div>
          </div>
        </div>

        <div className="vc-static" aria-live={mode === 'static' ? 'polite' : 'off'}>
          <div className="vc-static-copy">
            <span className="vc-eyebrow">{fallbackLabel}</span>
            <h2>
              Comfort, shaped
              <em> around you.</em>
            </h2>
            <p>
              Explore the same live collection in a calm, device-friendly view. Choose what matters most and we will take you straight to the closest matches.
            </p>
            <div className="scpick" role="group" aria-label="Choose what matters most">
              {NEEDS.map((need) => (
                <button
                  type="button"
                  key={need.key}
                  aria-pressed={selectedNeed === need.key}
                  onClick={() => pickNeed(need.key)}
                >
                  {need.shortLabel}
                </button>
              ))}
            </div>
            <div className="vc-static-actions">
              <Link className="vc-primary-link" to={selectedDefinition.browseTo}>
                <span>Explore my matches</span>
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="vc-outline-link" to="/size-guide">
                <Ruler aria-hidden="true" />
                <span>Find my size</span>
              </Link>
            </div>
            <div className="vc-static-promises">
              <span>
                <PackageCheck aria-hidden="true" /> Discreet delivery
              </span>
              <span>
                <ShieldCheck aria-hidden="true" /> Thoughtful fit support
              </span>
            </div>
          </div>
          <div className="vc-static-visual" aria-hidden="true">
            <i />
            {featuredProduct ? (
              <img src={featuredProduct.whiteBgImage} alt="" loading="lazy" />
            ) : (
              <span className="vc-static-monogram">V</span>
            )}
            <div className="vc-static-caption">
              <span>{featuredProduct?.categoryLabel ?? 'The Vanity collection'}</span>
              <b>{featuredProduct?.name ?? 'Everyday comfort, considered'}</b>
            </div>
          </div>
        </div>
      </div>

      <div ref={afterRef} className="vc-after" tabIndex={-1} aria-label="End of collection story" />
    </section>
  );
};
