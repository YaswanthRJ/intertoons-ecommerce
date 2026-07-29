# ShopDemo E-Commerce Store

A simple e-commerce product listing app built with React and TypeScript on the frontend, and a MongoDB-backed API on the backend. The app lets users browse products, filter and sort them, search by name, add items to a cart, and view a live cart total.

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Node.js, Express, TypeScript
- Database: MongoDB

## Features

- [x] Product listing grid with image, name, description, and price
- [x] Add-to-cart functionality
- [x] Cart summary with item count and total price
- [x] Search products by name
- [x] Category filtering
- [x] Sorting by price/name
- [x] Pagination for product results
- [x] Responsive UI
- [x] Optional: search bar in the header
- [x] Optional: cart badge in the navigation


## Project Structure

- frontend: React + Vite application
- backend: Express + TypeScript API with MongoDB

## Live Links

- Frontend: https://ecommercefrontend-15zn.onrender.com
- Backend: https://ecommerce-backend-9bux.onrender.com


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

The API will run at:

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

## API Documentation

### Base URL

```text
http://localhost:5000/api
```

### 1. Get all products

- Method: `GET`
- Endpoint: `/products`

#### Query Parameters

- `category` (optional): filter by category name
- `search` (optional): search products by name
- `sort` (optional): sorting option
  - `price_asc`
  - `price_desc`
  - `name_asc`
  - `name_desc`
- `page` (optional): page number, default `1`
- `limit` (optional): items per page, default `12`

#### Example

```bash
curl "http://localhost:5000/api/products?category=electronics&sort=price_asc&page=1&limit=8"
```

#### Response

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

### 2. Get all categories

- Method: `GET`
- Endpoint: `/categories`

#### Response

```json
[
  "books",
  "clothing",
  "electronics",
  "home",
  "sports"
]
```

## How the App Works

1. The frontend fetches products from the backend.
2. Users can search, filter, sort, and paginate the product list.
3. Clicking “Add to Cart” updates the cart state.
4. The header shows the number of items in the cart and links to the cart page.
5. The cart page displays the selected products and calculates the total price.

## Notes

- The database is seeded with sample products using the backend seed script.
- The app is designed to be simple and beginner-friendly while demonstrating core e-commerce UI and API interactions.
