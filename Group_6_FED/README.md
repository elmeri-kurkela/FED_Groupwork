# Second-Hand Comic Book Store (Group 6 FED)

A front-end management web application for a second-hand comic book store, built with React, TypeScript, Vite, Chakra UI, and React Router.

## Main Features

- **Dashboard (`/`)**: Store overview with summary cards for total customers, total orders, and available comic book inventory.
- **Catalogue (`/catalogue`)**: Browse the comic book inventory, search by title or author, filter by category and condition, and open a details dialog. Add and edit comics in a validated form, and delete them after a confirmation step.
- **Customers (`/customers`)**: Manage the customer directory with name/email search, membership status filtering (`Active`, `Expired`, `None`), a details dialog displaying full profile info and order history, and validated Add, Edit, and Delete dialogs.
- **Orders (`/orders`)**: List orders with customer name/order ID search and status filtering, and open a details dialog with line items and total.
  - **Create orders** for an existing customer with one or more comics. The total is calculated automatically, and quantities are checked against available stock.
  - **Update status** along a fixed path: `New` → `Processing` → `Completed`. `New` and `Processing` orders can also be `Cancelled`; `Completed` and `Cancelled` are final.
  - **Inventory sync**: creating an order deducts its comics from stock, and cancelling it returns them.

## Tech Stack

- React 19 + TypeScript
- Vite
- Chakra UI v3 (`@chakra-ui/react`) + `react-icons`
- React Router (`react-router` / `react-router-dom`)
- Tailwind CSS v4

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production (runs TypeScript check and Vite bundle):
   ```bash
   npm run build
   ```

4. Optional checks:
   ```bash
   npm run lint
   npm run preview
   ```
