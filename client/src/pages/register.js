import React, { useState } from 'react'
import { useRouter } from 'next/router'
import AuthShell from '../components/AuthShell'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const router = useRouter()

  async function submit(e) {
    e.preventDefault()
    try {
      await (await import('../lib/api')).default.post('/api/auth/register', { name, email, password })
      router.push('/login')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    }
  }

  return (
    <AuthShell
      title="Create your workspace"
      subtitle="Register once and begin building, scheduling, and observing automations across every connected system."
    >
      <form onSubmit={submit} style={{ display: 'grid', gap: 14 }}>
        <label className="label">
          <span>Name</span>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" />
        </label>
        <label className="label">
          <span>Email</span>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@company.com" />
        </label>
        <label className="label">
          <span>Password</span>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" />
        </label>
        <button type="submit" className="btn">Register</button>
        {error ? <div className="pill pill--danger">{error}</div> : null}
      </form>
    </AuthShell>
  )
}

Register.guestOnly = true
