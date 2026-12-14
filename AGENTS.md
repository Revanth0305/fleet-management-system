# Project instructions

- This repository is the Fleet Management System product. Keep it separate from the Automation Project platform repository.
- Read documentation/REQUIREMENTS.md, documentation/PROJECT_PLAN.md, documentation/FRONTEND_STRUCTURE.md, and documentation/LISTING_REQUIREMENTS.md before implementation work.
- The client reviewed the frontend demo positively on 13 December 2026. Local backend foundation and non-financial master-data features may proceed. Do not implement financial workflows or calculations until the applicable owner decisions and CA validations are recorded.
- The demo must represent all major requirements, but mark simulated data and unconfirmed business rules clearly. Do not invent accounting behavior for advances, commissions, load transfers, chit contributions, or owner-funded top-ups.
- Keep UI components, feature logic, mock services, and business calculations separated so mock services can later be replaced with real APIs. For the current local phase, use the localhost-only API and file-backed H2 database; keep the database file out of Git and use Flyway migrations.
- Treat recommendations in the original chat as provisional unless the user/client confirms them. No GPS, FASTag, fuel-card, or WhatsApp integration is in initial scope unless later requested.
- Do not claim that application code, backend, automation, or hosting exists until it has been implemented and verified.
