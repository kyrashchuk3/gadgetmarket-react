// Статичний експорт для GitHub Pages: сайт живе за адресою /gadgetmarket-react/
const basePath = process.env.NODE_ENV === 'production' ? '/gadgetmarket-react' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
