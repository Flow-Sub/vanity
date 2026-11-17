import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveProducts } from '../../data/products';
import { canRenderVanity3D, start as startVanityPromise } from '../../lib/vanity3d';
import './VanityPromiseStory.css';

type StoryMode =
  | 'checking'
  | 'waiting'
  | 'loading'
  | 'ready'
  | 'reduced-motion'
  | 'unsupported'
  | 'error';

type StoryStep = {
  title: string;
  description: string;
  benefit: string;
};

const STORY_STEPS: readonly StoryStep[] = [
  {
    title: 'Chosen fabrics',
    description:
      'Breathable cottons, smooth nylon blends and soft-touch finishes are selected for comfort in our climate.',
    benefit: 'Soft against skin and comfortable through long days.',
  },
  {
    title: 'Precision cutting',
    description:
      'Every cup, wing and band follows a size-specific pattern before its individual panels are cut.',
    benefit: 'Balanced support begins with an accurate pattern.',
  },
  {
    title: 'Shaped cups',
    description:
      'Cup panels meet edge to edge, then take on a gentle curve designed to move naturally with you.',
    benefit: 'A smooth shape without unnecessary bulk.',
  },
  {
    title: 'Stitched step by step',
    description:
      'Cup seams, band, elastic, straps and fastenings are assembled in a considered sequence, with each operation checked.',
    benefit: 'Comfort and shape that are made to last.',
  },
  {
    title: 'Quality checked',
    description:
      'Seams, hook-and-eye fastening, strap stretch and sizing are reviewed before a bra moves to packing.',
    benefit: 'Careful checks before it reaches your wardrobe.',
  },
  {
    title: 'Folded, sealed and boxed',
    description:
      'Your order is folded with care, sealed, boxed and placed inside plain outer courier packaging with no product name outside.',
    benefit: 'Fresh, protected and completely discreet.',
  },
  {
    title: 'Through our courier network',
    description:
      'The sealed parcel enters our courier network for doorstep delivery across Pakistan.',
    benefit: 'Private delivery from our door to yours.',
  },
  {
    title: 'Made for real life',
    description:
      'Thoughtful materials, careful construction and discreet delivery come together in one everyday essential.',
    benefit: 'Quality you can feel from the first wear.',
  },
] as const;

// Keep this aligned with the chapter timing used by the 3D runtime.
const CHAPTER_WEIGHTS = [1, 1.15, 1.15, 2.6, 1.25, 2.1, 1.75, 1.25] as const;
const TOTAL_WEIGHT = CHAPTER_WEIGHTS.reduce((sum, weight) => sum + weight, 0);
const BOX_FRONT_URL = `${import.meta.env.BASE_URL}vanity-3d/img/box-front.webp`;

function chapterAt(progress: number): number {
  const weightedProgress = Math.min(1, Math.max(0, progress)) * TOTAL_WEIGHT;
  let elapsed = 0;

  for (let index = 0; index < CHAPTER_WEIGHTS.length; index += 1) {
    elapsed += CHAPTER_WEIGHTS[index];
    if (weightedProgress < elapsed || index === CHAPTER_WEIGHTS.length - 1) {
      return index;
    }
  }

  return CHAPTER_WEIGHTS.length - 1;
}

function chapterCenter(index: number): number {
  const elapsed = CHAPTER_WEIGHTS.slice(0, index).reduce(
    (sum, weight) => sum + weight,
    0,
  );
  return (elapsed + CHAPTER_WEIGHTS[index] / 2) / TOTAL_WEIGHT;
}

function fallbackMessage(mode: StoryMode): string {
  if (mode === 'reduced-motion') {
    return 'A calm version is shown because reduced motion is enabled on this device.';
  }

  if (mode === 'unsupported') {
    return 'This browser is showing the lightweight version of our making story.';
  }

  return 'The 3D studio could not load, so the complete story is shown below.';
}

