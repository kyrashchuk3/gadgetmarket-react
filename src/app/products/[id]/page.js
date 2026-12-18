import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, getProduct } from '@/data/products';
import { asset, formatPrice } from '@/lib/format';
import AddToCartButton from '@/components/AddToCartButton';
import ProductCard from '@/components/ProductCard';

// Статична генерація сторінки для кожного товару
export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  return { title: product?.title ?? 'Товар не знайдено', description: product?.description };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="container product">
      <nav className="crumbs">
        <Link href="/">Каталог</Link> / <span>{product.category}</span> / <span>{product.title}</span>
      </nav>

      <div className="product__grid">
        <div className="product__image">
          <img src={asset(product.img)} alt={product.title} />
        </div>
        <div>
          <p className="card__category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="product__price">
            {formatPrice(product.price)} <s>{formatPrice(product.oldPrice)}</s>
          </p>
          <p>{product.description}</p>
          <h3>Характеристики</h3>
          <ul className="specs">
            {product.specs.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <AddToCartButton product={product} className="btn btn--wide" />
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2>Схожі товари</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
