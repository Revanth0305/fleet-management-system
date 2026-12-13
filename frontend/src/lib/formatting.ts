import { columnConfig, type ListId, type TableRow } from '../types'

const moneyKeys = new Set(['monthExpense', 'advances', 'balance', 'rent', 'revenue', 'expenses', 'collected', 'receivable', 'estimatedProfit', 'amount', 'cost', 'outstanding'])
const currencyFormatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export function formatMoney(value: unknown): string {
  const amount = Number(value || 0)
  return currencyFormatter.format(Number.isFinite(amount) ? amount : 0)
}

export function formatCell(row: TableRow, key: string): string {
  const value = row[key]
  if (value === undefined || value === null || value === '') return '—'
  if (moneyKeys.has(key)) return formatMoney(value)
  return String(value)
}

export function searchRows(rows: TableRow[], query: string, section: ListId): TableRow[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return rows
  const keys = columnConfig[section].map((column) => column.key)
  return rows.filter((row) => keys.some((key) => String(row[key] ?? '').toLowerCase().includes(normalized)))
}

export function displayDate(value: unknown): string {
  if (typeof value !== 'string' || !value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}
