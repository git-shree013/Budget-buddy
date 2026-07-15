import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline, Box, ThemeProvider } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Income from './pages/Income';
import Budgets from './pages/Budgets';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import NavBar from './components/NavBar';
import getAppTheme from './theme';

function AppRoutes() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('themePreference') || 'light');
  const { user, loading } = useAuth();

  useEffect(() => {
    const checkAuth = () => setIsLoggedIn(!!localStorage.getItem('token'));
    const syncTheme = () => setThemeMode(localStorage.getItem('themePreference') || 'light');

    window.addEventListener('storage', checkAuth);
    window.addEventListener('theme:changed', syncTheme);

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('theme:changed', syncTheme);
    };
  }, []);

  const theme = useMemo(() => getAppTheme(themeMode), [themeMode]);

  if (loading) return null;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {isLoggedIn && <NavBar onLogout={() => setIsLoggedIn(false)} />}
      <Box sx={{ backgroundColor: 'background.default', color: 'text.primary', minHeight: '100vh' }}>
        <Routes>
          <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
          <Route path="/register" element={<Register onRegister={() => setIsLoggedIn(true)} />} />
          <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />} />
          <Route path="/expenses" element={isLoggedIn ? <Expenses /> : <Navigate to="/login" replace />} />
          <Route path="/income" element={isLoggedIn ? <Income /> : <Navigate to="/login" replace />} />
          <Route path="/budgets" element={isLoggedIn ? <Budgets /> : <Navigate to="/login" replace />} />
          <Route path="/analytics" element={isLoggedIn ? <Analytics /> : <Navigate to="/login" replace />} />
          <Route path="/settings" element={isLoggedIn ? <Settings /> : <Navigate to="/login" replace />} />
          <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} />
        </Routes>
      </Box>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

