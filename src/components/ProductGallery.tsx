import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../types/product';

export function ProductGallery({ product, compact = false }: { product: Product; compact?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const photos = [{ src: product.whiteBgImage, label: 'Studio Cut' }];
  if (product.hoverImage && product.hoverImage !== product.whiteBgImage) {
    photos.push({ src: product.hoverImage, label: 'Macro & Detail' });
  }
  const currentIndex = Math.min(activeIndex, photos.length - 1);

  const goTo = (index: number) => {
    const element = viewport.current;
    if (!element) return;
    const next = Math.max(0, Math.min(index, photos.length - 1));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  return (
    <section aria-label={`${product.name} photos`} className="min-w-0">
      <div className="relative overflow-hidden rounded-3xl border border-crimson/12 bg-white">
        <div
          ref={viewport}
          tabIndex={photos.length > 1 ? 0 : undefined}
          role="group"
          aria-label="Product images"
          onScroll={(event) => {
            const { scrollLeft, clientWidth } = event.currentTarget;
            if (clientWidth) setActiveIndex(Math.max(0, Math.round(scrollLeft / clientWidth)));
          }}
          onKeyDown={(event) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            goTo(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crimson [&::-webkit-scrollbar]:hidden"
        >
          {photos.map((photo, index) => (
            <div key={photo.src} className={`aspect-[4/3] w-full shrink-0 snap-start snap-always ${index === 0 ? (compact ? 'p-3' : 'p-6 sm:p-10') : ''}`}>
              <img src={photo.src} alt={`${product.name} — ${photo.label}`} referrerPolicy="no-referrer" draggable={false} loading={index === 0 ? 'eager' : 'lazy'} className={`h-full w-full ${index === 0 ? 'object-contain' : 'object-cover'}`} />
            </div>
          ))}
        </div>
        {photos.length > 1 && (
          <>
            <button type="button" aria-label="Previous product image" onClick={() => goTo(currentIndex - 1)} disabled={currentIndex === 0} className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-crimson/10 bg-white/90 text-ink shadow-sm hover:bg-white disabled:opacity-35 sm:left-3">
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label="Next product image" onClick={() => goTo(currentIndex + 1)} disabled={currentIndex === photos.length - 1} className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-crimson/10 bg-white/90 text-ink shadow-sm hover:bg-white disabled:opacity-35 sm:right-3">
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>
      {photos.length > 1 && (
        <div className="space-y-2 px-1 pt-3">
          <div role="group" aria-label="Choose product image" className="flex flex-wrap gap-2">
            {photos.map(({ src, label }, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Show ${label}`}
                aria-pressed={index === currentIndex}
                onClick={() => goTo(index)}
                className="size-16 overflow-hidden rounded-xl border-2 border-crimson/15 bg-white hover:border-crimson/50 aria-pressed:border-crimson sm:size-20"
              >
                <img src={src} alt="" referrerPolicy="no-referrer" draggable={false} className={`h-full w-full ${index === 0 ? 'object-contain p-1' : 'object-cover'}`} />
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-xs font-medium text-muted">{photos[currentIndex].label}</p>
        </div>
      )}
    </section>
  );
}
