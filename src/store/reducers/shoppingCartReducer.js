import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cart: [],
  payment: {},
  address: {}
};

const shoppingCartSlice = createSlice({
  name: 'shoppingCart',
  initialState,
  reducers: {
    
    addToCart: (state, action) => {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.count += 1;
      } else {
        state.cart.push({ ...action.payload, count: 1, checked: true });
      }
    },
    
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    
    updateCount: (state, action) => {
      const item = state.cart.find(item => item.id === action.payload.id);
      if (item) {
        item.count = Math.max(1, action.payload.count);
      }
    },
    
    toggleCheck: (state, action) => {
      const item = state.cart.find(item => item.id === action.payload);
      if (item) {
        item.checked = !item.checked;
      }
    },
    clearCart: (state) => {
      state.cart = [];
    }
  }
});

export const { addToCart, removeFromCart, updateCount, toggleCheck, clearCart } = shoppingCartSlice.actions;
export default shoppingCartSlice.reducer;