# Requirements handoff

Source: shared ChatGPT conversation, **Fleet Management Requirements**  
https://chatgpt.com/share/6b1ec1e9-e330-83e8-8fae-e30cadf332d9

This document separates client-stated needs from assistant recommendations and unresolved questions. It is the starting point for client validation, not a substitute for confirming accounting rules.

## Client goal

Digitize the client's currently manual transport business. They operate two vehicles today and expect possible growth. They want operational records, money due/received/spent, trip profitability, and a monthly overview. The client mentioned an existing transport-specific app, but did not name it or decide to adopt/integrate with it.

## Major requirements

### Vehicles

- Support current and future vehicles, with registration and identifying details.
- Record vehicle servicing, maintenance, repairs, tyre punctures/replacements, and other vehicle costs.
- Associate income and costs with the vehicle and relevant trip where applicable.

### Drivers

- Driver profiles and salary details.
- Salary payments and history.
- Advances given over time, total advances, and remaining payable/advance balance.
- Confirm whether pay is monthly, per trip, or both, and how advances are settled against salary.

### PO, load, and trip

Capture PO/load reference, originating company, transport name/party, assigned vehicle and driver, origin, destination, agreed load rent, load-arranger commission, and delivery/POD/payment state. Follow the lifecycle from PO received, assignment, trip costs, delivery/POD, collections, to trip-level profit/loss.

### Expenses

Track diesel (amount and possibly quantity), DEF/AdBlue, toll, double/extra toll, police road expenses, miscellaneous road expenses, driver advances, tyres/punctures, repairs/servicing, and commission. Fuel consumption/mileage automation was raised but its exact rules and data source are unresolved. Expenses must be associated with the appropriate vehicle and trip without counting twice.

### Load transfer / “maal setting”

Record goods moved or consolidated between vehicles, source and destination vehicles, goods/quantity, affected PO/trip references, and any transfer expense/commission. Prevent duplicate revenue or expenses. Confirm the client's exact terminology and how revenue and costs are allocated across affected trips.

### POD, collections, and receivables

Track POD status/submission, total trip rent, each received payment and date, remaining balance, and the company/transport party that owes it. Provide trip-wise and company-wise outstanding views. Keep earned revenue, actual collections, and pending receivable/POD separate.

### Chit fund and owner transactions

- Record vehicle-related chit fund contributions, date, amount, and remaining business balance.
- Record self-use/personal withdrawals with a purpose remark.
- Record personal money injected when business funds are short, and the recoverable amount.
- Keep owner contributions/withdrawals distinct from business operating expenses and trip profit.

### Profitability and reports

- Automatically show trip-wise profit/loss and remaining amounts as income and expenses are recorded.
- Provide monthly (not weekly) business-level graph/summary; the client explicitly requested monthly.
- Include trip-wise and vehicle-wise profitability; company-wise outstanding; driver advances; fuel/tolls; POD receivables; chit fund; owner transactions; and business cash position.
- Distinguish earned revenue, cash collected, receivable, expenses, profit, owner transactions, and available cash.

## End-to-end business flow

1. Receive PO/load; enter company/transport, route, rent, and load details.
2. Assign a vehicle and driver.
3. Record fuel, AdBlue, tolls, advances, commission, and other trip/vehicle costs.
4. Record a load transfer/consolidation when needed and preserve links to the affected trips.
5. Mark delivery and POD status.
6. Record collections over time; calculate pending balance.
7. Calculate trip revenue, expenses, profit/loss, collections, and receivable separately.
8. Record chit contributions, owner withdrawals, and owner-funded top-ups separately.
9. Roll up monthly, vehicle-wise, trip-wise, and company-wise reports.

## Demo scope and client walkthrough

The demo should represent all requirements, not just a dashboard. Suggested screens: Dashboard; Vehicles; Drivers; PO/Trips; Expenses; POD/Payments; Load Transfers; Financial Management (chit and owner transactions); Reports/Analytics.

Use interactive mock data and a complete scenario. The shared chat's illustrative walkthrough: two vehicles/drivers; create an example ₹50,000 PO; assign a truck/driver; enter diesel, AdBlue, toll, ₹3,000 driver advance, commission and miscellaneous costs; mark delivered and attach/sample POD; collect ₹35,000 and show ₹15,000 outstanding; show trip profitability; record a chit contribution and owner withdrawal; finish at monthly dashboard. All figures and identifiers are examples, not client-confirmed values.

## Decisions and recommendations recorded

### User's stated plan

Build locally; make the frontend first as a complete client demo; review it with the client and refine it; then build backend/automation and make calculations accurate; host online after the development/review stages.

