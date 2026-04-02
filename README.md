# Finance Dashboard Backend

A Node.js/Express backend system for a Finance Dashboard with role-based access control, financial record management, and dashboard analytics.

## Tech Stack
- **Language**: Node.js
- **Framework**: Express.js
- **Database**: SQLite (via Sequelize ORM)
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod
- **Testing**: Jest & Supertest

## Features
- **User & Role Management**: Admin can create, list, update, and deactivate users.
- **Financial Records**: Income and Expense tracking with categories and notes.
- **RBAC**: Three roles with distinct permissions:
  - `Admin`: Full access to users, records, and dashboard.
  - `Analyst`: Read-only access to records and full access to dashboard.
  - `Viewer`: Access only to dashboard summaries.
- **Dashboard Analytics**: Totals, category breakdowns, trends, and recent activity.
- **Validation**: Schema validation for all inputs.
- **Soft Delete**: Records and users use soft deletion/inactivation.

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file in the root directory (already provided in this repo):
   ```env
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key
   DATABASE_URL=sqlite:./database.sqlite
   ```

3. **Seed the Database**:
   Run the seed script to create initial users and sync the database.
   ```bash
   node seed.js
   ```

4. **Run the Server**:
   ```bash
   npm run dev
   ```

5. **Run Tests**:
   ```bash
   npm test
   ```

## API Endpoints

### Authentication
- `POST /auth/login`: Issue JWT token.
- `POST /auth/logout`: Invalidate token (mock).

### User Management (Admin Only)
- `POST /users`: Create a new user.
- `GET /users`: List all users.
- `PATCH /users/:id`: Update user role/status.
- `DELETE /users/:id`: Deactivate user.

### Financial Records
- `POST /records`: Create record (Admin only).
- `GET /records`: List records with pagination/filters (Analyst/Admin).
- `GET /records/:id`: View single record (Analyst/Admin).
- `PATCH /records/:id`: Update record (Admin only).
- `DELETE /records/:id`: Delete record (Admin only).

### Dashboard Summaries (Viewer/Analyst/Admin)
- `GET /dashboard/summary`: Totals (income, expense, net balance).
- `GET /dashboard/categories`: Category-wise totals.
- `GET /dashboard/trends?period=monthly`: Monthly/weekly trends.
- `GET /dashboard/recent`: 5 most recent activities.

## API Documentation & Testing

The project includes an interactive **Swagger UI** for testing the endpoints.

1.  **Open Swagger**: Navigate to [http://localhost:5000/api-docs](http://localhost:5000/api-docs) in your browser.
2.  **Authenticate**:
    -   Use the `POST /auth/login` endpoint in Swagger (or any tool) with the seeded credentials.
    -   Copy the `token` from the response.
    -   Click the **"Authorize"** button at the top right of the Swagger UI.
    -   Paste your token and click **Authorize**.
3.  **Test Protected Endpoints**: You can now use the **"Try it out"** button on protected routes like `/records` or `/dashboard`.

## Role Matrix

| Resource | Viewer | Analyst | Admin |
| :--- | :---: | :---: | :---: |
| Dashboard | Read | Read | Read |
| Records | - | Read | CRUD |
| Users | - | - | CRUD |

## Assumptions
- **Mock Auth**: JWT is issued and verified, but token blacklisting on logout is not implemented (stateless).
- **SQLite**: Used for local development and simplicity.
- **Soft Delete**: Users are "deactivated" (status=inactive), records are soft-deleted using Sequelize `paranoid` mode.
