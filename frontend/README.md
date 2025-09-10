# Frontend (Vite + React + TypeScript)

Routes:
- `/` — Transaction list (home)
- `/add` — Add transaction form
- `/:id/edit` — Edit transaction form
- `/:id/delete` — Delete confirmation (list also supports delete)

API:
- Expects backend at `VITE_API_URL` (e.g. http://localhost:5000)
- Uses endpoints under `/api/transactions`

Run locally:
1. `cd frontend`
2. copy `.env.example` to `.env` and set `VITE_API_URL`
3. `npm install`
4. `npm run dev`


Features added: Filters by date range and category on the home page, plus a spending-by-category pie chart.

Authentication: Register or Login to obtain a token. The frontend stores the token in localStorage and sends it as `Authorization: Bearer <token>` for API calls.

CSV Import/Export added: Users can export transactions to CSV or import from CSV on the home page.
