'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uiActions } from '@/store/uiSlice';

export default function Toast() {
  const toast = useSelector((s) => s.ui.toast);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dispatch(uiActions.hideToast()), 2200);
    return () => clearTimeout(timer); // прибираємо таймер, якщо з'явився новий тост
  }, [toast, dispatch]);

  if (!toast) return null;
  return (
    <div className="toast" role="status" key={toast.id}>
      {toast.text}
    </div>
  );
}
