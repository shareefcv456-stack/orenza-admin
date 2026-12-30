'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { api } from './api'

const pages = [['/products', 'Products'], ['/banners', 'Banners'], ['/settings', 'Contact & WhatsApp']]

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  if (path === '/login') return <main>{children}</main>
  const signOut = () => api('auth/logout', 'POST').then(() => location.assign('/login'), (e) => alert(e.message))
  return (
    <>
      <header>
        <strong>Orenza admin</strong>
        <nav>{pages.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}</nav>
        <a href={process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'} target="_blank" rel="noopener">View site</a>
        <button className="plain" onClick={signOut}>Sign out</button>
      </header>
      <main>{children}</main>
    </>
  )
}
