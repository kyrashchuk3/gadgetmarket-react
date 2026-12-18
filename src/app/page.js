import Catalog from '@/components/Catalog';
import { asset } from '@/lib/format';

const BENEFITS = [
  ['🚚', 'Доставка за 1–2 дні', 'Безкоштовно від 5 000 грн'],
  ['🛡️', 'Офіційна гарантія', 'До 24 місяців на всю техніку'],
  ['💳', 'Оплата частинами', 'Без переплат до 10 місяців'],
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <h1>Гаджети, які роблять день простішим</h1>
            <p>Смартфони, ноутбуки, аудіо та аксесуари зі знижками до 20%.</p>
            <a href="#catalog" className="btn btn--accent">
              Перейти до каталогу
            </a>
          </div>
          <img src={asset('/images/banner.svg')} alt="" className="hero__img" />
        </div>
      </section>

      <section className="container benefits">
        {BENEFITS.map(([icon, title, text]) => (
          <div key={title} className="benefit">
            <span className="benefit__icon">{icon}</span>
            <div>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <Catalog />
    </>
  );
}
