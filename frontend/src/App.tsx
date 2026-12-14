import { useEffect, useState } from 'react'
import { AppShell } from './components/layout/AppShell'
import { CreateRecordDialog } from './components/shared/CreateRecordDialog'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { EntityListPage } from './features/shared/EntityListPage'
import { createVehicle, listVehicles } from './services/api/vehicles'
import { useFleetData } from './services/mock/useFleetData'
import { sectionLabels, type ListId, type PageId, type TableRow } from './types'

export default function App() {
  const { data, addRecord, mergeServerVehicles } = useFleetData()
  const [localDbStatus, setLocalDbStatus] = useState('Connecting to local database…')
  const [active, setActive] = useState<PageId>('dashboard')
  const [createTarget, setCreateTarget] = useState<ListId | null>(null)
  const [selected, setSelected] = useState<TableRow | null>(null)
  const [selectedSection, setSelectedSection] = useState<PageId>('dashboard')
  const [toast, setToast] = useState('')

  useEffect(() => {
    let activeRequest = true
    listVehicles().then((vehicles) => {
      if (!activeRequest) return
      mergeServerVehicles(vehicles)
      setLocalDbStatus('Local database connected · vehicle records save on this computer')
    }).catch(() => {
      if (activeRequest) setLocalDbStatus('Local database offline · other demo records stay in this browser')
    })
    return () => { activeRequest = false }
  }, [mergeServerVehicles])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  async function saveRecord(values: Record<string, string>) {
    if (!createTarget) return
    let row: TableRow
    if (createTarget === 'vehicles') {
      const persisted = await createVehicle(values)
      row = addRecord(createTarget, values, String(persisted.id))
      mergeServerVehicles([persisted])
      setLocalDbStatus('Local database connected · vehicle records save on this computer')
      setToast('Vehicle saved to the local database')
    } else {
      row = addRecord(createTarget, values)
      setToast(`${String(row.id)} saved to this browser's demo data`)
    }
    setCreateTarget(null)
    setActive(createTarget)
  }

  function openRecord(row: TableRow, section: PageId) {
    setSelectedSection(section)
    if (section === 'payments') {
      const history = data.collectionHistory.filter((entry) => entry.trip === row.trip)
        .map((entry) => `${String(entry.date)} · ${String(entry.collected)} received`).join(' / ')
      setSelected({ ...row, collectionHistory: history || 'No collection events recorded yet' })
    } else setSelected(row)
  }

  function openTrip(trip: TableRow) {
    setActive('trips')
    openRecord(trip, 'trips')
  }

  return <AppShell active={active} onSelect={(page) => { setActive(page); setSelected(null) }}>
    <div role="status" style={{ marginBottom: 16, padding: '9px 12px', borderRadius: 10, background: '#eef5f1', color: '#47665a', fontSize: 12 }}>{localDbStatus}</div>
    {active === 'dashboard'
      ? <DashboardPage trips={data.trips} payments={data.payments} expenses={data.expenses} onCreate={setCreateTarget} onOpenTrip={openTrip} />
      : <EntityListPage section={active} rows={data[active]} localDatabaseConnected={localDbStatus.startsWith('Local database connected')} onCreate={() => active !== 'reports' && setCreateTarget(active)} onOpen={(row) => openRecord(row, active)} />}
    {createTarget && <CreateRecordDialog section={createTarget} onClose={() => setCreateTarget(null)} onSubmit={saveRecord} />}
    {selected && <RecordDetail section={selectedSection} row={selected} onClose={() => setSelected(null)} onCreate={setCreateTarget} />}
    {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
  </AppShell>
}

function RecordDetail({ section, row, onClose, onCreate }: { section: PageId; row: TableRow; onClose: () => void; onCreate: (section: ListId) => void }) {
  const quickAction: Partial<Record<PageId, { label: string; target: ListId }>> = {
    trips: { label: 'Add trip expense', target: 'expenses' },
    purchaseOrders: { label: 'Create linked trip', target: 'trips' },
    payments: { label: 'Record collection', target: 'payments' },
    vehicles: { label: 'Record maintenance', target: 'expenses' },
  }
  const action = quickAction[section]
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <div className="dialog-heading"><div><div className="eyebrow">{sectionLabels[section]} · SAMPLE RECORD</div><h2 id="detail-title">{String(row.registration || row.name || row.id || 'Record')}</h2><p>{String(row.route || row.company || row.type || row.remark || 'Details from the local interactive demo')}</p></div><button className="close-button" aria-label="Close details" onClick={onClose}>×</button></div>
      <div className="detail-grid">{Object.entries(row).filter(([key]) => key !== 'id').map(([key, value]) => <div className="detail-item" key={key}><span>{key.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`).replace(/^./, (letter) => letter.toUpperCase())}</span><strong>{value === '' || value === undefined ? '—' : String(value)}</strong></div>)}</div>
      <p className="form-notice"><span>i</span> This record is stored in this browser only. Any estimated financial values are illustrative and need client confirmation.</p>
      <div className="dialog-actions"><button className="button button-secondary" onClick={onClose}>Close</button>{action && <button className="button button-primary" onClick={() => { onClose(); onCreate(action.target) }}>{action.label}</button>}</div>
    </section>
  </div>
}
