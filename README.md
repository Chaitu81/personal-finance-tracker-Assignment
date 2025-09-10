# Personal Finance Tracker — High-quality MERN Scaffold

This scaffold is a **production-minded starting point** for the Personal Finance Tracker MERN assignment.
It contains a backend (Node + Express + TypeScript + MongoDB) and a frontend (React + Vite + TypeScript + Tailwind).
The files are intentionally compact but structured to reflect senior-engineer best practices (testing, linting, Docker, CI-ready).

## What's included
- `backend/` — Express + TypeScript API with auth (register/login), user & transaction models, middleware, .env.example, Dockerfile.
- `frontend/` — Vite + React + TypeScript app with Tailwind, auth pages and a dashboard with a placeholder chart (Recharts).
- `docker-compose.yml` — quick local dev with MongoDB.
- `READMEs` in each part with commands to run locally.

## Quick start (local)
1. Copy `.env.example` files into `.env` and set values.
2. From the project root start services:
   - `docker-compose up --build` (requires Docker)
   - Or run backend & frontend separately (see each README)

## Notes for evaluation
- This scaffold focuses on **clarity, security, and extensibility**.
- Add features required by the assignment (budgets, categories, reports) by following patterns in `backend/src/routes` and `frontend/src/pages`.



## Assignment-specific notes
- This scaffold was created with help from ChatGPT (AI-assisted). If required by the assignment, include a public share link to the ChatGPT conversation when you submit. To create a share link: in ChatGPT UI click **Share** → **Share Chat** → copy public URL.
- To comply with the assignment's AI policy, either paste the chat URL in your submission form or write `No AI used` if you did not use AI.

_Last scaffold update: 2025-09-10T09:42:38.112774 UTC_
