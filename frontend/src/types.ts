export type ListId = 'vehicles' | 'drivers' | 'purchaseOrders' | 'trips' | 'expenses' | 'payments' | 'loadTransfers' | 'financial' | 'reports'
export type PageId = 'dashboard' | ListId
export type TableRow = { id: string; [key: string]: string | number | boolean | undefined }
export type FleetDataset = Record<ListId, TableRow[]> & { collectionHistory: TableRow[] }

export const sectionLabels: Record<PageId, string> = {
  dashboard: 'Dashboard',
  vehicles: 'Vehicles',
  drivers: 'Drivers',
  purchaseOrders: 'Purchase orders',
  trips: 'Trips & loads',
  expenses: 'Expenses',
  payments: 'POD & payments',
  loadTransfers: 'Load transfers',
  financial: 'Owner finances',
  reports: 'Reports',
}

export const navItems: { id: PageId; group: 'Overview' | 'Operations' | 'Finance'; icon: string }[] = [
  { id: 'dashboard', group: 'Overview', icon: '◫' },
  { id: 'vehicles', group: 'Operations', icon: '▰' },
  { id: 'drivers', group: 'Operations', icon: '◉' },
  { id: 'purchaseOrders', group: 'Operations', icon: '▤' },
  { id: 'trips', group: 'Operations', icon: '⇢' },
  { id: 'expenses', group: 'Operations', icon: '↗' },
  { id: 'payments', group: 'Finance', icon: '▣' },
  { id: 'loadTransfers', group: 'Operations', icon: '⇄' },
  { id: 'financial', group: 'Finance', icon: '◌' },
  { id: 'reports', group: 'Finance', icon: '▥' },
]

export type FormField = {
  name: string
  label: string
  type?: 'text' | 'number' | 'date' | 'select'
  required?: boolean
  placeholder?: string
  options?: string[]
}

const today = '2026-12-13'

