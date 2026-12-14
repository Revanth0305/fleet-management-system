import { useMemo, useState } from 'react'
import { columnConfig, sectionLabels, type ListId, type TableRow } from '../../types'
import { formatCell, formatMoney, searchRows } from '../../lib/formatting'

type Props = { section: ListId; rows: TableRow[]; localDatabaseConnected?: boolean; onCreate: () => void; onOpen: (row: TableRow) => void }
const actionLabels: Record<ListId, string> = { vehicles: 'Add vehicle', drivers: 'Add driver', purchaseOrders: 'New purchase order', trips: 'Create trip', expenses: 'Record expense', payments: 'Record collection', loadTransfers: 'Record transfer', financial: 'Add transaction', reports: '' }
const descriptions: Record<ListId, string> = {
  vehicles: 'Keep registrations, assignments, service history, and vehicle costs together.', drivers: 'Review driver assignments and track salary and advance records.', purchaseOrders: 'Capture customer loads, agreed rent, routes, and connected trip progress.', trips: 'Follow each load from assignment through delivery, POD, and collection.', expenses: 'Record trip and vehicle costs with clear links to the related work.', payments: 'Follow POD status, collections, and balances still due from customers.', loadTransfers: 'Track goods moved between vehicles and the trips they affect.', financial: 'Keep chit contributions and owner cash movements apart from trip profit.', reports: 'Review monthly and fleet summaries. Demo totals are estimates, not accounting statements.',
}
const statusKeys: Partial<Record<ListId, string>> = { vehicles: 'status', drivers: 'status', purchaseOrders: 'status', trips: 'status', payments: 'pod', loadTransfers: 'status', financial: 'type', reports: 'status' }
const numericSort = new Set(['monthExpense', 'advances', 'balance', 'rent', 'revenue', 'expenses', 'collected', 'receivable', 'amount', 'cost', 'outstanding'])

