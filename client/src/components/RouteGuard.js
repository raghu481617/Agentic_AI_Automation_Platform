import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useAuthStore } from '../state/useAuthStore'

function GuardShell({ title, message }) {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)', color: '#0f172a' }}>
      <section style={{ background: '#fff', padding: 24, border: '1px solid #e2e8f0', borderRadius: 16, boxShadow: '0 20px 40px rgba(15, 23, 42, 0.08)', maxWidth: 520, width: 'calc(100% - 32px)' }}>
        <h1 style={{ marginTop: 0 }}>{title}</h1>
        <p style={{ marginBottom: 0 }}>{message}</p>
      </section>
    </main>
  )
}

export function ProtectedRoute({ children }) {
  const router = useRouter()
  const token = useAuthStore((state) => state.token)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready && !token) {
      router.replace('/login')
    }
  }, [ready, token, router])

  if (!ready) return <GuardShell title="Loading session" message="Checking authentication state..." />
  if (!token) return <GuardShell title="Redirecting" message="You need to log in to continue." />
  return children
}

export function GuestRoute({ children }) {
  const router = useRouter()
  const token = useAuthStore((state) => state.token)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready && token) {
      router.replace('/dashboard')
    }
  }, [ready, token, router])

  if (!ready) return <GuardShell title="Loading session" message="Checking authentication state..." />
  if (token) return <GuardShell title="Redirecting" message="Opening your dashboard..." />
  return children
}
