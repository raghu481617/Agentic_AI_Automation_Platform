import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import AppShell from '../components/AppShell'

const providers = ['gmail', 'slack', 'discord', 'google-sheets', 'openrouter', 'gemini']

const providerMeta = {
  gmail: { label: 'Gmail', kind: 'oauth' },
  slack: { label: 'Slack', kind: 'oauth' },
  discord: { label: 'Discord', kind: 'oauth' },
  'google-sheets': { label: 'Google Sheets', kind: 'oauth' },
  openrouter: { label: 'OpenRouter', kind: 'api-key' },
  gemini: { label: 'Gemini', kind: 'api-key' }
}

export default function IntegrationsPage() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState({})
  const [error, setError] = useState(null)
  const [busyProvider, setBusyProvider] = useState(null)

  async function load() {
    try {
      const [listRes, statusRes] = await Promise.all([
        api.get('/api/integrations'),
        api.get('/api/integrations/status')
      ])
      setItems(listRes.data.integrations || [])
      setStatus(statusRes.data.integrations || {})
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load integrations')
    }
  }

  useEffect(() => {
    let active = true

    const refresh = async () => {
      try {
        const [listRes, statusRes] = await Promise.all([
          api.get('/api/integrations'),
          api.get('/api/integrations/status')
        ])
        if (!active) return
        setItems(listRes.data.integrations || [])
        setStatus(statusRes.data.integrations || {})
        setError(null)
      } catch (err) {
        if (active) setError(err.response?.data?.error || 'Failed to load integrations')
      }
    }

    refresh()
    const timer = setInterval(refresh, 10000)

    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  async function startOAuth(provider) {
    try {
      setBusyProvider(provider)
      const startRes = await api.get(`/api/integrations/oauth/${provider}/start`)
      if (!startRes.data.authorizationUrl) {
        throw new Error('AUTHORIZATION_URL_MISSING')
      }
      window.location.assign(startRes.data.authorizationUrl)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to connect provider')
    } finally {
      setBusyProvider(null)
    }
  }

  async function disconnect(provider) {
    try {
      setBusyProvider(provider)
      await api.post(`/api/integrations/${provider}/disconnect`)
      await load()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to disconnect provider')
    } finally {
      setBusyProvider(null)
    }
  }

  return (
    <AppShell title="Integrations">
      {error ? <div className="pill pill--danger" style={{ marginBottom: 16 }}>{error}</div> : null}
      <section className="surface-grid">
        {providers.map((provider) => {
          const providerStatus = status[provider] || { connected: false, status: 'disconnected', configured: false, providerType: providerMeta[provider].kind }
          const needsSetup = Boolean(providerStatus.setupRequired)
          const apiKeyProvider = providerStatus.providerType === 'api-key'
          const statusLabel = providerStatus.connected ? 'connected' : providerStatus.status || 'disconnected'
          return (
            <article key={provider} className="surface-card" style={{ display: 'grid', gap: 10 }}>
              <strong style={{ fontSize: 18 }}>{providerMeta[provider].label}</strong>
              <div style={{ color: '#94a3b8' }}>{apiKeyProvider ? 'API key provider' : 'OAuth provider'}</div>
              <div className="row">
                <span className={providerStatus.connected ? 'pill pill--success' : needsSetup ? 'pill pill--warning' : 'pill'}>{statusLabel}</span>
                <span className="pill">Configured: {String(Boolean(providerStatus.configured))}</span>
              </div>
              <div style={{ color: '#94a3b8' }}>Last error: {providerStatus.lastError || 'none'}</div>
              <div className="row">
                {apiKeyProvider ? (
                  <button className="btn-secondary" type="button" disabled>
                    {providerStatus.configured ? 'Configured from env' : 'Set API key in env'}
                  </button>
                ) : (
                  <button onClick={() => startOAuth(provider)} className="btn" disabled={needsSetup || busyProvider === provider} type="button">
                    {needsSetup ? 'Set env credentials' : busyProvider === provider ? 'Connecting...' : 'Connect'}
                  </button>
                )}
                <button onClick={() => disconnect(provider)} className="btn-secondary" disabled={busyProvider === provider} type="button">Disconnect</button>
              </div>
            </article>
          )
        })}
      </section>
      <section className="surface-card" style={{ marginTop: 18 }}>
        <h2 style={{ marginTop: 0 }}>Saved integrations</h2>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {items.map((item) => (
            <li key={item.id}>{item.provider}: {item.status}</li>
          ))}
        </ul>
      </section>
    </AppShell>
  )
}

IntegrationsPage.protected = true
