# Frontend Application

This is the Next.js frontend for the Myanmar Astrology Prediction platform.

## Prerequisites

- Node.js v18+

## Environment Variables

Create a `.env.local` file in this directory for local development:

```
# The URL of the backend API
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:3000`.

## Commands

- `npm run dev`: Start the server in development mode.
- `npm run build`: Build the application for production.
- `npm run start`: Start the production server.
- `npm run lint`: Run ESLint.
- `npm run test:e2e`: Run Playwright E2E tests.
