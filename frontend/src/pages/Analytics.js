import React, { useEffect, useMemo, useState } from 'react';
import { Container, Card, CardContent, Typography, Grid, CircularProgress, Box, Stack, Chip } from '@mui/material';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import api from '../api';

export default function Analytics() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await api.get('/expenses', { headers: { Authorization: `Bearer ${token}` } });
        setList(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const analytics = useMemo(() => {
    const categories = {};
    const monthlyData = {};
    let total = 0;
    list.forEach((e) => {
      total += e.amount;
      categories[e.category] = (categories[e.category] || 0) + e.amount;
      const month = new Date(e.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
      monthlyData[month] = (monthlyData[month] || 0) + e.amount;
    });
    const topCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return { categories, monthlyData, total, topCategories };
  }, [list]);

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;

  const categoryChartData = {
    labels: Object.keys(analytics.categories),
    datasets: [{ data: Object.values(analytics.categories), backgroundColor: ['#4f46e5', '#0f766e', '#dc2626', '#7c3aed', '#f59e0b', '#ef4444'] }],
  };

  const monthlyChartData = {
    labels: Object.keys(analytics.monthlyData),
    datasets: [{ label: 'Monthly Expenses', data: Object.values(analytics.monthlyData), borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,0.16)', tension: 0.4 }],
  };

  const topCategoryChartData = {
    labels: analytics.topCategories.map((x) => x[0]),
    datasets: [{ label: 'Amount', data: analytics.topCategories.map((x) => x[1]), backgroundColor: '#10b981' }],
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.8 }}>FINANCIAL INSIGHTS</Typography>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>Analytics & Reports</Typography>
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <Chip label={`Total Spent: $${analytics.total.toFixed(2)}`} color="primary" variant="filled" />
        <Chip label={`${analytics.topCategories.length} active categories`} color="secondary" variant="outlined" />
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Category Distribution</Typography>
              <Box sx={{ height: 300 }}><Doughnut data={categoryChartData} options={{ responsive: true }} /></Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Top Categories</Typography>
              <Box sx={{ height: 300 }}><Bar data={topCategoryChartData} options={{ responsive: true, indexAxis: 'y' }} /></Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Monthly Expense Trend</Typography>
              <Box sx={{ height: 320 }}><Line data={monthlyChartData} options={{ responsive: true, maintainAspectRatio: false }} /></Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
