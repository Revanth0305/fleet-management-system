# Backend domain design — draft

**Status:** Phase 3 domain discovery is underway. This draft reconciles the requirements handoff with the user-supplied backend business-rules document dated 14 December 2026, attributed to AGT Sales. The source explicitly treats defaults as per-owner settings pending owner confirmation and requests CA review of tax/accounting treatment. No financial calculation below is approved for production use.

## Scope and design principles

The service must eventually support receiving a PO/load, allocating it to trips, assigning drivers and vehicles, recording expenses, handling delivery/POD and collections, and producing traceable trip/fleet reports. Owner capital/drawings, chit activity, driver float, salary loans, receivables, and cash balances need separate accounting views.

- Use a double-entry journal as the proposed accounting source of truth. Reject unbalanced journals; correct posted entries through reversals.
- Store currency amounts as integer paise with explicit currency code. INR and display/date settings are defaults to confirm, not hard-coded assumptions.
- Keep operational records and accounting postings linked by source type/id and business dimensions (trip, leg, vehicle, driver, party).
- Keep calculations in backend domain services after owner/CA rules are approved. Demo estimates remain separate from authoritative ledger reports.
- Use authenticated tenant scoping, idempotency for mobile mutations, audit history, approval workflow, and closed-period controls.

## Candidate domain areas and responsibilities

- **Identity and owner settings:** tenant/owner, users, roles, permissions, per-owner accounting and workflow settings.
- **Parties:** customers, brokers, vendors, vehicle owners; customer billing/quantity settings; tax identifiers/declarations after CA review.
- **Fleet and drivers:** owned/hired vehicles, driver profile, employment/pay type, vehicle efficiency inputs, service history, assignment history.
- **Orders and allocations:** purchase orders and lines/loads; quantity/rate/value; PO-to-trip allocation records.
- **Trips and legs:** trip, ordered legs, vehicle/driver assignment per leg, route/km/loaded km, delivery and closure state.
- **Expenses and fuel:** categorized expense, quantity/odometer where captured, payer, approval, optional trip/leg/vehicle links, receipt metadata.
- **Driver float and payroll:** trip-float advances/settlements separate from salary loans, payroll runs/components, reimbursements, salary payable and recovery records.
- **Commissions and hired-vehicle payables:** configurable commission rule and resulting payable; hired-vehicle owner settlements.
- **POD, invoices, receipts, and deductions:** proof of delivery, invoice lines, customer advances, receipts, many-to-many allocations, TDS/claims/disputes/write-offs.
- **Accounting ledger:** chart of accounts, journals, balanced debit/credit entries, reversal links, source events, dimensions, cash closings, audit log.
- **Owner, loans, assets, and chit:** owner capital/drawings, owner funding, loans, fixed assets/depreciation, chit fund and entries; treatment pending CA review.
- **Reports:** read models for monthly revenue/cost/profit, trip/leg and vehicle margins, driver balances, customer receivables/POD, and cash/capital.

## Proposed relationships — pending owner confirmation

- One PO to many trips and one trip to many POs through `trip_po_allocations` (many-to-many). Allocation stores quantity and rate; invoice/rounding treatment still requires review.
- One trip to ordered trip legs. Each leg may have its own vehicle, driver, loaded km, and costs. A transfer is represented through the legs and linked transfer event rather than duplicated sale revenue.
- Expenses can reference a trip, leg, vehicle, and/or driver as appropriate. Define allocation of unlinked vehicle overhead before deriving trip profit.
- One invoice has invoice lines; lines may point to trips/PO allocations. Receipts and invoices are many-to-many through allocations. Customer advances are recorded separately and applied once.
- Each posted financial event creates one journal with multiple ledger entries; each journal must balance. Ledger dimensions point to source and relevant trip/leg/vehicle/driver/party.
- Driver advances use distinct types/ledgers for trip float and salary loan. The exact close/carry-forward and payroll settlement rules remain per-owner settings until confirmed.

## Candidate rule settings

Store settings with effective dates and audit history where they can change. Candidate settings include currency/display/time/financial year/units/rounding; driver pay types and payroll components; deduction limits; PO quantity and shortage rules; commission bases/slabs/payers/releases; receipt allocation policy; approval thresholds; negative-cash override; and chit treatment. No rate, threshold, or default from the supplied draft should be hard-coded as law.

## Proposed posting and reporting boundaries

- Trip advances fund a driver float; they do not become an expense until approved expenses are settled against the float.
- Salary advances are driver loans; salary earned, recovery, reimbursement, and payment are distinct postings.
- Invoice value, GST collected, customer advances, receipts, TDS receivable, accepted deductions, disputed claims, and write-offs are separate entries.
- Commission may be accrued at delivery while cash payable is released according to customer collection; this trigger is configurable pending owner confirmation.
- Owner injections/drawings, chit, loans, capital, and cash movements remain separate from fleet operating income and trip expense.
- Trip planning estimates (e.g. diesel/km and maintenance/km) never post as actual costs; ledger actuals drive confirmed profit.
- Trip revenue excludes GST for margin reporting. Invoice/receivable treatment of GST must follow CA-approved settings.
- Avoid double counting driver pay between trip direct costs and fixed payroll; define posting per driver pay type.

## Required controls

- Tenant identity comes from the authenticated session; every business row is tenant-scoped.
- Financial command endpoints accept idempotency keys and execute all related journal/ledger changes atomically.
- Enforce equal total debit and credit, integer paise, currency consistency, permitted account types, and valid source references.
- Posted financial events are immutable; correct them with linked reversal/replacement entries.
- Approval requirements, audit actor/time/reason, cash over/short postings, negative-cash overrides, and closed periods are enforced on the server.
- Reports derive from posted entries and explicit allocations; never infer cash from profit or profit from cash.

## Open decisions and validation gates

### Owner confirmation

Confirm pay type/employment status per driver; trip-float and salary-loan settlement; owned/hired vehicles and brokers; PO/trip quantity allocation; billable quantity and tolerance; leg revenue/cost split; commission configuration; receipt allocation and shortage rules; cash accounts/overrides; chit/owner-funding use; approval limits; user roles; document needs; and external integrations.

### CA confirmation

Validate GST and invoice presentation, TDS rules for customer freight/brokers/hired vehicles, PF/ESI and wage deductions, chit accounting, and treatment of EMI principal/interest, depreciation, and statutory payables. The supplied rules document includes statutory references; they are not verified here.

### Internal source reconciliation

The supplied draft’s EMI posting groups principal and interest as an expense debit, while its fleet-profit formula subtracts interest and its cash formula subtracts the full EMI. Resolve postings with the CA. Check that driver pay is not counted in both trip direct costs and fixed salary expense.

## Phase 3 deliverables

1. Owner decision log and CA validation list, with each default marked confirmed, changed, or pending.
2. Draft ERD and API surface in `ERD_API_PLAN.md`.
3. Finalized feature boundaries, constraints, audit/reversal flow, and migration plan after decisions.
4. Incremental implementation only after the applicable owner/CA decisions are recorded.
## Current local implementation boundary

The local development stack is Java 21/Spring Boot 4.2.0 with a Gradle Wrapper and file-backed H2 database. Flyway migrations own the schema; Hibernate validates rather than generates it. The API binds to `127.0.0.1`. The first persisted feature is vehicle master data (registration, type, status, optional default driver name, and service date). This proves the local API/database path without implementing unresolved accounting rules. A hosted database provider is not selected; a deliberate migration will be needed before client deployment.
