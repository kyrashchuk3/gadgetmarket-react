'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '@/store/selectors';
import { asset } from '@/lib/format';

const LINKS = [
  { href: '/', label: 'Каталог' },
  { href: '/about/', label: 'Про магазин' },
  { href: '/cart/', label: 'Кошик' },
];

export default function Header() {
  const count = useSelector(selectCartCount);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="logo" onClick={() => setMenuOpen(false)}>
          <img src={asset('/images/logo.svg')} alt="" width="36" height="36" />
          <span>GadgetMarket</span>
        </Link>

        <button
          className={`burger ${menuOpen ? 'burger--open' : ''}`}
          aria-label="Меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? 'nav__link nav__link--active' : 'nav__link'}
              onClick={() => setMenuOpen(false)}
            >
              {label}
              {href === '/cart/' && count > 0 && <span className="badge">{count}</span>}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
