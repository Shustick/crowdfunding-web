export interface CartPlot {
  id: number;
  name: string;
  country: string;
  size: number;
  price: number;
  image: string;
}

export type CartStatus = 'cart' | 'reserved';

export interface CartItem {
  plot: CartPlot;
  status: CartStatus;
}

export interface CartState {
  items: CartItem[];
}
