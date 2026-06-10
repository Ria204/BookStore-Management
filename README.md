# BookStore Management

A TypeScript-based Express backend for managing a bookstore system with authors, books, reviews, wishlists, and authentication.

## Features

- Author management: create, read, update, delete
- Book management: create, read, update, delete
- Review and wishlist support
- Authentication and authorization flows
- Soft delete support for book records
- Centralized error handling
- Request validation with Zod
- MongoDB persistence using Mongoose

## Project Structure

- `src/app.ts` - main Express app setup
- `src/server.ts` - server startup and database connection
- `src/app/routes` - application route registration
- `src/app/middlewares` - common middleware and error handlers
- `src/modules` - feature modules for auth, author, book, review, wishlist
- `src/modules/*/*.model.ts` - Mongoose schema definitions
- `src/modules/*/*.controller.ts` - route handlers
- `src/modules/*/*.service.ts` - business logic
- `src/modules/*/*.routes.ts` - feature-specific routes

## Prerequisites

- Node.js 18+
- npm
- MongoDB instance (local or cloud)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with the required environment variables, for example:

   ```env
   DB_URL=mongodb+srv://<user>:<password>@cluster0.example.mongodb.net/bookstore
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your-secret-key
   JWT_EXPIRES_IN=1d
   EMAIL_USER=your-email@example.com
   EMAIL_PASS=your-email-password
   ```

3. Start the development server:

   ```bash
   npm run start:dev
   ```

## Available Scripts

- `npm install` - install dependencies
- `npm run build` - compile TypeScript into `dist`
- `npm start` - run the compiled server from `dist`
- `npm run start:dev` - run the server in development mode using `tsx`

## API Base URL

All API routes are mounted under:

```text
/api/v1
```

## Example Routes

- `GET /api/v1/auth/...` - authentication endpoints
- `GET /api/v1/authors` - get authors
- `POST /api/v1/books` - create a book
- `GET /api/v1/books/:id` - get book details
- `POST /api/v1/reviews` - create a review
- `POST /api/v1/wishlist` - add a wishlist item

> Update exact route paths after reviewing `src/app/routes/index.ts` and module route files.

## Notes

- Make sure MongoDB is reachable from your environment.
- Use `npm run build` before `npm start` for production mode.
- The current implementation supports soft deletes for books via `isDeleted`.

## License

This project is provided under the ISC license.
