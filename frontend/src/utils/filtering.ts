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