export const VanityPromiseStory: React.FC = () => {
  const products = useLiveProducts();
  const sectionRef = useRef<HTMLElement | null>(null);
  const endAnchorRef = useRef<HTMLSpanElement | null>(null);
  const activeStepRef = useRef(0);
  const [activeStep, setActiveStep] = useState(0);
  const [mode, setMode] = useState<StoryMode>('checking');

  const catalog = useMemo(() => {
    const bands = products
      .flatMap((product) => product.availableSizes || [])
      .map((size) => Number.parseInt(size.match(/\d{2}/)?.[0] || '', 10))
      .filter((band) => Number.isFinite(band));

    const minimumBand = bands.length > 0 ? Math.min(...bands) : null;
    const maximumBand = bands.length > 0 ? Math.max(...bands) : null;
    const bandLabel =
      minimumBand !== null && maximumBand !== null
        ? minimumBand === maximumBand
          ? `${minimumBand} band`
          : `${minimumBand}-${maximumBand} bands`
        : 'Inclusive sizing';

    return {
      count: products.length,
      bandLabel,
    };
  }, [products]);

  const isFallback =
    mode === 'reduced-motion' || mode === 'unsupported' || mode === 'error';

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let cancelled = false;
    let stopStory: (() => void) | undefined;
    let loadObserver: IntersectionObserver | undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      setMode('reduced-motion');
      return undefined;
    }

    if (!canRenderVanity3D(false)) {
      setMode('unsupported');
      return undefined;
    }

    const launch = async () => {
      if (cancelled) return;
      setMode('loading');

      try {
        const cleanup = await startVanityPromise(section);

        if (cancelled) {
          cleanup();
          return;
        }

        stopStory = cleanup;
        setMode('ready');
      } catch (error) {
        if (cancelled) return;
        console.warn('The Vanity Promise 3D story could not be started.', error);
        section.classList.remove('ready');
        setMode('error');
      }
    };

    setMode('waiting');

    if ('IntersectionObserver' in window) {
      loadObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          loadObserver?.disconnect();
          void launch();
        },
        { rootMargin: '700px 0px' },
      );
      loadObserver.observe(section);
    } else {
      void launch();
    }

    return () => {
      cancelled = true;
      loadObserver?.disconnect();
      stopStory?.();
    };
  }, []);

  useEffect(() => {
    if (isFallback) return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const scrollableDistance = Math.max(1, bounds.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -bounds.top / scrollableDistance));
      const nextStep = chapterAt(progress);

      section.style.setProperty('--vanity-story-progress', progress.toFixed(4));

      if (nextStep !== activeStepRef.current) {
        activeStepRef.current = nextStep;
        setActiveStep(nextStep);
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [isFallback]);

  const goToStep = (index: number) => {
    const section = sectionRef.current;
    if (!section || isFallback) return;

    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollableDistance = Math.max(0, section.offsetHeight - window.innerHeight);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: sectionTop + scrollableDistance * chapterCenter(index),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const skipStory = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    endAnchorRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
    window.setTimeout(() => endAnchorRef.current?.focus({ preventScroll: true }), 450);
  };

  return (
    <section
      ref={sectionRef}
      id="vanity-promise-story"
      className={`q3 vanity-promise vanity-promise--${mode}${
        mode === 'ready' ? ' ready' : ''
      }${isFallback ? ' is-fallback' : ''}`}
      aria-labelledby={
        isFallback ? 'vanity-promise-title-fallback' : 'vanity-promise-title'
      }
    >
      <div className="q3stage">
        <canvas className="q3c" aria-hidden="true" />

        <div className="q3load" role="status" aria-live="polite">
          <i aria-hidden="true" />
          <span>
            {mode === 'waiting'
              ? 'The 3D studio will load as you approach.'
              : 'Preparing the Vanity studio.'}
          </span>
        </div>

        <div className="vanity-promise__progress" aria-hidden="true">
          <span className="vanity-promise__progress-fill" />
        </div>

        <div
          className="vanity-promise__progress-status vanity-promise__sr-only"
          role="progressbar"
          aria-label="Vanity Promise story progress"
          aria-valuemin={1}
          aria-valuemax={STORY_STEPS.length}
          aria-valuenow={activeStep + 1}
          aria-valuetext={`Step ${activeStep + 1} of ${STORY_STEPS.length}: ${
            STORY_STEPS[activeStep].title
          }`}
        />

        <a
          className="vanity-promise__skip"
          href="#vanity-promise-end"
          onClick={skipStory}
        >
          Skip story
          <span aria-hidden="true">&darr;</span>
        </a>

        <header className="q3head">
          <p className="vanity-promise__eyebrow">The Vanity promise</p>
          <h2 id="vanity-promise-title">
            What goes into a bra <em>you can trust?</em>
          </h2>
        </header>

        <nav className="vanity-promise__steps" aria-label="Making story chapters">
          <ol>
            {STORY_STEPS.map((step, index) => (
              <li key={step.title}>
                <button
                  type="button"
                  className={index === activeStep ? 'is-active' : undefined}
                  aria-current={index === activeStep ? 'step' : undefined}
                  aria-label={`Go to step ${index + 1}: ${step.title}`}
                  onClick={() => goToStep(index)}
                >
                  <span className="vanity-promise__step-dot" aria-hidden="true" />
                  <span className="vanity-promise__step-label">{step.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="q3qc" aria-hidden="true">
          <span data-c>Seam strength</span>
          <span data-c>Hook &amp; eye</span>
          <span data-c>Strap stretch</span>
          <span data-c>Sizing</span>
        </div>

        <div className="q3stamp" aria-hidden="true">
          QC passed
        </div>

        <div className="q3caps">
          {STORY_STEPS.map((step, index) => (
            <article className="q3cap" key={step.title}>
              <span className="no">
                {index < STORY_STEPS.length - 1
                  ? `Step ${index + 1} of ${STORY_STEPS.length - 1}`
                  : 'Made for you'}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>

              {index === 3 && (
                <span className="q3op">
                  Operation 1 of 4: cup panels joined with a lockstitch seam
                </span>
              )}

              <span className="ben">
                <b>For you:</b> {step.benefit}
              </span>

              {index === STORY_STEPS.length - 1 && (
                <div className="q3end">
                  <div className="q3facts" aria-label="Current collection details">
                    <span>
                      <b>{catalog.count}</b>{' '}
                      {catalog.count === 1 ? 'live style' : 'live styles'}
                    </span>
                    <span>
                      <b>{catalog.bandLabel}</b>
                    </span>
                    <span>
                      <b>Discreet</b> outer packaging
                    </span>
                  </div>

                  <div className="q3cta">
                    <Link className="vanity-promise__button vanity-promise__button--solid" to="/shop">
                      Shop the collection
                    </Link>
                    <Link className="vanity-promise__button vanity-promise__button--line" to="/size-guide">
                      Find my size
                    </Link>
                  </div>

                  <p className="note">
                    14-day size exchange &middot; Cash on Delivery available
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="q3drag" aria-hidden="true">
          <span>Drag to turn the box</span>
        </div>
        <div className="q3flash" aria-hidden="true" />
      </div>

      {isFallback && (
        <div className="vanity-promise__fallback">
          <header className="vanity-promise__fallback-header">
            <p className="vanity-promise__eyebrow">The Vanity promise</p>
            <h2 id="vanity-promise-title-fallback">
              What goes into a bra <em>you can trust?</em>
            </h2>
            <p className="vanity-promise__fallback-intro">
              From the first pattern piece to the plain parcel at your door, care is
              built into every stage.
            </p>
            <p className="vanity-promise__fallback-note" role="status">
              {fallbackMessage(mode)}
            </p>
          </header>

          <div className="vanity-promise__fallback-layout">
            <ol className="vanity-promise__fallback-steps">
              {STORY_STEPS.slice(0, -1).map((step, index) => (
                <li key={step.title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <small>{step.benefit}</small>
                  </div>
                </li>
              ))}
            </ol>

            <aside className="vanity-promise__fallback-result">
              <div className="vanity-promise__fallback-image">
                <span>Discreetly packed</span>
                <img
                  src={BOX_FRONT_URL}
                  alt="Vanity packaging shown without its plain outer courier wrap"
                  loading="lazy"
                />
              </div>
              <p className="vanity-promise__eyebrow">The result</p>
              <h3>{STORY_STEPS[7].title}</h3>
              <p>{STORY_STEPS[7].description}</p>

              <div className="vanity-promise__fallback-facts">
                <span>
                  <b>{catalog.count}</b>{' '}
                  {catalog.count === 1 ? 'live style' : 'live styles'}
                </span>
                <span>
                  <b>{catalog.bandLabel}</b>
                </span>
                <span>
                  <b>14-day</b> size exchange
                </span>
              </div>

              <div className="vanity-promise__fallback-actions">
                <Link className="vanity-promise__button vanity-promise__button--solid" to="/shop">
                  Shop the collection
                </Link>
                <Link className="vanity-promise__button vanity-promise__button--line" to="/size-guide">
                  Find my size
                </Link>
              </div>
            </aside>
          </div>
        </div>
      )}

      <span
        ref={endAnchorRef}
        id="vanity-promise-end"
        className="vanity-promise__end-anchor"
        tabIndex={-1}
        aria-label="End of the Vanity Promise story"
      />
    </section>
  );
};

export default VanityPromiseStory;
