import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { cartActions } from './cartSlice';
import uiReducer from './uiSlice';

export const CART_KEY = 'gadgetmarket-cart';

// Middleware: після кожної дії з кошиком зберігаємо його в localStorage
const persistCart = (store) => (next) => (action) => {
  const result = next(action);
  if (action.type.startsWith('cart/') && action.type !== cartActions.hydrate.type) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(store.getState().cart.items));
    } catch {
      /* сховище недоступне — кошик живе лише в пам'яті */
    }
  }
  return result;
};

export function loadSavedCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved) ? saved.filter((i) => typeof i.id === 'string' && i.qty > 0) : [];
  } catch {
    return [];
  }
}

export const makeStore = () =>
  configureStore({
    reducer: { cart: cartReducer, ui: uiReducer },
    middleware: (getDefault) => getDefault().concat(persistCart),
  });
