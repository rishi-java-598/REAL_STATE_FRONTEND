import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: JSON.parse(localStorage.getItem('cartItems') || '[]'),
    total: 0
  },
  reducers: {
    addToCart: (state, action) => {
      if (!state.items.find(item => item.id === action.payload.id)) {
        state.items.push({ ...action.payload, quantity: 1 });
        localStorage.setItem('cartItems', JSON.stringify(state.items));
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity = quantity;
        localStorage.setItem('cartItems', JSON.stringify(state.items));
      }
    },
    checkOut: (state) => {
      state.items = [];
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    }
  }
});

export const { addToCart, removeFromCart, updateQuantity ,checkOut} = cartSlice.actions;
export default cartSlice.reducer;
