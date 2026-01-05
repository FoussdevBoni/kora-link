// src/features/user/userSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  productsData: [],
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts(state, action) {
      state.productsData = action.payload;
    },
    deleteProducts(state){
     state.productsData = [];
    }

  },
});

export const { setProducts , deleteProducts } = productsSlice.actions;
export default productsSlice.reducer;
