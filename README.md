# ShopDemo E-Commerce Store

ShopDemo is a full-stack e-commerce website built with React and TypeScript on the frontend and an Express + MongoDB backend. The app supports browsing seeded products, searching by name, filtering by category, sorting by price or name, paginating results, and managing a cart with persisted local storage and toast feedback.

## Current Tech Stack

- Frontend: React 19, TypeScript 6, Vite 8, React Router, Axios, Tailwind CSS 4, Vitest
- Backend: Node.js, Express, TypeScript, Mongoose, CORS, dotenv
- Database: MongoDB

## Project Structure

- frontend/: Vite + React application with pages, components, hooks, services, and cart context
- backend/: Express + TypeScript API with routes, controllers, services, MongoDB models, and seed data

## Live Links

- Frontend: https://ecommercefrontend-15zn.onrender.com
- Backend: https://ecommerce-backend-9bux.onrender.com

## Prerequisites

- Node.js 18 or newer
- A running MongoDB instance (local or remote)

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd task
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
```

Seed the database with sample products:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:5000/api
```

### 3. Frontend setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The app will run at:

```text
http://localhost:5173
```

## Available Scripts

### Backend

```bash
npm run dev     # start the API with ts-node-dev
npm run build   # compile TypeScript to dist/
npm run seed    # clear existing products and insert sample seed data
npm start       # start the compiled build from dist/
```

### Frontend

```bash
npm run dev     # start the Vite development server
npm run build   # build the production bundle
npm run preview # preview the production build locally
npm run test    # run Vitest tests
```

## API Documentation

### Base URL

```text
http://localhost:5000/api
```

### Health check

- Method: `GET`
- Endpoint: `/health`

Example:

```bash
curl http://localhost:5000/api/health
```

Response:

```json
{
  "status": "ok"
}
```

### Get products

- Method: `GET`
- Endpoint: `/products`

#### Query Parameters

- `category` (optional): filter by category name
- `search` (optional): case-insensitive search by product name
- `sort` (optional): one of
  - `price_asc`
  - `price_desc`
  - `name_asc`
  - `name_desc`
- `page` (optional): page number, default `1`
- `limit` (optional): items per page, default `12`

Example:

```bash
curl "http://localhost:5000/api/products?category=electronics&sort=price_asc&page=1&limit=8"
```

Response shape:

```json
{
  "products": [
    {
      "_id": "...",
      "name": "Wireless Bluetooth Headphones",
      "description": "Over-ear headphones with active noise cancellation and 30-hour battery life.",
      "price": 89.99,
      "image": "https://...",
      "category": "electronics"
    }
  ],
  "total": 12,
  "page": 1,
  "totalPages": 2
}
```

### Get categories

- Method: `GET`
- Endpoint: `/categories`

Response:

```json
[
  "books",
  "clothing",
  "electronics",
  "home",
  "sports"
]
```

## Current App Features

1. Product listing with category filters, sorting, and pagination
2. Search bar for filtering products by name
3. Add-to-cart interactions with cart toast notifications
4. Cart page with quantity updates and total price calculation
5. Cart state persistence in browser local storage

## Notes

- The backend seed script clears existing products and inserts a curated set of sample products.
- The API will fail to start properly if MongoDB is unavailable or if the `MONGODB_URI` is invalid.
