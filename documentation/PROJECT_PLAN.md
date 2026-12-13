# Project plan and structure

## Repository boundary

This folder is the separate Fleet Management System product project. It must remain outside and separate from the Automation Project platform repository.

## Initial folder layout

- `documentation/REQUIREMENTS.md` — captured scope, workflow, decisions/recommendations, and client questions.
- `documentation/PROJECT_PLAN.md` — phase plan and proposed repository layout.
- `frontend/` — planned React/TypeScript client demo and eventual UI.
- `backend/` — planned Java 21/Spring Boot service.

Only the project folder and initial documentation directories exist at this stage. No app implementation, dependencies, server, or remote have been configured.

## Phases

### Phase 0 — Requirements and foundation

Preserve this handoff, clarify unresolved client questions, agree on demo boundaries, and confirm technical choices. Keep the client demo useful without representing unverified financial rules as settled.

### Phase 1 — Complete local frontend demo

Build all major screens/workflows with sample data behind a mock service/API layer. Ensure interactive forms and changes update relevant trip/monthly views. The demo should support an end-to-end walkthrough and client feedback.

### Phase 2 — Local demonstration and refinement

Run locally, demonstrate the complete scenario, gather client feedback, and revise navigation, data entry, terminology, and reports. Record approved changes back into requirements.

### Phase 3 — Domain/backend design and implementation

Finalize financial definitions, ERD, database constraints, API contracts, authentication needs, and audit/history rules. Implement business modules incrementally and make backend calculations authoritative.

### Phase 4 — Integration and validation

Replace mock API calls module by module, reconcile demo and backend behavior, and validate accounting scenarios and edge cases.

### Phase 5 — Production preparation and hosting

Choose hosting/database/domain, secure configuration, backups, HTTPS, and user access; complete end-to-end and client acceptance review before production use.

## Initial frontend feature map

Dashboard; Vehicles; Drivers; PO/Trips; Expenses; POD/Payments; Load Transfers; Financial Management; Reports/Analytics. This is a planning outline, not a claim that any feature is implemented.

## First review gates

1. Confirm these requirements with the client.
2. Resolve high-impact finance questions before implementing accounting behavior.
3. Confirm whether desktop-first responsive is acceptable.
4. Confirm any external integrations separately from the core demo.
5. Agree that sample data and simulated calculations are clearly demo-only.
