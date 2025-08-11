# Backend API Server

This is the Express.js backend for the Myanmar Astrology Prediction platform.

## Prerequisites

- Node.js v18+
- MySQL 8.0+
- Docker (optional, for running with Docker Compose)

## Environment Variables

Create a `.env` file in this directory and add the following variables:

```
# Application
NODE_ENV=development
PORT=3001

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_DATABASE=myanmar_astrology

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=1d
```

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run database migrations:**
    ```bash
    npm run knex migrate:latest
    ```

3.  **Seed the database:**
    ```bash
    npm run knex seed:run
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

The server will be available at `http://localhost:3001`.

## Commands

- `npm run dev`: Start the server in development mode with hot-reloading.
- `npm run build`: Compile TypeScript to JavaScript.
- `npm run start`: Start the server in production mode.
- `npm run test`: Run Jest tests.
- `npm run knex`: Run Knex commands.
