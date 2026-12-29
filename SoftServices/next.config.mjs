/** @type {import('next').NextConfig} */
const nextConfig = {
  // Runs as a Node server (needed for login, the API proxy and Pro tools).
  // Free tool pages are still pre-rendered as static HTML at build time.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    const host = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pdfsolutiobtools.com').hostname;
    if (host !== 'pdfsolutiobtools.com') return [];
    return [{
      source: '/:path((?!api(?:/|$)|_next(?:/|$)|admin(?:/|$)|account(?:/|$)).*)',
      has: [{ type: 'host', value: 'www[.]pdfsolutiobtools[.]com' }],
      destination: 'https://pdfsolutiobtools.com/:path',
      permanent: true,
    }];
  },
  // Files in /public are not content-hashed, so Next serves them with max-age=0 and the browser
  // re-checks them on every visit. Let the browser keep them (the pdf.js worker is ~1 MB).
  async headers() {
    const common = { source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] };
    const week = 'public, max-age=604800, stale-while-revalidate=86400';
    return [common,
      { source: '/pdf.worker.min.js', headers: [{ key: 'Cache-Control', value: week }] },
      { source: '/icon.svg', headers: [{ key: 'Cache-Control', value: week }] },
      { source: '/manifest.webmanifest', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }] },
    ];
  },
  experimental: {
    // Admin blog form uploads a cover image (up to 5 MB) through a server action.
    serverActions: { bodySizeLimit: '6mb' },
    // Native / worker-based packages must be loaded by Node directly, not bundled.
    serverComponentsExternalPackages: ['@napi-rs/canvas', 'pdfjs-dist', 'tesseract.js', 'exceljs', 'pptxgenjs', 'docx', '@cantoo/pdf-lib'],
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
};
export default nextConfig;
