import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import AppShell from '../components/AppShell'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const res = await api.get('/api/workflows/dashboard')
        if (active) {
          setData(res.data)
          setError(null)
        }
      } catch (err) {
        if (active) setError(err.response?.data?.error || 'Failed to load dashboard')
      }
    }

    load()
    const timer = setInterval(load, 10000)

    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  return (
    <AppShell title="Dashboard">
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {data ? (
        <section className="stack">
          <div className="metric-grid">
            {[
              ['Total workflows', data.totalWorkflows],
              ['Active workflows', data.activeWorkflows],
              ['Paused workflows', data.pausedWorkflows],
              ['Archived workflows', data.archivedWorkflows]
            ].map(([label, value]) => (
              <article key={label} className="metric-card">
                <div className="metric-card__label">{label}</div>
                <div className="metric-card__value">{value}</div>
              </article>
            ))}
          </div>
          <section className="surface-grid">
            <h3 style={{ marginBottom: 0 }}>Recent workflows</h3>
            <div className="surface-grid">
              {data.recentWorkflows.map((workflow) => (
                <article key={workflow._id} className="surface-card">
                  <div style={{ fontWeight: 700, fontSize: 18 }}>{workflow.name}</div>
                  <div style={{ color: '#94a3b8', marginTop: 6 }}>{workflow.status} · version {workflow.version}</div>
                </article>
              ))}
            </div>
          </section>
        </section>
      ) : (
        !error && <p>Loading...</p>
      )}
    </AppShell>
  )
}

Dashboard.protected = true
