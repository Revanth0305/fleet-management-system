# Project plan and structure

## Repository boundary

This folder is the separate Fleet Management System product project. It must remain outside and separate from the Automation Project platform repository.

## Repository layout

- `documentation/REQUIREMENTS.md` — captured scope, workflow, decisions/recommendations, and client questions.
- `documentation/PROJECT_PLAN.md` — phase plan and proposed product layout.
- `documentation/FRONTEND_STRUCTURE.md` — frontend organization and responsibility boundaries.
- `documentation/LISTING_REQUIREMENTS.md` — list/table fields, filters, actions, and consistency rules.
- `documentation/BACKEND_DOMAIN_DESIGN.md` — draft domain map and unresolved backend design decisions.
- `documentation/ERD_API_PLAN.md` — conceptual ERD, candidate API groups, and posting invariants.
- `documentation/LOCAL_DEVELOPMENT.md` — local run, database, and laptop transfer steps.
- `frontend/` — React + TypeScript local client demo with a mock service layer.
- `backend/` — Java 21/Spring Boot local API; financial features stay gated on owner/CA rule confirmations.

## Client review outcome — 13 December 2026

The client gave the frontend demo a positive review, was satisfied enough to proceed, and may request changes during future testing if needed. No specific UI changes were requested in this review. Treat this as approval to continue product development, with frontend refinements available as feedback arrives; it is not sign-off on accounting rules or production readiness.

## Phases

### Phase 0 — Requirements and foundation — complete

Requirements, project boundaries, listing needs, and unresolved client questions are captured. Technical choices and accounting rules remain provisional where noted.

### Phase 1 — Complete local frontend demo — complete

The interactive frontend demo covers the planned business areas with mock data and labels simulated/uncertain financial figures. The mobile sidebar now supports an icon rail that expands to show full navigation labels.

### Phase 2 — Local demonstration and refinement — review complete; refinements ongoing as requested

The client reviewed the demo and gave a positive response. Keep a feedback backlog and make additional UI changes during testing when the client requests them.

### Phase 3 — Domain/backend design and implementation — local foundation in progress

Domain discovery is underway using the supplied business-rules draft. Requirements, backend domain notes, and a conceptual ERD/API plan now separate proposals from owner/CA decisions. The user selected local development now and a small hosted database later. A localhost-only H2/Flyway API currently persists vehicle master records; other demo data remains browser-local. Financial feature implementation remains gated on owner/CA confirmations. Finalize constraints, API contracts, authentication needs, and audit/history rules incrementally.

### Phase 4 — Integration and validation

Replace mock API calls module by module, reconcile demo and backend behavior, and validate confirmed accounting scenarios and edge cases.

### Phase 5 — Production preparation and hosting

Choose hosting/database/domain, secure configuration, backups, HTTPS, and user access; complete end-to-end and client acceptance review before production use.

## Frontend feature map

Dashboard; Vehicles; Drivers; Purchase Orders; Trips & Loads; Expenses; POD & Payments; Load Transfers; Owner Finances; Reports/Analytics.

## Review gates

1. Review the screens and sample workflows with the client — **complete, positive review received**.
2. Resolve finance rules before implementing accounting behavior — **draft captured; owner and CA confirmations open**.
3. Confirm currency/locale and target device priority — **open**.
4. Confirm any external integrations separately from the core demo — **open**.
5. Agree that sample data and simulated calculations are clearly demo-only — **demo labels present; confirm at client acceptance**.
6. Local development storage is selected (file-backed H2); hosted provider, production backups, and document storage remain open.

Use a mock API/service boundary, realistic sample data, and separate UI, data access, and business calculations. Define high-level entities, API shapes, and financial rules early to avoid rework. After client feedback, finalize database/API contracts before implementing the backend. Replace the mock layer with real API calls during integration.

Suggested deliverables: (1) complete interactive frontend demo; (2) functional frontend/backend/database application with authentication and validated financial workflows; (3) hosted application with production database, domain/HTTPS, backups/security, and client acceptance testing.

### Recommendations, not yet confirmed decisions

- Responsive web app with desktop-first dashboard was recommended; the chat ended by asking desktop-first vs mobile-first. User/client has not confirmed.
- Modular monolith with Clean Architecture and feature-based modules; avoid premature microservices.
- The suggested stack is React/TypeScript/Vite for the frontend and Java 21/Spring Boot REST with PostgreSQL for the backend; JPA/Hibernate, Spring Security/JWT, Flyway, OpenAPI, and Docker are also recommendations. Confirm backend, database, hosting, and security choices before adopting.
- Backend owns financial calculations; use Java `BigDecimal`, database constraints/transactions, transaction history and audit trail. Suggested audit data: actor, time, change, prior value, new value.
- Suggested frontend practices: API calls in services rather than large UI components; calculations outside presentation; reusable forms; typed API contracts; server state via TanStack Query; shared client state via Zustand only where needed; consistent validation (Zod suggested); avoid oversized components.
- Suggested backend practices: feature-owned business logic, controllers/services/repositories/DTOs/entities/mappers; SOLID, dependency injection, validation, global error handling, transactional multi-record financial updates, and database migrations.
- Suggested entity/table families: vehicles/documents; drivers/salary/advances; purchase orders/items; trips/assignments; expenses/categories; fuel/AdBlue; payments/allocations; POD; load transfers/items; commissions; accounts/financial transactions; owner withdrawals/investments; chit funds/contributions. This is not a finalized schema.
- GPS, FASTag, fuel-card integration, and WhatsApp notifications were suggested as later optional integrations, not confirmed initial scope.
- Suggested engineering quality tooling: JUnit/Mockito, Spring Boot tests, Vitest, ESLint/Prettier, Java formatter, OpenAPI, Flyway. These remain proposals.
