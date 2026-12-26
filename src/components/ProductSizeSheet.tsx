import { useState } from 'react';
import { sortSizes, splitBraSize } from '../lib/braSizing';
import { formatPrice } from '../lib/fulfillment';
import type { Product } from '../types/product';
import { BraSizeCalculator } from './BraSizeCalculator';
import { PurchaseSheet } from './PurchaseSheet';

export function ProductSizeSheet({ product, sizes, initialSize, startWithCalculator, onClose, onConfirm }: {
  product: Product;
  sizes: string[];
  initialSize: string;
  startWithCalculator: boolean;
  onClose: () => void;
  onConfirm: (size: string) => void;
}) {
  const initialBra = splitBraSize(initialSize);
  const [showCalculator, setShowCalculator] = useState(startWithCalculator);
  const [band, setBand] = useState(initialBra?.band ?? 0);
  const [cup, setCup] = useState(initialBra?.cup ?? '');
  const [otherSize, setOtherSize] = useState(initialBra ? '' : initialSize);

  const configuredSizes = sortSizes(product.availableSizes);
  const braSizes = configuredSizes.map(splitBraSize).filter((size) => size !== null);
  const bands = [...new Set(braSizes.map((size) => size.band))];
  const cups = [...new Set(braSizes.map((size) => size.cup))].sort();
  const otherSizes = configuredSizes.filter((size) => !splitBraSize(size));
  const enabledBands = bands.filter((value) => sizes.some((size) => splitBraSize(size)?.band === value));
  const selectedBand = otherSize ? 0 : band || (enabledBands.length === 1 && !otherSizes.length ? enabledBands[0] : 0);
  const enabledCups = cups.filter((value) => selectedBand
    ? sizes.includes(`${selectedBand}${value}`)
    : sizes.some((size) => splitBraSize(size)?.cup === value));
  const selectedCup = enabledCups.includes(cup) ? cup : enabledCups.length === 1 ? enabledCups[0] : '';
  const candidate = otherSize || `${selectedBand}${selectedCup}`;
  const chosenSize = sizes.includes(candidate) ? candidate : '';

  return (
    <PurchaseSheet title="Select your size" onClose={onClose} footer={
      <>
        <div className="mr-auto">
          <div className="text-xs text-muted">Your size</div>
          <div className="text-base font-semibold">{chosenSize || '—'}</div>
        </div>
        <span className="whitespace-nowrap text-sm font-semibold">{formatPrice(product.price)}</span>
        <button type="button" disabled={!chosenSize} onClick={() => onConfirm(chosenSize)} className="min-h-12 rounded-full bg-crimson px-4 text-sm font-semibold text-white hover:bg-rose disabled:opacity-45 sm:px-6">
          Confirm size
        </button>
      </>
    }>
      {bands.length > 0 && (
        <button type="button" aria-expanded={showCalculator} onClick={() => setShowCalculator(!showCalculator)} className="mb-4 inline-flex min-h-9 items-center text-sm font-semibold text-crimson underline underline-offset-4">
          {showCalculator ? 'Hide size calculator' : 'Not sure? Find your size'}
        </button>
      )}
      {showCalculator && (
        <div className="mb-5">
          <BraSizeCalculator availableSizes={sizes} onUseSize={(size) => {
            const bra = splitBraSize(size);
            setBand(bra?.band ?? 0);
            setCup(bra?.cup ?? '');
            setOtherSize(bra ? '' : size);
            setShowCalculator(false);
          }} />
        </div>
      )}
      <div className="space-y-5">
        {bands.length > 0 && (
          <>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Band</legend>
              <div className="grid grid-cols-5 gap-x-1 gap-y-2">
                {bands.map((value) => (
                  <button key={value} type="button" aria-pressed={selectedBand === value} disabled={!enabledBands.includes(value)} onClick={() => {
                    setBand(value);
                    setOtherSize('');
                    setCup(sizes.includes(`${value}${selectedCup}`) ? selectedCup : '');
                  }} className="relative min-h-12 rounded-lg font-serif text-xl leading-none text-muted hover:bg-cream aria-pressed:bg-cream aria-pressed:text-crimson aria-pressed:after:absolute aria-pressed:after:inset-x-1/3 aria-pressed:after:bottom-1 aria-pressed:after:h-0.5 aria-pressed:after:rounded-full aria-pressed:after:bg-crimson disabled:opacity-35">
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Cup</legend>
              <div className="flex flex-wrap gap-1 rounded-3xl border border-crimson/10 p-1">
                {cups.map((value) => (
                  <button key={value} type="button" aria-pressed={!otherSize && selectedCup === value} disabled={!enabledCups.includes(value)} onClick={() => {
                    setCup(value);
                    setOtherSize('');
                  }} className="min-h-11 min-w-10 flex-1 rounded-full px-2 text-sm font-semibold text-muted hover:bg-cream aria-pressed:bg-crimson aria-pressed:text-white disabled:opacity-35">
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>
          </>
        )}
        {otherSizes.length > 0 && (
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">{bands.length ? 'Other sizes' : 'Size'}</legend>
            <div className="flex flex-wrap gap-2">
              {otherSizes.map((size) => (
                <button key={size} type="button" className="size-chip" disabled={!sizes.includes(size)} aria-pressed={otherSize === size} onClick={() => setOtherSize(size)}>{size}</button>
              ))}
            </div>
          </fieldset>
        )}
      </div>
    </PurchaseSheet>
  );
}
