import api from '../api';

export const getExpenses = (token) => api.get('/expenses', { headers: { Authorization: `Bearer ${token}` } });
export const createExpense = (token, payload) => api.post('/expenses', payload, { headers: { Authorization: `Bearer ${token}` } });
export const updateExpense = (token, id, payload) => api.put(`/expenses/${id}`, payload, { headers: { Authorization: `Bearer ${token}` } });
export const deleteExpense = (token, id) => api.delete(`/expenses/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const getIncome = (token) => api.get('/income', { headers: { Authorization: `Bearer ${token}` } });
export const createIncome = (token, payload) => api.post('/income', payload, { headers: { Authorization: `Bearer ${token}` } });
export const updateIncome = (token, id, payload) => api.put(`/income/${id}`, payload, { headers: { Authorization: `Bearer ${token}` } });
export const deleteIncome = (token, id) => api.delete(`/income/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const getBudgets = (token) => api.get('/budgets', { headers: { Authorization: `Bearer ${token}` } });
export const getBudgetSummary = (token) => api.get('/budgets/summary', { headers: { Authorization: `Bearer ${token}` } });
export const createBudget = (token, payload) => api.post('/budgets', payload, { headers: { Authorization: `Bearer ${token}` } });
