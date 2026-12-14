# Fleet Management System

A local-first transport operations project for vehicles, drivers, purchase orders, trips, expenses, POD and collections, load transfers, owner transactions, and monthly reports.

## Current development status

The client-reviewed React + TypeScript demo still uses fictional data for most screens. A local Java 21/Spring Boot API and file-backed H2 database now persist vehicle master records only. Financial behavior remains illustrative until the owner and CA confirm the relevant rules. See [local development](documentation/LOCAL_DEVELOPMENT.md), [requirements](documentation/REQUIREMENTS.md), and the [backend design](documentation/BACKEND_DOMAIN_DESIGN.md).

## Run locally

```powershell
.\scripts\Start-Local.ps1
```

Open `http://127.0.0.1:5173`. Stop services with `.\scripts\Stop-Local.ps1`. Local data is kept in `data/` and is excluded from Git; see the local development guide for backup and restore steps before moving computers.

## Project documents

- `documentation/REQUIREMENTS.md` — confirmed scope, proposed business rules, and open owner/CA decisions.
- `documentation/PROJECT_PLAN.md` — phase status and review gates.
- `documentation/BACKEND_DOMAIN_DESIGN.md` — backend boundaries and pending decisions.
- `documentation/ERD_API_PLAN.md` — conceptual ERD and API plan.
- `documentation/LOCAL_DEVELOPMENT.md` — local run, database, and computer-transfer steps.
