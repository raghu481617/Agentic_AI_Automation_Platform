import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import api from '../../lib/api'
import AppShell from '../../components/AppShell'

function NodeCard({ node }) {
  return (
    <article className="surface-card" style={{ background: 'rgba(15,23,42,0.72)' }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>{node.data?.label || node.id}</strong>
        <span className="pill">{node.type}</span>
      </div>
      <div style={{ color: '#cbd5e1', marginTop: 8 }}>{node.data?.description || 'No description'}</div>
      {node.data?.provider ? <div style={{ marginTop: 8 }} className="pill">Provider: {node.data.provider}</div> : null}
    </article>
  )
}

export default function WorkflowBuilderPage() {
  const [prompt, setPrompt] = useState('Send an email to me@example.com when a new invoice arrives')
  const [workflowName, setWorkflowName] = useState('')
  const [description, setDescription] = useState('')
  const [generated, setGenerated] = useState(null)
  const [saveState, setSaveState] = useState('idle')
  const [error, setError] = useState(null)
  const [workflowList, setWorkflowList] = useState([])

  const statusLabel = useMemo(() => {
    if (saveState === 'saving') return 'Saving...'
    if (saveState === 'saved') return 'Saved'
    return 'Ready'
  }, [saveState])

  async function loadWorkflows() {
    try {
      const res = await api.get('/api/workflows')
      setWorkflowList(res.data.items || [])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load workflows')
    }
  }

  useEffect(() => {
    loadWorkflows()
  }, [])

  async function generateWorkflow() {
    try {
      setError(null)
      const res = await api.post('/api/workflows/generate', { prompt })
      setGenerated(res.data.workflow)
      setWorkflowName((current) => current || res.data.workflow.name)
      setDescription(res.data.workflow.description || prompt)
      setSaveState('idle')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate workflow')
    }
  }

  async function saveWorkflow() {
    try {
      if (!generated) return
      setSaveState('saving')
      const body = {
        name: workflowName || generated.name,
        description: description || generated.description,
        status: generated.status || 'draft',
        trigger: generated.trigger,
        nodes: generated.nodes,
        edges: generated.edges,
        tags: generated.tags,
        version: generated.version || 1
      }
      await api.post('/api/workflows', body)
      setSaveState('saved')
      await loadWorkflows()
    } catch (err) {
      setSaveState('idle')
      setError(err.response?.data?.error || 'Failed to save workflow')
    }
  }

  return (
    <AppShell title="Workflow Builder">
      <div className="stack">
        {error ? <div className="pill pill--danger">{error}</div> : null}
        <section className="surface-card">
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h2 style={{ marginTop: 0 }}>Prompt to workflow</h2>
              <p style={{ color: '#94a3b8' }}>Generate a runnable workflow graph from plain English, then save it to the workflow library.</p>
            </div>
            <span className="pill">{statusLabel}</span>
          </div>
          <div className="stack">
            <label className="label">
              <span>Workflow prompt</span>
              <textarea className="textarea" rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Example: Send an email to me@example.com when a new invoice arrives" />
            </label>
            <div className="row">
              <button className="btn" onClick={generateWorkflow} type="button">Generate graph</button>
              <button className="btn-secondary" onClick={saveWorkflow} type="button" disabled={!generated || saveState === 'saving'}>Save workflow</button>
              <Link className="pill" href="/executions">Open executions</Link>
            </div>
          </div>
        </section>

        <section className="surface-card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h3 style={{ marginTop: 0 }}>Workflow metadata</h3>
            <span className="pill">{generated ? `${generated.nodes.length} nodes` : 'No graph yet'}</span>
          </div>
          <div className="stack">
            <label className="label">
              <span>Name</span>
              <input className="input" value={workflowName} onChange={(e) => setWorkflowName(e.target.value)} placeholder="Workflow name" />
            </label>
            <label className="label">
              <span>Description</span>
              <input className="input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Workflow description" />
            </label>
          </div>
        </section>

        <section className="surface-card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h3 style={{ marginTop: 0 }}>Generated graph</h3>
            <Link className="pill" href="/workflows/demo">Open demo</Link>
          </div>
          {generated ? (
            <div className="surface-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
              {generated.nodes.map((node) => <NodeCard key={node.id} node={node} />)}
            </div>
          ) : (
            <div className="surface-card" style={{ background: 'rgba(15,23,42,0.72)' }}>
              Generate a graph to preview nodes and connections here.
            </div>
          )}
          {generated?.edges?.length ? (
            <div style={{ marginTop: 16 }}>
              <h4 style={{ marginBottom: 8 }}>Edges</h4>
              <div className="row">
                {generated.edges.map((edge) => <span key={edge.id} className="pill">{edge.source} → {edge.target}</span>)}
              </div>
            </div>
          ) : null}
        </section>

        <section className="surface-card">
          <h3 style={{ marginTop: 0 }}>Saved workflows</h3>
          <div className="surface-grid">
            {workflowList.map((workflow) => (
              <article key={workflow._id} className="surface-card">
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <strong>{workflow.name}</strong>
                  <Link href={`/workflows/${workflow._id}`} className="pill">Open editor</Link>
                </div>
                <div style={{ color: '#94a3b8', marginTop: 6 }}>{workflow.status} · version {workflow.version}</div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}

WorkflowBuilderPage.protected = true
