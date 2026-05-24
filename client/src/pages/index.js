import Link from 'next/link'
import React from 'react'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <section style={{ width: 'min(1120px, 100%)', borderRadius: 32, padding: 36, border: '1px solid rgba(148,163,184,0.18)', background: 'linear-gradient(135deg, rgba(15,23,42,0.88), rgba(30,41,59,0.82))', boxShadow: '0 30px 100px rgba(2,6,23,0.45)' }}>
        <div className="brand-mark" style={{ marginBottom: 18 }}>
          <span className="brand-mark__orb" />
          <strong>Agentflow_AI</strong>
        </div>
        <h1 style={{ fontSize: 'clamp(44px, 6vw, 80px)', lineHeight: 0.94, letterSpacing: '-0.06em', margin: 0, maxWidth: 12 }}>AI operations automation, visually orchestrated.</h1>
        <p style={{ maxWidth: 760, color: '#cbd5e1', fontSize: 18, lineHeight: 1.75, marginTop: 18 }}>
          Build workflows from plain language, connect Gmail, Slack, Discord, and Google Sheets, then watch every execution stream in real time.
        </p>
        <div className="row" style={{ marginTop: 24 }}>
          <Link href="/login" className="btn">Open console</Link>
          <Link href="/register" className="btn-secondary">Create account</Link>
          <Link href="/dashboard" className="pill">Dashboard preview</Link>
        </div>
        <div className="metric-grid" style={{ marginTop: 28 }}>
          {[
            ['Prompt-to-workflow', 'Generate and edit automations from natural language'],
            ['Live execution', 'Observe planner, execution, validation, and recovery events'],
            ['Secure integrations', 'OAuth connections with encrypted token storage']
          ].map(([headline, text]) => (
            <article key={headline} className="metric-card">
              <div className="metric-card__label">{headline}</div>
              <div style={{ marginTop: 10, color: '#e2e8f0', lineHeight: 1.6 }}>{text}</div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
