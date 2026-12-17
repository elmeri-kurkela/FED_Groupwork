# Second-Hand Comic Book Store (Group 6 FED)

A front-end management web application for a second-hand comic book store, built with React, TypeScript, Vite, Chakra UI, CSS Modules, and React Router.

## Main Features

- **Dashboard (`/`)**: Store overview with summary cards (`CustomersCard`, `OrdersCard`, `CatalogueCard`) displaying live counts from shared application state.
- **Catalogue (`/catalogue`)**: Browse comic book inventory, search by title or author, filter by category and condition, view full details (`ComicDetailsDialog`), and add, edit, or delete comics (`ComicFormDialog`, `DeleteComicDialog`).
- **Customers (`/customers`)**: Modular customer directory (`CustomerSearchFilter`, `CustomersTable`, `CustomerDetailsDialog`, `CustomerFormDialog`) with name/email search, membership status filtering (`Active`, `Expired`, `None`), customer profile & order history dialog, and accessible, validated Add, Edit, and Delete dialogs.
- **Orders (`/orders`)**: Full order management (`OrdersFilter`, `OrdersTable`, `OrderDetailsDialog`, `CreateOrderDialog`, `OrderStatusBadge`) with search by order ID or customer name, status filtering (`New`, `Processing`, `Completed`, `Cancelled`), validated multi-item order creation with live price/item totals, automatic stock deduction and cancellation restoration, and enforced status transitions.
- **Shared State, Persistence & Error Handling**: Global `AppProvider` (`src/context/`) managing comics, customers, orders, and loading state (`DataLoading`), `localStorage` persistence for comics and orders (`useLocalStorage`), and a top-level `ErrorBoundary` recovery UI.

## Tech Stack

- React 19 + TypeScript
- Vite
- Chakra UI v3 (`@chakra-ui/react`), `react-icons`, and CSS Modules (`*.module.css`)
- React Router (`react-router` / `react-router-dom`)
- Tailwind CSS v4
- Vitest + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`)

## Project Structure (`src/`)

- `pages/` — Route views (`Dashboard`, `Catalogue`, `Customers`, `Orders`)
- `components/` — Modular UI components grouped by feature (`catalogue/`, `customers/`, `dashboard/`, `orders/`, `ui/`)
- `context/` — Shared `AppContext`, `AppProvider`, and `useAppContext`
- `hooks/` — Custom hooks (`useLocalStorage`, `useOrderCalculator`)
- `utils/` — Order total, stock validation/adjustment, and status transition helpers (`orderUtils.ts`)
- `types/` & `data/` — Shared TypeScript types and mock data (`mockData.ts`)
- `layout/` — Page layout, navigation header, and footer

## Getting Started

Run commands from the `Group_6_FED` directory:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Run the unit and component tests:
   ```bash
   npm run test
   ```
   *(Or `npm run test:watch` for watch mode.)*

4. Build for production (runs TypeScript check and Vite bundle):
   ```bash
   npm run build
   ```

5. Additional checks:
   ```bash
   npm run lint
   npm run preview
   ```

## Automated Tests

Unit and component tests are configured with Vitest (`vitest.config.ts`, `src/test/setup.ts`):

- `src/components/customers/Customers.test.tsx` — Initial rendering, search & membership filtering, form validation, and customer creation
- `src/utils/orderUtils.test.ts` — Order totals, item counts, price formatting, stock validation/deduction/restoration, and status transition rules
- `src/hooks/useOrderCalculator.test.ts` — Reactive order total and item count calculations
- `src/hooks/useLocalStorage.test.ts` — `localStorage` initialization, persistence, reading, and invalid JSON fallback
