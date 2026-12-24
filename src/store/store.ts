import { configureStore } from '@reduxjs/toolkit';

import { baseApi } from '../api/baseApi';
import { cartReducer } from './cartSlice';
import { walletReducer } from './walletSlice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    cart: cartReducer,
    wallet: walletReducer,
  },

  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
