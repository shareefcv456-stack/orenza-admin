'use client'
import { useState } from 'react'
import { api } from '@/components/api'

export default function Login() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    try {
      await api('auth/login', 'POST', Object.fromEntries(new FormData(e.currentTarget)))
      location.assign('/products')
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }
  return (
    <form className="login" method="post" onSubmit={submit}>
      <h1>Orenza admin</h1>
      <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
      <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
      {error && <p role="alert" className="error">{error}</p>}
      <button disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button>
      {busy && <p className="hint" role="status">This can take a minute while the server starts.</p>}
    </form>
  )
}
