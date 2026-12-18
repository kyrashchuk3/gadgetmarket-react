import Link from 'next/link';
import { asset, formatPrice } from '@/lib/format';
import AddToCartButton from './AddToCartButton';

export default function ProductCard({ product }) {
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  return (
    <article className="card">
      <span className="card__discount">−{discount}%</span>
      <Link href={`/products/${product.id}/`} className="card__image">
        <img src={asset(product.img)} alt={product.title} loading="lazy" />
      </Link>
      <p className="card__category">{product.category}</p>
      <h3 className="card__title">
        <Link href={`/products/${product.id}/`}>{product.title}</Link>
      </h3>
      <p className="card__price">
        {formatPrice(product.price)} <s>{formatPrice(product.oldPrice)}</s>
      </p>
      <AddToCartButton product={product} />
    </article>
  );
}
