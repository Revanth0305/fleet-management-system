# Frontend implementation notes

The initial React + TypeScript + Vite client scaffold is in place. Current work is focused on the complete client demo, not production accounting behavior.

- `src/App.tsx`: app navigation, screen routing, dialogs, and transient save notices.
- `src/components/layout/`: shared desktop/mobile shell and navigation.
- `src/components/shared/`: reusable data-entry dialog.
- `src/features/`: dashboard, shared listing view, and feature areas for vehicles, drivers, purchase orders, trips, expenses, payments/POD, transfers, owner finances, and reports.
- `src/services/mock/`: browser-local sample data and linked demo updates.
- `src/types.ts`, `src/lib/`: typed seed records and display helpers.

The detailed proposed architecture is in `../documentation/FRONTEND_STRUCTURE.md`. The current UI uses plain CSS. Optional recommendations such as Tailwind, shadcn/ui, TanStack Query, Zustand, and Zod are not adopted by this scaffold.
