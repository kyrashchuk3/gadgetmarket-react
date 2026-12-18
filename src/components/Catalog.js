'use client';

import { useMemo, useState } from 'react';
import { products, categories } from '@/data/products';
import ProductCard from './ProductCard';

const SORTS = {
  popular: { label: 'За замовчуванням', fn: () => 0 },
  cheap: { label: 'Спочатку дешевші', fn: (a, b) => a.price - b.price },
  expensive: { label: 'Спочатку дорожчі', fn: (a, b) => b.price - a.price },
  discount: { label: 'Найбільша знижка', fn: (a, b) => b.oldPrice - b.price - (a.oldPrice - a.price) },
};

export default function Catalog() {
  const [category, setCategory] = useState('Усі');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');

  // Фільтрований список — похідні дані, перераховуються лише при зміні фільтрів
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => category === 'Усі' || p.category === category)
      .filter((p) => !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
      .toSorted(SORTS[sort].fn);
  }, [category, query, sort]);

  return (
    <section className="catalog container" id="catalog">
      <h2>Каталог</h2>

      <div className="filters">
        <input
          type="search"
          className="filters__search"
          placeholder="Пошук товару…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Пошук товару"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Сортування">
          {Object.entries(SORTS).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="chips">
        {categories.map((c) => (
          <button key={c} className={c === category ? 'chip chip--active' : 'chip'} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">Нічого не знайдено. Спробуйте інший запит.</p>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
