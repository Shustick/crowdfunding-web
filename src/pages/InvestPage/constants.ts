export const SORT_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
  { value: 'price-asc', label: 'Price: Low to high' },
  { value: 'price-desc', label: 'Price: High to low' },
  { value: 'size-asc', label: 'Size: Smallest first' },
  { value: 'size-desc', label: 'Size: Largest first' },
  { value: 'popular', label: 'Most popular' },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]['value'];
