# Cafe Noir Backend

This is a simple Node.js + Express backend for the Cafe Noir app, written in TypeScript.

## Features
- REST API for users, menu, and orders
- In-memory data store for demo purposes
- Ready to connect with the React frontend

## Scripts
- `pnpm install` — install dependencies
- `pnpm run dev` — start development server with hot reload
- `pnpm run build` — build TypeScript to `dist`
- `pnpm start` — run compiled server

## Endpoints
- `POST /api/users/login` — login
- `POST /api/users/register` — register
- `GET /api/users` — list users
- `GET /api/menu` — get menu
- `POST /api/menu` — add menu item
- `GET /api/orders` — get all orders
- `POST /api/orders` — place order
- `PATCH /api/orders/:id/status` — update order status

## Note
This backend uses in-memory data for demo. For production, connect to a real database.
