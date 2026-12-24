export interface LandLocation {
  id: number;
  name: string;
  country: string;
  city: string;
  coordinates: [number, number];
  popularity: number;
  image: string;
}

export interface LandPlot {
  id: number;
  locationId: number;
  name: string;
  country: string;
  size: number;
  price: number;
  popularity: number;
  image: string;
}

export interface LocationsResponse {
  locations: LandLocation[];
  plots: LandPlot[];
}

export interface LocationFilters {
  country: string;
  city: string;
}