export function EntityListPage({ section, rows, localDatabaseConnected = false, onCreate, onOpen }: Props) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [sortKey, setSortKey] = useState(columnConfig[section][0]?.key || 'id')
  const [ascending, setAscending] = useState(true)
  const statusKey = statusKeys[section]
  const choices = useMemo(() => [...new Set(rows.map((row) => String(row[statusKey || 'status'] || '')).filter(Boolean))], [rows, statusKey])
  const filtered = useMemo(() => {
    const searched = searchRows(rows, query, section).filter((row) => status === 'All' || String(row[statusKey || 'status'] || '') === status)
    return [...searched].sort((a, b) => {
      const av = a[sortKey] ?? ''; const bv = b[sortKey] ?? ''
      const order = numericSort.has(sortKey) ? Number(av) - Number(bv) : String(av).localeCompare(String(bv), undefined, { numeric: true })
      return ascending ? order : -order
    })
  }, [rows, query, section, status, statusKey, sortKey, ascending])
  const amountKey: Record<ListId, string> = { vehicles: 'monthExpense', drivers: 'advances', purchaseOrders: 'rent', trips: 'revenue', expenses: 'amount', payments: 'outstanding', loadTransfers: 'cost', financial: 'amount', reports: 'revenue' }
  const totalAmount = rows.reduce((sum, row) => sum + Number(row[amountKey[section]] || 0), 0)
  const cols = columnConfig[section]

  return <section className="list-page">
    <div className="page-heading"><div><div className="eyebrow">FLEET OPERATIONS · DEMO WORKSPACE</div><h1>{sectionLabels[section]}</h1><p>{descriptions[section]}</p></div><div className="heading-actions">{actionLabels[section] && <button className="button button-primary" onClick={onCreate}><span>＋</span>{actionLabels[section]}</button>}</div></div>
    <div className="demo-notice"><span className="notice-icon">i</span><span><strong>Sample data for client review.</strong> This listing is interactive; rupee amounts and any balance/profit estimates are illustrative until currency and business rules are confirmed.</span></div>
    <div className="list-summary"><div><span>Matching records</span><strong>{filtered.length}<small> / {rows.length}</small></strong></div><div><span>{section === 'vehicles' && localDatabaseConnected ? 'Vehicle records' : section === 'expenses' ? 'Recorded entries' : section === 'payments' ? 'Outstanding entries' : section === 'financial' ? 'Owner transactions' : 'Demo records'}</span><strong>{rows.length}</strong></div><div><span>Illustrative total</span><strong>{formatMoney(totalAmount)}</strong></div><div><span>Data source</span><strong className="demo-data-label"><i /> {section === 'vehicles' && localDatabaseConnected ? 'Local database + sample' : 'Browser demo'}</strong></div></div>
    <div className="panel listing-panel">
      <div className="listing-toolbar"><div className="search-box"><span aria-hidden="true">⌕</span><input aria-label={`Search ${sectionLabels[section]}`} placeholder={`Search ${sectionLabels[section].toLowerCase()}...`} value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></div>
        {statusKey && <label className="filter-select"><span>Filter</span><select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option>{choices.map((choice) => <option key={choice}>{choice}</option>)}</select></label>}
        {(query || status !== 'All') && <button className="clear-filters" onClick={() => { setQuery(''); setStatus('All') }}>Clear filters</button>}
      </div>
      <div className="table-scroll"><table><thead><tr>{cols.map((column) => <th key={column.key}><button className="sort-button" onClick={() => sortKey === column.key ? setAscending((value) => !value) : (setSortKey(column.key), setAscending(true))}>{column.label}{sortKey === column.key && <span>{ascending ? " ↑" : " ↓"}</span>}</button></th>)}{section !== "reports" && <th className="actions-heading">Details</th>}</tr></thead>
        <tbody>{filtered.map((row) => <tr key={row.id} onClick={() => onOpen(row)} tabIndex={0} onKeyDown={(event) => { if (event.key === 'Enter') onOpen(row) }}>{cols.map((column, index) => <td key={column.key} data-label={column.label}>{index === 0 ? <strong className="primary-cell">{formatCell(row, column.key)}</strong> : <span className={column.key === 'status' || column.key === 'pod' ? `status-pill ${tone(String(row[column.key] || ''))}` : ''}>{formatCell(row, column.key)}</span>}</td>)}{section !== 'reports' && <td data-label="Details"><button className="row-open" onClick={(event) => { event.stopPropagation(); onOpen(row) }} aria-label={`Open ${String(row.id)}`}>View <span>↗</span></button></td>}</tr>)}</tbody></table></div>
      {filtered.length === 0 && <div className="empty-state"><div>⌕</div><strong>{rows.length ? 'No matching records' : 'Nothing here yet'}</strong><p>{rows.length ? 'Try another search or clear the filters.' : 'Add a demo record to begin exploring this screen.'}</p>{(query || status !== 'All') && <button className="button button-secondary" onClick={() => { setQuery(''); setStatus('All') }}>Clear filters</button>}</div>}
      <div className="table-footer"><span>Showing <strong>{filtered.length ? 1 : 0}–{filtered.length}</strong> of <strong>{filtered.length}</strong> results</span><span>{section === 'vehicles' && localDatabaseConnected ? 'Saved vehicles stay on this computer' : 'Interactive demo · changes stay in this browser'}</span></div>
    </div>
    <p className="page-footnote">Figures are demo-only. Keep earned revenue, collections, receivables, operating expenses, owner transactions, and available cash distinct.</p>
  </section>
}

function tone(value: string): string { const s = value.toLowerCase(); if (s.includes('closed') || s.includes('accepted') || s.includes('completed') || s.includes('active') || s.includes('paid')) return 'tone-green'; if (s.includes('transit') || s.includes('submitted') || s.includes('partial') || s.includes('progress')) return 'tone-blue'; if (s.includes('pending') || s.includes('planned') || s.includes('recoverable') || s.includes('draft')) return 'tone-amber'; return 'tone-gray' }
