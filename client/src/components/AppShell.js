import Link from 'next/link'
import React from 'react'
import { useAuthStore } from '../state/useAuthStore'

export default function AppShell({ title, children }) {
  const user = useAuthStore((state) => state.user)

  return (
    <main className="app-shell">
      <header className="app-shell__topbar">
        <div className="brand-mark">
          <span className="brand-mark__orb" />
          <span>
            <span style={{ display: 'block', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#94a3b8' }}>Agentic AI Automation Platform</span>
            <strong style={{ fontSize: 18 }}>Operator Console</strong>
          </span>
        </div>
        <nav className="topbar-links">
          <Link className="topbar-link" href="/dashboard">Dashboard</Link>
          <Link className="topbar-link" href="/workflows/builder">Builder</Link>
          <Link className="topbar-link" href="/executions">Executions</Link>
          <Link className="topbar-link" href="/integrations">Integrations</Link>
          <Link className="topbar-link" href="/settings">Settings</Link>
          {user ? <span className="pill">{user.email}</span> : null}
        </nav>
      </header>
      <div className="page-shell">
        <aside className="sidebar">
          <div className="sidebar__section">
            <div className="sidebar__title">Quick nav</div>
            <Link className="sidebar__link" href="/dashboard">Dashboard</Link>
            <Link className="sidebar__link" href="/workflows/builder">Workflow Builder</Link>
            <Link className="sidebar__link" href="/executions">Execution Timeline</Link>
            <Link className="sidebar__link" href="/integrations">Connections</Link>
            <Link className="sidebar__link" href="/settings">Account Settings</Link>
          </div>
        </aside>
        <section>
          <div className="hero-strip">
            <span className="hero-strip__eyebrow">{title || 'Workspace'}</span>
            <h1 className="hero-strip__title">{title || 'Agentflow Console'}</h1>
            <p className="hero-strip__description">Plan, build, execute, and inspect automated workflows from a single command center with live integrations and execution insight.</p>
          </div>
          <div className="console-panel">
            {children}
          </div>
        </section>
      </div>
    </main>
  )
}
