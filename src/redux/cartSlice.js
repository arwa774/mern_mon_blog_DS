import { createSlice } from '@reduxjs/toolkit';

// Recalcule le nombre d'articles et le total après chaque modification
const recalculateTotals = (state) => {
  state.totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // Défi 1 : sauvegarde du panier à chaque modification
  localStorage.setItem('techstore_cart', JSON.stringify(state.items));
};

// Défi 1 : le panier est relu depuis localStorage au démarrage, puis les totaux sont recalculés
const initialState = {
  items: JSON.parse(localStorage.getItem('techstore_cart')) || [],
  totalCount: 0,
  totalPrice: 0,
  discountPercent: 0, // Défi 2
};
recalculateTotals(initialState);

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        // Immer transforme cette "mutation" en une nouvelle copie immuable
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      recalculateTotals(state);
    },
    removeItem: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload);
      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.items = state.items.filter((item) => item.id !== action.payload);
        }
      }
      recalculateTotals(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalCount = 0;
      state.totalPrice = 0;
      localStorage.setItem('techstore_cart', JSON.stringify(state.items)); // Défi 1
    },
    // Défi 2 : 20 % de remise avec le code POLY2027 (un autre code annule la remise)
    applyPromoCode: (state, action) => {
      state.discountPercent = action.payload === 'POLY2027' ? 20 : 0;
    },
  },
});

export const { addItem, removeItem, clearCart, applyPromoCode } = cartSlice.actions;
export default cartSlice.reducer;
