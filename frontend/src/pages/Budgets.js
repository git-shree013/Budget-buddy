import React, { useEffect, useState } from 'react';
import { Container, Card, CardContent, Typography, Box, Button, TextField, Stack, Grid, CircularProgress, LinearProgress, Chip } from '@mui/material';
import { createBudget, getBudgetSummary } from '../services/expenseService';

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({ name: '', category: '', monthlyLimit: '', month: new Date().toISOString().slice(0, 7), alertThreshold: 80 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchBudgets(); }, []);

  const fetchBudgets = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await getBudgetSummary(token);
      setBudgets(res.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const submit = async () => {
    try {
      const token = localStorage.getItem('token');
      await createBudget(token, { ...form, monthlyLimit: Number(form.monthlyLimit), alertThreshold: Number(form.alertThreshold) });
      setForm({ name: '', category: '', monthlyLimit: '', month: new Date().toISOString().slice(0, 7), alertThreshold: 80 });
      fetchBudgets();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.8 }}>BUDGET CONTROL</Typography>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Budget Management</Typography>
      </Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Create Budget</Typography>
              <Stack spacing={2}>
                <TextField label="Budget Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <TextField label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
                <TextField label="Monthly Limit" type="number" value={form.monthlyLimit} onChange={(e) => setForm({ ...form, monthlyLimit: e.target.value })} />
                <TextField label="Month" type="month" value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })} />
                <TextField label="Alert Threshold (%)" type="number" value={form.alertThreshold} onChange={(e) => setForm({ ...form, alertThreshold: e.target.value })} />
                <Button variant="contained" onClick={submit}>Save Budget</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Active Budgets</Typography>
              {budgets.map((item) => (
                <Box key={item._id} sx={{ mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="subtitle1" fontWeight={700}>{item.name}</Typography>
                    <Chip label={`${item.progress}% used`} color={item.progress > 80 ? 'error' : 'primary'} />
                  </Stack>
                  <Typography variant="body2" color="text.secondary">{item.category}</Typography>
                  <LinearProgress variant="determinate" value={item.progress} sx={{ height: 10, borderRadius: 999, my: 1 }} />
                  <Typography variant="caption" color="text.secondary">${item.spent.toFixed(2)} of ${item.monthlyLimit.toFixed(2)} used</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
