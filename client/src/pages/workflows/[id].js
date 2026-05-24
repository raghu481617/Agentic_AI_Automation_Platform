import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import api from '../../lib/api'
import AppShell from '../../components/AppShell'

export default function WorkflowEditorPage() {
  const router = useRouter()
  const { id } = router.query
  const [workflow, setWorkflow] = useState(null)
  const [error, setError] = useState(null)
  const [running, setRunning] = useState(false)
  const [runMessage, setRunMessage] = useState(null)

  useEffect(() => {
    if (!id) return
    api.get(`/api/workflows/${id}`)
      .then((res) => setWorkflow(res.data.workflow))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load workflow'))
  }, [id])

  async function runWorkflow() {
    if (!id) return
    try {
      setRunning(true)
      setRunMessage(null)
      const res = await api.post(`/api/workflows/${id}/execute`, { input: {} })
      const executionId = res.data.execution?._id
      setRunMessage(`Workflow started${executionId ? `: ${executionId}` : ''}`)
      router.push('/executions')
    } catch (err) {
      setRunMessage(null)
      setError(err.response?.data?.error || 'Failed to run workflow')
    } finally {
      setRunning(false)
    }
  }

  return (
    <AppShell title="Workflow Editor">
      {error ? <div className="pill pill--danger" style={{ marginBottom: 16 }}>{error}</div> : null}
      <section className="surface-card">
        {workflow ? (
          <>
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h2 style={{ marginTop: 0, marginBottom: 0 }}>{workflow.name}</h2>
              <span className="pill">v{workflow.version}</span>
            </div>
            <p>{workflow.description}</p>
            <div className="row" style={{ marginBottom: 18 }}>
              <span className={workflow.status === 'active' ? 'pill pill--success' : 'pill pill--warning'}>{workflow.status}</span>
              <span className="pill">Nodes: {workflow.nodes.length}</span>
              <span className="pill">Edges: {workflow.edges.length}</span>
              <button onClick={runWorkflow} className="btn" disabled={running} type="button">
                {running ? 'Running...' : 'Run workflow'}
              </button>
            </div>
            {runMessage ? <div className="pill pill--success" style={{ marginBottom: 16 }}>{runMessage}</div> : null}
            <div className="surface-card" style={{ background: 'rgba(15,23,42,0.78)' }}>
              <strong>Canvas placeholder</strong>
              <p style={{ color: '#cbd5e1' }}>This is where the React Flow workspace, node palette, and configuration panel will sit.</p>
            </div>
          </>
        ) : (
          !error && <p>Loading workflow...</p>
        )}
      </section>
    </AppShell>
  )
}

WorkflowEditorPage.protected = true
