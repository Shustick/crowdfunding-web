import { baseApi } from '../../../../api/baseApi';

import type { Benefit } from '../../types';

export const homeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBenefits: builder.query<Benefit[], void>({
      query: () => 'https://dummyjson.com/c/5868-b963-45a4-82b9',
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetBenefitsQuery } = homeApi;
