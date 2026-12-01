# Expense Approval Queue

React frontend for reviewing and filtering employee expense requests.

Companion API: [expense-approval-queue-api](https://github.com/WanCodes/expense-approval-queue-api)

**Component library (Storybook):** [https://wancodes.github.io/expense-approval-queue/](https://wancodes.github.io/expense-approval-queue/)

## Features

- List expenses from the Express + PostgreSQL API
- Filter by status (`all`, `pending`, `approved`, `rejected`) via `?status=`
- Search by employee name or merchant via `?search=`
- Responsive layout (card list on mobile, table on desktop)
- Loading, error, and retry handling with TanStack Query

## Tech stack

- React 19 + TypeScript
- Material UI
- TanStack Query
- React Router (URL query params for filters)

## Prerequisites

- Node.js 18+
- The API running locally on port `4001` (see companion repo)

## Setup

```bash
npm install
npm start
```

App: [http://localhost:3000](http://localhost:3000)

Make sure the API is running first:

```bash
cd ../expense-approval-queue-api
npm run db:setup
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the CRA development server |
| `npm test` | Run tests |
| `npm run test:ci` | Run all tests once with coverage (CI / pre-commit; threshold 60%) |
| `npm run build` | Production build |
| `npm run lint` | Lint `src/**/*.{ts,tsx}` |
| `npm run precommit` | Lint + unit tests (used by Husky) |
| `npm run storybook` | Run Storybook locally on port 6006 |
| `npm run build-storybook` | Build static Storybook (also deployed to GitHub Pages) |

Husky runs `npm run precommit` on every git commit and blocks the commit if lint or tests fail.

## API usage

The frontend calls `http://localhost:4001/api/expenses` with optional query params:

- `status` — `pending` \| `approved` \| `rejected` \| `all`
- `search` — matches `employee_name` or `merchant`

Example URL in the app: `/?status=pending&search=uber`
