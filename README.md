# Fleet Management System

A local-first transport operations project for vehicles, drivers, purchase orders, trips, expenses, POD and collections, load transfers, owner transactions, and monthly reports.

## Windows setup on a new laptop

### Required tools

- Windows 10 or 11 with PowerShell 5.1 or later.
- Git for Windows, to clone the public repository.
- Node.js 24.x with npm 11.x.
- JDK 21 (a JDK, not just a JRE). `java -version` must report Java 21; `JAVA_HOME` should point to that JDK.
- Internet access the first time you install frontend packages or run the Gradle wrapper.

The backend uses Spring Boot 4.2.0 and the checked-in Gradle Wrapper downloads Gradle 9.8.2 automatically. You do not need to install Gradle globally, Docker, PostgreSQL, or a hosted database for local development. H2 runs as a local file database.

Check the tools in PowerShell:

```powershell
git --version
node --version
npm --version
java -version
$env:JAVA_HOME
```

### Clone the public repository

```powershell
git clone https://github.com/Revanth0305/fleet-management-system.git
Set-Location fleet-management-system
```

### Restore local data if you made a backup

Copy the backup file to the new laptop, then restore it before starting the app. Replace the example drive letter with the one you use:

```powershell
.\scripts\Restore-LocalDatabase.ps1 -BackupFile 'E:\Fleet-Private-Backup\fleet-management.mv.db'
```

The H2 database file is intentionally excluded from Git. The example records for all screens are included in the source and load into browser storage; any custom browser-only entries do not transfer with the database backup.

### Install and verify dependencies

From the repository root:

```powershell
npm ci --prefix frontend
.\backend\gradlew.bat -p backend test bootJar --no-daemon
```

`npm ci` installs the exact frontend packages from `frontend/package-lock.json`. The Gradle wrapper downloads Gradle 9.8.2 and the pinned Java dependencies on its first run. The start script installs frontend packages automatically if they are not present and builds the backend JAR.

### Start and stop the local app

```powershell
.\scripts\Start-Local.ps1
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The API is at `http://127.0.0.1:8080`. Stop both local services with:

```powershell
.\scripts\Stop-Local.ps1
```

The local database is written to `data/fleet-management.mv.db`. Runtime logs and process IDs go under `.runtime/local/`. Both folders are excluded from Git. The API currently persists vehicle master records only; other feature screens use fictional browser demo data and financial calculations remain unapproved.

## AI setup instructions for a new laptop

After cloning this repository, give your AI the following instruction:

> Read `AGENTS.md`, `documentation/LOCAL_DEVELOPMENT.md`, and the requirements/design documents before changing code. Check Git, Node.js/npm, and Java/JDK versions. If Node.js 24.x/npm 11.x or JDK 21 is missing, install the missing prerequisite using a trusted Windows package manager or the official vendor installer, then verify it in a fresh PowerShell session. Do not install Gradle globally, Docker, PostgreSQL, or a hosted database; use the checked-in Gradle wrapper and local H2 setup. If I provide a database backup, restore it with `scripts/Restore-LocalDatabase.ps1`. Run `npm ci --prefix frontend`, then `backend/gradlew.bat -p backend test bootJar --no-daemon`, and start the app with `scripts/Start-Local.ps1`. Confirm the frontend and API are reachable, tell me what was installed, and leave the local app ready for review. Keep `data/`, `.runtime/`, browser data, credentials, and build outputs out of Git. Do not implement financial calculations until the owner and CA decisions in the project documents are resolved.

## Current development status

The client-reviewed React + TypeScript demo still uses fictional data for most screens. A local Java 21/Spring Boot API and file-backed H2 database now persist vehicle master records only. Financial behavior remains illustrative until the owner and CA confirm the relevant rules. No hosted database provider has been selected.

## Project documents

- `AGENTS.md` — repository-specific implementation and business-rule instructions.
- `documentation/REQUIREMENTS.md` — captured scope, proposed business rules, and open owner/CA decisions.
- `documentation/PROJECT_PLAN.md` — phase status and review gates.
- `documentation/BACKEND_DOMAIN_DESIGN.md` — backend boundaries and pending decisions.
- `documentation/ERD_API_PLAN.md` — conceptual ERD and API plan.
- `documentation/LOCAL_DEVELOPMENT.md` — local run, database, examples, and computer-transfer steps.
