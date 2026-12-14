# Draft ERD and API plan

**Status:** Conceptual Phase 3 draft. It organizes the supplied requirements and proposed rules; it is not an approved database schema or final API contract. PO/trip cardinality, financial defaults, statutory treatment, roles, and technology choices require owner and/or CA confirmation.

## ERD — logical relationships

```mermaid
erDiagram
  TENANT ||--o{ USER : scopes
  TENANT ||--o{ OWNER_SETTING : configures
  TENANT ||--o{ PARTY : owns
  TENANT ||--o{ VEHICLE : owns
  TENANT ||--o{ DRIVER : employs_or_assigns
  TENANT ||--o{ ACCOUNT : maintains

  PARTY ||--o{ PURCHASE_ORDER : places
  PURCHASE_ORDER ||--o{ TRIP_PO_ALLOCATION : allocated_to
  TRIP ||--o{ TRIP_PO_ALLOCATION : receives
  TRIP ||--|{ TRIP_LEG : contains
  VEHICLE ||--o{ TRIP_LEG : assigned
  DRIVER ||--o{ TRIP_LEG : assigned

  TRIP_LEG ||--o{ EXPENSE : incurs
  VEHICLE ||--o{ EXPENSE : may_be_dimension
  DRIVER ||--o{ EXPENSE : may_be_payer_or_dimension
  TRIP ||--o{ POD_DOCUMENT : proves_delivery
  TRIP ||--o{ INVOICE_LINE : billed_as
  INVOICE ||--|{ INVOICE_LINE : contains
  PARTY ||--o{ INVOICE : billed_to

  RECEIPT ||--o{ PAYMENT_ALLOCATION : allocated
  INVOICE ||--o{ PAYMENT_ALLOCATION : settled_by
  INVOICE ||--o{ DEDUCTION : adjusted_by
  COMMISSION_RULE ||--o{ COMMISSION : creates
  TRIP ||--o{ COMMISSION : incurs

  DRIVER ||--o{ DRIVER_BALANCE_EVENT : has
  TRIP ||--o{ DRIVER_BALANCE_EVENT : may_fund
  TENANT ||--o{ OWNER_TRANSACTION : owns
  TENANT ||--o{ CHIT_FUND : owns
  CHIT_FUND ||--o{ CHIT_ENTRY : records

  SOURCE_EVENT ||--o{ JOURNAL : posts
  JOURNAL ||--|{ LEDGER_ENTRY : contains
  ACCOUNT ||--o{ LEDGER_ENTRY : debited_or_credited
  TRIP ||--o{ LEDGER_ENTRY : dimension
  TRIP_LEG ||--o{ LEDGER_ENTRY : dimension
  VEHICLE ||--o{ LEDGER_ENTRY : dimension
  DRIVER ||--o{ LEDGER_ENTRY : dimension
  PARTY ||--o{ LEDGER_ENTRY : dimension
```

**Cardinality notes:** The proposed PO-to-trip many-to-many relationship and trip-to-leg relationship are taken from the supplied draft but need owner confirmation. This diagram assumes one or more legs per trip; a simple trip can have one leg, while a transfer can have several. Invoice lines can reference trip/PO allocations; the final invoice granularity needs owner/CA confirmation. Mermaid here is a concept map, not a migration-ready schema.

## Candidate entity inventory

| Area | Candidate records | Design notes |
|---|---|---|
| Tenant and access | `tenants`, `users`, `roles`, `owner_settings` | Tenant scope from authenticated identity; roles and approvals pending owner selection. |
| Parties | `parties` | Type: customer, broker, vehicle owner, vendor; tax identifiers and declarations only after CA review. |
| Fleet and drivers | `vehicles`, `drivers`, `driver_pay_settings`, `vehicle_service_events` | Mark owned/hired; pay type is per driver; no salary/advance rules hard-coded. |
| Orders and operations | `purchase_orders`, `po_lines`, `trips`, `trip_po_allocations`, `trip_legs`, `pod_documents` | Preserve external PO/LR references; quantity/rate/tolerance and leg model pending. |
| Costs and payroll | `expenses`, `fuel_entries`, `driver_float_events`, `salary_loans`, `payroll_runs`, `payroll_lines` | Float vs salary loan distinct; expense approval and reimbursement settlement auditable. |
| Billing and collections | `invoices`, `invoice_lines`, `receipts`, `payment_allocations`, `deductions`, `customer_advances` | Many-to-many allocations; TDS, GST, claims, and write-offs are distinct components. |
| Commission and hired fleet | `commission_rules`, `commissions`, `vehicle_owner_settlements` | Rule basis, payer, slabs, trigger, and hired-owner settlement require confirmation. |
| Ledger and cash | `accounts`, `source_events`, `journals`, `ledger_entries`, `cash_closings`, `audit_log` | Balanced immutable postings; corrections use reversals; all money in integer paise plus currency code. |
| Owner/chit/debt/assets | `owner_transactions`, `loans`, `fixed_assets`, `chit_funds`, `chit_entries` | Keep capital, drawings, loans, chit, and fleet profit/cash distinct; accounting pending CA. |

These names are draft vocabulary; normalize and combine tables only after confirming workflows and accounting rules.

## API conventions

