'use client';

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { cartActions } from '@/store/cartSlice';
import { selectCartLines, selectCartTotals } from '@/store/selectors';
import { asset, formatPrice } from '@/lib/format';

export default function CartView() {
  const lines = useSelector(selectCartLines);
  const totals = useSelector(selectCartTotals);
  const dispatch = useDispatch();

  if (lines.length === 0) {
    return (
      <div className="empty-cart">
        <p>Кошик порожній.</p>
        <Link href="/" className="btn">
          До каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="cart">
      <ul className="cart__list">
        {lines.map(({ id, qty, product, total }) => (
          <li key={id} className="cart-line">
            <img src={asset(product.img)} alt="" />
            <div className="cart-line__info">
              <Link href={`/products/${id}/`}>{product.title}</Link>
              <span className="muted">{formatPrice(product.price)} / шт.</span>
            </div>
            <div className="qty">
              <button aria-label="Менше" onClick={() => dispatch(cartActions.changeQty({ id, delta: -1 }))}>
                −
              </button>
              <span>{qty}</span>
              <button aria-label="Більше" onClick={() => dispatch(cartActions.changeQty({ id, delta: 1 }))}>
                +
              </button>
            </div>
            <strong className="cart-line__total">{formatPrice(total)}</strong>
            <button className="link-btn" onClick={() => dispatch(cartActions.removeItem(id))}>
              Видалити
            </button>
          </li>
        ))}
      </ul>

      <aside className="summary">
        <p>
          Товари: <span>{formatPrice(totals.subtotal)}</span>
        </p>
        <p className="summary__save">
          Ви економите: <span>{formatPrice(totals.savings)}</span>
        </p>
        <p>
          Доставка: <span>{totals.delivery ? formatPrice(totals.delivery) : 'безкоштовно'}</span>
        </p>
        {totals.delivery > 0 && <p className="muted small">Безкоштовна доставка від 5 000 грн</p>}
        <p className="summary__total">
          Разом: <span>{formatPrice(totals.total)}</span>
        </p>
        <Link href="/checkout/" className="btn btn--wide">
          Оформити замовлення
        </Link>
        <button className="link-btn" onClick={() => dispatch(cartActions.clear())}>
          Очистити кошик
        </button>
      </aside>
    </div>
  );
}
