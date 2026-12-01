import type { NextConfig } from 'next';

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname : 'ggkhbhwqjlsmushwkgwn.supabase.co';
const wooHost = process.env.WOOCOMMERCE_URL ? new URL(process.env.WOOCOMMERCE_URL).hostname : null;

// Sent with every response. A full script CSP would need a per-request nonce, which makes every page dynamic,
// so only the directives that can't break Google sign-in, YouTube or Supabase are set here.
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
];

const nextConfig: NextConfig = {
  // Dev only: lets the site work when opened by network address (your PC's IP, or a phone on the same Wi-Fi),
  // whatever address the router hands out. Without it the browser can't load the dev scripts and nothing interactive runs.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*'],
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: supabaseHost, pathname: '/storage/v1/object/public/**' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'i.scdn.co' },
      // WooCommerce product photos (Tapstitch syncs its mockups into the store's media library).
      ...(wooHost ? [{ protocol: 'https' as const, hostname: wooHost }] : []),
      { protocol: 'https', hostname: '*.wp.com' },
    ],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    return [{ source: '/discography', destination: '/music', permanent: true }];
  },
};

export default nextConfig;
