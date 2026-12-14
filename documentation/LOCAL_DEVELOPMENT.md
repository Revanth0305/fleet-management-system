# Local development and laptop transfer

## Current local setup

The current development target is a local-only React app and Java 21/Spring Boot API. No cloud database or paid hosting is used during this phase. The API binds to `127.0.0.1`; it is not reachable by the client or by other devices on the network.

- The vehicle list and new vehicle records use a file-backed H2 database at `data/fleet-management.mv.db`.
- Vehicle fields currently persisted: registration, vehicle type, status, optional default driver name, and last service date.
- The other screens still use demo/sample data in browser storage. Their expense, payment, trip, payroll, profit, chit, and owner transaction values are not backed by the API and are not authoritative.
- The local database, browser data, logs, build output, and dependencies are excluded from Git. Only source, migrations, docs, scripts, and lockfiles belong in the public repository.

## Start and stop

From the repository root in PowerShell:

```powershell
.\scripts\Start-Local.ps1
```

Open `http://127.0.0.1:5173`. The first run builds the backend and may download Gradle/Java dependencies and install frontend packages. Stop with:

```powershell
.\scripts\Stop-Local.ps1
```

The script logs and process IDs are kept under `.runtime/local/` and ignored by Git.

## Move local database data to another computer

First stop the local app. Back up the H2 file to a separate folder, USB drive, or private cloud location:

```powershell
.\scripts\Backup-LocalDatabase.ps1 -Destination 'E:\Fleet-Private-Backup'
```

On the new computer, clone the Git repository, then restore the backup before starting the app:

```powershell
.\scripts\Restore-LocalDatabase.ps1 -BackupFile 'E:\Fleet-Private-Backup\fleet-management.mv.db'
.\scripts\Start-Local.ps1
```

The restore script refuses to overwrite an existing local database. Browser demo data is separate from this database and does not transfer with this backup; use the same browser profile or export it separately if that data needs to move.

## Move to hosted storage later

The current H2 file is local development data. It is not a production database or a supported multi-user store. Before client use, choose the hosted provider, apply a reviewed database migration to the selected server database, transfer only data that should be retained, and add authentication, tenant isolation, access controls, backups, and HTTPS. The server provider choice and any recurring costs remain deferred until that stage.

## Example entries across the demo

The frontend seeds examples for Dashboard, Vehicles, Drivers, Purchase Orders, Trips, Expenses, POD/Payments (including individual receipt history), Load Transfers, Owner Finances, and Reports. The examples are fictional; amounts and derived balances/profit are illustrative. New fixture IDs are merged into browser storage without deleting records already saved there. Only vehicle master records use the H2 API today; the other sections remain browser demo data.
