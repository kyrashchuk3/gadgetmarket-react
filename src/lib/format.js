export const formatPrice = (value) => `${value.toLocaleString('uk-UA')} грн`;

// Шлях до статичного файлу з урахуванням basePath (GitHub Pages)
export const asset = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;
