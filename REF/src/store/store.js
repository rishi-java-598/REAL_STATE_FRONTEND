import { configureStore } from '@reduxjs/toolkit';
import propertiesReducer from './propertiesSlice';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    properties: propertiesReducer,
    cart: cartReducer,
  }
});