export const initialDataset: FleetDataset = {
  vehicles: [
    { id: 'V-1024', registration: 'KA-01-TR-1024', type: '32 ft container', driver: 'Arjun Kumar', currentTrip: 'TR-26031 · Bengaluru → Chennai', status: 'On trip', serviceDate: '05 Dec 2026', monthExpense: 87200 },
    { id: 'V-2048', registration: 'KA-02-TR-2048', type: '24 ft open truck', driver: 'Ravi Shetty', currentTrip: 'Available', status: 'Available', serviceDate: '28 Nov 2026', monthExpense: 64300 },
    { id: 'V-3072', registration: 'KA-03-TR-3072', type: '20 ft multi-axle', driver: 'Suresh Nair', currentTrip: 'Workshop · service review', status: 'Maintenance', serviceDate: '10 Dec 2026', monthExpense: 18400 },
  ],
  drivers: [
    { id: 'D-01', name: 'Arjun Kumar', vehicle: 'KA-01-TR-1024', payModel: 'To confirm', advances: 12000, balance: 23000, trips: 4, status: 'Active' },
    { id: 'D-02', name: 'Ravi Shetty', vehicle: 'KA-02-TR-2048', payModel: 'To confirm', advances: 8000, balance: 27000, trips: 3, status: 'Active' },
    { id: 'D-03', name: 'Suresh Nair', vehicle: 'KA-03-TR-3072', payModel: 'To confirm', advances: 3000, balance: 16000, trips: 2, status: 'Active' },
  ],
  purchaseOrders: [
    { id: 'PO-620', company: 'Northstar Components', transport: 'Metro Freight', receivedDate: today, route: 'Bengaluru → Chennai', rent: 82000, trip: 'TR-26031', status: 'In transit' },
    { id: 'PO-618', company: 'Aster Industrial Supply', transport: 'Aster Logistics', receivedDate: '2026-12-11', route: 'Mysuru → Hyderabad', rent: 76000, trip: 'TR-26029', status: 'Delivered' },
    { id: 'PO-616', company: 'BluePeak Retail', transport: 'BluePeak Transport', receivedDate: '2026-12-09', route: 'Chennai → Bengaluru', rent: 69000, trip: 'TR-26026', status: 'Closed' },
    { id: 'PO-612', company: 'Aster Industrial Supply', transport: 'Aster Logistics', receivedDate: '2026-12-07', route: 'Bengaluru → Pune', rent: 91000, trip: 'TR-26022', status: 'Delivered' },
  ],
  trips: [
    { id: 'TR-26031', po: 'PO-620', company: 'Northstar Components', route: 'Bengaluru → Chennai', vehicle: 'KA-01-TR-1024', driver: 'Arjun Kumar', status: 'In transit', pod: 'Pending', revenue: 82000, expenses: 31800, collected: 48000, receivable: 34000, estimatedProfit: 50200 },
    { id: 'TR-26029', po: 'PO-618', company: 'Aster Industrial Supply', route: 'Mysuru → Hyderabad', vehicle: 'KA-02-TR-2048', driver: 'Ravi Shetty', status: 'Delivered', pod: 'Submitted', revenue: 76000, expenses: 28600, collected: 50000, receivable: 26000, estimatedProfit: 47400 },
    { id: 'TR-26026', po: 'PO-616', company: 'BluePeak Retail', route: 'Chennai → Bengaluru', vehicle: 'KA-01-TR-1024', driver: 'Arjun Kumar', status: 'Closed', pod: 'Accepted', revenue: 69000, expenses: 29400, collected: 69000, receivable: 0, estimatedProfit: 39600 },
    { id: 'TR-26022', po: 'PO-612', company: 'Aster Industrial Supply', route: 'Bengaluru → Pune', vehicle: 'KA-02-TR-2048', driver: 'Ravi Shetty', status: 'Delivered', pod: 'Partially paid', revenue: 91000, expenses: 37200, collected: 62000, receivable: 29000, estimatedProfit: 53800 },
  ],
  expenses: [
    { id: 'EX-8801', date: today, category: 'Diesel', trip: 'TR-26031', vehicle: 'KA-01-TR-1024', quantity: '218 L', amount: 21700, note: 'Highway fuel stop' },
    { id: 'EX-8802', date: today, category: 'Toll', trip: 'TR-26031', vehicle: 'KA-01-TR-1024', quantity: '', amount: 2400, note: 'FASTag / toll entry (manual demo)' },
    { id: 'EX-8798', date: '2026-12-12', category: 'Driver advance', trip: 'TR-26031', vehicle: 'KA-01-TR-1024', quantity: '', amount: 3000, note: 'Trip advance · accounting treatment to confirm' },
    { id: 'EX-8792', date: '2026-12-11', category: 'DEF / AdBlue', trip: 'TR-26029', vehicle: 'KA-02-TR-2048', quantity: '18 L', amount: 1150, note: 'AdBlue refill' },
    { id: 'EX-8784', date: '2026-12-10', category: 'Maintenance', trip: 'Vehicle-level', vehicle: 'KA-02-TR-2048', quantity: '', amount: 6800, note: 'Preventive service' },
    { id: 'EX-8770', date: '2026-12-08', category: 'Tyre / puncture', trip: 'TR-26022', vehicle: 'KA-02-TR-2048', quantity: '', amount: 1850, note: 'Roadside puncture repair · sample entry' },
  ],
  payments: [
    { id: 'PM-301', date: today, company: 'Northstar Components', trip: 'TR-26031', rent: 82000, collected: 48000, outstanding: 34000, pod: 'Pending' },
    { id: 'PM-298', date: '2026-12-12', company: 'Aster Industrial Supply', trip: 'TR-26029', rent: 76000, collected: 50000, outstanding: 26000, pod: 'Submitted' },
    { id: 'PM-294', date: '2026-12-10', company: 'BluePeak Retail', trip: 'TR-26026', rent: 69000, collected: 69000, outstanding: 0, pod: 'Accepted' },
    { id: 'PM-290', date: '2026-12-09', company: 'Aster Industrial Supply', trip: 'TR-26022', rent: 91000, collected: 62000, outstanding: 29000, pod: 'Partially paid' },
  ],
  loadTransfers: [
    { id: 'LT-011', date: '2026-12-11', from: 'KA-02-TR-2048', to: 'KA-01-TR-1024', linkedTrips: 'TR-26029 → TR-26031', goods: 'Packaged components', quantity: '12 pallets', cost: 1800, status: 'Completed' },
    { id: 'LT-010', date: '2026-12-10', from: 'KA-01-TR-1024', to: 'KA-02-TR-2048', linkedTrips: 'TR-26026 → TR-26022', goods: 'Auto parts', quantity: '6 pallets', cost: 1200, status: 'In progress' },
  ],
  financial: [
    { id: 'OF-042', date: today, type: 'Chit contribution', amount: 15000, direction: 'Business outflow', remark: 'Illustrative monthly vehicle chit', status: 'Recorded' },
    { id: 'OF-041', date: '2026-12-12', type: 'Self-use', amount: 5000, direction: 'Owner withdrawal', remark: 'Personal use · sample remark', status: 'Recorded' },
    { id: 'OF-039', date: '2026-12-08', type: 'Owner funds added', amount: 8000, direction: 'Business inflow', remark: 'Temporary top-up · repayment rules to confirm', status: 'Recoverable' },
  ],
  reports: [
    { id: '2026-12', month: 'December 2026', trips: 11, revenue: 684000, expenses: 271500, estimatedProfit: 412500, receivable: 89000, status: 'Demo estimate' },
    { id: '2026-11', month: 'November 2026', trips: 9, revenue: 592000, expenses: 244000, estimatedProfit: 348000, receivable: 71000, status: 'Demo estimate' },
    { id: '2026-10', month: 'October 2026', trips: 10, revenue: 618000, expenses: 259000, estimatedProfit: 359000, receivable: 64000, status: 'Demo estimate' },
  ],
  collectionHistory: [
    { id: 'RC-301-A', date: '2026-12-11', company: 'Northstar Components', trip: 'TR-26031', collected: 30000, channel: 'Bank transfer', reference: 'DEMO-REF-301-A' },
    { id: 'RC-301-B', date: today, company: 'Northstar Components', trip: 'TR-26031', collected: 18000, channel: 'UPI', reference: 'DEMO-REF-301-B' },
    { id: 'RC-298-A', date: '2026-12-12', company: 'Aster Industrial Supply', trip: 'TR-26029', collected: 50000, channel: 'Bank transfer', reference: 'DEMO-REF-298-A' },
    { id: 'RC-294-A', date: '2026-12-10', company: 'BluePeak Retail', trip: 'TR-26026', collected: 69000, channel: 'Bank transfer', reference: 'DEMO-REF-294-A' },
    { id: 'RC-290-A', date: '2026-12-09', company: 'Aster Industrial Supply', trip: 'TR-26022', collected: 62000, channel: 'Cheque', reference: 'DEMO-REF-290-A' },
  ],
}

