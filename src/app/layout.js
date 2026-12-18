import './globals.css';
import StoreProvider from '@/store/StoreProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';

export const metadata = {
  title: { default: 'GadgetMarket — інтернет-магазин електроніки', template: '%s · GadgetMarket' },
  description: 'Смартфони, ноутбуки, навушники та аксесуари зі знижками. Навчальний проєкт на React + Next.js.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>
        <StoreProvider>
          <Header />
          <main className="main">{children}</main>
          <Footer />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
