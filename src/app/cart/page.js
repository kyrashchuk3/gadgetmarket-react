import CartView from '@/components/CartView';

export const metadata = { title: 'Кошик' };

export default function CartPage() {
  return (
    <div className="container page">
      <h1>Кошик</h1>
      <CartView />
    </div>
  );
}
