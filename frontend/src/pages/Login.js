import React, { useState } from 'react';
import {
  Container,
  Box,
  TextField,
  Button,
  Card,
  Typography,
  Link,
  Alert,
  CircularProgress,
  Stack,
  Paper,
} from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      onLogin();
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)', py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>
          <Box sx={{ flex: 1, minWidth: 280 }}>
            <Typography variant="overline" color="primary" sx={{ letterSpacing: 2, fontWeight: 700 }}>
              SMART FINANCE
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
              Take control of your spending with elegance.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
              ExpenseFlow helps students and professionals manage expenses, detect recurring bills, and unlock smart insights through a modern dashboard.
            </Typography>
            <Paper elevation={0} sx={{ p: 2, borderRadius: 3, backgroundColor: 'rgba(79,70,229,0.06)' }}>
              <Typography variant="subtitle1" fontWeight={700}>Why it stands out</Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                <Typography variant="body2">• Beautiful analytics and charts</Typography>
                <Typography variant="body2">• Smart auto-categorization</Typography>
                <Typography variant="body2">• Clean dashboard for final-year demos</Typography>
              </Stack>
            </Paper>
          </Box>

          <Card sx={{ width: '100%', maxWidth: 440, p: 4, borderRadius: 4 }}>
            <Typography variant="h4" sx={{ mb: 1, fontWeight: 800 }}>
              Welcome back
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Sign in to access your personalized expense workspace.
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <form onSubmit={submit}>
              <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" required />
              <TextField fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" required />
              <Button fullWidth variant="contained" sx={{ mt: 3, mb: 2, py: 1.4 }} type="submit" disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Login'}
              </Button>
            </form>

            <Typography sx={{ textAlign: 'center', mt: 2 }}>
              Don&apos;t have an account?{' '}
              <Link component={RouterLink} to="/register" sx={{ cursor: 'pointer', fontWeight: 700 }}>
                Register
              </Link>
            </Typography>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

