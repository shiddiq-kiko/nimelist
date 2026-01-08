# Legacy Backend Documentation

This directory contains the original Node.js/Express backend that powered the NimeList application. It has been moved to legacy status as the frontend has been refactored to focus on client-side logic and integration.

## Original Architecture
- **Framework:** Express.js
- **ORM:** Sequelize
- **Database:** PostgreSQL (via `pg`)
- **Structure:** Service-Repository Pattern (implemented during the final refactor)
- **Authentication:** JWT (JSON Web Tokens) with Bcrypt password hashing.

## Features Included
1. **User Management:** Registration and Login.
2. **Favorites Management:** 
   - Add anime/manga to favorites.
   - List user favorites.
   - Remove from favorites.
3. **Middlewares:** 
   - Authentication check.
   - Authorization check (ownership).
   - Global Error Handling.

## How to Run (Legacy Only)
To run this backend for reference or migration purposes:
1. `cd legacy/backend`
2. `npm install`
3. Configure the `.env` file with your database credentials.
4. Run migrations using `sequelize-cli`.
5. `npm run dev` (uses nodemon) or `npm start`.

## Dependencies
- `express`
- `sequelize`
- `jsonwebtoken`
- `bcryptjs`
- `cors`
- `dotenv`
- `pg`
