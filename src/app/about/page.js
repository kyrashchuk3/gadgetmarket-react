export const metadata = { title: 'Про магазин' };

const STACK = [
  ['React 19', 'Компоненти, хуки useState / useEffect / useMemo / useRef'],
  ['Next.js (App Router)', 'Маршрутизація файлами, динамічні маршрути, generateStaticParams, метадані, статичний експорт'],
  ['Redux Toolkit', 'createSlice, configureStore, createSelector, власний middleware для localStorage'],
  ['GitHub Pages + Actions', 'Автоматична збірка і публікація після кожного пушу'],
];

export default function AboutPage() {
  return (
    <div className="container page about">
      <h1>Про GadgetMarket</h1>
      <p>
        GadgetMarket — навчальний інтернет-магазин електроніки. Його перша версія була зроблена на HTML, CSS і JavaScript у
        лабораторних роботах №1–7, а ця версія повністю переписана на React як фінальний проєкт курсу «React — The
        Complete Guide».
      </p>
      <h2>Що вміє застосунок</h2>
      <ul className="specs">
        <li>каталог з пошуком, фільтром за категоріями і сортуванням;</li>
        <li>окрема сторінка для кожного товару зі схожими товарами;</li>
        <li>кошик з лічильником у шапці, зміною кількості та підрахунком знижки і доставки;</li>
        <li>кошик зберігається в localStorage і відновлюється після перезавантаження;</li>
        <li>оформлення замовлення з валідацією полів;</li>
        <li>адаптивна верстка з бургер-меню.</li>
      </ul>
      <h2>Технології</h2>
      <table className="table">
        <tbody>
          {STACK.map(([tech, use]) => (
            <tr key={tech}>
              <th>{tech}</th>
              <td>{use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
