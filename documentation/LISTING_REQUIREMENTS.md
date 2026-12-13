# Frontend listing requirements

This defines the list/table pages for the proposed interactive demo. It is a display and workflow specification, not a final database schema. Proposed columns and filters should be reviewed with the client; avoid showing derived finance figures as final until their rules are confirmed.

## Shared listing behavior

Every listing should have:

- Page title, short purpose, and one clear primary action (for example, Add vehicle or Create trip).
- Search across the most recognizable identifiers and names for that record type.
- Useful filters, visible active filter chips, clear-all, and a date range where records are dated.
- Sortable columns for common identifiers, dates, amounts, and statuses.
- A count of matching records and helpful empty, loading, and no-results states.
- Row click to open details; explicit row actions for common edits/status changes.
- Readable currency formatting with a visible currency code/symbol; confirm currency and locale before hardcoding.
- Responsive treatment: full table on desktop, stacked or horizontally scrollable compact rows on narrower screens.
- Preserve entered filter/search state when returning from a record detail if practical.
- No hard delete for financial/history records in production. Prefer correction/reversal history; confirm which demo records can be safely removed.

For the demo, local filtering/sorting over mock data is enough. Keep the list interface independent from the data source so server-side pagination/filtering can be added later.

## 1. Vehicles

**Columns:** registration number, vehicle/type label, active/inactive state, assigned driver, current trip/route (if any), latest service date, month-to-date expense summary (clearly labelled demo), actions.

**Filters/search:** registration, vehicle type, active state, assigned driver, currently on trip/available, maintenance due (only if due-date rules are defined).

**Actions:** view details, edit, add maintenance/repair entry, assign/unassign driver, mark inactive. Avoid deleting a vehicle with trip history.

**Open details:** vehicle profile; maintenance/service history; tyre events; vehicle expenses; trip history; vehicle income/cost/profit summary with date range and demo calculation note.

## 2. Drivers

**Columns:** driver name, contact (only if client wants it), assigned vehicle, salary arrangement label, salary/advance balance, latest payment, status, actions.

**Filters/search:** name, vehicle, active/inactive, salary arrangement, outstanding advance/payable.

**Actions:** view, edit, record advance, record salary payment, mark inactive.

**Open details:** profile; salary terms/history; advances; payments; trips; current balance. Do not assume how advances are deducted from monthly or trip wages until the client confirms.

## 3. Purchase orders

**Columns:** PO number, customer/company, transport party/name, received date, origin, destination, agreed rent, linked trip count/status, received total, pending POD balance, actions.

**Filters/search:** PO number, company, transport party, route, received date range, linked/unlinked, trip/delivery status, POD/collection status.

**Actions:** create/view/edit PO, create/link trip, open payment/POD view. Confirm whether one PO can include multiple trips or vehicles before finalizing the form and count behavior.

## 4. Trips / loads

**Columns:** trip reference, PO number, company, origin → destination, vehicle, driver, trip status, delivery/POD status, agreed revenue, trip expenses, received, outstanding, estimated profit, actions.

**Filters/search:** trip/PO, company/transport party, vehicle, driver, route, trip status, POD status, date range, outstanding balance.

**Actions:** create trip, assign vehicle/driver, record expense, update progress/delivery, record collection, open detail.

**Open details:** operational timeline; load/PO; assignments; expenses; load transfer links; POD; collection history; trip P&L. Show earned revenue, collections, receivable, and estimated profit as separate metrics. Label incomplete/illustrative P&L when costs or accounting rules are missing.

## 5. Expenses

**Columns:** date, category, amount, vehicle, linked trip/PO, quantity/unit where relevant, paid by/to if captured, short description, receipt indicator if uploads are approved, actions.

**Filters/search:** date range, category, vehicle, trip/PO, driver, amount range, linked/unlinked, payer/payee if in scope.

**Categories from client:** diesel/fuel, DEF/AdBlue, toll, extra/double toll, driver advance, police road expense, miscellaneous, tyre/puncture, maintenance/repair/service, commission.

**Actions:** add, view/edit, link to trip or vehicle, correct/reverse. Avoid treating an advance as both a cash movement and a second expense unless the confirmed accounting model requires it.

**Open details:** original entry, linkage, notes, and correction history. Receipt/POD file handling is still unconfirmed.

## 6. Payments and POD

**Columns:** trip/PO, company/transport party, agreed amount, total received, remaining receivable, POD state, last collection date, next follow-up/due date only if the client defines one, actions.

**Filters/search:** company, trip/PO, POD state, fully/partly/unpaid, collection date range, outstanding amount.

**Actions:** view POD, update POD state, record a collection (amount/date/reference), open trip. A payment should be allocated to the correct PO/trip; confirm allocation rules if one payment covers several trips.

**Calculation proposal:** outstanding = agreed trip/PO amount − payments allocated to it. Confirm treatment of deductions, short-payments, credits, and multiple-trip POs before backend implementation.

## 7. Load transfers

**Columns:** transfer reference/date, source vehicle, destination vehicle, source and destination trip/PO references, goods/quantity, associated cost/commission, transfer status, actions.

**Filters/search:** date, vehicle, PO/trip, status, goods description.

**Actions:** create transfer, view/edit while draft, mark completed/cancelled with history. Show linked trips and financial allocation explicitly.

**Open details:** what moved, from/to, quantity/unit, linked trips/POs, costs, commission, notes/history. The exact meaning of “maal setting” and allocation rules must be confirmed. Never silently duplicate revenue or cost.

## 8. Financial management

A combined transaction listing may have tabs for Chit fund, Owner withdrawals/self-use, and Owner funds added.

**Columns:** date, transaction type, amount, direction, account/source if tracked, remark/purpose, linked chit/period if relevant, actions.

**Filters/search:** transaction type, date range, amount, keyword/remark.

**Actions:** record contribution, record owner withdrawal with a required remark, record owner-funded top-up, view history/correction.

Keep these owner/cash movements separate from trip operating expenses and trip profit. Confirm whether bank/cash accounts, balances, and repayment of owner funding are part of scope.

## 9. Reports

Use a date/month selector and clearly state which event date drives each report (trip date, expense date, collection date, or posting date). Provide:

- Monthly revenue, expenses, and net profit with a month-over-month graph.
- Trip-wise and vehicle-wise profitability.
- Driver advance/payable summary.
- Fuel and toll totals.
- POD receivables by company and trip.
- Chit contributions, self-use, owner funds added, and available cash view.

Reports must distinguish accrual/profit concepts from cash movements. Confirm report definitions and treatment of unpaid trips, vehicle-level overhead, owner transactions, and load-transfer allocation before considering figures authoritative.

## Proposed status vocabulary (confirm with client)

Possible trip: Draft, Planned, Assigned, In transit, Delivered, Closed, Cancelled. Possible POD/collection: Not submitted, Submitted, Accepted, Partially paid, Paid, Disputed. These are examples for client review, not finalized workflow states.

## Cross-screen consistency checks for the demo

- A newly created PO appears in the PO list and can link to a trip.
- Trip assignment is reflected in vehicle/driver views.
- Adding a linked fuel or toll entry updates the trip expense view and relevant mock dashboard/report summaries.
- Recording a collection changes collected and outstanding values, but does not change earned revenue.
- A load transfer updates both linked trip views without duplicate revenue/cost.
- Owner withdrawals, chit contributions, and owner top-ups affect cash/owner summaries, not trip profit.
