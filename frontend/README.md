# Frontend workspace

React + TypeScript + Vite client demo. It currently includes the dashboard, shared navigation, nine feature listings, mock data, search/status filters/sorting, record details, and create-entry dialogs. Data is stored in the current browser's local storage for the demo.

## Run locally

```powershell
npm install
npm run dev
```

Vite binds to `http://127.0.0.1:5173`. Run `npm run build` to type-check and create a production bundle. The project has no backend connection; do not enter real customer or financial data.

The directory map and list requirements are in `../documentation/FRONTEND_STRUCTURE.md` and `../documentation/LISTING_REQUIREMENTS.md`. Finance rules and currency remain illustrative pending client review.
