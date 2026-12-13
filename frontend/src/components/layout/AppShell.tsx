import { useState, type ReactNode } from 'react'
import { navItems, sectionLabels, type PageId } from '../../types'

type Props = { active: PageId; onSelect: (page: PageId) => void; children: ReactNode }

export function AppShell({ active, onSelect, children }: Props) {
  const groups = ['Overview', 'Operations', 'Finance'] as const
  const [mobileExpanded, setMobileExpanded] = useState(false)

  return <div className="app-frame">
    {mobileExpanded && <button className="sidebar-backdrop" aria-label="Close navigation menu" onClick={() => setMobileExpanded(false)} />}
    <aside className={`sidebar ${mobileExpanded ? 'mobile-expanded' : ''}`}>
      <div className="brand-lockup">
        <div className="brand-mark desktop-brand-mark"><span>F</span></div>
        <button className="brand-mark mobile-menu-toggle" aria-label={mobileExpanded ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileExpanded} onClick={() => setMobileExpanded((open) => !open)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div><strong>Fleetwise</strong><small>TRANSPORT OPERATIONS</small></div>
      </div>
      <div className="workspace-chip"><span className="workspace-dot" /> Demo workspace <span className="chevron">⌄</span></div>
      <nav aria-label="Main navigation">{groups.map((group) => <div className="nav-group" key={group}>
        <div className="nav-label">{group}</div>
        {navItems.filter((item) => item.group === group).map((item) => <button className={`nav-item ${active === item.id ? 'active' : ''}`} key={item.id} title={sectionLabels[item.id]} aria-label={sectionLabels[item.id]} onClick={() => { onSelect(item.id); setMobileExpanded(false) }}>
          <span className="nav-icon" aria-hidden="true">{item.icon}</span><span>{sectionLabels[item.id]}</span>{item.id === 'payments' && <span className="nav-count">4</span>}
        </button>)}
      </div>)}</nav>
      <div className="sidebar-spacer" />
      <div className="sidebar-help"><span className="help-icon">?</span><div><strong>Need a hand?</strong><small>Help center · Demo only</small></div><span className="sidebar-arrow">↗</span></div>
      <div className="profile-row"><div className="avatar">RO</div><div><strong>Route Owner</strong><small>Local demo profile</small></div><button aria-label="Profile options" className="profile-more">···</button></div>
    </aside>
    <div className="main-column"><header className="topbar">
      <div className="mobile-brand"><div className="brand-mark"><span>F</span></div><strong>Fleetwise</strong></div>
      <div className="breadcrumb">Fleet workspace <span>/</span> <strong>{sectionLabels[active]}</strong></div>
      <div className="topbar-actions"><div className="demo-pill"><span /> DEMO DATA</div><button className="icon-button" aria-label="Help">?</button><button className="icon-button notification-button" aria-label="Notifications">♧<i /></button><div className="avatar top-avatar">RO</div></div>
    </header><div className="main-content">{children}</div></div>
  </div>
}