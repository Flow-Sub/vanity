import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculateBraSize } from '../lib/braSizing';

interface Props {
  availableSizes?: string[];
  onUseSize?: (size: string) => void;
}

export function BraSizeCalculator({ availableSizes, onUseSize }: Props) {
  const id = useId();
  const [underbust, setUnderbust] = useState('');
  const [bust, setBust] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const size = submitted ? calculateBraSize(Number(underbust), Number(bust)) : null;
  const canUseSize = size && availableSizes?.includes(size) && onUseSize;
  const inputClass = 'mt-2 w-full min-h-11 rounded-lg border border-crimson/25 bg-white px-3 text-ink';

  return (
    <form
      className="space-y-4 rounded-2xl border border-crimson/15 bg-blush/55 p-4 sm:p-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      aria-label="Bra size calculator"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          Underbust (inches)
          <input
            name="underbust"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="any"
            required
            value={underbust}
            onChange={(event) => {
              setUnderbust(event.target.value);
              setSubmitted(false);
            }}
            aria-describedby={`${id}-underbust`}
            className={inputClass}
          />
          <span id={`${id}-underbust`} className="mt-1.5 block text-xs font-normal leading-relaxed text-muted">
            Wrap the tape snugly and level around your ribcage, just below your bust.
          </span>
        </label>
        <label className="block text-sm font-semibold text-ink">
          Full bust (inches)
          <input
            name="bust"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="any"
            required
            value={bust}
            onChange={(event) => {
              setBust(event.target.value);
              setSubmitted(false);
            }}
            aria-describedby={`${id}-bust`}
            className={inputClass}
          />
          <span id={`${id}-bust`} className="mt-1.5 block text-xs font-normal leading-relaxed text-muted">
            Wrap the tape around the fullest part of your bust without pulling it tight.
          </span>
        </label>
      </div>

      <button type="submit" className="min-h-11 rounded-full bg-crimson px-5 text-sm font-semibold text-white hover:bg-rose">
        Calculate my size
      </button>
      <div role="status">
        {submitted && !size && (
          <p className="text-sm text-crimson">
            These measurements fall outside Vanity’s chart. Recheck both measurements in inches.
          </p>
        )}
        {size && (
          <p className="text-sm text-ink">
            Suggested size <strong className="ml-1 text-lg text-crimson">{size}</strong>
            {availableSizes && !canUseSize && <span className="block text-muted">This style is currently unavailable in {size}.</span>}
          </p>
        )}
      </div>
      {size && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {canUseSize && (
            <button type="button" onClick={() => onUseSize(size)} className="min-h-11 rounded-full border border-crimson px-4 text-sm font-semibold text-crimson">
              Use size {size}
            </button>
          )}
          <Link to={`/shop?size=${encodeURIComponent(size)}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-crimson underline underline-offset-4">
            Shop size {size}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      )}
    </form>
  );
}
