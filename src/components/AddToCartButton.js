'use client';

import { useDispatch } from 'react-redux';
import { cartActions } from '@/store/cartSlice';
import { uiActions } from '@/store/uiSlice';

export default function AddToCartButton({ product, className = 'btn' }) {
  const dispatch = useDispatch();

  function handleClick() {
    dispatch(cartActions.addItem(product.id));
    dispatch(uiActions.showToast(`«${product.title}» додано в кошик`));
  }

  return (
    <button type="button" className={className} onClick={handleClick}>
      У кошик
    </button>
  );
}
