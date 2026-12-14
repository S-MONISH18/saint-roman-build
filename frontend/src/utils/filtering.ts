import { FilterState, Product } from '../types';

export const EMPTY_FILTER: FilterState = {
  silhouettes: [],
  bandSizes: [],
  sizes: [],
  colors: [],
  priceTier: null,
  fabrics: [],
  sortBy: 'Recommended',
};

export function countActiveFilters(filter: FilterState): number {
  return (
    filter.silhouettes.length +
    filter.bandSizes.length +
    filter.sizes.length +
    filter.colors.length +
    filter.fabrics.length +
    (filter.priceTier ? 1 : 0)
  );
}

/**
 * Applies RefineFilter criteria and sorting consistently across Category, Offer,
 * and Search result screens.
 */
export function applyProductFilters(
  source: Product[],
  filter: FilterState,
  sortPriceAscOverride?: boolean,
): Product[] {
  let list = [...source];

  if (filter.silhouettes.length > 0) {
    list = list.filter(p =>
      filter.silhouettes.some(s => {
        const needle = s.toLowerCase().replace(/s$/, '');
        return (
          p.subcategory.toLowerCase().includes(needle) ||
          p.title.toLowerCase().includes(needle) ||
          p.description.toLowerCase().includes(needle)
        );
      }),
    );
  }

  if (filter.bandSizes.length > 0) {
    list = list.filter(p =>
      p.sizes.some(sz => filter.bandSizes.some(band => sz.startsWith(band))),
    );
  }

  if (filter.sizes.length > 0) {
    list = list.filter(p =>
      p.sizes.some(sz => filter.sizes.includes(sz)),
    );
  }

  if (filter.colors.length > 0) {
    list = list.filter(p =>
      p.colors.some(c =>
        filter.colors.some(fc => c.name.toLowerCase().includes(fc.toLowerCase())),
      ),
    );
  }

  if (filter.fabrics.length > 0) {
    list = list.filter(p =>
      filter.fabrics.some(f => {
        const keyword = f.toLowerCase().includes('silk')
          ? 'silk'
          : f.toLowerCase().includes('lace')
          ? 'lace'
          : f.toLowerCase().includes('modal')
          ? 'modal'
          : f.toLowerCase();
        return (
          p.fabric.toLowerCase().includes(keyword) ||
          p.title.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword)
        );
      }),
    );
  }

  if (filter.priceTier === 'Under ₹1,000') {
    list = list.filter(p => p.price < 1000);
  } else if (filter.priceTier === '₹1,000 – ₹2,000') {
    list = list.filter(p => p.price >= 1000 && p.price <= 2000);
  } else if (filter.priceTier === 'Above ₹2,000') {
    list = list.filter(p => p.price > 2000);
  }

  if (sortPriceAscOverride) {
    list.sort((a, b) => a.price - b.price);
  } else if (filter.sortBy === 'Price: Low to High') {
    list.sort((a, b) => a.price - b.price);
  } else if (filter.sortBy === 'Price: High to Low') {
    list.sort((a, b) => b.price - a.price);
  } else if (filter.sortBy === 'Popularity') {
    list.sort((a, b) => b.reviewCount - a.reviewCount);
  } else if (filter.sortBy === 'Newest') {
    list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }

  return list;
}

/**
 * Token-based product search matcher across title, fabric, category,
 * subcategory, brand, department, description, and color names.
 */
export function matchesProductQuery(product: Product, query: string): boolean {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) {
    return true;
  }

  const haystack = [
    product.title,
    product.subtitle || '',
    product.brand,
    product.category,
    product.subcategory,
    product.department,
    product.fabric,
    product.description,
    ...product.colors.map(c => c.name),
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every(token => haystack.includes(token));
}

export interface SearchKeywordSuggestion {
  label: string;
  dept: string;
}

/**
 * Builds real keyword suggestions from the catalog that are guaranteed
 * to return at least one product when selected.
 */
export function getSearchSuggestions(
  products: Product[],
  query: string,
  limit = 5,
): SearchKeywordSuggestion[] {
  const matches = products.filter(p => matchesProductQuery(p, query));
  const pool = matches.length > 0 ? matches : products;
  const seen = new Set<string>();
  const suggestions: SearchKeywordSuggestion[] = [];

  for (const p of pool) {
    const candidates: SearchKeywordSuggestion[] = [
      { label: p.subcategory, dept: `In ${p.department}` },
      { label: p.title, dept: `In ${p.subcategory}` },
    ];
    for (const c of candidates) {
      const key = c.label.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        suggestions.push(c);
        if (suggestions.length >= limit) {
          return suggestions;
        }
      }
    }
  }

  return suggestions;
}
