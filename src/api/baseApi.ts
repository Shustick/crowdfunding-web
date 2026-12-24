import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: process.env.DUMMYJSON_API_URL || 'https://dummyjson.com/',
  }),

  endpoints: () => ({}),
});
