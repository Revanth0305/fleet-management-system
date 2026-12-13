import { formatMoney } from '../../lib/formatting'
import type { TableRow } from '../../types'

type Props = { trips: TableRow[]; payments: TableRow[]; expenses: TableRow[]; onCreate: (section: 'trips' | 'expenses' | 'payments') => void; onOpenTrip: (trip: TableRow) => void }
const months = [{ label: 'Jul', revenue: 44, costs: 28 }, { label: 'Aug', revenue: 55, costs: 37 }, { label: 'Sep', revenue: 48, costs: 34 }, { label: 'Oct', revenue: 69, costs: 43 }, { label: 'Nov', revenue: 62, costs: 39 }, { label: 'Dec', revenue: 82, costs: 50 }]

export function DashboardPage({ trips, payments, expenses, onCreate, onOpenTrip }: Props) {
  const revenue = trips.reduce((total, row) => total + Number(row.revenue || 0), 0)
  const costs = trips.reduce((total, row) => total + Number(row.expenses || 0), 0)
  const outstanding = payments.reduce((total, row) => total + Number(row.outstanding || 0), 0)
  const profit = revenue - costs
  return <section className="dashboard-page">
    <div className="page-heading dashboard-heading"><div><div className="eyebrow">SUNDAY, 13 DECEMBER 2026 <span>·</span> DECEMBER SNAPSHOT</div><h1>Good evening, Route Owner <span className="wave">✦</span></h1><p>Here’s how your transport business is moving this month.</p></div><div className="heading-actions"><button className="button button-secondary" onClick={() => onCreate('expenses')}><span>＋</span> Add expense</button><button className="button button-primary" onClick={() => onCreate('trips')}><span>＋</span> New trip</button></div></div>
    <div className="demo-notice"><span className="notice-icon">i</span><span><strong>Interactive demo with sample data.</strong> Figures and trip profit are illustrative. Currency, expense treatment, and other accounting rules need client confirmation.</span><button aria-label="Dismiss notice">×</button></div>
    <div className="metric-grid"><Metric title="Trip revenue" value={formatMoney(revenue)} note="Across listed trips" icon="↗" tint="mint" trend="Earned amount" /><Metric title="Trip costs" value={formatMoney(costs)} note="Linked demo entries" icon="↘" tint="peach" trend="Expenses recorded" /><Metric title="Estimated profit*" value={formatMoney(profit)} note="Revenue less listed costs" icon="◌" tint="lavender" trend="Demo calculation" /><Metric title="POD outstanding" value={formatMoney(outstanding)} note="Across sample collections" icon="▣" tint="blue" trend={`${payments.filter((p) => Number(p.outstanding) > 0).length} open balances`} /></div>
    <div className="dashboard-grid dashboard-grid-main">
      <section className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">FINANCIAL OVERVIEW</span><h2>Monthly performance</h2></div><button className="select-like">2026 <span>⌄</span></button></div>
        <div className="chart-legend"><span><i className="legend-revenue" /> Revenue</span><span><i className="legend-cost" /> Expenses</span><b>Illustrative · ₹</b></div>
        <div className="chart-area" role="img" aria-label="Illustrative monthly revenue and expenses from July through December"><div className="chart-grid-lines"><span>₹8L</span><span>₹6L</span><span>₹4L</span><span>₹2L</span><span>₹0</span></div><div className="bar-groups">{months.map((month) => <div className="bar-group" key={month.label}><div className="bar-pair"><span className="bar revenue-bar" style={{ height: `${month.revenue}%` }} title={`${month.label} revenue`} /><span className="bar expense-bar" style={{ height: `${month.costs}%` }} title={`${month.label} expenses`} /></div><small>{month.label}</small></div>)}</div></div>
        <div className="chart-caption"><span><i className="tiny-dot" /> This chart uses fictional sample figures</span><button onClick={() => onCreate('payments')}>Record a collection <span>→</span></button></div>
      </section>
      <section className="panel receivable-panel"><div className="panel-heading"><div><span className="eyebrow">COLLECTIONS</span><h2>Pending POD balance</h2></div><button className="more-button" aria-label="More options">···</button></div>
        <strong className="receivable-total">{formatMoney(outstanding)}</strong><p className="subtle-copy">Outstanding across the displayed demo trips</p>
        <div className="receivable-progress"><span style={{ width: `${revenue ? Math.min(100, ((revenue - outstanding) / revenue) * 100) : 0}%` }} /></div>
        <div className="progress-labels"><span>Collected <b>{formatMoney(Math.max(0, revenue - outstanding))}</b></span><span>Expected <b>{formatMoney(revenue)}</b></span></div>
        <div className="receivable-divider" /><div className="mini-list-heading"><strong>Needs follow-up</strong><button onClick={() => onCreate('payments')}>View collections <span>→</span></button></div>
        {payments.filter((payment) => Number(payment.outstanding) > 0).slice(0, 2).map((payment) => <div className="followup-row" key={payment.id}><div className="company-mark">{String(payment.company).slice(0, 1)}</div><div className="followup-info"><strong>{payment.company}</strong><small>{payment.trip} · {payment.pod}</small></div><b>{formatMoney(payment.outstanding)}</b></div>)}
      </section>
    </div>
    <div className="dashboard-grid dashboard-grid-bottom">
      <section className="panel trips-panel"><div className="panel-heading"><div><span className="eyebrow">FLEET ACTIVITY</span><h2>Recent trips</h2></div><button className="text-link" onClick={() => onCreate('trips')}>＋ Add trip</button></div>
        <div className="recent-trip-list">{trips.slice(0, 3).map((trip) => <button className="recent-trip-row" key={trip.id} onClick={() => onOpenTrip(trip)}><div className="route-icon">⇢</div><div className="route-copy"><strong>{trip.route}</strong><small>{trip.id} <span>·</span> {trip.vehicle}</small></div><span className={`status-pill ${statusTone(String(trip.status))}`}>{trip.status}</span><div className="trip-revenue"><strong>{formatMoney(trip.revenue)}</strong><small>Revenue</small></div><span className="row-chevron">›</span></button>)}</div>
      </section>
      <section className="panel activity-panel"><div className="panel-heading"><div><span className="eyebrow">LATEST ENTRIES</span><h2>Recent expenses</h2></div><button className="more-button" aria-label="More options">···</button></div>
        <div className="expense-list">{expenses.slice(0, 4).map((expense) => <div className="expense-row" key={expense.id}><div className={`expense-icon ${String(expense.category).toLowerCase().includes('fuel') || String(expense.category).toLowerCase().includes('diesel') ? 'fuel' : 'expense'}`}>{String(expense.category).toLowerCase().includes('diesel') ? '⌁' : '↗'}</div><div className="expense-copy"><strong>{expense.category}</strong><small>{expense.note || expense.trip} <span>·</span> {expense.date}</small></div><b>{formatMoney(expense.amount)}</b></div>)}</div><button className="activity-footer" onClick={() => onCreate('expenses')}>Record expense <span>→</span></button>
      </section>
    </div>
    <p className="page-footnote">*Trip profit, cash position, salary balances, and sample rupee amounts are demo estimates only. Confirm accounting definitions before production use.</p>
  </section>
}

function Metric({ title, value, note, icon, tint, trend }: { title: string; value: string; note: string; icon: string; tint: string; trend: string }) { return <article className="metric-card"><div className="metric-top"><span>{title}</span><span className={`metric-icon ${tint}`}>{icon}</span></div><strong className="metric-value">{value}</strong><div className="metric-bottom"><span>{note}</span><span className="metric-trend">{trend}</span></div></article> }
function statusTone(status: string): string { const value = status.toLowerCase(); if (value.includes('closed') || value.includes('accepted') || value.includes('completed') || value.includes('active')) return 'tone-green'; if (value.includes('transit') || value.includes('submitted') || value.includes('partial')) return 'tone-blue'; if (value.includes('pending') || value.includes('planned') || value.includes('recoverable')) return 'tone-amber'; return 'tone-gray' }