export const columnConfig: Record<ListId, { label: string; key: string }[]> = {
  vehicles: [
    { label: 'Vehicle', key: 'registration' }, { label: 'Type', key: 'type' }, { label: 'Assigned driver', key: 'driver' },
    { label: 'Current assignment', key: 'currentTrip' }, { label: 'Status', key: 'status' }, { label: 'Last service', key: 'serviceDate' }, { label: 'Month costs', key: 'monthExpense' },
  ],
  drivers: [
    { label: 'Driver', key: 'name' }, { label: 'Vehicle', key: 'vehicle' }, { label: 'Pay setup', key: 'payModel' },
    { label: 'Advances', key: 'advances' }, { label: 'Balance*', key: 'balance' }, { label: 'Trips', key: 'trips' }, { label: 'Status', key: 'status' },
  ],
  purchaseOrders: [
    { label: 'PO number', key: 'id' }, { label: 'Customer / company', key: 'company' }, { label: 'Transport', key: 'transport' },
    { label: 'Route', key: 'route' }, { label: 'Received', key: 'receivedDate' }, { label: 'Agreed rent', key: 'rent' }, { label: 'Trip status', key: 'status' },
  ],
  trips: [
    { label: 'Trip', key: 'id' }, { label: 'PO / company', key: 'po' }, { label: 'Route', key: 'route' }, { label: 'Vehicle · driver', key: 'vehicle' },
    { label: 'Status', key: 'status' }, { label: 'Revenue', key: 'revenue' }, { label: 'Costs*', key: 'expenses' }, { label: 'Collected', key: 'collected' }, { label: 'POD due', key: 'receivable' },
  ],
  expenses: [
    { label: 'Entry', key: 'id' }, { label: 'Date', key: 'date' }, { label: 'Category', key: 'category' }, { label: 'Trip / vehicle', key: 'trip' },
    { label: 'Vehicle', key: 'vehicle' }, { label: 'Details', key: 'note' }, { label: 'Amount', key: 'amount' },
  ],
  payments: [
    { label: 'Collection', key: 'id' }, { label: 'Company', key: 'company' }, { label: 'Trip', key: 'trip' }, { label: 'POD status', key: 'pod' },
    { label: 'Agreed', key: 'rent' }, { label: 'Collected', key: 'collected' }, { label: 'Outstanding', key: 'outstanding' }, { label: 'Updated', key: 'date' },
  ],
  loadTransfers: [
    { label: 'Transfer', key: 'id' }, { label: 'Date', key: 'date' }, { label: 'From', key: 'from' }, { label: 'To', key: 'to' },
    { label: 'Linked trips', key: 'linkedTrips' }, { label: 'Goods / quantity', key: 'goods' }, { label: 'Cost*', key: 'cost' }, { label: 'Status', key: 'status' },
  ],
  financial: [
    { label: 'Entry', key: 'id' }, { label: 'Date', key: 'date' }, { label: 'Transaction', key: 'type' }, { label: 'Flow', key: 'direction' },
    { label: 'Remark', key: 'remark' }, { label: 'Status', key: 'status' }, { label: 'Amount', key: 'amount' },
  ],
  reports: [
    { label: 'Period', key: 'month' }, { label: 'Trips', key: 'trips' }, { label: 'Revenue', key: 'revenue' }, { label: 'Costs*', key: 'expenses' },
    { label: 'Estimated profit*', key: 'estimatedProfit' }, { label: 'POD due', key: 'receivable' }, { label: 'Basis', key: 'status' },
  ],
}