### Recommended project flow

**Requirements analysis → Frontend demo → Local testing → Client review → UI refinement → Backend → Database → Automation → Integration → Hosting.**

Use a mock API/service boundary, realistic sample data, and separate UI, data access, and business calculations. Define high-level entities, API shapes, and financial rules early to avoid rework. After client feedback, finalize database/API contracts before implementing the backend. Replace the mock layer with real API calls during integration.

Suggested deliverables: (1) complete interactive frontend demo; (2) functional frontend/backend/database application with authentication and validated financial workflows; (3) hosted application with production database, domain/HTTPS, backups/security, and client acceptance testing.

### Recommendations, not yet confirmed decisions

- Responsive web app with desktop-first dashboard was recommended; the chat ended by asking desktop-first vs mobile-first. User/client has not confirmed.
- Modular monolith with Clean Architecture and feature-based modules; avoid premature microservices.
- The suggested stack was React/TypeScript/Vite, Tailwind/shadcn UI, TanStack Query and limited Zustand; Java 21/Spring Boot REST, PostgreSQL, JPA/Hibernate, Spring Security/JWT, Flyway, OpenAPI, Docker. These are recommendations; confirm against user/project constraints before adopting.
- Backend owns financial calculations; use Java `BigDecimal`, database constraints/transactions, transaction history and audit trail. Suggested audit data: actor, time, change, prior value, new value.
- Suggested frontend practices: API calls in services rather than large UI components; calculations outside presentation; reusable forms; typed API contracts; server state via TanStack Query; shared client state via Zustand only where needed; consistent validation (Zod suggested); avoid oversized components.
- Suggested backend practices: feature-owned business logic, controllers/services/repositories/DTOs/entities/mappers; SOLID, dependency injection, validation, global error handling, transactional multi-record financial updates, and database migrations.
- Suggested entity/table families: vehicles/documents; drivers/salary/advances; purchase orders/items; trips/assignments; expenses/categories; fuel/AdBlue; payments/allocations; POD; load transfers/items; commissions; accounts/financial transactions; owner withdrawals/investments; chit funds/contributions. This is not a finalized schema.
- GPS, FASTag, fuel-card integration, and WhatsApp notifications were suggested as later optional integrations, not confirmed initial scope.
- Suggested engineering quality tooling: JUnit/Mockito, Spring Boot tests, Vitest, ESLint/Prettier, Java formatter, OpenAPI, Flyway. These remain proposals.

## Open questions to resolve before financial backend rules are finalized

- Driver salary model and advance settlement.
- Manual fuel entry vs integration; required mileage/fuel-efficiency formula.
- Manual tolls vs possible FASTag integration.
- Whether one PO may span multiple trips/vehicles.
- Commission calculation, recipient, timing, and settlement.
- POD document/image uploads and exact POD states.
- Load-transfer quantity and revenue/cost allocation rules.
- Chit fund recurrence and owner top-up repayment rules.
- Whether bank/cash accounts and reconciliation are in scope.
- Required reports by vehicle, driver, company, trip, and month.
- User roles, permissions, authentication, data-entry responsibilities, currency/locale.
- Desktop-first responsive vs mobile-first.
- Identity of the mentioned transport app and whether it affects requirements.

## Accounting cautions

The chat's sample math (₹50,000 revenue − ₹21,000 illustrative expenses = ₹29,000 profit) is only an example. Do not treat example values or unsettled rules as production behavior. Validate treatment of advances, commission, vehicle-level costs, load transfers, chit contributions, collections, withdrawals, and owner top-ups with the client. Cash available is not the same as profit.

## Client review outcome — 13 December 2026

The client gave the frontend demo a positive review, was satisfied enough to proceed, and may request changes during future testing if needed. No specific UI changes were requested in this review. This clears the review gate to move forward; it does not confirm unresolved accounting rules, currency, technical recommendations, or production readiness. Track future requested frontend changes as feedback arrives.

## Backend business rules draft received — 14 December 2026

Source: user-supplied document “Fleet management app: backend business rules” attributed to AGT Sales. It describes an Indian trucking fleet based in Bengaluru. The document explicitly says its defaults require owner confirmation and accounting/tax treatment should be checked by a CA. The following are proposed rules and design inputs, not confirmed owner decisions.

### Proposed ledger and money model

- Use double-entry journals; reject a journal unless total debits equal total credits.
- Store money as integer paise with a currency code on monetary records. The draft proposes INR, en-IN display, Asia/Kolkata display time, an April–March financial year, km/litre/kg/tonne units, and half-up rounding to the paisa once per line. Confirm each business setting with the owner.
- Post corrections with reversing entries rather than editing or deleting posted financial records.
- Keep trip profitability, fleet profit, receivables, driver balances, owner capital, and cash as distinct measures.
- Preserve trip, leg, vehicle, driver, party, and source-record references on ledger lines for reporting and audit.

