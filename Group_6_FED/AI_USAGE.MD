# AI Usage Documentation

This document tracks how Artificial Intelligence tools were used during the planning, development, and documentation of the Second-Hand Comic Book Store management application.

## Tools Used
* **Gemini / ChatGPT:** Used for project task breakdown, boilerplate brainstorming, TypeScript interface drafting, and debugging assistance.
* **Antigravity (with Gemini):** Used for implementing the Customer Management feature, checking test setup, verifying builds/linting, and updating project documentation.
* **Claude Code:** Used for reviewing project documentation against the codebase and updating outdated sections.

## Usage Log
| Date | Area / Feature | How AI Was Used | Verification & Adaptation |
| :--- | :--- | :--- | :--- |
| 2026-12-03 | Project Planning & Setup | Generated initial 4-person task division and repository documentation templates. | Reviewed against course rubric requirements and adapted to team workflow. |
| 2026-12-12 | Customer Management Feature | Built `src/features/customers/CustomerListPage.tsx` with Chakra UI v3, shared `Customer`/`Order` types, search & membership filters, details/order history dialog, validated Add/Edit/Delete dialogs, and `/customers` routing in `src/App.tsx`. | Verified TypeScript compilation (`tsc -b`), production build (`npm run build`), ESLint (`npm run lint`), and reviewed by the group. |
| 2026-12-12 | Testing Check | Checked `package.json` for Vitest / React Testing Library to prepare component tests for `CustomerListPage`. | Confirmed no test runner is installed yet (no extra packages added); reviewed and tested via build and lint checks by the group. |
| 2026-12-12 | Documentation | Updated `README.md` and `AI_USAGE.MD` with application overview, feature list, run instructions, and AI usage history. | Reviewed and verified against the current repository structure by the group. |
| 2026-12-15 | Customer Component Refactoring & Final Docs | Used Antigravity and Gemini to split `CustomerListPage` into modular subcomponents (`CustomersTable`, `CustomerDetailsDialog`, `CustomerFormDialog`, `CustomerSearchFilter`), migrate styling to CSS Modules for team-wide consistency, and finalize project documentation. | Verified component separation, tested form validation and filtering in the browser, and confirmed `npm run build` and `npm run lint` pass cleanly. |
| 2026-12-15 | Vitest Setup & Customer Unit Tests | Installed `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, and `jsdom`; configured `vite.config.ts`, `tsconfig.app.json`, `package.json` (`"test": "vitest run"`), and `src/test/setup.ts`; and wrote unit tests in `src/components/customers/Customers.test.tsx` covering initial customer rendering, search/membership filtering, and form validation + creation. | Ran `npm run test` (3/3 tests passing), `npm run build`, and `npm run lint` with zero errors. |
| 2026-12-16 | Accessibility Audits – Dashboard, Catalogue, Customers, Orders & Shared Components | Used ChatGPT to review the application's dashboard, catalogue, customer management, order management, and shared components for accessibility improvements. Audits focused on semantic HTML, appropriate ARIA attributes, accessible form labels, required-field indication, keyboard navigation, dialog accessibility, focus management, loading announcements, and sufficient color contrast. | Reviewed AI recommendations against the existing React/TypeScript implementation. Identified relevant improvements, avoided unnecessary ARIA attributes and keyboard handlers, and preserved existing functionality. Recommendations requiring further inspection or testing were not considered verified or implemented. |
| 2026-12-17 | Documentation Review | Used Claude Code to review `README.md` against the current codebase and update outdated or missing sections: order management, catalogue add/edit/delete, shared state and data persistence, accessibility, and testing instructions. | Checked the described features against the source code, corrected an overly broad accessibility claim, and split the update into separate commits by topic for review before merging. |

## Guidelines Followed
* All AI-generated code, tests, and documentation are reviewed, verified, and tested by our group before merging.
* Core application logic and Chakra UI components are reviewed and maintained by the team.
