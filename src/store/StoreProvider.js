'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, loadSavedCart } from './store';
import { cartActions } from './cartSlice';

export default function StoreProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) storeRef.current = makeStore();

  // Відновлюємо кошик після монтування, щоб серверний і клієнтський HTML збігалися
  useEffect(() => {
    storeRef.current.dispatch(cartActions.hydrate(loadSavedCart()));
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
