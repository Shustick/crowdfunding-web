import { locationsApi } from '../LocationsPage/locationsApi';
import type { Plot } from './types';

export const investApi = locationsApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlots: builder.query<Plot[], void>({
      query: () => 'https://dummyjson.com/c/31fb-85d0-42da-9b85',
      transformResponse: (response: { plots: Plot[] }) => response.plots,
    }),
  }),
});

export const { useGetPlotsQuery } = investApi;
