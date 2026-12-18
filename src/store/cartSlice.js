import { createSlice } from '@reduxjs/toolkit';

// Стан кошика: { items: [{ id, qty }] }. Ціни беремо з каталогу, щоб не дублювати дані.
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    hydrate(state, action) {
      state.items = action.payload;
    },
    addItem(state, action) {
      const existing = state.items.find((i) => i.id === action.payload);
      if (existing) existing.qty += 1;
      else state.items.push({ id: action.payload, qty: 1 });
    },
    changeQty(state, action) {
      const { id, delta } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) state.items = state.items.filter((i) => i.id !== id);
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clear(state) {
      state.items = [];
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
