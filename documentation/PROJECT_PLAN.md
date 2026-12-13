# Project plan and structure

## Repository boundary

This folder is the separate Fleet Management System product project. It must remain outside and separate from the Automation Project platform repository.

## Repository layout

- `documentation/REQUIREMENTS.md` — captured scope, workflow, decisions/recommendations, and client questions.
- `documentation/PROJECT_PLAN.md` — phase plan and proposed product layout.
- `documentation/FRONTEND_STRUCTURE.md` — frontend organization and responsibility boundaries.
- `documentation/LISTING_REQUIREMENTS.md` — list/table fields, filters, actions, and consistency rules.
- `frontend/` — React + TypeScript local client demo with a mock service layer.
- `backend/` — reserved for a later Java 21/Spring Boot service after client demo review and finance-rule clarification.

## Phases

### Phase 0 — Requirements and foundation

Requirements, project boundaries, and listing needs have been captured. Remaining client questions and technical choices are marked provisional.

### Phase 1 — Complete local frontend demo (in progress)

Build all major screens/workflows with sample data behind a mock API/service boundary. Keep cross-screen data coherent and clearly label derived financial values as estimates. The client demo should support the complete walkthrough scenario.

### Phase 2 — Local demonstration and refinement

Walk through the complete scenario, gather client feedback, and revise navigation, data entry, terminology, and reports. Record approved changes back into requirements.

### Phase 3 — Domain/backend design and implementation

After review, finalize financial definitions, ERD, database constraints, API contracts, authentication needs, and audit/history rules. Implement business modules incrementally and make backend calculations authoritative.

### Phase 4 — Integration and validation

Replace mock API calls module by module, reconcile demo and backend behavior, and validate accounting scenarios and edge cases.

### Phase 5 — Production preparation and hosting

Choose hosting/database/domain, secure configuration, backups, HTTPS, and user access; complete end-to-end and client acceptance review before production use.

## Frontend feature map

Dashboard; Vehicles; Drivers; Purchase Orders; Trips & Loads; Expenses; POD & Payments; Load Transfers; Owner Finances; Reports/Analytics.

## Review gates

1. Review the screens and sample workflows with the client.
2. Resolve finance rules before implementing accounting behavior.
3. Confirm currency/locale and target device priority.
4. Confirm any external integrations separately from the core demo.
5. Agree that sample data and simulated calculations are clearly demo-only.
