import { createSelector } from '@reduxjs/toolkit';
import { getProduct } from '@/data/products';

const selectItems = (state) => state.cart.items;

export const selectCartCount = createSelector(selectItems, (items) => items.reduce((sum, i) => sum + i.qty, 0));

export const selectCartLines = createSelector(selectItems, (items) =>
  items
    .map((i) => ({ ...i, product: getProduct(i.id) }))
    .filter((line) => line.product)
    .map((line) => ({ ...line, total: line.product.price * line.qty }))
);

export const selectCartTotals = createSelector(selectCartLines, (lines) => {
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const savings = lines.reduce((s, l) => s + (l.product.oldPrice - l.product.price) * l.qty, 0);
  const delivery = subtotal === 0 || subtotal >= 5000 ? 0 : 99;
  return { subtotal, savings, delivery, total: subtotal + delivery };
});
