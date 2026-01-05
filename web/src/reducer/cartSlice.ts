// src/features/user/userSlice.ts
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

// Interface pour le type d'état du panier
export interface CartState {
  cartData: any[]; // Remplacez `any` par le type approprié pour les données du panier.
  lastFetchTime: number;
}

const initialState: CartState = {
  cartData: [],
  lastFetchTime: 0,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart(state, action: PayloadAction<any[]>) {
      // Remplacez `any[]` par le type des éléments du panier.
      state.cartData = action.payload;
      state.lastFetchTime = Date.now();
    },
    deleteCart(state) {
      state.cartData = [];
    },
  },
});

export const { setCart, deleteCart } = cartSlice.actions;
export default cartSlice.reducer;
