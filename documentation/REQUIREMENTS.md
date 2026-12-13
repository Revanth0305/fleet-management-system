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
