import React, { useEffect, useRef, useState } from 'react'
import api from '../lib/api'
import AppShell from '../components/AppShell'

export default function ExecutionsPage() {
  const [executions, setExecutions] = useState([])
  const [timeline, setTimeline] = useState(null)
  const [error, setError] = useState(null)
  const [selectedExecutionId, setSelectedExecutionId] = useState(null)
  const selectedExecutionIdRef = useRef(null)

  async function load() {
    try {
      const res = await api.get('/api/executions')
      setExecutions(res.data.items || [])
      if (!selectedExecutionIdRef.current && res.data.items?.length) {
        selectedExecutionIdRef.current = res.data.items[0]._id
        setSelectedExecutionId(res.data.items[0]._id)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load executions')
    }
  }

  useEffect(() => {
    let active = true

    const refresh = async () => {
      try {
        const res = await api.get('/api/executions')
        if (!active) return
        setExecutions(res.data.items || [])
        setError(null)
        if (!selectedExecutionId && res.data.items?.length) {
          setSelectedExecutionId(res.data.items[0]._id)
        }
      } catch (err) {
        if (active) setError(err.response?.data?.error || 'Failed to load executions')
      }
    }

    refresh()
    const timer = setInterval(refresh, 8000)

    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  async function showTimeline(id) {
    const res = await api.get(`/api/executions/${id}/timeline`)
    setTimeline(res.data)
    selectedExecutionIdRef.current = id
    setSelectedExecutionId(id)
  }

  return (
    <AppShell title="Executions">
      {error ? <div className="pill pill--danger" style={{ marginBottom: 16 }}>{error}</div> : null}
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)' }}>
        <section className="surface-card">
          <h2 style={{ marginTop: 0 }}>Workflow executions</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {executions.map((execution) => (
              <li key={execution._id} style={{ padding: '14px 0', borderBottom: '1px solid rgba(148,163,184,0.18)' }}>
                <div className="row">
                  <span className={execution._id === selectedExecutionId ? 'pill pill--success' : execution.status === 'COMPLETED' ? 'pill pill--success' : 'pill pill--warning'}>{execution.status}</span>
                  <span className="pill">{execution.duration} ms</span>
                  <span className="pill">LangGraph: {execution.langGraph}</span>
                </div>
                <button onClick={() => showTimeline(execution._id)} className="btn" style={{ marginTop: 10 }}>View timeline</button>
              </li>
            ))}
          </ul>
        </section>
        <aside className="surface-card">
          <h2 style={{ marginTop: 0 }}>Timeline</h2>
          {timeline ? (
            <div className="timeline">
              {timeline.logs.map((log) => (
                <article key={log._id} className="timeline-item">
                  <div className="row" style={{ marginBottom: 8 }}>
                    <span className="pill">{log.agent || 'system'}</span>
                    <span className={log.level === 'success' ? 'pill pill--success' : log.level === 'warning' ? 'pill pill--warning' : 'pill'}>{log.eventType}</span>
                  </div>
                  <div>{log.message}</div>
                </article>
              ))}
            </div>
          ) : (
            <p>Select an execution to view its timeline.</p>
          )}
        </aside>
      </div>
    </AppShell>
  )
}

ExecutionsPage.protected = true
