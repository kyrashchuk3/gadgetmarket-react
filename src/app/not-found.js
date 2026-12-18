import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container page empty-cart">
      <h1>404 — сторінку не знайдено</h1>
      <Link href="/" className="btn">
        До каталогу
      </Link>
    </div>
  );
}