### Proposed driver and payroll rules

- Choose a pay type per driver: fixed monthly, per trip, per km, percentage of freight excluding GST, or hybrid.
- Keep trip float (cash for trip expenses) separate from salary advances (loans recovered through payroll).
- Proposed float balance: opening balance + advances − approved expenses paid by the driver. A positive balance is due back or carried forward; a negative balance means the company owes the driver.
- Prevent a reimbursement from being paid once through the float and again through payroll.
- The draft proposes a 50% wage-period deduction cap, with excess carried forward, and PF/ESI applicability settings; the owner and CA must validate these before coding payroll calculations.
- Treat fines, damage, statutory deductions, reimbursements, and carried-forward deductions as separate payroll components.

### Proposed PO, trip, leg, expense, and commission rules

- Proposed relationship: one PO may cover several trips and a trip may carry loads from several POs, linked through quantity/rate allocations. Proposed remaining quantity is PO quantity minus allocated quantity; trip revenue is billable quantity times PO rate, or PO value times trip quantity divided by PO quantity for a lump-sum PO. Confirm this model and formulas with the owner.
- Configure billable quantity per customer (loaded, delivered, lower of the two, or guaranteed minimum); configure tolerance and whether excess quantity warns or blocks. Allow manual short-close.
- A load transfer may split a trip into legs with separate vehicle, driver, and costs. Proposed leg revenue follows loaded-km share or another agreed split; empty running is cost, not billable distance. Bill the customer once.
- Record transfer labour/handling cost once against its responsible leg or split it according to an approved rule. A hired replacement vehicle creates a payable to its owner.
- Commission may be a percentage, flat amount, or slab schedule. The proposed base is freight excluding GST or margin before commission; the bearer may be the owner, hired-vehicle owner, or customer. Store the basis, payer/bearer, slabs, and release trigger. The draft proposes booking the commission cost at delivery and releasing payment in proportion to customer collections (`commission × amount_collected / amount_collectable`).
- Driver percentage-of-freight compensation should not also create a duplicate commission rule.
- Keep fuel planning estimates separate from posted actual ledger costs so they are not counted twice.

### Proposed invoice, receipt, deduction, and shortage rules

- Record the invoice at full value; use separate entries for advances applied, receipts, TDS, accepted claims/deductions, and write-offs.
- Proposed outstanding balance subtracts advances applied, receipts, TDS deducted, accepted deductions, and write-offs from the invoiced amount.
- Support many-to-many receipt/invoice allocations, with oldest-invoice-first as the proposed default and manual allocation as an option.
- Keep disputed amounts outstanding with a follow-up owner/date; require reason and approval for write-offs.
- Proposed shortage calculation: allowed quantity = loaded weight × tolerance%; excess = max(0, loaded weight − delivered weight − allowed); deduction = excess × cargo value per unit. The source example uses 20 t loaded, 19.85 t delivered, 0.5% tolerance, and ₹30,000/t, producing a ₹1,500 deduction. The draft also allows a customer setting for customers that deduct the full shortage once tolerance is crossed.
- Keep GST, TDS, and accepted claims in distinct accounts/lines. Statutory rates, thresholds, exemptions, invoice treatment, and any cited legal section in the source document are CA-validation items; do not hard-code them from this draft.

### Proposed owner, chit, and cash rules

- Owner injections and withdrawals and chit transactions are not fleet income or running expense, except separately approved chit dividend/bid-cost treatment.
- Proposed closing capital: opening capital + injections + period profit − withdrawals. Proposed cash change separately includes collections, owner injections, loans, chit cash received, paid expenses, full EMI cash payments, vehicle purchases, chit instalments, taxes, and withdrawals.
- Track cash in hand, each bank, petty cash, and each driver float as separate accounts. Count cash daily; post differences to Cash Over/Short with a reason. Proposed control blocks negative cash unless an authorised override is recorded.
- The source proposes recording chit contributions, prizes, discounts, remaining instalments, and spreading bid cost over remaining months. Confirm chit use and accounting with the owner and CA.
- Keep vehicle costs, fixed salaries, insurance, permits, road tax, office costs, interest, depreciation, and bad debts classified separately for fleet reporting.

### Proposed record, approval, and security controls

