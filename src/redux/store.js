import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer, // Seance 8 : session JWT
    cart: cartReducer, // Seance 6 : panier TechStore
    ui: uiReducer // Seance 6 (defi 3) : notification
  }
});
