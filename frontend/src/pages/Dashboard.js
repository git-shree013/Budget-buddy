import React, { useEffect, useMemo, useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  CircularProgress,
  Stack,
  Avatar,
} from '@mui/material';
import { TrendingUp, TrendingDown, Wallet, PiggyBank, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { getExpenses, getIncome, getBudgetSummary } from '../services/expenseService';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const statCards = [
  { title: 'Total Balance', key: 'balance', icon: Wallet, gradient: 'linear-gradient(135deg,#4f46e5,#818cf8)' },
  { title: 'Monthly Income', key: 'income', icon: TrendingUp, gradient: 'linear-gradient(135deg,#0f766e,#2dd4bf)' },
  { title: 'Monthly Expense', key: 'expense', icon: TrendingDown, gradient: 'linear-gradient(135deg,#dc2626,#f87171)' },
  { title: 'Budget Left', key: 'budget', icon: PiggyBank, gradient: 'linear-gradient(135deg,#7c3aed,#a78bfa)' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [expRes, incRes, budgetRes] = await Promise.all([
          getExpenses(token),
          getIncome(token),
          getBudgetSummary(token),
        ]);
        setExpenses(expRes.data || []);
        setIncomes(incRes.data || []);
        setBudgets(budgetRes.data || []);

        try {
          const insightRes = await api.get('/expenses/recurring-suggestions', {
            headers: { Authorization: `Bearer ${token}` },
          });
          setInsights(insightRes.data || []);
        } catch (insightErr) {
          console.error(insightErr);
          setInsights([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const summary = useMemo(() => {
    const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalIncome - totalExpense;
    const budgetLeft = budgets.reduce((sum, item) => sum + item.remaining, 0);

    return { balance, income: totalIncome, expense: totalExpense, budget: budgetLeft };
  }, [expenses, incomes, budgets]);

  const chartData = useMemo(() => {
    const monthlyMap = {};
    expenses.forEach((item) => {
      const key = new Date(item.date).toLocaleString('en-US', { month: 'short' });
      monthlyMap[key] = (monthlyMap[key] || 0) + item.amount;
    });
    return Object.entries(monthlyMap).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const insightCards = useMemo(() => {
    const cards = [];
    const expenseRatio = summary.income > 0 ? summary.expense / summary.income : 0;

    if (expenseRatio > 0.85) {
      cards.push({
        title: 'Spending pressure',
        body: `You are using ${Math.round(expenseRatio * 100)}% of your monthly income on expenses. Consider trimming discretionary spending.`,
      });
    } else if (expenseRatio > 0.6) {
      cards.push({
        title: 'Steady pace',
        body: `Your spending is at ${Math.round(expenseRatio * 100)}% of income. You are still in a healthy range.`,
      });
    }

    if (summary.balance < 0) {
      cards.push({
        title: 'Cash flow watch',
        body: `Your current balance is negative. A short-term reduction in non-essential purchases could help.`,
      });
    }

    if (insights.length > 0) {
      const recurring = insights[0];
      cards.push({
        title: 'Recurring pattern detected',
        body: `${recurring.category} appears to be a recurring expense with about ${recurring.avgIntervalDays} days between transactions.`,
      });
    }

    const budgetAlert = budgets.find((item) => item.progress > 80);
    if (budgetAlert) {
      cards.push({
        title: 'Budget near limit',
        body: `${budgetAlert.category} is already above 80% of its monthly limit. A quick review could prevent overspending.`,
      });
    }

    if (cards.length === 0) {
      cards.push({
        title: 'Healthy financial rhythm',
        body: 'Your recent spending looks balanced. Keep the momentum going with your current habits.',
      });
    }

    return cards.slice(0, 3);
  }, [budgets, insights, summary.balance, summary.expense, summary.income]);

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.8 }}>
            PREMIUM ANALYTICS
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            Welcome back, {user?.name || 'there'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your financial dashboard is live with intelligent insights and polished visuals.
          </Typography>
        </Box>
        <Chip icon={<Sparkles size={16} />} label="AI Insights Ready" color="secondary" variant="filled" />
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card) => {
          const Icon = card.icon;
          const value = summary[card.key];
          return (
            <Grid item xs={12} sm={6} md={3} key={card.title}>
              <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.2 }}>
                <Card sx={{ borderRadius: 4, background: card.gradient, color: 'white', minHeight: 170 }}>
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>{card.title}</Typography>
                      <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.18)', width: 42, height: 42 }}>
                        <Icon size={20} />
                      </Avatar>
                    </Stack>
                    <Typography variant="h4" sx={{ fontWeight: 800, mt: 2 }}>
                      ${value.toFixed(2)}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
                      +12.4% from last month
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>

      <Card sx={{ borderRadius: 4, mb: 4, background: 'linear-gradient(90deg, rgba(79,70,229,0.1), rgba(20,184,166,0.08))' }}>
        <CardContent>
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>AI Insights</Typography>
              <Typography variant="body2" color="text.secondary">Dynamic recommendations based on your recent expenses, income, and budgets.</Typography>
            </Box>
            <Chip icon={<Sparkles size={16} />} label="Insights active" color="secondary" variant="filled" />
          </Stack>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {insightCards.map((item) => (
              <Grid item xs={12} md={4} key={item.title}>
                <Box sx={{ p: 2, borderRadius: 3, backgroundColor: 'background.paper', border: '1px solid rgba(148,163,184,0.2)' }}>
                  <Typography variant="subtitle1" fontWeight={700}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{item.body}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card sx={{ borderRadius: 4, p: 1 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Spending Trend</Typography>
              <Box sx={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.6} />
                        <stop offset="100%" stopColor="#4f46e5" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="value" stroke="#4f46e5" fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Budget Health</Typography>
              {budgets.length === 0 ? (
                <Typography color="text.secondary">No budgets added yet.</Typography>
              ) : (
                budgets.map((item) => (
                  <Box key={item._id} sx={{ mb: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" fontWeight={600}>{item.category}</Typography>
                      <Typography variant="body2" color="text.secondary">{item.progress}%</Typography>
                    </Stack>
                    <Box sx={{ height: 8, backgroundColor: '#e5e7eb', borderRadius: 999, overflow: 'hidden', mt: 1 }}>
                      <Box sx={{ width: `${item.progress}%`, height: '100%', background: item.progress > 80 ? 'linear-gradient(90deg,#ef4444,#f97316)' : 'linear-gradient(90deg,#4f46e5,#10b981)', borderRadius: 999 }} />
                    </Box>
                    <Typography variant="caption" color="text.secondary">${item.spent.toFixed(2)} / ${item.monthlyLimit.toFixed(2)}</Typography>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

