import { baseApi } from '../../api/baseApi';
import type { LocationsResponse } from './types';

export const locationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLocations: builder.query<LocationsResponse, void>({
      query: () => 'https://dummyjson.com/c/158d-5a94-4405-b21c',
    }),
    searchLocations: builder.query<LocationsResponse, string>({
      query: (search) => ({
        url: 'https://dummyjson.com/c/408e-3f12-48b6-9929',
        params: {
          search,
        },
      }),

      transformResponse: (response: LocationsResponse, _meta, search) => {
        const locations = response.locations.filter((location) =>
          [location.name, location.country, location.city].some((value) =>
            value.toLowerCase().includes(search.toLowerCase()),
          ),
        );

        const locationIds = new Set(locations.map((location) => location.id));

        return {
          locations,
          plots: response.plots.filter((plot) => locationIds.has(plot.locationId)),
        };
      },
    }),
  }),
});

export const { useGetLocationsQuery, useSearchLocationsQuery } = locationsApi;
