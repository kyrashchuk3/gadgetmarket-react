'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cartActions } from '@/store/cartSlice';
import { selectCartLines, selectCartTotals } from '@/store/selectors';
import { formatPrice } from '@/lib/format';
import { validateCheckout } from '@/lib/validate';

const EMPTY = { name: '', phone: '', email: '', city: '', delivery: 'nova', comment: '' };

export default function CheckoutForm() {
  const lines = useSelector(selectCartLines);
  const totals = useSelector(selectCartTotals);
  const dispatch = useDispatch();
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [order, setOrder] = useState(null);

  const errors = validateCheckout(values);

  function handleChange(e) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  }

  function handleBlur(e) {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, phone: true, email: true, city: true });
    if (Object.keys(errors).length > 0) return;
    setOrder({ number: Math.floor(100000 + Math.random() * 900000), total: totals.total, name: values.name });
    dispatch(cartActions.clear());
  }

  if (order) {
    return (
      <div className="success">
        <h2>Дякуємо, {order.name}!</h2>
        <p>
          Замовлення №{order.number} на суму {formatPrice(order.total)} прийнято. Менеджер зателефонує вам найближчим
          часом.
        </p>
        <p className="muted small">Це навчальний проєкт: замовлення нікуди не надсилається.</p>
        <Link href="/" className="btn">
          Повернутися до каталогу
        </Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="empty-cart">
        <p>У кошику немає товарів для оформлення.</p>
        <Link href="/" className="btn">
          До каталогу
        </Link>
      </div>
    );
  }

  const field = (name, label, type = 'text', placeholder = '') => (
    <label className={`field ${touched[name] && errors[name] ? 'field--error' : ''}`}>
      <span>{label}</span>
      <input name={name} type={type} placeholder={placeholder} value={values[name]} onChange={handleChange} onBlur={handleBlur} />
      {touched[name] && errors[name] && <small>{errors[name]}</small>}
    </label>
  );

  return (
    <div className="checkout">
      <form className="form" onSubmit={handleSubmit} noValidate>
        {field('name', "Ім'я та прізвище", 'text', 'Микола Киращук')}
        {field('phone', 'Телефон', 'tel', '+380 67 123 45 67')}
        {field('email', 'E-mail', 'email', 'you@example.com')}
        {field('city', 'Місто', 'text', 'Київ')}
        <fieldset className="field">
          <span>Доставка</span>
          <label className="radio">
            <input type="radio" name="delivery" value="nova" checked={values.delivery === 'nova'} onChange={handleChange} />
            Нова пошта
          </label>
          <label className="radio">
            <input type="radio" name="delivery" value="pickup" checked={values.delivery === 'pickup'} onChange={handleChange} />
            Самовивіз з магазину
          </label>
        </fieldset>
        <label className="field">
          <span>Коментар</span>
          <textarea name="comment" rows="3" value={values.comment} onChange={handleChange} />
        </label>
        <button className="btn btn--wide" type="submit">
          Підтвердити замовлення на {formatPrice(totals.total)}
        </button>
      </form>

      <aside className="summary">
        <h3>Ваше замовлення</h3>
        {lines.map((l) => (
          <p key={l.id}>
            {l.product.title} × {l.qty} <span>{formatPrice(l.total)}</span>
          </p>
        ))}
        <p className="summary__total">
          Разом: <span>{formatPrice(totals.total)}</span>
        </p>
      </aside>
    </div>
  );
}
