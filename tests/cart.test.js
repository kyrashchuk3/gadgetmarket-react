import { describe, it, expect } from 'vitest';
import reducer, { cartActions } from '@/store/cartSlice';
import { selectCartCount, selectCartTotals } from '@/store/selectors';

const run = (...actions) => actions.reduce(reducer, undefined);

describe('cartSlice', () => {
  it('додає товар і збільшує кількість при повторному додаванні', () => {
    const state = run(cartActions.addItem('nova-x'), cartActions.addItem('nova-x'));
    expect(state.items).toEqual([{ id: 'nova-x', qty: 2 }]);
  });

  it('видаляє позицію, коли кількість стає 0', () => {
    const state = run(cartActions.addItem('volt-20'), cartActions.changeQty({ id: 'volt-20', delta: -1 }));
    expect(state.items).toEqual([]);
  });

  it('очищає кошик', () => {
    const state = run(cartActions.addItem('volt-20'), cartActions.addItem('boom-go'), cartActions.clear());
    expect(state.items).toHaveLength(0);
  });
});

describe('selectors', () => {
  it('рахує кількість, суму і платну доставку до 5000 грн', () => {
    const cart = run(cartActions.addItem('volt-20'), cartActions.addItem('volt-20'));
    const state = { cart };
    expect(selectCartCount(state)).toBe(2);
    expect(selectCartTotals(state)).toMatchObject({ subtotal: 2598, delivery: 99, total: 2697, savings: 600 });
  });

  it('доставка безкоштовна від 5000 грн', () => {
    const state = { cart: run(cartActions.addItem('nova-x')) };
    expect(selectCartTotals(state).delivery).toBe(0);
  });
});
