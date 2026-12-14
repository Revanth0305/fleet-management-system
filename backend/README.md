# Local backend

Java 21 / Spring Boot API for local development. The first persisted resource is vehicles; financial workflows remain outside this slice while owner and CA rules are pending.

## Local data

The API binds to `127.0.0.1:8080` and writes its file-backed H2 database under `data/fleet-management` from the repository root. The H2 console is disabled. `FLEET_DB_PATH` can point to another local file path; do not point it at a network share or commit database files.

Schema changes are versioned in `src/main/resources/db/migration`. Hibernate validates the migrated schema at startup and does not create or change tables automatically. Keep this boundary so the local data can later be migrated deliberately to the selected hosted database.

## Build and run

From the repository root:

```powershell
.\backend\gradlew.bat -p backend test bootJar
.\backend\gradlew.bat -p backend bootRun
```

The wrapper downloads Gradle and dependencies on first use. This does not create a hosted service or incur a database-provider charge.

## API

- `GET /api/v1/vehicles`
- `POST /api/v1/vehicles`

Vehicle records contain registration, vehicle type, availability, and optional last service date. No salary, expense, revenue, tax, or profit calculations are implemented here.
