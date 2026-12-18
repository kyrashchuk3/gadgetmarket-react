import CheckoutForm from '@/components/CheckoutForm';

export const metadata = { title: 'Оформлення замовлення' };

export default function CheckoutPage() {
  return (
    <div className="container page">
      <h1>Оформлення замовлення</h1>
      <CheckoutForm />
    </div>
  );
}
