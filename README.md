# Fleet Management System

A local-first transport operations demo for vehicles, drivers, purchase orders, trips, trip expenses, POD and collections, load transfers, owner transactions, and monthly reports.

## Current phase

The React + TypeScript frontend demo is under implementation with fictional mock data. Run it locally from `frontend/`. There is no backend or production accounting behavior yet. All sample amounts, derived profit, salary balances, and cash-related figures are illustrative and subject to client confirmation.

## Run the frontend

```powershell
cd frontend
npm install
npm run dev
```

The Vite development server binds to `127.0.0.1:5173`. Use `Ctrl+C` in its terminal to stop it.

## Planned phases

1. Complete and review the interactive frontend demo with the client.
2. Refine UI terminology and workflows from feedback; confirm finance rules.
3. Finalize the domain model, database and API contracts, user access, and audit behavior.
4. Implement and integrate the backend and authoritative financial calculations.
5. Validate business scenarios, then plan secure hosting and production operations.

See `documentation/REQUIREMENTS.md`, `documentation/LISTING_REQUIREMENTS.md`, `documentation/FRONTEND_STRUCTURE.md`, and `documentation/PROJECT_PLAN.md`.
