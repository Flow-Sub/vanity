import type { Product } from '../types/product';

export const CHART_CUPS = ['A', 'B', 'C', 'D', 'DD'] as const;

export const BRA_SIZE_CHART = Array.from({ length: 11 }, (_, index) => {
  const band = 30 + index * 2;
  return {
    band,
    underbustMin: band - 5,
    underbustMax: band - 4,
    bust: CHART_CUPS.map((_, cupIndex) => band + cupIndex),
  };
});

export function normalizeSize(size: string): string {
  const clean = size.trim().toUpperCase();
  const match = clean.match(/^(\d+)\s*[-/]?\s*([A-Z]+)$/);
  return match ? `${match[1]}${match[2]}` : clean;
}

export function splitBraSize(size: string) {
  const match = normalizeSize(size).match(/^(\d+)([A-Z]+)$/);
  return match ? { band: Number(match[1]), cup: match[2] } : null;
}

export function sortSizes(sizes: string[]): string[] {
  return [...new Set(sizes.map(normalizeSize).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

export function colorsForSize(product: Product, size: string) {
  return product.colors.filter((color) =>
    color.sizes === undefined || color.sizes.some((option) => normalizeSize(option) === size),
  );
}

export function availableProductSizes(product: Product): string[] {
  return product.inStock
    ? sortSizes(product.availableSizes).filter((size) => colorsForSize(product, size).length > 0)
    : [];
}

export function calculateBraSize(underbust: number, bust: number): string | null {
  if (!Number.isFinite(underbust) || !Number.isFinite(bust) || bust < underbust) return null;

  const roundedUnderbust = Math.round(underbust);
  const row = BRA_SIZE_CHART.find(({ underbustMin, underbustMax }) =>
    roundedUnderbust >= underbustMin && roundedUnderbust <= underbustMax,
  );
  if (!row) return null;

  const cup = CHART_CUPS[row.bust.indexOf(Math.round(bust))];
  return cup ? `${row.band}${cup}` : null;
}
