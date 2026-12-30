import type { NextConfig } from 'next'

const api = process.env.API_URL ?? 'http://localhost:4000'
const config: NextConfig = {
  poweredByHeader: false,
  // Same-origin API, so the session cookie stays httpOnly and SameSite=Strict with no CORS.
  rewrites: async () => [
    { source: '/api/:path*', destination: `${api}/api/:path*` },
    { source: '/uploads/:path*', destination: `${api}/uploads/:path*` },
  ],
  headers: async () => [{ source: '/:path*', headers: [{ key: 'X-Frame-Options', value: 'DENY' }, { key: 'X-Robots-Tag', value: 'noindex' }] }],
}
export default config
