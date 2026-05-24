import Link from 'next/link'
import React from 'react'

export default function AuthShell({ title, subtitle, children, eyebrow = 'Agentflow_AI' }) {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 20 }}>
      <div style={{ width: 'min(1160px, 100%)', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 18 }}>
        <section style={{ border: '1px solid rgba(148,163,184,0.20)', borderRadius: 30, padding: 32, background: 'linear-gradient(135deg, rgba(124,58,237,0.26), rgba(6,182,212,0.18), rgba(15,23,42,0.60))', boxShadow: '0 30px 100px rgba(2,6,23,0.45)' }}>
          <div className="brand-mark" style={{ marginBottom: 32 }}>
            <span className="brand-mark__orb" />
            <span>
              <span style={{ display: 'block', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#cbd5e1' }}>{eyebrow}</span>
              <strong style={{ fontSize: 20 }}>Automation that feels alive</strong>
            </span>
          </div>
          <div style={{ maxWidth: 560 }}>
            <h1 style={{ fontSize: 'clamp(38px, 5vw, 64px)', lineHeight: 0.95, letterSpacing: '-0.06em', margin: '0 0 16px' }}>{title}</h1>
            <p style={{ color: '#e2e8f0', fontSize: 18, lineHeight: 1.7, margin: 0 }}>{subtitle}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, marginTop: 28 }}>
            {[
              ['Multi-agent', 'Planner, execution, validation, recovery'],
              ['Live timeline', 'Socket-driven execution visibility'],
              ['Connected apps', 'OAuth ready Gmail, Slack, Discord, Sheets']
            ].map(([headline, text]) => (
              <div key={headline} style={{ padding: 14, borderRadius: 18, background: 'rgba(15,23,42,0.35)', border: '1px solid rgba(255,255,255,0.10)' }}>
                <strong style={{ display: 'block', marginBottom: 6 }}>{headline}</strong>
                <span style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.5 }}>{text}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link href="/" className="pill">Back to home</Link>
          </div>
        </section>
        <section className="auth-card" style={{ padding: 28, background: 'rgba(15,23,42,0.78)' }}>
          <div style={{ marginBottom: 20 }}>
            <div className="hero-strip__eyebrow">Secure access</div>
            <h2 style={{ margin: '8px 0 10px', fontSize: 28, letterSpacing: '-0.04em' }}>{title}</h2>
            {subtitle ? <p style={{ margin: 0, color: '#94a3b8', lineHeight: 1.6 }}>{subtitle}</p> : null}
          </div>
          {children}
        </section>
      </div>
    </main>
  )
}
