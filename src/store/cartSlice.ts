import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartPlot, CartState } from '../components/Cart/types';

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    addToCart: (state, action: PayloadAction<CartPlot>) => {
      const existingItem = state.items.find(({ plot }) => plot.id === action.payload.id);

      if (existingItem) {
        existingItem.status = 'cart';
        return;
      }

      state.items.push({
        plot: action.payload,
        status: 'cart',
      });
    },

    reservePlot: (state, action: PayloadAction<CartPlot>) => {
      const existingItem = state.items.find(({ plot }) => plot.id === action.payload.id);

      if (existingItem) return;

      state.items.push({
        plot: action.payload,
        status: 'reserved',
      });
    },

    removePlot: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(({ plot }) => plot.id !== action.payload);
    },
  },
});

export const { addToCart, reservePlot, removePlot } = cartSlice.actions;

export const cartReducer = cartSlice.reducer;
