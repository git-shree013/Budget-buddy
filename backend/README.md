# Expense Tracker Backend

Node.js + Express.js + MongoDB backend providing:
- User authentication (JWT)
- Expense CRUD operations
- Smart auto-categorization with user-defined rules + heuristics
- Recurring transaction detection
- Currency conversion
- Category rule management

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your MongoDB URI and JWT secret

4. Start dev server:
   ```bash
   npm run dev
   ```

Server runs on `http://localhost:5000`

## API Documentation

See main project README for full endpoint documentation.
