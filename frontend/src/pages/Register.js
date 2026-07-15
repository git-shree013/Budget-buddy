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
  Paper,
  Stack,
} from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Register({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      onRegister();
      toast.success('Account created successfully');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
              PROJECT SHOWCASE
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
              Build a professional finance app for your final-year project.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
              This MERN stack experience combines authentication, analytics, intelligent categorization, and a polished UI tailored for presentation.
            </Typography>
            <Paper elevation={0} sx={{ p: 2, borderRadius: 3, backgroundColor: 'rgba(20,184,166,0.08)' }}>
              <Typography variant="subtitle1" fontWeight={700}>Included features</Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                <Typography variant="body2">• JWT authentication</Typography>
                <Typography variant="body2">• Expense management and reports</Typography>
                <Typography variant="body2">• Smart recurring insights</Typography>
              </Stack>
            </Paper>
          </Box>

          <Card sx={{ width: '100%', maxWidth: 440, p: 4, borderRadius: 4 }}>
            <Typography variant="h4" sx={{ mb: 1, fontWeight: 800 }}>
              Create account
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Set up your account and start exploring your financial dashboard.
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <form onSubmit={submit}>
              <TextField fullWidth label="Full Name" value={name} onChange={(e) => setName(e.target.value)} margin="normal" required />
              <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" required />
              <TextField fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" required />
              <Button fullWidth variant="contained" sx={{ mt: 3, mb: 2, py: 1.4 }} type="submit" disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Register'}
              </Button>
            </form>

            <Typography sx={{ textAlign: 'center', mt: 2 }}>
              Already have an account?{' '}
              <Link component={RouterLink} to="/login" sx={{ cursor: 'pointer', fontWeight: 700 }}>
                Login
              </Link>
            </Typography>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

