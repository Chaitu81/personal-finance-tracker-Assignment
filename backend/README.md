# Backend (Express + TypeScript)

## Run locally (without Docker)
1. `cd backend`
2. copy `.env.example` to `.env` and set `MONGO_URI` (e.g. mongodb://localhost:27017/pft)
3. `npm install`
4. `npm run dev`

## Notes for reviewers
- Auth uses JWT (short-lived tokens with refresh recommended for production).
- Extend with transaction routes, aggregation endpoints for reports, and secure fields as needed.


Transactions endpoints are protected — requests must include `Authorization: Bearer <token>` obtained from `/api/auth/login`.
