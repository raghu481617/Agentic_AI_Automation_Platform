import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import AppShell from '../components/AppShell'
import { useAuthStore } from '../state/useAuthStore'

export default function SettingsPage() {
  const [me, setMe] = useState(null)
  const [error, setError] = useState(null)
  const clearAuth = useAuthStore((state) => state.clearAuth)

  useEffect(() => {
    api.get('/api/auth/me')
      .then((res) => setMe(res.data.user))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load profile'))
  }, [])

  function logout() {
    clearAuth()
    window.location.href = '/login'
  }

  return (
    <AppShell title="Settings">
      {error ? <div className="pill pill--danger" style={{ marginBottom: 16 }}>{error}</div> : null}
      <section className="surface-card" style={{ maxWidth: 720 }}>
        <h2 style={{ marginTop: 0 }}>Profile</h2>
        {me ? (
          <ul style={{ lineHeight: 1.9 }}>
            <li><strong>Name:</strong> {me.name}</li>
            <li><strong>Email:</strong> {me.email}</li>
            <li><strong>Role:</strong> {me.role}</li>
          </ul>
        ) : (
          !error && <p>Loading profile...</p>
        )}
        <button onClick={logout} className="btn-danger" style={{ marginTop: 12 }}>Logout</button>
      </section>
    </AppShell>
  )
}

SettingsPage.protected = true
