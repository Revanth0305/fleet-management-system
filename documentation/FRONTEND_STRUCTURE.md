# Frontend structure preparation

## Goal

Build a complete desktop-first, responsive web demo that covers the requirements in REQUIREMENTS.md and can be reviewed with the client locally. This document describes the planned code organization; it does not claim features are implemented. Desktop-first is the recommendation from the chat and still needs user/client confirmation.

## Proposed frontend stack

React + TypeScript was recommended in the source chat and matches the intended product direction. Vite, Tailwind, shadcn/ui, TanStack Query, Zustand (only for genuinely shared client state), and Zod were also suggested but have not all been explicitly confirmed. Confirm the exact stack and versions before generating application code. Keep financial calculations out of UI components and do not treat browser calculations as authoritative production accounting.

## Planned folder tree

```text
frontend/
  README.md
  package.json
  index.html
  src/
    main.tsx
    app/
      App.tsx
      routes/
        router.tsx
      providers/
        AppProviders.tsx
      store/
    components/
      layout/
        AppShell.tsx
        Sidebar.tsx
        TopBar.tsx
      shared/
        PageHeader.tsx
        FilterBar.tsx
        DataTable.tsx
        EmptyState.tsx
        StatusBadge.tsx
        AmountDisplay.tsx
      ui/
    features/
      dashboard/
        pages/
        components/
        services/
        types/
      vehicles/
        pages/
        components/
        schemas/
        services/
        types/
      drivers/
        pages/
        components/
        schemas/
        services/
        types/
      purchase-orders/
        pages/
        components/
        schemas/
        services/
        types/
      trips/
        pages/
        components/
        schemas/
        services/
        types/
      expenses/
        pages/
        components/
        schemas/
        services/
        types/
      payments/
        pages/
        components/
        schemas/
        services/
        types/
      load-transfers/
        pages/
        components/
        schemas/
        services/
        types/
      financial-management/
        pages/
        components/
        schemas/
        services/
        types/
      reports/
        pages/
        components/
        services/
        types/
    services/
      api/
      mock/
      repositories/
    hooks/
    lib/
      dates.ts
      formatting.ts
      money.ts
    types/
    assets/
```

## Responsibility boundaries

- `app`: application entry, route registration, providers, and top-level navigation.
- `features`: one business area per folder; owns its pages, feature components, validation, types, and service/repository contracts.
- `components`: presentation building blocks shared across features. Keep business rules out of generic controls.
- `services/repositories`: stable data access boundary. Demo repositories use mock/sample data; later an API implementation can replace them without rewriting pages.
- `lib`: formatting and pure helpers. Demo calculations may be shown here only when labelled as simulations and driven by explicit confirmed rules.
- `types`: shared primitives only; feature-specific types stay with their feature.

## Navigation proposal

- `/dashboard`
- `/vehicles` and `/vehicles/:vehicleId`
- `/drivers` and `/drivers/:driverId`
- `/purchase-orders` and `/purchase-orders/:poId`
- `/trips` and `/trips/:tripId`
- `/expenses`
- `/payments` (collections and POD status)
- `/load-transfers` and `/load-transfers/:transferId`
- `/financial-management` (chit contributions, owner withdrawals, owner funds)
- `/reports`

Use a shared app shell with page title, primary action, filters, summary figures, and a consistent main content area. Detail views can use tabs for overview, expenses, payments/POD, documents, and history where those sections are relevant.

## Mock data and interaction rules

- Seed a coherent but clearly fictional business with two vehicles, two drivers, a few companies/transport parties, and linked PO/trip/expense/payment examples.
- Keep IDs and relationships consistent across list, detail, and dashboard views.
- Make core demo actions interactive: create/edit records, record a collection, add an expense, record a driver advance, update POD/trip status, record a load transfer, and enter chit/owner transactions. Update dependent mock summaries consistently.
- Do not persist client information in sample data. Clearly label rupee figures as illustrative until currency is confirmed.
- UI display may calculate simple demo totals, but separate revenue, cash collected, receivable, trip profit, and available cash. Do not make uncertain accounting rules look final.

## Responsive behavior

The source chat recommended desktop-first responsive design. Keep the detailed tables and filters comfortable on desktop, while supporting tablet/mobile with stacked summary cards, collapsible filters, and a readable card/list alternative where wide tables do not fit. Confirm the target-device priority before visual implementation.
