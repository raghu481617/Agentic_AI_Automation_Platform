import React, { useState } from 'react'
import { useRouter } from 'next/router'
import AuthShell from '../components/AuthShell'
import { useAuthStore } from '../state/useAuthStore'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const setAuth = useAuthStore((state) => state.setAuth)
  const router = useRouter()

  async function submit(e) {
    e.preventDefault()
    try {
      const res = await (await import('../lib/api')).default.post('/api/auth/login', { email, password })
      setAuth(res.data.token, res.data.user)
      router.push('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your operator console to monitor workflows, manage integrations, and inspect live execution traces."
    >
      <form onSubmit={submit} style={{ display: 'grid', gap: 14 }}>
        <label className="label">
          <span>Email</span>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="operator@company.com" />
        </label>
        <label className="label">
          <span>Password</span>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </label>
        <button type="submit" className="btn">Login</button>
        {error ? <div className="pill pill--danger">{error}</div> : null}
      </form>
    </AuthShell>
  )
}

Login.guestOnly = true
