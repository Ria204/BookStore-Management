# BookStore Management API

A simple Express + TypeScript backend for managing authors in a bookstore application.

## Features

- Create author records
- Read all authors
- Read author by ID
- Update author by ID
- Delete author by ID
- Create book records
- Read all book
- Read book by ID
- Update book by ID
- Delete book by ID
- Uses MongoDB with Mongoose
- Includes centralized error handling
- Uses Zod for request validation support

## Prerequisites

- Node.js 18+ installed
- npm installed
- MongoDB database available

## Setup

1. Clone the repository or download the project.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the project root with:
   ```env
   DB_URL=<your-mongodb-connection-string>
   PORT=5000
   NODE_ENV=development
   ```

## Available Scripts

- `npm run build` - compile TypeScript to `dist`
- `npm start` - run the compiled production server
- `npm run start:dev` - run the server in development mode with `nodemon`

## Running Locally

Start the server in development mode:

```bash
npm run start:dev
```

The API will listen on the port defined in your `.env` file.


## Notes

- Ensure `DB_URL` is valid and reachable.
- Use the exact route names and HTTP methods to avoid 404 errors.
- If you want standard REST conventions, the current routes can be refactored later.
