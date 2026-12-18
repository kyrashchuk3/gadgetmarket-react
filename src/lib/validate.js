// Валідація форми оформлення замовлення. Повертає { поле: 'текст помилки' }.
export function validateCheckout({ name, phone, email, city }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Вкажіть ім'я (щонайменше 2 символи)";
  if (!/^\+?3?8?0\d{9}$/.test(phone.replace(/[\s()-]/g, ''))) errors.phone = 'Формат: +380XXXXXXXXX';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Некоректний e-mail';
  if (city.trim().length < 2) errors.city = 'Вкажіть місто';
  return errors;
}
