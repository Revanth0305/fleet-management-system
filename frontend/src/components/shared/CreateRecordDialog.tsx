import { useState } from 'react'
import type { FormEvent } from 'react'
import { formFields, type FormField, type ListId } from '../../types'

type Props = { section: ListId; onClose: () => void; onSubmit: (values: Record<string, string>) => void | Promise<void> }

const labels: Record<ListId, string> = { vehicles: 'Add vehicle', drivers: 'Add driver', purchaseOrders: 'Create purchase order', trips: 'Create trip', expenses: 'Record expense', payments: 'Record collection', loadTransfers: 'Record load transfer', financial: 'Add owner transaction', reports: 'Reports' }

export function CreateRecordDialog({ section, onClose, onSubmit }: Props) {
  const fields = formFields[section]
  const [form, setForm] = useState<Record<string, string>>(() => Object.fromEntries(fields.map((field) => [field.name, field.type === 'date' ? new Date().toISOString().slice(0, 10) : ''])) )
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const missing = fields.find((field) => field.required && !form[field.name]?.trim())
    if (missing) { setError(`Enter ${missing.label.toLowerCase()}.`); return }
    setSaving(true)
    try { await onSubmit(form) } catch (failure) { setError(failure instanceof Error ? failure.message : 'Could not save this record.') } finally { setSaving(false) }
  }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="form-dialog" role="dialog" aria-modal="true" aria-labelledby="create-title">
    <div className="dialog-heading"><div><div className="eyebrow">{section === 'vehicles' ? 'LOCAL RECORD' : 'DEMO ENTRY'}</div><h2 id="create-title">{labels[section]}</h2><p>{section === 'vehicles' ? 'Vehicle details are saved to the local database.' : 'Sample data only. You can refine these fields after client review.'}</p></div><button className="close-button" aria-label="Close dialog" onClick={onClose}>×</button></div>
    <form onSubmit={submit}><div className="form-grid">{fields.map((field) => <Field key={field.name} field={field} value={form[field.name] || ''} onChange={(value) => { setForm((current) => ({ ...current, [field.name]: value })); setError('') }} />)}</div>
      {error && <p className="form-error" role="alert">{error}</p>}{section !== 'vehicles' && <div className="form-notice"><span>i</span> Demo-only entry. Confirm accounting treatment before using these figures as business records.</div>}
      <div className="dialog-actions"><button type="button" className="button button-secondary" onClick={onClose} disabled={saving}>Cancel</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? 'Saving…' : 'Save entry'}</button></div>
    </form></section></div>
}

function Field({ field, value, onChange }: { field: FormField; value: string; onChange: (value: string) => void }) {
  return <label className="form-field"><span>{field.label}{field.required && <i> *</i>}</span>
    {field.type === 'select' ? <select required={field.required} value={value} onChange={(event) => onChange(event.target.value)}><option value="">Choose...</option>{field.options?.map((option) => <option key={option}>{option}</option>)}</select>
      : <input required={field.required} type={field.type || 'text'} min={field.type === 'number' ? 0 : undefined} step={field.type === 'number' ? '0.01' : undefined} placeholder={field.placeholder} value={value} onChange={(event) => onChange(event.target.value)} />}
  </label>
}
