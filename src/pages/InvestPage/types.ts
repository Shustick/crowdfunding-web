export interface Plot {
  id: number;
  locationId: number;
  name: string;
  country: string;
  city: string;
  size: number;
  price: number;
  popularity: number;
  coordinates: [number, number];
  image: string;
}

export type PlotSort =
  | 'all'
  | 'name-asc'
  | 'name-desc'
  | 'price-asc'
  | 'price-desc'
  | 'size-asc'
  | 'size-desc'
  | 'popular';

export interface PlotFilters {
  country: string;
  city: string;
  size: string;
  maxPrice: string;
}

export type ViewMode = 'list' | 'map';