- Prefix: `/api/v1` (proposed).
- Authenticated tenant/user context scopes all operations. Do not trust a tenant ID supplied in request JSON.
- Money fields: integer `amountPaise` and `currencyCode`; display formatting remains a client preference.
- Store event timestamps in UTC; apply the confirmed business timezone for display and reports.
- Financial `POST` requests require an idempotency key. Repeating the same key returns the original result and cannot post a second journal.
- Posted financial records are immutable. Provide correction/reversal commands with a reason and reference to the original.
- Use explicit status transitions and approval endpoints; do not let generic `PATCH` bypass posting, approval, or close-period rules.
- Every financial command and its balanced journal/ledger entries commit atomically.

## Candidate endpoint groups

| Area | Candidate routes | Main actions |
|---|---|---|
| Owner settings and access | `/settings`, `/users`, `/roles` | Read/update owner defaults; manage users/roles subject to approved permissions. |
| Parties and fleet | `/parties`, `/vehicles`, `/drivers` | Search/list, create/update profile, assign status; service records. |
| Purchase orders | `/orders`, `/orders/{id}/allocations` | Create PO, review remaining quantity, add/remove draft allocations, short-close with reason. |
| Trips and legs | `/trips`, `/trips/{id}/legs`, `/trips/{id}/assignments` | Create trip, add ordered legs, assign vehicle/driver, update progress/delivery/close. |
| Expenses and driver float | `/expenses`, `/trips/{id}/float-events` | Submit expense/float event, request approval, approve/reject, settle float at trip close. |
| Payroll | `/drivers/{id}/salary-loans`, `/payroll-runs`, `/payroll-runs/{id}/approve` | Record loan/repayment, prepare payroll, review components, approve and post. |
| Commissions and hired vehicles | `/commission-rules`, `/trips/{id}/commissions`, `/vehicle-owner-settlements` | Manage owner settings, book commission, release payable as collections arrive. |
| POD and invoices | `/trips/{id}/pod`, `/invoices`, `/invoices/{id}` | Attach/transition POD state; draft/issue invoice from approved trip/PO allocations. |
| Receipts and deductions | `/receipts`, `/receipts/{id}/allocations`, `/invoices/{id}/deductions` | Record receipt/customer advance, allocate to invoices, record TDS/claim/dispute/write-off. |
| Ledger and corrections | `/journals/{id}`, `/source-events/{id}/reverse`, `/cash-closings`, `/periods/{id}/close` | Read audit trail, reverse posted event, reconcile cash, lock approved period. |
| Owner, chit, and reports | `/owner-transactions`, `/chit-funds`, `/reports/monthly`, `/reports/trips`, `/reports/receivables`, `/reports/cash` | Record separate capital/drawings/chit events and produce traceable report views. |

Route names and exact verbs/DTOs remain to be finalized. Sensitive or privileged endpoints require server-enforced role checks.

## Example command shapes

```json
{
  "amountPaise": 2170000,
  "currencyCode": "INR",
  "occurredAt": "2026-12-14T10:30:00Z",
  "category": "DIESEL",
  "vehicleId": "<vehicle-id>",
  "tripLegId": "<optional-leg-id>",
  "description": "Fuel stop",
  "idempotencyKey": "<unique-client-generated-key>"
}
```

```json
{
  "debitTotalPaise": 2170000,
  "creditTotalPaise": 2170000,
  "currencyCode": "INR",
  "sourceType": "EXPENSE",
  "sourceId": "<expense-id>",
  "entries": [
    { "accountCode": "TRIP_FUEL_EXPENSE", "debitPaise": 2170000, "creditPaise": 0 },
    { "accountCode": "BANK_MAIN", "debitPaise": 0, "creditPaise": 2170000 }
  ]
}
```

Examples illustrate integer-paise payload shape only; account mappings, event posting, and journal creation belong in trusted backend services, not arbitrary client-submitted ledger commands.

## Required posting invariants

1. Sum of debit paise equals sum of credit paise for every posted journal and currency.
2. Trip float advance posts to driver float; approved expense settles it; salary loan posts to driver loan; payroll recovery reduces both salary payable and loan.
3. Invoice, advance application, cash receipt, customer TDS receivable, accepted claim, and write-off are separate events; never subtract one deduction twice.
4. Customer bill is posted once; trip-leg allocations are internal revenue dimensions, not duplicate invoices.
5. Owner capital/drawings and chit events do not become fleet operating income/expense except a CA-approved dividend/bid-cost posting.
6. Trip estimates are non-posting projections; actual approved expenses and ledger events drive realized reporting.
7. A reversal links to the original event and is itself balanced; no hard deletion of posted accounting history.

## Open implementation gates

- Owner: settings, driver pay and float/loan settlement, vehicle ownership/hiring, PO/trip allocations, quantity/tolerance, legs, commission, collection allocation, shortages, cash accounts/overrides, chit/owner funding, roles, approvals, and required documents.
- CA: GST and invoice treatment, TDS, PF/ESI and wage deductions, chit accounting, loan principal vs interest, depreciation, and statutory payables.
- Technical: choose the backend and database deployment target; confirm authentication approach, migration tool, backup/retention, and document storage. Java/Spring Boot and PostgreSQL remain recommendations rather than approved selections.

Do not implement production accounting calculations until the relevant owner settings and CA validations are recorded.
## Current implementation status — 14 December 2026

The first local API slice is `GET/POST /api/v1/vehicles`, stored in the local H2 database. It does not yet implement the full conceptual ERD. Trips, expenses, collections, payroll, owner/chit transactions, and reports remain demo/browser data pending the required business decisions. The API is localhost-only and has no user authentication; do not expose it on a network or use it for client production data.
