import { useEffect, useState } from 'react';
import { Check, ChevronRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { remainingProductStock, useCart } from '../context/CartContext';
import { animateAddToBag } from '../lib/animateAddToBag';
import { availableProductSizes, colorsForSize, normalizeSize, splitBraSize } from '../lib/braSizing';
import { whatsAppOrderLink } from '../lib/fulfillment';
import type { CartItem, Product } from '../types/product';
import { FulfillmentOptions } from './FulfillmentOptions';
import { ProductOrderSheet } from './ProductOrderSheet';
import { ProductSizeSheet } from './ProductSizeSheet';

interface Props {
  product: Product;
  preferredSize?: string;
  onViewBag?: () => void;
}

export function ProductPurchase({ product, preferredSize = '', onViewBag }: Props) {
  const { addItemsToCart, itemCount, items, openCart, fulfillment } = useCart();
  const sizes = availableProductSizes(product);
  const preferred = normalizeSize(preferredSize);
  const [size, setSize] = useState(sizes.includes(preferred) ? preferred : '');
  const [color, setColor] = useState(() => sizes.includes(preferred) ? colorsForSize(product, preferred)[0]?.name ?? '' : '');
  const [sheet, setSheet] = useState<'size' | 'calculator' | 'order' | null>(null);
  const [added, setAdded] = useState(0);
  const [pendingAdd, setPendingAdd] = useState<{ origin: DOMRect; quantity: number; expectedCount: number } | null>(null);

  useEffect(() => {
    if (!pendingAdd) return;
    setPendingAdd(null);
    if (itemCount >= pendingAdd.expectedCount) {
      setAdded(pendingAdd.quantity);
      animateAddToBag(pendingAdd.origin, product.whiteBgImage);
    }
  }, [itemCount, pendingAdd, product.whiteBgImage]);

  const availableColors = product.colors.filter((option) => sizes.some((size) => colorsForSize(product, size).includes(option)));
  const selectedColor = availableColors.find((option) => option.name === color) ?? availableColors[0];
  const colourSizes = sizes.filter((size) => selectedColor && colorsForSize(product, size).includes(selectedColor));
  const selectedSize = colourSizes.includes(size) ? size : '';
  const remainingStock = remainingProductStock(product, items);
  const selection = selectedSize && selectedColor ? [{ product, size: selectedSize, color: selectedColor.name, quantity: 1 }] : [];

  const addSelection = (lines: CartItem[], button: HTMLButtonElement) => {
    const quantity = lines.reduce((total, line) => total + line.quantity, 0);
    setPendingAdd({ origin: button.getBoundingClientRect(), quantity, expectedCount: itemCount + quantity });
    addItemsToCart(lines);
    setSheet(null);
  };

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">Colour</legend>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((option) => (
            <button key={option.name} type="button" aria-pressed={selectedColor === option} disabled={!availableColors.includes(option)} onClick={() => {
              setColor(option.name);
              if (!colorsForSize(product, size).includes(option)) setSize('');
            }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-crimson/15 px-3 text-sm text-ink hover:border-crimson/50 aria-pressed:border-ink aria-pressed:ring-1 aria-pressed:ring-ink disabled:opacity-40">
              <span aria-hidden="true" className="size-5 shrink-0 rounded-full border border-black/15" style={{ backgroundColor: option.hex }} />
              {option.name}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <button type="button" aria-haspopup="dialog" onClick={() => setSheet('size')} disabled={!colourSizes.length} className="flex min-h-14 w-full items-center gap-4 rounded-2xl border border-crimson/15 bg-white px-4 text-left text-ink hover:border-crimson/50 disabled:opacity-50">
          <span className="text-sm font-semibold">Size</span>
          <span className="mr-auto text-sm">{selectedSize || 'Select'}</span>
          <ChevronRight aria-hidden="true" className="size-4 text-muted" />
        </button>
        {sizes.some(splitBraSize) && (
          <div className="flex flex-wrap items-center gap-x-3 text-xs font-medium text-crimson">
            <button type="button" onClick={() => setSheet('calculator')} className="min-h-10 underline underline-offset-4">Not sure? Find your size</button>
            <span aria-hidden="true">·</span>
            <Link to="/size-guide" onClick={onViewBag} className="inline-flex min-h-10 items-center underline underline-offset-4">Size chart</Link>
          </div>
        )}
      </div>

      {sizes.length > 0 && (
        <button type="button" aria-haspopup="dialog" disabled={remainingStock === 0} onClick={() => setSheet('order')} className="flex w-full items-center gap-3 rounded-2xl border border-crimson/15 bg-white p-3.5 text-left hover:border-crimson/50 disabled:opacity-45">
          <span aria-hidden="true" className="flex shrink-0 -space-x-2">
            {availableColors.slice(0, 3).map((option) => <span key={option.name} className="size-5 rounded-full border-2 border-white ring-1 ring-black/10" style={{ backgroundColor: option.hex }} />)}
          </span>
          <span className="flex-1">
            <span className="block text-sm font-semibold text-ink">Buying more than one?</span>
            <span className="mt-0.5 block text-xs leading-relaxed text-muted">Mix colours and sizes in one order.</span>
          </span>
          <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted" />
        </button>
      )}

      <FulfillmentOptions />

      {sizes.length ? (
        <div className="space-y-2.5">
          <button type="button" onClick={(event) => selection.length ? addSelection(selection, event.currentTarget) : setSheet('size')} disabled={remainingStock === 0} className="min-h-12 w-full rounded-full bg-crimson px-4 py-3 text-sm font-semibold text-white hover:bg-rose disabled:opacity-45">
            {remainingStock === 0 ? 'Available stock already in bag' : selectedSize ? 'Add to bag' : 'Select size'}
          </button>
          {selection.length > 0 && (
            <a href={whatsAppOrderLink(selection, fulfillment)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-emerald-800/25 px-4 text-sm font-semibold text-emerald-800 hover:bg-emerald-50">
              <MessageCircle aria-hidden="true" className="size-4" /> Order on WhatsApp
            </a>
          )}
        </div>
      ) : <p className="text-sm text-muted">This style is currently out of stock.</p>}

      <div role="status">
        {added > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-x-3 rounded-xl bg-cream px-3 text-sm text-ink">
            <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-crimson" /> {added} {added === 1 ? 'item' : 'items'} added to bag</span>
            <button type="button" onClick={() => {
              onViewBag?.();
              openCart();
            }} className="min-h-11 font-semibold text-crimson underline underline-offset-4">View bag</button>
          </div>
        )}
      </div>

      {(sheet === 'size' || sheet === 'calculator') && (
        <ProductSizeSheet product={product} sizes={colourSizes} initialSize={selectedSize} startWithCalculator={sheet === 'calculator'} onClose={() => setSheet(null)} onConfirm={(selection) => {
          setSize(selection);
          setSheet(null);
        }} />
      )}
      {sheet === 'order' && (
        <ProductOrderSheet product={product} sizes={sizes} initialSize={selectedSize} remainingStock={remainingStock} onClose={() => setSheet(null)} onAdd={addSelection} />
      )}
    </div>
  );
}
