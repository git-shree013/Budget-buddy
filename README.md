# Expense Tracker (MERN)

A full-stack expense tracking application with intelligent features including auto-categorization, recurring transaction detection, and comprehensive analytics.

## Features

### ✨ Unique & Authentic Features
1. **Smart Auto-Categorization** – Uses trainable regex rules + built-in heuristics + amount-based detection
2. **Recurring Transaction Detection** – Identifies patterns from 180-day history, suggests recurring expenses
3. **Multi-Currency Support** – Real-time exchange rates via exchangerate.host API
4. **CSV Import/Export** – Bulk import expenses or export for analysis
5. **Custom Category Rules** – Create regex patterns for merchant auto-matching
6. **Advanced Analytics** – Category distribution charts, monthly trends, top spending categories
7. **Material UI Design** – Clean, professional, user-friendly interface

### 📋 Core Features
- User authentication (email/password with JWT)
- Create, read, update, delete expenses
- Categorize and tag expenses
- View dashboards with stats
- Generate reports and charts

---

## Project Structure

```
Expense/
├── backend/               # Node.js + Express + MongoDB
│   ├── models/
│   │   ├── User.js
│   │   ├── Expense.js
│   │   └── CategoryRule.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── expenses.js
│   │   └── categoryrules.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/              # React + Material UI
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Expenses.js
│   │   │   ├── Analytics.js
│   │   │   └── Settings.js
│   │   ├── components/
│   │   │   └── NavBar.js
│   │   ├── api.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env.example
│
└── README.md
```

---

## Prerequisites

- **Node.js** (v14+)
- **npm** or **yarn**
- **MongoDB** (local or cloud, e.g., MongoDB Atlas)

---

## Installation & Setup

### 1. Clone/Download the Project

```bash
cd Expense
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example and update)
copy .env.example .env
```

**Edit `.backend/.env`:**
```
MONGODB_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=your_secret_key_here
PORT=5000
```

> **Note:** If using MongoDB Atlas (cloud), replace the connection string with your cluster URI.

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file (optional, for custom API URL)
copy .env.example .env
```

**Edit `frontend/.env` (optional):**
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Running the Project

### Option A: Two Terminal Windows (Recommended for Development)

**Terminal 1 – Start Backend:**
```bash
cd backend
npm run dev
```
Backend runs on **http://localhost:5000**

**Terminal 2 – Start Frontend:**
```bash
cd frontend
npm start
```
Frontend runs on **http://localhost:3000** (auto-opens in browser)

### Option B: Sequential Start (Single Terminal)

```bash
# Terminal 1
cd backend && npm run dev

# Wait 3-5 seconds for "MongoDB connected" message, then in a new terminal:

# Terminal 2
cd frontend && npm start
```

---

## Usage

1. **Open Browser:** Navigate to `http://localhost:3000`
2. **Register:** Create a new account with email and password
3. **Login:** Sign in with your credentials
4. **Add Expenses:** Click "Add New Expense" – description is auto-categorized
5. **View Dashboard:** See recent expenses, total spending, and recurring suggestions
6. **Export/Import:** Download expenses as CSV or bulk import from CSV
7. **Manage Rules:** Go to Settings to create custom category patterns
8. **View Analytics:** Check charts showing spending by category and monthly trends

### Example Expense
```
Amount: 50
Description: Walmart grocery shopping
Category: (auto-filled as "Groceries")
```

---

## API Endpoints

### Auth
- `POST /api/auth/register` – Register new user
- `POST /api/auth/login` – Login user

### Expenses
- `GET /api/expenses` – Get all user expenses
- `POST /api/expenses` – Create expense
- `PUT /api/expenses/:id` – Update expense
- `DELETE /api/expenses/:id` – Delete expense
- `POST /api/expenses/autocategorize` – Get category suggestion
- `GET /api/expenses/recurring-suggestions` – Get recurring expense patterns
- `GET /api/expenses/convert` – Convert currency (query: `from`, `to`, `amount`)

### Category Rules
- `GET /api/categoryrules` – Get all rules
- `POST /api/categoryrules` – Create rule
- `PUT /api/categoryrules/:id` – Update rule
- `DELETE /api/categoryrules/:id` – Delete rule

---

## Environment Variables

### Backend (`.env`)
```
MONGODB_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Frontend (`.env`)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB (Mongoose ODM)
- JWT authentication
- bcryptjs password hashing

**Frontend:**
- React 18
- Material UI (MUI)
- Axios (HTTP client)
- Chart.js + react-chartjs-2
- PapaParse (CSV parsing)
- React Router v6

---

## Future Enhancements

- [ ] Budget alerts & notifications
- [ ] Shared expense tracking (split bills)
- [ ] Receipt photo OCR
- [ ] Mobile app (React Native)
- [ ] Scheduled/automated transactions
- [ ] Bank account integration
- [ ] Advanced filtering & search
- [ ] Dark mode toggle
- [ ] Multi-language support

---

## Troubleshooting

### MongoDB Connection Error
**Error:** `Failed to connect to MongoDB`
- Ensure MongoDB is running locally or use MongoDB Atlas connection string
- Check `MONGODB_URI` in `.env`

### Port Already in Use
**Error:** `Port 5000/3000 already in use`
```bash
# Change port in backend .env or frontend .env
# Or kill existing process on port
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### npm install Fails
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

### API Not Accessible from Frontend
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env`
- Verify CORS is enabled in `server.js`

---

## License

MIT – Feel free to use and modify!

---

## Author

Built with ❤️ for expense tracking made simple and smart.