- Add tenant/owner scope to every business record; derive scope from authenticated identity, not a client-supplied tenant ID.
- Use an idempotency key for mobile financial requests so retries cannot post a transaction twice.
- Require approval for expenses above a configured limit, write-offs, and cash overrides; store approver and reason.
- Lock closed months and retain an audit log of who changed what and when.
- The listed table families (parties, vehicles, drivers, orders, trips, legs, allocations, documents/POD, expenses/fuel, invoices, receipts, deductions, commissions, payroll, loans/assets, chit, accounts/journals, ledger entries, cash closings, audit log) are a draft inventory, not a finalized schema.


### Proposed formulas and examples — pending owner/CA approval

These formulas preserve the supplied draft’s logic for review. They are not production calculations until the relevant settings are confirmed.

```text
float_balance = opening_balance + advances - approved_expenses_paid_by_driver
recovery = min(instalment, loan_outstanding, deduction_headroom)
net_pay = gross - PF/ESI/TDS - fines - damage - recovery + unpaid_reimbursements

remaining_qty = PO_qty - sum(allocated_qty)
trip_revenue = billable_qty × PO_rate
lump_sum_trip_revenue = PO_value × (trip_qty / PO_qty)
leg_revenue = trip_revenue × (leg_loaded_km / total_loaded_km)  # or agreed split
trip_profit = trip_revenue - sum(leg_cost)

commission = base × rate%  # or flat amount/slabs
commission_payable_now = commission × (amount_collected / amount_collectable)

invoice_total = freight + detention + loading_charges + GST_collected
outstanding = invoice_total - advances_applied - receipts - TDS_deducted - accepted_deductions - write_offs
short_payment = (invoice_total - advances - expected_TDS) - amount_received

allowed_shortage = loaded_weight × tolerance%
excess_shortage = max(0, loaded_weight - delivered_weight - allowed_shortage)
shortage_deduction = excess_shortage × cargo_value_per_unit

closing_capital = opening_capital + injections + profit_for_period - withdrawals
closing_cash = opening_cash + receipts - payments
trip_margin = trip_revenue_ex_GST - direct_trip_costs
fleet_profit = all_revenue - direct_costs - fixed_costs - interest - depreciation - bad_debts
```

The draft gives an illustrative ₹1,00,000 chit with ₹5,000 instalments: after five instalments, a ₹20,000 discount prize yields ₹80,000 cash, records ₹20,000 bid cost, and leaves ₹75,000 instalments owed. This is an example only; confirm chit treatment with the owner and CA. Trip-planning estimates for diesel and maintenance are intended for quoting/planning only and must not post as actual ledger costs.
### Owner decisions still required

- Confirm currency/locale, financial year, units, and rounding settings.
- Confirm driver employee status, pay type per driver, trip-float settlement, salary-loan recovery, reimbursement workflow, and wage-deduction settings.
- Confirm owned versus hired fleet, outside vehicle/broker use, and vehicle ownership records.
- Confirm PO-to-trip cardinality, quantity/rate allocation, billable-weight rule, tolerance, and short-close process.
- Confirm transfer-leg model, revenue split, empty-running treatment, and transfer-cost allocation.
- Confirm commission type, basis, slabs, who bears it, and payment-release trigger.
- Confirm receipt allocation, customer advances, shortage deduction rule, dispute process, and write-off approval.
- Confirm accounts, cash-count frequency, negative-cash override roles, chit activity, owner-funding repayment, loans, and required fixed-cost reporting.
- Confirm users, roles, permissions, approval limits, required documents, and whether external integrations remain out of scope.

### CA review still required

Validate GST mode and invoice treatment; TDS on customer freight, brokers, and hired vehicles; PF/ESI and wage deductions; chit accounting; and the distinction between loan principal, interest, depreciation, and business expense. The source document itself requests CA review. No statutory rate or threshold from that document is treated as production-verified here.

### Reconciliation note

The draft’s EMI posting row combines loan principal and interest under an expense debit, while its fleet-profit formula subtracts interest and its cash-change formula subtracts the full EMI. Resolve the account postings with the CA before implementing the loan/EMI workflow. Also ensure driver pay is not counted both as a trip cost and again as fixed salary expense.

## Local development and data-hosting decision — 14 December 2026

The user chose to keep development, testing, and checking local for now, then select a small hosted database when the working application is ready for client presentation. Avoid recurring hosting cost during this phase. This does not select a long-term database provider.

The first local implementation persists vehicle master records in a file-backed H2 database on the development computer. Other demo screens remain browser-local sample data. The local database is excluded from public Git; use the backup/restore instructions in `documentation/LOCAL_DEVELOPMENT.md` to move actual local data between computers. Owner/CA financial decisions remain pending and are not implemented as backend behavior.
