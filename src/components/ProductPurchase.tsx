import { useRef, useState } from 'react';
import { Check, Ruler } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { availableProductSizes, colorsForSize, normalizeSize, sortSizes, splitBraSize } from '../lib/braSizing';
import type { Product } from '../types/product';
import { BraSizeCalculator } from './BraSizeCalculator';

interface Props {
  product: Product;
  preferredSize?: string;
  onViewBag?: () => void;
}

export function ProductPurchase({ product, preferredSize = '', onViewBag }: Props) {
  const { addToCart, openCart } = useCart();
  const sizes = availableProductSizes(product);
  const preferred = normalizeSize(preferredSize);
  const initialSize = sizes.includes(preferred) ? preferred : '';
  const initialBra = splitBraSize(initialSize);
  const [band, setBand] = useState<number | null>(initialBra?.band ?? null);
  const [cup, setCup] = useState(initialBra?.cup ?? '');
  const [otherSize, setOtherSize] = useState(initialBra ? '' : initialSize);
  const [color, setColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState<{ size: string; color: string; quantity: number } | null>(null);
  const calculator = useRef<HTMLDetailsElement>(null);
  const calculatorToggle = useRef<HTMLElement>(null);

  const configuredSizes = sortSizes(product.availableSizes);
  const braSizes = configuredSizes.flatMap((size) => {
    const bra = splitBraSize(size);
    return bra ? [{ ...bra, size }] : [];
  });
  const bands = [...new Set(braSizes.map((size) => size.band))];
  const cups = [...new Set(braSizes.map((size) => size.cup))].sort();
  const otherSizes = configuredSizes.filter((size) => !splitBraSize(size));
  const availableBands = bands.filter((option) => braSizes.some((size) => size.band === option && sizes.includes(size.size)));
  const selectedBand = otherSize ? null : band ?? (availableBands.length === 1 && !otherSizes.length ? availableBands[0] : null);
  const availableCups = cups.filter((option) => selectedBand
    ? sizes.includes(`${selectedBand}${option}`)
    : braSizes.some((size) => size.cup === option && sizes.includes(size.size)),
  );
  const selectedCup = availableCups.includes(cup) ? cup : availableCups.length === 1 ? availableCups[0] : '';
  const candidate = otherSize || (selectedBand && selectedCup ? `${selectedBand}${selectedCup}` : '');
  const selectedSize = sizes.includes(candidate) ? candidate : '';
  const availableColors = selectedSize ? colorsForSize(product, selectedSize) : [];
  const selectedColor = availableColors.some((option) => option.name === color)
    ? color
    : availableColors.length === 1 ? availableColors[0].name : '';

  const applySize = (size: string) => {
    const bra = splitBraSize(size);
    setBand(bra?.band ?? null);
    setCup(bra?.cup ?? '');
    setOtherSize(bra ? '' : size);
    if (calculator.current?.open) {
      calculator.current.open = false;
      calculatorToggle.current?.focus();
    }
  };

  const addSelection = () => {
    if (!selectedSize || !selectedColor) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setAdded({ size: selectedSize, color: selectedColor, quantity });
  };

  return (
    <div className="space-y-4">
      {bands.length > 0 && (
        <>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <fieldset className="min-w-0 space-y-2">
              <legend className="text-sm font-semibold text-ink">Band size</legend>
              <div className="flex flex-wrap gap-2">
                {bands.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="size-chip"
                    aria-pressed={selectedBand === option}
                    disabled={!availableBands.includes(option)}
                    onClick={() => {
                      setBand(option);
                      setOtherSize('');
                      setCup(sizes.includes(`${option}${selectedCup}`) ? selectedCup : '');
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0 space-y-2">
              <legend className="text-sm font-semibold text-ink">Cup size</legend>
              {cups.length === 1 ? (
                <span className="inline-flex min-h-11 items-center rounded-lg border border-crimson/15 bg-cream px-4 text-sm text-ink">
                  {cups[0]} cup
                </span>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {cups.map((option) => (
                    <button key={option} type="button" className="size-chip" aria-pressed={!otherSize && selectedCup === option} disabled={!availableCups.includes(option)} onClick={() => {
                      setCup(option);
                      setOtherSize('');
                    }}>
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </fieldset>
          </div>
          <details ref={calculator} className="group">
            <summary ref={calculatorToggle} className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-sm font-semibold text-crimson underline underline-offset-4 [&::-webkit-details-marker]:hidden">
              <Ruler aria-hidden="true" className="size-4" />
              Calculate my bra size
            </summary>
            <BraSizeCalculator availableSizes={sizes} onUseSize={applySize} />
          </details>
        </>
      )}

      {otherSizes.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-ink">{bands.length ? 'Other sizes' : 'Size'}</legend>
          <div className="flex flex-wrap gap-2">
            {otherSizes.map((size) => (
              <button key={size} type="button" className="size-chip" aria-pressed={selectedSize === size} disabled={!sizes.includes(size)} onClick={() => applySize(size)}>
                {size}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {product.colors.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold text-ink">Color</legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((option) => (
              <button
                key={option.name}
                type="button"
                className="size-chip gap-2"
                aria-pressed={selectedColor === option.name}
                disabled={!availableColors.includes(option)}
                onClick={() => setColor(option.name)}
              >
                <span aria-hidden="true" className="size-4 rounded-full border border-black/25" style={{ backgroundColor: option.hex }} />
                {option.name}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-xl border border-crimson/20 bg-white">
          <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity((count) => Math.max(1, count - 1))} className="size-11 text-muted disabled:opacity-40">−</button>
          <span className="min-w-6 text-center text-sm font-medium tabular-nums">{quantity}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((count) => count + 1)} className="size-11 text-muted">+</button>
        </div>
        <button type="button" onClick={addSelection} disabled={!selectedSize || !selectedColor} className="min-h-12 min-w-36 flex-1 rounded-xl bg-crimson px-4 py-3 text-sm font-semibold text-white hover:bg-rose disabled:bg-crimson/10 disabled:text-crimson">
          Add to bag
        </button>
      </div>
      <p className="text-sm text-muted">
        {!sizes.length ? 'This style is currently out of stock.' : !selectedSize ? 'Choose your size to see available colors.' : !selectedColor ? `Choose a color for size ${selectedSize}.` : `${selectedSize} · ${selectedColor}`}
      </p>
      <div role="status">
        {added && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-crimson/15 bg-blush/55 px-3 py-1.5 text-sm text-ink">
            <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-crimson" /> Added to bag · {added.quantity} × {added.size} · {added.color}</span>
            <button type="button" onClick={() => {
              onViewBag?.();
              openCart();
            }} className="min-h-11 font-semibold text-crimson underline underline-offset-4">View bag</button>
          </div>
        )}
      </div>
    </div>
  );
}
