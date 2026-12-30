import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { NextConfig } from 'next'

const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '')
if (!api) throw new Error('Set NEXT_PUBLIC_API_URL. See admin/.env.example')

// On this computer the packages are installed one folder up; on a host this folder stands alone.
const root = resolve(existsSync('../node_modules/next') ? '..' : '.')

const config: NextConfig = {
  turbopack: { root },
  outputFileTracingRoot: root,
  poweredByHeader: false,
  // Same-origin API, so the session cookie stays httpOnly and SameSite=Strict with no CORS.
  rewrites: async () => [
    { source: '/api/:path*', destination: `${api}/api/:path*` },
    { source: '/uploads/:path*', destination: `${api}/uploads/:path*` },
  ],
  // A sleeping Render backend takes about a minute to answer; the default limit is 30 seconds.
  experimental: { proxyTimeout: 90_000 },
  headers: async () => [{ source: '/:path*', headers: [{ key: 'X-Frame-Options', value: 'DENY' }, { key: 'X-Robots-Tag', value: 'noindex' }] }],
}
export default config
