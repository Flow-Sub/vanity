import { useRef, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { colorsForSize, splitBraSize } from '../lib/braSizing';
import { formatPrice } from '../lib/fulfillment';
import type { CartItem, Product } from '../types/product';
import { PurchaseSheet } from './PurchaseSheet';

type SizeRow = { id: number; band: number; size: string; quantities: Record<string, number> };

export function ProductOrderSheet({ product, sizes, initialSize, remainingStock, onClose, onAdd }: {
  product: Product;
  sizes: string[];
  initialSize: string;
  remainingStock: number;
  onClose: () => void;
  onAdd: (items: CartItem[], button: HTMLButtonElement) => void;
}) {
  const [rows, setRows] = useState<SizeRow[]>([{ id: 0, band: splitBraSize(initialSize)?.band ?? 0, size: initialSize, quantities: {} }]);
  const nextId = useRef(1);
  const braSizes = sizes.flatMap((size) => {
    const bra = splitBraSize(size);
    return bra ? [{ ...bra, size }] : [];
  });
  const bands = [...new Set(braSizes.map((size) => size.band))];
  const otherSizes = sizes.filter((size) => !splitBraSize(size));
  const usedSizes = rows.map((row) => row.size).filter(Boolean);
  const lines = rows.flatMap(({ size, quantities }) => sizes.includes(size) ? colorsForSize(product, size).flatMap(({ name }) =>
    quantities[name] > 0 ? [{ product, size, color: name, quantity: quantities[name] }] : [],
  ) : []);
  const pieces = lines.reduce((total, item) => total + item.quantity, 0);
  const fieldClass = 'min-h-11 min-w-0 rounded-xl border border-crimson/15 bg-white px-2 py-1 text-base sm:text-sm';

  const updateRow = (id: number, fields: Partial<SizeRow>) => {
    setRows((current) => current.map((row) => row.id === id ? { ...row, ...fields } : row));
  };

  return (
    <PurchaseSheet title="Build your order" onClose={onClose} footer={
      <>
        <div aria-live="polite">
          <div className="text-lg font-semibold">{pieces} {pieces === 1 ? 'piece' : 'pieces'}</div>
          <div className="text-sm text-muted">{formatPrice(pieces * product.price)}</div>
        </div>
        <button type="button" disabled={!pieces || pieces > remainingStock} onClick={(event) => onAdd(lines, event.currentTarget)} className="min-h-12 rounded-full bg-crimson px-6 text-sm font-semibold text-white hover:bg-rose disabled:opacity-45">
          Add to bag
        </button>
      </>
    }>
      <p className="mb-4 text-sm leading-relaxed text-muted">Choose a size and set the quantity for each colour. Add everything to your bag in one tap.</p>
      <div className="space-y-3">
        {rows.map((row, index) => {
          const allowedColors = colorsForSize(product, row.size);
          const rowReady = sizes.includes(row.size);
          const cups = braSizes.filter((size) => size.band === row.band);
          const isUsed = (size: string) => size !== row.size && usedSizes.includes(size);

          return (
            <fieldset key={row.id} className="space-y-3 rounded-2xl border border-crimson/12 p-3 sm:p-4">
              <legend className="sr-only">Size selection {index + 1}</legend>
              <div className="flex flex-wrap items-center gap-2">
                <span className="pr-1 text-sm font-semibold">Size</span>
                {bands.length > 0 && (
                  <>
                    <select aria-label={`Band for size ${index + 1}`} className={fieldClass} value={row.band} onChange={(event) => {
                      const band = Number(event.target.value);
                      const choices = braSizes.filter((entry) => entry.band === band && !isUsed(entry.size));
                      updateRow(row.id, { band, size: choices.length === 1 ? choices[0].size : '', quantities: {} });
                    }}>
                      <option value={0}>Band</option>
                      {bands.map((band) => (
                        <option key={band} value={band} disabled={braSizes.filter((entry) => entry.band === band).every((entry) => isUsed(entry.size))}>{band}</option>
                      ))}
                    </select>
                    <select aria-label={`Cup for size ${index + 1}`} className={fieldClass} disabled={!row.band} value={row.band ? row.size : ''} onChange={(event) => updateRow(row.id, { size: event.target.value, quantities: {} })}>
                      <option value="">Cup</option>
                      {cups.map(({ size, cup }) => <option key={size} value={size} disabled={isUsed(size)}>{cup}</option>)}
                    </select>
                  </>
                )}
                {otherSizes.length > 0 && (
                  <select aria-label={`Size ${index + 1}`} className={fieldClass} value={row.band ? '' : row.size} onChange={(event) => updateRow(row.id, { band: 0, size: event.target.value, quantities: {} })}>
                    <option value="">{bands.length ? 'Other' : 'Select size'}</option>
                    {otherSizes.map((size) => <option key={size} value={size} disabled={isUsed(size)}>{size}</option>)}
                  </select>
                )}
                {rows.length > 1 && (
                  <button type="button" aria-label={`Remove size ${index + 1}`} className="ml-auto grid size-10 place-items-center rounded-full text-muted hover:bg-cream" onClick={() => setRows((current) => current.filter(({ id }) => id !== row.id))}>
                    <X aria-hidden="true" className="size-4" />
                  </button>
                )}
              </div>
              <div className={`grid gap-2 ${product.colors.length === 1 ? 'grid-cols-1' : 'grid-cols-2'} ${product.colors.length > 2 ? 'min-[360px]:grid-cols-3' : ''}`}>
                {product.colors.map((color) => {
                  const available = rowReady && allowedColors.includes(color);
                  const quantity = row.quantities[color.name] ?? 0;
                  const updateQuantity = (count: number) => updateRow(row.id, { quantities: { ...row.quantities, [color.name]: count } });

                  return (
                    <div key={color.name} className="min-w-0 rounded-xl bg-cream px-1 py-2 text-center sm:p-2">
                      <div className="flex min-h-7 items-center justify-center gap-1 text-xs font-medium leading-tight [overflow-wrap:anywhere]">
                        <span aria-hidden="true" className="size-3 shrink-0 rounded-full border border-black/15" style={{ backgroundColor: color.hex }} />
                        {color.name}
                      </div>
                      <div className="mt-1 flex h-11 items-center justify-between rounded-full border border-crimson/10 bg-white" aria-label={`Quantity for ${color.name}${row.size ? `, ${row.size}` : ''}`}>
                        <button type="button" aria-label={`Decrease ${color.name}${row.size ? ` ${row.size}` : ''}`} disabled={!available || quantity === 0} onClick={() => updateQuantity(quantity - 1)} className="grid h-full w-[38%] place-items-center rounded-full disabled:opacity-30">
                          <Minus aria-hidden="true" className="size-3.5" />
                        </button>
                        <span className="text-sm tabular-nums">{quantity}</span>
                        <button type="button" aria-label={`Increase ${color.name}${row.size ? ` ${row.size}` : ''}`} disabled={!available || pieces >= remainingStock} onClick={() => updateQuantity(quantity + 1)} className="grid h-full w-[38%] place-items-center rounded-full disabled:opacity-30">
                          <Plus aria-hidden="true" className="size-3.5" />
                        </button>
                      </div>
                      {rowReady && !available && <p className="mt-1 text-[10px] text-muted">Unavailable</p>}
                    </div>
                  );
                })}
              </div>
              {!rowReady && <p className="text-xs text-muted">Choose a size to add quantities.</p>}
            </fieldset>
          );
        })}
      </div>
      <button type="button" disabled={rows.length >= sizes.length} onClick={() => {
        const id = nextId.current++;
        setRows((current) => [...current, { id, band: 0, size: '', quantities: {} }]);
      }} className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-crimson/15 px-4 text-sm font-semibold text-ink hover:bg-cream disabled:opacity-40">
        <Plus aria-hidden="true" className="size-4" /> Add another size
      </button>
      {pieces >= remainingStock && <p className="mt-2 text-xs text-muted">{remainingStock ? `Up to ${remainingStock} more available for your bag.` : 'You have all available stock in your bag.'}</p>}
    </PurchaseSheet>
  );
}
