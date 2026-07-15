# Quick Start Guide

## ⚡ 30-Second Setup

### Prerequisites
- Node.js v14+ installed
- MongoDB running (local or cloud)

### Steps

**1. Backend Terminal:**
```bash
cd backend
npm install
npm run dev
```
Wait for "MongoDB connected" message ✅

**2. Frontend Terminal (new window):**
```bash
cd frontend
npm install
npm start
```
Browser auto-opens to http://localhost:3000 ✅

## 📱 First Time Use

1. **Register** → Create account (email + password)
2. **Login** → Use your credentials
3. **Add Expense** → Type description, amount auto-fills category
4. **View Dashboard** → See spending stats & recurring patterns
5. **Explore Analytics** → Charts by category & monthly trends
6. **Manage Rules** → Settings page to create custom patterns

## 🎯 Key Features to Try

| Feature | Where | What to Do |
|---------|-------|-----------|
| Auto-Categorize | Expenses page | Type "Walmart" → auto fills "Groceries" |
| Recurring Detect | Dashboard | See suggested recurring payments |
| CSV Export | Expenses page | Download all expenses as CSV |
| CSV Import | Expenses page | Upload expenses from CSV file |
| Custom Rules | Settings page | Add regex pattern (e.g., `starbucks\|cafe` → Restaurants) |
| Analytics | Analytics page | View pie/bar/line charts of spending |

## 🔧 Configure (Optional)

### For Cloud MongoDB (MongoDB Atlas)

1. Get connection string from MongoDB Atlas dashboard
2. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker
   ```

### For Custom API URL

1. Update `frontend/.env`:
   ```
   REACT_APP_API_URL=http://your-api-url/api
   ```

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change `PORT=5001` in `backend/.env` |
| MongoDB connection fails | Ensure MongoDB is running or use cloud URI |
| API not found | Check both servers are running |
| Blank page in React | Check browser console for errors |

## 📦 All Endpoints

**Authentication:**
- POST `/api/auth/register`
- POST `/api/auth/login`

**Expenses:**
- GET/POST `/api/expenses`
- PUT/DELETE `/api/expenses/:id`
- POST `/api/expenses/autocategorize`
- GET `/api/expenses/recurring-suggestions`
- GET `/api/expenses/convert?from=USD&to=EUR&amount=100`

**Category Rules:**
- GET/POST `/api/categoryrules`
- PUT/DELETE `/api/categoryrules/:id`

---

**Happy expensing! 🎉**