export const formFields: Record<ListId, FormField[]> = {
  vehicles: [
    { name: 'registration', label: 'Registration number', required: true, placeholder: 'KA-00-XX-0000' },
    { name: 'type', label: 'Vehicle type', required: true, placeholder: 'e.g. 32 ft container' },
    { name: 'driver', label: 'Assigned driver', placeholder: 'Driver name' },
    { name: 'status', label: 'Availability', type: 'select', options: ['Available', 'On trip', 'Maintenance'] },
    { name: 'serviceDate', label: 'Last service date', type: 'date' },
  ],
  drivers: [
    { name: 'name', label: 'Driver name', required: true }, { name: 'vehicle', label: 'Assigned vehicle' },
    { name: 'payModel', label: 'Pay arrangement', type: 'select', options: ['To confirm', 'Monthly', 'Per trip', 'Monthly + trip'] },
    { name: 'advances', label: 'Advances to date (sample)', type: 'number' }, { name: 'balance', label: 'Balance (sample)', type: 'number' },
  ],
  purchaseOrders: [
    { name: 'id', label: 'PO number', required: true }, { name: 'company', label: 'Customer / company', required: true },
    { name: 'transport', label: 'Transport name' }, { name: 'route', label: 'Origin → destination', required: true },
    { name: 'rent', label: 'Agreed rent (sample)', type: 'number', required: true }, { name: 'status', label: 'Status', type: 'select', options: ['Planned', 'Assigned', 'In transit', 'Delivered', 'Closed'] },
  ],
  trips: [
    { name: 'id', label: 'Trip reference', required: true }, { name: 'po', label: 'PO number', required: true },
    { name: 'company', label: 'Customer / company', required: true }, { name: 'route', label: 'Origin → destination', required: true },
    { name: 'vehicle', label: 'Vehicle' }, { name: 'driver', label: 'Driver' }, { name: 'revenue', label: 'Agreed revenue (sample)', type: 'number' },
    { name: 'status', label: 'Trip status', type: 'select', options: ['Planned', 'Assigned', 'In transit', 'Delivered', 'Closed'] },
  ],
  expenses: [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'category', label: 'Category', type: 'select', required: true, options: ['Diesel', 'DEF / AdBlue', 'Toll', 'Extra / double toll', 'Driver advance', 'Police expense', 'Tyre / puncture', 'Maintenance', 'Commission', 'Miscellaneous'] },
    { name: 'trip', label: 'Trip or vehicle-level', placeholder: 'Trip reference or Vehicle-level' }, { name: 'vehicle', label: 'Vehicle' },
    { name: 'amount', label: 'Amount (sample)', type: 'number', required: true }, { name: 'note', label: 'Description' },
  ],
  payments: [
    { name: 'date', label: 'Collection date', type: 'date', required: true }, { name: 'company', label: 'Company', required: true },
    { name: 'trip', label: 'Trip / PO reference', required: true }, { name: 'rent', label: 'Agreed amount (sample)', type: 'number' },
    { name: 'collected', label: 'Amount received (sample)', type: 'number', required: true },
    { name: 'pod', label: 'POD state', type: 'select', options: ['Not submitted', 'Submitted', 'Accepted', 'Partially paid', 'Paid', 'Disputed'] },
  ],
  loadTransfers: [
    { name: 'date', label: 'Transfer date', type: 'date', required: true }, { name: 'from', label: 'Source vehicle', required: true },
    { name: 'to', label: 'Destination vehicle', required: true }, { name: 'linkedTrips', label: 'Linked trips / POs' },
    { name: 'goods', label: 'Goods and quantity', required: true }, { name: 'cost', label: 'Transfer cost (sample)', type: 'number' },
    { name: 'status', label: 'Transfer status', type: 'select', options: ['Draft', 'In progress', 'Completed', 'Cancelled'] },
  ],
  financial: [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'type', label: 'Transaction type', type: 'select', options: ['Chit contribution', 'Self-use', 'Owner funds added'], required: true },
    { name: 'amount', label: 'Amount (sample)', type: 'number', required: true }, { name: 'remark', label: 'Purpose / repayment note', required: true },
    { name: 'status', label: 'Status', type: 'select', options: ['Recorded', 'Recoverable', 'Repaid'] },
  ],
  reports: [],
}
