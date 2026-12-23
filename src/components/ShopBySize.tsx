import { useId, useState } from 'react';
import { Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sortSizes } from '../lib/braSizing';

interface Props {
  sizes: string[];
  selectedSize?: string;
  onSelect?: (size: string) => void;
}

export function ShopBySize({ sizes, selectedSize, onSelect }: Props) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const sorted = sortSizes(sizes);
  const firstSizes = sorted.slice(0, 12);
  const showSelected = selectedSize && sorted.includes(selectedSize) && !firstSizes.includes(selectedSize);
  const previewSizes = showSelected ? sortSizes([...firstSizes.slice(0, 11), selectedSize]) : firstSizes;
  const visible = expanded ? sorted : previewSizes;

  return (
    <section aria-labelledby={id} className="rounded-2xl border border-crimson/15 bg-blush/50 p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 id={id} className="text-2xl font-semibold text-ink">Shop by size</h2>
        <Link to="/size-guide" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-crimson underline underline-offset-4">
          <Ruler aria-hidden="true" className="size-4" />
          Find my size
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {onSelect && (
          <button type="button" aria-pressed={!selectedSize} onClick={() => onSelect('')} className="size-chip">
            All sizes
          </button>
        )}
        {visible.map((size) => onSelect ? (
          <button key={size} type="button" aria-pressed={selectedSize === size} onClick={() => onSelect(size)} className="size-chip">
            {size}
          </button>
        ) : (
          <Link key={size} to={`/shop?size=${encodeURIComponent(size)}`} className="size-chip">
            {size}
          </Link>
        ))}
        {sorted.length > firstSizes.length && (
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="min-h-11 px-2 text-sm font-semibold text-crimson underline underline-offset-4">
            {expanded ? 'Show fewer sizes' : 'Show more sizes'}
          </button>
        )}
        {!sorted.length && <p className="text-sm text-muted">There are no sizes in stock here right now.</p>}
      </div>
    </section>
  );
}
