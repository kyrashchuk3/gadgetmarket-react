# 🛒 GadgetMarket — React

Фінальний проєкт курсу [«React — The Complete Guide (incl. Next.js, Redux)»](https://ua.udemy.com/course/react-the-complete-guide-incl-redux/) і лабораторної роботи №9 з дисципліни «WEB-орієнтовані технології. Frontend розробки».
**Виконавець:** Киращук Микола Петрович, група ІК-43, ФІОТ, 2026.

🔗 **Жива сторінка:** https://kyrashchuk3.github.io/gadgetmarket-react/
📚 **Завдання курсу:** https://github.com/kyrashchuk3/react-complete-guide

Це той самий інтернет-магазин електроніки з ЛР №1–7 ([appWEB](https://github.com/kyrashchuk3/IK-43_appWEB-KyrashchukMykola-FIOT-2026)), повністю переписаний на React.

## Можливості

- каталог з пошуком, фільтром за категоріями та сортуванням;
- сторінка кожного товару (статично згенерована) зі схожими товарами;
- кошик: лічильник у шапці, зміна кількості, знижка, безкоштовна доставка від 5 000 грн;
- збереження кошика в `localStorage` через Redux middleware;
- оформлення замовлення з валідацією полів;
- адаптивна верстка, бургер-меню, тост-повідомлення.

## Стек

| Технологія | Що використано |
|---|---|
| React 19 | функціональні компоненти, `useState`, `useEffect`, `useMemo`, `useRef` |
| Next.js 15 (App Router) | файлова маршрутизація, `[id]`, `generateStaticParams`, `generateMetadata`, `not-found`, статичний експорт |
| Redux Toolkit | `createSlice`, `configureStore`, `createSelector`, власний middleware |
| Vitest | юніт-тести редʼюсера, селекторів і валідації |
| GitHub Actions + Pages | тести, збірка і деплой після кожного пушу |

## Структура

```
src/
├── app/                  # сторінки (App Router)
│   ├── page.js           # головна: hero, переваги, каталог
│   ├── products/[id]/    # сторінка товару
│   ├── cart/  checkout/  about/
│   └── layout.js         # шапка, футер, Redux Provider
├── components/           # Header, Catalog, ProductCard, CartView, CheckoutForm, Toast…
├── store/                # cartSlice, uiSlice, selectors, store + middleware
├── data/products.js      # каталог товарів
└── lib/                  # форматування, валідація
tests/                    # Vitest
```

## Запуск

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run build   # статичний сайт у out/
```
