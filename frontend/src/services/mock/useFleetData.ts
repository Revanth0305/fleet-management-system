import React from 'react'
import { formFields, initialDataset, type FleetDataset, type ListId, type TableRow } from '../../types'

const storageKey = 'fleet-demo-data-v1'

const demoSections: ListId[] = ['vehicles', 'drivers', 'purchaseOrders', 'trips', 'expenses', 'payments', 'loadTransfers', 'financial', 'reports']

function readSavedData(): FleetDataset {
  try {
    const serialized = localStorage.getItem(storageKey)
    if (!serialized) return initialDataset
    const saved = JSON.parse(serialized) as Partial<FleetDataset>
    const merged = { ...initialDataset, ...saved } as FleetDataset
    for (const section of demoSections) {
      const savedRows = Array.isArray(saved[section]) ? saved[section] as TableRow[] : []
      const savedIds = new Set(savedRows.map((row) => String(row.id)))
      merged[section] = [...savedRows, ...initialDataset[section].filter((row) => !savedIds.has(String(row.id)))]
    }
    const savedHistory = Array.isArray(saved.collectionHistory) ? saved.collectionHistory : []
    const historyIds = new Set(savedHistory.map((row) => String(row.id)))
    merged.collectionHistory = [...savedHistory, ...initialDataset.collectionHistory.filter((row) => !historyIds.has(String(row.id)))]
    return merged
  } catch {
    localStorage.removeItem(storageKey)
    return initialDataset
  }
}

function parseRow(section: ListId, values: Record<string, string>, persistedId?: string): TableRow {
  const numeric = new Set(formFields[section].filter((field) => field.type === 'number').map((field) => field.name))
  const parsed: Record<string, string | number> = {}
  Object.entries(values).forEach(([key, value]) => { parsed[key] = numeric.has(key) ? Number(value || 0) : value.trim() })
  return { id: persistedId || String(parsed.id || `${section.toUpperCase()}-${Date.now().toString().slice(-5)}`), ...parsed }
}

export function useFleetData() {
  const [data, setData] = React.useState<FleetDataset>(readSavedData)

  React.useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(data)) }, [data])

  const mergeServerVehicles = React.useCallback((vehicles: TableRow[]) => {
    setData((current) => {
      const byId = new Map(current.vehicles.map((vehicle) => [vehicle.id, vehicle]))
      vehicles.forEach((vehicle) => byId.set(vehicle.id, { ...byId.get(vehicle.id), ...vehicle }))
      return { ...current, vehicles: [...byId.values()] }
    })
  }, [])

  const addRecord = React.useCallback((section: ListId, values: Record<string, string>, persistedId?: string) => {
    const row = parseRow(section, values, persistedId)
    setData((current) => {
      const next: FleetDataset = { ...current, [section]: [row, ...current[section]] }
      if (section === 'payments') {
        const tripRef = String(row.trip || '')
        const amount = Number(row.collected || 0)
        const trip = current.trips.find((item) => item.id === tripRef)
        const summary = current.payments.find((item) => item.trip === tripRef)
        const totalCollected = Number(summary?.collected ?? trip?.collected ?? 0) + amount
        const rent = Number(summary?.rent ?? trip?.revenue ?? row.rent ?? 0)
        const outstanding = Math.max(0, rent - totalCollected)
        const pod = outstanding === 0 ? 'Paid' : String(row.pod || summary?.pod || 'Partially paid')
        const updatedSummary: TableRow = { id: summary?.id || `PM-${Date.now().toString().slice(-4)}`, date: row.date, company: row.company || summary?.company || trip?.company || '', trip: tripRef, rent, collected: totalCollected, outstanding, pod }
        next.collectionHistory = [row, ...current.collectionHistory]
        next.payments = summary ? current.payments.map((item) => item.trip === tripRef ? updatedSummary : item) : [updatedSummary, ...current.payments]
        next.trips = current.trips.map((item) => item.id === tripRef ? { ...item, collected: totalCollected, receivable: outstanding, pod } : item)
        return next
      }
      if (section === 'expenses') {
        const tripRef = String(row.trip || '')
        const vehicleRef = String(row.vehicle || '')
        const amount = Number(row.amount || 0)
        if (tripRef.startsWith('TR-')) {
          next.trips = current.trips.map((item) => item.id === tripRef ? { ...item, expenses: Number(item.expenses || 0) + amount, estimatedProfit: Number(item.estimatedProfit || 0) - amount } : item)
        }
        if (vehicleRef) next.vehicles = current.vehicles.map((item) => item.registration === vehicleRef ? { ...item, monthExpense: Number(item.monthExpense || 0) + amount } : item)
        if (String(row.category || '').toLowerCase().includes('advance') && vehicleRef) {
          const assignedDriver = current.vehicles.find((vehicle) => vehicle.registration === vehicleRef)?.driver
          next.drivers = current.drivers.map((driver) => driver.name === assignedDriver ? { ...driver, advances: Number(driver.advances || 0) + amount } : driver)
        }
      }
      if (section === 'trips') {
        const tripRef = String(row.id)
        const vehicleRef = String(row.vehicle || '')
        const driverName = String(row.driver || '')
        const poRef = String(row.po || '')
        next.trips = [{ ...row, expenses: 0, collected: 0, receivable: Number(row.revenue || 0), estimatedProfit: Number(row.revenue || 0), pod: 'Pending' }, ...current.trips.filter((item) => item.id !== tripRef)]
        if (vehicleRef) next.vehicles = current.vehicles.map((item) => item.registration === vehicleRef ? { ...item, driver: driverName || item.driver, currentTrip: `${tripRef} · ${String(row.route || '')}`, status: 'On trip' } : item)
        if (poRef) next.purchaseOrders = current.purchaseOrders.map((item) => item.id === poRef ? { ...item, trip: tripRef, status: String(row.status || 'Assigned') } : item)
        next.payments = [{ id: `PM-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().slice(0, 10), company: String(row.company || ''), trip: tripRef, rent: Number(row.revenue || 0), collected: 0, outstanding: Number(row.revenue || 0), pod: 'Pending' }, ...current.payments]
      }
      if (section === 'vehicles') {
        const driverName = String(row.driver || '')
        const registration = String(row.registration || '')
        if (driverName) next.drivers = current.drivers.map((driver) => driver.name === driverName ? { ...driver, vehicle: registration } : driver)
      }
      if (section === 'loadTransfers') {
        const linked: string[] = String(row.linkedTrips || '').match(/TR-[A-Za-z0-9-]+/g) || []
        if (linked.length) next.trips = current.trips.map((trip) => linked.includes(trip.id) ? { ...trip, transferRefs: [String(trip.transferRefs || ''), String(row.id)].filter(Boolean).join(', ') } : trip)
      }
      if (section === 'purchaseOrders') {
        const poRef = String(row.id)
        next.purchaseOrders = [row, ...current.purchaseOrders.filter((item) => item.id !== poRef)]
      }
      return next
    })
    return row
  }, [])

  return { data, addRecord, mergeServerVehicles }
}
