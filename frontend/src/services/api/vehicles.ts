import type { TableRow } from '../../types'

type VehicleDto = {
  id: string
  registrationNumber: string
  vehicleType: string
  status: 'AVAILABLE' | 'ON_TRIP' | 'MAINTENANCE'
  defaultDriverName: string | null
  serviceDate: string | null
}

function toRow(vehicle: VehicleDto): TableRow {
  const status = vehicle.status === 'ON_TRIP' ? 'On trip' : vehicle.status === 'MAINTENANCE' ? 'Maintenance' : 'Available'
  return {
    id: vehicle.id,
    registration: vehicle.registrationNumber,
    type: vehicle.vehicleType,
    driver: vehicle.defaultDriverName || '',
    currentTrip: status === 'On trip' ? 'On trip' : 'Available',
    status,
    serviceDate: vehicle.serviceDate || '',
    monthExpense: 0,
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, { ...init, headers: { 'Content-Type': 'application/json', ...init?.headers } })
  if (!response.ok) {
    const message = await response.json().catch(() => null) as { error?: string } | null
    throw new Error(message?.error || `Local API returned ${response.status}`)
  }
  return response.json() as Promise<T>
}

export async function listVehicles(): Promise<TableRow[]> {
  const vehicles = await request<VehicleDto[]>('/api/v1/vehicles')
  return vehicles.map(toRow)
}

export async function createVehicle(values: Record<string, string>): Promise<TableRow> {
  const status = values.status === 'On trip' ? 'ON_TRIP' : values.status === 'Maintenance' ? 'MAINTENANCE' : 'AVAILABLE'
  const vehicle = await request<VehicleDto>('/api/v1/vehicles', {
    method: 'POST',
    body: JSON.stringify({
      registrationNumber: values.registration,
      vehicleType: values.type,
      status,
      defaultDriverName: values.driver || null,
      serviceDate: values.serviceDate || null,
    }),
  })
  return toRow(vehicle)
}
